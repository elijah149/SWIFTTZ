import { useMemo, useState } from "react";
import { ArrowUpRight, Boxes, Layers, ListChecks } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DbImage } from "@/components/site/DbImage";
import { asComponents, asImages, BUCKETS } from "@/lib/db";
import type { ContentRow, ContentTable, ProjectRow } from "@/lib/db";
import { formatMoney } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function summaryText(value: string | null): string {
  if (!value) return "";
  const plain = value
    .replace(/[#>*_`-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > 180 ? `${plain.slice(0, 177)}…` : plain;
}

/**
 * Cards for rows an admin published. A card opens a dialog with the full
 * description, image gallery and (for projects) the components list.
 */
export function ProjectGrid({ rows }: { rows: ProjectRow[] }) {
  const { t } = useI18n();
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = rows.find((row) => row.id === activeId) ?? null;

  if (rows.length === 0) return null;

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => {
          const images = asImages(row.images);
          const cover = row.cover_image ?? images[0]?.path ?? null;
          const components = asComponents(row.components);
          return (
            <li key={row.id}>
              <button
                type="button"
                onClick={() => setActiveId(row.id)}
                className="group h-full w-full overflow-hidden rounded-xl border border-border bg-card text-left shadow-card transition-colors hover:border-primary/60"
              >
                <DbImage
                  bucket={BUCKETS.projects}
                  path={cover}
                  alt={row.title}
                  className="aspect-[16/10] rounded-none border-0 border-b border-border"
                />
                <div className="space-y-3 p-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {row.featured ? (
                      <Badge variant="default" className="text-[10px]">
                        {t("Iliyochaguliwa")}
                      </Badge>
                    ) : null}
                    {row.category ? (
                      <Badge variant="secondary" className="text-[10px]">
                        {row.category}
                      </Badge>
                    ) : null}
                    {row.difficulty ? (
                      <Badge variant="outline" className="text-[10px]">
                        {row.difficulty}
                      </Badge>
                    ) : null}
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug">{row.title}</h3>
                  {row.summary ? (
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {summaryText(row.summary)}
                    </p>
                  ) : null}
                  <p className="flex items-center gap-2 text-xs font-medium text-primary">
                    <ListChecks className="h-3.5 w-3.5" aria-hidden />
                    {components.length} {t("vipengele")}
                    <ArrowUpRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActiveId(null)}>
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
          {active ? <ProjectDetail row={active} /> : null}
        </DialogContent>
      </Dialog>
    </>
  );
}

