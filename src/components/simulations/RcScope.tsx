import { useEffect, useMemo, useRef, useState } from "react";
import { Activity } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { rcTrace } from "@/lib/sim-models";
import { cn } from "@/lib/utils";
import type { BuiltinProps, Goal } from "./types";

export { RC_GOALS } from "./goals";

const RS = [100, 220, 470, 1000, 2200, 4700, 10000, 22000, 47000, 100000];
const CS = [1e-9, 10e-9, 47e-9, 100e-9, 220e-9, 470e-9, 1e-6, 2.2e-6, 4.7e-6, 10e-6, 47e-6, 100e-6];
const FS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];

const si = (v: number, u: string) => {
  const p: [number, string][] = [
    [1e6, "M"],
    [1e3, "k"],
    [1, ""],
    [1e-3, "m"],
    [1e-6, "µ"],
    [1e-9, "n"],
  ];
  for (const [f, s] of p)
    if (Math.abs(v) >= f * 0.999) return `${+(v / f).toPrecision(3)} ${s}${u}`;
  return `${+(v / 1e-12).toPrecision(3)} p${u}`;
};

export function RcScope({ onGoal }: BuiltinProps) {
  const { t } = useI18n();
  const [ri, setRi] = useState(6);
  const [ci, setCi] = useState(6);
  const [fi, setFi] = useState(4);
  const [cursor, setCursor] = useState<number | null>(null);
  const R = RS[ri]!;
  const C = CS[ci]!;
  const f = FS[fi]!;
  const tr = useMemo(() => rcTrace(R, C, f, 3, 900), [R, C, f]);
  const last = tr.pts.slice(Math.floor((tr.pts.length * 2) / 3));
  const ripple = Math.max(...last.map((p) => p.vc)) - Math.min(...last.map((p) => p.vc));
  const fc = 1 / (2 * Math.PI * tr.tau);

  useEffect(() => {
    if (Math.abs(tr.tau - 1e-3) <= 1e-4) onGoal("tau-1ms");
    if (tr.T / 2 >= 5 * tr.tau) onGoal("full");
    if (ripple < 0.5) onGoal("filter");
  }, [tr, ripple, onGoal]);

  const W = 760;
  const H = 360;
  const pad = 36;
  const x = (tt: number) => pad + (tt / tr.total) * (W - pad * 2);
  const y = (v: number) => H - pad - (v / 6) * (H - pad * 2);
  const line = (k: "vin" | "vc") =>
    tr.pts.map((p, i) => `${i ? "L" : "M"}${x(p.t).toFixed(1)} ${y(p[k]).toFixed(1)}`).join(" ");
  const svgRef = useRef<SVGSVGElement>(null);
  const cur = cursor !== null ? tr.pts[Math.round(cursor * (tr.pts.length - 1))] : null;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="self-start overflow-hidden rounded-3xl border border-border bg-[#0b1a1d] shadow-card">
        <div className="flex items-center justify-between px-4 py-3 text-xs font-semibold uppercase tracking-widest text-emerald-300">
          <span className="flex items-center gap-2">
            <Activity className="h-4 w-4" aria-hidden /> Oscilloscope
          </span>
          <span className="flex gap-4 normal-case tracking-normal">
            <span className="flex items-center gap-1.5 text-amber-300">
              <span className="h-0.5 w-4 bg-amber-300" /> Vin
            </span>
            <span className="flex items-center gap-1.5 text-emerald-300">
              <span className="h-0.5 w-4 bg-emerald-300" /> Vc
            </span>
          </span>
        </div>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full cursor-crosshair touch-none"
          onPointerMove={(e) => {
            const r = svgRef.current!.getBoundingClientRect();
            const px = ((e.clientX - r.left) / r.width) * W;
            const k = (px - pad) / (W - pad * 2);
            if (k >= 0 && k <= 1) {
              setCursor(k);
              onGoal("cursor");
            }
          }}
          onPointerLeave={() => setCursor(null)}
          role="img"
          aria-label={t("Grafu ya voltage ya capacitor")}
        >
          {Array.from({ length: 11 }, (_, i) => (
            <line
              key={`v${i}`}
              x1={pad + (i * (W - pad * 2)) / 10}
              y1={pad}
              x2={pad + (i * (W - pad * 2)) / 10}
              y2={H - pad}
              stroke="rgba(110,231,183,0.12)"
            />
          ))}
          {Array.from({ length: 7 }, (_, i) => (
            <g key={`h${i}`}>
              <line x1={pad} y1={y(i)} x2={W - pad} y2={y(i)} stroke="rgba(110,231,183,0.12)" />
              <text x={8} y={y(i) + 4} className="fill-emerald-200/50 text-[11px]">
                {i}V
              </text>
            </g>
          ))}
          <line
            x1={pad}
            y1={y(5 * 0.632)}
            x2={W - pad}
            y2={y(5 * 0.632)}
            stroke="rgba(250,204,21,0.25)"
            strokeDasharray="4 6"
          />
          <text x={W - pad - 70} y={y(5 * 0.632) - 6} className="fill-amber-200/60 text-[11px]">
            63% (1τ)
          </text>
          {x(tr.tau) < W - pad && (
            <g>
              <line
                x1={x(tr.tau)}
                y1={pad}
                x2={x(tr.tau)}
                y2={H - pad}
                stroke="rgba(250,204,21,0.35)"
                strokeDasharray="2 4"
              />
              <text x={x(tr.tau) + 4} y={pad + 12} className="fill-amber-200/70 text-[11px]">
                τ
              </text>
            </g>
          )}
          <path d={line("vin")} fill="none" stroke="#fcd34d" strokeWidth={2} />
          <path d={line("vc")} fill="none" stroke="#34d399" strokeWidth={2.5} />
          {cur && (
            <g>
              <line
                x1={x(cur.t)}
                y1={pad}
                x2={x(cur.t)}
                y2={H - pad}
                stroke="white"
                strokeOpacity={0.5}
              />
              <circle cx={x(cur.t)} cy={y(cur.vc)} r={5} fill="#34d399" />
              <rect
                x={Math.min(x(cur.t) + 8, W - 150)}
                y={pad + 4}
                width={140}
                height={44}
                rx={6}
                fill="rgba(0,0,0,0.6)"
              />
              <text
                x={Math.min(x(cur.t) + 16, W - 142)}
                y={pad + 22}
                className="fill-white text-[12px]"
              >
                t = {si(cur.t, "s")}
              </text>
              <text
                x={Math.min(x(cur.t) + 16, W - 142)}
                y={pad + 40}
                className="fill-emerald-300 text-[12px]"
              >
                Vc = {cur.vc.toFixed(2)} V
              </text>
            </g>
          )}
        </svg>
        <dl className="grid grid-cols-2 border-t border-white/10 text-white sm:grid-cols-4">
          {[
            ["τ = R·C", si(tr.tau, "s")],
            ["5τ", si(5 * tr.tau, "s")],
            ["fc = 1/2πRC", si(fc, "Hz")],
            [t("Mtikisiko wa Vc"), `${ripple.toFixed(2)} V`],
          ].map(([k, v]) => (
            <div key={k} className="border-white/10 px-4 py-3 [&:not(:last-child)]:border-r">
              <dt className="text-xs text-white/60">{k}</dt>
              <dd className="font-mono text-lg font-bold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <aside className="space-y-4">
        <section className="space-y-4 rounded-2xl border border-border bg-card p-4 shadow-card">
          <Pick label="R" items={RS.map((r) => si(r, "Ω"))} i={ri} onChange={setRi} />
          <Pick label="C" items={CS.map((c) => si(c, "F"))} i={ci} onChange={setCi} />
          <Pick
            label={t("Frequency ya wimbi la mraba")}
            items={FS.map((x) => si(x, "Hz"))}
            i={fi}
            onChange={setFi}
          />
        </section>
        <div
          className={cn(
            "rounded-2xl p-4 text-sm",
            tr.T / 2 >= 5 * tr.tau
              ? "bg-emerald-500/10"
              : ripple < 0.5
                ? "bg-sky-500/10"
                : "bg-secondary/60",
          )}
        >
          <p className="font-semibold">
            {tr.T / 2 >= 5 * tr.tau
              ? t("Capacitor inajaa na kutoka kikamilifu kila nusu-mzunguko.")
              : ripple < 0.5
                ? t("Hii ni low-pass filter: Vc inakaa karibu na wastani wa 2.5 V.")
                : t("Capacitor haipati muda wa kujaa kikamilifu.")}
          </p>
          <p className="mt-1 text-muted-foreground">
            {t("Nusu-mzunguko")} = {si(tr.T / 2, "s")} · {(tr.T / 2 / tr.tau).toFixed(1)}τ
          </p>
        </div>
      </aside>
    </div>
  );
}

function Pick({
  label,
  items,
  i,
  onChange,
}: {
  label: string;
  items: string[];
  i: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block text-sm font-medium">
      <span className="flex justify-between">
        {label} <span className="font-display font-bold tabular-nums">{items[i]}</span>
      </span>
      <input
        type="range"
        min={0}
        max={items.length - 1}
        value={i}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1.5 w-full accent-[var(--primary)]"
      />
    </label>
  );
}
