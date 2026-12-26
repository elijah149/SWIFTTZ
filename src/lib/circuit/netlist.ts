import { getPart, isSimulated, type PartDef } from "./parts";
import { key, onSegment, pinPositions, type Circuit, type PartInstance, type Pt } from "./model";
import { spiceNumber } from "./units";

/**
 * Turns the drawing into electrical nets.
 * Two things are connected when they share a grid point: a pin, a wire vertex,
 * or a pin/vertex lying on another wire's segment.
 */

export type Issue = {
  level: "error" | "warning" | "info";
  code: string;
  message: string;
  partId?: string;
  at?: Pt;
};

export type Netlist = {
  /** net index for each part pin: pinNet[partInstanceId][pinIndex] */
  pinNet: Record<string, number[]>;
  /** net index for each grid point that belongs to the drawing */
  pointNet: Map<string, number>;
  netCount: number;
  groundNet: number | null;
  /** human names: 0 for ground, otherwise N1, N2… or a rail label */
  netNames: string[];
  /** how many part pins sit on each net */
  pinsOnNet: number[];
  issues: Issue[];
};

class DSU {
  parent = new Map<string, string>();
  find(a: string): string {
    let p = this.parent.get(a);
    if (p === undefined) {
      this.parent.set(a, a);
      return a;
    }
    while (p !== a) {
      const gp = this.parent.get(p)!;
      this.parent.set(a, gp);
      a = p;
      p = this.parent.get(a)!;
    }
    return a;
  }
  union(a: string, b: string) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.parent.set(ra, rb);
  }
}

export function buildNetlist(circuit: Circuit): Netlist {
  const dsu = new DSU();
  const issues: Issue[] = [];
  const pinPoints: {
    inst: PartInstance;
    def: PartDef;
    pts: { x: number; y: number; index: number; name: string }[];
  }[] = [];

  for (const inst of circuit.parts) {
    const def = getPart(inst.partId);
    if (!def) {
      issues.push({
        level: "error",
        code: "unknown-part",
        message: `Kifaa "${inst.partId}" hakijulikani.`,
        partId: inst.id,
      });
      continue;
    }
    const pts = pinPositions(inst, def);
    pts.forEach((p) => dsu.find(key(p)));
    pinPoints.push({ inst, def, pts });
  }

  // Wires connect consecutive vertices.
  const vertices: Pt[] = [];
  for (const w of circuit.wires) {
    for (let i = 0; i < w.points.length; i++) {
      const p = w.points[i]!;
      vertices.push(p);
      dsu.find(key(p));
      if (i > 0) dsu.union(key(w.points[i - 1]!), key(p));
    }
  }

  // A pin or vertex lying in the middle of a wire segment joins that wire (T-junction).
  const allPoints = [...pinPoints.flatMap((pp) => pp.pts), ...vertices];
  for (const w of circuit.wires) {
    for (let i = 0; i < w.points.length - 1; i++) {
      const a = w.points[i]!;
      const b = w.points[i + 1]!;
      const minX = Math.min(a.x, b.x);
      const maxX = Math.max(a.x, b.x);
      const minY = Math.min(a.y, b.y);
      const maxY = Math.max(a.y, b.y);
      for (const p of allPoints) {
        if (p.x < minX || p.x > maxX || p.y < minY || p.y > maxY) continue;
        if (onSegment(p, a, b)) dsu.union(key(p), key(a));
      }
    }
  }

  // Ground and rails with the same voltage label are the same net.
  const groundKeys: string[] = [];
  const railKeys = new Map<string, string[]>();
  for (const { def, pts, inst } of pinPoints) {
    if (def.model === "GND") groundKeys.push(key(pts[0]!));
    if (def.model === "RAIL") {
      const label = `${inst.params["v"]}`;
      railKeys.set(label, [...(railKeys.get(label) ?? []), key(pts[0]!)]);
    }
  }
  for (let i = 1; i < groundKeys.length; i++) dsu.union(groundKeys[0]!, groundKeys[i]!);
  for (const keys of railKeys.values())
    for (let i = 1; i < keys.length; i++) dsu.union(keys[0]!, keys[i]!);

  // Number the nets; ground is 0 when present.
  const rootIndex = new Map<string, number>();
  let netCount = 0;
  let groundNet: number | null = null;
  if (groundKeys.length) {
    rootIndex.set(dsu.find(groundKeys[0]!), 0);
    groundNet = 0;
    netCount = 1;
  } else {
    netCount = 1; // keep index 0 reserved for an implicit reference
  }
  const indexOf = (k: string) => {
    const r = dsu.find(k);
    let i = rootIndex.get(r);
    if (i === undefined) {
      i = netCount++;
      rootIndex.set(r, i);
    }
    return i;
  };

  const pinNet: Record<string, number[]> = {};
  const pinsOnNet: number[] = [];
  for (const { inst, pts } of pinPoints) {
    pinNet[inst.id] = pts.map((p) => {
      const n = indexOf(key(p));
      pinsOnNet[n] = (pinsOnNet[n] ?? 0) + 1;
      return n;
    });
  }
  const pointNet = new Map<string, number>();
  for (const p of allPoints) pointNet.set(key(p), indexOf(key(p)));
  for (let i = 0; i < netCount; i++) pinsOnNet[i] ??= 0;

  const netNames = Array.from({ length: netCount }, (_, i) =>
    i === 0 && groundNet === 0 ? "0" : `N${i}`,
  );
  for (const [label, keys] of railKeys)
    netNames[indexOf(keys[0]!)] = `VCC_${label.replace(".", "V")}`;

  /* ----------------------------- validation ----------------------------- */
  const simulated = pinPoints.filter(({ def }) => isSimulated(def));
  if (circuit.parts.length > 0 && groundNet === null) {
    issues.push({
      level: "error",
      code: "no-ground",
      message: "Hakuna Ground. Weka alama ya Ground (0V) ili simulation ijue rejea ya voltage.",
    });
  }
  for (const { inst, def, pts } of pinPoints) {
    if (
      def.model === "GND" ||
      def.model === "RAIL" ||
      def.model === "PROBE" ||
      def.model === "none"
    )
      continue;
    const open = pts.filter((p, i) => {
      const n = pinNet[inst.id]![i]!;
      const wired =
        (pinsOnNet[n] ?? 0) > 1 ||
        vertices.some((v) => v.x === p.x && v.y === p.y) ||
        circuit.wires.some((w) =>
          w.points.some((q, j) => j > 0 && onSegment(p, w.points[j - 1]!, q)),
        );
      return !wired;
    });
    if (!open.length) continue;
    // Boards and ICs normally leave most pins unused: one quiet note instead of a warning per pin.
    if (def.model === "MCU" || (pts.length > 5 && open.length < pts.length)) {
      issues.push({
        level: "info",
        code: "open-pin",
        message: `${inst.ref}: pini ${open.length} hazitumiki (${open
          .slice(0, 4)
          .map((p) => p.name)
          .join(", ")}${open.length > 4 ? "…" : ""}).`,
        partId: inst.id,
      });
      continue;
    }
    for (const p of open) {
      issues.push({
        level: "warning",
        code: "open-pin",
        message: `${inst.ref}: pini "${p.name}" haijaunganishwa.`,
        partId: inst.id,
        at: p,
      });
    }
  }
  if (simulated.length === 0 && circuit.parts.length > 0) {
    issues.push({
      level: "info",
      code: "nothing-to-simulate",
      message: "Hakuna kifaa kinachoweza kusimuliwa bado.",
    });
  }

  return { pinNet, pointNet, netCount, groundNet, netNames, pinsOnNet, issues };
}

