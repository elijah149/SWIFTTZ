import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  ChevronDown,
  Clock,
  Package,
  Send,
  XCircle,
} from "lucide-react";
import { categoryStock, type Category, type ItemStock, type StockProduct } from "@/lib/catalog";
import { itemPicture, type ItemPicture } from "@/lib/catalog-images";
import { BUCKETS } from "@/lib/db";
import { formatMoney } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { DbImage } from "@/components/site/DbImage";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const SOURCING_SERVICE = "components-equipment-sourcing";

/** How many items of a category are in stock, for the category card badge. */
export function stockSummary(category: Category, products: StockProduct[]) {
  const rows = categoryStock(category, products);
  return { inStock: rows.filter((r) => r.status === "in").length, total: rows.length };
}

export function StatusPill({ row, compact }: { row: ItemStock; compact?: boolean }) {
  const { t } = useI18n();
  const map = {
    in: {
      icon: CheckCircle2,
      label: t("Ipo stock"),
      cls: "bg-emerald-500/12 text-emerald-700 ring-emerald-500/30 dark:text-emerald-300",
    },
    out: {
      icon: XCircle,
      label: t("Imeisha"),
      cls: "bg-red-500/10 text-red-700 ring-red-500/30 dark:text-red-300",
    },
    order: {
      icon: Clock,
      label: t("Kwa oda"),
      cls: "bg-amber-500/12 text-amber-800 ring-amber-500/30 dark:text-amber-300",
    },
  }[row.status];
  const Icon = map.icon;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1",
        map.cls,
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {map.label}
      {!compact && row.status === "in" && row.quantity > 0 && (
        <span className="font-medium opacity-80">· {row.quantity}</span>
      )}
    </span>
  );
}

type Filter = "all" | "in";

