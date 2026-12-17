import { createFileRoute, Link } from "@tanstack/react-router";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  ListChecks,
  Maximize2,
  Minimize2,
  MonitorPlay,
  NotebookPen,
  RotateCcw,
  ShieldCheck,
  Star,
  Target,
  Trophy,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUILTINS } from "@/components/simulations/registry";
import { courseText, usePublishedCourses } from "@/lib/academy";
import { db, type SimulationFeedRow } from "@/lib/db";
import { tStatic, useI18n } from "@/lib/i18n";
import { pushRecent, useFavourites, useSimProgress } from "@/lib/sim-progress";
import { SIM_CATEGORY, hostOf, isUuid, simKey, simText, useSimulations } from "@/lib/simulations";
import { builtinByKey } from "@/lib/sim-builtins";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/simulations/$simId")({
  head: () => ({ meta: [{ title: tStatic("Simulation — SwiftTech Tz") }] }),
  component: SimulationViewer,
});

function SimulationViewer() {
  const { simId } = Route.useParams();
  const { t, language } = useI18n();
  const [sim, setSim] = useState<SimulationFeedRow | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");
  const { data: courses } = usePublishedCourses();
  const { data: all } = useSimulations();

  useEffect(() => {
    let alive = true;
    setState("loading");
    void db
      .from("simulation_feed")
      .select("*")
      .eq(isUuid(simId) ? "id" : "slug", simId)
      .maybeSingle()
      .then((res) => {
        if (!alive) return;
        const row = (res.data as SimulationFeedRow | null) ?? builtinByKey(simId);
        setSim(row);
        setState(row ? "ready" : "missing");
        if (row) pushRecent(row.id);
      });
    return () => {
      alive = false;
    };
  }, [simId]);

  useEffect(() => {
    if (sim) document.title = `${simText(sim, language).title} — SwiftTech Tz`;
  }, [sim, language]);

  if (state === "loading")
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="h-8 w-64 animate-pulse rounded bg-muted" />
        <div className="mt-6 h-[520px] animate-pulse rounded-3xl bg-muted" />
      </div>
    );

  if (!sim)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <FlaskConical className="mx-auto h-10 w-10 text-primary" aria-hidden />
        <h1 className="mt-4 font-display text-2xl font-bold">{t("Simulation haipatikani")}</h1>
        <p className="mt-2 text-muted-foreground">
          {t("Huenda imeondolewa au bado haijakaguliwa.")}
        </p>
        <Button asChild className="mt-6">
          <Link to="/simulations">{t("Rudi kwenye Maabara")}</Link>
        </Button>
      </div>
    );

  return <Workspace key={sim.id} sim={sim} courses={courses} all={all} />;
}

const NO_GOALS: never[] = [];

