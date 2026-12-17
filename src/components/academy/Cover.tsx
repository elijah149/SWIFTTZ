import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Card/hero image. Shows the uploaded or built-in photo, otherwise a designed
 * gradient cover with the category icon (so every card still looks finished).
 */
export function Cover({
  src,
  alt,
  icon: Icon,
  colors,
  label,
  title,
  className,
  rounded = "rounded-xl",
  position,
  poster = false,
}: {
  src: string | null;
  alt: string;
  icon: LucideIcon;
  colors: [string, string];
  label?: string | null | undefined;
  /** Shown on the designed cover (poster style) when there is no photo. */
  title?: string | null | undefined;
  className?: string | undefined;
  rounded?: string;
  /** CSS object-position for the photo, e.g. "center 20%". */
  position?: string | undefined;
  /** Show the whole picture (posters with text) over a blurred copy of itself. */
  poster?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(src) && !failed;
  // Small, stable variation so neighbouring covers don't look identical.
  const angle = 120 + ([...alt].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 7) * 12;

  return (
    <div className={cn("relative overflow-hidden", rounded, className)}>
      {showPhoto && poster ? (
        <div className="group/poster absolute inset-0 bg-ink">
          <img
            src={src ?? undefined}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-2xl saturate-150"
          />
          <div
            className="absolute inset-0 bg-linear-to-b from-black/10 via-black/20 to-black/45"
            aria-hidden
          />
          <img
            src={src ?? undefined}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="relative mx-auto block h-full w-auto max-w-[92%] object-contain py-3 drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
      ) : showPhoto ? (
        <div className="zoom-on-hover absolute inset-0 bg-[#eef1f0]">
          <img
            src={src ?? undefined}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
            style={position ? { objectPosition: position } : undefined}
          />
        </div>
      ) : (
        <div
          className="zoom-on-hover absolute inset-0"
          style={{ background: `linear-gradient(${angle}deg, ${colors[0]}, ${colors[1]})` }}
          role="img"
          aria-label={alt}
        >
          <div className="circuit-grid absolute inset-0 opacity-20" aria-hidden />
          <div
            className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl"
            aria-hidden
          />
          <Icon
            className="absolute -bottom-8 -right-6 h-40 w-40 rotate-[-8deg] text-white/12"
            strokeWidth={1.25}
            aria-hidden
          />
          {title ? (
            <>
              <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div className="absolute inset-x-5 bottom-4">
                {label && (
                  <span className="block truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                    {label}
                  </span>
                )}
                <span className="mt-1 line-clamp-2 block font-display text-xl font-bold leading-tight text-white drop-shadow-sm md:text-2xl">
                  {title}
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white shadow-lg ring-1 ring-white/25 backdrop-blur-sm">
                  <Icon className="h-8 w-8" aria-hidden />
                </span>
              </div>
              {label && (
                <span className="absolute bottom-3 left-3 max-w-[75%] truncate text-xs font-semibold uppercase tracking-wider text-white/80">
                  {label}
                </span>
              )}
            </>
          )}
        </div>
      )}
      <div className="card-shine" aria-hidden />
    </div>
  );
}

export function StatusPill({
  label,
  className,
  dot,
}: {
  label: string;
  className: string;
  dot: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dot)} aria-hidden />
      {label}
    </span>
  );
}
