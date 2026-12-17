import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Handshake,
  Rocket,
  Send,
  Wrench,
} from "lucide-react";
import { Cover, StatusPill } from "@/components/academy/Cover";
import { Reveal, delayStyle } from "@/components/site/Reveal";
import { OrbitCenter, OrbitShowcase } from "@/components/site/OrbitShowcase";
import { Button } from "@/components/ui/button";
import {
  SERVICE_AVAILABILITY,
  iconFor,
  serviceColors,
  coverIsPoster,
  coverPosition,
  serviceCover,
  serviceText,
  usePublishedServices,
} from "@/lib/academy";
import type { ServiceRow } from "@/lib/db";
import { tStatic, useI18n } from "@/lib/i18n";
import { photos } from "@/lib/photography";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: tStatic("Huduma Zetu — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "Huduma kuu za SwiftTech Tz: usanifu wa elektroniki, PCB, ukarabati, upatikanaji wa vipengele, miradi ya uhandisi, kompyuta, networking, ubunifu, tovuti na mafunzo.",
        ),
      },
      { property: "og:title", content: tStatic("Huduma Zetu — SwiftTech Tz") },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ServicesPage,
});

function ServiceCard({ service, index }: { service: ServiceRow; index: number }) {
  const { t, language } = useI18n();
  const text = serviceText(service, language);
  const status = SERVICE_AVAILABILITY[service.availability] ?? SERVICE_AVAILABILITY.available;
  const Icon = iconFor(service.icon);
  const offerings = text.offerings;
  return (
    <Reveal as="li" delay={(index % 3) * 80} className="h-full">
      <Link
        to="/services/$slug"
        params={{ slug: service.slug }}
        className="card-lift group flex h-full flex-col rounded-2xl border border-border bg-card p-3 shadow-card hover:border-primary/50"
      >
        <div className="relative">
          <Cover
            src={serviceCover(service)}
            position={coverPosition(service)}
            poster={coverIsPoster(service)}
            alt={text.title}
            icon={Icon}
            colors={serviceColors(index)}
            label={`${String(index + 1).padStart(2, "0")} · SwiftTech Tz`}
            className="aspect-[16/10]"
          />
        </div>
        <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold leading-snug">{text.title}</h3>
              <div className="mt-1.5">
                <StatusPill label={t(status.label)} className={status.className} dot={status.dot} />
              </div>
            </div>
          </div>
          {text.summary && <p className="mt-3 text-sm text-muted-foreground">{text.summary}</p>}
          {offerings.length > 0 && (
            <ul className="mt-4 space-y-1.5">
              {offerings.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
              {offerings.length > 4 && (
                <li className="pl-6 text-xs text-muted-foreground">
                  +{offerings.length - 4} {t("zaidi")}
                </li>
              )}
            </ul>
          )}
          <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary">
            {t("Maelezo na kuomba huduma")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

function ServicesPage() {
  const { t, language } = useI18n();
  const { data: services, loading, error } = usePublishedServices();

  return (
    <>
      <section className="bg-hero relative overflow-hidden text-ink-foreground">
        <img
          src={photos.circuitBoard.src}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity"
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-ink via-ink/90 to-ink/60"
          aria-hidden
        />
        <div className="circuit-grid absolute inset-0 opacity-[0.12]" aria-hidden />
        <div
          className="animate-glow absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-primary/25 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_460px]">
          <div className="min-w-0">
            <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              {t("Huduma Zetu Kuu")}
            </p>
            <h1
              className="animate-fade-up mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.08] md:text-5xl"
              style={delayStyle(80)}
            >
              {t("Kutoka wazo hadi ubunifu.")}{" "}
              <span className="text-primary">{t("Teknolojia, uhandisi na fursa.")}</span>
            </h1>
            <p
              className="animate-fade-up mt-5 max-w-2xl text-lg opacity-85"
              style={delayStyle(160)}
            >
              {t(
                "SwiftTech Tz inatoa huduma za teknolojia na uhandisi zilizounganishwa kwa watu binafsi, wanafunzi, biashara na taasisi — za vitendo, za kibunifu na kwa gharama nafuu.",
              )}
            </p>
            <div className="animate-fade-up mt-8 flex flex-wrap gap-3" style={delayStyle(240)}>
              <Button asChild size="lg" className="shadow-lg shadow-primary/25">
                <a href="#services">
                  {t("Angalia huduma")} <ArrowRight />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
              >
                <Link to="/contact">
                  <Send /> {t("Wasiliana nasi")}
                </Link>
              </Button>
            </div>
          </div>
          <OrbitShowcase
            label={t("Huduma Zetu Kuu")}
            items={[0, 1, 2, 4, 6, 8]
              .map((i) => services[i])
              .filter((sv): sv is ServiceRow => Boolean(sv))
              .map((sv) => ({
                id: sv.id,
                label: serviceText(sv, language).title,
                icon: iconFor(sv.icon),
                colors: serviceColors(services.indexOf(sv)),
              }))}
            center={
              <OrbitCenter icon={Wrench} value={services.length || "—"} caption={t("Huduma")} />
            }
          />
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold">{t("Huduma 10 za msingi")}</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              {t("Bonyeza huduma kuona kinachotolewa na kutuma ombi au kuomba bei (quote).")}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.values(SERVICE_AVAILABILITY)
              .filter((v, i, all) => all.indexOf(v) === i)
              .map((s) => (
                <StatusPill key={s.label} label={t(s.label)} className={s.className} dot={s.dot} />
              ))}
          </div>
        </Reveal>

        {loading ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <li
                key={i}
                className="h-[30rem] animate-pulse rounded-2xl border border-border bg-secondary/60"
              />
            ))}
          </ul>
        ) : error || services.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            {t("Huduma hazikupakia. Hakikisha database imesasishwa, kisha jaribu tena.")}
          </p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </ul>
        )}
      </section>

      {/* How it works */}
      <section className="border-y border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <Reveal>
            <h2 className="font-display text-3xl font-bold">{t("Tunavyofanya kazi")}</h2>
          </Reveal>
          <ol className="mt-8 grid gap-5 md:grid-cols-4">
            {[
              [Send, "Tuma ombi", "Chagua huduma na utueleze unachohitaji, au omba bei."],
              [
                Handshake,
                "Ushauri",
                "Tunawasiliana nawe kuelewa mahitaji na kupendekeza suluhisho.",
              ],
              [ClipboardList, "Bei na mpango", "Unapokea gharama, muda na hatua za kazi."],
              [
                Rocket,
                "Utekelezaji",
                "Tunafanya kazi, tunakabidhi na kukupa msaada baada ya huduma.",
              ],
            ].map(([Icon, title, text], i) => {
              const I = Icon as typeof Send;
              return (
                <Reveal
                  as="li"
                  key={title as string}
                  delay={i * 90}
                  className="card-lift rounded-2xl border border-border bg-card p-5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <I className="h-5 w-5" aria-hidden />
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {t("Hatua")} {i + 1}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold">{t(title as string)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(text as string)}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Academy is separate */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <Reveal
          className={cn(
            "flex flex-col items-start gap-5 rounded-3xl bg-hero p-8 text-ink-foreground md:flex-row md:items-center md:justify-between",
          )}
        >
          <div className="flex items-start gap-4">
            <GraduationCap className="h-10 w-10 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="font-display text-2xl font-bold">
                {t("Unataka kujifunza mwenyewe?")}
              </h2>
              <p className="mt-1 opacity-80">
                {t(
                  "Kozi fupi za vitendo kwa mtu mmoja mmoja zinapatikana kwenye SwiftTech Tz Academy.",
                )}
              </p>
            </div>
          </div>
          <Button asChild size="lg">
            <Link to="/academy">
              {t("Tembelea Academy")} <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
