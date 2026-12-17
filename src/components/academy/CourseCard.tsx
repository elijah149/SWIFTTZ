import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, FlaskConical } from "lucide-react";
import { Cover, StatusPill } from "@/components/academy/Cover";
import { Reveal } from "@/components/site/Reveal";
import {
  COURSE_AVAILABILITY,
  courseCover,
  courseText,
  iconFor,
  levelLabel,
  themeFor,
} from "@/lib/academy";
import type { CourseCategoryRow, CourseRow } from "@/lib/db";
import { useI18n } from "@/lib/i18n";
import { hasLearn } from "@/lib/learn/slugs";
import { cn } from "@/lib/utils";

export function CourseCard({
  course,
  category,
  delay = 0,
}: {
  course: CourseRow;
  category: CourseCategoryRow | undefined;
  delay?: number;
}) {
  const { t, language } = useI18n();
  const text = courseText(course, language);
  const categoryName = category ? t(category.name) : null;
  const status = COURSE_AVAILABILITY[course.availability] ?? COURSE_AVAILABILITY.coming_soon;
  const Icon = iconFor(category?.icon ?? course.icon);
  return (
    <Reveal as="li" delay={delay} className="h-full">
      <Link
        to="/academy/$slug"
        params={{ slug: course.slug }}
        className="card-lift group flex h-full flex-col rounded-2xl border border-border bg-card p-3 shadow-card hover:border-primary/50"
      >
        <div className="relative">
          <Cover
            src={courseCover(course)}
            alt={text.title}
            icon={Icon}
            colors={themeFor(course.category)}
            label={category?.code ? `${category.code} · ${categoryName}` : categoryName}
            title={text.title}
            className="aspect-[16/10]"
          />
          <div className="absolute left-3 top-3">
            <StatusPill
              label={t(status.label)}
              className={cn(status.className, "bg-card/95 backdrop-blur")}
              dot={status.dot}
            />
          </div>
          {hasLearn(course.slug) && (
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground shadow">
              <FlaskConical className="h-3 w-3" aria-hidden /> {t("Notes + Jaribu")}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <Icon className="h-3.5 w-3.5" aria-hidden />
            {categoryName ?? t("Kozi")}
          </p>
          <h3 className="mt-2 font-display text-lg font-semibold leading-snug group-hover:text-primary">
            {text.title}
          </h3>
          {text.summary && (
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{text.summary}</p>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-4 text-xs">
            <span className="rounded-full bg-secondary px-2.5 py-1 font-medium">
              {t(levelLabel(course.level))}
            </span>
            {text.duration && (
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3.5 w-3.5" aria-hidden /> {text.duration}
              </span>
            )}
            <ArrowRight className="ml-auto h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
