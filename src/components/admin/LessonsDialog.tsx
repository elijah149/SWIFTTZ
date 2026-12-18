import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Link2,
  Pencil,
  PlayCircle,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { Field } from "@/components/admin/AdminUI";
import { courseText } from "@/lib/academy";
import {
  FormGrid,
  OrderButtons,
  adminInput,
  adminTextarea,
  moveRow,
  useAdminRows,
} from "@/components/admin/CatalogKit";
import {
  db,
  dbErrorMessage,
  type CourseLessonRow,
  type CourseMaterialRow,
  type CourseRow,
  type LessonKind,
  type MaterialKind,
} from "@/lib/db";
import {
  MATERIAL_ACCEPT,
  MAX_MATERIAL_BYTES,
  formatBytes,
  kindForFile,
  removeMaterialFile,
  titleFromFile,
  uploadMaterialFile,
  withMaterialHrefs,
} from "@/lib/course-materials";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

type LessonForm = {
  id: string | null;
  title: string;
  kind: LessonKind;
  video_url: string;
  duration: string;
  summary: string;
  content: string;
  is_preview: boolean;
  published: boolean;
};

const emptyLesson: LessonForm = {
  id: null,
  title: "",
  kind: "video",
  video_url: "",
  duration: "",
  summary: "",
  content: "",
  is_preview: false,
  published: true,
};

