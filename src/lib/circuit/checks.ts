/**
 * Circuit diagnostics written for students: every message says what is wrong,
 * where, and how to fix it. Messages are in English on purpose (the console is
 * the technical log of the lab).
 */
import { getPart, type PartDef } from "./parts";
import { key, onSegment, pinPositions, type Circuit, type PartInstance, type Pt } from "./model";
import type { Issue, Netlist } from "./netlist";
import type { PartResult } from "./solver";
import { dictCircuit } from "../i18n.en.circuit";

/** English part name for the console (a few library names are Swahili). */
const nameOf = (def: PartDef) => dictCircuit[def.name] ?? def.name;

type Placed = { inst: PartInstance; def: PartDef; pts: { x: number; y: number; name: string }[] };

const KIND_NAME: Partial<Record<string, string>> = {
  METER_V: "voltmeter",
  METER_A: "ammeter",
  PROBE: "oscilloscope probe",
};

function placed(circuit: Circuit): Placed[] {
  const out: Placed[] = [];
  for (const inst of circuit.parts) {
    const def = getPart(inst.partId);
    if (def) out.push({ inst, def, pts: pinPositions(inst, def) });
  }
  return out;
}

/** Is this pin physically touched by a wire or another pin? */
function pinTouched(p: Pt, circuit: Circuit, others: Pt[]) {
  if (others.some((q) => q.x === p.x && q.y === p.y)) return true;
  return circuit.wires.some((w) =>
    w.points.some(
      (q, j) => (q.x === p.x && q.y === p.y) || (j > 0 && onSegment(p, w.points[j - 1]!, q)),
    ),
  );
}

/** Union–find over net numbers. */
class Sets {
  p: number[] = [];
  find(a: number): number {
    while ((this.p[a] ?? a) !== a) a = this.p[a] ?? a;
    return a;
  }
  union(a: number, b: number) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.p[ra] = rb;
    return ra !== rb;
  }
}

/** Parts that act like an ideal voltage source or a 0 Ω link in a DC solve. */
const VOLTAGE_LIKE = new Set(["V", "VAC", "VPULSE", "METER_A", "RAIL", "L", "RL"]);
/** Parts that do NOT give a DC path (current cannot flow through them at DC). */
const NO_DC_PATH = new Set(["C", "I", "none", "PROBE", "GND"]);

