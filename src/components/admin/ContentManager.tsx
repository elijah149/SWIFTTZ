import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Eye, EyeOff, Pencil, Plus, RefreshCw, Search, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageManager } from "@/components/admin/ImageManager";
import {
  AdminPageHeader,
  EmptyState,
  Field,
  ImageThumb,
  SetupNotice,
  StatusBadge,
  TableLoading,
} from "@/components/admin/AdminUI";
import { useAuth } from "@/lib/auth";
import { asImages, db, slugify } from "@/lib/db";
import type { ContentImage, ContentRow, ContentStatus, ContentTable } from "@/lib/db";
import { formatDateTime, formatMoney } from "@/lib/format";
import { deleteUploadedImages } from "@/lib/image-upload";
import { useI18n } from "@/lib/i18n";
import { NiceSelect } from "@/components/ui/nice-select";

export type FieldOption = { value: string; label: string };

export type ContentExtraField = {
  key: "category" | "level" | "duration" | "price" | "stock";
  label: string;
  type: "text" | "number" | "select";
  placeholder?: string;
  hint?: string;
  step?: string;
  /** For type "select": fixed list, or a list built from the other fields' values. */
  options?: FieldOption[] | ((extras: Record<string, string>) => FieldOption[]);
};

function fieldOptions(field: ContentExtraField, extras: Record<string, string>) {
  if (!field.options) return [];
  return typeof field.options === "function" ? field.options(extras) : field.options;
}

export type ContentConfig = {
  table: ContentTable;
  bucket: string;
  title: string;
  description: string;
  singular: string;
  fields: ContentExtraField[];
};

type FormState = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  status: ContentStatus;
  featured: boolean;
  cover: string | null;
  images: ContentImage[];
  extras: Record<string, string>;
};

function emptyForm(config: ContentConfig): FormState {
  return {
    title: "",
    slug: "",
    summary: "",
    description: "",
    status: "draft",
    featured: false,
    cover: null,
    images: [],
    extras: Object.fromEntries(config.fields.map((field) => [field.key, ""])),
  };
}

function rowToForm(row: ContentRow): FormState {
  return {
    title: row.title,
    slug: row.slug,
    summary: row.summary ?? "",
    description: row.description ?? "",
    status: row.status,
    featured: row.featured,
    cover: row.cover_image,
    images: asImages(row.images),
    extras: {
      category: row.category ?? "",
      level: row.level ?? "",
      duration: row.duration ?? "",
      price: row.price === null ? "" : String(row.price),
      stock: row.stock === null ? "" : String(row.stock),
    },
  };
}

function buildPayload(form: FormState): Partial<ContentRow> {
  const payload: Partial<ContentRow> = {
    title: form.title.trim(),
    slug: form.slug.trim(),
    summary: form.summary.trim() || null,
    description: form.description.trim() || null,
    status: form.status,
    featured: form.featured,
    cover_image: form.cover,
    images: form.images,
  };

  const category = (form.extras["category"] ?? "").trim();
  const level = (form.extras["level"] ?? "").trim();
  const duration = (form.extras["duration"] ?? "").trim();
  const price = (form.extras["price"] ?? "").trim();
  const stock = (form.extras["stock"] ?? "").trim();

  payload.category = category || null;
  payload.level = level || null;
  payload.duration = duration || null;
  payload.price = price ? Number(price) : null;
  payload.stock = stock ? Math.max(0, Math.floor(Number(stock))) : null;

  return payload;
}

