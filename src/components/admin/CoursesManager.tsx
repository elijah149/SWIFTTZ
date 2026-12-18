import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  Eye,
  EyeOff,
  FileText,
  ListVideo,
  GraduationCap,
  Pencil,
  PlayCircle,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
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
import { LessonsDialog } from "@/components/admin/LessonsDialog";
import { CourseTeachersDialog } from "@/components/admin/CourseTeachersDialog";
import { raw } from "@/lib/classroom";
import { StatusPill } from "@/components/academy/Cover";
import { useAuth } from "@/lib/auth";
import {
  COURSE_AVAILABILITY,
  PHOTO_KEYS,
  courseCover,
  iconFor,
  themeFor,
  courseText,
  useCourseCategories,
} from "@/lib/academy";
import {
  BUCKETS,
  asImages,
  db,
  dbErrorMessage,
  slugify,
  type ContentImage,
  type CourseAvailability,
  type CourseRow,
} from "@/lib/db";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

type Form = {
  id: string | null;
  title: string;
  slug: string;
  category: string;
  level: string;
  duration: string;
  price: string;
  availability: CourseAvailability;
  published: boolean;
  featured: boolean;
  summary: string;
  description: string;
  skills: string;
  topics: string;
  exercises: string;
  cover: string | null;
  images: ContentImage[];
  photoKey: string;
  titleEn: string;
  summaryEn: string;
  descriptionEn: string;
  durationEn: string;
  skillsEn: string;
  topicsEn: string;
  exercisesEn: string;
};

function toForm(row: CourseRow | null, defaultCategory: string): Form {
  return {
    id: row?.id ?? null,
    title: row?.title ?? "",
    slug: row?.slug ?? "",
    category: row?.category ?? defaultCategory,
    level: row?.level ?? "Beginner",
    duration: row?.duration ?? "",
    price: row?.price === null || row?.price === undefined ? "" : String(row.price),
    availability: row?.availability ?? "coming_soon",
    published: row ? row.status === "published" : true,
    featured: row?.featured ?? false,
    summary: row?.summary ?? "",
    description: row?.description ?? "",
    skills: listToLines(row?.skills),
    topics: listToLines(row?.topics),
    exercises: listToLines(row?.exercises),
    cover: row?.cover_image ?? null,
    images: asImages(row?.images),
    photoKey: row?.photo_key ?? "",
    titleEn: row?.title_en ?? "",
    summaryEn: row?.summary_en ?? "",
    descriptionEn: row?.description_en ?? "",
    durationEn: row?.duration_en ?? "",
    skillsEn: listToLines(row?.skills_en),
    topicsEn: listToLines(row?.topics_en),
    exercisesEn: listToLines(row?.exercises_en),
  };
}

