import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  FileText,
  FlaskConical,
  GraduationCap,
  Library,
  NotebookPen,
  Users,
} from "lucide-react";
import {
  MaterialsSection,
  NotesSection,
  PracticeSection,
} from "@/components/library/LibrarySections";
import { TOOL_META, ToolGrid } from "@/components/library/LibraryTools";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import { courseText, usePublishedCourses, useCourseCategories } from "@/lib/academy";
import { useAuth } from "@/lib/auth";
import { tStatic, useI18n } from "@/lib/i18n";
import { ALL_TOOLS, TOOLS_FOR_CATEGORY, type ToolId } from "@/lib/library-tools";
import { photos } from "@/lib/photography";
import { BANK_TARGET, hasBank } from "@/lib/question-bank";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

type Tab = "tools" | "practice" | "materials" | "notes";
const TABS: Tab[] = ["tools", "practice", "materials", "notes"];

type Search = { tab?: Tab | undefined; course?: string | undefined };

export const Route = createFileRoute("/library")({
  validateSearch: (search: Record<string, unknown>): Search => {
    const out: Search = {};
    if (typeof search["tab"] === "string" && TABS.includes(search["tab"] as Tab))
      out.tab = search["tab"] as Tab;
    if (typeof search["course"] === "string" && search["course"]) out.course = search["course"];
    return out;
  },
  head: () => ({
    meta: [
      { title: tStatic("Maktaba — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "Zana za kuhesabu, maswali ya mazoezi, nyaraka za kozi na daftari lako la notes, sehemu moja.",
        ),
      },
    ],
  }),
  component: LibraryPage,
});

const TAB_META: Record<Tab, { label: string; icon: typeof Calculator }> = {
  tools: { label: "Zana na vikokotoo", icon: Calculator },
  practice: { label: "Mazoezi", icon: BookOpenCheck },
  materials: { label: "Nyaraka za kozi", icon: FileText },
  notes: { label: "Daftari langu", icon: NotebookPen },
};