export function ContentManager({ config }: { config: ContentConfig }) {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const [rows, setRows] = useState<ContentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [setupMissing, setSetupMissing] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ContentStatus>("all");
  const [editing, setEditing] = useState<{ row: ContentRow | null } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await db
      .from(config.table as "products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      const missing = /does not exist|42P01|PGRST205|schema cache/i.test(error.message);
      setSetupMissing(missing);
      if (!missing) toast.error(error.message);
    } else {
      setSetupMissing(false);
    }
    setRows((data ?? []) as ContentRow[]);
    setLoading(false);
  }, [config.table]);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesQuery =
        !needle ||
        row.title.toLowerCase().includes(needle) ||
        row.slug.toLowerCase().includes(needle) ||
        (row.category ?? "").toLowerCase().includes(needle);
      const matchesStatus = statusFilter === "all" || row.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [rows, query, statusFilter]);

  const togglePublished = async (row: ContentRow) => {
    const next: ContentStatus = row.status === "published" ? "draft" : "published";
    const { error } = await db
      .from(config.table as "products")
      .update({ status: next })
      .eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(
      next === "published"
        ? `${t(config.singular)} ${t("imechapishwa.")}`
        : `${t(config.singular)} ${t("imefichwa.")}`,
    );
    await load();
  };

  const remove = async (row: ContentRow) => {
    const { error } = await db
      .from(config.table as "products")
      .delete()
      .eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    const paths = [
      row.cover_image ?? "",
      ...asImages(row.images).map((image) => image.path),
    ].filter((path) => path.length > 0);
    try {
      await deleteUploadedImages(config.bucket, paths);
    } catch {
      // The row is already gone; orphaned files are harmless.
    }
    toast.success(`${t(config.singular)} ${t("imeondolewa.")}`);
    await load();
  };

  const renderExtra = (row: ContentRow, field: ContentExtraField) => {
    if (field.key === "price") return formatMoney(row.price, language);
    if (field.key === "stock") return row.stock === null ? "—" : String(row.stock);
    const value = row[field.key];
    if (!value) return "—";
    if (field.type === "select") {
      const extras = { category: row.category ?? "", level: row.level ?? "" };
      const match = fieldOptions(field, extras).find((o) => o.value === String(value));
      if (match) return t(match.label);
    }
    return String(value);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t(config.title)}
        description={t(config.description)}
        action={
          <>
            <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
              <RefreshCw className={loading ? "animate-spin" : undefined} />
              {t("Sasisha")}
            </Button>
            <Button size="sm" onClick={() => setEditing({ row: null })}>
              <Plus />
              {t("Ongeza")} {t(config.singular)}
            </Button>
          </>
        }
      />

      {setupMissing ? (
        <SetupNotice
          text={t(
            "Jedwali hili halijapatikana. Endesha db/admin-and-projects.sql kwenye Supabase SQL Editor kisha sasisha.",
          )}
        />
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`${t("Tafuta")} ${t(config.singular)}...`}
            aria-label={`${t("Tafuta")} ${t(config.singular)}`}
            className="pl-9"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as "all" | ContentStatus)}
        >
          <SelectTrigger className="w-[170px]" aria-label={t("Chuja kwa hali")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("Hali zote")}</SelectItem>
            <SelectItem value="published">{t("Imechapishwa")}</SelectItem>
            <SelectItem value="draft">{t("Rasimu")}</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="outline" className="h-9 px-3 text-xs">
          {filtered.length} / {rows.length}
        </Badge>
      </div>

      {loading ? (
        <TableLoading rows={5} columns={5} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={
            rows.length === 0
              ? `${t("Hakuna")} ${t(config.singular)} ${t("bado")}`
              : `${t("Hakuna")} ${t(config.singular)} ${t("uliyopatikana")}`
          }
          text={t("Ongeza rekodi mpya au badilisha vichujio vya utafutaji.")}
          action={
            <Button onClick={() => setEditing({ row: null })}>
              <Plus />
              {t("Ongeza")} {t(config.singular)}
            </Button>
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t(config.singular)}</TableHead>
                {config.fields.slice(0, 2).map((field) => (
                  <TableHead key={field.key}>{t(field.label)}</TableHead>
                ))}
                <TableHead>{t("Hali")}</TableHead>
                <TableHead>{t("Imesasishwa")}</TableHead>
                <TableHead className="text-right">{t("Vitendo")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <ImageThumb
                        bucket={config.bucket}
                        path={row.cover_image}
                        alt={row.title}
                        className="h-11 w-16 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 truncate font-medium">
                          {row.title}
                          {row.featured ? (
                            <Star
                              className="h-3.5 w-3.5 fill-primary text-primary"
                              aria-label={t("Iliyochaguliwa")}
                            />
                          ) : null}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">/{row.slug}</p>
                      </div>
                    </div>
                  </TableCell>
                  {config.fields.slice(0, 2).map((field) => (
                    <TableCell key={field.key} className="text-sm text-muted-foreground">
                      {renderExtra(row, field)}
                    </TableCell>
                  ))}
                  <TableCell>
                    <StatusBadge status={row.status} />
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                    {formatDateTime(row.updated_at, language)}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setEditing({ row })}
                      >
                        <Pencil />
                        {t("Hariri")}
                      </Button>
                      <ConfirmDialog
                        title={
                          row.status === "published"
                            ? `${t("Ficha")} ${t(config.singular)}?`
                            : `${t("Chapisha")} ${t(config.singular)}?`
                        }
                        description={
                          row.status === "published"
                            ? t("Itaondolewa kwenye ukurasa wa umma hadi utakapoichapisha tena.")
                            : t("Itaonekana kwa wageni kwenye ukurasa wa umma.")
                        }
                        confirmLabel={row.status === "published" ? t("Ficha") : t("Chapisha")}
                        destructive={row.status === "published"}
                        onConfirm={() => togglePublished(row)}
                        trigger={
                          <Button type="button" size="sm" variant="outline">
                            {row.status === "published" ? <EyeOff /> : <Eye />}
                            {row.status === "published" ? t("Ficha") : t("Chapisha")}
                          </Button>
                        }
                      />
                      <ConfirmDialog
                        title={`${t("Ondoa")} ${t(config.singular)}?`}
                        description={`${t("Rekodi")} "${row.title}" ${t(
                          "itaondolewa kabisa pamoja na picha zake.",
                        )}`}
                        confirmLabel={t("Ondoa")}
                        onConfirm={() => remove(row)}
                        trigger={
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 />
                            {t("Ondoa")}
                          </Button>
                        }
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {editing ? (
        <ContentDialog
          key={editing.row?.id ?? "new"}
          config={config}
          row={editing.row}
          ownerId={user?.id ?? "admin"}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            void load();
          }}
        />
      ) : null}
    </div>
  );
}

