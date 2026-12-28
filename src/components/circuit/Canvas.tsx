import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
} from "react";
import { getPart } from "@/lib/circuit/parts";
import {
  key,
  nearestOnSegment,
  onSegment,
  pinPositions,
  simplify,
  snap,
  uid,
  worldBounds,
  type Circuit,
  type PartInstance,
  type Pt,
  type Wire,
} from "@/lib/circuit/model";
import type { PartResult } from "@/lib/circuit/solver";
import type { Issue } from "@/lib/circuit/netlist";
import type { FlowSegment } from "@/lib/circuit/flow";
import { formatSI } from "@/lib/circuit/units";
import { PartSymbol, SymbolDefs } from "./Symbol";

export type View = { x: number; y: number; k: number };
export type Selection = { parts: string[]; wires: string[] };
export type Tool =
  { type: "select" } | { type: "wire" } | { type: "place"; partId: string; rot: 0 | 1 | 2 | 3 };

export type Overlay = {
  parts: Record<string, PartResult>;
  flows: FlowSegment[];
  /** net voltage tags: point + volts */
  tags: { at: Pt; v: number }[];
};

type Props = {
  circuit: Circuit;
  view: View;
  setView: (v: View | ((v: View) => View)) => void;
  selection: Selection;
  setSelection: (s: Selection) => void;
  tool: Tool;
  setTool: (t: Tool) => void;
  /** Replace the circuit. `commit=false` for live drags (no undo step yet). */
  onChange: (c: Circuit, commit?: boolean) => void;
  /** Called at the start of a drag so the pre-drag state becomes one undo step. */
  onBegin: () => void;
  onCommit: () => void;
  overlay: Overlay | null;
  showFlow: boolean;
  running: boolean;
  onToggleSwitch: (partId: string) => void;
  /** Ask the studio to open properties (mobile long-press / double-click). */
  onInspect?: () => void;
  /** problems to mark on the board (open pins, shorts…) */
  issues?: Issue[];
};

type Drag =
  | { type: "pan"; sx: number; sy: number; view: View; moved: boolean }
  | { type: "marquee"; a: Pt; b: Pt }
  | {
      type: "move";
      start: Pt;
      base: Circuit;
      ids: Set<string>;
      wireIds: Set<string>;
      ends: { wireId: string; end: "first" | "last" }[];
      moved: boolean;
      clickPart: string | null;
    }
  | { type: "pinch"; d0: number; c0: Pt; view: View };

const HIT_PIN = 8;
const HIT_WIRE = 6;

function route(a: Pt, b: Pt, horizontalFirst: boolean): Pt[] {
  if (a.x === b.x || a.y === b.y) return [a, b];
  return horizontalFirst ? [a, { x: b.x, y: a.y }, b] : [a, { x: a.x, y: b.y }, b];
}

