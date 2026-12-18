import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BookOpen, GraduationCap, Layers, Search, Sparkles, X } from "lucide-react";
import { StatusPill } from "@/components/academy/Cover";
import { Reveal, delayStyle } from "@/components/site/Reveal";
import { OrbitCenter, OrbitShowcase } from "@/components/site/OrbitShowcase";
import { CourseCard } from "@/components/academy/CourseCard";
import { Button } from "@/components/ui/button";
import {
  COURSE_AVAILABILITY,
  TRACKS,
  courseText,
  iconFor,
  levelLabel,
  themeFor,
  useCourseCategories,
  usePublishedCourses,
} from "@/lib/academy";
import type { CourseAvailability, CourseCategoryRow, CourseTrack } from "@/lib/db";
import { tStatic, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

export const Route = createFileRoute("/academy/")({
  head: () => ({
    meta: [
      { title: tStatic("SwiftTech Tz Academy — Kozi Fupi za Vitendo") },
      {
        name: "description",
        content: tStatic(
          "Kozi fupi za vitendo kwa wanaoanza: ofisi, ubunifu, biashara, kompyuta, elektroniki, Arduino, IoT, nishati na networking.",
        ),
      },
      { property: "og:title", content: tStatic("SwiftTech Tz Academy — Kozi Fupi za Vitendo") },
      { property: "og:type", content: "website" },
    ],
  }),
  component: AcademyPage,
});

type TrackFilter = "all" | CourseTrack;

function AcademyPage() {
  const { t } = useI18n();
  const courses = usePublishedCourses();
  const categories = useCourseCategories();
  const [query, setQuery] = useState("");
  const [track, setTrack] = useState<TrackFilter>("all");
  const [category, setCategory] = useState<string>("all");
  const [availability, setAvailability] = useState<"all" | CourseAvailability>("all");
  const [level, setLevel] = useState<"all" | "Beginner" | "Intermediate">("all");

  const categoryBySlug = useMemo(
    () => new Map(categories.data.map((c) => [c.slug, c])),
    [categories.data],
  );
  const visibleCategories = categories.data.filter((c) => track === "all" || c.track === track);

  const needle = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      courses.data.filter((course) => {
        if (track !== "all" && course.track !== track) return false;
        if (category !== "all" && course.category !== category) return false;
        if (availability !== "all" && course.availability !== availability) return false;
        if (level !== "all" && levelLabel(course.level) !== levelLabel(level)) return false;
        if (!needle) return true;
        const cat = course.category ? (categoryBySlug.get(course.category)?.name ?? "") : "";
        const sw = courseText(course, "sw");
        const en = courseText(course, "en");
        return `${sw.title} ${en.title} ${sw.summary ?? ""} ${en.summary ?? ""} ${cat} ${t(cat)} ${sw.topics.join(" ")} ${en.topics.join(" ")}`
          .toLowerCase()
          .includes(needle);
      }),
    [courses.data, track, category, availability, level, needle, categoryBySlug, t],
  );

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of courses.data)
      if (c.category) map.set(c.category, (map.get(c.category) ?? 0) + 1);
    return map;
  }, [courses.data]);

  const availableNow = courses.data.filter((c) => c.availability === "available").length;
  const grouped = category === "all" && !needle && availability === "all" && level === "all";
  const anyFilter =
    track !== "all" || category !== "all" || availability !== "all" || level !== "all" || needle;

  const resetFilters = () => {
    setQuery("");
    setTrack("all");
    setCategory("all");
    setAvailability("all");
    setLevel("all");
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-hero relative overflow-hidden text-ink-foreground">
        <div className="circuit-grid absolute inset-0 opacity-[0.12]" aria-hidden />
        <div
          className="animate-glow absolute -right-24 top-10 h-96 w-96 rounded-full bg-primary/25 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_460px]">
          <div className="min-w-0">
            <p
              className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
              style={delayStyle(0)}
            >
              <Sparkles className="h-4 w-4" aria-hidden /> SwiftTech Tz Academy
            </p>
            <h1
              className="animate-fade-up mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.08] md:text-5xl"
              style={delayStyle(80)}
            >
              {t("Kozi fupi za vitendo.")}{" "}
              <span className="text-primary">{t("Ujuzi unaoutumia kesho.")}</span>
            </h1>
            <p
              className="animate-fade-up mt-5 max-w-2xl text-lg opacity-85"
              style={delayStyle(160)}
            >
              {t(
                "Kozi rahisi kwa wanaoanza — kwa masomo, kazi, biashara na maisha ya kila siku. Kuanzia Excel na Canva hadi Arduino, IoT na networking.",
              )}
            </p>

            <label
              className="animate-fade-up relative mt-8 block max-w-2xl"
              style={delayStyle(240)}
            >
              <span className="sr-only">{t("Tafuta kozi")}</span>
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Tafuta kozi, mfano Excel, Arduino, Canva...")}
                className="h-14 w-full rounded-2xl border border-white/10 bg-card pl-12 pr-4 text-base text-foreground shadow-xl outline-hidden focus:ring-2 focus:ring-primary"
              />
            </label>

            <dl
              className="animate-fade-up mt-10 grid max-w-2xl grid-cols-3 gap-6 border-t border-ink-foreground/15 pt-6"
              style={delayStyle(320)}
            >
              {[
                [String(courses.data.length || "—"), "Kozi"],
                [String(categories.data.length || "—"), "Makundi"],
                [String(availableNow || "—"), "Zinapatikana sasa"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-3xl font-bold">{value}</dt>
                  <dd className="text-sm opacity-70">{t(label ?? "")}</dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroTiles categories={categories.data} total={courses.data.length} />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* Track switch */}
        <div className="grid gap-4 md:grid-cols-3">
          {(["all", "everyday", "technical"] as const).map((key) => {
            const active = track === key;
            const info =
              key === "all"
                ? {
                    label: "Kozi zote",
                    short: "Academy nzima",
                    text: "Makundi yote kumi ya Academy.",
                  }
                : TRACKS[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setTrack(key);
                  setCategory("all");
                }}
                aria-pressed={active}
                className={cn(
                  "card-lift rounded-2xl border p-5 text-left",
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "border-border bg-card hover:border-primary/50",
                )}
              >
                <p
                  className={cn(
                    "text-xs font-semibold uppercase tracking-widest",
                    active ? "opacity-85" : "text-primary",
                  )}
                >
                  {t(info.short)}
                </p>
                <p className="mt-1 font-display text-xl font-bold">{t(info.label)}</p>
                <p className={cn("mt-1 text-sm", active ? "opacity-85" : "text-muted-foreground")}>
                  {t(info.text)}
                </p>
              </button>
            );
          })}
        </div>

        {/* Category chips + filters */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div
            className="no-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            role="tablist"
            aria-label={t("Makundi")}
          >
            <Chip active={category === "all"} onClick={() => setCategory("all")}>
              {t("Yote")}
            </Chip>
            {visibleCategories.map((c) => {
              const Icon = iconFor(c.icon);
              return (
                <Chip key={c.id} active={category === c.slug} onClick={() => setCategory(c.slug)}>
                  <Icon className="h-4 w-4" aria-hidden />
                  {t(c.name)}
                  <span className="opacity-60">{counts.get(c.slug) ?? 0}</span>
                </Chip>
              );
            })}
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            <NiceSelect
              value={availability}
              onChange={(e) => setAvailability(e.target.value as typeof availability)}
              className="h-10 rounded-lg border border-input bg-card px-3 text-sm"
              aria-label={t("Hali ya kozi")}
            >
              <option value="all">{t("Hali zote")}</option>
              {(Object.keys(COURSE_AVAILABILITY) as CourseAvailability[]).map((key) => (
                <option key={key} value={key}>
                  {t(COURSE_AVAILABILITY[key].label)}
                </option>
              ))}
            </NiceSelect>
            <NiceSelect
              value={level}
              onChange={(e) => setLevel(e.target.value as typeof level)}
              className="h-10 rounded-lg border border-input bg-card px-3 text-sm"
              aria-label={t("Ngazi")}
            >
              <option value="all">{t("Ngazi zote")}</option>
              <option value="Beginner">{t("Anayeanza")}</option>
              <option value="Intermediate">{t("Kati")}</option>
            </NiceSelect>
            {anyFilter && (
              <Button variant="ghost" size="sm" className="h-10" onClick={resetFilters}>
                <X /> {t("Futa vichujio")}
              </Button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="mt-10">
          {courses.loading ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <li
                  key={i}
                  className="h-96 animate-pulse rounded-2xl border border-border bg-secondary/60"
                />
              ))}
            </ul>
          ) : courses.error ? (
            <EmptyBox
              title={t("Kozi hazikupakia")}
              text={t(
                "Hakikisha database imesasishwa (npx supabase migration up), kisha jaribu tena.",
              )}
            />
          ) : filtered.length === 0 ? (
            <EmptyBox
              title={t("Hakuna kozi inayolingana")}
              text={t("Jaribu neno lingine au futa vichujio.")}
              action={
                <Button variant="outline" onClick={resetFilters}>
                  {t("Futa vichujio")}
                </Button>
              }
            />
          ) : grouped ? (
            <div className="space-y-16">
              {visibleCategories.map((c) => {
                const items = filtered.filter((course) => course.category === c.slug);
                if (items.length === 0) return null;
                const Icon = iconFor(c.icon);
                return (
                  <section key={c.id} aria-labelledby={`cat-${c.slug}`}>
                    <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
                      <div className="flex items-start gap-4">
                        <span
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md"
                          style={{
                            background: `linear-gradient(135deg, ${themeFor(c.slug)[0]}, ${themeFor(c.slug)[1]})`,
                          }}
                        >
                          <Icon className="h-6 w-6" aria-hidden />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                            {c.code ? `${c.code} · ` : ""}
                            {t(TRACKS[c.track].short)}
                          </p>
                          <h2 id={`cat-${c.slug}`} className="font-display text-2xl font-bold">
                            {t(c.name)}
                          </h2>
                          {c.description && (
                            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                              {t(c.description)}
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCategory(c.slug)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        <Layers className="h-4 w-4" aria-hidden /> {items.length} {t("Kozi")}
                      </button>
                    </Reveal>
                    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((course, i) => (
                        <CourseCard
                          key={course.id}
                          course={course}
                          category={categoryBySlug.get(course.category ?? "")}
                          delay={(i % 3) * 80}
                        />
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          ) : (
            <>
              <p className="mb-5 text-sm text-muted-foreground">
                {filtered.length} {t("kozi zimepatikana")}
              </p>
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((course, i) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    category={categoryBySlug.get(course.category ?? "")}
                    delay={(i % 3) * 80}
                  />
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Note on statuses */}
        <Reveal className="mt-16 grid gap-4 rounded-3xl border border-border bg-secondary/40 p-6 md:grid-cols-3">
          {(Object.keys(COURSE_AVAILABILITY) as CourseAvailability[]).map((key) => {
            const s = COURSE_AVAILABILITY[key];
            const text = {
              available: "Kozi iko tayari — jiandikishe na uanze kujifunza sasa.",
              coming_soon: "Kozi imepangwa. Bonyeza “Nijulishe” tukujulishe ikifunguliwa.",
              under_development: "Maudhui ya kozi yanaandaliwa na wakufunzi wetu sasa hivi.",
            }[key];
            return (
              <div key={key} className="flex gap-3">
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <StatusPill label={t(s.label)} className={s.className} dot={s.dot} />
                  <p className="mt-2 text-sm text-muted-foreground">{t(text)}</p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </>
  );
}

function HeroTiles({ categories, total }: { categories: CourseCategoryRow[]; total: number }) {
  const { t } = useI18n();
  const items = [
    "digital-office",
    "creative-design",
    "electronics-practical",
    "arduino-iot",
    "networking-telecom",
    "power-energy",
  ]
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter((c): c is CourseCategoryRow => Boolean(c))
    .map((c) => ({ id: c.id, label: t(c.name), icon: iconFor(c.icon), colors: themeFor(c.slug) }));
  return (
    <OrbitShowcase
      items={items}
      label={t("Makundi")}
      center={<OrbitCenter icon={GraduationCap} value={total || "—"} caption={t("Kozi")} />}
    />
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 snap-start items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20"
          : "border-border bg-card hover:-translate-y-0.5 hover:border-primary/50",
      )}
    >
      {children}
    </button>
  );
}

function EmptyBox({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-border p-12 text-center">
      <Search className="mx-auto h-10 w-10 text-muted-foreground" aria-hidden />
      <h2 className="mt-4 font-display text-xl font-semibold">{title}</h2>
      <p className="mt-2 text-muted-foreground">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
