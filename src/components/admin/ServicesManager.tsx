import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ExternalLink, Inbox, Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageManager } from "@/components/admin/ImageManager";
import { AdminPageHeader, EmptyState, Field, TableLoading } from "@/components/admin/AdminUI";
import {
  FormGrid,
  OrderButtons,
  StatCard,
  adminInput,
  adminTextarea,
  linesToList,
  listToLines,
  moveRow,
  useAdminRows,
} from "@/components/admin/CatalogKit";
import { useAuth } from "@/lib/auth";
import {
  PHOTO_KEYS,
  SERVICE_AVAILABILITY,
  iconFor,
  serviceCover,
  serviceText,
} from "@/lib/academy";
import {
  BUCKETS,
  asImages,
  db,
  dbErrorMessage,
  slugify,
  type ContentImage,
  type ServiceAvailability,
  type ServiceRow,
} from "@/lib/db";
import { useI18n } from "@/lib/i18n";
import { NiceSelect } from "@/components/ui/nice-select";

const ICON_CHOICES = [
  "PenTool",
  "Microchip",
  "Wrench",
  "PackageSearch",
  "Lightbulb",
  "Laptop",
  "Wifi",
  "Palette",
  "Globe",
  "GraduationCap",
  "CircuitBoard",
  "Cpu",
  "Network",
  "Sun",
  "Briefcase",
];

type Form = {
  id: string | null;
  title: string;
  slug: string;
  availability: ServiceAvailability;
  published: boolean;
  icon: string;
  summary: string;
  description: string;
  offerings: string;
  cover: string | null;
  images: ContentImage[];
  photoKey: string;
  titleEn: string;
  summaryEn: string;
  descriptionEn: string;
  offeringsEn: string;
};

function toForm(row: ServiceRow | null): Form {
  return {
    id: row?.id ?? null,
    title: row?.title ?? "",
    slug: row?.slug ?? "",
    availability: row?.availability ?? "available",
    published: row ? row.status === "published" : true,
    icon: row?.icon ?? "Wrench",
    summary: row?.summary ?? "",
    description: row?.description ?? "",
    offerings: listToLines(row?.offerings),
    cover: row?.cover_image ?? null,
    images: asImages(row?.images),
    photoKey: row?.photo_key ?? "",
    titleEn: row?.title_en ?? "",
    summaryEn: row?.summary_en ?? "",
    descriptionEn: row?.description_en ?? "",
    offeringsEn: listToLines(row?.offerings_en),
  };
}