function ProjectDetail({ row }: { row: ProjectRow }) {
  const { t } = useI18n();
  const images = asImages(row.images);
  const components = asComponents(row.components);
  const ordered = useMemo(() => {
    const cover = row.cover_image;
    if (!cover) return images;
    const first = images.find((image) => image.path === cover);
    if (!first) return [{ path: cover, alt: row.title }, ...images];
    return [first, ...images.filter((image) => image.path !== cover)];
  }, [images, row.cover_image, row.title]);
  const [index, setIndex] = useState(0);
  const current = ordered[index] ?? ordered[0] ?? null;

  return (
    <>
      <DialogHeader>
        <DialogTitle className="font-display text-2xl">{row.title}</DialogTitle>
        <DialogDescription asChild>
          <div className="flex flex-wrap items-center gap-1.5">
            {row.category ? <Badge variant="secondary">{row.category}</Badge> : null}
            {row.difficulty ? <Badge variant="outline">{row.difficulty}</Badge> : null}
          </div>
        </DialogDescription>
      </DialogHeader>

      <DbImage
        bucket={BUCKETS.projects}
        path={current?.path ?? null}
        alt={current?.alt || row.title}
        className="aspect-[16/10]"
      />

      {ordered.length > 1 ? (
        <ul className="flex flex-wrap gap-2">
          {ordered.map((image, imageIndex) => (
            <li key={image.path}>
              <button
                type="button"
                onClick={() => setIndex(imageIndex)}
                aria-label={`${t("Picha")} ${imageIndex + 1}`}
                aria-pressed={imageIndex === index}
                className={cn(
                  "overflow-hidden rounded-md border-2 transition-colors",
                  imageIndex === index
                    ? "border-primary"
                    : "border-transparent hover:border-border",
                )}
              >
                <DbImage
                  bucket={BUCKETS.projects}
                  path={image.path}
                  alt={image.alt || row.title}
                  className="aspect-[16/10] w-16 rounded-none border-0"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {row.summary ? <p className="font-medium leading-relaxed">{row.summary}</p> : null}
      {row.description ? (
        <div className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
          {row.description}
        </div>
      ) : null}

      <section className="space-y-2">
        <h3 className="flex items-center gap-2 font-display text-base font-semibold">
          <Layers className="h-4 w-4 text-primary" aria-hidden />
          {t("Vipengele vinavyohitajika")}
        </h3>
        {components.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t("Orodha ya vipengele bado haijawekwa.")}
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-lg border border-border">
            {components.map((component, componentIndex) => (
              <li
                key={`${component.name}-${componentIndex}`}
                className="flex items-center justify-between gap-3 px-3 py-2 text-sm"
              >
                <span className="min-w-0 truncate">{component.name}</span>
                <Badge variant="outline" className="tabular-nums">
                  × {component.qty}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

/** Published products / services / courses. */
export function ContentGrid({ rows, table }: { rows: ContentRow[]; table: ContentTable }) {
  const { t } = useI18n();
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = rows.find((row) => row.id === activeId) ?? null;
  const bucket = BUCKETS[table];

  if (rows.length === 0) return null;

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => {
          const images = asImages(row.images);
          const cover = row.cover_image ?? images[0]?.path ?? null;
          return (
            <li key={row.id}>
              <button
                type="button"
                onClick={() => setActiveId(row.id)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-left shadow-card transition-colors hover:border-primary/60"
              >
                <DbImage
                  bucket={bucket}
                  path={cover}
                  alt={row.title}
                  className="aspect-[16/10] rounded-none border-0 border-b border-border"
                />
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {row.featured ? (
                      <Badge variant="default" className="text-[10px]">
                        {t("Iliyochaguliwa")}
                      </Badge>
                    ) : null}
                    {row.category ? (
                      <Badge variant="secondary" className="text-[10px]">
                        {row.category}
                      </Badge>
                    ) : null}
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug">{row.title}</h3>
                  {row.summary ? (
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {summaryText(row.summary)}
                    </p>
                  ) : null}
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-1 text-sm">
                    {row.price !== null ? (
                      <span className="font-semibold text-primary">{formatPrice(row.price)}</span>
                    ) : null}
                    {row.level ? <Badge variant="outline">{row.level}</Badge> : null}
                    {row.duration ? <Badge variant="outline">{row.duration}</Badge> : null}
                    <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActiveId(null)}>
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
          {active ? <ContentDetail row={active} bucket={bucket} /> : null}
        </DialogContent>
      </Dialog>
    </>
  );
}

function ContentDetail({ row, bucket }: { row: ContentRow; bucket: string }) {
  const { t, language } = useI18n();
  const images = asImages(row.images);
  const ordered = useMemo(() => {
    const cover = row.cover_image;
    if (!cover) return images;
    const first = images.find((image) => image.path === cover);
    if (!first) return [{ path: cover, alt: row.title }, ...images];
    return [first, ...images.filter((image) => image.path !== cover)];
  }, [images, row.cover_image, row.title]);
  const [index, setIndex] = useState(0);
  const current = ordered[index] ?? ordered[0] ?? null;

  return (
    <>
      <DialogHeader>
        <DialogTitle className="font-display text-2xl">{row.title}</DialogTitle>
        <DialogDescription asChild>
          <div className="flex flex-wrap items-center gap-1.5">
            {row.category ? <Badge variant="secondary">{row.category}</Badge> : null}
            {row.level ? <Badge variant="outline">{row.level}</Badge> : null}
            {row.duration ? <Badge variant="outline">{row.duration}</Badge> : null}
          </div>
        </DialogDescription>
      </DialogHeader>

      <DbImage
        bucket={bucket}
        path={current?.path ?? null}
        alt={current?.alt || row.title}
        className="aspect-[16/10]"
      />

      {ordered.length > 1 ? (
        <ul className="flex flex-wrap gap-2">
          {ordered.map((image, imageIndex) => (
            <li key={image.path}>
              <button
                type="button"
                onClick={() => setIndex(imageIndex)}
                aria-label={`${t("Picha")} ${imageIndex + 1}`}
                aria-pressed={imageIndex === index}
                className={cn(
                  "overflow-hidden rounded-md border-2 transition-colors",
                  imageIndex === index
                    ? "border-primary"
                    : "border-transparent hover:border-border",
                )}
              >
                <DbImage
                  bucket={bucket}
                  path={image.path}
                  alt={image.alt || row.title}
                  className="aspect-[16/10] w-16 rounded-none border-0"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {row.summary ? <p className="font-medium leading-relaxed">{row.summary}</p> : null}
      {row.description ? (
        <div className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
          {row.description}
        </div>
      ) : null}

      <dl className="grid grid-cols-2 gap-2 rounded-lg border border-border p-3 text-sm">
        {row.price !== null ? (
          <div className="space-y-0.5">
            <dt className="text-xs text-muted-foreground">{t("Bei")}</dt>
            <dd className="font-semibold text-primary">{formatMoney(row.price, language)}</dd>
          </div>
        ) : null}
        {row.stock !== null ? (
          <div className="space-y-0.5">
            <dt className="text-xs text-muted-foreground">{t("Hisa")}</dt>
            <dd className="flex items-center gap-1.5 font-medium">
              <Boxes className="h-3.5 w-3.5 text-primary" aria-hidden />
              {row.stock}
            </dd>
          </div>
        ) : null}
      </dl>
    </>
  );
}

/** Small price label for cards (no currency symbol, keeps cards compact). */
function formatPrice(value: number): string {
  return `TZS ${new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(value)}`;
}