function LibraryPage() {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const tab: Tab = search.tab ?? "tools";
  const { data: courses } = usePublishedCourses();
  const { data: categories } = useCourseCategories();
  const course = (courses ?? []).find((c) => c.slug === search.course) ?? null;

  const setSearch = (next: Search) =>
    void navigate({
      search: (prev: Search) => ({ ...prev, ...next }),
      replace: true,
      resetScroll: false,
    });

  const [questionCount, setQuestionCount] = useState<number | null>(null);
  const [simCount, setSimCount] = useState<number | null>(null);
  useEffect(() => {
    void db
      .from("library_questions")
      .select("id", { count: "exact", head: true })
      .eq("status", "published")
      .then((r) => setQuestionCount(r.error ? null : (r.count ?? 0)));
    void db
      .from("simulation_feed")
      .select("id", { count: "exact", head: true })
      .eq("status", "approved")
      .then((r) => setSimCount(r.error ? null : (r.count ?? 0)));
  }, []);

  const tools = useMemo<ToolId[]>(
    () => (course?.category ? (TOOLS_FOR_CATEGORY[course.category] ?? ["calculator"]) : ALL_TOOLS),
    [course],
  );

  const grouped = useMemo(() => {
    const list = courses ?? [];
    return (categories ?? [])
      .map((cat) => ({ cat, items: list.filter((c) => c.category === cat.slug) }))
      .filter((g) => g.items.length > 0);
  }, [courses, categories]);

  const stats = [
    { label: "Zana za kuhesabu", value: ALL_TOOLS.length, icon: Calculator },
    { label: "Kozi", value: (courses ?? []).length, icon: GraduationCap },
    {
      label: "Maswali ya mazoezi",
      value:
        questionCount === null
          ? null
          : questionCount +
            (courses ?? []).filter((c) => hasBank(c.slug, c.category)).length * BANK_TARGET,
      icon: BookOpenCheck,
    },
    { label: "Simulations", value: simCount, icon: FlaskConical },
  ];

  return (
    <>
      <section className="bg-hero relative isolate overflow-hidden text-ink-foreground">
        <img
          src={photos.pcbLayout.src}
          alt=""
          aria-hidden
          className="animate-kenburns absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/92 to-ink/70"
          aria-hidden
        />
        <div className="circuit-grid absolute inset-0 opacity-20" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div>
            <Link
              to="/simulations"
              className="animate-fade-up group inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3 text-xs font-medium ring-1 ring-white/15 hover:ring-primary"
            >
              <span className="rounded-full bg-primary px-2 py-0.5 font-semibold text-primary-foreground">
                {t("Mpya")}
              </span>
              {t("Maabara ya Simulation — jaribu saketi na roboti mtandaoni")}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
            <h1
              className="animate-fade-up mt-5 max-w-2xl font-display text-4xl font-bold leading-[1.1] md:text-5xl"
              style={{ animationDelay: "80ms" }}
            >
              {t("Jifunze kwa vitendo, kila siku.")}
            </h1>
            <p
              className="animate-fade-up mt-4 max-w-xl text-lg opacity-85"
              style={{ animationDelay: "160ms" }}
            >
              {t(
                "Vikokotoo vya uhandisi, maswali ya mazoezi kwa kila kozi, nyaraka na daftari lako la notes — vyote sehemu moja.",
              )}
            </p>
            <div
              className="animate-fade-up mt-7 flex flex-wrap gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <Button size="lg" onClick={() => setSearch({ tab: "practice" })}>
                <BookOpenCheck /> {t("Anza mazoezi")}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/5 text-ink-foreground hover:bg-white/10"
                onClick={() => setSearch({ tab: "tools" })}
              >
                <Calculator /> {t("Fungua vikokotoo")}
              </Button>
            </div>
          </div>
          <div
            className="animate-fade-up rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur md:p-6"
            style={{ animationDelay: "300ms" }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {t("Maktaba kwa ufupi")}
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-3">
              {stats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10"
                >
                  <st.icon className="h-5 w-5 text-primary" aria-hidden />
                  <dd className="mt-3 font-display text-3xl font-bold tabular-nums">
                    {st.value ?? "–"}
                  </dd>
                  <dt className="mt-0.5 text-sm opacity-75">{t(st.label)}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur lg:top-[106px]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
          <nav
            aria-label={t("Sehemu za maktaba")}
            className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 md:mx-0 md:rounded-2xl md:bg-secondary md:p-1"
          >
            {TABS.map((id) => {
              const meta = TAB_META[id];
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSearch({ tab: id })}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors",
                    active
                      ? "bg-card text-foreground shadow-sm ring-1 ring-border"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <meta.icon className={cn("h-4 w-4", active ? "text-primary" : "")} aria-hidden />
                  {t(meta.label)}
                </button>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <label htmlFor="library-course" className="sr-only">
              {t("Kozi")}
            </label>
            <GraduationCap className="h-4 w-4 shrink-0 text-primary" aria-hidden />
            <NiceSelect
              id="library-course"
              className="h-10 min-w-0 flex-1 rounded-xl border border-input bg-background px-3 text-sm md:w-72 md:flex-none"
              value={course?.slug ?? ""}
              onChange={(e) => setSearch({ course: e.target.value || undefined })}
            >
              <option value="">{t("Kozi zote")}</option>
              {grouped.map((g) => (
                <optgroup key={g.cat.slug} label={t(g.cat.name)}>
                  {g.items.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {courseText(c, language).title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </NiceSelect>
          </div>
        </div>
      </div>

      <div key={tab} className="animate-fade-up mx-auto max-w-7xl px-4 py-10 md:py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              {(() => {
                const Icon = TAB_META[tab].icon;
                return <Icon className="h-4 w-4" aria-hidden />;
              })()}
              {t("Maktaba")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold">{t(TAB_META[tab].label)}</h2>
            <p className="mt-2 text-muted-foreground">
              {tab === "tools"
                ? course
                  ? `${t("Zana zinazofaa kozi ya")} ${courseText(course, language).title}`
                  : t("Zana zote za maktaba. Chagua kozi kuona zinazoifaa zaidi.")
                : tab === "practice"
                  ? t("Jipime kwa maswali ya chaguo, upate maelezo ya kila jibu.")
                  : tab === "materials"
                    ? t("PDF, slaidi na viungo vilivyowekwa na walimu kwa kila kozi.")
                    : t("Notes zako binafsi, zimepangwa kwa kozi na zinajihifadhi zenyewe.")}
            </p>
          </div>
          {course && (
            <Link
              to="/academy/$slug"
              params={{ slug: course.slug }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold hover:border-primary hover:text-primary"
            >
              <GraduationCap className="h-4 w-4 text-primary" aria-hidden />
              {courseText(course, language).title}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          )}
        </div>
        {tab === "tools" && (
          <nav
            aria-label={t("Ruka hadi zana")}
            className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {tools.map((id) => {
              const meta = TOOL_META[id];
              return (
                <a
                  key={id}
                  href={`#tool-${id}`}
                  className="flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium hover:border-primary hover:text-primary"
                >
                  <meta.icon className="h-3.5 w-3.5 text-primary" aria-hidden />
                  {t(meta.title)}
                </a>
              );
            })}
          </nav>
        )}

        {tab === "tools" && <ToolGrid tools={tools} />}
        {tab === "practice" && (
          <PracticeSection
            courses={courses ?? []}
            courseId={course?.id ?? null}
            onPickCourse={(id) =>
              setSearch({ course: (courses ?? []).find((c) => c.id === id)?.slug })
            }
            userId={user?.id ?? null}
          />
        )}
        {tab === "materials" && (
          <MaterialsSection courses={courses ?? []} courseId={course?.id ?? null} />
        )}
        {tab === "notes" && (
          <NotesSection
            courses={courses ?? []}
            courseId={course?.id ?? null}
            userId={user?.id ?? null}
          />
        )}
      </div>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                {t("Endelea kujifunza")}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                {t("Kutoka kwenye hesabu hadi kifaa halisi")}
              </h2>
            </div>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                to: "/simulations" as const,
                icon: FlaskConical,
                title: "Maabara ya Simulation",
                text: "Endesha gari la roboti la 3D na ujaribu saketi kabla ya kununua vifaa.",
              },
              {
                to: "/academy" as const,
                icon: GraduationCap,
                title: "Academy",
                text: "Kozi kamili za elektroniki, Arduino, IoT na mitandao zenye masomo kwa hatua.",
              },
              {
                to: "/student-hub" as const,
                icon: Users,
                title: "Kituo cha Mwanafunzi",
                text: "Uliza maswali, shiriki miradi na ungana na timu za wanafunzi wenzako.",
              },
            ].map((c) => (
              <li key={c.to}>
                <Link
                  to={c.to}
                  className="card-lift group flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-card"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <c.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{t(c.title)}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{t(c.text)}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {t("Fungua sasa")}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
