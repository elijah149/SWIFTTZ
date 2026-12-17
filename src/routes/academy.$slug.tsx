import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  BookOpenText,
  ArrowLeft,
  BellRing,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  Download,
  FileText,
  FlaskConical,
  GraduationCap,
  Lock,
  PlayCircle,
  Signal,
  Target,
  Wrench,
  Library,
} from "lucide-react";
import { Cover, StatusPill } from "@/components/academy/Cover";
import { CourseCard } from "@/components/academy/CourseCard";
import { LearnPromo } from "@/components/learn/LearnPromo";
import { Reveal, delayStyle } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import {
  COURSE_AVAILABILITY,
  TRACKS,
  courseCover,
  courseText,
  embedUrl,
  iconFor,
  isDirectVideo,
  levelLabel,
  themeFor,
} from "@/lib/academy";
import {
  db,
  dbErrorMessage,
  type CourseCategoryRow,
  type CourseEnrollmentRow,
  type CourseLessonOutlineRow,
  type CourseLessonRow,
  type CourseMaterialRow,
  type CourseRow,
} from "@/lib/db";
import { withMaterialHrefs, type MaterialWithHref } from "@/lib/course-materials";
import { tStatic, useI18n } from "@/lib/i18n";
import { hasLearn, useLearnCourse } from "@/lib/learn";
import { cn } from "@/lib/utils";
import { CourseClassroom, CourseTeachersCard } from "@/components/classroom/CourseClassroom";
import { useCourseTeachers, useIsCourseTeacher } from "@/lib/classroom";

export const Route = createFileRoute("/academy/$slug")({
  head: () => ({
    meta: [{ title: tStatic("Kozi — SwiftTech Tz Academy") }],
  }),
  component: CoursePage,
});

type CourseData = {
  course: CourseRow;
  category: CourseCategoryRow | null;
  outline: CourseLessonOutlineRow[];
  lessons: CourseLessonRow[];
  materials: MaterialWithHref[];
  enrollment: CourseEnrollmentRow | null;
  done: string[];
  related: CourseRow[];
};

function useCourse(slug: string, userId: string | undefined) {
  const [data, setData] = useState<CourseData | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing" | "error">("loading");

  const load = useCallback(async () => {
    const { data: course, error } = await db
      .from("courses")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error) {
      setState("error");
      return;
    }
    if (!course) {
      setState("missing");
      return;
    }
    const row = course as CourseRow;
    const [category, outline, lessons, materials, enrollment, progress, related] =
      await Promise.all([
        row.category
          ? db.from("course_categories").select("*").eq("slug", row.category).maybeSingle()
          : Promise.resolve({ data: null }),
        db.from("course_lesson_outline").select("*").eq("course_id", row.id).order("sort_order"),
        db.from("course_lessons").select("*").eq("course_id", row.id).order("sort_order"),
        db.from("course_materials").select("*").eq("course_id", row.id).order("sort_order"),
        userId
          ? db
              .from("course_enrollments")
              .select("*")
              .eq("course_id", row.id)
              .eq("user_id", userId)
              .maybeSingle()
          : Promise.resolve({ data: null }),
        userId
          ? db
              .from("lesson_progress")
              .select("lesson_id")
              .eq("course_id", row.id)
              .eq("user_id", userId)
          : Promise.resolve({ data: [] }),
        row.category
          ? db
              .from("courses")
              .select("*")
              .eq("status", "published")
              .eq("category", row.category)
              .neq("id", row.id)
              .order("sort_order")
              .limit(3)
          : Promise.resolve({ data: [] }),
      ]);
    setData({
      course: row,
      category: (category.data as CourseCategoryRow | null) ?? null,
      outline: (outline.data ?? []) as CourseLessonOutlineRow[],
      lessons: (lessons.data ?? []) as CourseLessonRow[],
      materials: await withMaterialHrefs((materials.data ?? []) as CourseMaterialRow[]),
      enrollment: (enrollment.data as CourseEnrollmentRow | null) ?? null,
      done: ((progress.data ?? []) as { lesson_id: string }[]).map((p) => p.lesson_id),
      related: (related.data ?? []) as CourseRow[],
    });
    setState("ready");
  }, [slug, userId]);

  useEffect(() => {
    setState("loading");
    void load();
  }, [load]);

  return { data, state, reload: load };
}

