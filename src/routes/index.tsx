import { createFileRoute, Link } from "@tanstack/react-router";
import { RotatingWords } from "@/components/home/RotatingWords";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Boxes,
  GraduationCap,
  ShieldCheck,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { Wordmark } from "@/components/site/Logo";
import { Reveal, delayStyle } from "@/components/site/Reveal";
import { TechGlobe } from "@/components/site/TechGlobe";
import { PhotoMarquee } from "@/components/site/PhotoMarquee";
import { Button } from "@/components/ui/button";
import { CategoryGrid } from "@/components/site/CategoryGrid";
import { TeamsShowcase } from "@/components/site/TeamsShowcase";
import { NewsletterSignup } from "@/components/site/NewsletterSignup";
import { StatsBand } from "@/components/site/StatsBand";
import { NewsCard } from "@/components/news/NewsParts";
import { usePublishedNews } from "@/lib/news";
import { categories, divisions, services } from "@/lib/catalog";
import { photos } from "@/lib/photography";
import { PhotoCard } from "@/components/site/PhotoCards";
import { tStatic, useI18n } from "@/lib/i18n";
import bench from "@/assets/photos/electronics-bench.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: tStatic("SwiftTech Tz — Ubunifu Bila Mipaka") },
      {
        name: "description",
        content: tStatic(
          "Vipengele vya elektroniki, vifaa vya networking, miradi na mafunzo kwa wanafunzi na wahandisi Tanzania.",
        ),
      },
      { property: "og:title", content: tStatic("SwiftTech Tz — Ubunifu Bila Mipaka") },
      {
        property: "og:description",
        content: tStatic(
          "Nunua vipengele, jenga mradi, jifunze ujuzi. Kitovu cha elektroniki na teknolojia Tanzania.",
        ),
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function SectionTitle({
  eyebrow,
  title,
  to,
  cta,
}: {
  eyebrow: string;
  title: string;
  to?: "/sourcing" | "/projects" | "/services" | "/academy" | "/news";
  cta?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">{title}</h2>
      </div>
      {to && (
        <Link
          to={to}
          className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline sm:flex"
        >
          {cta} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function Index() {
  const { t } = useI18n();
  return (
    <>
      <section className="bg-hero relative overflow-hidden text-ink-foreground">
        <img
          src={bench.url}
          alt=""
          aria-hidden
          width={1536}
          height={1024}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-ink via-ink/92 to-ink/55"
          aria-hidden
        />
        <div className="circuit-grid absolute inset-0 opacity-[0.12]" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:py-24">
          <div className="min-w-0">
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <Zap className="h-4 w-4" /> {t("Ubunifu Bila Mipaka.")}
            </p>
            <h1
              className="animate-fade-up mt-6 font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl"
              style={delayStyle(90)}
            >
              <span className="block">{t("Jifunze. Jaribu.")}</span>
              <span className="block">{t("Jenga kwa vifaa halisi.")}</span>
              <RotatingWords
                className="mt-1 pr-[0.12em] font-accent text-[1.12em] font-normal italic leading-[1.05] text-primary"
                phrases={[
                  "Zindua kwa ujasiri.",
                  "Tatua matatizo halisi.",
                  "Unda bidhaa halisi.",
                  "Jenga teknolojia yetu.",
                ]}
              />
            </h1>
            <p className="animate-fade-up mt-6 max-w-xl text-lg opacity-85" style={delayStyle(180)}>
              {t(
                "SwiftTech Tz ni kitovu cha teknolojia kwa wanafunzi wa DIT na wahandisi Tanzania. Jifunze kupitia kozi 42 za vitendo, jaribu mawazo yako kwenye simulation za mtandaoni, pata vifaa vya elektroniki na mtandao, kisha jenga mradi halisi ukiwa na msaada wa wataalamu.",
              )}
            </p>
            <div className="animate-fade-up mt-8 flex flex-wrap gap-3" style={delayStyle(270)}>
              <Button asChild size="lg" className="shadow-lg shadow-primary/25">
                <Link to="/sourcing">
                  {t("Pata vifaa")} <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
              >
                <Link to="/signup">
                  <Users /> {t("Jiunge na timu")}
                </Link>
              </Button>
            </div>
            <dl
              className="animate-fade-up mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-ink-foreground/15 pt-6"
              style={delayStyle(360)}
            >
              {[
                ["Elektroniki", "Vipengele na kits"],
                ["Networking", "Vifaa na mafunzo"],
                ["Academy", "Kozi za vitendo"],
              ].map(([title, text]) => (
                <div key={title}>
                  <dt className="font-display font-semibold">{t(title ?? "")}</dt>
                  <dd className="mt-1 text-sm opacity-70">{t(text ?? "")}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Brand mark on a rotating digital globe — right side */}
          <div className="relative flex flex-col items-center">
            <div className="animate-fade-up relative h-[21rem] w-[21rem] sm:h-[26rem] sm:w-[26rem] lg:h-[31rem] lg:w-[31rem]">
              <TechGlobe className="absolute inset-0" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-float relative">
                  <div
                    className="animate-glow absolute -inset-6 rounded-[2.5rem] bg-primary/40 blur-2xl"
                    aria-hidden
                  />
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-[1.6rem] bg-white shadow-2xl ring-4 ring-white/15 sm:h-28 sm:w-28">
                    <img
                      src="/favicon.png"
                      alt={t("Nembo ya SwiftTech Tz")}
                      width={256}
                      height={256}
                      className="h-16 w-16 object-contain sm:h-20 sm:w-20"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="animate-fade-up -mt-6 text-center sm:-mt-10" style={delayStyle(250)}>
              <Wordmark inverted className="text-3xl md:text-4xl" />
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] opacity-70">
                {t("Ubunifu Bila Mipaka")}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {["Elektroniki", "IoT", "Networking", "Roboti"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-ink-foreground/15 bg-ink-foreground/5 px-3 py-1 text-xs font-medium backdrop-blur"
                  >
                    {t(chip)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBand equipmentGroups={categories.filter((c) => c.division !== "networking").length} />

      <Reveal as="section" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {divisions.map((d) => (
            <Link
              key={d.title}
              to={d.to}
              className="card-lift group rounded-2xl border border-border bg-card p-4 hover:border-primary sm:p-5"
            >
              <d.icon className="h-7 w-7 text-primary" />
              <h3 className="mt-3 font-display font-semibold">{t(d.title)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t(d.text)}</p>
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle
            eyebrow={t("Upatikanaji wa Vifaa")}
            title={t("Tunakutafutia kila kitu cha benchi lako.")}
            to="/sourcing"
            cta={t("Omba vifaa")}
          />
          <div className="-mx-4 mb-10 sm:mx-0">
            <PhotoMarquee />
          </div>
          <CategoryGrid
            list={categories.filter(
              (c) =>
                c.division !== "networking" &&
                c.slug !== "basic-electronics" &&
                c.slug !== "development-boards",
            )}
          />
        </div>
      </Reveal>

      <TeamsShowcase />

      <Reveal as="section" className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              {t("Jenga mradi wako — pata vipengele")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              {t("Kutoka wazo hadi orodha ya vipengele.")}
            </h2>
            <p className="mt-4 opacity-80">
              {t(
                "Chagua mradi wa Arduino, ESP32, IoT, telecom au networking. Angalia mzunguko, vipengele na kiasi — kisha omba kifurushi kamili tukutafutie.",
              )}
            </p>
            <Button asChild size="lg" className="mt-6">
              <Link to="/projects">
                {t("Angalia miradi")} <ArrowRight />
              </Link>
            </Button>
          </div>
          <div>
            <PhotoCard photo={photos.studentsElectronicsLab} className="mb-6 aspect-[16/9]" />
            <ol className="grid gap-3">
              {[
                "Chagua mradi",
                "Angalia mzunguko na maelezo",
                "Ona kila kipengele kinachohitajika",
                "Omba kifurushi kamili",
              ].map((s, i) => (
                <li
                  key={s}
                  className="flex items-center gap-4 rounded-xl border border-ink-foreground/15 bg-ink-foreground/5 p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-display font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="font-medium">{t(s)}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="mx-auto grid max-w-7xl gap-6 px-4 py-16 md:grid-cols-2">
        <div className="min-w-0">
          <PhotoCard
            photo={photos.workbench}
            className="mb-6 aspect-[16/10]"
            eyebrow={t("Huduma Zetu")}
          />
          <SectionTitle
            eyebrow={t("Huduma za uhandisi")}
            title={t("Msaada wa wataalam, unapohitaji.")}
          />
          <ul className="grid gap-2">
            {services.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 shrink-0 text-primary" />
                {t(s)}
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" className="mt-6">
            <Link to="/services">{t("Angalia huduma")}</Link>
          </Button>
        </div>
        <div className="min-w-0">
          <PhotoCard photo={photos.students} className="mb-6 aspect-[16/10]" eyebrow="Academy" />
          <SectionTitle
            eyebrow={t("Academy ya kujifunza")}
            title={t("Ujuzi unaoujenga kwa mikono.")}
          />
          <p>
            {t(
              "Kozi za vitendo katika elektroniki, embedded systems, IoT na networking — kila moja ikiendana na kit ili kujifunza kwa kujenga.",
            )}
          </p>
          <Button asChild className="mt-6">
            <Link to="/academy">
              <BookOpen /> {t("Tembelea Academy")}
            </Link>
          </Button>
        </div>
      </Reveal>

      <Reveal as="section" className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionTitle
            eyebrow={t("Kwa nini SwiftTech Tz")}
            title={t("Imeundwa kwa wahandisi. Bei kwa wanafunzi.")}
          />
          <div className="grid gap-5 md:grid-cols-4">
            {[
              {
                icon: GraduationCap,
                t: "Bei za wanafunzi",
                d: "Bei maalum kwa wanafunzi wa DIT walioidhinishwa.",
              },
              {
                icon: ShieldCheck,
                t: "Vipengele vilivyothibitishwa",
                d: "Kila bidhaa ina vipimo halisi na datasheet.",
              },
              {
                icon: Boxes,
                t: "Tayari kwa mradi",
                d: "Kits na orodha za vipengele zinazolingana na miradi halisi.",
              },
              {
                icon: Truck,
                t: "Kwanza hapa nyumbani",
                d: "Dar es Salaam, na wakikua Afrika Mashariki.",
              },
            ].map((w) => (
              <div key={w.t}>
                <w.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-3 font-display text-lg font-semibold">{t(w.t)}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t(w.d)}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <LatestNews />

      <NewsletterSignup />
    </>
  );
}

/** Latest three published stories; hidden until the first one is published. */
function LatestNews() {
  const { t } = useI18n();
  const { rows } = usePublishedNews(3);
  if (rows.length === 0) return null;
  return (
    <Reveal as="section" className="mx-auto max-w-7xl px-4 py-16">
      <SectionTitle
        eyebrow={t("Habari na Matukio")}
        title={t("Yanayojiri karibuni.")}
        to="/news"
        cta={t("Habari zote")}
      />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => (
          <li key={row.id}>
            <NewsCard row={row} />
          </li>
        ))}
      </ul>
      <Link
        to="/news"
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary sm:hidden"
      >
        {t("Habari zote")} <ArrowRight className="h-4 w-4" />
      </Link>
    </Reveal>
  );
}