export function CircuitCanvas(props: Props) {
  const {
    circuit,
    view,
    setView,
    selection,
    setSelection,
    tool,
    setTool,
    onChange,
    onBegin,
    onCommit,
    overlay,
    showFlow,
    running,
  } = props;
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<Drag | null>(null);
  const pointers = useRef(new Map<number, Pt>());
  const [cursor, setCursor] = useState<Pt | null>(null);
  const [draft, setDraft] = useState<Pt[] | null>(null);
  const [marquee, setMarquee] = useState<{ a: Pt; b: Pt } | null>(null);
  const [hoverPin, setHoverPin] = useState<Pt | null>(null);
  const downAt = useRef<{ x: number; y: number; t: number } | null>(null);

  const toWorld = useCallback(
    (clientX: number, clientY: number): Pt => {
      const r = svgRef.current?.getBoundingClientRect();
      const sx = clientX - (r?.left ?? 0);
      const sy = clientY - (r?.top ?? 0);
      return { x: (sx - view.x) / view.k, y: (sy - view.y) / view.k };
    },
    [view],
  );

  const pins = useMemo(
    () =>
      circuit.parts.flatMap((inst) => {
        const def = getPart(inst.partId);
        return def ? pinPositions(inst, def).map((p) => ({ ...p, partId: inst.id })) : [];
      }),
    [circuit.parts],
  );

  const hitPin = useCallback(
    (w: Pt) => {
      let best: (typeof pins)[number] | null = null;
      let bd = HIT_PIN / Math.min(view.k, 1.5);
      for (const p of pins) {
        const d = Math.hypot(p.x - w.x, p.y - w.y);
        if (d < bd) {
          bd = d;
          best = p;
        }
      }
      return best;
    },
    [pins, view.k],
  );

  const hitPart = useCallback(
    (w: Pt) => {
      for (let i = circuit.parts.length - 1; i >= 0; i--) {
        const inst = circuit.parts[i]!;
        const b = worldBounds(inst);
        if (w.x >= b.x0 - 4 && w.x <= b.x1 + 4 && w.y >= b.y0 - 4 && w.y <= b.y1 + 4) return inst;
      }
      return null;
    },
    [circuit.parts],
  );

  const hitWire = useCallback(
    (w: Pt) => {
      const tol = HIT_WIRE / Math.min(view.k, 1.5);
      for (let i = circuit.wires.length - 1; i >= 0; i--) {
        const wire = circuit.wires[i]!;
        for (let j = 0; j < wire.points.length - 1; j++) {
          const r = nearestOnSegment(w, wire.points[j]!, wire.points[j + 1]!);
          if (r.d < tol) return { wire, q: r.q };
        }
      }
      return null;
    },
    [circuit.wires, view.k],
  );

  // Junction dots where three or more conductors meet.
  const junctions = useMemo(() => {
    const deg = new Map<string, number>();
    const add = (p: Pt, n = 1) => deg.set(key(p), (deg.get(key(p)) ?? 0) + n);
    const all: Pt[] = [];
    for (const w of circuit.wires) {
      w.points.forEach((p, i) => {
        all.push(p);
        add(p, i === 0 || i === w.points.length - 1 ? 1 : 2);
      });
    }
    for (const p of pins) {
      if (deg.has(key(p))) add(p, 1);
    }
    for (const w of circuit.wires) {
      for (let i = 0; i < w.points.length - 1; i++) {
        const a = w.points[i]!;
        const b = w.points[i + 1]!;
        for (const p of all) {
          if ((p.x === a.x && p.y === a.y) || (p.x === b.x && p.y === b.y)) continue;
          if (onSegment(p, a, b)) add(p, 2);
        }
        for (const p of pins) {
          if ((p.x === a.x && p.y === a.y) || (p.x === b.x && p.y === b.y)) continue;
          if (onSegment(p, a, b)) add(p, 2);
        }
      }
    }
    return [...deg.entries()]
      .filter(([, d]) => d >= 3)
      .map(([k]) => {
        const [x, y] = k.split(",").map(Number);
        return { x: x!, y: y! };
      });
  }, [circuit.wires, pins]);

  /* ----------------------------- wire drafting ----------------------------- */

  const finishDraft = useCallback(
    (pts: Pt[]) => {
      const points = simplify(pts);
      setDraft(null);
      if (points.length < 2) return;
      onChange({ ...circuit, wires: [...circuit.wires, { id: uid("w"), points }] });
    },
    [circuit, onChange],
  );

  const draftPreview = useMemo(() => {
    if (!draft || !cursor) return null;
    const last = draft[draft.length - 1]!;
    const c = { x: snap(cursor.x), y: snap(cursor.y) };
    const horiz = Math.abs(c.x - last.x) >= Math.abs(c.y - last.y);
    return [...draft.slice(0, -1), ...route(last, c, horiz)];
  }, [draft, cursor]);

  /* -------------------------------- pointers ------------------------------- */

  const startMove = (w: Pt, part: PartInstance | null, wire: Wire | null) => {
    let sel = selection;
    if (part && !selection.parts.includes(part.id)) sel = { parts: [part.id], wires: [] };
    if (wire && !selection.wires.includes(wire.id)) sel = { parts: [], wires: [wire.id] };
    setSelection(sel);
    const ids = new Set(sel.parts);
    const wireIds = new Set(sel.wires);
    const movingPins = new Set(
      circuit.parts.filter((p) => ids.has(p.id)).flatMap((p) => pinPositions(p).map((q) => key(q))),
    );
    const ends: { wireId: string; end: "first" | "last" }[] = [];
    for (const wr of circuit.wires) {
      if (wireIds.has(wr.id)) continue;
      const first = movingPins.has(key(wr.points[0]!));
      const last = movingPins.has(key(wr.points[wr.points.length - 1]!));
      if (first && last) wireIds.add(wr.id);
      else if (first) ends.push({ wireId: wr.id, end: "first" });
      else if (last) ends.push({ wireId: wr.id, end: "last" });
    }
    drag.current = {
      type: "move",
      start: w,
      base: circuit,
      ids,
      wireIds,
      ends,
      moved: false,
      clickPart: part?.id ?? null,
    };
  };

  const applyMove = (d: Extract<Drag, { type: "move" }>, w: Pt) => {
    const dx = snap(w.x - d.start.x);
    const dy = snap(w.y - d.start.y);
    if (!d.moved && dx === 0 && dy === 0) return;
    if (!d.moved) {
      d.moved = true;
      onBegin();
    }
    const parts = d.base.parts.map((p) =>
      d.ids.has(p.id) ? { ...p, x: p.x + dx, y: p.y + dy } : p,
    );
    const endsBy = new Map(d.ends.map((e) => [e.wireId + e.end, true]));
    const wires = d.base.wires.map((wr) => {
      if (d.wireIds.has(wr.id))
        return { ...wr, points: wr.points.map((p) => ({ x: p.x + dx, y: p.y + dy })) };
      const f = endsBy.has(wr.id + "first");
      const l = endsBy.has(wr.id + "last");
      if (!f && !l) return wr;
      let pts = wr.points.map((p) => ({ ...p }));
      const moveEnd = (idx: number, nIdx: number) => {
        const p = pts[idx]!;
        const n = pts[nIdx]!;
        const horizontal = p.y === n.y;
        const np = { x: p.x + dx, y: p.y + dy };
        if (pts.length === 2) {
          // add a corner to stay orthogonal
          const other = n;
          const corner = horizontal ? { x: other.x, y: np.y } : { x: np.x, y: other.y };
          pts = idx === 0 ? [np, corner, other] : [other, corner, np];
          return;
        }
        pts[idx] = np;
        if (horizontal) pts[nIdx] = { x: n.x, y: n.y + dy };
        else pts[nIdx] = { x: n.x + dx, y: n.y };
      };
      if (f) moveEnd(0, 1);
      if (l) moveEnd(pts.length - 1, pts.length - 2);
      return { ...wr, points: simplify(pts) };
    });
    onChange({ ...d.base, parts, wires }, false);
  };

  const onPointerDown = (e: RPointerEvent<SVGSVGElement>) => {
    svgRef.current?.setPointerCapture(e.pointerId);
    const w = toWorld(e.clientX, e.clientY);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    downAt.current = { x: e.clientX, y: e.clientY, t: Date.now() };

    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()] as [Pt, Pt];
      drag.current = {
        type: "pinch",
        d0: Math.hypot(a.x - b.x, a.y - b.y),
        c0: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        view,
      };
      return;
    }
    if (e.button === 1 || e.button === 2) {
      drag.current = { type: "pan", sx: e.clientX, sy: e.clientY, view, moved: false };
      return;
    }

    if (tool.type === "place") return; // placed on pointer up

    const pin = hitPin(w);
    if (draft) return; // clicks while drafting are handled on pointer up

    if (pin && !running) {
      setDraft([{ x: pin.x, y: pin.y }]);
      return;
    }
    if (tool.type === "wire") {
      const hw = hitWire(w);
      setDraft([hw ? hw.q : { x: snap(w.x), y: snap(w.y) }]);
      return;
    }
    const part = hitPart(w);
    if (part) {
      if (running) {
        drag.current = {
          type: "move",
          start: w,
          base: circuit,
          ids: new Set(),
          wireIds: new Set(),
          ends: [],
          moved: false,
          clickPart: part.id,
        };
        setSelection({ parts: [part.id], wires: [] });
        return;
      }
      if (e.shiftKey) {
        const has = selection.parts.includes(part.id);
        setSelection({
          ...selection,
          parts: has ? selection.parts.filter((x) => x !== part.id) : [...selection.parts, part.id],
        });
        return;
      }
      startMove(w, part, null);
      return;
    }
    const hw = hitWire(w);
    if (hw && !running) {
      startMove(w, null, hw.wire);
      return;
    }
    if (e.shiftKey && !running) {
      drag.current = { type: "marquee", a: w, b: w };
      setMarquee({ a: w, b: w });
      return;
    }
    drag.current = { type: "pan", sx: e.clientX, sy: e.clientY, view, moved: false };
  };

  const onPointerMove = (e: RPointerEvent<SVGSVGElement>) => {
    const w = toWorld(e.clientX, e.clientY);
    setCursor(w);
    if (pointers.current.has(e.pointerId))
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pin = hitPin(w);
    setHoverPin(pin ? { x: pin.x, y: pin.y } : null);
    const d = drag.current;
    if (!d) return;
    if (d.type === "pinch") {
      const [a, b] = [...pointers.current.values()] as [Pt, Pt];
      if (!a || !b) return;
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const r = svgRef.current!.getBoundingClientRect();
      const k = Math.min(4, Math.max(0.2, d.view.k * (dist / d.d0)));
      const wx = (d.c0.x - r.left - d.view.x) / d.view.k;
      const wy = (d.c0.y - r.top - d.view.y) / d.view.k;
      setView({ k, x: c.x - r.left - wx * k, y: c.y - r.top - wy * k });
      return;
    }
    if (d.type === "pan") {
      const dx = e.clientX - d.sx;
      const dy = e.clientY - d.sy;
      if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true;
      setView({ ...d.view, x: d.view.x + dx, y: d.view.y + dy });
      return;
    }
    if (d.type === "marquee") {
      d.b = w;
      setMarquee({ a: d.a, b: w });
      return;
    }
    if (d.type === "move" && !running) applyMove(d, w);
  };

  const onPointerUp = (e: RPointerEvent<SVGSVGElement>) => {
    const w = toWorld(e.clientX, e.clientY);
    pointers.current.delete(e.pointerId);
    const d = drag.current;
    const down = downAt.current;
    const click = down ? Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6 : true;

    if (d?.type === "pinch") {
      if (pointers.current.size < 2) drag.current = null;
      return;
    }
    drag.current = null;

    if (tool.type === "place" && click) {
      const def = getPart(tool.partId);
      if (!def) return;
      const inst: PartInstance = {
        id: uid("p"),
        partId: def.id,
        ref:
          def.model === "GND" ? "GND" : def.model === "RAIL" ? "VCC" : nextFree(circuit, def.ref),
        x: snap(w.x),
        y: snap(w.y),
        rot: tool.rot,
        params: { ...def.defaults },
      };
      onChange({ ...circuit, parts: [...circuit.parts, inst] });
      setSelection({ parts: [inst.id], wires: [] });
      if (!e.shiftKey) setTool({ type: "select" });
      return;
    }

    if (draft) {
      const last = draft[draft.length - 1]!;
      const pin = hitPin(w);
      const hw = hitWire(w);
      const target = pin ? { x: pin.x, y: pin.y } : hw ? hw.q : { x: snap(w.x), y: snap(w.y) };
      if (target.x === last.x && target.y === last.y) {
        // A tap on the starting point: keep drafting (tap again elsewhere to route).
        if (draft.length > 1) finishDraft(draft);
        return;
      }
      const horiz = Math.abs(target.x - last.x) >= Math.abs(target.y - last.y);
      const pts = [...draft.slice(0, -1), ...route(last, target, horiz)];
      const endsOnSomething =
        Boolean(pin) ||
        Boolean(hw) ||
        circuit.wires.some((wr) => wr.points.some((p) => p.x === target.x && p.y === target.y));
      if (endsOnSomething) finishDraft(pts);
      else setDraft(pts);
      return;
    }

    if (d?.type === "marquee") {
      const x0 = Math.min(d.a.x, d.b.x);
      const x1 = Math.max(d.a.x, d.b.x);
      const y0 = Math.min(d.a.y, d.b.y);
      const y1 = Math.max(d.a.y, d.b.y);
      const inside = (p: Pt) => p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1;
      setSelection({
        parts: circuit.parts.filter((p) => inside({ x: p.x, y: p.y })).map((p) => p.id),
        wires: circuit.wires.filter((wr) => wr.points.every(inside)).map((wr) => wr.id),
      });
      setMarquee(null);
      return;
    }
    if (d?.type === "move") {
      if (d.moved) onCommit();
      else if (click && running && d.clickPart) {
        const inst = circuit.parts.find((p) => p.id === d.clickPart);
        const def = inst && getPart(inst.partId);
        if (def && (def.model === "SW" || def.model === "SPDT")) props.onToggleSwitch(inst.id);
      }
      return;
    }
    if (d?.type === "pan" && !d.moved && click) setSelection({ parts: [], wires: [] });
  };

  const onDoubleClick = (e: React.MouseEvent) => {
    if (draft) {
      finishDraft(draft);
      return;
    }
    const w = toWorld(e.clientX, e.clientY);
    if (hitPart(w)) props.onInspect?.();
  };

  const onWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault();
      const r = svgRef.current!.getBoundingClientRect();
      const sx = e.clientX - r.left;
      const sy = e.clientY - r.top;
      setView((v) => {
        const k = Math.min(4, Math.max(0.2, v.k * Math.exp(-e.deltaY * 0.0015)));
        const wx = (sx - v.x) / v.k;
        const wy = (sy - v.y) / v.k;
        return { k, x: sx - wx * k, y: sy - wy * k };
      });
    },
    [setView],
  );

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [onWheel]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (draft) setDraft(null);
        else if (tool.type !== "select") setTool({ type: "select" });
      }
      if (e.key === "Enter" && draft) finishDraft(draft);
      if ((e.key === "r" || e.key === "R") && tool.type === "place" && !e.ctrlKey && !e.metaKey) {
        setTool({ ...tool, rot: ((tool.rot + 1) % 4) as 0 | 1 | 2 | 3 });
        e.stopPropagation();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [draft, finishDraft, setTool, tool]);

  useEffect(() => {
    if (tool.type !== "wire") return;
    return () => setDraft(null);
  }, [tool.type]);

  /* --------------------------------- render -------------------------------- */

  const ghost =
    tool.type === "place" && cursor
      ? (() => {
          const def = getPart(tool.partId);
          if (!def) return null;
          const x = snap(cursor.x);
          const y = snap(cursor.y);
          return (
            <g
              transform={`translate(${x} ${y}) rotate(${tool.rot * 90})`}
              className="text-emerald-300"
              opacity={0.6}
            >
              <PartSymbol def={def} params={def.defaults} rot={tool.rot} />
            </g>
          );
        })()
      : null;

  const grid = 10 * view.k;
  const major = 50 * view.k;

  return (
    <svg
      ref={svgRef}
      className="h-full w-full touch-none select-none"
      style={{
        cursor:
          tool.type === "place" || tool.type === "wire" || draft
            ? "crosshair"
            : hoverPin
              ? "crosshair"
              : "default",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={(e) => {
        pointers.current.delete(e.pointerId);
        drag.current = null;
      }}
      onPointerLeave={() => setCursor(null)}
      onDoubleClick={onDoubleClick}
      onContextMenu={(e) => e.preventDefault()}
      role="application"
      aria-label="Schematic"
    >
      <defs>
        <pattern
          id="cl-grid-minor"
          width={grid}
          height={grid}
          patternUnits="userSpaceOnUse"
          x={view.x % grid}
          y={view.y % grid}
        >
          <circle cx={0.75} cy={0.75} r={0.75} fill="#2a4a55" opacity={view.k > 0.6 ? 0.9 : 0} />
        </pattern>
        <pattern
          id="cl-grid-major"
          width={major}
          height={major}
          patternUnits="userSpaceOnUse"
          x={view.x % major}
          y={view.y % major}
        >
          <rect width={major} height={major} fill="url(#cl-grid-minor)" />
          <circle cx={1} cy={1} r={1.3} fill="#3b6b78" />
        </pattern>
        <style>{`@keyframes clflow{to{stroke-dashoffset:-24}} .cl-flow{animation:clflow linear infinite}`}</style>
      </defs>
      <SymbolDefs />
      <rect data-grid="1" width="100%" height="100%" fill="url(#cl-grid-major)" />

      <g data-world="1" transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
        {/* wires */}
        {circuit.wires.map((wr) => {
          const sel = selection.wires.includes(wr.id);
          return (
            <polyline
              key={wr.id}
              points={wr.points.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="none"
              stroke={sel ? "#fbbf24" : "#4ade80"}
              strokeWidth={sel ? 3 : 2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          );
        })}

        {/* current flow */}
        {showFlow && overlay
          ? overlay.flows
              .filter((f) => Math.abs(f.i) > 2e-6 && (f.a.x !== f.b.x || f.a.y !== f.b.y))
              .map((f, i) => {
                const a = f.i > 0 ? f.a : f.b;
                const b = f.i > 0 ? f.b : f.a;
                const mag = Math.abs(f.i);
                const dur = Math.max(0.25, Math.min(3, 1.4 - 0.45 * Math.log10(mag / 1e-3)));
                return (
                  <line
                    key={i}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="#fde68a"
                    strokeWidth={Math.min(4, 2 + Math.log10(1 + mag * 1000) * 0.6)}
                    strokeDasharray="3 9"
                    strokeLinecap="round"
                    className="cl-flow"
                    style={{ animationDuration: `${dur}s` }}
                    opacity={0.9}
                  />
                );
              })
          : null}

        {junctions.map((p) => (
          <circle key={key(p)} cx={p.x} cy={p.y} r={3.5} fill="#4ade80" />
        ))}

        {/* parts */}
        {circuit.parts.map((inst) => {
          const def = getPart(inst.partId);
          if (!def) return null;
          const res = overlay?.parts[inst.id];
          const sel = selection.parts.includes(inst.id);
          const b = worldBounds(inst, def);
          const vertical = inst.rot % 2 === 1;
          const value = def.label ? def.label({ ...def.defaults, ...inst.params }) : "";
          const showRef = def.model !== "GND" && def.model !== "RAIL";
          const labelAt =
            def.kind === "ic"
              ? { x: (b.x0 + b.x1) / 2, y: b.y0 - 4 }
              : vertical
                ? {
                    x: b.x1 + (def.kind === "led" || def.kind === "photodiode" ? 16 : 8),
                    y: (b.y0 + b.y1) / 2,
                  }
                : { x: (b.x0 + b.x1) / 2, y: b.y0 - 4 };
          const reading = res?.reading;
          const unit = def.model === "METER_A" ? "A" : "V";
          return (
            <g key={inst.id}>
              {sel ? (
                <rect
                  x={b.x0 - 6}
                  y={b.y0 - 6}
                  width={b.x1 - b.x0 + 12}
                  height={b.y1 - b.y0 + 12}
                  rx={6}
                  fill="#fbbf24"
                  fillOpacity={0.06}
                  stroke="#fbbf24"
                  strokeDasharray="4 3"
                  strokeWidth={1.2}
                />
              ) : null}
              <g
                transform={`translate(${inst.x} ${inst.y}) rotate(${inst.rot * 90})${inst.flip ? " scale(-1 1)" : ""}`}
                className={def.model === "none" ? "text-sky-200/80" : "text-slate-100"}
              >
                <PartSymbol
                  def={def}
                  params={inst.params}
                  glow={res?.glow ?? 0}
                  on={res?.on}
                  rot={inst.rot}
                  flip={inst.flip}
                />
              </g>
              {showRef ? (
                <text
                  x={labelAt.x}
                  y={labelAt.y}
                  textAnchor={def.kind !== "ic" && vertical ? "start" : "middle"}
                  dominantBaseline={def.kind !== "ic" && vertical ? "central" : "auto"}
                  fontSize={10}
                  fill="#94e2b8"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                  style={{ pointerEvents: "none" }}
                >
                  <tspan fontWeight={700}>{inst.ref}</tspan>
                  {value && def.kind !== "ic" ? <tspan fill="#cbd5e1"> {value}</tspan> : null}
                  {def.kind === "ic" ? <tspan fill="#cbd5e1"> {def.name}</tspan> : null}
                </text>
              ) : null}
              {reading !== undefined ? (
                <g
                  transform={
                    def.model === "PROBE"
                      ? `translate(${b.x0 - 44} ${(b.y0 + b.y1) / 2 - 6})`
                      : `translate(${(b.x0 + b.x1) / 2} ${b.y1 + 14})`
                  }
                  style={{ pointerEvents: "none" }}
                >
                  <rect
                    x={-38}
                    y={-10}
                    width={76}
                    height={20}
                    rx={4}
                    fill="#052e16"
                    stroke="#22c55e"
                    strokeWidth={1}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={11}
                    fill="#86efac"
                    fontFamily="ui-monospace, monospace"
                    fontWeight={700}
                  >
                    {formatSI(reading, unit)}
                  </text>
                </g>
              ) : null}
            </g>
          );
        })}

        {/* problem markers */}
        {(props.issues ?? [])
          .filter((i) => i.level !== "info")
          .map((i, idx) => {
            const color = i.level === "error" ? "#f87171" : "#fbbf24";
            if (i.at)
              return (
                <g key={`iss${idx}`} style={{ pointerEvents: "none" }}>
                  <circle
                    cx={i.at.x}
                    cy={i.at.y}
                    r={9}
                    fill="none"
                    stroke={color}
                    strokeWidth={2}
                    opacity={0.5}
                  >
                    <animate
                      attributeName="r"
                      values="6;13;6"
                      dur="1.6s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.9;0.15;0.9"
                      dur="1.6s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle cx={i.at.x} cy={i.at.y} r={4} fill={color} />
                </g>
              );
            const inst = i.partId ? circuit.parts.find((p) => p.id === i.partId) : undefined;
            if (!inst) return null;
            const b = worldBounds(inst);
            return (
              <rect
                key={`iss${idx}`}
                x={b.x0 - 8}
                y={b.y0 - 8}
                width={b.x1 - b.x0 + 16}
                height={b.y1 - b.y0 + 16}
                rx={8}
                fill={color}
                fillOpacity={0.06}
                stroke={color}
                strokeWidth={1.5}
                strokeDasharray="5 4"
                style={{ pointerEvents: "none" }}
              />
            );
          })}

        {/* net voltage tags */}
        {overlay?.tags.map((tg, i) => (
          <g
            key={i}
            transform={`translate(${tg.at.x} ${tg.at.y})`}
            style={{ pointerEvents: "none" }}
          >
            <rect x={4} y={-17} width={50} height={14} rx={3} fill="#0c4a6e" fillOpacity={0.9} />
            <text
              x={29}
              y={-10}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={9}
              fill="#bae6fd"
              fontFamily="ui-monospace, monospace"
            >
              {formatSI(tg.v, "V")}
            </text>
          </g>
        ))}

        {/* pins: visible while wiring or hovering */}
        {(tool.type === "wire" || draft) && !running
          ? pins.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={2.6} fill="#f472b6" opacity={0.85} />
            ))
          : null}
        {hoverPin && !running ? (
          <circle
            cx={hoverPin.x}
            cy={hoverPin.y}
            r={6}
            fill="none"
            stroke="#f472b6"
            strokeWidth={2}
          />
        ) : null}

        {draftPreview ? (
          <polyline
            points={draftPreview.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="#f472b6"
            strokeWidth={2}
            strokeDasharray="6 4"
          />
        ) : null}
        {ghost}
        {marquee ? (
          <rect
            x={Math.min(marquee.a.x, marquee.b.x)}
            y={Math.min(marquee.a.y, marquee.b.y)}
            width={Math.abs(marquee.a.x - marquee.b.x)}
            height={Math.abs(marquee.a.y - marquee.b.y)}
            fill="#38bdf8"
            fillOpacity={0.08}
            stroke="#38bdf8"
            strokeDasharray="4 3"
          />
        ) : null}
      </g>
    </svg>
  );
}

function nextFree(circuit: Circuit, prefix: string) {
  const used = new Set(circuit.parts.map((p) => p.ref));
  for (let n = 1; ; n++) if (!used.has(`${prefix}${n}`)) return `${prefix}${n}`;
}

/** View that fits all parts into a box of the given size. */
export function fitView(circuit: Circuit, w: number, h: number): View {
  if (!circuit.parts.length) return { x: w / 2, y: h / 2, k: 1 };
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const p of circuit.parts) {
    const b = worldBounds(p);
    x0 = Math.min(x0, b.x0);
    y0 = Math.min(y0, b.y0 - 16);
    x1 = Math.max(x1, b.x1);
    y1 = Math.max(y1, b.y1 + 26);
  }
  for (const wr of circuit.wires)
    for (const p of wr.points) {
      x0 = Math.min(x0, p.x);
      y0 = Math.min(y0, p.y);
      x1 = Math.max(x1, p.x);
      y1 = Math.max(y1, p.y);
    }
  const pad = 40;
  const k = Math.min(
    1.4,
    Math.max(0.3, Math.min((w - pad * 2) / (x1 - x0 || 1), (h - pad * 2) / (y1 - y0 || 1))),
  );
  return { k, x: w / 2 - ((x0 + x1) / 2) * k, y: h / 2 - ((y0 + y1) / 2) * k };
}
