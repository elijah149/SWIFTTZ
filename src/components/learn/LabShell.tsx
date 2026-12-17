import {
  CheckCircle2,
  Circle,
  Lightbulb,
  PlayCircle,
  RotateCcw,
  Wand2,
  XCircle,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { pick, type L } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

/**
 * The frame around every "Jaribu mwenyewe" lab: the task, the playground,
 * and a checklist that turns green when the learner presses "Angalia".
 */
export function LabShell({
  task,
  app,
  labels,
  results,
  onCheck,
  onReset,
  onSolve,
  hint,
  children,
}: {
  task: L;
  app: string;
  labels: L[];
  results: boolean[] | null;
  onCheck: () => void;
  onReset: () => void;
  onSolve?: (() => void) | undefined;
  hint: L;
  children: ReactNode;
}) {
  const { t, language } = useI18n();
  const [showHint, setShowHint] = useState(false);
  const passed = results !== null && results.every(Boolean);
  const done = results?.filter(Boolean).length ?? 0;

  return (
    <section
      className="overflow-hidden rounded-2xl border border-primary/25 bg-card shadow-sm"
      aria-label={t("Jaribu mwenyewe")}
    >
      <header className="flex flex-wrap items-center gap-3 border-b bg-primary/8 px-4 py-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
          <PlayCircle className="size-3.5" /> {t("Jaribu mwenyewe")}
        </span>
        <span className="text-xs font-medium text-muted-foreground">{app}</span>
      </header>
      <div className="border-b px-4 py-3 text-[15px] leading-relaxed">
        <span className="font-semibold">{t("Kazi")}: </span>
        {pick(task, language)}
      </div>

      <div className="bg-muted/30 p-3 sm:p-4">{children}</div>

      <div className="grid gap-4 border-t p-4 md:grid-cols-[minmax(0,1fr)_auto]">
        <ul className="space-y-1.5 text-sm">
          {labels.map((l, i) => {
            const ok = results?.[i];
            return (
              <li key={i} className="flex items-start gap-2">
                {results === null ? (
                  <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                ) : ok ? (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                )}
                <span className={cn(ok && "text-emerald-700 dark:text-emerald-400")}>
                  {pick(l, language)}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="flex flex-wrap items-start gap-2 md:justify-end">
          <Button onClick={onCheck}>
            <CheckCircle2 /> {t("Angalia jibu")}
          </Button>
          <Button variant="outline" onClick={() => setShowHint((v) => !v)}>
            <Lightbulb /> {t("Kidokezo")}
          </Button>
          {onSolve && (
            <Button variant="ghost" onClick={onSolve}>
              <Wand2 /> {t("Onyesha jibu")}
            </Button>
          )}
          <Button variant="ghost" onClick={onReset}>
            <RotateCcw /> {t("Anza upya")}
          </Button>
        </div>
      </div>

      {showHint && (
        <p className="mx-4 mb-4 rounded-lg border border-amber-300/60 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
          <Lightbulb className="mr-1.5 inline size-4" />
          {pick(hint, language)}
        </p>
      )}
      {results !== null && (
        <p
          role="status"
          className={cn(
            "mx-4 mb-4 rounded-lg px-3 py-2 text-sm font-medium",
            passed
              ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300"
              : "bg-muted text-muted-foreground",
          )}
        >
          {passed
            ? t("Hongera! Umekamilisha zoezi hili.")
            : `${t("Bado kidogo")}: ${done}/${labels.length} ${t("zimekamilika")}.`}
        </p>
      )}
    </section>
  );
}
