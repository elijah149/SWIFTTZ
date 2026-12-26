import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Boxes,
  CircuitBoard,
  Cpu,
  Download,
  FlaskConical,
  Gauge,
  GraduationCap,
  Layers,
  Lightbulb,
  ListChecks,
  Play,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingCart,
  Waves,
  Zap,
} from "lucide-react";
import { CATEGORIES, PARTS, isSimulated, searchParts, type CategoryId } from "@/lib/circuit/parts";
import { EXAMPLES } from "@/lib/circuit/examples";
import { PartSymbol, PartThumb, SymbolDefs } from "@/components/circuit/Symbol";
import { getPart } from "@/lib/circuit/parts";
import { Reveal } from "@/components/site/Reveal";
import { tStatic, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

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

function CircuitLabPage() {
  const { t, language } = useI18n();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [limit, setLimit] = useState(48);
  const simulatedCount = useMemo(() => PARTS.filter(isSimulated).length, []);
  const list = useMemo(() => {
    const found = searchParts(q);
    return cat === "all" ? found : found.filter((p) => p.category === cat);
  }, [q, cat]);
  const counts = useMemo(() => {
    const m = new Map<CategoryId, number>();
    for (const p of PARTS) m.set(p.category, (m.get(p.category) ?? 0) + 1);
    return m;
  }, []);

  const stats = [
    { n: `${PARTS.length}`, l: t("Vifaa kwenye maktaba") },
    { n: `${simulatedCount}`, l: t("Vinasimuliwa kwa hesabu halisi") },
    { n: `${CATEGORIES.length}`, l: t("Makundi ya vifaa") },
    { n: `${EXAMPLES.length}`, l: t("Majaribio ya mfano") },
  ];

  const features = [
    {
      icon: CircuitBoard,
      title: t("Mhariri wa schematic"),
      body: t(
        "Buruta vifaa, chora nyaya kwa pembe za mraba, zungusha, nakili, rudisha (undo) na kukuza — kwenye kompyuta na simu.",
      ),
    },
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
      icon: Gauge,
      title: t("Vipimo moja kwa moja"),
      body: t(
        "Voltmeter, ammeter, voltage za kila node na mtiririko wa current unaotembea kwenye nyaya.",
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

  const roadmap = [
    {
      phase: t("Sasa (MVP)"),
      done: true,
      items: [
        t("Mhariri wa schematic na vifaa 200+"),
        t("Simulation ya DC na transient"),
        t("Oscilloscope, vipimo na mtiririko wa current"),
        t("Majaribio 12 ya mfano"),
        t("SPICE netlist, BOM na kuhamisha faili"),
      ],
    },
    {
      phase: t("Inayofuata"),
      done: false,
      items: [
        t("ngspice (WebAssembly) kwa usahihi wa SPICE kamili"),
        t("Kuendesha code halisi ya Arduino (AVR8js)"),
        t("Kuhifadhi miradi kwenye akaunti na kushirikiana"),
      ],
    },
    {
      phase: t("Baadaye"),
      done: false,
      items: [
        t("Madarasa: mwalimu anatoa jaribio na kusahihisha"),
        t("Breadboard view na PCB"),
        t("Kuagiza vifaa vya BOM moja kwa moja kutoka SwiftTech"),
      ],
    },
  ];

  return (
    <div className="bg-background">
      {/* hero */}
      <section className="relative overflow-hidden bg-[#061a20] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(16,185,129,0.25),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(14,165,233,0.15),transparent_50%)]" />
        <div className="container relative mx-auto grid gap-10 px-4 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-300">
              <FlaskConical className="h-3.5 w-3.5" /> {t("Maabara ya saketi mtandaoni")}
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              SWIFT{" "}
              <span className="bg-gradient-to-r from-emerald-300 to-teal-400 bg-clip-text text-transparent">
                CIRCUIT LAB
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t(
                "Buni saketi, ziunganishe na uzijaribu kabla ya kununua kifaa hata kimoja. Ona voltage, current na waveform papo hapo — moja kwa moja kwenye kivinjari, bila kusakinisha chochote.",
              )}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/circuit-lab/studio"
                search={{}}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
              >
                <Play className="h-4 w-4 fill-current" /> {t("Fungua Studio")}
              </Link>
              <a
                href="#examples"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {t("Angalia majaribio")} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.l} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                  <dt className="font-display text-2xl font-bold text-emerald-300">{s.n}</dt>
                  <dd className="mt-0.5 text-[11px] leading-tight text-slate-400">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-emerald-500/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#071a20] shadow-2xl">
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0a1c23] px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-[11px] text-slate-400">led-series.json</span>
                <span className="ml-auto flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />{" "}
                  {t("Inaendeshwa")}
                </span>
              </div>
              <div className="aspect-[5/3.2]">
                <HeroSchematic />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="container mx-auto px-4 py-16">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              {t("Zana ya kitaalamu")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t("Kila kitu cha kubuni na kujaribu saketi")}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {t(
                "Kwa wanafunzi wa DIT, vyuo na sekondari, walimu na wabunifu wa miradi ya IoT na robotiki.",
              )}
            </p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="h-full rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* examples */}
      <section id="examples" className="scroll-mt-24 border-y border-border bg-secondary/50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                {t("Jifunze kwa kufanya")}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
                {t("Majaribio ya mfano")}
              </h2>
              <p className="mt-2 max-w-xl text-muted-foreground">
                {t(
                  "Kila jaribio linafunguka tayari kwenye Studio. Bonyeza Endesha, kisha badilisha thamani uone kinachotokea.",
                )}
              </p>
            </div>
            <Link
              to="/circuit-lab/studio"
              search={{}}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              {t("Anza saketi yako")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {EXAMPLES.map((ex, i) => (
              <Reveal key={ex.id} delay={(i % 4) * 60}>
                <Link
                  to="/circuit-lab/studio"
                  search={{ example: ex.id }}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                        ex.level === "Mwanzo"
                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : ex.level === "Kati"
                            ? "bg-amber-500/10 text-amber-700 dark:text-amber-300"
                            : "bg-rose-500/10 text-rose-700",
                      )}
                    >
                      {t(ex.level)}
                    </span>
                    <span className="text-[11px] font-medium text-muted-foreground">
                      {ex.build().analysis.type === "tran" ? "Transient" : "DC"}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold">{t(ex.title)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(ex.summary)}</p>
                  <p className="mt-3 flex-1 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
                    <Lightbulb className="mr-1 inline h-3.5 w-3.5 text-primary" />
                    {t(ex.goal)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {t("Fungua kwenye Studio")}{" "}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* library explorer */}
      <section id="library" className="container mx-auto scroll-mt-24 px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              {t("Maktaba ya vifaa")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
              {PARTS.length} {t("vifaa, kila kimoja na alama yake")}
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              {t(
                "Vifaa vyenye alama ya kijani vinasimuliwa kwa hesabu halisi. Modules na ICs nyingine zinachorwa na kuingia kwenye BOM; simulation yake inakuja hatua kwa hatua.",
              )}
            </p>
          </div>
          <label className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setLimit(48);
              }}
              placeholder={t("Tafuta kifaa…")}
              className="h-11 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </label>
        </div>
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setCat("all")}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition",
              cat === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:border-primary/50",
            )}
          >
            {t("Vyote")} · {PARTS.length}
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCat(c.id);
                setLimit(48);
              }}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                cat === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary/50",
              )}
            >
              {language === "en" ? c.en : c.name} · {counts.get(c.id) ?? 0}
            </button>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {list.slice(0, limit).map((p) => (
            <div
              key={p.id}
              className="group flex flex-col rounded-2xl border border-border bg-card p-3 transition hover:border-primary/40 hover:shadow-[var(--shadow-card)]"
            >
              <div
                className={cn(
                  "flex h-20 items-center justify-center rounded-xl bg-[#071a20]",
                  isSimulated(p) ? "text-slate-100" : "text-sky-200/80",
                )}
              >
                <PartThumb def={p} size={64} />
              </div>
              <p className="mt-2 line-clamp-1 text-sm font-semibold" title={t(p.name)}>
                {t(p.name)}
              </p>
              <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-muted-foreground">
                {t(p.description)}
              </p>
              <div className="mt-auto flex items-center gap-1.5 pt-2">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    isSimulated(p) ? "bg-emerald-500" : "bg-sky-400",
                  )}
                />
                <span className="text-[10px] font-medium text-muted-foreground">
                  {isSimulated(p) ? t("Inasimuliwa") : t("Mchoro na BOM")}
                </span>
                {p.package ? (
                  <span className="ml-auto truncate text-[10px] text-muted-foreground">
                    {p.package}
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
        {list.length > limit ? (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setLimit((l) => l + 60)}
              className="rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold hover:border-primary/50"
            >
              {t("Onyesha zaidi")} ({list.length - limit})
            </button>
          </div>
        ) : null}
        {!list.length ? (
          <p className="mt-8 text-center text-muted-foreground">
            {t("Hakuna kifaa kinacholingana.")}
          </p>
        ) : null}
      </section>

      {/* how it works + roadmap */}
      <section className="bg-[#061a20] py-16 text-white">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
              {t("Jinsi inavyofanya kazi")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
              {t("Kutoka wazo hadi saketi inayofanya kazi")}
            </h2>
            <ol className="mt-8 space-y-5">
              {[
                {
                  icon: Boxes,
                  title: t("Chagua vifaa"),
                  body: t("Tafuta kwenye maktaba au buruta kifaa kwenye ubao."),
                },
                {
                  icon: Layers,
                  title: t("Unganisha"),
                  body: t("Bofya pini moja kisha nyingine — waya unajichora kwa pembe za mraba."),
                },
                {
                  icon: Cpu,
                  title: t("Endesha"),
                  body: t("Injini inajenga netlist, inatatua milinganyo na kukuonyesha matokeo."),
                },
                {
                  icon: ShoppingCart,
                  title: t("Jenga kwa kweli"),
                  body: t(
                    "Pakua BOM na uombe vifaa kupitia huduma ya SwiftTech ya upatikanaji wa vifaa.",
                  ),
                },
              ].map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 font-display font-bold text-emerald-300">
                    {i + 1}
                  </span>
                  <div>
                    <p className="flex items-center gap-2 font-semibold">
                      <s.icon className="h-4 w-4 text-emerald-300" /> {s.title}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-400">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
              {t("Ramani ya maendeleo")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
              {t("Tunajenga kwa awamu")}
            </h2>
            <div className="mt-8 space-y-4">
              {roadmap.map((r) => (
                <div
                  key={r.phase}
                  className={cn(
                    "rounded-2xl border p-5",
                    r.done
                      ? "border-emerald-400/40 bg-emerald-400/[0.06]"
                      : "border-white/10 bg-white/[0.03]",
                  )}
                >
                  <p className="flex items-center gap-2 font-display font-semibold">
                    {r.done ? (
                      <ListChecks className="h-4 w-4 text-emerald-300" />
                    ) : (
                      <Rocket className="h-4 w-4 text-slate-400" />
                    )}
                    {r.phase}
                  </p>
                  <ul className="mt-2 grid gap-1 text-sm text-slate-300 sm:grid-cols-2">
                    {r.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <span
                          className={cn(
                            "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                            r.done ? "bg-emerald-400" : "bg-slate-500",
                          )}
                        />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] p-8 text-white sm:p-12">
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
            </div>
            <Link
              to="/circuit-lab/studio"
              search={{}}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/30 hover:bg-emerald-400"
            >
              <Play className="h-4 w-4 fill-current" /> {t("Fungua Studio")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
