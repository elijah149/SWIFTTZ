import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Printer,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import {
  buildExam,
  EXAM_MINUTES as MINUTES,
  EXAM_PASS as PASS,
  EXAM_QUESTIONS as QUESTIONS,
  type ExamQ,
} from "@/lib/learn/exam";
import type { ExamRecord } from "@/lib/learn/progress";
import { pick, type L, type LearnCourse } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

function certNo(slug: string, name: string, date: string) {
  let h = 2166136261;
  for (const c of `${slug}|${name}|${date}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return `STZ-${date.replace(/-/g, "").slice(2)}-${(h >>> 0).toString(36).toUpperCase().slice(0, 6)}`;
}

export function FinalExam({
  course,
  lessonsDone,
  lessonsTotal,
  record,
  onFinish,
  onBack,
}: {
  course: LearnCourse;
  lessonsDone: number;
  lessonsTotal: number;
  record: ExamRecord | undefined;
  onFinish: (pct: number, passed: boolean, name?: string) => void;
  onBack: () => void;
}) {
  const { t, language } = useI18n();
  const p = (x: L) => pick(x, language);
  const [qs, setQs] = useState<ExamQ[] | null>(null);
  const [ans, setAns] = useState<(number | null)[]>([]);
  const [flags, setFlags] = useState<boolean[]>([]);
  const [cur, setCur] = useState(0);
  const [endAt, setEndAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [done, setDone] = useState(false);
  const [name, setName] = useState(record?.name ?? "");
  const [showCert, setShowCert] = useState(false);

  const total = useMemo(() => buildExam(course).length, [course]);
  const minutes = Math.max(10, Math.round((MINUTES * total) / QUESTIONS));

  const start = () => {
    const e = buildExam(course);
    setQs(e);
    setAns(e.map(() => null));
    setFlags(e.map(() => false));
    setCur(0);
    setDone(false);
    setShowCert(false);
    setEndAt(Date.now() + minutes * 60_000);
  };

  const left = Math.max(0, Math.round((endAt - now) / 1000));
  useEffect(() => {
    if (!qs || done) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [qs, done]);

  const score = qs ? ans.filter((a, i) => a === qs[i]!.answer).length : 0;
  const pct = qs ? Math.round((score / qs.length) * 100) : 0;
  const passed = pct >= PASS;

  const submit = () => {
    if (!qs || done) return;
    setDone(true);
    onFinish(pct, passed, name.trim() || undefined);
  };
  useEffect(() => {
    if (qs && !done && left === 0) submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  // ---- Start screen -----------------------------------------------------------
  if (!qs) {
    const ready = lessonsTotal ? Math.round((lessonsDone / lessonsTotal) * 100) : 0;
    return (
      <div className="space-y-6">
        <header>
          <p className="text-sm font-medium text-primary">
            {t("Mtihani wa mwisho (Professional)")}
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight">{p(course.title)}</h2>
          <p className="mt-3 text-lg text-foreground/85">
            {t(
              "Mtihani huu unapima kila sehemu ya kozi: misingi, ngazi ya kati na ya juu, pamoja na maswali ya hali halisi kazini.",
            )}
          </p>
        </header>
        <div className="grid gap-3 sm:grid-cols-4">
          {[
            [t("Maswali"), String(total)],
            [t("Muda"), `${minutes} ${t("dakika")}`],
            [t("Alama ya kufaulu"), `${PASS}%`],
            [t("Alama yako bora"), record ? `${record.best}%` : "—"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border bg-card p-4">
              <p className="text-xs text-muted-foreground">{k}</p>
              <p className="mt-1 font-display text-2xl font-semibold">{v}</p>
            </div>
          ))}
        </div>
        <ul className="list-disc space-y-1.5 pl-6 text-foreground/85">
          <li>
            {t(
              "Maswali yanachaguliwa kwa nasibu kila jaribio, na mpangilio wa majibu unabadilika.",
            )}
          </li>
          <li>
            {t("Unaweza kurudi nyuma, kubadilisha jibu, na kuweka alama kwa swali la kurudia.")}
          </li>
          <li>{t("Muda ukiisha, mtihani unawasilishwa wenyewe.")}</li>
          <li>
            {t(
              "Ukifaulu, unapata cheti cha kukamilisha kozi unachoweza kuchapisha au kuhifadhi kama PDF.",
            )}
          </li>
        </ul>
        <div
          className={cn(
            "rounded-xl border p-4 text-sm",
            ready >= 80
              ? "border-emerald-300 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/10"
              : "border-amber-300 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/10",
          )}
        >
          {t("Umekamilisha")} {lessonsDone}/{lessonsTotal} {t("masomo")} ({ready}%).{" "}
          {ready >= 80
            ? t("Uko tayari kwa mtihani.")
            : t(
                "Tunapendekeza ukamilishe angalau 80% ya masomo kwanza, lakini unaweza kujaribu sasa.",
              )}
        </div>
        {record?.passedAt && (
          <p className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="size-4" /> {t("Ulifaulu mtihani huu tarehe")} {record.passedAt}.
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <Button size="lg" onClick={start}>
            <Award /> {t("Anza mtihani")}
          </Button>
          <Button size="lg" variant="secondary" onClick={onBack}>
            <ChevronLeft /> {t("Rudi kwenye masomo")}
          </Button>
        </div>
      </div>
    );
  }

  // ---- Results ---------------------------------------------------------------
  if (done) {
    const chapters = course.chapters.map((ch, ci) => {
      const items = qs.map((q, i) => ({ q, i })).filter((x) => x.q.chapter === ci);
      return {
        title: p(ch.title),
        n: items.length,
        ok: items.filter((x) => ans[x.i] === x.q.answer).length,
      };
    });
    const sc = qs.map((q, i) => ({ q, i })).filter((x) => x.q.chapter === -1);
    if (sc.length)
      chapters.push({
        title: t("Maswali ya hali halisi kazini"),
        n: sc.length,
        ok: sc.filter((x) => ans[x.i] === x.q.answer).length,
      });
    const date = record?.passedAt ?? new Date().toLocaleDateString("en-CA");
    return (
      <div className="space-y-6">
        <div
          role="status"
          className={cn(
            "rounded-2xl border p-6 text-center",
            passed
              ? "border-emerald-300 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/10"
              : "border-amber-300 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/10",
          )}
        >
          {passed ? (
            <Award className="mx-auto size-10 text-emerald-600" />
          ) : (
            <RotateCcw className="mx-auto size-10 text-amber-600" />
          )}
          <p className="mt-2 font-display text-4xl font-bold">{pct}%</p>
          <p className="mt-1 text-lg">
            {score}/{qs.length} {t("sahihi")} ·{" "}
            {passed
              ? t("Umefaulu mtihani wa mwisho!")
              : t("Bado hujafikia 70%. Jifunze tena na ujaribu upya.")}
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left">
              <tr>
                <th className="px-4 py-2">{t("Sehemu")}</th>
                <th className="px-4 py-2 text-right">{t("Alama")}</th>
              </tr>
            </thead>
            <tbody>
              {chapters
                .filter((c) => c.n)
                .map((c) => (
                  <tr key={c.title} className="border-t">
                    <td className="px-4 py-2">{c.title}</td>
                    <td
                      className={cn(
                        "px-4 py-2 text-right font-medium",
                        c.ok / c.n >= 0.7
                          ? "text-emerald-700 dark:text-emerald-300"
                          : "text-amber-700",
                      )}
                    >
                      {c.ok}/{c.n}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {passed && (
          <div className="rounded-2xl border bg-card p-5">
            <label className="block text-sm font-medium">
              {t("Jina lako kamili kwa cheti")}
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border bg-background px-3"
                placeholder={t("Mf. Asha Mwakyusa")}
              />
            </label>
            <Button
              className="mt-3"
              disabled={!name.trim()}
              onClick={() => {
                onFinish(pct, true, name.trim());
                setShowCert(true);
              }}
            >
              <Award /> {t("Onyesha cheti")}
            </Button>
          </div>
        )}

        {showCert && (
          <div className="space-y-3">
            <div
              id="learn-certificate"
              className="relative mx-auto aspect-[1.414] w-full max-w-3xl overflow-hidden rounded-xl border-4 border-double border-primary bg-white p-[5%] text-center text-neutral-900"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                SwiftTech Tz Academy
              </p>
              <p className="mt-[4%] font-display text-[clamp(1.4rem,4vw,2.6rem)] font-bold">
                {t("Cheti cha Kukamilisha")}
              </p>
              <p className="mt-[3%] text-sm">{t("Kinatolewa kwa")}</p>
              <p className="mt-1 font-display text-[clamp(1.3rem,3.5vw,2.2rem)] font-semibold">
                {name.trim()}
              </p>
              <p className="mx-auto mt-[3%] max-w-xl text-sm">
                {t("kwa kukamilisha kozi na kufaulu mtihani wa mwisho wa")}{" "}
                <strong>{p(course.title)}</strong> {t("kwa alama ya")} <strong>{pct}%</strong>.
              </p>
              <div className="absolute inset-x-[5%] bottom-[6%] flex items-end justify-between text-left text-xs">
                <div>
                  <p>
                    {t("Tarehe")}: {date}
                  </p>
                  <p>
                    {t("Namba ya cheti")}: {certNo(course.slug, name.trim(), date)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="border-t border-neutral-400 pt-1">SwiftTech Tz Academy</p>
                </div>
              </div>
            </div>
            <Button variant="secondary" onClick={() => window.print()}>
              <Printer /> {t("Chapisha / hifadhi PDF")}
            </Button>
          </div>
        )}

        <div className="space-y-3">
          <h3 className="font-display text-xl font-semibold">{t("Pitia majibu yako")}</h3>
          {qs.map((q, i) => {
            const ok = ans[i] === q.answer;
            return (
              <div key={i} className="rounded-xl border bg-card p-4 text-sm">
                <p className="flex gap-2 font-medium">
                  {ok ? (
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="size-4 shrink-0 text-destructive" />
                  )}
                  {i + 1}. {p(q.q)}
                </p>
                {!ok && (
                  <p className="mt-1.5 pl-6 text-muted-foreground">
                    {ans[i] != null && (
                      <>
                        {t("Jibu lako")}: {p(q.options[ans[i]!]!)} ·{" "}
                      </>
                    )}
                    {t("Sahihi")}: <strong>{p(q.options[q.answer]!)}</strong>
                  </p>
                )}
                <p className="mt-1.5 pl-6 text-muted-foreground">{p(q.why)}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button onClick={start}>
            <RotateCcw /> {t("Fanya mtihani mpya")}
          </Button>
          <Button variant="secondary" onClick={onBack}>
            <ChevronLeft /> {t("Rudi kwenye masomo")}
          </Button>
        </div>
      </div>
    );
  }

  // ---- In progress -----------------------------------------------------------
  const q = qs[cur]!;
  const answered = ans.filter((a) => a != null).length;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <div className="space-y-5">
      <div className="sticky top-20 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card/95 px-4 py-3 backdrop-blur">
        <p className="text-sm font-medium">
          {t("Swali")} {cur + 1}/{qs.length} · {answered} {t("yamejibiwa")}
        </p>
        <p
          className={cn(
            "inline-flex items-center gap-1.5 font-mono text-sm font-semibold",
            left < 300 && "text-destructive",
          )}
          aria-label={t("Muda uliobaki")}
        >
          <Clock className="size-4" /> {mm}:{ss}
        </p>
      </div>

      <fieldset className="rounded-2xl border bg-card p-5">
        <legend className="sr-only">{p(q.q)}</legend>
        <p className="text-lg font-medium">
          {cur + 1}. {p(q.q)}
        </p>
        <div className="mt-4 grid gap-2">
          {q.options.map((o, j) => (
            <label
              key={j}
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 transition",
                ans[cur] === j ? "border-primary bg-primary/8" : "hover:bg-muted",
              )}
            >
              <input
                type="radio"
                name={`exam-${cur}`}
                className="accent-[var(--primary)]"
                checked={ans[cur] === j}
                onChange={() => setAns((a) => a.map((x, k) => (k === cur ? j : x)))}
              />
              {p(o)}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Button variant="secondary" disabled={cur === 0} onClick={() => setCur(cur - 1)}>
            <ChevronLeft /> {t("Iliyotangulia")}
          </Button>
          <Button
            variant="outline"
            onClick={() => setFlags((f) => f.map((x, k) => (k === cur ? !x : x)))}
            aria-pressed={flags[cur]}
          >
            <Flag className={cn(flags[cur] && "fill-amber-400 text-amber-500")} /> {t("Weka alama")}
          </Button>
        </div>
        {cur < qs.length - 1 ? (
          <Button onClick={() => setCur(cur + 1)}>
            {t("Inayofuata")} <ChevronRight />
          </Button>
        ) : (
          <Button onClick={submit}>
            <CheckCircle2 /> {t("Wasilisha mtihani")}
          </Button>
        )}
      </div>

      <nav aria-label={t("Maswali yote")} className="flex flex-wrap gap-1.5">
        {qs.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCur(i)}
            aria-label={`${t("Swali")} ${i + 1}`}
            className={cn(
              "size-9 rounded-md border text-xs font-medium",
              i === cur && "ring-2 ring-primary",
              ans[i] != null ? "bg-primary text-primary-foreground" : "bg-card",
              flags[i] && "border-amber-500 border-2",
            )}
          >
            {i + 1}
          </button>
        ))}
      </nav>
      <Button variant="outline" onClick={submit}>
        {t("Wasilisha sasa")} ({answered}/{qs.length})
      </Button>
    </div>
  );
}
