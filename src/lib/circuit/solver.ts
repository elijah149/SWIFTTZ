/**
 * SWIFT CIRCUIT LAB analog engine.
 *
 * Modified Nodal Analysis with Newton–Raphson for non-linear parts, DC operating
 * point and transient analysis (backward Euler). Written so another engine
 * (e.g. ngspice compiled to WebAssembly) can replace it behind `simulate()`.
 */
import { getPart, type PartDef } from "./parts";
import { resultIssues } from "./checks";
import { buildNetlist, diodeIs, diodeN, type Issue, type Netlist } from "./netlist";
import type { Analysis, Circuit, PartInstance } from "./model";

const VT = 0.025852; // thermal voltage at 27 °C
const GMIN = 1e-9;

/* ------------------------------ elements ------------------------------ */

type Ctx = {
  t: number;
  dt: number; // 0 = DC operating point
  scale: number; // source stepping factor 0..1
  gainCap?: number; // op-amp gain continuation (homotopy) for hard DC solves
};

type Linear = {
  kind: "linear";
  inst?: PartInstance;
  /** stamp into matrix A and rhs b; x = previous solution (for companion models) */
  stamp: (s: Stamper, ctx: Ctx) => void;
  /** currents into each terminal of the part (after solving) */
  currents?: (x: Float64Array, ctx: Ctx) => number[];
  /** update stored state after an accepted time step */
  accept?: (x: Float64Array, ctx: Ctx) => void;
  reset?: () => void;
};

type NonLinear = {
  kind: "nonlinear";
  inst?: PartInstance;
  nodes: number[]; // unknown indices (-1 = ground)
  /** current flowing INTO each terminal, given terminal voltages */
  f: (v: number[], ctx: Ctx) => number[];
};

type Element = Linear | NonLinear;

class Stamper {
  A: Float64Array;
  b: Float64Array;
  constructor(public n: number) {
    this.A = new Float64Array(n * n);
    this.b = new Float64Array(n);
  }
  add(r: number, c: number, v: number) {
    if (r < 0 || c < 0) return;
    this.A[r * this.n + c] = this.A[r * this.n + c]! + v;
  }
  rhs(r: number, v: number) {
    if (r < 0) return;
    this.b[r] = this.b[r]! + v;
  }
  conductance(a: number, b: number, g: number) {
    this.add(a, a, g);
    this.add(b, b, g);
    this.add(a, b, -g);
    this.add(b, a, -g);
  }
  /** current i flowing from node a to node b through an external source (leaves a, enters b) */
  current(a: number, b: number, i: number) {
    this.rhs(a, -i);
    this.rhs(b, i);
  }
  /** voltage source: v(a) - v(b) = value, branch current k (from a through source to b) */
  vsource(a: number, b: number, k: number, value: number) {
    this.add(a, k, 1);
    this.add(b, k, -1);
    this.add(k, a, 1);
    this.add(k, b, -1);
    this.rhs(k, value);
  }
}

/** exp() that grows linearly past x=40 so Newton never overflows. */
function limexp(x: number) {
  if (x > 50) return Math.exp(50) * (1 + x - 50);
  if (x < -80) return Math.exp(-80);
  return Math.exp(x);
}
const softplus = (x: number, k = 1) => (x * k > 30 ? x : Math.log1p(Math.exp(x * k)) / k);
const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

export type PartResult = {
  /** voltage pin0 − pin1 */
  v: number;
  /** current through the part from pin0 to pin1 (into pin0) */
  i: number;
  /** power absorbed (W) */
  p: number;
  /** current into each pin */
  pinCurrents: number[];
  /** extra display info */
  reading?: number;
  glow?: number;
  on?: boolean;
};

export type SimError = { ok: false; issues: Issue[]; netlist: Netlist };

export type OpResult = {
  ok: true;
  type: "op";
  netlist: Netlist;
  nodeV: number[]; // by net index
  parts: Record<string, PartResult>;
  issues: Issue[];
  iterations: number;
};

export type TranResult = {
  ok: true;
  type: "tran";
  netlist: Netlist;
  times: number[];
  /** nodeV[step][net] */
  nodeV: number[][];
  /** part results per step */
  parts: Record<string, PartResult>[];
  issues: Issue[];
  stepsTaken: number;
};

export type SimResult = OpResult | TranResult | SimError;

/* ------------------------------ assembly ------------------------------ */

type Built = {
  elements: Element[];
  size: number;
  netToUnknown: (net: number) => number;
  /** per part: function computing its PartResult from x */
  probes: { inst: PartInstance; def: PartDef; read: (x: Float64Array, ctx: Ctx) => PartResult }[];
};

function param(inst: PartInstance, def: PartDef, k: string): number {
  const v = inst.params[k] ?? def.defaults[k];
  return typeof v === "number" ? v : Number(v);
}

