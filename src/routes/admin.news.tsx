import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  CalendarDays,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  Image as ImageIcon,
  Languages,
  Loader2,
  MapPin,
  Newspaper,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
} from "lucide-react";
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
import { NiceSelect } from "@/components/ui/nice-select";
import {
  AdminPageHeader,
  EmptyState,
  Field,
  StatusBadge,
  TableLoading,
} from "@/components/admin/AdminUI";
import { StatCard, adminInput, adminTextarea } from "@/components/admin/CatalogKit";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageManager } from "@/components/admin/ImageManager";
import { NewsVideoManager } from "@/components/admin/NewsVideoManager";
import { DbImage } from "@/components/site/DbImage";
import { useAuth } from "@/lib/auth";
import {
  db,
  dbErrorMessage,
  NEWS_BUCKET,
  slugify,
  type ContentImage,
  type ContentStatus,
  type NewsCategory,
  type NewsRow,
  type NewsVideo,
} from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { tStatic, useI18n } from "@/lib/i18n";
import { categoryLabel, NEWS_CATEGORIES, normalizeNews } from "@/lib/news";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/news")({
  head: () => ({
    meta: [
      { title: tStatic("Habari na Matukio — Admin — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminNewsPage,
});

type Draft = {
  id: string | null;
  title: string;
  title_en: string;
  slug: string;
  summary: string;
  summary_en: string;
  body: string;
  body_en: string;
  category: NewsCategory;
  event_date: string;
  location: string;
  cover: string | null;
  images: ContentImage[];
  videos: NewsVideo[];
  status: ContentStatus;
  featured: boolean;
};

const EMPTY: Draft = {
  id: null,
  title: "",
  title_en: "",
  slug: "",
  summary: "",
  summary_en: "",
  body: "",
  body_en: "",
  category: "habari",
  event_date: "",
  location: "",
  cover: null,
  images: [],
  videos: [],
  status: "draft",
  featured: false,
};

function toDraft(row: NewsRow): Draft {
  return {
    id: row.id,
    title: row.title,
    title_en: row.title_en ?? "",
    slug: row.slug,
    summary: row.summary ?? "",
    summary_en: row.summary_en ?? "",
    body: row.body ?? "",
    body_en: row.body_en ?? "",
    category: row.category,
    event_date: row.event_date ?? "",
    location: row.location ?? "",
    cover: row.cover_image,
    images: row.images,
    videos: row.videos,
    status: row.status,
    featured: row.featured,
  };
}

const orNull = (v: string) => (v.trim() ? v.trim() : null);

type StatusFilter = "all" | ContentStatus;

function AdminNewsPage() {
  const { t, language } = useI18n();
  const [rows, setRows] = useState<NewsRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [category, setCategory] = useState<"all" | NewsCategory>("all");
  const [editing, setEditing] = useState<Draft | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await db
      .from("news_posts")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      const notReady = /does not exist|42P01|PGRST205|schema cache/i.test(error.message);
      setMissing(notReady);
      if (!notReady) toast.error(error.message);
      setRows([]);
    } else {
      setMissing(false);
      setRows(((data ?? []) as NewsRow[]).map(normalizeNews));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const counts = useMemo(
    () => ({
      all: rows.length,
      published: rows.filter((r) => r.status === "published").length,
      draft: rows.filter((r) => r.status === "draft").length,
      videos: rows.reduce((n, r) => n + r.videos.length, 0),
    }),
    [rows],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (status === "all" || r.status === status) &&
        (category === "all" || r.category === category) &&
        (!q ||
          r.title.toLowerCase().includes(q) ||
          (r.title_en ?? "").toLowerCase().includes(q) ||
          (r.summary ?? "").toLowerCase().includes(q)),
    );
  }, [rows, query, status, category]);

  const togglePublished = async (row: NewsRow) => {
    const next: ContentStatus = row.status === "published" ? "draft" : "published";
    const { error } = await db.from("news_posts").update({ status: next }).eq("id", row.id);
    if (error) {
      toast.error(dbErrorMessage(error, t("Imeshindwa kubadilisha hali.")));
      return;
    }
    toast.success(next === "published" ? t("Habari imechapishwa.") : t("Habari imefichwa."));
    void load();
  };

  const toggleFeatured = async (row: NewsRow) => {
    const { error } = await db
      .from("news_posts")
      .update({ featured: !row.featured })
      .eq("id", row.id);
    if (error) {
      toast.error(dbErrorMessage(error, t("Imeshindwa kubadilisha.")));
      return;
    }
    void load();
  };

  const remove = async (row: NewsRow) => {
    const { error } = await db.from("news_posts").delete().eq("id", row.id);
    if (error) {
      toast.error(dbErrorMessage(error, t("Imeshindwa kufuta.")));
      return;
    }
    const paths = [
      ...row.images.map((i) => i.path),
      ...(row.cover_image ? [row.cover_image] : []),
      ...row.videos.flatMap((v) => (v.kind === "upload" ? [v.path] : [])),
    ];
    if (paths.length) await db.storage.from(NEWS_BUCKET).remove(Array.from(new Set(paths)));
    toast.success(t("Habari imefutwa."));
    void load();
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Habari na Matukio")}
        description={t(
          "Andika habari, matukio na matangazo yenye picha na video. Zilizochapishwa zinaonekana kwenye ukurasa wa Habari.",
        )}
        action={
          <>
            <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
              <RefreshCw className={cn(loading && "animate-spin")} /> {t("Onyesha upya")}
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/news">
                <ExternalLink /> {t("Ona ukurasa")}
              </Link>
            </Button>
            <Button size="sm" onClick={() => setEditing({ ...EMPTY })} disabled={missing}>
              <Plus /> {t("Ongeza habari")}
            </Button>
          </>
        }
      />

      {missing ? (
        <EmptyState
          icon={<Newspaper className="h-6 w-6" />}
          title={t("Jedwali la habari bado halijawekwa")}
          text={t(
            "Endesha migration mpya kwenye terminal: npx supabase db push --remote, kisha bonyeza Onyesha upya.",
          )}
        />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              label={t("Zote")}
              value={counts.all}
              active={status === "all"}
              onClick={() => setStatus("all")}
            />
            <StatCard
              label={t("Zilizochapishwa")}
              value={counts.published}
              dot="bg-emerald-500"
              active={status === "published"}
              onClick={() => setStatus("published")}
            />
            <StatCard
              label={t("Rasimu")}
              value={counts.draft}
              dot="bg-amber-500"
              active={status === "draft"}
              onClick={() => setStatus("draft")}
            />
            <StatCard label={t("Video")} value={counts.videos} dot="bg-sky-500" />
          </div>

          <div className="grid gap-2 sm:grid-cols-[1fr_200px]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                className={cn(adminInput, "pl-9")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Tafuta habari...")}
              />
            </div>
            <NiceSelect
              aria-label={t("Aina")}
              value={category}
              onChange={(e) => setCategory(e.target.value as "all" | NewsCategory)}
            >
              <option value="all">{t("Aina zote")}</option>
              {NEWS_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {t(c.label)}
                </option>
              ))}
            </NiceSelect>
          </div>

          {loading ? (
            <TableLoading rows={4} columns={4} />
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={<Newspaper className="h-6 w-6" />}
              title={rows.length === 0 ? t("Bado hakuna habari") : t("Hakuna inayolingana")}
              text={
                rows.length === 0
                  ? t("Andika habari ya kwanza: tukio, tangazo au mafanikio ya wanafunzi.")
                  : t("Badilisha utafutaji au kichujio.")
              }
              action={
                rows.length === 0 ? (
                  <Button onClick={() => setEditing({ ...EMPTY })}>
                    <Plus /> {t("Ongeza habari")}
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <ul className="space-y-3">
              {filtered.map((row) => (
                <li
                  key={row.id}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    {row.cover_image || row.images[0] ? (
                      <DbImage
                        bucket={NEWS_BUCKET}
                        path={row.cover_image ?? row.images[0]?.path ?? null}
                        alt={row.title}
                        className="h-16 w-24 shrink-0 rounded-xl"
                      />
                    ) : (
                      <span className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        {row.videos.length > 0 ? (
                          <Film className="h-6 w-6" />
                        ) : (
                          <Newspaper className="h-6 w-6" />
                        )}
                      </span>
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                          {t(categoryLabel(row.category))}
                        </span>
                        <StatusBadge status={row.status} />
                        {row.featured && (
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        )}
                      </div>
                      <p className="mt-1 line-clamp-2 font-semibold leading-snug">{row.title}</p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                        <span>{formatDateTime(row.published_at ?? row.created_at, language)}</span>
                        {row.images.length > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <ImageIcon className="h-3 w-3" /> {row.images.length}
                          </span>
                        )}
                        {row.videos.length > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <Film className="h-3 w-3" /> {row.videos.length}
                          </span>
                        )}
                        {row.title_en && (
                          <span className="inline-flex items-center gap-1">
                            <Languages className="h-3 w-3" /> EN
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
                    <Button size="sm" variant="outline" onClick={() => setEditing(toDraft(row))}>
                      <Pencil /> {t("Hariri")}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => void toggleFeatured(row)}
                      aria-label={row.featured ? t("Ondoa juu") : t("Weka juu")}
                      title={row.featured ? t("Ondoa juu") : t("Weka juu")}
                    >
                      <Star className={cn(row.featured && "fill-amber-400 text-amber-400")} />
                    </Button>
                    <ConfirmDialog
                      title={
                        row.status === "published" ? t("Ficha habari?") : t("Chapisha habari?")
                      }
                      description={
                        row.status === "published"
                          ? t("Itaondolewa kwenye ukurasa wa Habari hadi utakapoichapisha tena.")
                          : t("Itaonekana kwa kila mtu kwenye ukurasa wa Habari.")
                      }
                      confirmLabel={row.status === "published" ? t("Ficha") : t("Chapisha")}
                      destructive={row.status === "published"}
                      onConfirm={() => togglePublished(row)}
                      trigger={
                        <Button size="sm" variant="ghost">
                          {row.status === "published" ? <EyeOff /> : <Eye />}
                          {row.status === "published" ? t("Ficha") : t("Chapisha")}
                        </Button>
                      }
                    />
                    <ConfirmDialog
                      title={t("Futa habari hii?")}
                      description={t("Habari, picha na video zake zitafutwa kabisa.")}
                      confirmLabel={t("Futa")}
                      destructive
                      onConfirm={() => remove(row)}
                      trigger={
                        <Button size="sm" variant="ghost" className="text-destructive">
                          <Trash2 /> {t("Futa")}
                        </Button>
                      }
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {editing && (
        <NewsEditor
          draft={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            void load();
          }}
        />
      )}
    </div>
  );
}

function NewsEditor({
  draft: initial,
  onClose,
  onSaved,
}: {
  draft: Draft;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { t } = useI18n();
  const { user } = useAuth();
  const [d, setD] = useState<Draft>(initial);
  const [saving, setSaving] = useState(false);
  const [showEn, setShowEn] = useState(Boolean(initial.title_en || initial.body_en));
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const patch = (p: Partial<Draft>) => setD((cur) => ({ ...cur, ...p }));
  const ownerId = user?.id ?? "anonymous";

  const titleError = d.title.trim().length > 0 && d.title.trim().length < 3;

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (d.title.trim().length < 3) {
      toast.error(t("Andika kichwa cha habari (angalau herufi 3)."));
      return;
    }
    setSaving(true);
    const base = slugify(d.slug || d.title) || `habari-${Date.now()}`;
    const payload = {
      title: d.title.trim(),
      title_en: orNull(d.title_en),
      summary: orNull(d.summary),
      summary_en: orNull(d.summary_en),
      body: orNull(d.body),
      body_en: orNull(d.body_en),
      category: d.category,
      event_date: d.category === "matukio" ? orNull(d.event_date) : null,
      location: d.category === "matukio" ? orNull(d.location) : null,
      cover_image: d.cover ?? d.images[0]?.path ?? null,
      images: d.images,
      videos: d.videos.map((v) => ({ ...v, title: v.title?.trim() || null })),
      status: d.status,
      featured: d.featured,
    };

    // Try the slug, then add a short suffix if another post already uses it.
    let slug = base;
    for (let attempt = 0; attempt < 3; attempt++) {
      const { error } = d.id
        ? await db
            .from("news_posts")
            .update({ ...payload, slug })
            .eq("id", d.id)
        : await db.from("news_posts").insert({ ...payload, slug });
      if (!error) {
        toast.success(d.id ? t("Habari imehifadhiwa.") : t("Habari imeongezwa."));
        setSaving(false);
        onSaved();
        return;
      }
      if (/duplicate key|23505|news_posts_slug_key/i.test(error.message)) {
        slug = `${base}-${Math.random().toString(36).slice(2, 6)}`;
        continue;
      }
      toast.error(dbErrorMessage(error, t("Imeshindwa kuhifadhi habari.")));
      break;
    }
    setSaving(false);
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent className="max-h-[94vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-display">
            {d.id ? t("Hariri habari") : t("Habari mpya")}
          </DialogTitle>
          <DialogDescription>
            {t("Andika kwa Kiswahili. Toleo la Kiingereza si lazima.")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={save} className="space-y-6">
          <section className="space-y-4">
            <Field
              label={t("Kichwa cha habari")}
              htmlFor="news-title"
              error={titleError ? t("Angalau herufi 3.") : undefined}
            >
              <input
                id="news-title"
                className={adminInput}
                value={d.title}
                maxLength={200}
                onChange={(e) =>
                  patch({
                    title: e.target.value,
                    ...(slugTouched ? {} : { slug: slugify(e.target.value) }),
                  })
                }
                placeholder={t("Mf. Wanafunzi wa DIT washinda shindano la roboti")}
                required
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("Aina")} htmlFor="news-category">
                <NiceSelect
                  id="news-category"
                  value={d.category}
                  onChange={(e) => patch({ category: e.target.value as NewsCategory })}
                >
                  {NEWS_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {t(c.label)}
                    </option>
                  ))}
                </NiceSelect>
              </Field>
              <Field
                label={t("Kiungo (slug)")}
                htmlFor="news-slug"
                hint={`/news/${slugify(d.slug || d.title) || "…"}`}
              >
                <input
                  id="news-slug"
                  className={adminInput}
                  value={d.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    patch({ slug: e.target.value });
                  }}
                />
              </Field>
            </div>

            {d.category === "matukio" && (
              <div className="grid gap-4 rounded-xl border border-primary/30 bg-primary/5 p-3 sm:grid-cols-2">
                <Field label={t("Tarehe ya tukio")} htmlFor="news-date">
                  <div className="relative">
                    <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="news-date"
                      type="date"
                      className={cn(adminInput, "pl-9")}
                      value={d.event_date}
                      onChange={(e) => patch({ event_date: e.target.value })}
                    />
                  </div>
                </Field>
                <Field label={t("Mahali")} htmlFor="news-location">
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="news-location"
                      className={cn(adminInput, "pl-9")}
                      value={d.location}
                      maxLength={160}
                      onChange={(e) => patch({ location: e.target.value })}
                      placeholder="DIT, Dar es Salaam"
                    />
                  </div>
                </Field>
              </div>
            )}

            <Field
              label={t("Muhtasari")}
              htmlFor="news-summary"
              hint={`${d.summary.length}/400 · ${t("Huonekana kwenye kadi ya habari.")}`}
            >
              <textarea
                id="news-summary"
                className={adminTextarea}
                rows={2}
                maxLength={400}
                value={d.summary}
                onChange={(e) => patch({ summary: e.target.value })}
              />
            </Field>

            <Field
              label={t("Habari kamili")}
              htmlFor="news-body"
              hint={t(
                "Acha mstari mtupu kati ya aya. Unaweza kutumia Markdown: **nzito**, ## kichwa, - orodha.",
              )}
            >
              <textarea
                id="news-body"
                className={adminTextarea}
                rows={9}
                value={d.body}
                onChange={(e) => patch({ body: e.target.value })}
              />
            </Field>
          </section>

          <section className="space-y-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <ImageIcon className="h-4 w-4 text-primary" /> {t("Picha")}
            </h3>
            <ImageManager
              bucket={NEWS_BUCKET}
              ownerId={ownerId}
              images={d.images}
              cover={d.cover}
              max={12}
              onChange={(next) => patch({ images: next.images, cover: next.cover })}
            />
          </section>

          <section className="space-y-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <Film className="h-4 w-4 text-primary" /> {t("Video")}
            </h3>
            <NewsVideoManager
              ownerId={ownerId}
              videos={d.videos}
              onChange={(videos) => patch({ videos })}
            />
          </section>

          <section className="rounded-xl border border-border">
            <button
              type="button"
              onClick={() => setShowEn((v) => !v)}
              className="flex w-full items-center justify-between gap-2 p-3 text-left text-sm font-semibold"
              aria-expanded={showEn}
            >
              <span className="flex items-center gap-2">
                <Languages className="h-4 w-4 text-primary" /> {t("Toleo la Kiingereza")}
                <span className="font-normal text-muted-foreground">({t("si lazima")})</span>
              </span>
              <span className="text-xs text-primary">{showEn ? t("Ficha") : t("Onyesha")}</span>
            </button>
            {showEn && (
              <div className="space-y-4 border-t border-border p-3">
                <Field label="Title" htmlFor="news-title-en">
                  <input
                    id="news-title-en"
                    className={adminInput}
                    value={d.title_en}
                    maxLength={200}
                    onChange={(e) => patch({ title_en: e.target.value })}
                  />
                </Field>
                <Field label="Summary" htmlFor="news-summary-en">
                  <textarea
                    id="news-summary-en"
                    className={adminTextarea}
                    rows={2}
                    maxLength={400}
                    value={d.summary_en}
                    onChange={(e) => patch({ summary_en: e.target.value })}
                  />
                </Field>
                <Field label="Full story" htmlFor="news-body-en">
                  <textarea
                    id="news-body-en"
                    className={adminTextarea}
                    rows={7}
                    value={d.body_en}
                    onChange={(e) => patch({ body_en: e.target.value })}
                  />
                </Field>
              </div>
            )}
          </section>

          <section className="grid gap-4 rounded-xl bg-secondary/50 p-3 sm:grid-cols-2">
            <Field label={t("Hali")} htmlFor="news-status">
              <NiceSelect
                id="news-status"
                value={d.status}
                onChange={(e) => patch({ status: e.target.value as ContentStatus })}
              >
                <option value="draft">{t("Rasimu")}</option>
                <option value="published">{t("Imechapishwa")}</option>
              </NiceSelect>
            </Field>
            <label className="flex items-center justify-between gap-3 self-end rounded-lg bg-background px-3 py-2.5 text-sm">
              <span>
                <span className="block font-medium">{t("Weka juu")}</span>
                <span className="text-xs text-muted-foreground">
                  {t("Huonekana kwanza kwenye ukurasa wa Habari.")}
                </span>
              </span>
              <Switch checked={d.featured} onCheckedChange={(featured) => patch({ featured })} />
            </label>
          </section>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
              {t("Ghairi")}
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="animate-spin" />}
              {d.status === "published" ? t("Hifadhi na uchapishe") : t("Hifadhi rasimu")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
