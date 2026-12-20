import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ExternalLink,
  ImagePlus,
  Loader2,
  Package,
  RefreshCw,
  RotateCcw,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdminPageHeader, EmptyState } from "@/components/admin/AdminUI";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ItemThumb, StatusPill } from "@/components/site/CategoryStock";
import { categories, categoryStock, type StockProduct } from "@/lib/catalog";
import { defaultItemPhoto, itemKey, itemPicture, useCatalogItemImages } from "@/lib/catalog-images";
import { BUCKETS, db, dbErrorMessage } from "@/lib/db";
import { deleteUploadedImage, uploadImage, validateImageFile } from "@/lib/image-upload";
import { tStatic, useI18n } from "@/lib/i18n";
import { usePublishedContent } from "@/lib/public-content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/equipment")({
  head: () => ({
    meta: [
      { title: tStatic("Picha za Vifaa — Admin — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminEquipmentPage,
});

const IMAGE_ERRORS: Record<string, string> = {
  type: "Tumia picha ya JPG, PNG au WEBP.",
  size: "Picha ni kubwa mno (kiwango cha juu MB 5).",
  read: "Imeshindwa kusoma picha hii.",
};

function AdminEquipmentPage() {
  const { t } = useI18n();
  const { uploads, ready, missing, reload } = useCatalogItemImages();
  const { rows: products } = usePublishedContent("products");
  const [active, setActive] = useState(categories[0]!.slug);
  const [busy, setBusy] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const target = useRef<{ category: string; item: string } | null>(null);

  const category = categories.find((c) => c.slug === active) ?? categories[0]!;
  const stock = useMemo(
    () => categoryStock(category, products as StockProduct[]),
    [category, products],
  );
  const withPicture = (slug: string) => {
    const c = categories.find((x) => x.slug === slug)!;
    return c.items.filter((item) => itemPicture(slug, item, uploads)).length;
  };

  const pick = (item: string) => {
    target.current = { category: category.slug, item };
    fileRef.current?.click();
  };

  const upload = async (file: File) => {
    const tgt = target.current;
    if (!tgt) return;
    const invalid = validateImageFile(file);
    if (invalid) {
      toast.error(t(IMAGE_ERRORS[invalid] ?? "Picha hii haikubaliki."));
      return;
    }
    const key = itemKey(tgt.category, tgt.item);
    setBusy(key);
    try {
      const path = await uploadImage(BUCKETS.products, file, `catalog/${tgt.category}`);
      const previous = uploads.get(key);
      const { error } = await db
        .from("catalog_item_images")
        .upsert(
          { category: tgt.category, item: tgt.item, image_path: path },
          { onConflict: "category,item" },
        );
      if (error) {
        await deleteUploadedImage(BUCKETS.products, path).catch(() => {});
        throw error;
      }
      if (previous) await deleteUploadedImage(BUCKETS.products, previous).catch(() => {});
      toast.success(`${t("Picha imewekwa")}: ${t(tgt.item)}`);
      await reload();
    } catch (e) {
      toast.error(dbErrorMessage(e, t("Imeshindwa kupakia picha.")));
    } finally {
      setBusy(null);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const reset = async (item: string) => {
    const key = itemKey(category.slug, item);
    const path = uploads.get(key);
    if (!path) return;
    setBusy(key);
    const { error } = await db
      .from("catalog_item_images")
      .delete()
      .eq("category", category.slug)
      .eq("item", item);
    if (error) {
      toast.error(dbErrorMessage(error, t("Imeshindwa kuondoa picha.")));
    } else {
      await deleteUploadedImage(BUCKETS.products, path).catch(() => {});
      toast.success(t("Picha imeondolewa."));
      await reload();
    }
    setBusy(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Picha za Vifaa")}
        description={t(
          "Weka picha ya kila kifaa cha Equipment Sourcing ili mteja aone anachoagiza. Picha inaonekana kwenye Zote na Zilizopo stock, hata kama kifaa hakipo stock.",
        )}
        action={
          <>
            <Button variant="outline" size="sm" onClick={() => void reload()}>
              <RefreshCw /> {t("Onyesha upya")}
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/admin/products">
                <Package /> {t("Bidhaa na stock")}
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/sourcing">
                <ExternalLink /> {t("Ona ukurasa")}
              </Link>
            </Button>
          </>
        }
      />

      {missing ? (
        <EmptyState
          icon={<ImagePlus className="h-6 w-6" />}
          title={t("Jedwali la picha za vifaa bado halijawekwa")}
          text={t(
            "Endesha migration mpya kwenye terminal: npx supabase db push --remote, kisha bonyeza Onyesha upya.",
          )}
        />
      ) : (
        <>
          <div
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]"
            role="tablist"
          >
            {categories.map((c) => (
              <button
                key={c.slug}
                type="button"
                role="tab"
                aria-selected={active === c.slug}
                onClick={() => setActive(c.slug)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium ring-1 transition-colors",
                  active === c.slug
                    ? "bg-primary text-primary-foreground ring-primary"
                    : "bg-card text-muted-foreground ring-border hover:text-foreground",
                )}
              >
                <c.icon className="h-4 w-4" aria-hidden />
                {t(c.name)}
                <span className="text-xs opacity-75">
                  {ready ? withPicture(c.slug) : "…"}/{c.items.length}
                </span>
              </button>
            ))}
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {stock.map((row) => {
              const key = itemKey(category.slug, row.item);
              const picture = itemPicture(category.slug, row.item, uploads);
              const hasDefault = Boolean(defaultItemPhoto(category.slug, row.item));
              const loading = busy === key;
              return (
                <li
                  key={row.item}
                  className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <div className="relative flex aspect-[4/3] items-center justify-center bg-white">
                    {picture ? (
                      <img
                        src={picture.src}
                        alt={t(row.item)}
                        className="h-full w-full object-contain p-2"
                        loading="lazy"
                      />
                    ) : (
                      <ItemThumb
                        picture={null}
                        icon={category.icon}
                        className="h-20 w-20 rounded-2xl ring-0"
                      />
                    )}
                    <span
                      className={cn(
                        "absolute left-2 top-2 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        picture?.custom
                          ? "bg-primary text-primary-foreground"
                          : picture
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-amber-500 text-black",
                      )}
                    >
                      {picture?.custom
                        ? t("Picha yako")
                        : picture
                          ? t("Picha ya kawaida")
                          : t("Haina picha")}
                    </span>
                    {loading && (
                      <span className="absolute inset-0 flex items-center justify-center bg-background/70">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold">{t(row.item)}</p>
                      <StatusPill row={row} />
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant={picture?.custom ? "outline" : "default"}
                        onClick={() => pick(row.item)}
                        disabled={busy !== null}
                      >
                        <Upload /> {picture?.custom ? t("Badilisha picha") : t("Weka picha")}
                      </Button>
                      {picture?.custom && (
                        <ConfirmDialog
                          title={t("Ondoa picha hii?")}
                          description={
                            hasDefault
                              ? t("Kifaa kitarudi kwenye picha ya kawaida.")
                              : t("Kifaa kitaonyeshwa bila picha hadi uweke nyingine.")
                          }
                          confirmLabel={t("Ondoa")}
                          destructive
                          onConfirm={() => reset(row.item)}
                          trigger={
                            <Button size="sm" variant="ghost" disabled={busy !== null}>
                              <RotateCcw /> {t("Ondoa")}
                            </Button>
                          }
                        />
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="text-xs text-muted-foreground">
            {t(
              "Picha nzuri: kifaa peke yake, mandhari meupe, mraba au 4:3. Inapunguzwa ukubwa yenyewe kabla ya kupakiwa.",
            )}
          </p>
        </>
      )}

      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void upload(file);
        }}
      />
    </div>
  );
}