function build(circuit: Circuit, net: Netlist): Built {
  // Unknowns: nets 1..netCount-1, then internal nodes, then branch currents.
  let next = net.netCount - 1;
  const netToUnknown = (n: number) => (n === 0 ? -1 : n - 1);
  const alloc = () => next++;
  const elements: Element[] = [];
  const probes: Built["probes"] = [];

  const volt = (x: Float64Array, u: number) => (u < 0 ? 0 : x[u]!);
  const rails = new Map<string, number>(); // one source per rail voltage

  for (const inst of circuit.parts) {
    const def = getPart(inst.partId);
    if (!def) continue;
    const pins = (net.pinNet[inst.id] ?? []).map(netToUnknown);
    const [a = -1, b = -1] = pins;
    const two = (x: Float64Array, i: number, extra: Partial<PartResult> = {}): PartResult => {
      const v = volt(x, a) - volt(x, b);
      return { v, i, p: v * i, pinCurrents: [i, -i], ...extra };
    };
    const resistor = (r: number, extra?: (v: number, i: number) => Partial<PartResult>) => {
      const g = 1 / Math.max(r, 1e-6);
      elements.push({ kind: "linear", inst, stamp: (s) => s.conductance(a, b, g) });
      probes.push({
        inst,
        def,
        read: (x) => {
          const v = volt(x, a) - volt(x, b);
          const i = v * g;
          return two(x, i, extra ? extra(v, i) : {});
        },
      });
    };

    switch (def.model) {
      case "R":
        resistor(param(inst, def, "r"));
        break;
      case "LAMP": {
        const vr = param(inst, def, "v");
        const pr = param(inst, def, "power");
        resistor((vr * vr) / pr, (v, i) => ({ glow: Math.min(1, Math.abs(v * i) / pr) }));
        break;
      }
      case "NTC": {
        const r0 = param(inst, def, "r");
        const tK = param(inst, def, "temp") + 273.15;
        resistor(r0 * Math.exp(3950 * (1 / tK - 1 / 298.15)));
        break;
      }
      case "LDR": {
        const lux = Math.max(0, param(inst, def, "lux"));
        resistor(Math.min(1e6, 1e6 * Math.pow(lux + 1, -0.85) + 100));
        break;
      }
      case "SW":
        resistor(inst.params["closed"] ? 0.01 : 1e9, () => ({
          on: Boolean(inst.params["closed"]),
        }));
        break;
      case "METER_V":
        resistor(10e6, (v) => ({ reading: v }));
        break;
      case "POT": {
        const r = param(inst, def, "r");
        const pos = Math.min(0.999, Math.max(0.001, param(inst, def, "pos") / 100));
        const w = pins[2] ?? -1;
        const g1 = 1 / (r * pos);
        const g2 = 1 / (r * (1 - pos));
        elements.push({
          kind: "linear",
          inst,
          stamp: (s) => {
            s.conductance(a, w, g1);
            s.conductance(w, b, g2);
          },
        });
        probes.push({
          inst,
          def,
          read: (x) => {
            const i1 = (volt(x, a) - volt(x, w)) * g1;
            const i2 = (volt(x, w) - volt(x, b)) * g2;
            const v = volt(x, a) - volt(x, b);
            return {
              v,
              i: i1,
              p: i1 * (volt(x, a) - volt(x, w)) + i2 * (volt(x, w) - volt(x, b)),
              pinCurrents: [i1, -i2, i2 - i1],
            };
          },
        });
        break;
      }
      case "SPDT": {
        const posA = Boolean(inst.params["pos"]);
        const [com = -1, pa = -1, pb = -1] = pins;
        const gA = posA ? 100 : 1e-9;
        const gB = posA ? 1e-9 : 100;
        elements.push({
          kind: "linear",
          inst,
          stamp: (s) => (s.conductance(com, pa, gA), s.conductance(com, pb, gB)),
        });
        probes.push({
          inst,
          def,
          read: (x) => {
            const ia = (volt(x, com) - volt(x, pa)) * gA;
            const ib = (volt(x, com) - volt(x, pb)) * gB;
            return {
              v: volt(x, com) - volt(x, posA ? pa : pb),
              i: ia + ib,
              p: 0,
              pinCurrents: [ia + ib, -ia, -ib],
              on: posA,
            };
          },
        });
        break;
      }
      case "C": {
        const c = param(inst, def, "c");
        const ic = param(inst, def, "ic") || 0;
        let vPrev = ic;
        let iLast = 0;
        elements.push({
          kind: "linear",
          inst,
          stamp: (s, ctx) => {
            if (ctx.dt === 0) {
              s.conductance(a, b, GMIN);
              return;
            }
            const g = c / ctx.dt;
            s.conductance(a, b, g);
            s.current(b, a, g * vPrev); // companion source pushes current into a
          },
          accept: (x, ctx) => {
            const v = volt(x, a) - volt(x, b);
            iLast = ctx.dt === 0 ? 0 : (c / ctx.dt) * (v - vPrev);
            vPrev = v;
          },
          reset: () => {
            vPrev = ic;
            iLast = 0;
          },
        });
        probes.push({
          inst,
          def,
          read: (x, ctx) => {
            const v = volt(x, a) - volt(x, b);
            return two(x, ctx.dt === 0 ? v * GMIN : iLast);
          },
        });
        break;
      }
      case "L":
      case "RL": {
        const l = param(inst, def, "l");
        const rs = def.model === "RL" ? param(inst, def, "r") : 0;
        const k = alloc();
        let iPrev = 0;
        elements.push({
          kind: "linear",
          inst,
          stamp: (s, ctx) => {
            // v(a) - v(b) - (rs + L/dt) i = -(L/dt) iPrev ; DC: v = rs·i
            const z = rs + (ctx.dt === 0 ? 0 : l / ctx.dt);
            s.add(a, k, 1);
            s.add(b, k, -1);
            s.add(k, a, 1);
            s.add(k, b, -1);
            s.add(k, k, -z);
            s.rhs(k, ctx.dt === 0 ? 0 : -(l / ctx.dt) * iPrev);
          },
          accept: (x) => {
            iPrev = x[k]!;
          },
          reset: () => {
            iPrev = 0;
          },
        });
        probes.push({ inst, def, read: (x) => two(x, x[k]!, { on: Math.abs(x[k]!) > 1e-3 }) });
        break;
      }
      case "V":
      case "METER_A":
      case "VAC":
      case "VPULSE": {
        const k = alloc();
        const value = (ctx: Ctx) => {
          if (def.model === "METER_A") return 0;
          if (def.model === "V") return param(inst, def, "v") * ctx.scale;
          const amp = param(inst, def, "amp");
          const off = param(inst, def, "offset") || 0;
          const f = param(inst, def, "freq");
          if (def.model === "VAC")
            return (off + amp * Math.sin(2 * Math.PI * f * ctx.t)) * ctx.scale;
          const duty = (param(inst, def, "duty") || 50) / 100;
          const phase = (ctx.t * f) % 1;
          return (off + (phase < duty ? amp : 0)) * ctx.scale;
        };
        elements.push({ kind: "linear", inst, stamp: (s, ctx) => s.vsource(a, b, k, value(ctx)) });
        // Branch current k flows from + through the source to −; the source delivers −k out of +.
        probes.push({
          inst,
          def,
          read: (x) => {
            const ik = x[k]!;
            const v = volt(x, a) - volt(x, b);
            return {
              v,
              i: ik,
              p: v * ik,
              pinCurrents: [ik, -ik],
              ...(def.model === "METER_A" ? { reading: ik } : {}),
            };
          },
        });
        break;
      }
      case "I": {
        const iv = param(inst, def, "i");
        elements.push({ kind: "linear", inst, stamp: (s, ctx) => s.current(a, b, iv * ctx.scale) });
        probes.push({ inst, def, read: (x) => two(x, iv) });
        break;
      }
      case "RAIL": {
        const vr = param(inst, def, "v");
        const label = String(vr);
        if (!rails.has(label)) {
          const k = alloc();
          rails.set(label, k);
          elements.push({
            kind: "linear",
            inst,
            stamp: (s, ctx) => s.vsource(a, -1, k, vr * ctx.scale),
          });
        }
        const k = rails.get(label)!;
        const owner = !probes.some(
          (pr) => pr.def.model === "RAIL" && String(pr.inst.params["v"]) === label,
        );
        probes.push({
          inst,
          def,
          read: (x) => ({
            v: volt(x, a),
            i: owner ? x[k]! : 0,
            p: owner ? volt(x, a) * x[k]! : 0,
            pinCurrents: [owner ? x[k]! : 0],
          }),
        });
        break;
      }
      case "XFMR": {
        const n = param(inst, def, "ratio");
        const [p1 = -1, p2 = -1, s1 = -1, s2 = -1] = pins;
        const k = alloc();
        elements.push({
          kind: "linear",
          inst,
          stamp: (s) => {
            s.add(s1, k, 1);
            s.add(s2, k, -1);
            s.add(p1, k, -1 / n);
            s.add(p2, k, 1 / n);
            s.add(k, s1, 1);
            s.add(k, s2, -1);
            s.add(k, p1, -1 / n);
            s.add(k, p2, 1 / n);
            // A little winding resistance keeps DC paths solvable.
            s.add(k, k, -0.05);
            s.conductance(p1, p2, 1e-6);
          },
        });
        probes.push({
          inst,
          def,
          read: (x) => {
            const ik = x[k]!;
            return {
              v: volt(x, p1) - volt(x, p2),
              i: -ik / n,
              p: 0,
              pinCurrents: [-ik / n, ik / n, ik, -ik],
            };
          },
        });
        break;
      }
      case "D": {
        const vf = param(inst, def, "vf") || 0.7;
        const nId = diodeN(vf, def.kind === "led");
        const is = diodeIs(vf, nId);
        const bv = Number(inst.params["bv"] ?? def.defaults["bv"] ?? 0);
        const f = (v: number[]) => {
          const vd = v[0]! - v[1]!;
          let i = is * (limexp(vd / (nId * VT)) - 1) + GMIN * vd;
          if (bv > 0) i -= 5e-3 * limexp((-vd - bv) / (1.5 * VT));
          return [i, -i];
        };
        elements.push({ kind: "nonlinear", inst, nodes: [a, b], f });
        probes.push({
          inst,
          def,
          read: (x) => {
            const [i] = f([volt(x, a), volt(x, b)]);
            const extra: Partial<PartResult> =
              def.kind === "led" ? { glow: Math.min(1, Math.max(0, i! / 0.015)) } : {};
            return two(x, i!, extra);
          },
        });
        break;
      }
      case "BRIDGE": {
        const vf = param(inst, def, "vf") || 0.75;
        const is = diodeIs(vf, 1.9);
        const [ac1 = -1, ac2 = -1, pos = -1, neg = -1] = pins;
        const d = (va: number, vk: number) =>
          is * (limexp((va - vk) / (1.9 * VT)) - 1) + GMIN * (va - vk);
        const f = (v: number[]) => {
          const [v1, v2, vp, vn] = v as [number, number, number, number];
          const i1 = d(v1, vp); // ac1 → +
          const i2 = d(v2, vp); // ac2 → +
          const i3 = d(vn, v1); // − → ac1
          const i4 = d(vn, v2); // − → ac2
          return [i1 - i3, i2 - i4, -i1 - i2, i3 + i4];
        };
        elements.push({ kind: "nonlinear", inst, nodes: [ac1, ac2, pos, neg], f });
        probes.push({
          inst,
          def,
          read: (x) => {
            const pc = f([volt(x, ac1), volt(x, ac2), volt(x, pos), volt(x, neg)]);
            return { v: volt(x, pos) - volt(x, neg), i: -pc[2]!, p: 0, pinCurrents: pc };
          },
        });
        break;
      }
      case "SOLAR": {
        const voc = param(inst, def, "v");
        const isc = param(inst, def, "i");
        const sun = Math.max(0, param(inst, def, "sun") / 100);
        const vte = voc / 22;
        const is0 = isc / Math.expm1(22);
        const f = (v: number[], ctx: Ctx) => {
          const vd = v[0]! - v[1]!;
          // Current into + terminal: diode current minus light-generated current.
          const i = is0 * (limexp(vd / vte) - 1) - isc * sun * ctx.scale + GMIN * vd;
          return [i, -i];
        };
        elements.push({ kind: "nonlinear", inst, nodes: [a, b], f });
        probes.push({ inst, def, read: (x, ctx) => two(x, f([volt(x, a), volt(x, b)], ctx)[0]!) });
        break;
      }
      case "NPN":
      case "PNP": {
        const beta = param(inst, def, "beta") || 100;
        const sign = def.model === "NPN" ? 1 : -1;
        const nE = beta >= 800 ? 2 : 1; // Darlingtons have ~2 × Vbe
        const is = 1e-14;
        const br = 1;
        const [bn = -1, cn = -1, en = -1] = pins;
        const f = (v: number[]) => {
          const [vb, vc, ve] = v as [number, number, number];
          const vbe = sign * (vb - ve);
          const vbc = sign * (vb - vc);
          const ef = limexp(vbe / (nE * VT)) - 1;
          const er = limexp(vbc / (nE * VT)) - 1;
          const ic = is * (ef - er) - (is / br) * er;
          const ib = (is / beta) * ef + (is / br) * er;
          const g = GMIN;
          return [
            sign * ib + g * (vb - ve),
            sign * ic + g * (vc - ve),
            -sign * (ic + ib) - g * (vb - ve) - g * (vc - ve),
          ];
        };
        elements.push({ kind: "nonlinear", inst, nodes: [bn, cn, en], f });
        probes.push({
          inst,
          def,
          read: (x) => {
            const pc = f([volt(x, bn), volt(x, cn), volt(x, en)]);
            const vce = volt(x, cn) - volt(x, en);
            return {
              v: vce,
              i: pc[1]!,
              p: pc[0]! * (volt(x, bn) - volt(x, en)) + pc[1]! * vce,
              pinCurrents: pc,
              on: Math.abs(pc[1]!) > 1e-4,
            };
          },
        });
        break;
      }
      case "NMOS":
      case "PMOS": {
        const vth = param(inst, def, "vth");
        const kk = param(inst, def, "k");
        const sign = def.model === "NMOS" ? 1 : -1;
        const lambda = 0.01;
        const [gn = -1, dn = -1, sn = -1] = pins;
        const f = (v: number[]) => {
          const [vg, vd, vs] = v as [number, number, number];
          let vds = sign * (vd - vs);
          let vgs = sign * (vg - vs);
          let swap = false;
          if (vds < 0) {
            swap = true;
            vgs = sign * (vg - vd);
            vds = -vds;
          }
          const vov = softplus(vgs - sign * vth, 20);
          const id =
            vds < vov
              ? kk * (2 * vov * vds - vds * vds) * (1 + lambda * vds)
              : kk * vov * vov * (1 + lambda * vds);
          const idSigned = sign * (swap ? -id : id);
          return [
            GMIN * (vg - vs),
            idSigned + GMIN * (vd - vs),
            -idSigned - GMIN * (vg - vs) - GMIN * (vd - vs),
          ];
        };
        elements.push({ kind: "nonlinear", inst, nodes: [gn, dn, sn], f });
        probes.push({
          inst,
          def,
          read: (x) => {
            const pc = f([volt(x, gn), volt(x, dn), volt(x, sn)]);
            const vds = volt(x, dn) - volt(x, sn);
            return {
              v: vds,
              i: pc[1]!,
              p: pc[1]! * vds,
              pinCurrents: pc,
              on: Math.abs(pc[1]!) > 1e-4,
            };
          },
        });
        break;
      }
      case "OPAMP": {
        const gainFull = param(inst, def, "gain") || 1e5;
        const [inN = -1, inP = -1, out = -1, vpp = -1, vnn = -1] = pins;
        const railNets = (net.pinNet[inst.id] ?? []).slice(3);
        const railsConnected = railNets.every((n) => (net.pinsOnNet[n] ?? 0) > 1);
        const rout = 50;
        const f = (v: number[], ctx: Ctx) => {
          const gain = Math.min(gainFull, ctx.gainCap ?? Infinity);
          const [vn, vp, vo, vcc, vee] = v as [number, number, number, number, number];
          const hi = railsConnected ? vcc : 15;
          const lo = railsConnected ? vee : -15;
          const mid = (hi + lo) / 2;
          const half = Math.max(0.05, (hi - lo) / 2 - 0.05);
          const target = mid + half * Math.tanh((gain * (vp - vn)) / half);
          const iout = (vo - target) / rout; // into OUT
          const inputs = [GMIN * vn, GMIN * vp];
          return railsConnected
            ? [inputs[0]!, inputs[1]!, iout, 0, -iout - inputs[0]! - inputs[1]!]
            : [inputs[0]!, inputs[1]!, iout, 0, 0, -iout - inputs[0]! - inputs[1]!];
        };
        const nodes = railsConnected ? [inN, inP, out, vpp, vnn] : [inN, inP, out, vpp, vnn, -1];
        elements.push({
          kind: "nonlinear",
          inst,
          nodes,
          f,
        });
        probes.push({
          inst,
          def,
          read: (x, ctx) => {
            const vals = nodes.map((u) => volt(x, u));
            const pc = f(vals, ctx);
            return { v: volt(x, out), i: pc[2]!, p: 0, pinCurrents: pc.slice(0, 5) };
          },
        });
        break;
      }
      case "GATE": {
        const fn = String(inst.params["fn"] ?? def.defaults["fn"]);
        const vcc = 5;
        const ins = def.pins.length === 3 ? [pins[0] ?? -1, pins[1] ?? -1] : [pins[0] ?? -1];
        const y = pins[def.pins.length === 3 ? 2 : 1] ?? -1;
        const level = (v: number) => sigmoid((v - vcc / 2) / 0.08);
        const logic = (s: number[]) => {
          const [p, q = 0] = s as [number, number];
          switch (fn) {
            case "and":
              return p * q;
            case "or":
              return p + q - p * q;
            case "nand":
              return 1 - p * q;
            case "nor":
              return 1 - (p + q - p * q);
            case "xor":
              return p + q - 2 * p * q;
            case "xnor":
              return 1 - (p + q - 2 * p * q);
            case "not":
            case "schmitt":
              return 1 - p;
            default:
              return p;
          }
        };
        const nodes = [...ins, y, -1];
        const f = (v: number[]) => {
          const inV = v.slice(0, ins.length);
          const target = vcc * logic(inV.map(level));
          const iy = (v[ins.length]! - target) / 50;
          const iin = inV.map((vi) => GMIN * vi);
          return [...iin, iy, -iy - iin.reduce((s2, z) => s2 + z, 0)];
        };
        elements.push({ kind: "nonlinear", inst, nodes, f });
        probes.push({
          inst,
          def,
          read: (x) => {
            const pc = f(nodes.map((u) => volt(x, u)));
            const vy = volt(x, y);
            return {
              v: vy,
              i: pc[ins.length]!,
              p: 0,
              pinCurrents: pc.slice(0, ins.length + 1),
              on: vy > vcc / 2,
            };
          },
        });
        break;
      }
      case "REG": {
        const vout = param(inst, def, "vout");
        const drop = param(inst, def, "drop");
        const [inn = -1, gnd = -1, out = -1] = pins;
        const rs = 0.01;
        const f = (v: number[], ctx: Ctx) => {
          const [vi, vg, vo] = v as [number, number, number];
          const headroom = vi - vg - drop;
          const target = vg + Math.min(Math.max(headroom, 0), vout * ctx.scale);
          const isrc = softplus((target - vo) / rs, 20); // only sources current
          const leak = 1e-6 * (vo - vg);
          return [isrc, -leak, -isrc + leak];
        };
        elements.push({ kind: "nonlinear", inst, nodes: [inn, gnd, out], f });
        probes.push({
          inst,
          def,
          read: (x, ctx) => {
            const pc = f([volt(x, inn), volt(x, gnd), volt(x, out)], ctx);
            return {
              v: volt(x, out) - volt(x, gnd),
              i: pc[0]!,
              p: pc[0]! * (volt(x, inn) - volt(x, out)),
              pinCurrents: pc,
            };
          },
        });
        break;
      }
      case "MCU": {
        const names = def.pins.map((p) => p.name);
        const has = (n: string) => names.includes(n);
        const at = (n: string) => {
          const idx = names.indexOf(n);
          return idx >= 0 ? (pins[idx] ?? -1) : -1;
        };
        const gnd = at("GND");
        const gnd2 = at("GND2");
        const vcc = Number(inst.params["vcc"] ?? def.defaults["vcc"] ?? 5);
        const outName = String(def.defaults["pin"] ?? "D13");
        const outPin = at(outName);
        const fn = String(inst.params["fn"] ?? def.defaults["fn"] ?? "blink");
        const blink = Math.max(0.01, param(inst, def, "blink") || 0.5);
        const supplies = (["5V", "3V3"] as const)
          .filter((n) => has(n) && !(n === "5V" && vcc < 5))
          .map((n) => ({ u: at(n), v: n === "5V" ? 5 : 3.3 }));
        const hasOut = has(outName);
        const hasGnd2 = has("GND2");
        const nodes = [outPin, gnd, gnd2, ...supplies.map((s2) => s2.u)];
        const level = (ctx: Ctx) => {
          if (fn === "off") return 0;
          if (fn === "high") return vcc;
          return Math.floor(ctx.t / blink) % 2 === 0 ? vcc : 0;
        };
        const f = (v: number[], ctx: Ctx) => {
          const [vo, vg, vg2] = v as [number, number, number];
          const io = hasOut ? (vo - (vg + level(ctx) * ctx.scale)) / 25 : 0;
          const supplyI = supplies.map((s2, i) => (v[3 + i]! - (vg + s2.v * ctx.scale)) / 0.2);
          const tie = (vg2 - vg) / 0.01;
          const total = io + supplyI.reduce((s2, z) => s2 + z, 0);
          return [io, -total - (hasGnd2 ? tie : 0), hasGnd2 ? tie : 0, ...supplyI];
        };
        elements.push({ kind: "nonlinear", inst, nodes, f });
        probes.push({
          inst,
          def,
          read: (x, ctx) => {
            const pc = f(
              nodes.map((u) => volt(x, u)),
              ctx,
            );
            const out = new Array(def.pins.length).fill(0) as number[];
            nodes.forEach((u, i) => {
              const nm =
                i === 0
                  ? outName
                  : i === 1
                    ? "GND"
                    : i === 2
                      ? "GND2"
                      : supplies[i - 3]!.v === 5
                        ? "5V"
                        : "3V3";
              const idx = names.indexOf(nm);
              if (idx >= 0) out[idx] = pc[i]!;
            });
            return { v: level(ctx), i: pc[0]!, p: 0, pinCurrents: out, on: level(ctx) > 0 };
          },
        });
        break;
      }
      case "PROBE":
        probes.push({
          inst,
          def,
          read: (x) => ({ v: volt(x, a), i: 0, p: 0, pinCurrents: [0], reading: volt(x, a) }),
        });
        break;
      case "GND":
      default:
        probes.push({
          inst,
          def,
          read: () => ({ v: 0, i: 0, p: 0, pinCurrents: def.pins.map(() => 0) }),
        });
    }
  }

  return { elements, size: next, netToUnknown, probes };
}

