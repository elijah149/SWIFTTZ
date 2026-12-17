import { useEffect, useMemo, useState } from "react";
import { Flame, Power, RotateCcw, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { R_MAX_W, R_STEPS, solveCircuit, type CircuitMode } from "@/lib/sim-models";
import { cn } from "@/lib/utils";
import type { BuiltinProps, Goal } from "./types";

export { CIRCUIT_GOALS } from "./goals";

type Probe = "battery" | "r1" | "r2" | "led";
const fmtR = (r: number) => (r === 0 ? "0 Ω" : r >= 1000 ? `${r / 1000} kΩ` : `${r} Ω`);
const fmtI = (i: number) =>
  !Number.isFinite(i) ? "∞" : i >= 1 ? `${i.toFixed(2)} A` : `${(i * 1000).toFixed(1)} mA`;
const fmtV = (v: number) => `${v.toFixed(2)} V`;

export function CircuitLab({ onGoal }: BuiltinProps) {
  const { t } = useI18n();
  const [mode, setMode] = useState<CircuitMode>("series");
  const [V, setV] = useState(9);
  const [r1i, setR1i] = useState(11);
  const [r2i, setR2i] = useState(9);
  const [closed, setClosed] = useState(true);
  const [ledOk, setLedOk] = useState(true);
  const [probe, setProbe] = useState<Probe>("battery");
  const [meter, setMeter] = useState<"V" | "A">("V");
  const R1 = R_STEPS[r1i]!;
  const R2 = R_STEPS[r2i]!;
  const s = useMemo(
    () => solveCircuit({ mode, V, R1, R2, closed, ledOk }),
    [mode, V, R1, R2, closed, ledOk],
  );

  useEffect(() => {
    if (s.burns && ledOk) {
      setLedOk(false);
      onGoal("burn");
    }
  }, [s.burns, ledOk, onGoal]);
  useEffect(() => {
    if (s.iLed >= 0.005 && s.iLed <= 0.025) onGoal("led-on");
    if (Math.abs(s.iLed - 0.01) <= 0.001) onGoal("led-10ma");
    if (mode === "parallel" && s.iLed > 0 && s.iR2 > 0 && Number.isFinite(s.iR2))
      onGoal("parallel");
  }, [s, mode, onGoal]);
  useEffect(() => {
    if (probe === "r1" && meter === "V" && closed) onGoal("measure");
  }, [probe, meter, closed, onGoal]);

  const reading = (() => {
    if (meter === "V")
      return probe === "battery" ? V : probe === "r1" ? s.vR1 : probe === "r2" ? s.vR2 : s.vLed;
    return probe === "battery"
      ? s.iTotal
      : probe === "r1"
        ? s.iR1
        : probe === "r2"
          ? s.iR2
          : s.iLed;
  })();
  const brightness = Math.min(1, s.iLed / 0.02);
  const hot1 = s.pR1 > R_MAX_W;
  const hot2 = s.pR2 > R_MAX_W;
  const flow = (i: number) =>
    i > 0 && Number.isFinite(i) ? Math.max(0.25, Math.min(4, 0.006 / i)) : 0;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section className="self-start overflow-hidden rounded-3xl border border-border bg-card shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1 text-sm font-semibold">
            {(["series", "parallel"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={cn(
                  "rounded-lg px-3 py-1.5",
                  mode === m ? "bg-card shadow-sm" : "text-muted-foreground",
                )}
              >
                {m === "series" ? t("Mfululizo (series)") : "Parallel"}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={closed ? "default" : "outline"}
              onClick={() => setClosed((c) => !c)}
            >
              <Power /> {closed ? t("Swichi imewashwa") : t("Swichi imezimwa")}
            </Button>
            {!ledOk && (
              <Button size="sm" variant="outline" onClick={() => setLedOk(true)}>
                <RotateCcw /> {t("Weka LED mpya")}
              </Button>
            )}
          </div>
        </div>
        <div className="relative bg-[radial-gradient(circle,rgba(120,120,120,0.12)_1px,transparent_1px)] [background-size:18px_18px]">
          <svg
            viewBox="0 0 640 360"
            className="block h-auto w-full"
            role="img"
            aria-label={t("Mchoro wa saketi")}
          >
            <style>{`@keyframes cflow { to { stroke-dashoffset: -32; } }`}</style>
            {mode === "series" ? (
              <>
                <Wire d="M80 140 V60 H560 V300 H80 V220" i={s.iTotal} dur={flow(s.iTotal)} />
                <Battery x={80} y={180} V={V} />
                <Switch x={200} y={60} closed={closed} onClick={() => setClosed((c) => !c)} />
                <Resistor x={370} y={60} label="R1" value={fmtR(R1)} hot={hot1} />
                <Resistor x={560} y={180} vertical label="R2" value={fmtR(R2)} hot={hot2} />
                <Led x={320} y={300} dir="left" brightness={brightness} broken={!ledOk} />
              </>
            ) : (
              <>
                <Wire d="M80 140 V60 H560" i={s.iTotal} dur={flow(s.iTotal)} />
                <Wire d="M560 300 H80 V220" i={s.iTotal} dur={flow(s.iTotal)} />
                <Wire d="M360 60 V300" i={s.iLed} dur={flow(s.iLed)} />
                <Wire d="M560 60 V300" i={s.iR2} dur={flow(s.iR2)} />
                <Battery x={80} y={180} V={V} />
                <Switch x={200} y={60} closed={closed} onClick={() => setClosed((c) => !c)} />
                <Resistor x={360} y={130} vertical label="R1" value={fmtR(R1)} hot={hot1} />
                <Led x={360} y={232} dir="down" brightness={brightness} broken={!ledOk} />
                <Resistor x={560} y={180} vertical label="R2" value={fmtR(R2)} hot={hot2} />
              </>
            )}
          </svg>
          {!ledOk && (
            <p className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow">
              <Flame className="h-3.5 w-3.5" aria-hidden />{" "}
              {t("LED imeungua! Mkondo ulizidi 30 mA.")}
            </p>
          )}
          {(hot1 || hot2) && (
            <p className="absolute right-4 top-4 rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-amber-950 shadow">
              {t("Resistor inapata joto kupita 0.25 W")}
            </p>
          )}
        </div>
        <dl className="grid grid-cols-2 border-t border-border text-sm sm:grid-cols-4">
          {[
            [t("Mkondo wa jumla"), fmtI(s.iTotal)],
            [t("Mkondo wa LED"), fmtI(s.iLed)],
            ["P (R1)", Number.isFinite(s.pR1) ? `${(s.pR1 * 1000).toFixed(0)} mW` : "∞"],
            ["P (R2)", Number.isFinite(s.pR2) ? `${(s.pR2 * 1000).toFixed(0)} mW` : "∞"],
          ].map(([k, v]) => (
            <div key={k} className="border-border px-4 py-3 [&:not(:last-child)]:border-r">
              <dt className="text-xs text-muted-foreground">{k}</dt>
              <dd className="font-display text-lg font-bold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <aside className="flex flex-col gap-4">
        <section className="space-y-4 rounded-2xl border border-border bg-card p-4 shadow-card">
          <Slider
            label={t("Betri")}
            value={`${V.toFixed(1)} V`}
            min={1.5}
            max={12}
            step={0.5}
            v={V}
            onChange={setV}
          />
          <Slider
            label="R1"
            value={fmtR(R1)}
            min={0}
            max={R_STEPS.length - 1}
            step={1}
            v={r1i}
            onChange={setR1i}
          />
          <Slider
            label="R2"
            value={fmtR(R2)}
            min={0}
            max={R_STEPS.length - 1}
            step={1}
            v={r2i}
            onChange={setR2i}
          />
        </section>
        <section className="rounded-2xl border border-border bg-[#14232a] p-4 text-white shadow-card">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-300">
            <Zap className="h-4 w-4" aria-hidden /> {t("Multimeter pepe")}
          </p>
          <div className="mt-3 rounded-xl bg-[#b9c7a5] px-4 py-3 text-right font-mono text-3xl font-bold tabular-nums text-[#1c2a12] shadow-inner">
            {meter === "V" ? fmtV(reading) : fmtI(reading)}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-white/10 p-1 text-sm font-semibold">
            {(["V", "A"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMeter(m)}
                className={cn(
                  "rounded-lg py-1.5",
                  meter === m ? "bg-white text-[#14232a]" : "text-white/70",
                )}
              >
                {m === "V" ? t("Voltage (V)") : t("Mkondo (A)")}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-white/60">{t("Pima kwenye:")}</p>
          <div className="mt-1 grid grid-cols-4 gap-1 text-xs font-semibold">
            {(
              [
                ["battery", t("Betri")],
                ["r1", "R1"],
                ["r2", "R2"],
                ["led", "LED"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setProbe(id)}
                className={cn(
                  "rounded-lg py-2 ring-1",
                  probe === id
                    ? "bg-amber-400 text-amber-950 ring-amber-400"
                    : "ring-white/20 hover:ring-white/50",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </section>
        <p className="rounded-2xl bg-secondary/60 p-4 text-xs leading-relaxed text-muted-foreground">
          {t(
            "Mfano: LED ina kushuka kwa voltage (Vf) ya 2 V. Mkondo = (V − 2) ÷ R. LED ya kawaida huungua juu ya 30 mA, na resistor ya ¼ W hupata joto ikizidi 250 mW.",
          )}
        </p>
      </aside>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  v,
  onChange,
}: {
  label: string;
  value: string;
  min: number;
  max: number;
  step: number;
  v: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block text-sm font-medium">
      <span className="flex justify-between">
        {label} <span className="font-display font-bold tabular-nums">{value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={v}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1.5 w-full accent-[var(--primary)]"
      />
    </label>
  );
}

function Wire({ d, i, dur }: { d: string; i: number; dur: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="currentColor" className="text-slate-500" strokeWidth={4} />
      {dur > 0 && i > 0 && (
        <path
          d={d}
          stroke="#facc15"
          strokeWidth={4}
          strokeDasharray="4 28"
          style={{ animation: `cflow ${dur}s linear infinite` }}
        />
      )}
    </g>
  );
}

function Battery({ x, y, V }: { x: number; y: number; V: number }) {
  return (
    <g>
      <rect x={x - 30} y={y - 42} width={60} height={84} rx={8} className="fill-card" />
      <line
        x1={x - 24}
        y1={y - 12}
        x2={x + 24}
        y2={y - 12}
        stroke="currentColor"
        strokeWidth={4}
        className="text-foreground"
      />
      <line
        x1={x - 13}
        y1={y + 2}
        x2={x + 13}
        y2={y + 2}
        stroke="currentColor"
        strokeWidth={7}
        className="text-foreground"
      />
      <line
        x1={x - 24}
        y1={y + 16}
        x2={x + 24}
        y2={y + 16}
        stroke="currentColor"
        strokeWidth={4}
        className="text-foreground"
      />
      <text x={x + 30} y={y - 18} className="fill-red-500 text-[16px] font-bold">
        +
      </text>
      <text x={x - 64} y={y + 6} className="fill-foreground text-[14px] font-semibold">
        {V.toFixed(1)} V
      </text>
    </g>
  );
}

function Switch({
  x,
  y,
  closed,
  onClick,
}: {
  x: number;
  y: number;
  closed: boolean;
  onClick: () => void;
}) {
  return (
    <g className="cursor-pointer" onClick={onClick} role="button" aria-label="switch">
      <rect x={x - 34} y={y - 22} width={68} height={44} rx={8} className="fill-card" />
      <circle cx={x - 22} cy={y} r={5} className="fill-foreground" />
      <circle cx={x + 22} cy={y} r={5} className="fill-foreground" />
      <line
        x1={x - 22}
        y1={y}
        x2={x + 22}
        y2={closed ? y : y - 22}
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        className={closed ? "text-primary" : "text-foreground"}
      />
      <text x={x - 16} y={y + 36} className="fill-muted-foreground text-[12px]">
        SW
      </text>
    </g>
  );
}

function Resistor({
  x,
  y,
  vertical,
  label,
  value,
  hot,
}: {
  x: number;
  y: number;
  vertical?: boolean;
  label: string;
  value: string;
  hot: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) ${vertical ? "rotate(90)" : ""}`}>
      <rect x={-46} y={-16} width={92} height={32} rx={6} className="fill-card" />
      <rect
        x={-36}
        y={-11}
        width={72}
        height={22}
        rx={6}
        fill={hot ? "#f97316" : "#d6b98c"}
        stroke={hot ? "#dc2626" : "#8a6d3b"}
        strokeWidth={2}
        style={hot ? { filter: "drop-shadow(0 0 8px #f97316)" } : undefined}
      />
      {[-20, -8, 4].map((o, k) => (
        <rect
          key={o}
          x={o}
          y={-11}
          width={5}
          height={22}
          fill={["#7c3f00", "#7c3aed", "#b91c1c"][k]}
        />
      ))}
      <rect x={18} y={-11} width={4} height={22} fill="#d4a017" />
      <g transform={vertical ? "rotate(-90)" : undefined}>
        <text
          x={vertical ? 28 : -22}
          y={vertical ? 4 : -22}
          className="fill-foreground text-[13px] font-bold"
        >
          {label}
        </text>
        <text
          x={vertical ? 28 : 4}
          y={vertical ? 20 : -22}
          className="fill-muted-foreground text-[12px]"
        >
          {value}
        </text>
      </g>
    </g>
  );
}

function Led({
  x,
  y,
  dir,
  brightness,
  broken,
}: {
  x: number;
  y: number;
  dir: "left" | "down";
  brightness: number;
  broken: boolean;
}) {
  const rot = dir === "left" ? 180 : 90;
  return (
    <g>
      {brightness > 0 && !broken && (
        <circle
          cx={x}
          cy={y}
          r={20 + 26 * brightness}
          fill="#ef4444"
          opacity={0.18 + 0.3 * brightness}
          style={{ filter: "blur(6px)" }}
        />
      )}
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <rect x={-24} y={-20} width={48} height={40} rx={6} className="fill-card" />
        <path
          d="M-12 -14 L12 0 L-12 14 Z"
          fill={broken ? "#3f3f46" : brightness > 0 ? "#ef4444" : "#7f1d1d"}
          stroke="#991b1b"
          strokeWidth={2}
        />
        <line x1={12} y1={-14} x2={12} y2={14} stroke="#991b1b" strokeWidth={3} />
      </g>
      <text
        x={x + (dir === "left" ? -14 : 24)}
        y={y + (dir === "left" ? 38 : 4)}
        className="fill-foreground text-[13px] font-bold"
      >
        LED
      </text>
      {broken && (
        <text x={x - 8} y={y + 6} className="fill-red-500 text-[18px] font-bold">
          ✕
        </text>
      )}
    </g>
  );
}
