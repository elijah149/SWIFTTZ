import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, ArrowLeftRight, RotateCcw, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import {
  DIAL,
  TARGETS,
  VARY,
  readMeter,
  valueOf,
  setting,
  target,
  type Fn,
  type Hook,
  type Jack,
  type TargetGroup,
} from "@/lib/sim-meter";
import { cn } from "@/lib/utils";
import type { BuiltinProps, Goal } from "./types";

export { METER_GOALS } from "./goals";

const FN_COLOR: Record<Fn, string> = {
  off: "#64748b",
  dcv: "#0ea5e9",
  acv: "#f97316",
  dca: "#a855f7",
  ohm: "#10b981",
  cont: "#eab308",
  diode: "#ef4444",
  cap: "#06b6d4",
};
const FN_NAME: Record<Fn, string> = {
  off: "OFF",
  dcv: "V⎓",
  acv: "V~",
  dca: "A⎓",
  ohm: "Ω",
  cont: "•)))",
  diode: "→|",
  cap: "F",
};
const GROUPS: { id: TargetGroup; name: readonly [string, string] }[] = [
  { id: "power", name: ["Vyanzo vya umeme", "Power sources"] },
  { id: "parts", name: ["Vipengele", "Components"] },
  { id: "sensors", name: ["Sensa", "Sensors"] },
  { id: "circuits", name: ["Saketi", "Circuits"] },
];

const CX = 150;
const CY = 300;
const angleOf = (k: number) => -150 + (300 / (DIAL.length - 1)) * k;
const pt = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
};

function beepSound() {
  try {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = 2600;
    g.gain.value = 0.05;
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.25);
    o.onended = () => void ctx.close();
  } catch {
    /* sound is optional */
  }
}