function Workspace({
  sim,
  courses,
  all,
}: {
  sim: SimulationFeedRow;
  courses: ReturnType<typeof usePublishedCourses>["data"];
  all: SimulationFeedRow[];
}) {
  const { t, language } = useI18n();
  const en = language === "en";
  const txt = simText(sim, language);
  const cat = SIM_CATEGORY[sim.category];
  const host = hostOf(sim.url);
  const course = courses.find((c) => c.id === sim.course_id);
  const builtin = sim.kind === "builtin" && sim.builtin_key ? BUILTINS[sim.builtin_key] : undefined;
  const goals = builtin?.goals ?? NO_GOALS;
  const { progress, reachGoal, toggleStep, setNotes, reset } = useSimProgress(sim.id);
  const { favs, toggle } = useFavourites();
  const fav = favs.includes(sim.id);
  const stageRef = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  const related = all
    .filter((s) => s.status === "approved" && s.id !== sim.id && s.category === sim.category)
    .slice(0, 3);

  const doneGoals = goals.filter((g) => progress.goals.includes(g.id)).length;
  const totalTasks = goals.length + txt.steps.length;
  const doneTasks = doneGoals + progress.steps.filter((i) => i < txt.steps.length).length;
  const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const onGoal = useCallback(
    (id: string) => {
      if (progress.goals.includes(id)) return;
      const g = goals.find((x) => x.id === id);
      if (!g) return;
      reachGoal(id);
      toast.success(`${t("Lengo limefikiwa")}: ${g.label[en ? 1 : 0]}`);
    },
    [progress.goals, goals, reachGoal, t, en],
  );

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === stageRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void stageRef.current?.requestFullscreen?.();
  };

  const Builtin = builtin?.component;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:py-10">
      <Link
        to="/simulations"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> {t("Maabara ya Simulation")}
      </Link>

      <header className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-primary">
            <cat.icon className="h-4 w-4" aria-hidden /> {t(cat.label)}
            {totalTasks > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs">
                <Target className="h-3 w-3" aria-hidden /> {doneTasks}/{totalTasks} · {pct}%
              </span>
            )}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold md:text-4xl">{txt.title}</h1>
          {txt.description && <p className="mt-2 text-muted-foreground">{txt.description}</p>}
          {sim.status !== "approved" && (
            <p className="mt-3 inline-flex rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
              {sim.status === "pending" ? t("Inasubiri ukaguzi") : t("Haikukubaliwa")}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => toggle(sim.id)} aria-pressed={fav}>
            <Star className={cn(fav && "fill-amber-400 text-amber-500")} />
            {fav ? t("Imehifadhiwa") : t("Hifadhi")}
          </Button>
          {sim.kind !== "link" && (
            <Button variant="outline" onClick={toggleFull}>
              <Maximize2 /> {t("Skrini nzima")}
            </Button>
          )}
          {sim.url && (
            <Button asChild variant={sim.kind === "link" ? "default" : "outline"}>
              <a href={sim.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink /> {sim.kind === "link" ? t("Fungua simulation") : t("Tab mpya")}
              </a>
            </Button>
          )}
        </div>
      </header>

      <div ref={stageRef} className={cn("mt-6", full && "overflow-auto bg-background p-4")}>
        {full && (
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="font-display text-lg font-semibold">{txt.title}</p>
            <Button variant="outline" size="sm" onClick={toggleFull}>
              <Minimize2 /> {t("Toka skrini nzima")}
            </Button>
          </div>
        )}
        {Builtin ? (
          <Suspense
            fallback={
              <div className="flex h-96 items-center justify-center rounded-3xl border border-border bg-card text-sm text-muted-foreground shadow-card">
                {t("Inapakia simulation...")}
              </div>
            }
          >
            <Builtin onGoal={onGoal} />
          </Suspense>
        ) : sim.kind === "embed" && sim.url ? (
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <iframe
              src={sim.url}
              title={txt.title}
              className={cn(
                "block w-full bg-white",
                full ? "h-[calc(100vh-6rem)]" : "h-[70vh] min-h-[480px]",
              )}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-pointer-lock allow-downloads"
              allow="fullscreen; clipboard-write"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <p className="flex flex-wrap items-center gap-2 border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
              <MonitorPlay className="h-3.5 w-3.5 text-primary" aria-hidden />
              {t("Inaonyeshwa kutoka")} {host}.{" "}
              {t("Kama haifunguki hapa, tumia kitufe cha Tab mpya.")}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-card md:grid-cols-[auto_1fr] md:items-center md:p-10">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ExternalLink className="h-7 w-7" aria-hidden />
            </span>
            <div>
              <p className="font-display text-xl font-semibold">
                {t("Simulation hii inafunguka kwenye tovuti yake")}
              </p>
              <p className="mt-1 text-muted-foreground">
                {t(
                  "Fungua kwenye tab mpya, kisha rudi hapa kufuatilia hatua na kuandika notes zako.",
                )}{" "}
                {host && `(${host})`}
              </p>
              {sim.url && (
                <Button asChild className="mt-5">
                  <a href={sim.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink /> {t("Fungua simulation")}
                  </a>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Workspace: goals, steps, notes */}
      <section className="mt-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {t("Eneo la kazi")}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold">
              {t("Malengo, hatua na notes zako")}
            </h2>
          </div>
          {totalTasks > 0 && (
            <div className="flex items-center gap-3">
              <div className="w-48">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{t("Maendeleo")}</span>
                  <span className="tabular-nums">{pct}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={reset} title={t("Anza upya")}>
                <RotateCcw /> {t("Anza upya")}
              </Button>
            </div>
          )}
        </div>
        <div className={cn("grid gap-4", goals.length ? "lg:grid-cols-3" : "lg:grid-cols-2")}>
          {goals.length > 0 && (
            <Panel icon={Trophy} title={t("Malengo")} badge={`${doneGoals}/${goals.length}`}>
              <p className="mb-3 text-xs text-muted-foreground">
                {t("Yanajitiki yenyewe ukiyafikia kwenye simulation.")}
              </p>
              <ul className="space-y-2">
                {goals.map((g) => {
                  const done = progress.goals.includes(g.id);
                  return (
                    <li
                      key={g.id}
                      className={cn(
                        "flex gap-2.5 rounded-xl p-2 text-sm",
                        done && "bg-emerald-500/10",
                      )}
                    >
                      {done ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden
                        />
                      ) : (
                        <Circle
                          className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground"
                          aria-hidden
                        />
                      )}
                      <span className={cn(done && "font-medium")}>{g.label[en ? 1 : 0]}</span>
                    </li>
                  );
                })}
              </ul>
              {doneGoals === goals.length && (
                <p className="mt-3 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">
                  🎉 {t("Hongera! Umekamilisha malengo yote.")}
                </p>
              )}
            </Panel>
          )}
          <Panel
            icon={ListChecks}
            title={t("Hatua za kufuata")}
            badge={
              txt.steps.length
                ? `${progress.steps.filter((i) => i < txt.steps.length).length}/${txt.steps.length}`
                : undefined
            }
          >
            {txt.steps.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {t(
                  "Simulation hii haina hatua zilizoandikwa bado. Andika mpango wako kwenye notes.",
                )}
              </p>
            ) : (
              <ol className="space-y-2">
                {txt.steps.map((step, i) => {
                  const done = progress.steps.includes(i);
                  return (
                    <li key={i}>
                      <button
                        type="button"
                        onClick={() => toggleStep(i)}
                        aria-pressed={done}
                        className={cn(
                          "flex w-full gap-2.5 rounded-xl p-2 text-left text-sm transition-colors hover:bg-secondary/60",
                          done && "text-muted-foreground line-through decoration-primary/50",
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[11px] font-bold",
                            done
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border",
                          )}
                        >
                          {done ? "✓" : i + 1}
                        </span>
                        <span>{step}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </Panel>
          <Panel icon={NotebookPen} title={t("Notes zangu")}>
            <textarea
              value={progress.notes}
              onChange={(e) => setNotes(e.target.value.slice(0, 4000))}
              placeholder={t("Andika ulichogundua: thamani ulizotumia, matokeo, maswali...")}
              className="min-h-40 w-full resize-y rounded-xl border border-input bg-background p-3 text-sm"
            />
            <p className="mt-1.5 text-xs text-muted-foreground">
              {t("Zinajihifadhi zenyewe kwenye kivinjari hiki.")}
            </p>
          </Panel>
        </div>
      </section>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <InfoCard icon={UserRound} label={t("Imetengenezwa na")}>
          {sim.credit ? (
            sim.credit_url ? (
              <a
                href={sim.credit_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {sim.credit}
              </a>
            ) : (
              sim.credit
            )
          ) : sim.kind === "builtin" ? (
            "SwiftTech Tz"
          ) : (
            (host ?? "—")
          )}
        </InfoCard>
        <InfoCard icon={ShieldCheck} label={t("Imeongezwa na")}>
          {sim.submitter_name}
        </InfoCard>
        <InfoCard icon={GraduationCap} label={t("Kozi inayohusiana")}>
          {course ? (
            <Link
              to="/academy/$slug"
              params={{ slug: course.slug }}
              className="text-primary hover:underline"
            >
              {courseText(course, language).title}
            </Link>
          ) : (
            t("Kozi zote")
          )}
        </InfoCard>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold">{t("Simulations zinazofanana")}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((s) => (
              <li key={s.id}>
                <Link
                  to="/simulations/$simId"
                  params={{ simId: simKey(s) }}
                  className="card-lift block rounded-2xl border border-border bg-card p-4"
                >
                  <p className="font-semibold">{simText(s, language).title}</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {s.credit ?? hostOf(s.url) ?? "SwiftTech Tz"}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Panel({
  icon: Icon,
  title,
  badge,
  children,
}: {
  icon: typeof Trophy;
  title: string;
  badge?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 font-display font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-4 w-4" aria-hidden />
          </span>
          {title}
        </h3>
        {badge && (
          <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold tabular-nums">
            {badge}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

function InfoCard({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof UserRound;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="mt-0.5 truncate font-medium">{children}</p>
      </div>
    </div>
  );
}
