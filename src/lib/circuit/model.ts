import { getPart, type PartDef } from "./parts";

/** Saved circuit format (structured data, not a picture). */
export type Pt = { x: number; y: number };
export type ParamValue = number | string | boolean;

export type PartInstance = {
  id: string;
  partId: string;
  /** Reference designator shown on the schematic: R1, C2, U3… */
  ref: string;
  x: number;
  y: number;
  /** Quarter turns clockwise. */
  rot: 0 | 1 | 2 | 3;
  flip?: boolean;
  params: Record<string, ParamValue>;
};

export type Wire = { id: string; points: Pt[] };

export type Analysis = { type: "op" } | { type: "tran"; stop: number; step: number };

export type Circuit = {
  format: "swift-circuit";
  version: 1;
  name: string;
  parts: PartInstance[];
  wires: Wire[];
  analysis: Analysis;
};

export const GRID = 10;
export const snap = (v: number) => Math.round(v / GRID) * GRID;
export const key = (p: Pt) => `${p.x},${p.y}`;

export function emptyCircuit(name = "Saketi mpya"): Circuit {
  return {
    format: "swift-circuit",
    version: 1,
    name,
    parts: [],
    wires: [],
    analysis: { type: "op" },
  };
}

let counter = 0;
export const uid = (prefix: string) =>
  `${prefix}${Date.now().toString(36)}${(counter++).toString(36)}${Math.random().toString(36).slice(2, 5)}`;

/** Rotate/flip a point given in part-local coordinates. */
export function transform(local: Pt, inst: Pick<PartInstance, "x" | "y" | "rot" | "flip">): Pt {
  let { x, y } = local;
  if (inst.flip) x = -x;
  for (let i = 0; i < inst.rot; i++) [x, y] = [-y, x];
  return { x: inst.x + x, y: inst.y + y };
}

export function pinPositions(inst: PartInstance, def = getPart(inst.partId)) {
  if (!def) return [];
  return def.pins.map((pin, index) => ({ ...transform(pin, inst), name: pin.name, index }));
}

/** Local bounding box of a part's drawing, used for hit tests and selection. */
export function localBounds(def: PartDef) {
  if (def.kind === "ic" && def.box) {
    const xs = def.pins.map((p) => p.x);
    return {
      x0: Math.min(-def.box.w / 2, ...xs),
      x1: Math.max(def.box.w / 2, ...xs),
      y0: -def.box.h / 2 - 14,
      y1: def.box.h / 2,
    };
  }
  const xs = def.pins.map((p) => p.x);
  const ys = def.pins.map((p) => p.y);
  return {
    x0: Math.min(-30, ...xs),
    x1: Math.max(30, ...xs),
    y0: Math.min(-24, ...ys),
    y1: Math.max(24, ...ys),
  };
}

export function worldBounds(inst: PartInstance, def = getPart(inst.partId)) {
  if (!def) return { x0: inst.x - 20, y0: inst.y - 20, x1: inst.x + 20, y1: inst.y + 20 };
  const b = localBounds(def);
  const corners = [
    transform({ x: b.x0, y: b.y0 }, inst),
    transform({ x: b.x1, y: b.y0 }, inst),
    transform({ x: b.x0, y: b.y1 }, inst),
    transform({ x: b.x1, y: b.y1 }, inst),
  ];
  return {
    x0: Math.min(...corners.map((c) => c.x)),
    x1: Math.max(...corners.map((c) => c.x)),
    y0: Math.min(...corners.map((c) => c.y)),
    y1: Math.max(...corners.map((c) => c.y)),
  };
}

/** Next free designator for a prefix: R1, R2… */
export function nextRef(circuit: Circuit, prefix: string) {
  const used = new Set(circuit.parts.map((p) => p.ref));
  for (let n = 1; ; n++) if (!used.has(`${prefix}${n}`)) return `${prefix}${n}`;
}

export function newInstance(circuit: Circuit, partId: string, at: Pt): PartInstance | null {
  const def = getPart(partId);
  if (!def) return null;
  return {
    id: uid("p"),
    partId,
    ref: def.model === "GND" ? "GND" : def.model === "RAIL" ? "VCC" : nextRef(circuit, def.ref),
    x: snap(at.x),
    y: snap(at.y),
    rot: 0,
    params: { ...def.defaults },
  };
}

/** Distance from point to segment, and the closest grid point on it. */
export function nearestOnSegment(p: Pt, a: Pt, b: Pt) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2));
  const q = { x: a.x + t * dx, y: a.y + t * dy };
  return { d: Math.hypot(p.x - q.x, p.y - q.y), q: { x: snap(q.x), y: snap(q.y) }, t };
}

/** Does grid point q lie on segment a–b (axis-aligned or not)? */
export function onSegment(q: Pt, a: Pt, b: Pt) {
  const cross = (b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x);
  if (Math.abs(cross) > 1e-6) return false;
  return (
    q.x >= Math.min(a.x, b.x) - 1e-6 &&
    q.x <= Math.max(a.x, b.x) + 1e-6 &&
    q.y >= Math.min(a.y, b.y) - 1e-6 &&
    q.y <= Math.max(a.y, b.y) + 1e-6
  );
}

/** Insert vertex q into a wire if it lies on one of its segments (so others can join there). */
export function splitWireAt(wire: Wire, q: Pt): Wire | null {
  for (let i = 0; i < wire.points.length - 1; i++) {
    const a = wire.points[i]!;
    const b = wire.points[i + 1]!;
    if ((a.x === q.x && a.y === q.y) || (b.x === q.x && b.y === q.y)) return wire;
    if (onSegment(q, a, b)) {
      const points = [...wire.points];
      points.splice(i + 1, 0, q);
      return { ...wire, points };
    }
  }
  return null;
}

/** Remove zero-length and collinear middle points. */
export function simplify(points: Pt[]): Pt[] {
  const out: Pt[] = [];
  for (const p of points) {
    const last = out[out.length - 1];
    if (last && last.x === p.x && last.y === p.y) continue;
    out.push(p);
  }
  for (let i = out.length - 2; i >= 1; i--) {
    const a = out[i - 1]!;
    const b = out[i]!;
    const c = out[i + 1]!;
    if ((a.x === b.x && b.x === c.x) || (a.y === b.y && b.y === c.y)) out.splice(i, 1);
  }
  return out;
}