/* ---------------------------- SPICE export ---------------------------- */

export function toSpice(circuit: Circuit, net = buildNetlist(circuit)): string {
  const n = (inst: PartInstance, i: number) => net.netNames[net.pinNet[inst.id]?.[i] ?? 0] ?? "0";
  const lines: string[] = [`* ${circuit.name} — exported from SWIFT CIRCUIT LAB`, ""];
  const models = new Set<string>();
  const num = (v: unknown) => spiceNumber(Number(v));
  for (const inst of circuit.parts) {
    const def = getPart(inst.partId);
    if (!def) continue;
    const p = inst.params;
    const ref = inst.ref.replace(/[^A-Za-z0-9_]/g, "");
    switch (def.model) {
      case "R":
      case "LAMP":
        lines.push(
          `R${ref} ${n(inst, 0)} ${n(inst, 1)} ${num(def.model === "LAMP" ? Number(p["v"]) ** 2 / Number(p["power"]) : p["r"])}`,
        );
        break;
      case "NTC":
      case "LDR":
        lines.push(
          `R${ref} ${n(inst, 0)} ${n(inst, 1)} 10k ; ${def.name} (value depends on ${def.model === "NTC" ? "temperature" : "light"})`,
        );
        break;
      case "POT": {
        const r = Number(p["r"]);
        const pos = Math.min(0.999, Math.max(0.001, Number(p["pos"]) / 100));
        lines.push(`R${ref}a ${n(inst, 0)} ${n(inst, 2)} ${num(r * pos)}`);
        lines.push(`R${ref}b ${n(inst, 2)} ${n(inst, 1)} ${num(r * (1 - pos))}`);
        break;
      }
      case "C":
        lines.push(
          `C${ref} ${n(inst, 0)} ${n(inst, 1)} ${num(p["c"])}${p["ic"] ? ` IC=${p["ic"]}` : ""}`,
        );
        break;
      case "L":
        lines.push(`L${ref} ${n(inst, 0)} ${n(inst, 1)} ${num(p["l"])}`);
        break;
      case "RL":
        lines.push(`R${ref} ${n(inst, 0)} ${ref}_m ${num(p["r"])}`);
        lines.push(`L${ref} ${ref}_m ${n(inst, 1)} ${num(p["l"])}`);
        break;
      case "V":
      case "SOLAR":
        lines.push(`V${ref} ${n(inst, 0)} ${n(inst, 1)} DC ${p["v"]}`);
        break;
      case "VAC":
        lines.push(
          `V${ref} ${n(inst, 0)} ${n(inst, 1)} SIN(${p["offset"] ?? 0} ${p["amp"]} ${p["freq"]})`,
        );
        break;
      case "VPULSE": {
        const T = 1 / Number(p["freq"]);
        lines.push(
          `V${ref} ${n(inst, 0)} ${n(inst, 1)} PULSE(${p["offset"] ?? 0} ${Number(p["amp"]) + Number(p["offset"] ?? 0)} 0 1u 1u ${num((T * Number(p["duty"])) / 100)} ${num(T)})`,
        );
        break;
      }
      case "I":
        lines.push(`I${ref} ${n(inst, 0)} ${n(inst, 1)} DC ${p["i"]}`);
        break;
      case "D": {
        const model = `D_${def.id.replace(/[^a-z0-9]/gi, "_").toUpperCase()}`;
        lines.push(`D${ref} ${n(inst, 0)} ${n(inst, 1)} ${model}`);
        models.add(
          `.model ${model} D(IS=${diodeIs(Number(p["vf"]), 1.8).toExponential(2)} N=1.8${p["bv"] ? ` BV=${p["bv"]}` : ""})`,
        );
        break;
      }
      case "BRIDGE":
        lines.push(
          `D${ref}a ${n(inst, 0)} ${n(inst, 2)} DBR`,
          `D${ref}b ${n(inst, 1)} ${n(inst, 2)} DBR`,
          `D${ref}c ${n(inst, 3)} ${n(inst, 0)} DBR`,
          `D${ref}d ${n(inst, 3)} ${n(inst, 1)} DBR`,
        );
        models.add(".model DBR D(IS=1e-9 N=1.9)");
        break;
      case "NPN":
      case "PNP":
        lines.push(`Q${ref} ${n(inst, 1)} ${n(inst, 0)} ${n(inst, 2)} Q_${def.id.toUpperCase()}`);
        models.add(`.model Q_${def.id.toUpperCase()} ${def.model}(IS=1e-14 BF=${p["beta"]})`);
        break;
      case "NMOS":
      case "PMOS":
        lines.push(
          `M${ref} ${n(inst, 1)} ${n(inst, 0)} ${n(inst, 2)} ${n(inst, 2)} M_${def.id.toUpperCase()}`,
        );
        models.add(
          `.model M_${def.id.toUpperCase()} ${def.model}(LEVEL=1 VTO=${p["vth"]} KP=${Number(p["k"]) * 2})`,
        );
        break;
      case "OPAMP":
        lines.push(
          `E${ref} ${n(inst, 2)} 0 ${n(inst, 1)} ${n(inst, 0)} ${p["gain"]} ; ${def.name} (ideal VCVS)`,
        );
        break;
      case "SW":
        lines.push(
          `R${ref} ${n(inst, 0)} ${n(inst, 1)} ${p["closed"] ? "10m" : "1G"} ; switch ${p["closed"] ? "closed" : "open"}`,
        );
        break;
      case "METER_A":
        lines.push(`V${ref} ${n(inst, 0)} ${n(inst, 1)} DC 0 ; ammeter`);
        break;
      case "METER_V":
        lines.push(`R${ref} ${n(inst, 0)} ${n(inst, 1)} 10Meg ; voltmeter`);
        break;
      case "RAIL":
        lines.push(`V${ref}_${inst.id.slice(-4)} ${n(inst, 0)} 0 DC ${p["v"]}`);
        break;
      case "XFMR":
        lines.push(`* ${inst.ref}: ideal transformer ratio ${p["ratio"]}:1 (${def.name})`);
        break;
      case "REG":
        lines.push(`* ${inst.ref}: ${def.name} — behavioural ${p["vout"]}V regulator`);
        break;
      case "GATE":
      case "MCU":
        lines.push(`* ${inst.ref}: ${def.name} — digital part (behavioural model in Circuit Lab)`);
        break;
      case "GND":
      case "PROBE":
        break;
      default:
        lines.push(`* ${inst.ref}: ${def.name} (BOM only)`);
    }
  }
  lines.push("", ...models);
  const a = circuit.analysis;
  lines.push(
    a.type === "tran" ? `.tran ${spiceNumber(a.step)} ${spiceNumber(a.stop)}` : ".op",
    ".end",
  );
  return lines.join("\n");
}

/** Saturation current that gives forward voltage vf at 10 mA. */
export function diodeIs(vf: number, n: number) {
  const vt = 0.025852;
  return 0.01 / Math.expm1(vf / (n * vt));
}