/* ------------------------------ solving ------------------------------- */

function solveLinear(A: Float64Array, b: Float64Array, n: number): Float64Array | null {
  const M = A.slice();
  const x = b.slice();
  for (let col = 0; col < n; col++) {
    let piv = col;
    let best = Math.abs(M[col * n + col]!);
    for (let r = col + 1; r < n; r++) {
      const v = Math.abs(M[r * n + col]!);
      if (v > best) {
        best = v;
        piv = r;
      }
    }
    if (best < 1e-18) return null;
    if (piv !== col) {
      for (let c = 0; c < n; c++) {
        const t = M[col * n + c]!;
        M[col * n + c] = M[piv * n + c]!;
        M[piv * n + c] = t;
      }
      const t = x[col]!;
      x[col] = x[piv]!;
      x[piv] = t;
    }
    const d = M[col * n + col]!;
    for (let r = col + 1; r < n; r++) {
      const fct = M[r * n + col]! / d;
      if (fct === 0) continue;
      for (let c = col; c < n; c++) M[r * n + c] = M[r * n + c]! - fct * M[col * n + c]!;
      x[r] = x[r]! - fct * x[col]!;
    }
  }
  for (let r = n - 1; r >= 0; r--) {
    let s = x[r]!;
    for (let c = r + 1; c < n; c++) s -= M[r * n + c]! * x[c]!;
    x[r] = s / M[r * n + r]!;
  }
  for (let i = 0; i < n; i++) if (!Number.isFinite(x[i]!)) return null;
  return x;
}

