import { useMemo } from "react";
import { getPart } from "@/lib/circuit/parts";
import { worldBounds, type Circuit } from "@/lib/circuit/model";
import { PartSymbol, SymbolDefs } from "./Symbol";

/** Static, non-interactive drawing of a circuit (used for example thumbnails). */
export function CircuitPreview({
  circuit,
  className,
  labels = false,
}: {
  circuit: Circuit;
  className?: string;
  labels?: boolean;
}) {
  const box = useMemo(() => {
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    for (const p of circuit.parts) {
      const b = worldBounds(p);
      x0 = Math.min(x0, b.x0);
      y0 = Math.min(y0, b.y0);
      x1 = Math.max(x1, b.x1);
      y1 = Math.max(y1, b.y1);
    }
    for (const w of circuit.wires)
      for (const p of w.points) {
        x0 = Math.min(x0, p.x);
        y0 = Math.min(y0, p.y);
        x1 = Math.max(x1, p.x);
        y1 = Math.max(y1, p.y);
      }
    const pad = 24;
    return { x: x0 - pad, y: y0 - pad, w: x1 - x0 + pad * 2, h: y1 - y0 + pad * 2 };
  }, [circuit]);

  return (
    <svg
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      className={className}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <SymbolDefs />
      {/* keep lines crisp at thumbnail size */}
      <style>{`.cl-preview *{vector-effect:non-scaling-stroke}`}</style>
      <g className="cl-preview">
        {circuit.wires.map((w) => (
          <polyline
            key={w.id}
            points={w.points.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="#4ade80"
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
        {circuit.parts.map((inst) => {
          const def = getPart(inst.partId);
          if (!def) return null;
          const b = worldBounds(inst, def);
          return (
            <g key={inst.id}>
              <g
                transform={`translate(${inst.x} ${inst.y}) rotate(${inst.rot * 90})${inst.flip ? " scale(-1 1)" : ""}`}
                className="text-slate-100"
              >
                <PartSymbol def={def} params={inst.params} rot={inst.rot} flip={inst.flip} />
              </g>
              {labels && def.model !== "GND" && def.model !== "RAIL" ? (
                <text
                  x={(b.x0 + b.x1) / 2}
                  y={b.y0 - 6}
                  textAnchor="middle"
                  fontSize={11}
                  fill="#94e2b8"
                  fontWeight={700}
                  fontFamily="ui-monospace, monospace"
                >
                  {inst.ref}
                </text>
              ) : null}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
