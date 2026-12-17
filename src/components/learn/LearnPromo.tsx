import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenText, CheckCircle2, FlaskConical, ListChecks } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { allLessons, labCount } from "@/lib/learn";
import { readLearnSummary } from "@/lib/learn/progress";
import { LEVEL_META, pick, type LearnCourse } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

/** Course-page card that invites the learner into the interactive notes. */
export function LearnPromo({ course }: { course: LearnCourse }) {
  const { t, language } = useI18n();
  const lessons = allLessons(course);
  const [done, setDone] = useState(0);
  useEffect(() => setDone(readLearnSummary(course.slug).lessons), [course.slug]);

  return (
    <section className="overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card to-card">
      <div className="grid gap-6 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            <BookOpenText className="size-3.5" /> {t("Notes za kozi + Jaribu mwenyewe")}
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight">
            {t("Kutoka mwanzo hadi mtaalamu: soma, kisha jaribu papo hapo")}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {t(
              "Kila somo lina maelezo ya kina, hatua kwa hatua, mifano halisi, makosa ya kuepuka, zoezi la kujaribu ndani ya tovuti, na maswali ya kujipima.",
            )}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1">
              <BookOpenText className="size-4 text-primary" /> {lessons.length} {t("masomo")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1">
              <FlaskConical className="size-4 text-primary" /> {labCount(course)}{" "}
              {t("mazoezi ya kujaribu")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1">
              <ListChecks className="size-4 text-primary" />{" "}
              {lessons.reduce((a, x) => a + x.quiz.length, 0)} {t("maswali ya kujipima")}
            </span>
            {done > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                <CheckCircle2 className="size-4" /> {done}/{lessons.length} {t("umekamilisha")}
              </span>
            )}
          </div>
        </div>
        <Button asChild size="lg" className="shadow-lg shadow-primary/25">
          <Link to="/learn/$course" params={{ course: course.slug }}>
            {done > 0 ? t("Endelea kusoma") : t("Anza kusoma")} <ArrowRight />
          </Link>
        </Button>
      </div>
      <ol className="grid gap-px border-t bg-border sm:grid-cols-2">
        {course.chapters.map((ch, i) => (
          <li key={i} className="bg-card px-6 py-4 sm:[&:last-child:nth-child(odd)]:col-span-2">
            <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <span>
                {t("Sehemu")} {i + 1}: {pick(ch.title, language)}
              </span>
              {ch.level && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] normal-case tracking-normal",
                    LEVEL_META[ch.level].cls,
                  )}
                >
                  {t(LEVEL_META[ch.level].label)}
                </span>
              )}
            </p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {ch.lessons.map((x) => (
                <li key={x.id} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-primary/60" />
                  {pick(x.title, language)}
                  {x.lab && <FlaskConical className="size-3.5 text-primary/70" />}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
