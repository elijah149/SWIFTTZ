import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Download,
  FilePlus2,
  FlaskConical,
  GraduationCap,
  Play,
  Rocket,
  ShieldCheck,
  Spline,
  Waves,
  Zap,
} from "lucide-react";
import { PARTS, getPart, isSimulated } from "@/lib/circuit/parts";
import { EXAMPLES } from "@/lib/circuit/examples";
import { PartSymbol, SymbolDefs } from "@/components/circuit/Symbol";
import { CircuitPreview } from "@/components/circuit/CircuitPreview";
import { Reveal } from "@/components/site/Reveal";
import { tStatic, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Part3DView } from "@/components/circuit/Part3D";
import { LED_COLORS } from "@/lib/circuit/catalog";

export const Route = createFileRoute("/circuit-lab/")({
  head: () => ({
    meta: [
      { title: tStatic("SWIFT CIRCUIT LAB — Maabara ya Saketi Mtandaoni") },
      {
        name: "description",
        content: tStatic(
          "Buni, unganisha na uendeshe saketi za kielektroniki kwenye kivinjari: vifaa 200+, simulation ya DC na transient, oscilloscope, netlist ya SPICE na BOM.",
        ),
      },
      { property: "og:title", content: tStatic("SWIFT CIRCUIT LAB — Maabara ya Saketi Mtandaoni") },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CircuitLabPage,
});

/* A small live-looking schematic for the hero (LED + resistor + battery with moving current). */

function HeroSchematic() {
  const bt = getPart("battery-9v")!;
  const r = getPart("resistor")!;
  const led = getPart("led-red")!;
  const vm = getPart("voltmeter")!;
  const wire = "#4ade80";
  const flowPath =
    "M100,160 L100,100 L180,100 M260,100 L380,100 L380,160 M380,240 L380,300 L100,300 L100,240";
  return (
    <svg
      viewBox="40 40 500 320"
      className="h-full w-full"
      role="img"
      aria-label="LED circuit simulation preview"
    >
      <SymbolDefs />
      <defs>
        <pattern id="hero-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#2a4a55" />
        </pattern>
        <style>{`@keyframes heroflow{to{stroke-dashoffset:-24}} .hero-flow{animation:heroflow .9s linear infinite}`}</style>
      </defs>
      <rect x="40" y="40" width="500" height="320" fill="url(#hero-grid)" />
      <path d={flowPath} fill="none" stroke={wire} strokeWidth={2} strokeLinejoin="round" />
      <path
        d="M380,130 L490,130 L490,160 M490,240 L490,300 L380,300"
        fill="none"
        stroke={wire}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path
        d={flowPath}
        fill="none"
        stroke="#fde68a"
        strokeWidth={3}
        strokeDasharray="3 9"
        strokeLinecap="round"
        className="hero-flow"
      />
      <circle cx="380" cy="130" r="3.5" fill={wire} />
      <circle cx="380" cy="300" r="3.5" fill={wire} />
      <g transform="translate(100 200) rotate(90)" className="text-slate-100">
        <PartSymbol def={bt} params={bt.defaults} rot={1} />
      </g>
      <g transform="translate(220 100)" className="text-slate-100">
        <PartSymbol def={r} params={r.defaults} />
      </g>
      <g transform="translate(380 200) rotate(90)" className="text-slate-100">
        <PartSymbol def={led} params={led.defaults} glow={0.9} rot={1} />
      </g>
      <g transform="translate(490 200) rotate(90)" className="text-slate-100">
        <PartSymbol def={vm} params={vm.defaults} rot={1} />
      </g>
      <g fontFamily="ui-monospace, monospace" fontSize="11">
        <text x="124" y="204" fill="#94e2b8" fontWeight="700">
          BT1{" "}
          <tspan fill="#cbd5e1" fontWeight="400">
            9V
          </tspan>
        </text>
        <text x="200" y="84" fill="#94e2b8" fontWeight="700">
          R1{" "}
          <tspan fill="#cbd5e1" fontWeight="400">
            470Ω
          </tspan>
        </text>
        <text x="396" y="204" fill="#94e2b8" fontWeight="700">
          D1
        </text>
        <rect x="452" y="252" width="76" height="20" rx="4" fill="#052e16" stroke="#22c55e" />
        <text x="490" y="266" fill="#86efac" textAnchor="middle" fontWeight="700">
          1.92 V
        </text>
        <rect x="160" y="112" width="58" height="16" rx="3" fill="#0c4a6e" />
        <text x="189" y="124" fill="#bae6fd" textAnchor="middle" fontSize="10">
          15.1 mA
        </text>
      </g>
    </svg>
  );
}

/* A small oscilloscope drawing for the "inside the studio" showcase. */
function ScopeMock() {
  const ac: string[] = [];
  const dc: string[] = [];
  for (let i = 0; i <= 200; i++) {
    const x = 20 + i * 2.3;
    const s = Math.sin((i / 200) * Math.PI * 6);
    ac.push(`${x.toFixed(1)},${(70 - s * 42).toFixed(1)}`);
    // full-wave rectified and smoothed by the capacitor
    const r = Math.abs(s);
    const v = Math.max(r, 0.9 - ((i % 33.3) / 33.3) * 0.06);
    dc.push(`${x.toFixed(1)},${(70 - v * 42).toFixed(1)}`);
  }
  return (
    <svg
      viewBox="0 0 500 140"
      className="h-full w-full"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect width="500" height="140" fill="#04141a" />
      {Array.from({ length: 11 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={20 + i * 46}
          y1={10}
          x2={20 + i * 46}
          y2={130}
          stroke="rgba(74,222,128,0.12)"
        />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <line
          key={`h${i}`}
          x1={20}
          y1={10 + i * 20}
          x2={480}
          y2={10 + i * 20}
          stroke="rgba(74,222,128,0.12)"
        />
      ))}
      <polyline points={ac.join(" ")} fill="none" stroke="#22d3ee" strokeWidth={2} opacity={0.85} />
      <polyline points={dc.join(" ")} fill="none" stroke="#facc15" strokeWidth={2.4} />
    </svg>
  );
}

const SHOWCASE_3D: [string, string][] = [
  ["led-5mm-red", "LED"],
  ["r-4k7", "Resistor"],
  ["c-el-470u-25v", "Capacitor"],
  ["bc547", "Transistor"],
  ["irf540n", "MOSFET"],
  ["lm358", "IC (DIP-8)"],
  ["arduino-uno", "Arduino UNO"],
  ["battery-9v", "Betri 9V"],
];

function Showcase3D() {
  const { t } = useI18n();
  const [id, setId] = useState(SHOWCASE_3D[0]![0]);
  const [color, setColor] = useState(LED_COLORS[0]!.hex);
  const [lit, setLit] = useState(true);
  const def = getPart(id);
  if (!def) return null;
  const isLed = def.kind === "led";
  const params = { ...def.defaults, ...(isLed ? { color } : {}) };
  return (
    <section className="container mx-auto px-4 py-16 md:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {t("Vifaa halisi kwa 3D")}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {PARTS.length.toLocaleString()} {t("vifaa — vingi vina mwonekano wa 3D")}
          </h2>
          <p className="mt-3 text-muted-foreground">
            {t(
              "Zungusha kifaa uone umbo lake halisi: rangi za resistor zinaendana na thamani yake, na LED zinawaka kwa rangi zote.",
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {SHOWCASE_3D.map(([pid, label]) => (
              <button
                key={pid}
                type="button"
                onClick={() => setId(pid)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
                  id === pid
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:border-primary/50",
                )}
              >
                {t(label)}
              </button>
            ))}
          </div>
          {isLed ? (
            <div className="mt-5">
              <p className="mb-2 text-sm font-medium">
                {t("Rangi za LED")} ·{" "}
                <span className="text-muted-foreground">
                  {LED_COLORS.find((c) => c.hex === color)?.name}
                </span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {LED_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    title={c.name}
                    aria-label={c.name}
                    onClick={() => setColor(c.hex)}
                    className={cn(
                      "h-7 w-7 rounded-full border-2 transition hover:scale-110",
                      color === c.hex ? "border-foreground" : "border-transparent",
                    )}
                    style={{ background: c.hex }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setLit((l) => !l)}
                className="mt-3 rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium hover:border-primary/50"
              >
                {lit ? t("Zima LED") : t("Washa LED")}
              </button>
            </div>
          ) : null}
        </div>
        <div className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-emerald-500/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <Part3DView
              def={def}
              params={params}
              lit={isLed && lit}
              className="relative h-[22rem] w-full sm:h-[26rem]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
              <div>
                <p className="font-display font-semibold">
                  {isLed
                    ? `LED 5mm ${LED_COLORS.find((c) => c.hex === color)?.name ?? ""}`
                    : t(def.name)}
                </p>
                <p className="text-xs text-slate-300">{def.package}</p>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px]">
                {t("Buruta kuzungusha")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CircuitLabPage() {
  const { t } = useI18n();
  const [showAll, setShowAll] = useState(false);
  const [level, setLevel] = useState<"all" | "Mwanzo" | "Kati">("all");
  const simulatedCount = useMemo(() => PARTS.filter(isSimulated).length, []);
  const examples = useMemo(() => EXAMPLES.map((ex) => ({ ex, circuit: ex.build() })), []);
  const filtered = examples.filter(({ ex }) => level === "all" || ex.level === level);
  const visible = showAll ? filtered : filtered.slice(0, 6);

  const steps = [
    {
      icon: Boxes,
      title: t("Chagua vifaa"),
      body: t("Tafuta kwenye maktaba au buruta kifaa kwenye ubao."),
    },
    {
      icon: Spline,
      title: t("Unganisha"),
      body: t("Bofya pini moja kisha nyingine — waya unajichora kwa pembe za mraba."),
    },
    {
      icon: Play,
      title: t("Endesha saketi"),
      body: t("Bonyeza Endesha: LED zinawaka, current inatembea na vipimo vinaonekana."),
    },
  ];

  const studioFeatures = [
    {
      icon: Zap,
      title: t("Simulation ya kweli"),
      body: t(
        "Injini ya Modified Nodal Analysis yenye Newton–Raphson: diode, LED, transistors, MOSFET, op-amps, regulators na logic gates.",
      ),
    },
    {
      icon: Waves,
      title: t("Oscilloscope na transient"),
      body: t(
        "Ona kuchaji kwa capacitor, rectifier na AC, filters na Arduino ikiwasha LED — kwa waveform na mchezo wa muda.",
      ),
    },
    {
      icon: ShieldCheck,
      title: t("Ukaguzi wa makosa"),
      body: t(
        "Inakuonya kuhusu ground iliyosahaulika, pini zisizounganishwa, chanzo kilichofupishwa (short) na saketi isiyotatulika.",
      ),
    },
    {
      icon: Download,
      title: t("Netlist, BOM na kuhamisha"),
      body: t(
        "Pakua SPICE netlist (.cir), orodha ya vifaa (CSV), picha ya SVG na faili la JSON la mradi.",
      ),
    },
  ];

  return (
    <div className="bg-background">
      {/* hero */}
      <section className="relative overflow-hidden bg-[#061a20] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_15%,rgba(16,185,129,0.28),transparent_55%),radial-gradient(ellipse_at_5%_95%,rgba(14,165,233,0.16),transparent_50%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#94e2b8_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="container relative mx-auto grid gap-12 px-4 pb-16 pt-14 md:pt-20 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-300">
              <FlaskConical className="h-3.5 w-3.5" /> {t("Maabara ya saketi mtandaoni")}
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]">
              {t("Jenga saketi.")}{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                {t("Iwashe papo hapo.")}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t(
                "Buni saketi, ziunganishe na uzijaribu kabla ya kununua kifaa hata kimoja. Ona voltage, current na waveform papo hapo — moja kwa moja kwenye kivinjari, bila kusakinisha chochote.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/circuit-lab/studio"
                search={{ example: "led-series" }}
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                <Play className="h-4 w-4 fill-current" /> {t("Anza bure sasa")}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/circuit-lab/studio"
                search={{ new: "blank" }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <FilePlus2 className="h-4 w-4" /> {t("Saketi mpya tupu")}
              </Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
              {[t("Bure kabisa"), t("Hakuna kusakinisha"), t("Simu na kompyuta")].map((x) => (
                <li key={x} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-emerald-500/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#071a20] shadow-2xl shadow-black/50 ring-1 ring-emerald-400/10">
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0a1c23] px-3 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-[11px] text-slate-400">
                  SWIFT CIRCUIT LAB · Studio
                </span>
                <span className="ml-auto flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />{" "}
                  {t("Inaendeshwa")}
                </span>
              </div>
              <div className="aspect-[5/3.2]">
                <HeroSchematic />
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-xl border border-white/10 bg-[#0a1c23]/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">LED current</p>
              <p className="font-mono text-lg font-bold text-emerald-300">15.1 mA</p>
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/10 bg-black/20">
          <dl className="container mx-auto grid grid-cols-2 gap-px px-4 sm:grid-cols-4">
            {[
              { n: `${PARTS.length}`, l: t("Vifaa kwenye maktaba") },
              { n: `${simulatedCount}`, l: t("Vinasimuliwa kwa hesabu halisi") },
              { n: `${EXAMPLES.length}`, l: t("Majaribio ya mfano") },
              { n: "0 TSh", l: t("Gharama") },
            ].map((s) => (
              <div key={s.l} className="py-5 text-center">
                <dt className="font-display text-2xl font-bold text-white sm:text-3xl">{s.n}</dt>
                <dd className="mt-1 text-xs text-slate-400">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* three steps */}
      <section className="container mx-auto px-4 py-16 md:py-20">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              {t("Rahisi kama 1, 2, 3")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t("Kutoka wazo hadi saketi inayofanya kazi")}
            </h2>
          </div>
        </Reveal>
        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-9 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="relative h-full rounded-2xl border border-border bg-card p-6 text-center shadow-[var(--shadow-card)]">
                <span className="relative mx-auto flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white shadow-lg shadow-emerald-500/25">
                  <s.icon className="h-7 w-7" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-card bg-[#061a20] font-display text-xs font-bold text-emerald-300">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* examples */}
      <section
        id="examples"
        className="scroll-mt-24 border-y border-border bg-secondary/40 py-16 md:py-20"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                {t("Jifunze kwa kufanya")}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {t("Majaribio ya mfano")}
              </h2>
              <p className="mt-2 max-w-xl text-muted-foreground">
                {t(
                  "Kila jaribio linafunguka tayari kwenye Studio. Bonyeza Endesha, kisha badilisha thamani uone kinachotokea.",
                )}
              </p>
            </div>
            <div className="flex rounded-xl border border-border bg-card p-1">
              {(["all", "Mwanzo", "Kati"] as const).map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => setLevel(lv)}
                  className={cn(
                    "rounded-lg px-4 py-1.5 text-sm font-medium transition",
                    level === lv
                      ? "bg-primary text-primary-foreground shadow"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {lv === "all" ? t("Yote") : t(lv)}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map(({ ex, circuit }) => (
              <Link
                key={ex.id}
                to="/circuit-lab/studio"
                search={{ example: ex.id }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-card)]"
              >
                <div className="relative h-44 bg-[#071a20] [background-image:radial-gradient(#1f3d47_1px,transparent_1px)] [background-size:16px_16px]">
                  <CircuitPreview circuit={circuit} className="h-full w-full p-3" />
                  <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-slate-200 backdrop-blur">
                    {circuit.analysis.type === "tran" ? "Transient" : "DC"}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center bg-[#071a20]/70 opacity-0 transition group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-950">
                      <Play className="h-4 w-4 fill-current" /> {t("Fungua kwenye Studio")}
                    </span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span
                    className={cn(
                      "w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                      ex.level === "Mwanzo"
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "bg-amber-500/10 text-amber-700 dark:text-amber-300",
                    )}
                  >
                    {t(ex.level)}
                  </span>
                  <h3 className="mt-2.5 font-display text-base font-semibold">{t(ex.title)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(ex.summary)}</p>
                </div>
              </Link>
            ))}
          </div>
          {filtered.length > 6 ? (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAll((s) => !s)}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-primary/50"
              >
                {showAll ? t("Onyesha machache") : `${t("Onyesha yote")} (${filtered.length})`}
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <Showcase3D />

      {/* inside the studio */}
      <section className="overflow-hidden bg-[#061a20] py-16 text-white md:py-20">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
              {t("Zana ya kitaalamu")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t("Kila kitu cha kubuni na kujaribu saketi")}
            </h2>
            <p className="mt-3 text-slate-400">
              {t(
                "Kwa wanafunzi wa DIT, vyuo na sekondari, walimu na wabunifu wa miradi ya IoT na robotiki.",
              )}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {studioFeatures.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-emerald-400/40"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-cyan-500/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#071a20] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0a1c23] px-4 py-2.5">
                <span className="text-sm font-semibold">{t("Bridge rectifier na filter")}</span>
                <span className="flex items-center gap-1.5 text-[11px] text-emerald-300">
                  <Waves className="h-3.5 w-3.5" /> {t("Oscilloscope")}
                </span>
              </div>
              <div className="h-56 [background-image:radial-gradient(#1f3d47_1px,transparent_1px)] [background-size:16px_16px]">
                <CircuitPreview
                  circuit={examples.find((e) => e.ex.id === "bridge-rectifier")!.circuit}
                  className="h-full w-full p-4"
                  labels
                />
              </div>
              <div className="relative h-36 border-t border-white/10">
                <ScopeMock />
                <div className="absolute right-3 top-2 flex gap-3 font-mono text-[11px]">
                  <span className="text-cyan-300">● AC</span>
                  <span className="text-yellow-300">● DC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-[#061a20] p-8 text-white sm:p-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgba(16,185,129,0.35),transparent_55%)]" />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <GraduationCap className="h-4 w-4" /> {t("Kwa wanafunzi na walimu")}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                {t("Jaribu saketi yako ya kwanza sasa hivi")}
              </h2>
              <p className="mt-2 text-slate-300">
                {t(
                  "Ni bure, inafanya kazi kwenye simu na kompyuta, na miradi yako inahifadhiwa kwenye kifaa chako.",
                )}
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                <Rocket className="h-3.5 w-3.5" />{" "}
                {t("Inakuja: ngspice kamili, code halisi ya Arduino na madarasa ya walimu.")}
              </p>
            </div>
            <Link
              to="/circuit-lab/studio"
              search={{}}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              <Play className="h-4 w-4 fill-current" /> {t("Fungua Studio")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
