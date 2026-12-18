import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Link2,
  NotebookPen,
  Pin,
  Plus,
  Presentation,
  RotateCcw,
  Search,
  Trash2,
  Trophy,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { courseText } from "@/lib/academy";
import {
  db,
  dbErrorMessage,
  type CourseMaterialRow,
  type CourseRow,
  type LibraryQuestionRow,
  type PracticeResultRow,
  type StudyNoteRow,
} from "@/lib/db";
import { formatBytes, withMaterialHrefs, type MaterialWithHref } from "@/lib/course-materials";
import { formatDateTime } from "@/lib/format";
import { buildBank, hasBank, BANK_TARGET, type BankQuestion } from "@/lib/question-bank";
import { useI18n, type Language } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

const ROUND = 10;
const seenKey = (courseId: string) => `swift-practice-seen:${courseId}`;

function readSeen(courseId: string): Set<string> {
  try {
    const raw = localStorage.getItem(seenKey(courseId));
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function writeSeen(courseId: string, seen: Set<string>) {
  try {
    localStorage.setItem(seenKey(courseId), JSON.stringify([...seen]));
  } catch {
    /* storage unavailable: progress just isn't remembered */
  }
}

function bankRow(q: BankQuestion, courseId: string): LibraryQuestionRow {
  return {
    id: q.key,
    course_id: courseId,
    question: q.question,
    question_en: q.question_en,
    options: q.options,
    options_en: q.options_en,
    correct_index: q.correct_index,
    explanation: q.explanation,
    explanation_en: q.explanation_en,
    status: "published",
    sort_order: 0,
    created_by: null,
    created_at: "",
    updated_at: "",
  };
}

function questionText(q: LibraryQuestionRow, lang: Language) {
  const en = lang === "en";
  return {
    question: en && q.question_en ? q.question_en : q.question,
    options: en && q.options_en?.length === q.options.length ? q.options_en : q.options,
    explanation: en && q.explanation_en ? q.explanation_en : q.explanation,
  };
}

function EmptyBox({
  icon: Icon,
  title,
  text,
  action,
}: {
  icon: typeof Trophy;
  title: string;
  text?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-12 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <p className="mt-4 font-display text-lg font-semibold">{title}</p>
      {text && <p className="mt-1 max-w-md text-sm text-muted-foreground">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Practice
// ---------------------------------------------------------------------------
export function PracticeSection({
  courses,
  courseId,
  onPickCourse,
  userId,
}: {
  courses: CourseRow[];
  courseId: string | null;
  onPickCourse: (id: string) => void;
  userId: string | null;
}) {
  const { t, language } = useI18n();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [questions, setQuestions] = useState<LibraryQuestionRow[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState<PracticeResultRow[]>([]);

  useEffect(() => {
    void db
      .from("library_questions")
      .select("course_id")
      .then(({ data }) => {
        const c: Record<string, number> = {};
        for (const r of (data ?? []) as { course_id: string }[])
          c[r.course_id] = (c[r.course_id] ?? 0) + 1;
        setCounts(c);
      });
  }, []);

  const loadResults = useCallback(async () => {
    if (!userId) return;
    const { data } = await db
      .from("practice_results")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(50);
    setResults((data ?? []) as PracticeResultRow[]);
  }, [userId]);
  useEffect(() => {
    void loadResults();
  }, [loadResults]);

  const [pool, setPool] = useState(0);
  const start = useCallback(
    async (id: string, freshCycle = false) => {
      setQuestions(null);
      setIndex(0);
      setPicked(null);
      setScore(0);
      setFinished(false);
      const c = courses.find((x) => x.id === id);
      const { data } = await db
        .from("library_questions")
        .select("*")
        .eq("course_id", id)
        .order("sort_order");
      const all = [
        ...((data ?? []) as LibraryQuestionRow[]),
        ...(c ? buildBank(c.slug, c.category).map((q) => bankRow(q, id)) : []),
      ];
      setPool(all.length);
      // Never repeat a question until the learner has seen the whole bank.
      let seen = freshCycle ? new Set<string>() : readSeen(id);
      let unseen = all.filter((q) => !seen.has(q.id));
      if (unseen.length === 0) {
        seen = new Set();
        unseen = all;
      }
      writeSeen(id, seen);
      setSeenTick((n) => n + 1);
      setQuestions(
        shuffle(unseen)
          .slice(0, ROUND)
          .map((q) => {
            // Shuffle the answers too, keeping the correct one and its translation aligned.
            const order = shuffle(q.options.map((_, i) => i));
            return {
              ...q,
              options: order.map((i) => q.options[i]!),
              options_en:
                q.options_en && q.options_en.length === q.options.length
                  ? order.map((i) => q.options_en![i]!)
                  : q.options_en,
              correct_index: order.indexOf(q.correct_index),
            };
          }),
      );
    },
    [courses],
  );

  useEffect(() => {
    if (courseId) void start(courseId);
  }, [courseId, start]);

  const totalFor = (c: CourseRow) =>
    (counts[c.id] ?? 0) + (hasBank(c.slug, c.category) ? BANK_TARGET : 0);
  const practiceCourses = courses.filter((c) => totalFor(c) > 0);
  const [seenTick, setSeenTick] = useState(0);
  const seenCount = useCallback(
    (id: string) => (typeof window === "undefined" ? 0 : readSeen(id).size),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [seenTick],
  );
  const course = courses.find((c) => c.id === courseId) ?? null;

  if (!courseId || !course) {
    return practiceCourses.length === 0 ? (
      <EmptyBox
        icon={BookOpenCheck}
        title={t("Maswali ya mazoezi yanakuja")}
        text={t("Admin akiongeza maswali ya kozi, yataonekana hapa.")}
      />
    ) : (
      <div>
        <p className="mb-4 text-sm text-muted-foreground">
          {t(
            "Chagua kozi uanze mazoezi. Kila kozi ina maswali 200+ na kila raundi ina maswali 10 ambayo hujawahi kuyaona — hakuna kurudia hadi umalize benki yote.",
          )}
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {practiceCourses.map((c) => {
            const best = results
              .filter((r) => r.course_id === c.id)
              .reduce((m, r) => Math.max(m, Math.round((r.score / r.total) * 100)), -1);
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => onPickCourse(c.id)}
                  className="card-lift group flex h-full w-full flex-col rounded-2xl border border-border bg-card p-5 text-left shadow-card"
                >
                  <span className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>
                      {totalFor(c)} {t("maswali")}
                    </span>
                    {best >= 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                        <Trophy className="h-3 w-3" aria-hidden /> {best}%
                      </span>
                    )}
                  </span>
                  <span className="mt-2 font-display font-semibold group-hover:text-primary">
                    {courseText(c, language).title}
                  </span>
                  {(() => {
                    const done = Math.min(seenCount(c.id), totalFor(c));
                    return (
                      <span className="mt-4 block">
                        <span className="flex justify-between text-[11px] text-muted-foreground">
                          <span>{t("Umeyaona")}</span>
                          <span className="tabular-nums">
                            {done} / {totalFor(c)}
                          </span>
                        </span>
                        <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-secondary">
                          <span
                            className="block h-full rounded-full bg-primary"
                            style={{ width: `${(done / totalFor(c)) * 100}%` }}
                          />
                        </span>
                      </span>
                    );
                  })()}
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary">
                    {t("Anza mazoezi")}{" "}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  if (questions === null) return <div className="h-72 animate-pulse rounded-3xl bg-secondary" />;
  if (questions.length === 0)
    return (
      <EmptyBox
        icon={BookOpenCheck}
        title={t("Kozi hii bado haina maswali ya mazoezi")}
        text={t("Jaribu kozi nyingine au tumia zana za maktaba.")}
      />
    );

  const q = questions[index]!;
  const text = questionText(q, language);
  const total = questions.length;

  async function choose(i: number) {
    if (picked !== null) return;
    setPicked(i);
    if (courseId) {
      const seen = readSeen(courseId);
      seen.add(q.id);
      writeSeen(courseId, seen);
      setSeenTick((n) => n + 1);
    }
    if (i === q.correct_index) setScore((s) => s + 1);
  }

  async function next() {
    if (index + 1 < total) {
      setIndex(index + 1);
      setPicked(null);
      return;
    }
    setFinished(true);
    if (userId && courseId) {
      const { error } = await db
        .from("practice_results")
        .insert({ user_id: userId, course_id: courseId, score, total });
      if (!error) void loadResults();
    }
  }

  if (finished) {
    const pct = Math.round((score / total) * 100);
    const history = results.filter((r) => r.course_id === courseId).slice(0, 5);
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-card">
        <span className="relative mx-auto flex h-24 w-24 items-center justify-center">
          <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              className="stroke-secondary"
              strokeWidth="3"
            />
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              className="stroke-primary transition-all duration-700"
              strokeWidth="3"
              strokeDasharray={`${pct} 100`}
              pathLength={100}
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-2xl font-bold">{pct}%</span>
        </span>
        <h3 className="mt-4 font-display text-2xl font-bold">
          {pct >= 80
            ? t("Hongera! Umefanya vizuri sana.")
            : pct >= 50
              ? t("Vizuri! Endelea kujifunza.")
              : t("Usikate tamaa. Jaribu tena.")}
        </h3>
        <p className="mt-1 text-muted-foreground">
          {score} / {total} {t("sahihi")} · {courseText(course, language).title}
        </p>
        {!userId && (
          <p className="mt-2 text-xs text-muted-foreground">
            {t("Ingia ili matokeo yako yahifadhiwe.")}
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button onClick={() => void start(courseId)}>
            <RotateCcw /> {t("Raundi inayofuata (maswali mapya)")}
          </Button>
          <ConfirmDialog
            title={t("Anza benki upya?")}
            description={t("Maswali yote ya kozi hii yataweza kutokea tena kuanzia sasa.")}
            confirmLabel={t("Anza upya")}
            destructive={false}
            onConfirm={() => start(courseId, true)}
            trigger={<Button variant="outline">{t("Anza benki upya")}</Button>}
          />
          <Button asChild variant="outline">
            <Link to="/academy/$slug" params={{ slug: course.slug }}>
              {t("Fungua kozi")} <ArrowRight />
            </Link>
          </Button>
        </div>
        {history.length > 0 && (
          <ul className="mt-6 space-y-1 border-t border-border pt-4 text-left text-sm">
            <li className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("Majaribio yako ya karibuni")}
            </li>
            {history.map((r) => (
              <li key={r.id} className="flex justify-between">
                <span className="text-muted-foreground">
                  {formatDateTime(r.created_at, language)}
                </span>
                <span className="font-semibold">
                  {r.score}/{r.total}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center justify-between gap-3 text-sm">
        <span className="font-medium">{courseText(course, language).title}</span>
        <span className="text-muted-foreground">
          {t("Swali")} {index + 1} / {total} · {t("Alama")} {score}
        </span>
      </div>
      {courseId && pool > 0 && (
        <p className="-mt-2 mb-3 text-xs text-muted-foreground">
          {t("Benki ya kozi")}: {Math.min(seenCount(courseId), pool)} / {pool} {t("umeyaona")}
        </p>
      )}
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${((index + (picked !== null ? 1 : 0)) / total) * 100}%` }}
        />
      </div>
      <div
        key={q.id}
        className="animate-fade-up rounded-3xl border border-border bg-card p-6 shadow-card"
      >
        <h3 className="font-display text-xl font-semibold leading-snug">{text.question}</h3>
        <ul className="mt-5 grid gap-2.5">
          {text.options.map((opt, i) => {
            const isCorrect = i === q.correct_index;
            const state =
              picked === null ? "idle" : isCorrect ? "correct" : picked === i ? "wrong" : "muted";
            return (
              <li key={i}>
                <button
                  type="button"
                  disabled={picked !== null}
                  onClick={() => void choose(i)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all",
                    state === "idle" &&
                      "border-border hover:-translate-y-0.5 hover:border-primary hover:bg-primary/5",
                    state === "correct" &&
                      "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
                    state === "wrong" && "border-destructive bg-destructive/10 text-destructive",
                    state === "muted" && "border-border opacity-60",
                  )}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-xs font-bold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {state === "correct" && <CheckCircle2 className="h-5 w-5" aria-hidden />}
                  {state === "wrong" && <XCircle className="h-5 w-5" aria-hidden />}
                </button>
              </li>
            );
          })}
        </ul>
        {picked !== null && (
          <div className="animate-fade-up mt-5 rounded-2xl bg-secondary/70 p-4 text-sm">
            <p className="font-semibold">
              {picked === q.correct_index ? t("Sahihi!") : t("Si sahihi.")}
            </p>
            {text.explanation && <p className="mt-1 text-muted-foreground">{text.explanation}</p>}
          </div>
        )}
        <div className="mt-6 flex justify-between gap-2">
          <Button variant="ghost" onClick={() => onPickCourse("")}>
            {t("Badilisha kozi")}
          </Button>
          <Button disabled={picked === null} onClick={() => void next()}>
            {index + 1 < total ? t("Swali linalofuata") : t("Maliza na uone alama")} <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Course materials
// ---------------------------------------------------------------------------
const MATERIAL_ICON = { pdf: FileText, slides: Presentation, file: FileText, link: Link2 } as const;

export function MaterialsSection({
  courses,
  courseId,
}: {
  courses: CourseRow[];
  courseId: string | null;
}) {
  const { t, language } = useI18n();
  const [rows, setRows] = useState<MaterialWithHref[] | null>(null);
  useEffect(() => {
    let q = db.from("course_materials").select("*").order("sort_order").limit(300);
    if (courseId) q = q.eq("course_id", courseId);
    void q.then(async ({ data }) =>
      setRows(await withMaterialHrefs((data ?? []) as CourseMaterialRow[])),
    );
  }, [courseId]);
  const byCourse = useMemo(() => {
    const map = new Map<string, MaterialWithHref[]>();
    for (const r of rows ?? []) map.set(r.course_id, [...(map.get(r.course_id) ?? []), r]);
    return map;
  }, [rows]);

  if (rows === null) return <div className="h-48 animate-pulse rounded-3xl bg-secondary" />;
  if (rows.length === 0)
    return (
      <EmptyBox
        icon={FileText}
        title={t("Hakuna nyaraka zinazoonekana kwa sasa")}
        text={t(
          "Nyaraka nyingi ni za wanafunzi waliojiunga na kozi. Jiunge na kozi ili kuzifungua.",
        )}
        action={
          <Button asChild>
            <Link to="/academy">{t("Tembelea Academy")}</Link>
          </Button>
        }
      />
    );

  return (
    <div className="space-y-6">
      {[...byCourse.entries()].map(([cid, list]) => {
        const course = courses.find((c) => c.id === cid);
        return (
          <section key={cid} className="rounded-3xl border border-border bg-card p-5 shadow-card">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display font-semibold">
                {course ? courseText(course, language).title : "—"}
              </h3>
              {course && (
                <Link
                  to="/academy/$slug"
                  params={{ slug: course.slug }}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  {t("Fungua kozi")}
                </Link>
              )}
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {list.map((m) => {
                const Icon = MATERIAL_ICON[m.kind];
                return (
                  <li key={m.id}>
                    <a
                      href={m.href ?? undefined}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:border-primary hover:bg-primary/5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{m.title}</span>
                        {m.file_path && (
                          <span className="block truncate text-xs text-muted-foreground">
                            {(m.file_name?.split(".").pop() ?? "").toUpperCase()}
                            {m.file_size ? ` · ${formatBytes(m.file_size)}` : ""}
                          </span>
                        )}
                      </span>
                      {m.file_path ? (
                        <Download
                          className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                          aria-hidden
                        />
                      ) : (
                        <ExternalLink
                          className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                          aria-hidden
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// My notes
// ---------------------------------------------------------------------------
export function NotesSection({
  courses,
  courseId,
  userId,
}: {
  courses: CourseRow[];
  courseId: string | null;
  userId: string | null;
}) {
  const { t, language } = useI18n();
  const [notes, setNotes] = useState<StudyNoteRow[] | null>(null);
  const [active, setActive] = useState<StudyNoteRow | null>(null);
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState<"idle" | "saving" | "saved">("idle");
  const timer = useRef<number | null>(null);

  const load = useCallback(async () => {
    if (!userId) return;
    const { data } = await db
      .from("study_notes")
      .select("*")
      .eq("user_id", userId)
      .order("is_pinned", { ascending: false })
      .order("updated_at", { ascending: false });
    setNotes((data ?? []) as StudyNoteRow[]);
  }, [userId]);
  useEffect(() => {
    void load();
  }, [load]);

  if (!userId) {
    return (
      <EmptyBox
        icon={NotebookPen}
        title={t("Ingia ili utumie daftari lako")}
        text={t(
          "Andika notes zako za kila kozi; zinahifadhiwa kwenye akaunti yako na unaziona popote.",
        )}
        action={
          <Button asChild>
            <Link to="/login">{t("Ingia")}</Link>
          </Button>
        }
      />
    );
  }

  async function create() {
    const { data, error } = await db
      .from("study_notes")
      .insert({ user_id: userId!, course_id: courseId, title: t("Note mpya"), body: "" })
      .select("*")
      .single();
    if (error) return void toast.error(dbErrorMessage(error, "Imeshindikana."));
    const row = data as StudyNoteRow;
    setNotes((n) => [row, ...(n ?? [])]);
    setActive(row);
  }

  function edit(patch: Partial<StudyNoteRow>) {
    if (!active) return;
    const next = { ...active, ...patch };
    setActive(next);
    setNotes((n) => (n ?? []).map((x) => (x.id === next.id ? next : x)));
    setSaving("saving");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      const { error } = await db
        .from("study_notes")
        .update({
          title: next.title.trim() || t("Bila kichwa"),
          body: next.body,
          course_id: next.course_id,
          is_pinned: next.is_pinned,
        })
        .eq("id", next.id);
      setSaving(error ? "idle" : "saved");
      if (error) toast.error(dbErrorMessage(error, "Haikuhifadhiwa."));
    }, 700);
  }

  async function remove(note: StudyNoteRow) {
    const { error } = await db.from("study_notes").delete().eq("id", note.id);
    if (error) return void toast.error(dbErrorMessage(error, "Imeshindikana."));
    setNotes((n) => (n ?? []).filter((x) => x.id !== note.id));
    if (active?.id === note.id) setActive(null);
  }

  const visible = (notes ?? []).filter(
    (n) =>
      (!courseId || n.course_id === courseId) &&
      (n.title + n.body).toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="space-y-3">
        <Button className="w-full" onClick={() => void create()}>
          <Plus /> {t("Note mpya")}
        </Button>
        <label className="relative block">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <span className="sr-only">{t("Tafuta notes")}</span>
          <input
            className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
            placeholder={t("Tafuta notes")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {notes === null ? (
          <div className="h-32 animate-pulse rounded-2xl bg-secondary" />
        ) : visible.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
            {t("Bado huna notes hapa.")}
          </p>
        ) : (
          <ul className="max-h-[60vh] space-y-2 overflow-y-auto pr-1">
            {visible.map((n) => {
              const c = courses.find((x) => x.id === n.course_id);
              return (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => setActive(n)}
                    className={cn(
                      "w-full rounded-2xl border p-3 text-left transition-colors",
                      active?.id === n.id
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-primary/50",
                    )}
                  >
                    <span className="flex items-center gap-1.5 text-sm font-semibold">
                      {n.is_pinned && (
                        <Pin className="h-3.5 w-3.5 fill-primary text-primary" aria-hidden />
                      )}
                      <span className="truncate">{n.title}</span>
                    </span>
                    <span className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                      {n.body || "…"}
                    </span>
                    <span className="mt-1 block truncate text-[11px] text-muted-foreground">
                      {c ? courseText(c, language).title : t("Bila kozi")} ·{" "}
                      {formatDateTime(n.updated_at, language)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </aside>

      {active ? (
        <section className="flex min-h-[420px] flex-col rounded-3xl border border-border bg-card p-5 shadow-card">
          <div className="flex flex-wrap items-center gap-2">
            <input
              aria-label={t("Kichwa")}
              className="min-w-0 flex-1 bg-transparent font-display text-xl font-semibold outline-none"
              value={active.title}
              maxLength={160}
              onChange={(e) => edit({ title: e.target.value })}
            />
            <span className="text-xs text-muted-foreground">
              {saving === "saving"
                ? t("Inahifadhi...")
                : saving === "saved"
                  ? t("Imehifadhiwa")
                  : ""}
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={active.is_pinned ? t("Ondoa kibandiko") : t("Bandika")}
              onClick={() => edit({ is_pinned: !active.is_pinned })}
            >
              <Pin className={cn(active.is_pinned && "fill-primary text-primary")} />
            </Button>
            <ConfirmDialog
              trigger={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive"
                  aria-label={t("Futa")}
                >
                  <Trash2 />
                </Button>
              }
              title={t("Futa note hii?")}
              description={active.title}
              confirmLabel={t("Futa")}
              onConfirm={() => remove(active)}
            />
          </div>
          <NiceSelect
            aria-label={t("Kozi")}
            className="mt-3 h-9 w-full max-w-sm rounded-lg border border-input bg-background px-2 text-sm"
            value={active.course_id ?? ""}
            onChange={(e) => edit({ course_id: e.target.value || null })}
          >
            <option value="">{t("Bila kozi")}</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {courseText(c, language).title}
              </option>
            ))}
          </NiceSelect>
          <textarea
            aria-label={t("Maandishi ya note")}
            className="mt-3 min-h-[300px] flex-1 resize-y rounded-2xl border border-input bg-background p-4 text-sm leading-relaxed focus:border-primary focus:outline-none"
            placeholder={t("Andika notes zako hapa: kanuni, hatua, maswali ya kuuliza mwalimu...")}
            value={active.body}
            maxLength={20000}
            onChange={(e) => edit({ body: e.target.value })}
          />
          <p className="mt-2 text-right text-[11px] text-muted-foreground">
            {active.body.length.toLocaleString()} / 20,000 · {t("Inajihifadhi yenyewe")}
          </p>
        </section>
      ) : (
        <EmptyBox
          icon={NotebookPen}
          title={t("Chagua au unda note")}
          text={t("Notes zako ni zako peke yako; hakuna mtu mwingine anayeziona.")}
        />
      )}
    </div>
  );
}