export function MultimeterLab({ onGoal }: BuiltinProps) {
  const { t, language } = useI18n();
  const en = language === "en";
  const L = (p: readonly [string, string]) => (en ? p[1] : p[0]);
  const [dial, setDial] = useState("off");
  const [jack, setJack] = useState<Jack>("v");
  const [tid, setTid] = useState("bat9");
  const [hook, setHook] = useState<Hook>("across");
  const [reversed, setReversed] = useState(false);
  const [fuseOk, setFuseOk] = useState(true);
  const [sound, setSound] = useState(true);
  const [knobs, setKnobs] = useState<Record<string, number>>({});
  const [slid, setSlid] = useState(false);
  const tg0 = target(tid);
  const knobVal = tg0.vary ? (knobs[tid] ?? VARY[tg0.vary].start) : 0;
  const r = useMemo(
    () => readMeter({ dial, jack, target: tid, hook, reversed, fuseOk, knob: knobVal }),
    [dial, jack, tid, hook, reversed, fuseOk, knobVal],
  );
  const s = setting(dial);
  const tg = tg0;
  const lastBeep = useRef(false);
  const [blown, setBlown] = useState<readonly [string, string] | null>(null);

  useEffect(() => {
    if (r.event === "fuse" && fuseOk) {
      setFuseOk(false);
      setBlown(r.note);
      onGoal("mistake");
    }
    if (r.beep && !lastBeep.current && sound) beepSound();
    lastBeep.current = r.beep;
    if (r.event) return;
    if (tid === "bat9" && dial === "dcv-20" && r.display === "9.42") onGoal("dc");
    if (tid === "r4k7" && dial === "ohm-20k") onGoal("range");
    if (tid === "fuse" && s.fn === "cont" && jack === "v") onGoal("fuse");
    if (tid === "circuit" && hook === "series" && s.fn === "dca" && r.value !== null && r.value > 0)
      onGoal("current");
    if (tid === "mains" && dial === "acv-600" && jack === "v") onGoal("mains");
    if (tid === "led" && s.fn === "diode" && !reversed && jack === "v") onGoal("diode");
    if (tg.kind === "cap" && s.fn === "cap" && r.value !== null && jack === "v") onGoal("cap");
    if (tg.vary && slid && r.value !== null && jack === "v" && (s.fn === "ohm" || s.fn === "dcv"))
      onGoal("sensor");
  }, [r, tid, dial, jack, hook, reversed, s.fn, fuseOk, sound, onGoal, tg, slid]);

  const k = DIAL.findIndex((d) => d.id === dial);
  const knob = angleOf(k);
  const [kx, ky] = pt(knob, 58);
  const jacks: { id: Jack | "com"; x: number; label: string }[] = [
    { id: "a10", x: 54, label: "10A" },
    { id: "ma", x: 118, label: "mA" },
    { id: "com", x: 182, label: "COM" },
    { id: "v", x: 246, label: "VΩ" },
  ];
  const danger = r.event === "danger" || r.event === "short";

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <section className="flex flex-col items-center self-start rounded-3xl border border-border bg-card p-4 shadow-card">
        <svg
          viewBox="0 0 300 500"
          className="h-auto w-full max-w-[340px] select-none"
          role="img"
          aria-label={t("Multimeter ya kidijitali")}
        >
          <rect x="6" y="6" width="288" height="488" rx="34" fill="#f59e0b" />
          <rect x="20" y="20" width="260" height="460" rx="24" fill="#1f2937" />
          <text
            x="150"
            y="44"
            textAnchor="middle"
            className="fill-slate-300 text-[11px] font-semibold tracking-[0.2em]"
          >
            SWIFTTECH DT-830
          </text>
          <rect
            x="40"
            y="56"
            width="220"
            height="92"
            rx="10"
            fill={danger ? "#7f1d1d" : "#a3b18a"}
            stroke="#0f172a"
            strokeWidth="3"
          />
          <text
            x="246"
            y="128"
            textAnchor="end"
            className="fill-slate-900 font-mono text-[46px] font-bold"
            style={{ letterSpacing: 2 }}
          >
            {r.display}
          </text>
          <text
            x="248"
            y="80"
            textAnchor="end"
            className="fill-slate-900 font-mono text-[14px] font-bold"
          >
            {r.unit}
          </text>
          {r.beep && (
            <text x="52" y="80" className="fill-slate-900 text-[14px] font-bold">
              •)))
            </text>
          )}
          {!fuseOk && (
            <text x="52" y="140" className="fill-red-800 text-[11px] font-bold">
              FUSE
            </text>
          )}
          {danger && (
            <text
              x="150"
              y="110"
              textAnchor="middle"
              className="fill-red-100 text-[18px] font-bold"
            >
              ⚠ DANGER
            </text>
          )}

          <circle cx={CX} cy={CY} r="112" fill="#111827" />
          {DIAL.map((d, i) => {
            const a = angleOf(i);
            const [x, y] = pt(a, 98);
            const [x1, y1] = pt(a, 70);
            const [x2, y2] = pt(a, 80);
            return (
              <g
                key={d.id}
                onClick={() => setDial(d.id)}
                className="cursor-pointer"
                role="button"
                aria-label={`${FN_NAME[d.fn]} ${d.label}`}
              >
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={FN_COLOR[d.fn]} strokeWidth="2" />
                <circle
                  cx={x}
                  cy={y}
                  r="12"
                  fill={dial === d.id ? FN_COLOR[d.fn] : "transparent"}
                  opacity={0.35}
                />
                <text
                  x={x}
                  y={y + 3.5}
                  textAnchor="middle"
                  fill={FN_COLOR[d.fn]}
                  className="text-[9.5px] font-bold"
                >
                  {d.label}
                </text>
              </g>
            );
          })}
          {(["dcv", "acv", "dca", "ohm", "cap"] as const).map((f) => {
            const idx = DIAL.map((d, i) => (d.fn === f ? i : -1)).filter((i) => i >= 0);
            const mid = (angleOf(idx[0]!) + angleOf(idx[idx.length - 1]!)) / 2;
            const [x, y] = pt(mid, 124);
            return (
              <text
                key={f}
                x={x}
                y={y + 4}
                textAnchor="middle"
                fill={FN_COLOR[f]}
                className="text-[12px] font-black"
              >
                {FN_NAME[f]}
              </text>
            );
          })}
          <circle cx={CX} cy={CY} r="62" fill="#374151" stroke="#4b5563" strokeWidth="4" />
          <g style={{ transition: "transform .25s" }}>
            <rect
              x={CX - 12}
              y={CY - 62}
              width="24"
              height="124"
              rx="10"
              fill="#4b5563"
              transform={`rotate(${knob} ${CX} ${CY})`}
            />
            <line
              x1={CX}
              y1={CY}
              x2={kx}
              y2={ky}
              stroke="#f8fafc"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>

          {jacks.map((j) => {
            const red = j.id === jack;
            const black = j.id === "com";
            return (
              <g
                key={j.id}
                onClick={() => j.id !== "com" && setJack(j.id)}
                className={j.id === "com" ? "" : "cursor-pointer"}
                role="button"
                aria-label={j.label}
              >
                <circle
                  cx={j.x}
                  cy="450"
                  r="16"
                  fill="#0f172a"
                  stroke={red ? "#ef4444" : black ? "#94a3b8" : "#475569"}
                  strokeWidth={red || black ? 5 : 2}
                />
                <circle
                  cx={j.x}
                  cy="450"
                  r="6"
                  fill={red ? "#ef4444" : black ? "#e2e8f0" : "#334155"}
                />
                <text
                  x={j.x}
                  y="426"
                  textAnchor="middle"
                  className={cn(
                    "text-[10px] font-bold",
                    j.id === "a10" || j.id === "ma" ? "fill-purple-300" : "fill-slate-300",
                  )}
                >
                  {j.label}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          {t(
            "Bofya alama kwenye dial kuigeuza, na bofya jack kuhamisha probe nyekundu. Probe nyeusi inabaki COM.",
          )}
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {t("Unachopima")}
          </p>
          <div className="space-y-3">
            {GROUPS.map((g) => (
              <div key={g.id}>
                <p className="mb-1 text-[11px] font-semibold text-muted-foreground">{L(g.name)}</p>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {TARGETS.filter((x) => x.group === g.id).map((x) => (
                    <button
                      key={x.id}
                      type="button"
                      onClick={() => setTid(x.id)}
                      className={cn(
                        "rounded-xl border px-3 py-2 text-left text-sm transition",
                        x.id === tid
                          ? "border-primary bg-primary/10 font-semibold"
                          : "border-border hover:bg-secondary/60",
                      )}
                    >
                      {L(x.name)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={cn(
            "rounded-2xl border p-4 shadow-card",
            danger ? "border-red-500 bg-red-500/10" : "border-border bg-card",
          )}
        >
          <Bench
            kind={tg.kind}
            id={tg.id}
            led={r.ledOn}
            reversed={reversed}
            hook={hook}
            level={tg.vary ? knobVal : 0}
          />
          <p className="mt-2 text-sm text-muted-foreground">{L(tg.detail)}</p>
          {tg.vary && (
            <label className="mt-3 block rounded-xl bg-secondary p-3 text-xs font-semibold">
              <span className="flex justify-between">
                <span>
                  {tg.vary === "light"
                    ? t("Mwanga unaogonga LDR")
                    : tg.vary === "temp"
                      ? t("Joto la thermistor")
                      : t("Mwanga wa jua kwenye paneli")}
                </span>
                <span className="font-mono">
                  {knobVal}
                  {VARY[tg.vary].unit}
                </span>
              </span>
              <input
                type="range"
                min={VARY[tg.vary].min}
                max={VARY[tg.vary].max}
                value={knobVal}
                onChange={(e) => {
                  setKnobs((k) => ({ ...k, [tid]: Number(e.target.value) }));
                  setSlid(true);
                }}
                className="mt-2 w-full accent-primary"
              />
              <span className="mt-1 block font-normal text-muted-foreground">
                {tg.vary === "sun"
                  ? `${t("Voltage halisi sasa")}: ${valueOf(tg, knobVal).toFixed(2)} V`
                  : `${t("Resistance halisi sasa")}: ${
                      valueOf(tg, knobVal) >= 1000
                        ? `${(valueOf(tg, knobVal) / 1000).toFixed(2)} kΩ`
                        : `${valueOf(tg, knobVal).toFixed(0)} Ω`
                    }`}
              </span>
            </label>
          )}
          {tg.kind === "circuit" && (
            <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1 text-xs font-semibold">
              {(
                [
                  ["across", t("Across resistor (sambamba)")],
                  ["series", t("Katika series (fungua saketi)")],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setHook(id)}
                  className={cn(
                    "rounded-lg py-2",
                    hook === id ? "bg-card shadow-sm" : "text-muted-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setReversed((v) => !v)}
            >
              <ArrowLeftRight className="mr-1.5 h-4 w-4" />{" "}
              {reversed ? t("Rudisha probes") : t("Geuza probes")}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={fuseOk}
              onClick={() => {
                setFuseOk(true);
                setBlown(null);
              }}
            >
              <RotateCcw className="mr-1.5 h-4 w-4" /> {t("Badilisha fuse ya mA")}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setSound((v) => !v)}
              aria-pressed={sound}
            >
              <Volume2 className={cn("mr-1.5 h-4 w-4", !sound && "opacity-40")} /> {t("Sauti")}
            </Button>
          </div>
        </div>

        {blown && !fuseOk && (
          <div className="flex gap-3 rounded-2xl border border-red-500/60 bg-red-500/10 p-4 text-sm text-red-800 dark:text-red-200">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            <p>{L(blown)}</p>
          </div>
        )}
        {(r.note[0] || r.note[1]) && (
          <div
            className={cn(
              "flex gap-3 rounded-2xl border p-4 text-sm",
              r.event
                ? "border-red-500/60 bg-red-500/10 text-red-800 dark:text-red-200"
                : "border-primary/30 bg-primary/5",
            )}
          >
            {r.event && <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />}
            <p>{L(r.note)}</p>
          </div>
        )}
        <div className="rounded-2xl border border-border bg-card p-4 text-xs text-muted-foreground shadow-card">
          <p className="mb-1 font-semibold text-foreground">{t("Kanuni 4 za multimeter")}</p>
          <ul className="list-disc space-y-1 pl-4">
            <li>
              {t("Voltage: probes across (sambamba) na kipengele, probe nyekundu kwenye VΩ.")}
            </li>
            <li>
              {t(
                "Mkondo: fungua saketi, meter iwe katika series, probe nyekundu kwenye mA au 10A.",
              )}
            </li>
            <li>{t("Resistance, continuity na diode: ZIMA umeme kwanza.")}</li>
            <li>{t("Usipojua ukubwa, anza na safu kubwa kisha shuka.")}</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function Bench({
  kind,
  id,
  led,
  reversed,
  hook,
  level,
}: {
  kind: string;
  id: string;
  led: boolean;
  reversed: boolean;
  hook: Hook;
  level: number;
}) {
  const [p1, p2, tip] =
    kind === "circuit"
      ? hook === "series"
        ? [76, 104, 66]
        : [100, 160, 62]
      : kind === "res" || kind === "cap"
        ? [62, 238, 76]
        : [80, 220, 56];
  const red = reversed ? p2 : p1;
  const black = reversed ? p1 : p2;
  const probes = (
    <>
      <line
        x1={red}
        y1="8"
        x2={red}
        y2={tip}
        stroke="#ef4444"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1={black}
        y1="8"
        x2={black}
        y2={tip}
        stroke="#0f172a"
        strokeWidth="4"
        strokeLinecap="round"
        className="dark:stroke-slate-200"
      />
    </>
  );
  const bands: Record<string, string[]> = {
    r220: ["#dc2626", "#dc2626", "#92400e", "#d4af37"],
    r4k7: ["#facc15", "#7c3aed", "#dc2626", "#d4af37"],
    r100k: ["#92400e", "#111827", "#facc15", "#d4af37"],
  };
  return (
    <svg viewBox="0 0 300 120" className="h-auto w-full" role="img" aria-label={id}>
      {kind === "dc" && id === "solar" && (
        <g>
          <circle cx="40" cy="30" r="14" fill="#facc15" opacity={0.25 + level / 140} />
          <rect x="70" y="50" width="160" height="58" rx="4" fill="#1e3a8a" />
          {[0, 1, 2, 3].map((c) =>
            [0, 1].map((rw) => (
              <rect
                key={`${c}-${rw}`}
                x={76 + c * 38}
                y={55 + rw * 26}
                width="34"
                height="22"
                fill="#1d4ed8"
                stroke="#93c5fd"
                strokeWidth="0.6"
              />
            )),
          )}
        </g>
      )}
      {kind === "dc" && id !== "solar" && (
        <g>
          <rect
            x="60"
            y="56"
            width="180"
            height="50"
            rx="8"
            fill={
              id === "adapter" || id === "usb"
                ? "#334155"
                : id === "aa"
                  ? "#a16207"
                  : id === "li18650"
                    ? "#15803d"
                    : id === "car"
                      ? "#111827"
                      : "#1d4ed8"
            }
          />
          <text x="80" y="88" className="fill-white text-[18px] font-bold">
            +
          </text>
          <text x="212" y="88" className="fill-white text-[18px] font-bold">
            −
          </text>
          <text x="150" y="88" textAnchor="middle" className="fill-white text-[14px] font-bold">
            {id === "bat9"
              ? "9V"
              : id === "aa"
                ? "1.5V AA"
                : id === "usb"
                  ? "USB 5V"
                  : id === "li18650"
                    ? "18650 3.7V"
                    : id === "car"
                      ? "12V CAR"
                      : "12V DC"}
          </text>
        </g>
      )}
      {kind === "ac" && (
        <g>
          <rect x="95" y="52" width="110" height="60" rx="8" fill="#e2e8f0" stroke="#64748b" />
          <rect x="118" y="74" width="10" height="20" fill="#0f172a" />
          <rect x="172" y="74" width="10" height="20" fill="#0f172a" />
          <rect x="145" y="58" width="10" height="14" fill="#0f172a" />
          <text x="150" y="108" textAnchor="middle" className="fill-red-600 text-[9px] font-bold">
            230 V ~
          </text>
        </g>
      )}
      {kind === "res" &&
        (id in bands ? (
          <g>
            <line x1="60" y1="80" x2="240" y2="80" stroke="#94a3b8" strokeWidth="3" />
            <rect x="105" y="66" width="90" height="28" rx="12" fill="#d6c7a1" />
            {bands[id]!.map((c, i) => (
              <rect
                key={i}
                x={118 + i * 18 + (i === 3 ? 8 : 0)}
                y="66"
                width="7"
                height="28"
                fill={c}
              />
            ))}
          </g>
        ) : id === "ldr" ? (
          <g>
            <line x1="60" y1="80" x2="240" y2="80" stroke="#94a3b8" strokeWidth="3" />
            <circle cx="150" cy="80" r="22" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
            <path
              d="M134 72 q4 -6 8 0 t8 0 t8 0 t8 0 M134 88 q4 -6 8 0 t8 0 t8 0 t8 0"
              stroke="#b91c1c"
              strokeWidth="2"
              fill="none"
            />
            <circle cx="150" cy="30" r="12" fill="#facc15" opacity={0.15 + level / 120} />
          </g>
        ) : id === "ntc" ? (
          <g>
            <line x1="60" y1="80" x2="240" y2="80" stroke="#94a3b8" strokeWidth="3" />
            <ellipse cx="150" cy="80" rx="20" ry="14" fill="#1f2937" />
            <text x="150" y="84" textAnchor="middle" className="fill-white text-[9px] font-bold">
              103
            </text>
            <rect
              x="190"
              y={96 - level * 0.5}
              width="6"
              height={level * 0.5 + 4}
              fill="#ef4444"
              rx="2"
            />
          </g>
        ) : id === "wire" ? (
          <path d="M60 80 C 120 40, 180 120, 240 80" stroke="#22c55e" strokeWidth="5" fill="none" />
        ) : (
          <g>
            <line x1="60" y1="80" x2="240" y2="80" stroke="#94a3b8" strokeWidth="3" />
            <rect
              x="100"
              y="68"
              width="100"
              height="24"
              rx="6"
              fill="#e0f2fe"
              stroke="#64748b"
              opacity="0.9"
            />
            <path d="M104 80 L140 80 M160 80 L196 80" stroke="#475569" strokeWidth="2" />
            <path d="M140 80 L148 74 M152 86 L160 80" stroke="#475569" strokeWidth="2" />
          </g>
        ))}
      {kind === "cap" && (
        <g>
          <line x1="62" y1="80" x2="130" y2="80" stroke="#94a3b8" strokeWidth="3" />
          <line x1="170" y1="80" x2="238" y2="80" stroke="#94a3b8" strokeWidth="3" />
          {id === "cap104" ? (
            <g>
              <ellipse cx="150" cy="78" rx="22" ry="18" fill="#f59e0b" />
              <text
                x="150"
                y="82"
                textAnchor="middle"
                className="fill-slate-900 text-[10px] font-bold"
              >
                104
              </text>
            </g>
          ) : (
            <g>
              <rect
                x="128"
                y="52"
                width="44"
                height="56"
                rx="6"
                fill={id === "capbad" ? "#1e3a8a" : "#1d4ed8"}
              />
              {id === "capbad" && <ellipse cx="150" cy="52" rx="22" ry="7" fill="#93c5fd" />}
              <rect x="128" y="52" width="10" height="56" fill="#cbd5e1" opacity="0.7" />
              <text x="156" y="84" textAnchor="middle" className="fill-white text-[9px] font-bold">
                {id === "capbad" ? "470µ" : "100µ"}
              </text>
            </g>
          )}
        </g>
      )}
      {kind === "diode" && id === "d4007" && (
        <g>
          <line x1="80" y1="56" x2="125" y2="80" stroke="#94a3b8" strokeWidth="3" />
          <line x1="220" y1="56" x2="175" y2="80" stroke="#94a3b8" strokeWidth="3" />
          <rect x="125" y="70" width="50" height="20" rx="4" fill="#111827" />
          <rect x="164" y="70" width="6" height="20" fill="#e5e7eb" />
        </g>
      )}
      {kind === "diode" && id === "bc547" && (
        <g>
          <path d="M128 60 h44 v24 a22 12 0 0 1 -44 0 z" fill="#111827" />
          <text x="150" y="78" textAnchor="middle" className="fill-white text-[8px] font-bold">
            BC547
          </text>
          <line x1="80" y1="56" x2="150" y2="100" stroke="#94a3b8" strokeWidth="2" />
          <line x1="220" y1="56" x2="136" y2="100" stroke="#94a3b8" strokeWidth="2" />
          <line x1="164" y1="96" x2="170" y2="112" stroke="#94a3b8" strokeWidth="2" />
          <text x="132" y="116" className="fill-muted-foreground text-[8px]">
            E
          </text>
          <text x="148" y="116" className="fill-muted-foreground text-[8px]">
            B
          </text>
          <text x="168" y="116" className="fill-muted-foreground text-[8px]">
            C
          </text>
        </g>
      )}
      {kind === "diode" && id === "led" && (
        <g>
          <line x1="80" y1="56" x2="140" y2="80" stroke="#94a3b8" strokeWidth="3" />
          <line x1="220" y1="56" x2="160" y2="80" stroke="#94a3b8" strokeWidth="3" />
          <ellipse
            cx="150"
            cy="80"
            rx="18"
            ry="22"
            fill={led ? "#ef4444" : "#7f1d1d"}
            opacity={led ? 0.9 : 0.6}
          />
          {led && <circle cx="150" cy="80" r="30" fill="#ef4444" opacity="0.15" />}
        </g>
      )}
      {kind === "circuit" && (
        <g>
          <rect x="20" y="62" width="40" height="40" rx="6" fill="#1d4ed8" />
          <text x="40" y="87" textAnchor="middle" className="fill-white text-[11px] font-bold">
            9V
          </text>
          <path d="M60 70 L80 70" stroke="#94a3b8" strokeWidth="3" />
          {hook === "series" ? (
            <text x="70" y="64" className="fill-purple-500 text-[9px] font-bold">
              A
            </text>
          ) : null}
          <path
            d="M80 70 L100 70"
            stroke="#94a3b8"
            strokeWidth="3"
            strokeDasharray={hook === "series" ? "4 4" : undefined}
          />
          <rect x="100" y="62" width="60" height="16" rx="6" fill="#d6c7a1" />
          <text x="130" y="96" textAnchor="middle" className="fill-muted-foreground text-[9px]">
            470 Ω
          </text>
          <path d="M160 70 L200 70" stroke="#94a3b8" strokeWidth="3" />
          <circle
            cx="215"
            cy="70"
            r="12"
            fill={led ? "#ef4444" : "#7f1d1d"}
            opacity={led ? 0.95 : 0.6}
          />
          {led && <circle cx="215" cy="70" r="22" fill="#ef4444" opacity="0.18" />}
          <path
            d="M227 70 L270 70 L270 110 L40 110 L40 102"
            stroke="#94a3b8"
            strokeWidth="3"
            fill="none"
          />
        </g>
      )}
      {probes}
    </svg>
  );
}