/** Linearise every element at x: A·x − b is then the circuit residual at x. */
function assemble(built: Built, ctx: Ctx, x: Float64Array, netCount: number) {
  const n = built.size;
  const s = new Stamper(n);
  for (let i = 0; i < netCount - 1; i++) s.add(i, i, GMIN);
  for (const el of built.elements) {
    if (el.kind === "linear") {
      el.stamp(s, ctx);
      continue;
    }
    const v = el.nodes.map((u) => (u < 0 ? 0 : x[u]!));
    const i0 = el.f(v, ctx);
    for (let j = 0; j < el.nodes.length; j++) {
      const uj = el.nodes[j]!;
      if (uj < 0) continue;
      const h = 1e-6 * Math.max(1, Math.abs(v[j]!));
      const vp = v.slice();
      vp[j] = vp[j]! + h;
      const i1 = el.f(vp, ctx);
      for (let r = 0; r < el.nodes.length; r++) {
        const ur = el.nodes[r]!;
        if (ur < 0) continue;
        const g = (i1[r]! - i0[r]!) / h;
        s.add(ur, uj, g);
        s.rhs(ur, g * v[j]!);
      }
    }
    for (let r = 0; r < el.nodes.length; r++) s.rhs(el.nodes[r]!, -i0[r]!);
  }
  return s;
}

