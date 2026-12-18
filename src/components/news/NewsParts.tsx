import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Image as ImageIcon,
  MapPin,
  Newspaper,
  Play,
  X,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { ContentImage, NewsRow, NewsVideo } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { markdownText } from "@/lib/markdown";
import {
  categoryLabel,
  localizeNews,
  mediaUrl,
  newsDate,
  readingMinutes,
  videoEmbed,
  videoThumb,
} from "@/lib/news";
import { cn } from "@/lib/utils";

const CATEGORY_TONE: Record<string, string> = {
  habari: "bg-primary text-primary-foreground",
  matukio: "bg-sky-600 text-white",
  matangazo: "bg-amber-500 text-black",
  mafanikio: "bg-violet-600 text-white",
};

export function CategoryPill({ value, className }: { value: string; className?: string }) {
  const { t } = useI18n();
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide shadow-sm",
        CATEGORY_TONE[value] ?? CATEGORY_TONE["habari"],
        className,
      )}
    >
      {t(categoryLabel(value))}
    </span>
  );
}

/** Cover image of a post: the chosen cover, else first photo, else a YouTube thumbnail. */
export function NewsCover({
  row,
  className,
  eager,
}: {
  row: NewsRow;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const path = row.cover_image ?? row.images[0]?.path ?? null;
  const thumb = !path ? row.videos.map(videoThumb).find(Boolean) : null;
  const src = failed ? null : path ? mediaUrl(path) : thumb;
  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)}>
      {src ? (
        <img
          src={src}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/25 via-primary/10 to-transparent">
          <Newspaper className="h-10 w-10 text-primary/60" aria-hidden />
        </div>
      )}
      {row.videos.length > 0 && (
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-1 text-xs font-semibold text-white backdrop-blur">
          <Play className="h-3 w-3 fill-white" /> {row.videos.length}
        </span>
      )}
    </div>
  );
}

export function NewsMeta({ row, className }: { row: NewsRow; className?: string }) {
  const { t, language } = useI18n();
  const text = localizeNews(row, language);
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground",
        className,
      )}
    >
      <span className="inline-flex items-center gap-1">
        <CalendarDays className="h-3.5 w-3.5" />
        {formatDate(newsDate(row), language)}
      </span>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3.5 w-3.5" />
        {readingMinutes(markdownText(text.body))} {t("dk kusoma")}
      </span>
      {row.images.length > 1 && (
        <span className="inline-flex items-center gap-1">
          <ImageIcon className="h-3.5 w-3.5" /> {row.images.length}
        </span>
      )}
      {row.videos.length > 0 && (
        <span className="inline-flex items-center gap-1">
          <Film className="h-3.5 w-3.5" /> {row.videos.length}
        </span>
      )}
    </p>
  );
}

export function NewsCard({ row, big }: { row: NewsRow; big?: boolean }) {
  const { t, language } = useI18n();
  const text = localizeNews(row, language);
  return (
    <Link
      to="/news/$slug"
      params={{ slug: row.slug }}
      className={cn(
        "card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card hover:border-primary/50",
        big && "lg:grid lg:grid-cols-[1.25fr_1fr]",
      )}
    >
      <div className="relative">
        <NewsCover
          row={row}
          eager={Boolean(big)}
          className={cn(big ? "aspect-[16/9] lg:aspect-auto lg:h-full" : "aspect-[16/10]")}
        />
        <CategoryPill value={row.category} className="absolute left-3 top-3" />
      </div>
      <div className={cn("flex flex-1 flex-col p-5", big && "lg:justify-center lg:p-8")}>
        <NewsMeta row={row} />
        <h3
          className={cn(
            "mt-2 font-display font-bold leading-snug group-hover:text-primary",
            big ? "text-2xl sm:text-3xl" : "line-clamp-3 text-lg",
          )}
        >
          {text.title}
        </h3>
        {text.summary && (
          <p
            className={cn(
              "mt-2 text-sm text-muted-foreground",
              big ? "line-clamp-4 sm:text-base" : "line-clamp-3",
            )}
          >
            {text.summary}
          </p>
        )}
        {row.category === "matukio" && (row.event_date || row.location) && (
          <EventLine row={row} className="mt-3" />
        )}
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary">
          {t("Soma zaidi")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function EventLine({ row, className }: { row: NewsRow; className?: string }) {
  const { language } = useI18n();
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-sky-700 dark:text-sky-300",
        className,
      )}
    >
      {row.event_date && (
        <span className="inline-flex items-center gap-1">
          <CalendarDays className="h-4 w-4" />
          {formatDate(row.event_date, language)}
        </span>
      )}
      {row.location && (
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-4 w-4" />
          {row.location}
        </span>
      )}
    </p>
  );
}