export function ServicesManager() {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const { rows, setRows, loading, error, reload } = useAdminRows<ServiceRow>("services");
  const [form, setForm] = useState<Form | null>(null);
  const [saving, setSaving] = useState(false);

  async function quickUpdate(row: ServiceRow, patch: Partial<ServiceRow>) {
    const { error: err } = await db.from("services").update(patch).eq("id", row.id);
    if (err) {
      toast.error(dbErrorMessage(err, "Haikuhifadhiwa."));
      return;
    }
    setRows((current) => current.map((r) => (r.id === row.id ? { ...r, ...patch } : r)));
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!form) return;
    const title = form.title.trim();
    const slug = slugify(form.slug || title);
    if (title.length < 3 || !slug) {
      toast.error(t("Weka jina la huduma (angalau herufi 3)."));
      return;
    }
    const payload: Partial<ServiceRow> = {
      title,
      slug,
      availability: form.availability,
      status: form.published ? "published" : "draft",
      icon: form.icon,
      summary: form.summary.trim() || null,
      description: form.description.trim() || null,
      offerings: linesToList(form.offerings),
      cover_image: form.cover,
      images: form.images,
      photo_key: form.photoKey || null,
      title_en: form.titleEn.trim() || null,
      summary_en: form.summaryEn.trim() || null,
      description_en: form.descriptionEn.trim() || null,
      offerings_en: linesToList(form.offeringsEn),
    };
    setSaving(true);
    const result = form.id
      ? await db.from("services").update(payload).eq("id", form.id)
      : await db
          .from("services")
          .insert({ ...payload, sort_order: (rows.at(-1)?.sort_order ?? 0) + 10 });
    setSaving(false);
    if (result.error) {
      toast.error(dbErrorMessage(result.error, "Huduma haikuhifadhiwa."));
      return;
    }
    toast.success(t("Huduma imehifadhiwa."));
    setForm(null);
    await reload();
  }

  async function remove(row: ServiceRow) {
    const { error: err } = await db.from("services").delete().eq("id", row.id);
    if (err) {
      toast.error(dbErrorMessage(err, "Huduma haikufutwa."));
      return;
    }
    setRows((current) => current.filter((r) => r.id !== row.id));
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Huduma")}
        description={t(
          "Simamia huduma kuu za kampuni: maelezo, orodha ya huduma ndogo, picha, mpangilio na hali (Inapatikana, Kwa Makubaliano, Inakuja).",
        )}
        action={
          <>
            <Button variant="outline" asChild>
              <Link to="/admin/service-requests">
                <Inbox /> {t("Maombi ya huduma")}
              </Link>
            </Button>
            <Button variant="outline" onClick={() => void reload()}>
              <RefreshCw />
            </Button>
            <Button onClick={() => setForm(toForm(null))}>
              <Plus /> {t("Huduma mpya")}
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label={t("Huduma zote")} value={rows.length} />
        {(Object.keys(SERVICE_AVAILABILITY) as ServiceAvailability[]).map((key) => (
          <StatCard
            key={key}
            label={t(SERVICE_AVAILABILITY[key].label)}
            value={rows.filter((r) => r.availability === key).length}
          />
        ))}
      </div>

      {error ? (
        <EmptyState title={t("Huduma hazikupakia")} text={error} />
      ) : loading ? (
        <TableLoading rows={6} columns={4} />
      ) : rows.length === 0 ? (
        <EmptyState title={t("Hakuna huduma")} text={t("Ongeza huduma ya kwanza.")} />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-secondary/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="w-10 px-2 py-3" />
                <th className="px-3 py-3">{t("Huduma")}</th>
                <th className="px-3 py-3">{t("Hali")}</th>
                <th className="px-3 py-3">{t("Imechapishwa")}</th>
                <th className="px-3 py-3 text-right">{t("Vitendo")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((row, index) => {
                const Icon = iconFor(row.icon);
                const cover = serviceCover(row);
                return (
                  <tr key={row.id}>
                    <td className="px-2 py-2">
                      <OrderButtons
                        first={index === 0}
                        last={index === rows.length - 1}
                        onUp={() =>
                          void moveRow("services", rows, index, -1).then((r) => r && setRows(r))
                        }
                        onDown={() =>
                          void moveRow("services", rows, index, 1).then((r) => r && setRows(r))
                        }
                      />
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-secondary">
                          {cover ? (
                            <img src={cover} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <Icon className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium">
                            {index + 1}. {serviceText(row, language).title}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {(row.offerings ?? []).length} {t("huduma ndogo")}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <NiceSelect
                        value={row.availability}
                        onChange={(e) =>
                          void quickUpdate(row, {
                            availability: e.target.value as ServiceAvailability,
                          })
                        }
                        className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                      >
                        {(Object.keys(SERVICE_AVAILABILITY) as ServiceAvailability[]).map((key) => (
                          <option key={key} value={key}>
                            {t(SERVICE_AVAILABILITY[key].label)}
                          </option>
                        ))}
                      </NiceSelect>
                    </td>
                    <td className="px-3 py-2">
                      <Switch
                        checked={row.status === "published"}
                        onCheckedChange={(checked) =>
                          void quickUpdate(row, { status: checked ? "published" : "draft" })
                        }
                      />
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="sm" asChild>
                          <Link to="/services/$slug" params={{ slug: row.slug }} target="_blank">
                            <ExternalLink />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setForm(toForm(row))}>
                          <Pencil /> {t("Hariri")}
                        </Button>
                        <ConfirmDialog
                          trigger={
                            <Button variant="ghost" size="sm" className="text-destructive">
                              <Trash2 />
                            </Button>
                          }
                          title={t("Futa huduma?")}
                          description={row.title}
                          confirmLabel={t("Futa")}
                          onConfirm={() => remove(row)}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={form !== null} onOpenChange={(open) => !open && setForm(null)}>
        <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto">
          {form && (
            <form onSubmit={(e) => void save(e)} className="space-y-5">
              <DialogHeader>
                <DialogTitle>{form.id ? t("Hariri huduma") : t("Huduma mpya")}</DialogTitle>
                <DialogDescription>
                  {t("Huduma ndogo: andika moja kwa kila mstari.")}
                </DialogDescription>
              </DialogHeader>
              <FormGrid>
                <Field label={t("Jina la huduma")} className="sm:col-span-2">
                  <input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className={adminInput}
                  />
                </Field>
                <Field label="Slug (URL)">
                  <input
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className={adminInput}
                  />
                </Field>
                <Field label={t("Hali")}>
                  <NiceSelect
                    value={form.availability}
                    onChange={(e) =>
                      setForm({ ...form, availability: e.target.value as ServiceAvailability })
                    }
                    className={adminInput}
                  >
                    {(Object.keys(SERVICE_AVAILABILITY) as ServiceAvailability[]).map((key) => (
                      <option key={key} value={key}>
                        {t(SERVICE_AVAILABILITY[key].label)}
                      </option>
                    ))}
                  </NiceSelect>
                </Field>
                <Field label={t("Ikoni")}>
                  <NiceSelect
                    value={form.icon}
                    onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    className={adminInput}
                  >
                    {ICON_CHOICES.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </NiceSelect>
                </Field>
                <label className="flex items-center gap-2 self-end pb-2 text-sm">
                  <Switch
                    checked={form.published}
                    onCheckedChange={(v) => setForm({ ...form, published: v })}
                  />
                  {t("Ionekane kwenye website")}
                </label>
                <Field label={t("Muhtasari mfupi")} className="sm:col-span-2">
                  <textarea
                    rows={2}
                    value={form.summary}
                    onChange={(e) => setForm({ ...form, summary: e.target.value })}
                    className={adminTextarea}
                  />
                </Field>
                <Field label={t("Maelezo")} className="sm:col-span-2">
                  <textarea
                    rows={4}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className={adminTextarea}
                  />
                </Field>
                <Field label={t("Huduma ndogo zinazotolewa")} className="sm:col-span-2">
                  <textarea
                    rows={6}
                    value={form.offerings}
                    onChange={(e) => setForm({ ...form, offerings: e.target.value })}
                    className={adminTextarea}
                  />
                </Field>
              </FormGrid>
              <details className="rounded-xl border border-border p-4" open={!form.id}>
                <summary className="cursor-pointer text-sm font-semibold">
                  {t("Toleo la Kiingereza (English)")}
                </summary>
                <p className="mt-2 text-xs text-muted-foreground">
                  {t(
                    "Huonyeshwa mtumiaji akichagua EN. Sehemu iliyoachwa wazi inaonyesha Kiswahili.",
                  )}
                </p>
                <div className="mt-4">
                  <FormGrid>
                    <Field label="Service name (English)" className="sm:col-span-2">
                      <input
                        value={form.titleEn}
                        onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                        className={adminInput}
                      />
                    </Field>
                    <Field label="Short summary (English)" className="sm:col-span-2">
                      <textarea
                        rows={2}
                        value={form.summaryEn}
                        onChange={(e) => setForm({ ...form, summaryEn: e.target.value })}
                        className={adminTextarea}
                      />
                    </Field>
                    <Field label="Description (English)" className="sm:col-span-2">
                      <textarea
                        rows={4}
                        value={form.descriptionEn}
                        onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })}
                        className={adminTextarea}
                      />
                    </Field>
                    <Field label="Sub-services offered (English)" className="sm:col-span-2">
                      <textarea
                        rows={6}
                        value={form.offeringsEn}
                        onChange={(e) => setForm({ ...form, offeringsEn: e.target.value })}
                        className={adminTextarea}
                      />
                    </Field>
                  </FormGrid>
                </div>
              </details>
              <div className="space-y-3 rounded-xl border border-border p-4">
                <p className="text-sm font-medium">{t("Picha ya huduma")}</p>
                {user && (
                  <ImageManager
                    bucket={BUCKETS.services}
                    ownerId={user.id}
                    images={form.images}
                    cover={form.cover}
                    multiple={false}
                    max={1}
                    onChange={({ images, cover }) => setForm({ ...form, images, cover })}
                  />
                )}
                <Field label={t("Au tumia picha iliyopo kwenye website")}>
                  <NiceSelect
                    value={form.photoKey}
                    onChange={(e) => setForm({ ...form, photoKey: e.target.value })}
                    className={adminInput}
                  >
                    <option value="">{t("Hakuna (cover ya rangi)")}</option>
                    {PHOTO_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {key}
                      </option>
                    ))}
                  </NiceSelect>
                </Field>
              </div>
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => setForm(null)}>
                  {t("Ghairi")}
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? t("Inahifadhi...") : t("Hifadhi")}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
