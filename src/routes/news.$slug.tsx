import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, Film, Image as ImageIcon, Link2, Newspaper, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CategoryPill,
  EventLine,
  NewsCard,
  NewsCover,
  NewsGallery,
  NewsMeta,
  VideoBlock,
} from "@/components/news/NewsParts";
import { SimpleMarkdown } from "@/components/site/SimpleMarkdown";
import { tStatic, useI18n } from "@/lib/i18n";
import { localizeNews, useNewsPost, usePublishedNews } from "@/lib/news";
import { useRoles } from "@/lib/auth-roles";

export const Route = createFileRoute("/news/$slug")({
  head: () => ({ meta: [{ title: tStatic("Habari — SwiftTech Tz") }] }),
  component: NewsStoryPage,
});

function NewsStoryPage() {
  const { slug } = Route.useParams();
  const { t, language } = useI18n();
  const { row, loading } = useNewsPost(slug);
  const { rows: others } = usePublishedNews(7);
  const { isAdmin, isStaff } = useRoles();
  const [copied, setCopied] = useState(false);

  const text = row ? localizeNews(row, language) : null;

  useEffect(() => {
    if (text?.title) document.title = `${text.title} — SwiftTech Tz`;
  }, [text?.title]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl animate-pulse space-y-4 px-4 py-12">
        <div className="h-5 w-32 rounded bg-secondary" />
        <div className="h-10 w-full rounded bg-secondary" />
        <div className="aspect-video w-full rounded-3xl bg-secondary" />
        <div className="h-4 w-full rounded bg-secondary" />
        <div className="h-4 w-5/6 rounded bg-secondary" />
      </div>
    );
  }

  if (!row || !text) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Newspaper className="h-7 w-7" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold">{t("Habari haikupatikana")}</h1>
        <p className="mt-2 text-muted-foreground">{t("Huenda imeondolewa au kiungo si sahihi.")}</p>
        <Button asChild className="mt-6">
          <Link to="/news">
            <ArrowLeft /> {t("Rudi kwenye Habari")}
          </Link>
        </Button>
      </div>
    );
  }

  const url = typeof window !== "undefined" ? window.location.href : "";
  const more = others.filter((o) => o.id !== row.id).slice(0, 3);
  const isDraft = row.status !== "published";

  const share = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: text.title, text: text.summary ?? "", url });
        return;
      } catch {
        /* user closed the share sheet */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <article>
      <header className="mx-auto max-w-3xl px-4 pt-8 sm:pt-12">
        <Link
          to="/news"
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> {t("Habari zote")}
        </Link>
        {isDraft && (isAdmin || isStaff) && (
          <p className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm font-medium text-amber-800 dark:text-amber-200">
            {t("Hii ni rasimu: wageni hawaioni hadi uichapishe.")}
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <CategoryPill value={row.category} />
          <NewsMeta row={row} />
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {text.title}
        </h1>
        {text.summary && (
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {text.summary}
          </p>
        )}
        {row.category === "matukio" && (row.event_date || row.location) && (
          <div className="mt-5 rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">
              {t("Tukio")}
            </p>
            <EventLine row={row} className="mt-1 text-base" />
          </div>
        )}
      </header>

      {(row.cover_image || row.images.length > 0) && (
        <div className="mx-auto mt-8 max-w-5xl px-4">
          <NewsCover row={row} eager className="aspect-[16/9] rounded-3xl shadow-card" />
        </div>
      )}

      <div className="mx-auto max-w-3xl space-y-10 px-4 py-10">
        {text.body && <SimpleMarkdown source={text.body} />}

        {row.videos.length > 0 && (
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
              <Film className="h-6 w-6 text-primary" /> {t("Video")}
            </h2>
            <div className="space-y-6">
              {row.videos.map((v, i) => (
                <VideoBlock key={i} video={v} />
              ))}
            </div>
          </section>
        )}

        {row.images.length > 1 && (
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
              <ImageIcon className="h-6 w-6 text-primary" /> {t("Picha")}
              <span className="text-base font-normal text-muted-foreground">
                ({row.images.length})
              </span>
            </h2>
            <NewsGallery images={row.images} title={text.title} />
          </section>
        )}

        <div className="flex flex-wrap items-center gap-2 border-t border-border pt-6">
          <span className="mr-1 text-sm font-medium text-muted-foreground">{t("Shiriki")}:</span>
          <Button asChild size="sm" className="bg-[#25D366] text-white hover:bg-[#1ebe5a]">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${text.title} ${url}`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </Button>
          <Button size="sm" variant="outline" onClick={() => void share()}>
            {copied ? (
              <Check />
            ) : typeof navigator !== "undefined" && "share" in navigator ? (
              <Share2 />
            ) : (
              <Link2 />
            )}
            {copied ? t("Kiungo kimenakiliwa") : t("Shiriki kiungo")}
          </Button>
        </div>
      </div>

      {more.length > 0 && (
        <section className="bg-secondary/40 py-12">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-display text-2xl font-bold">{t("Habari nyingine")}</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((o) => (
                <li key={o.id}>
                  <NewsCard row={o} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