/** Admin: lessons (video / reading / exercise) and learning materials of a course. */
export function LessonsDialog({ course, onClose }: { course: CourseRow; onClose: () => void }) {
  const { t, language } = useI18n();
  const lessons = useAdminRows<CourseLessonRow>("course_lessons", {
    column: "course_id",
    value: course.id,
  });
  const materials = useAdminRows<CourseMaterialRow>("course_materials", {
    column: "course_id",
    value: course.id,
  });
  const [tab, setTab] = useState<"lessons" | "materials">("lessons");
  const [lesson, setLesson] = useState<LessonForm | null>(null);
  const [mat, setMat] = useState({
    title: "",
    kind: "pdf" as MaterialKind,
    url: "",
    members_only: true,
  });
  const [source, setSource] = useState<"upload" | "link">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [dragging, setDragging] = useState(false);

  function pickFile(f: File | null) {
    if (f && f.size > MAX_MATERIAL_BYTES) {
      toast.error(t("Faili ni kubwa kuliko MB 50."));
      setFileInputKey((k) => k + 1);
      return;
    }
    setFile(f);
    if (f)
      setMat((m) => ({
        ...m,
        title: m.title.trim() ? m.title : titleFromFile(f.name),
        kind: kindForFile(f.name),
      }));
  }

  async function openMaterial(row: CourseMaterialRow) {
    const [withHref] = await withMaterialHrefs([row]);
    if (withHref?.href) window.open(withHref.href, "_blank", "noopener");
    else toast.error(t("Faili halikupatikana."));
  }

  async function saveLesson(e: FormEvent) {
    e.preventDefault();
    if (!lesson || lesson.title.trim().length < 2) {
      toast.error(t("Weka jina la somo."));
      return;
    }
    const minutes = lesson.duration.trim() ? Number(lesson.duration) : null;
    const payload: Partial<CourseLessonRow> = {
      course_id: course.id,
      title: lesson.title.trim(),
      kind: lesson.kind,
      video_url: lesson.video_url.trim() || null,
      duration_minutes: minutes !== null && Number.isFinite(minutes) ? Math.round(minutes) : null,
      summary: lesson.summary.trim() || null,
      content: lesson.content.trim() || null,
      is_preview: lesson.is_preview,
      status: lesson.published ? "published" : "draft",
    };
    const result = lesson.id
      ? await db.from("course_lessons").update(payload).eq("id", lesson.id)
      : await db
          .from("course_lessons")
          .insert({ ...payload, sort_order: (lessons.rows.at(-1)?.sort_order ?? 0) + 10 });
    if (result.error) {
      toast.error(dbErrorMessage(result.error, "Somo halikuhifadhiwa."));
      return;
    }
    toast.success(t("Somo limehifadhiwa."));
    setLesson(null);
    await lessons.reload();
  }

  async function deleteLesson(id: string) {
    const { error } = await db.from("course_lessons").delete().eq("id", id);
    if (error) toast.error(dbErrorMessage(error, "Halikufutwa."));
    else await lessons.reload();
  }

  async function addMaterial(e: FormEvent) {
    e.preventDefault();
    if (mat.title.trim().length < 2) {
      toast.error(t("Weka jina la nyaraka."));
      return;
    }
    let filePath: string | null = null;
    if (source === "upload") {
      if (!file) {
        toast.error(t("Chagua faili kutoka kwenye kompyuta."));
        return;
      }
      setUploading(true);
      try {
        filePath = await uploadMaterialFile(course.id, file);
      } catch (err) {
        setUploading(false);
        toast.error(
          err instanceof Error && err.message === "too-large"
            ? t("Faili ni kubwa kuliko MB 50.")
            : t("Faili halikupakiwa. Hakikisha aina ya faili inaruhusiwa."),
        );
        return;
      }
    } else if (!/^https?:\/\//.test(mat.url.trim())) {
      toast.error(t("Weka jina na link sahihi (https://...)."));
      return;
    }
    const { error } = await db.from("course_materials").insert({
      course_id: course.id,
      title: mat.title.trim(),
      kind: mat.kind,
      url: source === "link" ? mat.url.trim() : null,
      file_path: filePath,
      file_name: file && source === "upload" ? file.name : null,
      file_size: file && source === "upload" ? file.size : null,
      members_only: mat.members_only,
      sort_order: (materials.rows.at(-1)?.sort_order ?? 0) + 10,
    });
    setUploading(false);
    if (error) {
      await removeMaterialFile(filePath);
      toast.error(dbErrorMessage(error, "Haikuhifadhiwa."));
      return;
    }
    toast.success(source === "upload" ? t("Faili limepakiwa.") : t("Nyaraka imeongezwa."));
    setMat({ title: "", kind: "pdf", url: "", members_only: mat.members_only });
    setFile(null);
    setFileInputKey((k) => k + 1);
    await materials.reload();
  }

  async function deleteMaterial(id: string) {
    const row = materials.rows.find((r) => r.id === id);
    const { error } = await db.from("course_materials").delete().eq("id", id);
    if (!error) await removeMaterialFile(row?.file_path ?? null);
    if (error) toast.error(dbErrorMessage(error, "Haikufutwa."));
    else await materials.reload();
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto">
        <DialogHeader className="space-y-0 border-b border-border pb-4 text-left">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <BookOpen className="h-6 w-6" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                {t("Maudhui ya kozi")}
              </p>
              <DialogTitle className="mt-0.5 font-display text-xl">
                {courseText(course, language).title}
              </DialogTitle>
              <DialogDescription className="mt-1">
                {t(
                  "Masomo ya video (YouTube, Vimeo au .mp4), masomo ya kusoma, mazoezi na nyaraka. Wanafunzi waliojiandikisha wanafuatilia maendeleo yao kwa kila somo.",
                )}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div role="tablist" className="grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1">
          {(
            [
              ["lessons", "Masomo", lessons.rows.length, PlayCircle],
              ["materials", "Nyaraka", materials.rows.length, FileText],
            ] as const
          ).map(([key, label, n, Icon]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={cn(
                "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-colors",
                tab === key
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className={cn("h-4 w-4", tab === key && "text-primary")} aria-hidden />
              {t(label)}
              <span
                className={cn(
                  "min-w-6 rounded-full px-1.5 py-0.5 text-[11px] tabular-nums",
                  tab === key
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground",
                )}
              >
                {n}
              </span>
            </button>
          ))}
        </div>

        {tab === "lessons" ? (
          <div className="space-y-4">
            {lessons.rows.length === 0 && !lesson && (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-border px-6 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <PlayCircle className="h-6 w-6" aria-hidden />
                </span>
                <p className="mt-3 font-semibold">{t("Bado hakuna masomo")}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("Ongeza somo la kwanza: video, kusoma, zoezi au maswali.")}
                </p>
              </div>
            )}
            <ul
              className={cn(
                "divide-y divide-border overflow-hidden rounded-2xl border border-border",
                lessons.rows.length === 0 && "hidden",
              )}
            >
              {lessons.rows.map((row, i) => (
                <li
                  key={row.id}
                  className="flex items-center gap-3 bg-card px-3 py-2.5 transition-colors hover:bg-secondary/40"
                >
                  <OrderButtons
                    first={i === 0}
                    last={i === lessons.rows.length - 1}
                    onUp={() =>
                      void moveRow("course_lessons", lessons.rows, i, -1).then(
                        (r) => r && lessons.setRows(r),
                      )
                    }
                    onDown={() =>
                      void moveRow("course_lessons", lessons.rows, i, 1).then(
                        (r) => r && lessons.setRows(r),
                      )
                    }
                  />
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-display text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{row.title}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-1.5 py-0.5 font-medium capitalize">
                        <PlayCircle className="h-3 w-3" aria-hidden /> {row.kind}
                      </span>
                      {row.duration_minutes ? <span>{row.duration_minutes} min</span> : null}
                      {row.is_preview && (
                        <span className="rounded-md bg-sky-500/10 px-1.5 py-0.5 font-medium text-sky-700 dark:text-sky-300">
                          {t("bure kuangalia")}
                        </span>
                      )}
                      {row.status === "draft" && (
                        <span className="rounded-md bg-amber-500/15 px-1.5 py-0.5 font-medium text-amber-700 dark:text-amber-300">
                          {t("rasimu")}
                        </span>
                      )}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setLesson({
                        id: row.id,
                        title: row.title,
                        kind: row.kind,
                        video_url: row.video_url ?? "",
                        duration: row.duration_minutes ? String(row.duration_minutes) : "",
                        summary: row.summary ?? "",
                        content: row.content ?? "",
                        is_preview: row.is_preview,
                        published: row.status === "published",
                      })
                    }
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive"
                    onClick={() => void deleteLesson(row.id)}
                  >
                    <Trash2 />
                  </Button>
                </li>
              ))}
            </ul>

            {lesson ? (
              <form
                onSubmit={(e) => void saveLesson(e)}
                className="space-y-4 rounded-2xl border border-primary/40 bg-primary/[0.03] p-5"
              >
                <p className="font-display text-base font-semibold">
                  {lesson.id ? t("Hariri somo") : t("Somo jipya")}
                </p>
                <FormGrid>
                  <Field label={t("Jina la somo")} className="sm:col-span-2">
                    <input
                      value={lesson.title}
                      onChange={(e) => setLesson({ ...lesson, title: e.target.value })}
                      className={adminInput}
                    />
                  </Field>
                  <Field label={t("Aina")}>
                    <NiceSelect
                      value={lesson.kind}
                      onChange={(e) => setLesson({ ...lesson, kind: e.target.value as LessonKind })}
                      className={adminInput}
                    >
                      <option value="video">Video</option>
                      <option value="reading">{t("Kusoma")}</option>
                      <option value="exercise">{t("Zoezi")}</option>
                      <option value="quiz">{t("Maswali")}</option>
                    </NiceSelect>
                  </Field>
                  <Field label={t("Dakika")}>
                    <input
                      type="number"
                      min={0}
                      value={lesson.duration}
                      onChange={(e) => setLesson({ ...lesson, duration: e.target.value })}
                      className={adminInput}
                    />
                  </Field>
                  <Field
                    label={t("Link ya video")}
                    hint="YouTube, Vimeo au .mp4"
                    className="sm:col-span-2"
                  >
                    <input
                      value={lesson.video_url}
                      onChange={(e) => setLesson({ ...lesson, video_url: e.target.value })}
                      placeholder="https://youtu.be/..."
                      className={adminInput}
                    />
                  </Field>
                  <Field label={t("Muhtasari")} className="sm:col-span-2">
                    <input
                      value={lesson.summary}
                      onChange={(e) => setLesson({ ...lesson, summary: e.target.value })}
                      className={adminInput}
                    />
                  </Field>
                  <Field label={t("Maudhui / maelekezo")} className="sm:col-span-2">
                    <textarea
                      rows={5}
                      value={lesson.content}
                      onChange={(e) => setLesson({ ...lesson, content: e.target.value })}
                      className={adminTextarea}
                    />
                  </Field>
                </FormGrid>
                <div className="flex flex-wrap items-center gap-6">
                  <label className="flex items-center gap-2 text-sm">
                    <Switch
                      checked={lesson.published}
                      onCheckedChange={(v) => setLesson({ ...lesson, published: v })}
                    />
                    {t("Imechapishwa")}
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <Switch
                      checked={lesson.is_preview}
                      onCheckedChange={(v) => setLesson({ ...lesson, is_preview: v })}
                    />
                    {t("Bure kuangalia (preview) bila kujiandikisha")}
                  </label>
                </div>
                <div className="flex gap-2">
                  <Button type="submit">{t("Hifadhi somo")}</Button>
                  <Button type="button" variant="ghost" onClick={() => setLesson(null)}>
                    {t("Ghairi")}
                  </Button>
                </div>
              </form>
            ) : (
              <Button onClick={() => setLesson(emptyLesson)}>
                <Plus /> {t("Ongeza somo")}
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {materials.rows.length === 0 ? (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-border px-6 py-8 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <FileText className="h-6 w-6" aria-hidden />
                </span>
                <p className="mt-3 font-semibold">{t("Bado hakuna nyaraka")}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("Pakia PDF, slaidi, code au mafaili ya mazoezi kutoka kwenye kompyuta yako.")}
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
                {materials.rows.map((row) => {
                  const ft = fileTone(row);
                  return (
                    <li
                      key={row.id}
                      className="flex items-center gap-3 bg-card px-3 py-2.5 transition-colors hover:bg-secondary/40"
                    >
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[10px] font-bold uppercase",
                          ft.cls,
                        )}
                      >
                        {ft.label}
                      </span>
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => void openMaterial(row)}
                          className="block max-w-full truncate text-left text-sm font-semibold hover:text-primary hover:underline"
                        >
                          {row.title}
                        </button>
                        <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                          {row.file_path ? (
                            <span className="inline-flex items-center gap-1">
                              <Upload className="h-3 w-3" aria-hidden />{" "}
                              {row.file_name ?? t("Faili")}
                              {row.file_size ? ` · ${formatBytes(row.file_size)}` : ""}
                            </span>
                          ) : (
                            <span className="inline-flex max-w-56 items-center gap-1 truncate">
                              <Link2 className="h-3 w-3 shrink-0" aria-hidden /> {hostOf(row.url)}
                            </span>
                          )}
                          <span
                            className={cn(
                              "rounded-md px-1.5 py-0.5 font-medium",
                              row.members_only
                                ? "bg-violet-500/10 text-violet-700 dark:text-violet-300"
                                : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
                            )}
                          >
                            {row.members_only ? t("Waliojiandikisha") : t("Wote")}
                          </span>
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        title={t("Fungua")}
                        aria-label={t("Fungua")}
                        onClick={() => void openMaterial(row)}
                      >
                        {row.file_path ? <Download /> : <ExternalLink />}
                      </Button>
                      <ConfirmDialog
                        title={t("Futa nyaraka hii?")}
                        description={
                          row.file_path
                            ? t("Faili litafutwa kabisa kwenye hifadhi.")
                            : t("Kiungo kitaondolewa kwenye kozi.")
                        }
                        confirmLabel={t("Futa")}
                        onConfirm={() => deleteMaterial(row.id)}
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
                      />
                    </li>
                  );
                })}
              </ul>
            )}
            <form
              onSubmit={(e) => void addMaterial(e)}
              className="space-y-4 rounded-2xl border border-border bg-secondary/20 p-5"
            >
              <p className="font-display text-base font-semibold">{t("Ongeza nyaraka")}</p>
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-secondary p-1 text-sm font-medium">
                {(
                  [
                    ["upload", Upload, "Pakia kutoka kompyuta"],
                    ["link", Link2, "Weka kiungo (link)"],
                  ] as const
                ).map(([id, Icon, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSource(id)}
                    className={cn(
                      "flex items-center justify-center gap-1.5 rounded-md py-1.5",
                      source === id ? "bg-card shadow-sm" : "text-muted-foreground",
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden /> {t(label)}
                  </button>
                ))}
              </div>
              {source === "upload" && (
                <label
                  className={cn(
                    "flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed bg-card px-4 py-7 text-center transition-colors",
                    dragging
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/60",
                  )}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    pickFile(e.dataTransfer.files?.[0] ?? null);
                  }}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Upload className="h-5 w-5" aria-hidden />
                  </span>
                  {file ? (
                    <span className="text-sm font-medium">
                      {file.name}{" "}
                      <span className="text-muted-foreground">· {formatBytes(file.size)}</span>
                    </span>
                  ) : (
                    <span className="text-sm">
                      <span className="font-semibold text-primary">{t("Chagua faili")}</span>{" "}
                      {t("au livute hapa")}
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground">
                    {t("PDF, PowerPoint, Word, Excel, ZIP, .ino, .py, picha, MP4 · hadi MB 50")}
                  </span>
                  <input
                    key={fileInputKey}
                    type="file"
                    accept={MATERIAL_ACCEPT}
                    className="sr-only"
                    onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
                  />
                </label>
              )}
              <FormGrid>
                <Field label={t("Jina la nyaraka")}>
                  <input
                    value={mat.title}
                    onChange={(e) => setMat({ ...mat, title: e.target.value })}
                    className={adminInput}
                  />
                </Field>
                <Field label={t("Aina")}>
                  <NiceSelect
                    value={mat.kind}
                    onChange={(e) => setMat({ ...mat, kind: e.target.value as MaterialKind })}
                    className={adminInput}
                  >
                    <option value="pdf">PDF</option>
                    <option value="slides">Slides</option>
                    <option value="file">{t("Faili")}</option>
                    <option value="link">Link</option>
                  </NiceSelect>
                </Field>
                {source === "link" && (
                  <Field
                    label="Link (https://...)"
                    hint={t("Mfano link ya Google Drive, YouTube au Wokwi.")}
                    className="sm:col-span-2"
                  >
                    <input
                      value={mat.url}
                      onChange={(e) => setMat({ ...mat, url: e.target.value })}
                      className={adminInput}
                    />
                  </Field>
                )}
              </FormGrid>
              <label className="flex items-center gap-2 text-sm">
                <Switch
                  checked={mat.members_only}
                  onCheckedChange={(v) => setMat({ ...mat, members_only: v })}
                />
                {t("Kwa waliojiandikisha pekee")}
              </label>
              <Button type="submit" variant="outline" disabled={uploading}>
                {source === "upload" ? <Upload /> : <Plus />}
                {uploading
                  ? t("Inapakia...")
                  : source === "upload"
                    ? t("Pakia na uongeze")
                    : t("Ongeza nyaraka")}
              </Button>
            </form>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function hostOf(url: string | null) {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Short label and colour for a material's file type. */
function fileTone(row: CourseMaterialRow): { label: string; cls: string } {
  const ext = (row.file_name ?? "").toLowerCase().split(".").pop() ?? "";
  if (!row.file_path) return { label: "URL", cls: "bg-sky-500/12 text-sky-700 dark:text-sky-300" };
  if (ext === "pdf") return { label: "PDF", cls: "bg-red-500/12 text-red-700 dark:text-red-300" };
  if (["ppt", "pptx", "odp"].includes(ext))
    return { label: ext, cls: "bg-orange-500/12 text-orange-700 dark:text-orange-300" };
  if (["doc", "docx", "odt"].includes(ext))
    return { label: ext, cls: "bg-blue-500/12 text-blue-700 dark:text-blue-300" };
  if (["xls", "xlsx", "ods", "csv"].includes(ext))
    return { label: ext, cls: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300" };
  if (["ino", "py", "c", "cpp", "h", "zip"].includes(ext))
    return { label: ext, cls: "bg-violet-500/12 text-violet-700 dark:text-violet-300" };
  return { label: ext.slice(0, 4) || "FILE", cls: "bg-secondary text-foreground" };
}