function residualNorm(s: Stamper, x: Float64Array) {
  const n = s.n;
  let sum = 0;
  for (let r = 0; r < n; r++) {
    let acc = -s.b[r]!;
    for (let c = 0; c < n; c++) acc += s.A[r * n + c]! * x[c]!;
    sum += acc * acc;
  }
  return Math.sqrt(sum);
}

/**
 * Newton–Raphson with a global step limit and a backtracking line search on the
 * residual, which keeps diodes and high-gain op-amps from oscillating.
 */
function newton(built: Built, ctx: Ctx, guess: Float64Array, maxIter: number, netCount: number) {
  const n = built.size;
  let x: Float64Array<ArrayBufferLike> = guess.slice();
  const hasNonlinear = built.elements.some((e) => e.kind === "nonlinear");
  let s = assemble(built, ctx, x, netCount);
  let norm = residualNorm(s, x);
  for (let iter = 1; iter <= maxIter; iter++) {
    const target = solveLinear(s.A, s.b, n);
    if (!target) return { ok: false as const, reason: "singular" as const, x };
    if (!hasNonlinear) return { ok: true as const, x: target, iter };
    let maxDv = 0;
    for (let i = 0; i < netCount - 1; i++) maxDv = Math.max(maxDv, Math.abs(target[i]! - x[i]!));
    if (maxDv < 1e-7) return { ok: true as const, x: target, iter };
    let alpha = maxDv > 2 ? 2 / maxDv : 1;
    let accepted = false;
    for (let ls = 0; ls < 14; ls++) {
      const trial = new Float64Array(n);
      for (let i = 0; i < n; i++) trial[i] = x[i]! + alpha * (target[i]! - x[i]!);
      const st = assemble(built, ctx, trial, netCount);
      const nt = residualNorm(st, trial);
      if (Number.isFinite(nt) && (nt < norm * (1 - 1e-4 * alpha) || ls === 13 || nt < 1e-12)) {
        x = trial;
        s = st;
        norm = nt;
        accepted = true;
        break;
      }
      alpha /= 2;
    }
    if (!accepted) return { ok: false as const, reason: "convergence" as const, x };
    if (alpha * maxDv < 1e-6 && norm < 1e-6) return { ok: true as const, x, iter };
  }
  return { ok: false as const, reason: "convergence" as const, x };
}

