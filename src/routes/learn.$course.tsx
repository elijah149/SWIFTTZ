import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  BookOpenText,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  FlaskConical,
  GraduationCap,
  ListChecks,
  RotateCcw,
} from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { FinalExam } from "@/components/learn/FinalExam";
import { LabView, Notes, QuickQuiz } from "@/components/learn/LessonView";
import { Button } from "@/components/ui/button";
import { tStatic, useI18n } from "@/lib/i18n";
import { allLessons, loadLearnCourse } from "@/lib/learn";
import { useLearnProgress } from "@/lib/learn/progress";
import { LEVEL_META, pick } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

type Search = { lesson?: string | undefined; view?: "exam" | undefined };

export const Route = createFileRoute("/learn/$course")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    ...(typeof search["lesson"] === "string" && search["lesson"]
      ? { lesson: search["lesson"] }
      : {}),
    ...(search["view"] === "exam" ? { view: "exam" as const } : {}),
  }),
  loader: async ({ params }) => ({ course: await loadLearnCourse(params.course) }),
  head: ({ loaderData }) => {
    const c = loaderData?.course;
    return {
      meta: [
        {
          title: c
            ? `${c.title[0]} — ${tStatic("Notes na mazoezi")} | SwiftTech Tz`
            : "SwiftTech Tz",
        },
        { name: "description", content: c ? c.tagline[0] : "" },
      ],
    };
  },
  component: LearnPage,
});

