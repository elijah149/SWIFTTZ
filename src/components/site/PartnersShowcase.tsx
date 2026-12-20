import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { Handshake } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Partner = {
  name: string;
  tagline: string;
  logo: string;
  /** Brand colour used for the moving border and glow. */
  accent: string;
  wide?: boolean;
};

export const partners: Partner[] = [
  {
    name: "Inua Bridge",
    tagline: "Growth Network",
    logo: "/partners/inua-bridge.png",
    accent: "#7c4dff",
    wide: true,
  },
  {
    name: "Genie",
    tagline: "For the New World",
    logo: "/partners/genie.png",
    accent: "#6b8e23",
  },
  {
    name: "Kacy Technologies Solutions",
    tagline: "Secure. Connect. Protect.",
    logo: "/partners/kacy-technologies.png",
    accent: "#f5a400",
  },
];

/** Partner logos on white tiles framed by a slowly turning glow in each brand's colour. */
export function PartnersShowcase() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-ink-foreground sm:py-20">
      {/* Soft colour fields from the partners' brands. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#7c4dff]/25 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#6b8e23]/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#f5a400]/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.07)_1px,transparent_0)] [background-size:22px_22px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Handshake className="h-3.5 w-3.5" /> {t("Washirika Wetu")}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {t("Tunajenga pamoja na washirika wanaoaminika.")}
          </h2>
          <p className="mt-3 text-ink-foreground/70">
            {t(
              "Mashirika haya yanashirikiana nasi kuwafikishia wanafunzi na wateja teknolojia, ujuzi na fursa.",
            )}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p, i) => (
            <Reveal
              as="li"
              key={p.name}
              delay={i * 110}
              className={cn(p.wide && "sm:col-span-2 lg:col-span-1")}
            >
              <figure
                className="group relative h-full overflow-hidden rounded-[1.75rem] p-[2px] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_var(--accent)]"
                style={{ "--accent": p.accent } as CSSProperties}
              >
                {/* Turning border */}
                <span
                  aria-hidden
                  className="absolute -inset-[60%] animate-[spin_7s_linear_infinite] motion-reduce:animate-none"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0deg, var(--accent) 70deg, transparent 140deg, transparent 220deg, var(--accent) 290deg, transparent 360deg)",
                    animationDelay: `${i * -2.3}s`,
                  }}
                />
                <span
                  aria-hidden
                  className="absolute inset-[2px] rounded-[calc(1.75rem-2px)] bg-ink"
                />

                <div className="relative flex h-full flex-col rounded-[calc(1.75rem-2px)] bg-white/[0.03] p-3">
                  <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-2xl bg-white px-6 py-4 shadow-inner sm:h-48 sm:py-5">
                    {/* Shine sweep on hover */}
                    <span
                      aria-hidden
                      className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                    />
                    <img
                      src={p.logo}
                      alt={`${p.name} — ${p.tagline}`}
                      loading="lazy"
                      decoding="async"
                      className="relative max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="flex items-center gap-3 px-2 pb-1 pt-4">
                    <span
                      aria-hidden
                      className="h-9 w-1.5 rounded-full shadow-[0_0_18px_var(--accent)]"
                      style={{ background: p.accent }}
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-display text-lg font-semibold">
                        {p.name}
                      </span>
                      <span className="block text-sm text-ink-foreground/65">{p.tagline}</span>
                    </span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          ))}
        </ul>

        <p className="mt-10 text-center text-sm text-ink-foreground/60">
          {t("Ungependa kushirikiana nasi?")}{" "}
          <Link to="/contact" className="font-semibold text-primary hover:underline">
            {t("Wasiliana nasi")}
          </Link>
        </p>
      </div>
    </section>
  );
}