function ContentDialog({
  config,
  row,
  ownerId,
  onClose,
  onSaved,
}: {
  config: ContentConfig;
  row: ContentRow | null;
  ownerId: string;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { t } = useI18n();
  const [form, setForm] = useState<FormState>(() => (row ? rowToForm(row) : emptyForm(config)));
  const [slugTouched, setSlugTouched] = useState(Boolean(row));
  const [saving, setSaving] = useState(false);

  const patch = (next: Partial<FormState>) => setForm((current) => ({ ...current, ...next }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (form.title.trim().length < 3) {
      toast.error(t("Jina lihitaji herufi 3 au zaidi."));
      return;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug)) {
      toast.error(t("Slug inaruhusu herufi ndogo, namba na kistari pekee."));
      return;
    }

    setSaving(true);
    const payload = buildPayload(form);

    if (row) {
      const { error } = await db
        .from(config.table as "products")
        .update(payload)
        .eq("id", row.id);
      setSaving(false);
      if (error) {
        toast.error(
          /duplicate key/i.test(error.message)
            ? t("Slug hii tayari inatumika. Badilisha slug.")
            : error.message,
        );
        return;
      }

      const previous = new Set(
        [row.cover_image ?? "", ...asImages(row.images).map((image) => image.path)].filter(
          (path) => path.length > 0,
        ),
      );
      const current = new Set(
        [form.cover ?? "", ...form.images.map((image) => image.path)].filter(
          (path) => path.length > 0,
        ),
      );
      const removed = [...previous].filter((path) => !current.has(path));
      if (removed.length > 0) {
        try {
          await deleteUploadedImages(config.bucket, removed);
        } catch {
          // Ignore storage cleanup failures.
        }
      }
      toast.success(t("Mabadiliko yamehifadhiwa."));
      onSaved();
      return;
    }

    const { error } = await db.from(config.table as "products").insert({
      ...payload,
      published_at: form.status === "published" ? new Date().toISOString() : null,
    });
    setSaving(false);
    if (error) {
      toast.error(
        /duplicate key/i.test(error.message)
          ? t("Slug hii tayari inatumika. Badilisha slug.")
          : error.message,
      );
      return;
    }
    toast.success(`${t(config.singular)} ${t("imeongezwa.")}`);
    onSaved();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display">
            {row ? `${t("Hariri")} ${t(config.singular)}` : `${t("Ongeza")} ${t(config.singular)}`}
          </DialogTitle>
          <DialogDescription>{t("Jaza taarifa, ongeza picha kisha hifadhi.")}</DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("Kichwa")} htmlFor="content-title">
              <Input
                id="content-title"
                value={form.title}
                onChange={(event) => {
                  const title = event.target.value;
                  patch({ title, ...(slugTouched ? {} : { slug: slugify(title) }) });
                }}
              />
            </Field>
            <Field label={t("Slug")} htmlFor="content-slug">
              <Input
                id="content-slug"
                value={form.slug}
                onChange={(event) => {
                  setSlugTouched(true);
                  patch({ slug: slugify(event.target.value) });
                }}
              />
            </Field>
          </div>

          <Field label={t("Muhtasari")} htmlFor="content-summary">
            <Textarea
              id="content-summary"
              value={form.summary}
              onChange={(event) => patch({ summary: event.target.value })}
              rows={2}
            />
          </Field>

          <Field
            label={t("Maelezo")}
            htmlFor="content-description"
            hint={t("Unaweza kutumia Markdown.")}
          >
            <Textarea
              id="content-description"
              value={form.description}
              onChange={(event) => patch({ description: event.target.value })}
              rows={6}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            {config.fields.map((field) => (
              <Field key={field.key} label={t(field.label)} htmlFor={`content-${field.key}`}>
                {field.type === "select" ? (
                  (() => {
                    const options = fieldOptions(field, form.extras);
                    const current = form.extras[field.key] ?? "";
                    const known = current === "" || options.some((o) => o.value === current);
                    return (
                      <NiceSelect
                        id={`content-${field.key}`}
                        value={current}
                        onChange={(event) => {
                          const next = { ...form.extras, [field.key]: event.target.value };
                          // A new category resets the item type that belonged to the old one.
                          if (field.key === "category") next["level"] = "";
                          patch({ extras: next });
                        }}
                      >
                        <option value="">{t(field.placeholder ?? "Chagua...")}</option>
                        {!known && <option value={current}>{current}</option>}
                        {options.map((o) => (
                          <option key={o.value} value={o.value}>
                            {t(o.label)}
                          </option>
                        ))}
                      </NiceSelect>
                    );
                  })()
                ) : (
                  <Input
                    id={`content-${field.key}`}
                    type={field.type}
                    step={field.step}
                    value={form.extras[field.key] ?? ""}
                    onChange={(event) =>
                      patch({ extras: { ...form.extras, [field.key]: event.target.value } })
                    }
                    placeholder={field.placeholder}
                  />
                )}
                {field.hint && (
                  <p className="mt-1 text-xs text-muted-foreground">{t(field.hint)}</p>
                )}
              </Field>
            ))}
            <Field label={t("Hali")} htmlFor="content-status">
              <Select
                value={form.status}
                onValueChange={(value) => patch({ status: value as ContentStatus })}
              >
                <SelectTrigger id="content-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">{t("Rasimu")}</SelectItem>
                  <SelectItem value="published">{t("Imechapishwa")}</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-lg border border-border p-3">
            <div>
              <p className="text-sm font-medium">{t("Rekodi maalum")}</p>
              <p className="text-xs text-muted-foreground">
                {t("Onyesha kwenye sehemu ya kwanza ya ukurasa.")}
              </p>
            </div>
            <Switch
              checked={form.featured}
              onCheckedChange={(checked) => patch({ featured: checked })}
              aria-label={t("Rekodi maalum")}
            />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">{t("Picha")}</p>
            <ImageManager
              bucket={config.bucket}
              ownerId={ownerId}
              images={form.images}
              cover={form.cover}
              onChange={({ images, cover }) => patch({ images, cover })}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
              {t("Ghairi")}
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? t("Inahifadhi...") : t("Hifadhi")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