function CoursePage() {
  const { slug } = Route.useParams();
  const { t, language } = useI18n();
  const { user, loading: authLoading } = useAuth();
  const { data, state, reload } = useCourse(slug, authLoading ? undefined : user?.id);
  const [busy, setBusy] = useState(false);
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const learn = useLearnCourse(hasLearn(slug) ? slug : null);
  const courseId = data?.course.id;
  const { teachers } = useCourseTeachers(courseId);
  const isTeacher = useIsCourseTeacher(courseId, user?.id) === true;

  useEffect(() => {
    if (data?.course)
      document.title = `${courseText(data.course, language).title} — SwiftTech Tz Academy`;
  }, [data?.course, language]);

  const lessonById = useMemo(
    () => new Map((data?.lessons ?? []).map((l) => [l.id, l])),
    [data?.lessons],
  );

  if (state === "loading" || authLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="h-80 animate-pulse rounded-3xl bg-secondary/60" />
      </div>
    );
  }
  if (state !== "ready" || !data) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" aria-hidden />
        <h1 className="mt-4 font-display text-2xl font-bold">
          {state === "missing" ? t("Kozi haikupatikana") : t("Kozi haikupakia")}
        </h1>
        <Button asChild className="mt-6">
          <Link to="/academy">
            <ArrowLeft /> {t("Rudi Academy")}
          </Link>
        </Button>
      </div>
    );
  }

  const { course, category, outline, enrollment, done, materials, related } = data;
  const status = COURSE_AVAILABILITY[course.availability] ?? COURSE_AVAILABILITY.coming_soon;
  const Icon = iconFor(category?.icon ?? course.icon);
  const enrolled = enrollment?.status === "active" || enrollment?.status === "completed";
  const waitlisted = enrollment?.status === "waitlist";
  const text = courseText(course, language);
  const { skills, topics, exercises } = text;
  const categoryName = category ? t(category.name) : null;
  const totalMinutes = outline.reduce((sum, l) => sum + (l.duration_minutes ?? 0), 0);
  const progress = enrollment?.progress_percent ?? 0;
  const current = activeLesson ? lessonById.get(activeLesson) : undefined;

  async function enroll() {
    if (!user) {
      toast.info(t("Ingia au jisajili kwanza ili kujiandikisha kwenye kozi."));
      return;
    }
    setBusy(true);
    const { data: result, error } = await db.rpc("course_enroll", { p_course_id: course.id });
    setBusy(false);
    if (error) {
      toast.error(dbErrorMessage(error, "Imeshindikana kujiandikisha."));
      return;
    }
    toast.success(
      result === "waitlist"
        ? t("Tutakujulisha kozi hii ikifunguliwa.")
        : t("Umejiandikisha! Karibu kwenye kozi."),
    );
    await reload();
  }

  async function toggleDone(lessonId: string) {
    const isDone = done.includes(lessonId);
    const { error } = await db.rpc("course_set_lesson_done", {
      p_lesson_id: lessonId,
      p_done: !isDone,
    });
    if (error) {
      toast.error(dbErrorMessage(error, "Haikuhifadhiwa."));
      return;
    }
    await reload();
  }

  function startLearning() {
    const next =
      outline.find((l) => lessonById.has(l.id) && !done.includes(l.id)) ??
      outline.find((l) => lessonById.has(l.id));
    if (next) setActiveLesson(next.id);
    document.getElementById("lessons")?.scrollIntoView({ behavior: "smooth" });
  }

  // ---- Call to action -------------------------------------------------------
  let cta: React.ReactNode;
  if (enrolled) {
    cta = (
      <Button size="lg" className="w-full" onClick={startLearning}>
        <PlayCircle />
        {progress > 0 ? t("Endelea Kujifunza") : t("Anza Kujifunza")}
      </Button>
    );
  } else if (course.availability === "available") {
    cta = user ? (
      <Button
        size="lg"
        className="w-full shadow-lg shadow-primary/25"
        disabled={busy}
        onClick={() => void enroll()}
      >
        <GraduationCap /> {busy ? t("Inajiandikisha...") : t("Jiandikishe Sasa")}
      </Button>
    ) : (
      <Button asChild size="lg" className="w-full">
        <Link to="/signup">
          <GraduationCap /> {t("Jisajili ili Ujiandikishe")}
        </Link>
      </Button>
    );
  } else if (waitlisted) {
    cta = (
      <Button size="lg" variant="outline" className="w-full" disabled>
        <CheckCircle2 /> {t("Tutakujulisha ikifunguliwa")}
      </Button>
    );
  } else {
    cta = user ? (
      <Button
        size="lg"
        variant="outline"
        className="w-full"
        disabled={busy}
        onClick={() => void enroll()}
      >
        <BellRing /> {t("Nijulishe Ikifunguliwa")}
      </Button>
    ) : (
      <Button asChild size="lg" variant="outline" className="w-full">
        <Link to="/login">
          <BellRing /> {t("Ingia ili Ujulishwe")}
        </Link>
      </Button>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-hero relative overflow-hidden text-ink-foreground">
        <div className="circuit-grid absolute inset-0 opacity-[0.12]" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="min-w-0">
            <nav className="animate-fade-up flex flex-wrap items-center gap-1 text-sm opacity-75">
              <Link to="/academy" className="hover:underline">
                Academy
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden />
              <span>{categoryName ?? t("Kozi")}</span>
            </nav>
            <div
              className="animate-fade-up mt-5 flex flex-wrap items-center gap-2"
              style={delayStyle(60)}
            >
              <StatusPill
                label={t(status.label)}
                className={cn(status.className, "bg-white/90")}
                dot={status.dot}
              />
              {category && (
                <span className="rounded-full border border-ink-foreground/20 px-2.5 py-1 text-xs font-medium">
                  {t(TRACKS[category.track].short)}
                </span>
              )}
            </div>
            <h1
              className="animate-fade-up mt-4 font-display text-4xl font-bold leading-tight md:text-5xl"
              style={delayStyle(120)}
            >
              {text.title}
            </h1>
            {text.summary && (
              <p
                className="animate-fade-up mt-4 max-w-2xl text-lg opacity-85"
                style={delayStyle(180)}
              >
                {text.summary}
              </p>
            )}
            <dl
              className="animate-fade-up mt-8 flex flex-wrap gap-x-8 gap-y-4 text-sm"
              style={delayStyle(240)}
            >
              <Meta icon={Signal} label={t("Ngazi")} value={t(levelLabel(course.level))} />
              {text.duration && <Meta icon={Clock} label={t("Muda")} value={text.duration} />}
              <Meta
                icon={PlayCircle}
                label={t("Masomo")}
                value={
                  outline.length
                    ? `${outline.length}${totalMinutes ? ` · ${totalMinutes} ${t("dakika")}` : ""}`
                    : learn
                      ? `${learn.chapters.reduce((n, ch) => n + ch.lessons.length, 0)} · ${t("noti na majaribio")}`
                      : t("Yanaandaliwa")
                }
              />
              <Meta icon={Icon} label={t("Kundi")} value={categoryName ?? "—"} />
            </dl>
          </div>

          {/* Action card */}
          <div className="animate-fade-up lg:row-span-2" style={delayStyle(200)}>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-card text-card-foreground shadow-2xl">
              <Cover
                src={courseCover(course)}
                alt={text.title}
                icon={Icon}
                colors={themeFor(course.category)}
                className="aspect-[16/10]"
                rounded="rounded-none"
              />
              <div className="space-y-4 p-5">
                {course.price !== null && course.price !== undefined && (
                  <p className="font-display text-2xl font-bold">
                    {course.price > 0
                      ? `TZS ${Number(course.price).toLocaleString("en-US")}`
                      : t("Bure")}
                  </p>
                )}
                {enrolled && (
                  <div>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{t("Maendeleo yako")}</span>
                      <span className="font-semibold text-primary">{progress}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary transition-[width] duration-700"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}
                {cta}
                {learn && (
                  <Button asChild variant="outline" size="lg" className="w-full border-primary/40">
                    <Link to="/learn/$course" params={{ course: learn.slug }}>
                      <BookOpenText /> {t("Soma notes na ujaribu")}
                    </Link>
                  </Button>
                )}
                <Button asChild variant="ghost" className="w-full">
                  <Link to="/library" search={{ tab: "practice", course: course.slug }}>
                    <Library /> {t("Mazoezi na zana kwenye Maktaba")}
                  </Link>
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  {course.availability === "available"
                    ? t("Kozi fupi ya vitendo — unajifunza kwa kasi yako.")
                    : course.availability === "under_development"
                      ? t("Wakufunzi wetu wanaandaa maudhui ya kozi hii sasa.")
                      : t("Kozi hii itafunguliwa hivi karibuni.")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="min-w-0 space-y-12">
          {user && (enrolled || isTeacher) && (
            <CourseClassroom
              courseId={course.id}
              courseSlug={course.slug}
              userId={user.id}
              isTeacher={isTeacher}
              teachers={teachers ?? []}
            />
          )}
          {learn && <LearnPromo course={learn} />}
          {text.description && (
            <Reveal>
              <h2 className="font-display text-2xl font-bold">{t("Kuhusu kozi hii")}</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
                {text.description}
              </p>
            </Reveal>
          )}

          {skills.length > 0 && (
            <Reveal>
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
                <Target className="h-6 w-6 text-primary" aria-hidden /> {t("Ujuzi utakaoupata")}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                    <span className="text-sm font-medium">{skill}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {topics.length > 0 && (
            <Reveal>
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
                <BookOpen className="h-6 w-6 text-primary" aria-hidden /> {t("Mada za kozi")}
              </h2>
              <ol className="mt-5 space-y-2">
                {topics.map((topic, i) => (
                  <li
                    key={topic}
                    className="flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary font-display text-sm font-bold text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium">{topic}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          )}

          {exercises.length > 0 && (
            <Reveal>
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
                <FlaskConical className="h-6 w-6 text-primary" aria-hidden />{" "}
                {t("Mazoezi ya vitendo")}
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {exercises.map((exercise) => (
                  <li
                    key={exercise}
                    className="card-lift rounded-xl border border-border bg-card p-4"
                  >
                    <Wrench className="h-5 w-5 text-primary" aria-hidden />
                    <p className="mt-2 text-sm font-medium">{exercise}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {/* Lessons */}
          <Reveal as="section">
            <div id="lessons" className="scroll-mt-24">
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
                <PlayCircle className="h-6 w-6 text-primary" aria-hidden /> {t("Masomo")}
              </h2>
              {current && (
                <LessonPlayer
                  lesson={current}
                  done={done.includes(current.id)}
                  canTrack={enrolled}
                  onToggle={() => void toggleDone(current.id)}
                  onClose={() => setActiveLesson(null)}
                />
              )}
              {outline.length === 0 ? (
                <p className="mt-4 rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                  {t(
                    "Masomo ya video, nyaraka na mazoezi yataongezwa hapa kadri maudhui yanavyokamilika.",
                  )}
                </p>
              ) : (
                <ul className="mt-5 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                  {outline.map((lesson, i) => {
                    const open = lessonById.has(lesson.id);
                    const isDone = done.includes(lesson.id);
                    return (
                      <li key={lesson.id}>
                        <button
                          type="button"
                          disabled={!open}
                          onClick={() => setActiveLesson(lesson.id)}
                          className={cn(
                            "flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors",
                            open ? "hover:bg-secondary/60" : "cursor-not-allowed opacity-70",
                            activeLesson === lesson.id && "bg-primary/8",
                          )}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                          ) : open ? (
                            <Circle
                              className="h-5 w-5 shrink-0 text-muted-foreground"
                              aria-hidden
                            />
                          ) : (
                            <Lock className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium">
                              {i + 1}. {lesson.title}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {t(kindLabel(lesson.kind))}
                              {lesson.duration_minutes
                                ? ` · ${lesson.duration_minutes} ${t("dakika")}`
                                : ""}
                            </span>
                          </span>
                          {lesson.is_preview && !enrolled && (
                            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                              {t("Bure kuangalia")}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </Reveal>
        </div>

        {/* Side column */}
        <aside className="space-y-6">
          <CourseTeachersCard
            courseId={course.id}
            teachers={teachers ?? []}
            enrolled={enrolled}
            userId={user?.id}
          />
          <Reveal className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-display font-semibold">{t("Vifaa vya kujifunzia")}</h3>
            {materials.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">
                {enrolled
                  ? t("Nyaraka za kozi zitaonekana hapa zikiongezwa.")
                  : t("Nyaraka na slides zinapatikana kwa waliojiandikisha.")}
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {materials.map((m) => (
                  <li key={m.id}>
                    <a
                      href={m.href ?? undefined}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm hover:border-primary"
                    >
                      {m.kind === "link" ? (
                        <FileText className="h-4 w-4 text-primary" aria-hidden />
                      ) : (
                        <Download className="h-4 w-4 text-primary" aria-hidden />
                      )}
                      <span className="flex-1 font-medium">{m.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
          <Reveal className="rounded-2xl border border-border bg-secondary/40 p-5 text-sm">
            <h3 className="font-display font-semibold">{t("Unahitaji mafunzo ya kikundi?")}</h3>
            <p className="mt-2 text-muted-foreground">
              {t("Tunaandaa mafunzo maalum kwa shule, vyuo, makampuni na taasisi.")}
            </p>
            <Button asChild variant="outline" size="sm" className="mt-4">
              <Link to="/services/$slug" params={{ slug: "technology-training-digital-skills" }}>
                {t("Omba mafunzo")}
              </Link>
            </Button>
          </Reveal>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-14">
            <h2 className="font-display text-2xl font-bold">
              {t("Kozi nyingine kwenye kundi hili")}
            </h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <CourseCard key={r.id} course={r} category={category ?? undefined} delay={i * 80} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

function kindLabel(kind: string): string {
  return (
    (
      { video: "Video", reading: "Kusoma", exercise: "Zoezi", quiz: "Maswali" } as Record<
        string,
        string
      >
    )[kind] ?? "Somo"
  );
}

function Meta({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-foreground/10">
        <Icon className="h-5 w-5 text-primary" aria-hidden />
      </span>
      <div>
        <dt className="text-xs uppercase tracking-wider opacity-60">{label}</dt>
        <dd className="font-semibold">{value}</dd>
      </div>
    </div>
  );
}

function LessonPlayer({
  lesson,
  done,
  canTrack,
  onToggle,
  onClose,
}: {
  lesson: CourseLessonRow;
  done: boolean;
  canTrack: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const { t } = useI18n();
  return (
    <div className="animate-fade-up mt-5 overflow-hidden rounded-2xl border border-primary/40 bg-card shadow-card">
      {lesson.video_url &&
        (isDirectVideo(lesson.video_url) ? (
          <video src={lesson.video_url} controls className="aspect-video w-full bg-black" />
        ) : (
          <iframe
            src={embedUrl(lesson.video_url)}
            title={lesson.title}
            className="aspect-video w-full bg-black"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ))}
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold">{lesson.title}</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            {t("Funga")}
          </Button>
        </div>
        {lesson.summary && <p className="mt-2 text-muted-foreground">{lesson.summary}</p>}
        {lesson.content && (
          <div className="mt-4 whitespace-pre-line rounded-xl bg-secondary/50 p-4 text-sm leading-relaxed">
            {lesson.content}
          </div>
        )}
        {canTrack && (
          <Button className="mt-5" variant={done ? "outline" : "default"} onClick={onToggle}>
            <CheckCircle2 /> {done ? t("Imekamilika — ondoa alama") : t("Nimemaliza somo hili")}
          </Button>
        )}
      </div>
    </div>
  );
}