function readAll(built: Built, x: Float64Array, ctx: Ctx) {
  const out: Record<string, PartResult> = {};
  for (const p of built.probes) out[p.inst.id] = p.read(x, ctx);
  return out;
}

function nodeVoltages(x: Float64Array, netCount: number) {
  const v = [0];
  for (let i = 1; i < netCount; i++) v.push(x[i - 1]!);
  return v;
}

function solveOp(built: Built, netCount: number, t = 0) {
  const zero = new Float64Array(built.size);
  let r = newton(built, { t, dt: 0, scale: 1 }, zero, 150, netCount);
  if (r.ok || r.reason === "singular") return r;
  // Gain continuation: high-gain op-amps are found first at low gain, then tracked.
  let x: Float64Array<ArrayBufferLike> = zero;
  let cont = true;
  for (const gainCap of [3, 10, 30, 100, 300, 1e3, 3e3, 1e4, 3e4, 1e5, 1e6]) {
    const g = newton(built, { t, dt: 0, scale: 1, gainCap }, x, 150, netCount);
    if (!g.ok) {
      cont = false;
      break;
    }
    x = g.x;
  }
  if (cont) {
    r = newton(built, { t, dt: 0, scale: 1 }, x, 150, netCount);
    if (r.ok) return r;
  }
  // Source stepping: ramp all sources up from 0 to help hard circuits converge.
  x = zero;
  for (const scale of [0.1, 0.25, 0.5, 0.75, 0.9, 1]) {
    r = newton(built, { t, dt: 0, scale }, x, 150, netCount);
    if (!r.ok) return r;
    x = r.x;
  }
  return r;
}