export function CoursesManager() {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const { rows, setRows, loading, error, reload } = useAdminRows<CourseRow>("courses");
  const categories = useCourseCategories();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [availability, setAvailability] = useState<"all" | CourseAvailability | "draft">("all");
  const [form, setForm] = useState<Form | null>(null);
  const [saving, setSaving] = useState(false);
  const [lessonsFor, setLessonsFor] = useState<CourseRow | null>(null);
  const [teachersFor, setTeachersFor] = useState<CourseRow | null>(null);
  const [teacherCounts, setTeacherCounts] = useState<Record<string, number>>({});
  const loadTeacherCounts = useCallback(async () => {
    const { data } = await raw.from("course_instructors").select("course_id").limit(5000);
    const out: Record<string, number> = {};
    for (const r of (data ?? []) as { course_id: string }[])
      out[r.course_id] = (out[r.course_id] ?? 0) + 1;
    setTeacherCounts(out);
  }, []);
  useEffect(() => {
    void loadTeacherCounts();
  }, [loadTeacherCounts]);
  const [contentCounts, setContentCounts] = useState<
    Record<string, { lessons: number; files: number }>
  >({});
  const loadCounts = useCallback(async () => {
    const [l, m] = await Promise.all([
      db.from("course_lessons").select("course_id").limit(5000),
      db.from("course_materials").select("course_id").limit(5000),
    ]);
    const out: Record<string, { lessons: number; files: number }> = {};
    for (const r of (l.data ?? []) as { course_id: string }[])
      (out[r.course_id] ??= { lessons: 0, files: 0 }).lessons++;
    for (const r of (m.data ?? []) as { course_id: string }[])
      (out[r.course_id] ??= { lessons: 0, files: 0 }).files++;
    setContentCounts(out);
  }, []);
  useEffect(() => {
    void loadCounts();
  }, [loadCounts]);

  const catName = useMemo(
    () => new Map(categories.data.map((c) => [c.slug, t(c.name)])),
    [categories.data, t],
  );
  const catIcon = useMemo(
    () => new Map(categories.data.map((c) => [c.slug, c.icon])),
    [categories.data],
  );
  const catTrack = useMemo(
    () => new Map(categories.data.map((c) => [c.slug, c.track])),
    [categories.data],
  );

  const needle = query.trim().toLowerCase();
  const visible = rows.filter((row) => {
    if (category !== "all" && row.category !== category) return false;
    if (availability === "draft" && row.status !== "draft") return false;
    if (availability !== "all" && availability !== "draft" && row.availability !== availability)
      return false;
    return (
      !needle || `${row.title} ${row.title_en ?? ""} ${row.slug}`.toLowerCase().includes(needle)
    );
  });
  const filtering = needle !== "" || category !== "all" || availability !== "all";

  async function quickUpdate(row: CourseRow, patch: Partial<CourseRow>) {
    const { error: err } = await db.from("courses").update(patch).eq("id", row.id);
    if (err) {
      toast.error(dbErrorMessage(err, "Haikuhifadhiwa."));
      return;
    }
    setRows((current) => current.map((r) => (r.id === row.id ? { ...r, ...patch } : r)));
  }

  async function move(index: number, dir: -1 | 1) {
    const next = await moveRow("courses", rows, index, dir);
    if (next) setRows(next);
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!form) return;
    const title = form.title.trim();
    const slug = slugify(form.slug || title);
    if (title.length < 3 || !slug) {
      toast.error(t("Weka jina la kozi (angalau herufi 3)."));
      return;
    }
    const price = form.price.trim() === "" ? null : Number(form.price);
    if (price !== null && (!Number.isFinite(price) || price < 0)) {
      toast.error(t("Ada si sahihi."));
      return;
    }
    const payload: Partial<CourseRow> = {
      title,
      slug,
      category: form.category || null,
      track: catTrack.get(form.category) ?? "technical",
      level: form.level || null,
      duration: form.duration.trim() || null,
      price,
      availability: form.availability,
      status: form.published ? "published" : "draft",
      featured: form.featured,
      summary: form.summary.trim() || null,
      description: form.description.trim() || null,
      skills: linesToList(form.skills),
      topics: linesToList(form.topics),
      exercises: linesToList(form.exercises),
      cover_image: form.cover,
      images: form.images,
      photo_key: form.photoKey || null,
      icon: null,
      title_en: form.titleEn.trim() || null,
      summary_en: form.summaryEn.trim() || null,
      description_en: form.descriptionEn.trim() || null,
      duration_en: form.durationEn.trim() || null,
      skills_en: linesToList(form.skillsEn),
      topics_en: linesToList(form.topicsEn),
      exercises_en: linesToList(form.exercisesEn),
    };
    setSaving(true);
    const result = form.id
      ? await db.from("courses").update(payload).eq("id", form.id)
      : await db
          .from("courses")
          .insert({ ...payload, sort_order: (rows.at(-1)?.sort_order ?? 0) + 10 });
    setSaving(false);
    if (result.error) {
      toast.error(dbErrorMessage(result.error, "Kozi haikuhifadhiwa."));
      return;
    }
    toast.success(form.id ? t("Kozi imesasishwa.") : t("Kozi mpya imeongezwa."));
    setForm(null);
    await reload();
  }

  async function remove(row: CourseRow) {
    const { error: err } = await db.from("courses").delete().eq("id", row.id);
    if (err) {
      toast.error(dbErrorMessage(err, "Kozi haikufutwa."));
      return;
    }
    toast.success(t("Kozi imefutwa."));
    setRows((current) => current.filter((r) => r.id !== row.id));
  }

  const count = (fn: (r: CourseRow) => boolean) => rows.filter(fn).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Academy"
        description={t(
          "Ongeza, hariri, panga na futa kozi. Weka hali (Inapatikana, Inakuja, Inaandaliwa) na ongeza masomo ya video na nyaraka.",
        )}
        action={
          <>
            <Button variant="outline" onClick={() => void reload()}>
              <RefreshCw /> {t("Pakia upya")}
            </Button>
            <Button onClick={() => setForm(toForm(null, categories.data[0]?.slug ?? ""))}>
              <Plus /> {t("Kozi mpya")}
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <StatCard
          label={t("Kozi zote")}
          value={rows.length}
          active={availability === "all"}
          onClick={() => setAvailability("all")}
          dot="bg-primary"
        />
        {(Object.keys(COURSE_AVAILABILITY) as CourseAvailability[]).map((key) => (
          <StatCard
            key={key}
            dot={COURSE_AVAILABILITY[key].dot}
            label={t(COURSE_AVAILABILITY[key].label)}
            value={count((r) => r.availability === key)}
            active={availability === key}
            onClick={() => setAvailability(key)}
          />
        ))}
        <StatCard
          dot="bg-slate-400"
          label={t("Rasimu (hazionekani)")}
          value={count((r) => r.status === "draft")}
          active={availability === "draft"}
          onClick={() => setAvailability("draft")}
        />
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">{t("Tafuta kozi...")}</span>
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Tafuta kozi...")}
            className={`${adminInput} border-transparent bg-secondary/60 pl-9 focus:bg-background`}
          />
        </label>
        <NiceSelect
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={`${adminInput} sm:w-72`}
          aria-label={t("Kundi")}
        >
          <option value="all">{t("Makundi yote")}</option>
          {categories.data.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.code ? `${c.code}. ` : ""}
              {t(c.name)}
            </option>
          ))}
        </NiceSelect>
        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <span className="whitespace-nowrap text-xs text-muted-foreground">
            {t("Inaonyesha")} {visible.length} / {rows.length}
          </span>
          {filtering && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery("");
                setCategory("all");
                setAvailability("all");
              }}
            >
              <X /> {t("Ondoa vichujio")}
            </Button>
          )}
        </div>
      </div>

      {error ? (
        <EmptyState title={t("Kozi hazikupakia")} text={error} />
      ) : loading ? (
        <TableLoading rows={6} columns={5} />
      ) : visible.length === 0 ? (
        <EmptyState title={t("Hakuna kozi")} text={t("Ongeza kozi mpya au badilisha vichujio.")} />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
          <table className="w-full min-w-[840px] text-sm">
            <thead className="border-b border-border bg-secondary/40 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="w-10 px-2 py-3" />
                <th className="px-3 py-3">{t("Kozi")}</th>
                <th className="px-3 py-3">{t("Maudhui")}</th>
                <th className="px-3 py-3">{t("Hali")}</th>
                <th className="px-3 py-3">{t("Website")}</th>
                <th className="px-3 py-3 text-right">{t("Vitendo")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visible.map((row) => {
                const index = rows.findIndex((r) => r.id === row.id);
                const cover = courseCover(row);
                return (
                  <tr
                    key={row.id}
                    className="group align-middle transition-colors hover:bg-secondary/30"
                  >
                    <td className="px-2 py-3">
                      {!filtering && (
                        <OrderButtons
                          first={index === 0}
                          last={index === rows.length - 1}
                          onUp={() => void move(index, -1)}
                          onDown={() => void move(index, 1)}
                        />
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3">
                        <CourseThumb
                          row={row}
                          cover={cover}
                          icon={catIcon.get(row.category ?? "") ?? row.icon}
                        />
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 truncate font-semibold">
                            <span className="truncate">{courseText(row, language).title}</span>
                            {row.featured && (
                              <Star
                                className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-500"
                                aria-label={t("Kozi maalum (featured)")}
                              />
                            )}
                          </p>
                          <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 truncate text-xs text-muted-foreground">
                            <span>{catName.get(row.category ?? "") ?? "—"}</span>
                            <span aria-hidden>·</span>
                            <span>{row.level ?? "—"}</span>
                            {row.duration && (
                              <>
                                <span aria-hidden>·</span>
                                <span>{row.duration}</span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5 whitespace-nowrap text-xs">
                        <span
                          title={`${contentCounts[row.id]?.lessons ?? 0} ${t("masomo")}`}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-md px-1.5 py-1 font-semibold tabular-nums",
                            contentCounts[row.id]?.lessons
                              ? "bg-primary/10 text-primary"
                              : "bg-secondary text-muted-foreground",
                          )}
                        >
                          <PlayCircle className="h-3.5 w-3.5" aria-hidden />
                          {contentCounts[row.id]?.lessons ?? 0}
                        </span>
                        <span
                          title={`${contentCounts[row.id]?.files ?? 0} ${t("nyaraka")}`}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-md px-1.5 py-1 font-semibold tabular-nums",
                            contentCounts[row.id]?.files
                              ? "bg-primary/10 text-primary"
                              : "bg-secondary text-muted-foreground",
                          )}
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden />
                          {contentCounts[row.id]?.files ?? 0}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <label className="relative inline-flex items-center">
                        <span
                          className={cn(
                            "pointer-events-none absolute left-3 h-2 w-2 rounded-full",
                            COURSE_AVAILABILITY[row.availability]?.dot,
                          )}
                          aria-hidden
                        />
                        <NiceSelect
                          value={row.availability}
                          onChange={(e) =>
                            void quickUpdate(row, {
                              availability: e.target.value as CourseAvailability,
                            })
                          }
                          className={cn(
                            "h-9 appearance-none rounded-full border-0 py-0 pl-7 pr-8 text-xs font-semibold ring-1 ring-inset",
                            COURSE_AVAILABILITY[row.availability]?.className,
                          )}
                          aria-label={t("Hali ya kozi")}
                        >
                          {(Object.keys(COURSE_AVAILABILITY) as CourseAvailability[]).map((key) => (
                            <option key={key} value={key}>
                              {t(COURSE_AVAILABILITY[key].label)}
                            </option>
                          ))}
                        </NiceSelect>
                        <span
                          className="pointer-events-none absolute right-3 text-[10px] opacity-60"
                          aria-hidden
                        >
                          ▼
                        </span>
                      </label>
                    </td>
                    <td className="px-3 py-3">
                      <label className="inline-flex items-center gap-2 text-xs font-medium">
                        <Switch
                          checked={row.status === "published"}
                          onCheckedChange={(checked) =>
                            void quickUpdate(row, { status: checked ? "published" : "draft" })
                          }
                          aria-label={t("Imechapishwa")}
                        />
                        {row.status === "published" ? (
                          <span className="hidden items-center gap-1 text-emerald-700 2xl:inline-flex dark:text-emerald-300">
                            <Eye className="h-3.5 w-3.5" aria-hidden /> {t("Inaonekana")}
                          </span>
                        ) : (
                          <span className="hidden items-center gap-1 text-muted-foreground 2xl:inline-flex">
                            <EyeOff className="h-3.5 w-3.5" aria-hidden /> {t("Imefichwa")}
                          </span>
                        )}
                      </label>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8"
                          onClick={() => setLessonsFor(row)}
                        >
                          <ListVideo /> {t("Maudhui")}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8"
                          title={t("Walimu wa kozi")}
                          onClick={() => setTeachersFor(row)}
                        >
                          <GraduationCap /> {t("Walimu")}
                          <span className="rounded-full bg-secondary px-1.5 text-xs">
                            {teacherCounts[row.id] ?? 0}
                          </span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          title={t("Hariri")}
                          aria-label={t("Hariri")}
                          onClick={() => setForm(toForm(row, ""))}
                        >
                          <Pencil />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          asChild
                          title={t("Angalia kwenye website")}
                        >
                          <Link
                            to="/academy/$slug"
                            params={{ slug: row.slug }}
                            target="_blank"
                            aria-label={t("Angalia kwenye website")}
                          >
                            <Eye />
                          </Link>
                        </Button>
                        <ConfirmDialog
                          trigger={
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                              title={t("Futa")}
                              aria-label={t("Futa")}
                            >
                              <Trash2 />
                            </Button>
                          }
                          title={t("Futa kozi?")}
                          description={`${row.title} — ${t("masomo, nyaraka na usajili wake vitafutwa pia.")}`}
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

      {/* Edit dialog */}
      <Dialog open={form !== null} onOpenChange={(open) => !open && setForm(null)}>
        <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto">
          {form && (
            <form onSubmit={(e) => void save(e)} className="space-y-5">
              <DialogHeader>
                <DialogTitle>{form.id ? t("Hariri kozi") : t("Kozi mpya")}</DialogTitle>
                <DialogDescription>
                  {t("Orodha (skills, mada, mazoezi): andika kitu kimoja kwa kila mstari.")}
                </DialogDescription>
              </DialogHeader>
              <FormGrid>
                <Field label={t("Jina la kozi")} className="sm:col-span-2">
                  <input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className={adminInput}
                  />
                </Field>
                <Field label="Slug (URL)" hint={t("Ikiachwa wazi itatengenezwa kutoka jina.")}>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className={adminInput}
                  />
                </Field>
                <Field label={t("Kundi")}>
                  <NiceSelect
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className={adminInput}
                  >
                    {categories.data.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.code ? `${c.code}. ` : ""}
                        {t(c.name)}
                      </option>
                    ))}
                  </NiceSelect>
                </Field>
                <Field label={t("Ngazi")}>
                  <NiceSelect
                    value={form.level}
                    onChange={(e) => setForm({ ...form, level: e.target.value })}
                    className={adminInput}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                  </NiceSelect>
                </Field>
                <Field label={t("Muda")} hint={t("Mfano: Saa 8 · Wiki 2")}>
                  <input
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    className={adminInput}
                  />
                </Field>
                <Field label={t("Hali ya kozi")}>
                  <NiceSelect
                    value={form.availability}
                    onChange={(e) =>
                      setForm({ ...form, availability: e.target.value as CourseAvailability })
                    }
                    className={adminInput}
                  >
                    {(Object.keys(COURSE_AVAILABILITY) as CourseAvailability[]).map((key) => (
                      <option key={key} value={key}>
                        {t(COURSE_AVAILABILITY[key].label)}
                      </option>
                    ))}
                  </NiceSelect>
                </Field>
                <Field
                  label={t("Ada (TZS)")}
                  hint={t("Acha wazi kama bado haijapangwa; 0 = bure.")}
                >
                  <input
                    type="number"
                    min={0}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className={adminInput}
                  />
                </Field>
                <div className="flex items-center gap-6 sm:col-span-2">
                  <label className="flex items-center gap-2 text-sm">
                    <Switch
                      checked={form.published}
                      onCheckedChange={(v) => setForm({ ...form, published: v })}
                    />
                    {t("Ionekane kwenye website")}
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <Switch
                      checked={form.featured}
                      onCheckedChange={(v) => setForm({ ...form, featured: v })}
                    />
                    {t("Kozi maalum (featured)")}
                  </label>
                </div>
                <Field label={t("Muhtasari mfupi")} className="sm:col-span-2">
                  <textarea
                    rows={2}
                    value={form.summary}
                    onChange={(e) => setForm({ ...form, summary: e.target.value })}
                    className={adminTextarea}
                  />
                </Field>
                <Field label={t("Maelezo ya kozi")} className="sm:col-span-2">
                  <textarea
                    rows={4}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className={adminTextarea}
                  />
                </Field>
                <Field label={t("Ujuzi utakaopatikana")}>
                  <textarea
                    rows={5}
                    value={form.skills}
                    onChange={(e) => setForm({ ...form, skills: e.target.value })}
                    className={adminTextarea}
                  />
                </Field>
                <Field label={t("Mada (topics)")}>
                  <textarea
                    rows={5}
                    value={form.topics}
                    onChange={(e) => setForm({ ...form, topics: e.target.value })}
                    className={adminTextarea}
                  />
                </Field>
                <Field label={t("Mazoezi ya vitendo")} className="sm:col-span-2">
                  <textarea
                    rows={3}
                    value={form.exercises}
                    onChange={(e) => setForm({ ...form, exercises: e.target.value })}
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
                    <Field label="Title (English)" className="sm:col-span-2">
                      <input
                        value={form.titleEn}
                        onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                        className={adminInput}
                      />
                    </Field>
                    <Field label="Duration (English)" hint="e.g. 8 hours · 2 weeks">
                      <input
                        value={form.durationEn}
                        onChange={(e) => setForm({ ...form, durationEn: e.target.value })}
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
                    <Field label="Skills (English)">
                      <textarea
                        rows={5}
                        value={form.skillsEn}
                        onChange={(e) => setForm({ ...form, skillsEn: e.target.value })}
                        className={adminTextarea}
                      />
                    </Field>
                    <Field label="Topics (English)">
                      <textarea
                        rows={5}
                        value={form.topicsEn}
                        onChange={(e) => setForm({ ...form, topicsEn: e.target.value })}
                        className={adminTextarea}
                      />
                    </Field>
                    <Field label="Practical exercises (English)" className="sm:col-span-2">
                      <textarea
                        rows={3}
                        value={form.exercisesEn}
                        onChange={(e) => setForm({ ...form, exercisesEn: e.target.value })}
                        className={adminTextarea}
                      />
                    </Field>
                  </FormGrid>
                </div>
              </details>

              <div className="space-y-3 rounded-xl border border-border p-4">
                <p className="text-sm font-medium">{t("Picha ya kozi")}</p>
                {user && (
                  <ImageManager
                    bucket={BUCKETS.courses}
                    ownerId={user.id}
                    images={form.images}
                    cover={form.cover}
                    multiple={false}
                    max={1}
                    onChange={({ images, cover }) => setForm({ ...form, images, cover })}
                  />
                )}
                <Field
                  label={t("Au tumia picha iliyopo kwenye website")}
                  hint={t(
                    "Hutumika kama hakuna picha iliyopakiwa. Ikikosekana, kozi inapata cover ya rangi ya kundi lake.",
                  )}
                >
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

      {teachersFor && (
        <CourseTeachersDialog
          course={teachersFor}
          onClose={(changed) => {
            setTeachersFor(null);
            if (changed) void loadTeacherCounts();
          }}
        />
      )}

      {lessonsFor && (
        <LessonsDialog
          course={lessonsFor}
          onClose={() => {
            setLessonsFor(null);
            void loadCounts();
          }}
        />
      )}

      <p className="text-xs text-muted-foreground">
        <StatusPill
          label={t(COURSE_AVAILABILITY.available.label)}
          className={COURSE_AVAILABILITY.available.className}
          dot={COURSE_AVAILABILITY.available.dot}
        />{" "}
        {t("ndiyo pekee inayoruhusu “Jiandikishe Sasa”. Hali nyingine zinaonyesha “Nijulishe”.")}
      </p>
    </div>
  );
}

function CourseThumb({
  row,
  cover,
  icon,
}: {
  row: CourseRow;
  cover: string | null;
  icon: string | null | undefined;
}) {
  const [broken, setBroken] = useState(false);
  const [c1, c2] = themeFor(row.category);
  const Icon = iconFor(icon);
  if (cover && !broken)
    return (
      <div className="h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-secondary ring-1 ring-border">
        <img
          src={cover}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
          onError={() => setBroken(true)}
        />
      </div>
    );
  return (
    <div
      className="flex h-11 w-16 shrink-0 items-center justify-center rounded-lg text-white shadow-inner"
      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
      aria-hidden
    >
      <Icon className="h-5 w-5 opacity-90" />
    </div>
  );
}
