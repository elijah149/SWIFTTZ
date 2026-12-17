import { photos, type SitePhoto } from "@/lib/photography";
import { useI18n } from "@/lib/i18n";

const PRODUCT_KEYS = [
  "arduino",
  "esp32",
  "ultrasonic",
  "resistors",
  "multimeter",
  "breadboardCircuit",
  "router",
  "solderingStation",
  "lcd",
  "capacitors",
  "motors",
  "oscilloscope",
  "jumperWires",
  "potentiometer",
] as const;

/** Endless, slowly scrolling strip of product photos (pauses on hover). */
export function PhotoMarquee() {
  const { t } = useI18n();
  const all = photos as unknown as Record<string, SitePhoto | undefined>;
  const items = PRODUCT_KEYS.map((key) => all[key]).filter((p): p is SitePhoto => Boolean(p?.src));
  if (items.length === 0) return null;
  const loop = [...items, ...items];

  return (
    <div className="marquee group relative overflow-hidden py-2" aria-label={t("Picha za vifaa")}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-background to-transparent" />
      <ul className="animate-marquee flex w-max gap-4 group-hover:[animation-play-state:paused]">
        {loop.map((photo, i) => (
          <li
            key={`${photo.src}-${i}`}
            aria-hidden={i >= items.length}
            className="glow-frame group/tile h-36 w-48 shrink-0 overflow-hidden rounded-2xl border border-border bg-secondary shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md sm:h-40 sm:w-56"
          >
            <img
              src={photo.src}
              alt={i < items.length ? t(photo.alt) : ""}
              loading="lazy"
              className="h-full w-full object-cover transition-[scale] duration-500 group-hover/tile:scale-110"
              onError={(e) => {
                e.currentTarget.parentElement?.classList.add("hidden");
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