const singularIssue: Issue = {
  level: "error",
  code: "singular",
  message: "The circuit equations cannot be solved (singular matrix).",
  hint: "Usual causes: two voltage sources or ammeters in parallel, a section that is not connected to Ground, or a source shorted by a wire. Check the warnings above and the red markers on the board.",
};
const convergenceIssue: Issue = {
  level: "error",
  code: "convergence",
  message: "The simulation did not converge (no stable answer found).",
  hint: "Check for extreme part values (e.g. 0 Ω or 1 TΩ), and for Transient try a smaller time step.",
};

export function simulate(circuit: Circuit, analysis: Analysis = circuit.analysis): SimResult {
  const netlist = buildNetlist(circuit);
  const fatal = netlist.issues.filter((i) => i.level === "error");
  if (fatal.length) return { ok: false, issues: netlist.issues, netlist };
  const built = build(circuit, netlist);
  if (built.size === 0)
    return {
      ok: false,
      issues: [
        ...netlist.issues,
        { level: "info", code: "empty", message: "The board is empty — add some parts first." },
      ],
      netlist,
    };

  if (analysis.type === "op") {
    const r = solveOp(built, netlist.netCount);
    if (!r.ok)
      return {
        ok: false,
        issues: [...netlist.issues, r.reason === "singular" ? singularIssue : convergenceIssue],
        netlist,
      };
    const opParts = readAll(built, r.x, { t: 0, dt: 0, scale: 1 });
    return {
      ok: true,
      type: "op",
      netlist,
      nodeV: nodeVoltages(r.x, netlist.netCount),
      parts: opParts,
      issues: [...netlist.issues, ...resultIssues(circuit, opParts, netlist)],
      iterations: r.iter,
    };
  }

  // Transient, starting from initial conditions (capacitors at their IC, inductors at 0 A).
  const stop = Math.max(analysis.stop, 1e-9);
  const maxPoints = 2500;
  const dt = Math.max(analysis.step, stop / maxPoints);
  for (const el of built.elements) if (el.kind === "linear") el.reset?.();
  let x: Float64Array<ArrayBufferLike> = new Float64Array(built.size);
  // A short DC solve with capacitors open gives sensible starting node voltages.
  const times: number[] = [];
  const nodeV: number[][] = [];
  const parts: Record<string, PartResult>[] = [];
  const issues = [...netlist.issues];
  let t = 0;
  let first = newton(built, { t: 0, dt: dt * 1e-3, scale: 1 }, x, 200, netlist.netCount);
  if (!first.ok && first.reason === "convergence") {
    let guess = x;
    for (const gainCap of [3, 10, 100, 1e3, 1e4, 1e5, 1e6, Infinity]) {
      first = newton(
        built,
        { t: 0, dt: dt * 1e-3, scale: 1, gainCap },
        guess,
        200,
        netlist.netCount,
      );
      if (!first.ok) break;
      guess = first.x;
    }
  }
  if (!first.ok)
    return {
      ok: false,
      issues: [...issues, first.reason === "singular" ? singularIssue : convergenceIssue],
      netlist,
    };
  x = first.x;
  // Record t = 0 with capacitor voltages still at their initial values.
  times.push(0);
  nodeV.push(nodeVoltages(x, netlist.netCount));
  parts.push(readAll(built, x, { t: 0, dt: dt * 1e-3, scale: 1 }));
  for (const el of built.elements) if (el.kind === "linear") el.reset?.();

  let steps = 0;
  while (t < stop - dt * 1e-6) {
    let h = Math.min(dt, stop - t);
    let accepted = false;
    for (let tries = 0; tries < 6 && !accepted; tries++) {
      const ctx = { t: t + h, dt: h, scale: 1 };
      const r = newton(built, ctx, x, 60, netlist.netCount);
      if (r.ok) {
        x = r.x;
        for (const el of built.elements) if (el.kind === "linear") el.accept?.(x, ctx);
        t += h;
        accepted = true;
        steps++;
        times.push(t);
        nodeV.push(nodeVoltages(x, netlist.netCount));
        parts.push(readAll(built, x, ctx));
      } else if (r.reason === "singular") {
        return { ok: false, issues: [...issues, singularIssue], netlist };
      } else {
        h /= 4;
      }
    }
    if (!accepted) return { ok: false, issues: [...issues, convergenceIssue], netlist };
  }

  // Judge over-current etc. at the worst moment of the run, not just the last frame.
  const worst: Record<string, PartResult> = {};
  for (const frame of parts)
    for (const [id, r] of Object.entries(frame))
      if (
        !worst[id] ||
        Math.abs(r.i) > Math.abs(worst[id]!.i) ||
        Math.abs(r.p) > Math.abs(worst[id]!.p)
      )
        worst[id] = r;
  issues.push(...resultIssues(circuit, worst, netlist).filter((i) => i.code !== "led-reversed"));
  return { ok: true, type: "tran", netlist, times, nodeV, parts, issues, stepsTaken: steps };
}
