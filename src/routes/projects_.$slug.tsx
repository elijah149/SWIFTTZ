import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Gamepad2,
  Gauge,
  GraduationCap,
  Lightbulb,
  Package,
  Send,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { ShowcaseCard, SystemDiagram } from "@/components/projects/ShowcaseParts";
import { findShowcase, showcaseProjects } from "@/lib/showcase-projects";
import { tStatic, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SOURCING_SERVICE = "components-equipment-sourcing";

export const Route = createFileRoute("/projects_/$slug")({
  head: ({ params }) => {
    const p = findShowcase(params.slug);
    return {
      meta: [
        { title: `${tStatic(p?.title ?? "Mradi")} — SwiftTech Tz` },
        ...(p ? [{ name: "description", content: tStatic(p.tagline) }] : []),
      ],
    };
  },
  component: ShowcasePage,
});

function ShowcasePage() {
  const { slug } = Route.useParams();
  const { t } = useI18n();
  const project = findShowcase(slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!project) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold">{t("Mradi haukupatikana")}</h1>
        <Button asChild className="mt-6">
          <Link to="/projects">
            <ArrowLeft /> {t("Miradi yote")}
          </Link>
        </Button>
      </div>
    );
  }

  const other = showcaseProjects.filter((p) => p.slug !== project.slug);
  const cover = project.cover;

  return (
    <article>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img
          src={cover.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40 blur-[2px] lg:hidden"
          style={cover.focus ? { objectPosition: cover.focus } : undefined}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/80 to-ink lg:hidden" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-ink-foreground/75 hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" /> {t("Miradi yote")}
            </Link>
            <div className="mt-5">
              <span className="inline-flex rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                {t(project.badge)}
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {t(project.title)}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-ink-foreground/80">{t(project.tagline)}</p>
            <div className="mt-6 flex flex-wrap gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                <Gauge className="h-4 w-4 text-primary" /> {t(project.level)}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                <Clock className="h-4 w-4 text-primary" /> {t(project.duration)}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                <Package className="h-4 w-4 text-primary" /> {project.parts.length} {t("vifaa")}
              </span>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/services/$slug" params={{ slug: SOURCING_SERVICE }} hash="request">
                  <Send /> {t("Agiza kifurushi cha vifaa")}
                </Link>
              </Button>
              {project.simulation && (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-ink-foreground hover:bg-white/10"
                >
                  <Link to="/simulations/$simId" params={{ simId: project.simulation }}>
                    <Gamepad2 /> {t("Jaribu kwenye simulation")}
                  </Link>
                </Button>
              )}
            </div>
          </div>
          <figure className="hidden lg:block">
            <div className="overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10">
              <img
                src={cover.src}
                alt={t(cover.alt)}
                className="aspect-[4/3] w-full object-cover"
                style={cover.focus ? { objectPosition: cover.focus } : undefined}
              />
            </div>
            {cover.credit !== "SwiftTech Tz" && (
              <figcaption className="mt-2 text-xs text-ink-foreground/60">
                {t("Picha")}: {cover.credit} · {t(cover.license ?? "")}
              </figcaption>
            )}
          </figure>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4">
        {/* Phone cover image (desktop shows it in the hero). */}
        <figure className="-mt-2 pt-6 lg:hidden">
          <img
            src={cover.src}
            alt={t(cover.alt)}
            className="w-full rounded-3xl object-cover shadow-card"
            style={cover.focus ? { objectPosition: cover.focus } : undefined}
          />
          {cover.credit !== "SwiftTech Tz" && (
            <figcaption className="mt-2 text-xs text-muted-foreground">
              {t("Picha")}: {cover.credit} · {t(cover.license ?? "")}
            </figcaption>
          )}
        </figure>

        {/* Overview + problem */}
        <section className="grid gap-10 py-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{t("Kuhusu mradi")}</h2>
            <div className="mt-4 space-y-4 text-[1.05rem] leading-relaxed text-foreground/90">
              {project.overview.map((p) => (
                <p key={p}>{t(p)}</p>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-3xl border border-primary/30 bg-primary/5 p-6">
            <Lightbulb className="h-7 w-7 text-primary" />
            <h3 className="mt-3 font-display text-xl font-bold">{t(project.problem.title)}</h3>
            <p className="mt-2 text-muted-foreground">{t(project.problem.text)}</p>
            <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-primary">
              {t("Matumizi")}
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm">
              {project.uses.map((u) => (
                <li key={u} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {t(u)}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        {/* How it works */}
        <section className="py-6">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            {t("Jinsi unavyofanya kazi")}
          </h2>
          <div className="mt-6">
            <SystemDiagram project={project} />
          </div>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 70}>
                <div className="h-full rounded-2xl border border-border bg-card p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-display font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold">{t(s.title)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(s.text)}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Features */}
        <section className="py-12">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t("Sifa kuu")}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((f) => (
              <li key={f.title} className="flex gap-3 rounded-2xl border border-border bg-card p-5">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">{t(f.title)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(f.text)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Gallery */}
        <section className="py-6">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t("Picha za mradi")}</h2>
          <ul
            className={cn(
              "mt-6 grid gap-4 sm:grid-cols-2",
              project.gallery.length > 4 ? "lg:grid-cols-3" : "lg:grid-cols-2",
            )}
          >
            {project.gallery.map((g, i) => (
              <Reveal as="li" key={g.caption} delay={(i % 3) * 70}>
                <figure className="overflow-hidden rounded-2xl border border-border bg-card">
                  <div
                    className={cn("relative aspect-[4/3]", g.contain ? "bg-white" : "bg-secondary")}
                  >
                    <img
                      src={g.photo.src}
                      alt={t(g.photo.alt)}
                      loading="lazy"
                      className={cn(
                        "h-full w-full",
                        g.contain ? "object-contain p-4" : "object-cover",
                      )}
                      style={g.photo.focus ? { objectPosition: g.photo.focus } : undefined}
                    />
                    {g.photo.credit !== "SwiftTech Tz" && (
                      <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] text-white">
                        {t("Picha")}: {g.photo.credit}
                      </span>
                    )}
                  </div>
                  <figcaption className="p-3 text-sm text-muted-foreground">
                    {t(g.caption)}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Parts + learning */}
        <section className="grid gap-8 py-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {t("Vifaa vinavyohitajika")}
            </h2>
            <ul className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {project.parts.map((part) => (
                <li key={part.name} className="flex items-center gap-3 p-4">
                  <span className="flex h-10 min-w-10 items-center justify-center rounded-xl bg-primary/10 px-2 text-sm font-bold text-primary">
                    {part.qty}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{t(part.name)}</p>
                    <p className="text-sm text-muted-foreground">{t(part.role)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/services/$slug" params={{ slug: SOURCING_SERVICE }} hash="request">
                  <Send /> {t("Agiza vifaa vyote")}
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/sourcing">
                  <Package /> {t("Angalia stock")}
                </Link>
              </Button>
            </div>
          </div>
          <aside className="h-fit rounded-3xl bg-ink p-6 text-ink-foreground">
            <GraduationCap className="h-7 w-7 text-primary" />
            <h3 className="mt-3 font-display text-xl font-bold">{t("Utakachojifunza")}</h3>
            <ul className="mt-4 space-y-2.5">
              {project.learn.map((l) => (
                <li key={l} className="flex gap-2 text-sm text-ink-foreground/85">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {t(l)}
                </li>
              ))}
            </ul>
            <Button asChild variant="secondary" className="mt-6 w-full">
              <Link to="/academy">
                {t("Jifunze kwenye Academy")} <ArrowRight />
              </Link>
            </Button>
          </aside>
        </section>

        {/* Other project */}
        {other.length > 0 && (
          <section className="pb-16">
            <h2 className="font-display text-2xl font-bold">{t("Mradi mwingine")}</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {other.map((p) => (
                <ShowcaseCard key={p.slug} project={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
