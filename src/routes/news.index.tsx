import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Newspaper } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { NewsCard } from "@/components/news/NewsParts";
import { photos } from "@/lib/photography";
import { tStatic, useI18n } from "@/lib/i18n";
import { NEWS_CATEGORIES, usePublishedNews } from "@/lib/news";
import type { NewsCategory } from "@/lib/db";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/news/")({
  head: () => ({
    meta: [
      { title: tStatic("Habari na Matukio — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "Habari mpya, matukio, matangazo na mafanikio ya wanafunzi wa SwiftTech Tz, pamoja na picha na video.",
        ),
      },
      { property: "og:title", content: tStatic("Habari na Matukio — SwiftTech Tz") },
      { property: "og:type", content: "website" },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const { t } = useI18n();
  const { rows, loading } = usePublishedNews();
  const [category, setCategory] = useState<"all" | NewsCategory>("all");

  const list = useMemo(
    () => (category === "all" ? rows : rows.filter((r) => r.category === category)),
    [rows, category],
  );
  const [lead, ...rest] = list;
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows.length };
    for (const r of rows) c[r.category] = (c[r.category] ?? 0) + 1;
    return c;
  }, [rows]);

  return (
    <>
      <PageHero
        photo={photos.studentsElectronicsLab}
        eyebrow={t("Habari na Matukio")}
        title={t("Yanayojiri SwiftTech Tz.")}
        fade
      >
        {t(
          "Habari mpya, matukio yajayo, matangazo na mafanikio ya wanafunzi wetu — pamoja na picha na video.",
        )}
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <div
          className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]"
          role="tablist"
          aria-label={t("Aina ya habari")}
        >
          {(
            [{ value: "all", label: "Zote" }, ...NEWS_CATEGORIES] as {
              value: "all" | NewsCategory;
              label: string;
            }[]
          ).map((c) => (
            <button
              key={c.value}
              type="button"
              role="tab"
              aria-selected={category === c.value}
              onClick={() => setCategory(c.value)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium ring-1 transition-colors",
                category === c.value
                  ? "bg-primary text-primary-foreground ring-primary"
                  : "bg-card text-muted-foreground ring-border hover:text-foreground",
              )}
            >
              {t(c.label)}
              {(counts[c.value] ?? 0) > 0 && (
                <span className="ml-1.5 opacity-70">{counts[c.value]}</span>
              )}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className={cn(
                  "animate-pulse rounded-3xl border border-border bg-card",
                  i === 0 ? "h-96 sm:col-span-2 lg:col-span-3" : "h-80",
                )}
              />
            ))}
          </div>
        ) : !lead ? (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Newspaper className="h-7 w-7" />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold">
              {rows.length === 0
                ? t("Habari zinakuja hivi karibuni")
                : t("Hakuna habari za aina hii")}
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              {rows.length === 0
                ? t("Rudi tena kuona matukio, matangazo na mafanikio ya wanafunzi.")
                : t("Chagua aina nyingine ya habari.")}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <Reveal>
              <NewsCard row={lead} big />
            </Reveal>
            {rest.length > 0 && (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((row, i) => (
                  <Reveal as="li" key={row.id} delay={(i % 3) * 80}>
                    <NewsCard row={row} />
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>
    </>
  );
}