/** One video: uploaded file in <video>, YouTube/Vimeo in a lazy iframe. */
export function VideoBlock({ video }: { video: NewsVideo }) {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const title = video.title || t("Video");

  if (video.kind === "upload") {
    return (
      <figure className="space-y-2">
        <video
          src={mediaUrl(video.path)}
          controls
          playsInline
          preload="metadata"
          className="aspect-video w-full rounded-2xl bg-black"
        />
        {video.title && (
          <figcaption className="text-sm text-muted-foreground">{video.title}</figcaption>
        )}
      </figure>
    );
  }

  const embed = videoEmbed(video.url);
  if (!embed) return null;
  if (embed.type === "file") {
    return (
      <figure className="space-y-2">
        <video
          src={embed.src}
          controls
          playsInline
          preload="metadata"
          className="aspect-video w-full rounded-2xl bg-black"
        />
        {video.title && (
          <figcaption className="text-sm text-muted-foreground">{video.title}</figcaption>
        )}
      </figure>
    );
  }

  // Load the player only when asked: faster pages and no tracking before a click.
  const thumb = videoThumb(video);
  return (
    <figure className="space-y-2">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
        {playing ? (
          <iframe
            src={`${embed.src}${embed.src.includes("?") ? "&" : "?"}autoplay=1`}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex items-center justify-center"
            aria-label={`${t("Cheza video")}: ${title}`}
          >
            {thumb && (
              <img
                src={thumb}
                alt=""
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
              />
            )}
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl ring-8 ring-white/20 transition-transform group-hover:scale-110">
              <Play className="ml-1 h-7 w-7 fill-current" />
            </span>
          </button>
        )}
      </div>
      {video.title && (
        <figcaption className="text-sm text-muted-foreground">{video.title}</figcaption>
      )}
    </figure>
  );
}

/** Photo grid with a full-screen viewer. */
export function NewsGallery({ images, title }: { images: ContentImage[]; title: string }) {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  if (images.length === 0) return null;
  const go = (dir: 1 | -1) =>
    setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length));

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.path} className={cn(images.length === 1 && "col-span-2 sm:col-span-3")}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group block w-full overflow-hidden rounded-xl"
              aria-label={`${t("Fungua picha")} ${i + 1}`}
            >
              <img
                src={mediaUrl(img.path)}
                alt={img.alt || title}
                loading="lazy"
                className={cn(
                  "w-full object-cover transition-transform duration-500 group-hover:scale-105",
                  images.length === 1 ? "aspect-[16/9]" : "aspect-square",
                )}
              />
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent
          className="max-w-[min(96vw,1100px)] border-none bg-black/95 p-0 text-white sm:rounded-2xl [&>button]:hidden"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <DialogTitle className="sr-only">{title}</DialogTitle>
          {open !== null && images[open] && (
            <div className="relative">
              <img
                src={mediaUrl(images[open].path)}
                alt={images[open].alt || title}
                className="max-h-[82vh] w-full object-contain"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/80 to-transparent p-3 text-sm">
                <span>
                  {open + 1} / {images.length}
                  {images[open].alt ? ` · ${images[open].alt}` : ""}
                </span>
              </div>
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white/30"
                    aria-label={t("Picha iliyopita")}
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white/30"
                    aria-label={t("Picha inayofuata")}
                  >
                    <ChevronRight />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white/30"
                aria-label={t("Funga")}
              >
                <X />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