export function structuralIssues(circuit: Circuit, net: Netlist): Issue[] {
  const issues: Issue[] = [];
  const parts = placed(circuit);
  const allPins = parts.flatMap((p) => p.pts);

  // 1) Open pins, with advice that depends on the kind of part.
  for (const { inst, def, pts } of parts) {
    if (def.model === "GND" || def.model === "RAIL" || def.model === "none") continue;
    const open = pts.filter((p) => {
      const others = allPins.filter((q) => q !== p);
      return !pinTouched(p, circuit, others);
    });
    if (!open.length) continue;
    const kind = KIND_NAME[def.model];
    if (open.length === pts.length && def.model !== "MCU") {
      issues.push({
        level: "warning",
        code: "part-unconnected",
        message: `${inst.ref} (${kind ?? nameOf(def)}) is not connected to anything.`,
        hint:
          def.model === "METER_V"
            ? "A voltmeter goes ACROSS the part you measure: wire its + pin to one side and its − pin to the other side."
            : def.model === "METER_A"
              ? "An ammeter goes IN SERIES: break the wire where you want to measure and connect the ammeter into the gap."
              : def.model === "PROBE"
                ? "Draw a wire from the probe tip to the node you want to see on the Oscilloscope."
                : "Draw wires from its pins to the circuit, or delete it.",
        partId: inst.id,
        at: open[0]!,
      });
      continue;
    }
    if (def.model === "MCU" || (pts.length > 5 && open.length < pts.length)) {
      issues.push({
        level: "info",
        code: "open-pin",
        message: `${inst.ref}: ${open.length} unused pins (${open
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
        message: `${inst.ref} (${kind ?? nameOf(def)}): pin "${p.name}" is not connected.`,
        hint:
          def.model === "METER_V"
            ? "Both voltmeter pins must touch the circuit. Click the pin, then click the point you want to measure."
            : def.model === "METER_A"
              ? "Both ammeter pins must be in the current path (series). An open ammeter reads 0 A."
              : "Click the highlighted pin on the board and draw a wire to where it should go.",
        partId: inst.id,
        at: p,
      });
    }
  }

  // 2) Wire ends that touch nothing.
  const wireEnds: Pt[] = [];
  for (const w of circuit.wires) {
    wireEnds.push(w.points[0]!, w.points[w.points.length - 1]!);
  }
  for (const w of circuit.wires) {
    for (const end of [w.points[0]!, w.points[w.points.length - 1]!]) {
      const onPin = allPins.some((p) => p.x === end.x && p.y === end.y);
      const onOther = circuit.wires.some(
        (o) =>
          o !== w &&
          o.points.some(
            (q, j) =>
              (q.x === end.x && q.y === end.y) || (j > 0 && onSegment(end, o.points[j - 1]!, q)),
          ),
      );
      if (!onPin && !onOther) {
        issues.push({
          level: "warning",
          code: "dangling-wire",
          message: `A wire ends in empty space at (${end.x}, ${end.y}).`,
          hint: "Drag the part so its pin sits on the wire end, or delete the wire and redraw it from pin to pin.",
          at: end,
        });
      }
    }
  }

  // 3) Loops of voltage sources / 0 Ω parts → short circuit (the matrix cannot be solved).
  const vs = new Sets();
  const railLabels = new Set<string>();
  for (const { inst, def } of parts) {
    if (!VOLTAGE_LIKE.has(def.model)) continue;
    if (def.model === "RAIL") {
      // rails with the same voltage are one source in the solver
      const label = String(inst.params["v"]);
      if (railLabels.has(label)) continue;
      railLabels.add(label);
    }
    const nets = net.pinNet[inst.id] ?? [];
    const a = nets[0]!;
    const b = def.model === "RAIL" ? 0 : nets[1]!;
    if (a === undefined || b === undefined) continue;
    if (a === b) {
      if (def.model === "METER_A" || def.model === "L" || def.model === "RL") continue; // harmless
      issues.push({
        level: "error",
        code: "source-shorted",
        message: `${inst.ref} (${nameOf(def)}) is short-circuited: both of its terminals are on the same wire.`,
        hint: "Its + and − are joined directly. Remove the wire that connects them, or put a load (resistor, LED…) between them.",
        partId: inst.id,
      });
      continue;
    }
    if (!vs.union(a, b)) {
      // a and b were already joined by other voltage-like parts → loop
      const culprits = parts
        .filter((p) => VOLTAGE_LIKE.has(p.def.model) && p.inst.id !== inst.id)
        .filter((p) => {
          const n = net.pinNet[p.inst.id] ?? [];
          const pa = n[0]!;
          const pb = p.def.model === "RAIL" ? 0 : n[1]!;
          return [a, b].includes(pa) || [a, b].includes(pb);
        })
        .map((p) => p.inst.ref);
      const isMeter = def.model === "METER_A";
      issues.push({
        level: "error",
        code: "source-loop",
        message: isMeter
          ? `${inst.ref} (ammeter) is connected in parallel with ${culprits.join(", ") || "a source"} — this short-circuits it.`
          : `${inst.ref} forms a short-circuit loop with ${culprits.join(", ") || "another source"}.`,
        hint: isMeter
          ? "An ammeter has ~0 Ω. Connect it IN SERIES with the load (in the path of the current), never directly across a battery."
          : "Two voltage sources, ammeters or inductors connected directly in parallel (or in a closed loop) cannot be solved. Add a resistor in the loop or remove one source.",
        partId: inst.id,
      });
    }
  }

  // 4) Nodes with no DC path to ground (only capacitors / current sources).
  if (net.groundNet !== null) {
    const dc = new Sets();
    for (const { inst, def } of parts) {
      if (NO_DC_PATH.has(def.model)) continue;
      const nets = net.pinNet[inst.id] ?? [];
      if (def.model === "RAIL") dc.union(nets[0]!, 0);
      for (let i = 1; i < nets.length; i++) dc.union(nets[0]!, nets[i]!);
    }
    const reported = new Set<number>();
    // parts already flagged as (partly) unwired explain themselves; don't repeat them here
    const flagged = new Set(
      issues
        .filter((i) => i.code === "part-unconnected" || i.code === "open-pin")
        .map((i) => i.partId),
    );
    for (const { inst, def } of parts) {
      if (NO_DC_PATH.has(def.model) && def.model !== "C") continue;
      if (flagged.has(inst.id)) continue;
      for (const n of net.pinNet[inst.id] ?? []) {
        if (n === 0 || reported.has(dc.find(n))) continue;
        if (dc.find(n) !== dc.find(0)) {
          // is this net actually connected to something by a capacitor? then it floats at DC
          reported.add(dc.find(n));
          issues.push({
            level: "warning",
            code: "floating-node",
            message: `Part of the circuit around ${inst.ref} has no DC path to Ground.`,
            hint: "Only capacitors (or nothing) connect it to the rest. Add a Ground or a resistor to Ground on that side so its voltage is defined.",
            partId: inst.id,
          });
        }
      }
    }
  }

  // 5) Time-varying sources in a DC analysis.
  if (circuit.analysis.type === "op") {
    const ac = parts.find(
      (p) =>
        p.def.model === "VAC" ||
        p.def.model === "VPULSE" ||
        (p.def.model === "MCU" && String(p.inst.params["fn"] ?? p.def.defaults["fn"]) === "blink"),
    );
    if (ac) {
      issues.push({
        level: "info",
        code: "ac-in-dc",
        message: `${ac.inst.ref} changes with time, but the analysis is DC (steady state).`,
        hint: "In DC an AC/pulse source is frozen at t = 0 (0 V), so meters read 0. Run uses Transient automatically for such circuits.",
        partId: ac.inst.id,
      });
    }
  }

  return issues;
}

/** Checks on the solved values (over-current, reversed LEDs, overloaded parts…). */
export function resultIssues(
  circuit: Circuit,
  parts: Record<string, PartResult>,
  net: Netlist,
): Issue[] {
  const issues: Issue[] = [];
  for (const inst of circuit.parts) {
    const def = getPart(inst.partId);
    const r = parts[inst.id];
    if (!def || !r) continue;
    const nets = net.pinNet[inst.id] ?? [];
    if (
      (def.model === "METER_V" || def.model === "METER_A") &&
      nets.length === 2 &&
      nets[0] === nets[1]
    ) {
      issues.push({
        level: "warning",
        code: "meter-same-node",
        message: `${inst.ref} reads 0 because both of its pins are on the same wire.`,
        hint:
          def.model === "METER_V"
            ? "Move one lead to the other side of the part you want to measure."
            : "The ammeter is bypassed by a wire. Remove the wire that runs alongside it.",
        partId: inst.id,
      });
    }
    if (def.kind === "led") {
      if (r.i > 0.03)
        issues.push({
          level: "warning",
          code: "led-overcurrent",
          message: `${inst.ref} carries ${(r.i * 1000).toFixed(1)} mA — a standard LED is rated about 20 mA and would burn out.`,
          hint: "Add (or increase) a series resistor: R ≈ (Vsupply − Vled) ÷ 0.015 A.",
          partId: inst.id,
        });
      else if (r.v < -1)
        issues.push({
          level: "info",
          code: "led-reversed",
          message: `${inst.ref} is reverse-biased, so it stays off.`,
          hint: "Rotate it twice (R R): the anode (triangle side) must face the positive supply.",
          partId: inst.id,
        });
    }
    if (def.model === "R" && /1\/4W/.test(def.name) && Math.abs(r.p) > 0.25)
      issues.push({
        level: "warning",
        code: "resistor-power",
        message: `${inst.ref} dissipates ${Math.abs(r.p).toFixed(2)} W — more than its 0.25 W rating; it would overheat.`,
        hint: "Use a higher resistance or a 1 W / 5 W power resistor.",
        partId: inst.id,
      });
    if ((def.model === "V" || def.model === "VAC") && Math.abs(r.i) > 3 && def.kind === "battery")
      issues.push({
        level: "warning",
        code: "battery-overload",
        message: `${inst.ref} supplies ${Math.abs(r.i).toFixed(1)} A — this is close to a short circuit.`,
        hint: "Check for a wire or very small resistance directly across the battery.",
        partId: inst.id,
      });
  }
  return issues;
}

export const issueKey = (i: Issue) => `${i.code}|${i.partId ?? ""}|${i.at ? key(i.at) : ""}`;
