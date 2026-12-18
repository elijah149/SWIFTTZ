import type { Category } from "@/lib/catalog";
import { categoryPhotos } from "@/lib/photography";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { ProductStage } from "./PhotoCards";

/**
 * Bento-style category gallery: product photos float over a soft brand glow,
 * lift and tilt on hover, with the category name and items on a glass panel.
 */
export function CategoryGrid({
  list,
  onOpen,
  summary,
}: {
  list: Category[];
  /** When set, each card is a button that opens the category's item list. */
  onOpen?: (category: Category) => void;
  /** In-stock count per category slug, shown on the card. */
  summary?: Record<string, { inStock: number; total: number }>;
}) {
  const { t } = useI18n();
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((c, index) => {
        const photo = categoryPhotos[c.slug];
        const wide = index === 0 && list.length > 3;
        const shown = c.items.slice(0, wide ? 7 : 5);
        const more = c.items.length - shown.length;
        return (
          <Reveal
            as="li"
            key={c.slug}
            delay={(index % 3) * 90}
            className={cn(wide && "sm:col-span-2")}
          >
            <article
              className={cn(
                "card-lift group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card hover:border-primary/50",
                onOpen && "cursor-pointer focus-within:ring-2 focus-within:ring-primary/40",
              )}
              onClick={onOpen ? () => onOpen(c) : undefined}
            >
              <ProductStage
                photo={photo}
                className={wide ? "aspect-[16/8]" : "aspect-[4/3]"}
                delay={index * 0.8}
              >
                <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-card/90 text-primary shadow-md ring-1 ring-border backdrop-blur transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <c.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold shadow-sm ring-1 ring-border backdrop-blur">
                  {c.items.length} {t("aina")}
                </span>
              </ProductStage>

              {/* Info */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-semibold">
                  {onOpen ? (
                    <button
                      type="button"
                      className="text-left after:absolute after:inset-0 focus:outline-hidden"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpen(c);
                      }}
                    >
                      {t(c.name)}
                    </button>
                  ) : (
                    t(c.name)
                  )}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {shown.map((i) => (
                    <li
                      key={i}
                      className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground transition-colors group-hover:bg-primary/10"
                    >
                      {t(i)}
                    </li>
                  ))}
                  {more > 0 && (
                    <li className="rounded-full px-2 py-1 text-xs font-medium text-muted-foreground">
                      +{more}
                    </li>
                  )}
                </ul>
                {onOpen && (
                  <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-sm">
                    {summary?.[c.slug] ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-muted-foreground">
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full",
                            summary[c.slug]!.inStock > 0 ? "bg-emerald-500" : "bg-amber-500",
                          )}
                        />
                        {summary[c.slug]!.inStock}/{summary[c.slug]!.total} {t("zipo stock")}
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1 font-semibold text-primary">
                      {t("Angalia vifaa")}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
