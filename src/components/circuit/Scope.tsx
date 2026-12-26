import { useEffect, useRef } from "react";
import { formatSI } from "@/lib/circuit/units";

export type Trace = { name: string; color: string; values: number[]; unit: string };

const COLORS = ["#facc15", "#22d3ee", "#f472b6", "#a3e635", "#fb923c", "#c084fc"];
export const traceColor = (i: number) => COLORS[i % COLORS.length]!;

/** Oscilloscope-style plot of one or more traces against time, drawn on a canvas. */
export function Scope({
  times,
  traces,
  cursor,
}: {
  times: number[];
  traces: Trace[];
  cursor?: number | undefined;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const canvas = cv.current;
    if (!el || !canvas) return;
    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const W = el.clientWidth;
      const H = el.clientHeight;
      canvas.width = Math.max(1, W * dpr);
      canvas.height = Math.max(1, H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      const g = canvas.getContext("2d");
      if (!g) return;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = "#04141a";
      g.fillRect(0, 0, W, H);
      const L = 54;
      const R = 12;
      const T = 10;
      const B = 24;
      const pw = W - L - R;
      const ph = H - T - B;
      if (pw < 20 || ph < 20 || times.length < 2) return;

      let lo = Infinity;
      let hi = -Infinity;
      for (const tr of traces)
        for (const v of tr.values)
          if (Number.isFinite(v)) {
            lo = Math.min(lo, v);
            hi = Math.max(hi, v);
          }
      if (!Number.isFinite(lo)) {
        lo = -1;
        hi = 1;
      }
      if (hi - lo < 1e-9) {
        hi += 0.5;
        lo -= 0.5;
      }
      const span = hi - lo;
      hi += span * 0.08;
      lo -= span * 0.08;
      const t0 = times[0]!;
      const t1 = times[times.length - 1]!;
      const X = (t: number) => L + ((t - t0) / (t1 - t0 || 1)) * pw;
      const Y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * ph;

      // grid 10×8 like a bench scope
      g.strokeStyle = "rgba(74, 222, 128, 0.12)";
      g.lineWidth = 1;
      g.font = "10px ui-monospace, monospace";
      g.fillStyle = "rgba(203, 213, 225, 0.75)";
      for (let i = 0; i <= 10; i++) {
        const x = L + (pw * i) / 10;
        g.beginPath();
        g.moveTo(x, T);
        g.lineTo(x, T + ph);
        g.stroke();
        if (i % 2 === 0) {
          g.textAlign = "center";
          g.fillText(formatSI(t0 + ((t1 - t0) * i) / 10, "s", 2), x, H - 8);
        }
      }
      for (let i = 0; i <= 8; i++) {
        const y = T + (ph * i) / 8;
        g.beginPath();
        g.moveTo(L, y);
        g.lineTo(L + pw, y);
        g.stroke();
        if (i % 2 === 0) {
          g.textAlign = "right";
          g.fillText(formatSI(hi - ((hi - lo) * i) / 8, traces[0]?.unit ?? "V", 2), L - 6, y + 3);
        }
      }
      if (lo < 0 && hi > 0) {
        g.strokeStyle = "rgba(148, 163, 184, 0.35)";
        g.beginPath();
        g.moveTo(L, Y(0));
        g.lineTo(L + pw, Y(0));
        g.stroke();
      }

      // traces (decimated to about one point per pixel)
      const stride = Math.max(1, Math.floor(times.length / (pw * 1.5)));
      for (const tr of traces) {
        g.strokeStyle = tr.color;
        g.lineWidth = 1.8;
        g.shadowColor = tr.color;
        g.shadowBlur = 4;
        g.beginPath();
        for (let i = 0; i < times.length; i += stride) {
          const x = X(times[i]!);
          const y = Y(tr.values[i] ?? 0);
          if (i === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        }
        g.stroke();
        g.shadowBlur = 0;
      }

      if (cursor !== undefined) {
        const x = X(cursor);
        g.strokeStyle = "rgba(251, 191, 36, 0.8)";
        g.setLineDash([4, 4]);
        g.beginPath();
        g.moveTo(x, T);
        g.lineTo(x, T + ph);
        g.stroke();
        g.setLineDash([]);
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, [times, traces, cursor]);

  return (
    <div
      ref={wrap}
      className="relative h-full w-full overflow-hidden rounded-lg border border-emerald-500/20"
    >
      <canvas ref={cv} className="block" />
      <div className="pointer-events-none absolute right-3 top-2 flex flex-wrap justify-end gap-x-3 gap-y-1 text-[11px] font-mono">
        {traces.map((tr) => (
          <span key={tr.name} className="flex items-center gap-1" style={{ color: tr.color }}>
            <span className="h-0.5 w-3 rounded" style={{ background: tr.color }} />
            {tr.name}
          </span>
        ))}
      </div>
    </div>
  );
}
