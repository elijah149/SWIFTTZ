import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, BatteryCharging, Clock, Gauge, Wifi } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { ShowcaseProject } from "@/lib/showcase-projects";
import { cn } from "@/lib/utils";

/** Big card on /projects for one flagship project. */
export function ShowcaseCard({ project }: { project: ShowcaseProject }) {
  const { t } = useI18n();
  const cover = project.cover;
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card hover:border-primary/50"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-secondary">
        <img
          src={cover.src}
          alt={t(cover.alt)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          style={cover.focus ? { objectPosition: cover.focus } : undefined}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground shadow">
          {t(project.badge)}
        </span>
        {cover.credit !== "SwiftTech Tz" && (
          <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2 py-0.5 text-[10px] text-white/90 backdrop-blur">
            {t("Picha")}: {cover.credit}
          </span>
        )}
        <h3 className="absolute inset-x-4 bottom-4 font-display text-2xl font-bold leading-tight text-white drop-shadow sm:text-3xl">
          {t(project.title)}
        </h3>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <p className="text-muted-foreground">{t(project.tagline)}</p>
        <div className="flex flex-wrap gap-2 text-xs font-medium">
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1">
            <Gauge className="h-3.5 w-3.5" /> {t(project.level)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1">
            <Clock className="h-3.5 w-3.5" /> {t(project.duration)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1">
            {project.parts.length} {t("vifaa")}
          </span>
        </div>
        <span className="mt-auto inline-flex items-center gap-1 font-semibold text-primary">
          {t("Ona mradi kamili")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function Box({
  label,
  sub,
  tone = "default",
}: {
  label: string;
  sub: string;
  tone?: "default" | "brain";
}) {
  const { t } = useI18n();
  return (
    <div
      className={cn(
        "rounded-2xl border p-3 text-center shadow-sm",
        tone === "brain"
          ? "border-primary bg-primary text-primary-foreground shadow-lg"
          : "border-border bg-card",
      )}
    >
      <p className={cn("font-display font-bold", tone === "brain" ? "text-lg" : "text-sm")}>
        {t(label)}
      </p>
      <p
        className={cn(
          "mt-0.5 text-xs",
          tone === "brain" ? "text-primary-foreground/85" : "text-muted-foreground",
        )}
      >
        {t(sub)}
      </p>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center text-primary" aria-hidden>
      <ArrowDown className="h-6 w-6 md:hidden" />
      <ArrowRight className="hidden h-6 w-6 md:block" />
    </div>
  );
}

/** Inputs → controller → outputs, with power and connectivity bars. Stacks on phones. */
export function SystemDiagram({ project }: { project: ShowcaseProject }) {
  const { t } = useI18n();
  const d = project.diagram;
  return (
    <figure className="rounded-3xl border border-border bg-secondary/40 p-4 sm:p-6">
      <div className="grid items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <div className="space-y-2">
          <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            {t("Kuhisi")}
          </p>
          {d.inputs.map((b) => (
            <Box key={b.label} {...b} />
          ))}
        </div>
        <Arrow />
        <div className="space-y-2">
          <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            {t("Kufikiri")}
          </p>
          <Box {...d.brain} tone="brain" />
        </div>
        <Arrow />
        <div className="space-y-2">
          <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            {t("Kutenda")}
          </p>
          {d.outputs.map((b) => (
            <Box key={b.label} {...b} />
          ))}
        </div>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <p className="flex items-start gap-2 rounded-xl bg-amber-500/10 p-3 text-sm text-amber-900 dark:text-amber-200">
          <BatteryCharging className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{t(d.power)}</span>
        </p>
        {d.link && (
          <p className="flex items-start gap-2 rounded-xl bg-sky-500/10 p-3 text-sm text-sky-900 dark:text-sky-200">
            <Wifi className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{t(d.link)}</span>
          </p>
        )}
      </div>
      <figcaption className="sr-only">
        {t("Mchoro wa mfumo")}: {t(project.title)}
      </figcaption>
    </figure>
  );
}
