import { delayStyle } from "@/components/site/Reveal";
import type { ReactNode } from "react";
import type { SitePhoto } from "@/lib/photography";
import { useI18n } from "@/lib/i18n";
import { PhotoCredit } from "./SiteImage";

export function PageHero({
  eyebrow,
  title,
  children,
  photo,
  fade = false,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  photo?: SitePhoto;
  /** Darken only behind the text so the photo stays visible on the right. */
  fade?: boolean;
}) {
  const { t } = useI18n();
  const people = photo?.framing === "people";
  return (
    <section
      className={`bg-hero relative overflow-hidden text-ink-foreground ${people ? "flex min-h-[420px] flex-col justify-end md:min-h-[460px]" : ""}`}
    >
      {photo ? (
        <>
          <img
            src={photo.src}
            alt={t(photo.alt)}
            width={photo.width}
            height={photo.height}
            fetchPriority="high"
            className={`absolute inset-0 h-full w-full object-cover ${people && !photo.focus ? "object-top" : ""} ${fade ? "animate-kenburns" : ""}`}
            style={photo.focus ? { objectPosition: photo.focus } : undefined}
          />
          <div
            className={`absolute inset-0 ${
              people
                ? "bg-linear-to-t from-ink via-ink/60 to-ink/15"
                : fade
                  ? "bg-linear-to-r from-ink via-ink/85 to-ink/35"
                  : "bg-ink/80"
            }`}
            aria-hidden
          />
        </>
      ) : (
        <div className="circuit-grid absolute inset-0 opacity-40" aria-hidden />
      )}
      <div
        className={`relative mx-auto w-full max-w-7xl px-4 ${people ? "pb-8 pt-24 md:pt-32" : fade ? "py-20 md:py-28" : "py-16 md:py-20"}`}
      >
        <p className="animate-fade-up text-sm font-semibold uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
        <h1
          className="animate-fade-up mt-3 max-w-3xl font-display text-4xl font-bold md:text-5xl"
          style={delayStyle(90)}
        >
          {title}
        </h1>
        {children && (
          <div
            className="animate-fade-up mt-4 max-w-2xl text-lg opacity-90"
            style={delayStyle(180)}
          >
            {children}
          </div>
        )}
      </div>
      {photo && (
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-3 text-ink-foreground/80">
          <PhotoCredit photo={photo} />
        </div>
      )}
    </section>
  );
}

export function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-primary/50 bg-secondary p-8 text-center">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-lg text-muted-foreground">{text}</p>
    </div>
  );
}