function LearnPage() {
  const { course: slug } = Route.useParams();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { t, language } = useI18n();
  const { course } = Route.useLoaderData();
  const progress = useLearnProgress(slug);
  const lessons = useMemo(() => (course ? allLessons(course) : []), [course]);
  const topRef = useRef<HTMLDivElement>(null);

  const idx = Math.max(
    0,
    lessons.findIndex((x) => x.id === (search.lesson ?? progress.last ?? lessons[0]?.id)),
  );
  const lesson = lessons[idx];
  const chapter = course?.chapters.find((c) => c.lessons.some((x) => x.id === lesson?.id));

  useEffect(() => {
    if (lesson) progress.setLast(lesson.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id]);

  if (!course || !lesson) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <BookOpenText className="mx-auto size-10 text-muted-foreground" />
        <h1 className="mt-4 font-display text-2xl font-semibold">
          {t("Notes za kozi hii bado hazijawekwa")}
        </h1>
        <Button asChild className="mt-6">
          <Link to="/academy">{t("Rudi Academy")}</Link>
        </Button>
      </div>
    );
  }

  const go = (i: number) => {
    const target = lessons[i];
    if (!target) return;
    void navigate({ search: { lesson: target.id }, resetScroll: false });
    requestAnimationFrame(() =>
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];
  const doneCount = lessons.filter((x) => progress.done.includes(x.id)).length;
  const pct = Math.round((doneCount / lessons.length) * 100);
  const isDone = progress.done.includes(lesson.id);
  const labDone = progress.labs.includes(lesson.id);

  const NavButtons = ({ bottom }: { bottom?: boolean }) => (
    <div className={cn("flex items-center justify-between gap-3", bottom && "border-t pt-6")}>
      <Button variant="secondary" disabled={!prev} onClick={() => go(idx - 1)} className="min-w-0">
        <ChevronLeft />{" "}
        <span className="truncate">
          {bottom && prev ? pick(prev.title, language) : t("Iliyotangulia")}
        </span>
      </Button>
      <Button disabled={!next} onClick={() => go(idx + 1)} className="min-w-0">
        <span className="truncate">
          {bottom && next ? pick(next.title, language) : t("Inayofuata")}
        </span>{" "}
        <ChevronRight />
      </Button>
    </div>
  );

  const exam = search.view === "exam";
  const openExam = (on: boolean) => {
    void navigate({ search: on ? { view: "exam" } : { lesson: lesson.id }, resetScroll: false });
    requestAnimationFrame(() =>
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };
  const ExamButton = () => (
    <button
      type="button"
      onClick={() => openExam(true)}
      aria-current={exam ? "page" : undefined}
      className={cn(
        "mt-4 flex w-full items-start gap-2.5 rounded-xl border-2 px-3 py-2.5 text-left text-sm font-medium transition",
        exam
          ? "border-primary bg-primary text-primary-foreground"
          : "border-primary/40 hover:bg-primary/8",
      )}
    >
      <Award className="mt-0.5 size-4 shrink-0" />
      <span className="min-w-0 flex-1">
        {t("Mtihani wa mwisho (Professional)")}
        <span
          className={cn("block text-xs font-normal", exam ? "opacity-80" : "text-muted-foreground")}
        >
          {progress.exam?.passedAt
            ? `${t("Umefaulu")} · ${progress.exam.best}%`
            : progress.exam
              ? `${t("Alama bora")}: ${progress.exam.best}%`
              : t("Maswali 40 · cheti ukifaulu")}
        </span>
      </span>
    </button>
  );

  const Toc = () => (
    <nav aria-label={t("Yaliyomo")} className="space-y-5">
      {course.chapters.map((ch, ci) => (
        <div key={ci}>
          <p className="mb-1.5 flex flex-wrap items-center gap-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <span>
              {ci + 1}. {pick(ch.title, language)}
            </span>
            {ch.level && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-px text-[9px] normal-case tracking-normal",
                  LEVEL_META[ch.level].cls,
                )}
              >
                {t(LEVEL_META[ch.level].label)}
              </span>
            )}
          </p>
          <ul className="space-y-0.5">
            {ch.lessons.map((x) => {
              const i = lessons.findIndex((y) => y.id === x.id);
              const on = !exam && x.id === lesson.id;
              const done = progress.done.includes(x.id);
              return (
                <li key={x.id}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "flex w-full items-start gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition",
                      on ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                    )}
                  >
                    {done ? (
                      <CheckCircle2
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          on ? "text-primary-foreground" : "text-emerald-600",
                        )}
                      />
                    ) : (
                      <Circle
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          on ? "text-primary-foreground/70" : "text-muted-foreground/60",
                        )}
                      />
                    )}
                    <span className="min-w-0 flex-1">{pick(x.title, language)}</span>
                    {x.lab && (
                      <FlaskConical
                        className={cn(
                          "mt-0.5 size-3.5 shrink-0",
                          on ? "opacity-80" : "text-primary/70",
                        )}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Course band */}
      <section className="bg-hero relative overflow-hidden text-ink-foreground">
        <div className="circuit-grid absolute inset-0 opacity-[0.1]" aria-hidden />
        <div className="relative mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 py-8">
          <div className="min-w-0">
            <nav className="flex flex-wrap items-center gap-1 text-sm opacity-75">
              <Link to="/academy" className="hover:underline">
                Academy
              </Link>
              <ChevronRight className="size-3.5" />
              <Link to="/academy/$slug" params={{ slug: course.slug }} className="hover:underline">
                {pick(course.title, language)}
              </Link>
            </nav>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-balance md:text-3xl">
              {pick(course.title, language)}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm opacity-80">{pick(course.tagline, language)}</p>
          </div>
          <div className="w-full max-w-xs">
            <div className="flex justify-between text-xs opacity-80">
              <span>
                {doneCount}/{lessons.length} {t("masomo yamekamilika")}
              </span>
              <span>{pct}%</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <div
        ref={topRef}
        className="mx-auto grid max-w-7xl scroll-mt-20 gap-8 px-4 py-8 lg:grid-cols-[280px_minmax(0,1fr)]"
      >
        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border bg-card p-3">
            <Toc />
            <ExamButton />
            <button
              type="button"
              onClick={progress.reset}
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs text-muted-foreground hover:bg-muted"
            >
              <RotateCcw className="size-3.5" /> {t("Anza kozi upya")}
            </button>
          </div>
        </aside>

        <main className="min-w-0 space-y-8">
          {/* Mobile lesson picker */}
          <label className="block lg:hidden">
            <span className="sr-only">{t("Chagua somo")}</span>
            <NiceSelect
              value={lesson.id}
              onChange={(e) => go(lessons.findIndex((x) => x.id === e.target.value))}
              className="h-11 w-full rounded-xl border bg-card px-3 text-sm"
            >
              {course.chapters.map((ch, ci) => (
                <optgroup key={ci} label={`${ci + 1}. ${pick(ch.title, language)}`}>
                  {ch.lessons.map((x) => (
                    <option key={x.id} value={x.id}>
                      {progress.done.includes(x.id) ? "✓ " : ""}
                      {pick(x.title, language)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </NiceSelect>
          </label>
          <div className="lg:hidden">
            <ExamButton />
          </div>

          {exam ? (
            <FinalExam
              course={course}
              lessonsDone={doneCount}
              lessonsTotal={lessons.length}
              record={progress.exam}
              onFinish={progress.recordExam}
              onBack={() => openExam(false)}
            />
          ) : (
            <>
              <NavButtons />

              <header>
                <p className="text-sm font-medium text-primary">
                  {t("Somo")} {idx + 1} {t("kati ya")} {lessons.length}
                  {chapter ? ` · ${pick(chapter.title, language)}` : ""}
                  {chapter?.level && (
                    <span
                      className={cn(
                        "ml-2 rounded-full px-2 py-0.5 text-[11px]",
                        LEVEL_META[chapter.level].cls,
                      )}
                    >
                      {t(LEVEL_META[chapter.level].label)}
                    </span>
                  )}
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
                  {pick(lesson.title, language)}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
                    <Clock className="size-3.5" /> {lesson.minutes} {t("dakika")}
                  </span>
                  {lesson.lab && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-primary">
                      <FlaskConical className="size-3.5" /> {t("Ina zoezi la kujaribu")}
                      {labDone && " ✓"}
                    </span>
                  )}
                  {isDone && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                      <CheckCircle2 className="size-3.5" /> {t("Umekamilisha")}
                    </span>
                  )}
                </div>
                <p className="mt-5 text-lg leading-relaxed text-foreground/85">
                  {pick(lesson.intro, language)}
                </p>
              </header>

              <Notes blocks={lesson.blocks} />

              {lesson.lab && (
                <section>
                  <h3 className="mb-3 flex items-center gap-2 font-display text-xl font-semibold">
                    <FlaskConical className="size-5 text-primary" /> {t("Jaribu mwenyewe")}
                  </h3>
                  <LabView
                    key={lesson.id}
                    lab={lesson.lab}
                    onPass={() => progress.markLab(lesson.id)}
                  />
                </section>
              )}

              <section>
                <h3 className="mb-1 flex items-center gap-2 font-display text-xl font-semibold">
                  <ListChecks className="size-5 text-primary" /> {t("Jipime: umeelewa?")}
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {t("Jibu maswali yote kwa usahihi ili somo lihesabiwe kuwa limekamilika.")}
                </p>
                <QuickQuiz
                  id={lesson.id}
                  quiz={lesson.quiz}
                  onPass={() => progress.markLesson(lesson.id)}
                />
              </section>

              {!next && isDone && doneCount === lessons.length && (
                <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 text-center dark:border-emerald-500/30 dark:bg-emerald-500/10">
                  <GraduationCap className="mx-auto size-8 text-emerald-600" />
                  <p className="mt-2 font-display text-xl font-semibold">
                    {t("Hongera! Umemaliza notes zote za kozi hii.")}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <Button onClick={() => openExam(true)}>
                      <Award /> {t("Fanya mtihani wa mwisho")}
                    </Button>
                    <Button asChild variant="secondary">
                      <Link to="/library" search={{ tab: "practice", course: course.slug }}>
                        {t("Fanya maswali zaidi ya mazoezi")}
                      </Link>
                    </Button>
                  </div>
                </div>
              )}

              <NavButtons bottom />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