export function CategoryStockSheet({
  category,
  products,
  uploads,
  onClose,
}: {
  category: Category | null;
  products: StockProduct[];
  /** Admin-uploaded item pictures (itemKey → storage path). */
  uploads: Map<string, string>;
  onClose: () => void;
}) {
  const { t, language } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const [openItem, setOpenItem] = useState<string | null>(null);
  const rows = useMemo(
    () => (category ? categoryStock(category, products) : []),
    [category, products],
  );
  const inStock = rows.filter((r) => r.status === "in").length;
  const shown = filter === "in" ? rows.filter((r) => r.status === "in") : rows;

  return (
    <Sheet
      open={category !== null}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
          setFilter("all");
          setOpenItem(null);
        }
      }}
    >
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 overflow-hidden p-0 sm:max-w-lg"
      >
        {category && (
          <>
            <SheetHeader className="space-y-3 border-b border-border bg-secondary/40 p-5 pr-12 text-left">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
                  <category.icon className="h-6 w-6" aria-hidden />
                </span>
                <div className="min-w-0">
                  <SheetTitle className="font-display text-xl">{t(category.name)}</SheetTitle>
                  <SheetDescription>
                    {inStock} / {rows.length} {t("aina zipo stock sasa")}
                  </SheetDescription>
                </div>
              </div>
              <div className="flex gap-2" role="tablist">
                {(
                  [
                    ["all", t("Zote"), rows.length],
                    ["in", t("Zilizopo stock"), inStock],
                  ] as const
                ).map(([key, label, count]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={filter === key}
                    onClick={() => setFilter(key)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition-colors",
                      filter === key
                        ? "bg-primary text-primary-foreground ring-primary"
                        : "bg-background text-muted-foreground ring-border hover:text-foreground",
                    )}
                  >
                    {label} <span className="opacity-70">({count})</span>
                  </button>
                ))}
              </div>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4">
              {shown.length === 0 ? (
                <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  <Boxes className="h-8 w-8 opacity-60" aria-hidden />
                  {t(
                    "Hakuna kifaa kilicho stock kwa sasa kwenye kundi hili. Tunaweza kukutafutia.",
                  )}
                </div>
              ) : (
                <ul className="space-y-2.5">
                  {shown.map((row) => {
                    const expanded = openItem === row.item;
                    const hasProducts = row.products.length > 0;
                    return (
                      <li
                        key={row.item}
                        className={cn(
                          "overflow-hidden rounded-2xl border bg-card transition-colors",
                          expanded ? "border-primary/50 shadow-sm" : "border-border",
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenItem(expanded ? null : row.item)}
                          aria-expanded={expanded}
                          className="flex w-full items-center gap-3 p-3 text-left"
                        >
                          <ItemThumb
                            picture={itemPicture(category.slug, row.item, uploads)}
                            icon={category.icon}
                            dim={row.status === "out"}
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold">{t(row.item)}</span>
                            <span className="block text-xs text-muted-foreground">
                              {hasProducts
                                ? `${row.products.length} ${t(row.products.length === 1 ? "bidhaa" : "bidhaa tofauti")}`
                                : t("Tunakutafutia kwa oda")}
                            </span>
                          </span>
                          <StatusPill row={row} />
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                              expanded && "rotate-180",
                            )}
                            aria-hidden
                          />
                        </button>

                        {expanded && (
                          <div className="space-y-2 border-t border-border bg-secondary/30 p-3">
                            {(() => {
                              const picture = itemPicture(category.slug, row.item, uploads);
                              return picture ? (
                                <div className="overflow-hidden rounded-xl bg-white ring-1 ring-border">
                                  <img
                                    src={picture.src}
                                    alt={t(row.item)}
                                    loading="lazy"
                                    className="mx-auto aspect-[4/3] max-h-64 w-full object-contain"
                                  />
                                </div>
                              ) : null;
                            })()}
                            {row.products.map((product) => (
                              <div
                                key={product.id}
                                className="flex items-center gap-3 rounded-xl bg-card p-2.5 ring-1 ring-border"
                              >
                                {product.cover_image ? (
                                  <DbImage
                                    bucket={BUCKETS.products}
                                    path={product.cover_image}
                                    alt={product.title}
                                    className="h-12 w-12 shrink-0 rounded-lg"
                                  />
                                ) : (
                                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <Package className="h-5 w-5" aria-hidden />
                                  </span>
                                )}
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-medium">{product.title}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {product.price !== null
                                      ? formatMoney(product.price, language)
                                      : t("Bei kwa ombi")}
                                  </p>
                                </div>
                                <span
                                  className={cn(
                                    "shrink-0 text-xs font-semibold",
                                    product.stock === 0
                                      ? "text-red-600 dark:text-red-300"
                                      : "text-emerald-700 dark:text-emerald-300",
                                  )}
                                >
                                  {product.stock === null
                                    ? t("Ipo")
                                    : product.stock === 0
                                      ? t("Imeisha")
                                      : `${product.stock} ${t("zipo")}`}
                                </span>
                              </div>
                            ))}
                            <p className="px-1 text-xs text-muted-foreground">
                              {row.status === "order"
                                ? t(
                                    "Hatuna stock ya kifaa hiki sasa, lakini tunakitafuta kutoka kwa wasambazaji. Tuma ombi upate bei na muda.",
                                  )
                                : row.status === "out"
                                  ? t("Kimeisha kwa sasa. Tuma ombi tukujulishe kikifika.")
                                  : t("Tuma ombi ukieleza idadi unayohitaji.")}
                            </p>
                            <Button asChild size="sm" className="w-full">
                              <Link
                                to="/services/$slug"
                                params={{ slug: SOURCING_SERVICE }}
                                hash="request"
                              >
                                <Send /> {t("Omba")} {t(row.item)}
                              </Link>
                            </Button>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="border-t border-border bg-background p-4">
              <Button asChild size="lg" className="w-full">
                <Link to="/services/$slug" params={{ slug: SOURCING_SERVICE }} hash="request">
                  {t("Tuma orodha yako")} <ArrowRight />
                </Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

/** Small square picture of an item; an icon tile when no picture exists yet. */
export function ItemThumb({
  picture,
  icon: Icon,
  dim,
  className,
}: {
  picture: ItemPicture;
  icon: Category["icon"];
  dim?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <span
      className={cn(
        "relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl ring-1 ring-border",
        picture && !failed ? "bg-white" : "bg-primary/10 text-primary",
        className,
      )}
    >
      {picture && !failed ? (
        <img
          src={picture.src}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className={cn("h-full w-full object-contain p-0.5", dim && "opacity-50 grayscale")}
        />
      ) : (
        <Icon className="h-6 w-6" aria-hidden />
      )}
    </span>
  );
}
