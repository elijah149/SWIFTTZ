import { useEffect, useMemo, useState } from "react";
import { BatteryCharging, Sun, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { simulateSolar, type Load } from "@/lib/sim-models";
import { cn } from "@/lib/utils";
import type { BuiltinProps, Goal } from "./types";

export { SOLAR_GOALS } from "./goals";

type LoadDef = Load & { name: [string, string]; on: boolean };
const LOADS: LoadDef[] = [
  {
    id: "lights",
    name: ["Taa 4 za LED (10 W)", "4 LED lights (10 W)"],
    watts: 40,
    from: 18,
    to: 23,
    on: true,
  },
  { id: "tv", name: ["TV (60 W)", "TV (60 W)"], watts: 60, from: 19, to: 23, on: true },
  {
    id: "fridge",
    name: ["Friji (80 W, inawaka 40%)", "Fridge (80 W, 40% duty)"],
    watts: 80,
    from: 0,
    to: 24,
    duty: 0.4,
    on: true,
  },
  {
    id: "phone",
    name: ["Kuchaji simu (10 W)", "Phone charging (10 W)"],
    watts: 10,
    from: 20,
    to: 22,
    on: true,
  },
  { id: "fan", name: ["Feni (45 W)", "Fan (45 W)"], watts: 45, from: 12, to: 17, on: false },
  {
    id: "pump",
    name: ["Pampu ya maji (250 W)", "Water pump (250 W)"],
    watts: 250,
    from: 9,
    to: 10,
    on: false,
  },
  { id: "laptop", name: ["Laptop (65 W)", "Laptop (65 W)"], watts: 65, from: 8, to: 12, on: false },
];

const hh = (h: number) =>
  `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

export function SolarLab({ onGoal }: BuiltinProps) {
  const { t, language } = useI18n();
  const en = language === "en";
  const [panelW, setPanelW] = useState(200);
  const [sun, setSun] = useState(5);
  const [ah, setAh] = useState(100);
  const [chem, setChem] = useState<"lead" | "lifepo4">("lead");
  const [start, setStart] = useState(0.7);
  const [on, setOn] = useState<Record<string, boolean>>(
    Object.fromEntries(LOADS.map((l) => [l.id, l.on])),
  );
  const [hover, setHover] = useState<number | null>(null);
  const loads = LOADS.filter((l) => on[l.id]);
  const r = useMemo(
    () =>
      simulateSolar({
        panelW,
        sunHours: sun,
        batteryAh: ah,
        chemistry: chem,
        startSoc: start,
        loads,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [panelW, sun, ah, chem, start, JSON.stringify(on)],
  );

  useEffect(() => {
    if (r.outageH === 0 && loads.length > 0) onGoal("no-outage");
    if (r.outageH === 0 && r.endSoc >= start - 0.005) onGoal("balanced");
    if (on["pump"] && r.outageH === 0) onGoal("pump");
    if (chem === "lifepo4") onGoal("lifepo4");
  }, [r, loads.length, start, on, chem, onGoal]);

  const W = 760;
  const H = 320;
  const pad = 40;
  const maxW = Math.max(100, r.peak, ...r.steps.map((s) => s.load)) * 1.1;
  const x = (h: number) => pad + (h / 24) * (W - pad * 2);
  const yW = (w: number) => H - pad - (w / maxW) * (H - pad * 2);
  const yS = (s: number) => H - pad - s * (H - pad * 2);
  const path = (f: (s: (typeof r.steps)[number]) => number) =>
    r.steps.map((s, i) => `${i ? "L" : "M"}${x(s.h).toFixed(1)} ${f(s).toFixed(1)}`).join(" ");
  const solarArea = `${path((s) => yW(s.solar))} L${x(23.75)} ${H - pad} L${x(0)} ${H - pad} Z`;
  const hv =
    hover !== null
      ? r.steps[Math.min(r.steps.length - 1, Math.max(0, Math.round(hover * 4)))]
      : null;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section className="self-start overflow-hidden rounded-3xl border border-border bg-card shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 text-xs font-semibold">
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
              <span className="h-2.5 w-4 rounded-sm bg-amber-400/60" /> {t("Sola (W)")}
            </span>
            <span className="flex items-center gap-1.5 text-red-600 dark:text-red-400">
              <span className="h-0.5 w-4 bg-red-500" /> {t("Matumizi (W)")}
            </span>
            <span className="flex items-center gap-1.5 text-sky-600 dark:text-sky-400">
              <span className="h-0.5 w-4 bg-sky-500" /> {t("Betri (%)")}
            </span>
          </span>
          <span
            className={cn(
              "rounded-full px-3 py-1",
              r.outageH
                ? "bg-red-500/15 text-red-700 dark:text-red-300"
                : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
            )}
          >
            {r.outageH
              ? `${t("Umeme unakatika saa")} ${hh(r.firstOutage ?? 0)} · ${r.outageH} h`
              : t("Hakuna kukatika kwa umeme")}
          </span>
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full touch-none"
          onPointerMove={(e) => {
            const b = e.currentTarget.getBoundingClientRect();
            const px = ((e.clientX - b.left) / b.width) * W;
            const h = ((px - pad) / (W - pad * 2)) * 24;
            setHover(h >= 0 && h < 24 ? h : null);
          }}
          onPointerLeave={() => setHover(null)}
          role="img"
          aria-label={t("Grafu ya nishati kwa saa 24")}
        >
          {[0, 6, 12, 18, 24].map((h) => (
            <g key={h}>
              <line x1={x(h)} y1={pad} x2={x(h)} y2={H - pad} className="stroke-border" />
              <text x={x(h) - 14} y={H - pad + 18} className="fill-muted-foreground text-[11px]">
                {hh(h % 24)}
              </text>
            </g>
          ))}
          {[0, 0.5, 1].map((s) => (
            <g key={s}>
              <line
                x1={pad}
                y1={yS(s)}
                x2={W - pad}
                y2={yS(s)}
                className="stroke-border"
                strokeDasharray="3 5"
              />
              <text
                x={W - pad + 6}
                y={yS(s) + 4}
                className="fill-sky-600 text-[11px] dark:fill-sky-400"
              >
                {s * 100}%
              </text>
            </g>
          ))}
          <line
            x1={pad}
            y1={yS(r.floor)}
            x2={W - pad}
            y2={yS(r.floor)}
            stroke="#ef4444"
            strokeOpacity={0.5}
            strokeDasharray="6 4"
          />
          <text x={pad + 6} y={yS(r.floor) - 6} className="fill-red-500 text-[11px]">
            {t("Kikomo cha betri")} ({Math.round(r.floor * 100)}%)
          </text>
          {r.steps.map((s) =>
            s.outage ? (
              <rect
                key={s.h}
                x={x(s.h)}
                y={pad}
                width={x(0.25) - x(0)}
                height={H - pad * 2}
                fill="#ef4444"
                opacity={0.12}
              />
            ) : null,
          )}
          <path d={solarArea} fill="#fbbf24" opacity={0.45} />
          <path d={path((s) => yW(s.load))} fill="none" stroke="#ef4444" strokeWidth={2} />
          <path d={path((s) => yS(s.soc))} fill="none" stroke="#0ea5e9" strokeWidth={3} />
          <text x={pad - 34} y={pad - 10} className="fill-muted-foreground text-[11px]">
            {Math.round(maxW)} W
          </text>
          {hv && (
            <g>
              <line
                x1={x(hv.h)}
                y1={pad}
                x2={x(hv.h)}
                y2={H - pad}
                className="stroke-foreground"
                strokeOpacity={0.4}
              />
              <rect
                x={Math.min(x(hv.h) + 8, W - 170)}
                y={pad}
                width={160}
                height={70}
                rx={8}
                className="fill-card stroke-border"
              />
              {[
                [`${t("Saa")} ${hh(hv.h)}`, "fill-foreground"],
                [`${t("Sola")}: ${Math.round(hv.solar)} W`, "fill-amber-600"],
                [`${t("Matumizi")}: ${Math.round(hv.load)} W`, "fill-red-500"],
                [`${t("Betri")}: ${Math.round(hv.soc * 100)}%`, "fill-sky-600"],
              ].map(([txt, cls], k) => (
                <text
                  key={k}
                  x={Math.min(x(hv.h) + 18, W - 160)}
                  y={pad + 16 + k * 15}
                  className={cn("text-[12px] font-medium", cls)}
                >
                  {txt}
                </text>
              ))}
            </g>
          )}
        </svg>
        <dl className="grid grid-cols-2 border-t border-border text-sm sm:grid-cols-4">
          {[
            [t("Uzalishaji"), `${Math.round(r.made)} Wh`],
            [t("Matumizi"), `${Math.round(r.used)} Wh`],
            [t("Betri chini kabisa"), `${Math.round(r.minSoc * 100)}%`],
            [t("Sola iliyopotea (betri imejaa)"), `${Math.round(r.wasted)} Wh`],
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
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <Sun className="h-4 w-4 text-amber-500" aria-hidden /> {t("Mfumo")}
          </p>
          <Range
            label={t("Paneli (jumla)")}
            value={`${panelW} W`}
            min={50}
            max={1500}
            step={50}
            v={panelW}
            onChange={setPanelW}
          />
          <Range
            label={t("Saa za jua kamili")}
            value={`${sun} h`}
            min={2}
            max={7}
            step={0.5}
            v={sun}
            onChange={setSun}
          />
          <Range
            label={t("Betri ya 12 V")}
            value={`${ah} Ah (${(ah * 12) / 1000} kWh)`}
            min={20}
            max={400}
            step={10}
            v={ah}
            onChange={setAh}
          />
          <Range
            label={t("Chaji ya betri saa 00:00")}
            value={`${Math.round(start * 100)}%`}
            min={0.5}
            max={1}
            step={0.05}
            v={start}
            onChange={setStart}
          />
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1 text-xs font-semibold">
            {(
              [
                ["lead", "Lead-acid (DoD 50%)"],
                ["lifepo4", "LiFePO4 (DoD 90%)"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setChem(id)}
                className={cn(
                  "rounded-lg py-2",
                  chem === id ? "bg-card shadow-sm" : "text-muted-foreground",
                )}
              >
                <BatteryCharging className="mr-1 inline h-3.5 w-3.5" aria-hidden />
                {label}
              </button>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-border bg-card p-4 shadow-card">
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <Zap className="h-4 w-4 text-primary" aria-hidden /> {t("Vifaa vya nyumbani")}
          </p>
          <ul className="space-y-1">
            {LOADS.map((l) => (
              <li key={l.id}>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-secondary/60">
                  <input
                    type="checkbox"
                    checked={on[l.id]}
                    onChange={(e) => setOn({ ...on, [l.id]: e.target.checked })}
                    className="h-4 w-4 accent-[var(--primary)]"
                  />
                  <span className="flex-1 text-sm">{l.name[en ? 1 : 0]}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {l.from === 0 && l.to === 24 ? t("Saa 24") : `${hh(l.from)}–${hh(l.to % 24)}`}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    </div>
  );
}

function Range({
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
      <span className="flex justify-between gap-2">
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
