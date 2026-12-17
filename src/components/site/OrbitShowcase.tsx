import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { delayStyle } from "./Reveal";

export type OrbitItem = { id: string; label: string; icon: LucideIcon; colors: [string, string] };

/**
 * Items orbit slowly around a centre badge. Each item counter-rotates so its
 * text stays upright; hovering the orbit pauses it. Hidden below `lg`.
 */
export function OrbitShowcase({
  items,
  center,
  label,
  radius = 172,
  size = 460,
}: {
  items: OrbitItem[];
  center: ReactNode;
  label: string;
  radius?: number;
  size?: number;
}) {
  if (items.length === 0) return null;
  const ringInset = size / 2 - radius;
  return (
    <div
      className="orbit animate-fade-up relative mx-auto hidden lg:block"
      style={{ ...delayStyle(150), width: size, height: size }}
    >
      <div
        className="absolute rounded-full border border-dashed border-primary/30"
        style={{ inset: ringInset }}
        aria-hidden
      />
      <div
        className="absolute rounded-full border border-ink-foreground/10"
        style={{ inset: ringInset + 60 }}
        aria-hidden
      />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className="animate-ping-slow absolute inset-0 rounded-full bg-primary/40"
          aria-hidden
        />
        <div
          className="animate-glow absolute -inset-8 rounded-full bg-primary/30 blur-2xl"
          aria-hidden
        />
        <div className="relative">{center}</div>
      </div>

      <ul className="orbit-ring absolute inset-0" aria-label={label}>
        {items.map((item, i) => {
          const Icon = item.icon;
          const angle = (360 / items.length) * i - 90;
          return (
            <li
              key={item.id}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `rotate(${angle}deg) translateX(${radius}px) rotate(${-angle}deg)`,
              }}
            >
              <div className="orbit-counter -translate-x-1/2 -translate-y-1/2">
                <div
                  className="flex w-[150px] flex-col items-center gap-2 rounded-2xl px-3 py-3 text-center text-white shadow-xl ring-1 ring-white/15 transition-transform duration-300 hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${item.colors[0]}, ${item.colors[1]})`,
                  }}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-[12.5px] font-semibold leading-tight [hyphens:auto] [overflow-wrap:break-word]">
                    {item.label}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Round badge for the centre of an orbit. */
export function OrbitCenter({
  icon: Icon,
  value,
  caption,
}: {
  icon: LucideIcon;
  value: ReactNode;
  caption: string;
}) {
  return (
    <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-linear-to-br from-primary to-[#0f5b4a] text-primary-foreground shadow-2xl ring-4 ring-white/10">
      <Icon className="h-9 w-9" aria-hidden />
      <span className="mt-1 font-display text-2xl font-bold leading-none">{value}</span>
      <span className="text-[11px] font-semibold uppercase tracking-widest opacity-85">
        {caption}
      </span>
    </div>
  );
}
