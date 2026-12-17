import { useState, type ReactNode } from "react";
import { Camera } from "lucide-react";
import type { SitePhoto } from "@/lib/photography";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Product photo that fills its box edge to edge, with a slow zoom ("Ken Burns")
 * animation. Put inside an element with `group` class to get the hover zoom.
 */
export function ProductStage({
  photo,
  className = "aspect-[4/3]",
  delay = 0,
  children,
}: {
  photo: SitePhoto | undefined;
  className?: string;
  delay?: number;
  children?: ReactNode;
}) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-linear-to-br from-[#f1f3f2] to-[#e4ebe8] dark:from-[#1d3a3a] dark:to-[#122a2e]",
        className,
      )}
    >
      {photo && !failed && (
        <div
          className="animate-kenburns absolute inset-0"
          style={{ animationDelay: `${-delay * 3}s` }}
        >
          <img
            src={photo.src}
            alt={t(photo.alt)}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-[scale] duration-700 ease-out group-hover:scale-110"
          />
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/15 via-transparent to-black/5"
        aria-hidden
      />
      {children}
      <div className="card-shine" aria-hidden />
    </div>
  );
}

/**
 * Full-bleed photo (people, workshop scenes) with a fixed aspect ratio,
 * hover zoom, bottom gradient and an optional label laid over the photo.
 * The photo credit sits as a small tag in the corner instead of under it.
 */
export function PhotoCard({
  photo,
  className = "aspect-[16/10]",
  eyebrow,
  title,
  priority = false,
}: {
  photo: SitePhoto;
  className?: string;
  eyebrow?: string;
  title?: string;
  priority?: boolean;
}) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  return (
    <figure
      className={cn(
        "card-lift group relative isolate overflow-hidden rounded-3xl bg-ink shadow-card ring-1 ring-border",
        className,
      )}
    >
      {!failed && (
        <img
          src={photo.src}
          alt={t(photo.alt)}
          width={photo.width}
          height={photo.height}
          loading={priority ? "eager" : "lazy"}
          onError={() => setFailed(true)}
          className="zoom-on-hover absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"
        aria-hidden
      />
      <figcaption className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-medium text-white/85 backdrop-blur">
        <Camera className="h-3 w-3" aria-hidden />
        {photo.credit}
      </figcaption>
      {(eyebrow || title) && (
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/90">
              <span className="rounded-full bg-primary px-2.5 py-1">{eyebrow}</span>
            </p>
          )}
          {title && (
            <p className="mt-3 font-display text-xl font-bold leading-snug md:text-2xl">{title}</p>
          )}
        </div>
      )}
      <div className="card-shine" aria-hidden />
    </figure>
  );
}
