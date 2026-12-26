import { getPart } from "./parts";
import { key, onSegment, pinPositions, type Circuit, type Pt } from "./model";
import type { PartResult } from "./solver";

/** A straight piece of wire with the current flowing from a to b (A). */
export type FlowSegment = { a: Pt; b: Pt; i: number };

/**
 * Splits wires at every pin and junction, then pushes the pin currents through a
 * spanning tree of each connected wire group. Redundant loops carry zero, which is
 * fine for animation. Used to draw moving "electrons" along wires.
 */
export function wireFlows(circuit: Circuit, parts: Record<string, PartResult>): FlowSegment[] {
  // Injection at each point: current leaving a part pin into the wire network.
  const inject = new Map<string, number>();
  const points: Pt[] = [];
  for (const inst of circuit.parts) {
    const def = getPart(inst.partId);
    const res = parts[inst.id];
    if (!def) continue;
    pinPositions(inst, def).forEach((p, idx) => {
      points.push(p);
      const into = res?.pinCurrents[idx] ?? 0; // current into the part through this pin
      inject.set(key(p), (inject.get(key(p)) ?? 0) - into);
    });
  }
  for (const w of circuit.wires) points.push(...w.points);

  // Split each segment at every point lying on it.
  type Edge = { a: Pt; b: Pt; ka: string; kb: string };
  const edges: Edge[] = [];
  for (const w of circuit.wires) {
    for (let i = 0; i < w.points.length - 1; i++) {
      const a = w.points[i]!;
      const b = w.points[i + 1]!;
      const on = points.filter(
        (p) => onSegment(p, a, b) || (p.x === a.x && p.y === a.y) || (p.x === b.x && p.y === b.y),
      );
      const len2 = (p: Pt) => (p.x - a.x) ** 2 + (p.y - a.y) ** 2;
      const uniq = [...new Map(on.map((p) => [key(p), p])).values()].sort(
        (p, q) => len2(p) - len2(q),
      );
      for (let j = 0; j < uniq.length - 1; j++) {
        const p = uniq[j]!;
        const q = uniq[j + 1]!;
        edges.push({ a: p, b: q, ka: key(p), kb: key(q) });
      }
    }
  }

  const adj = new Map<string, { e: number; other: string }[]>();
  edges.forEach((e, idx) => {
    if (!adj.has(e.ka)) adj.set(e.ka, []);
    if (!adj.has(e.kb)) adj.set(e.kb, []);
    adj.get(e.ka)!.push({ e: idx, other: e.kb });
    adj.get(e.kb)!.push({ e: idx, other: e.ka });
  });

  const flow = new Array<number>(edges.length).fill(0);
  const seen = new Set<string>();
  for (const root of adj.keys()) {
    if (seen.has(root)) continue;
    // BFS tree
    const order: string[] = [];
    const parent = new Map<string, { node: string; e: number } | null>();
    parent.set(root, null);
    seen.add(root);
    const queue = [root];
    while (queue.length) {
      const u = queue.shift()!;
      order.push(u);
      for (const { e, other } of adj.get(u) ?? []) {
        if (seen.has(other)) continue;
        seen.add(other);
        parent.set(other, { node: u, e });
        queue.push(other);
      }
    }
    // Post-order: each subtree's net injection flows toward the root.
    const sub = new Map<string, number>();
    for (const k of order) sub.set(k, inject.get(k) ?? 0);
    for (let i = order.length - 1; i > 0; i--) {
      const k = order[i]!;
      const par = parent.get(k)!;
      const amount = sub.get(k)!; // flows k → parent
      const e = edges[par.e]!;
      flow[par.e] = e.ka === k ? amount : -amount;
      sub.set(par.node, sub.get(par.node)! + amount);
    }
  }

  return edges.map((e, i) => ({ a: e.a, b: e.b, i: flow[i]! }));
}
