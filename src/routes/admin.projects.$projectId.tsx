import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Eye, Plus, Save, Trash2, TriangleAlert, Wrench } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageManager } from "@/components/admin/ImageManager";
import { AdminPageHeader, EmptyState, Field, SetupNotice } from "@/components/admin/AdminUI";
import { useAuth } from "@/lib/auth";
import { asComponents, asImages, BUCKETS, db, slugify } from "@/lib/db";
import type { ContentImage, ContentStatus, ProjectComponent, ProjectRow } from "@/lib/db";
import { deleteUploadedImages } from "@/lib/image-upload";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/admin/projects/$projectId")({
  component: ProjectEditor,
});

type FormState = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  category: string;
  difficulty: string;
  status: ContentStatus;
  featured: boolean;
  components: ProjectComponent[];
  images: ContentImage[];
  cover: string | null;
};

const EMPTY_FORM: FormState = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  category: "",
  difficulty: "",
  status: "draft",
  featured: false,
  components: [],
  images: [],
  cover: null,
};

function ProjectEditor() {
  const { projectId } = Route.useParams();
  const navigate = useNavigate();
  const { t } = useI18n();
  const { user } = useAuth();
  const isNew = projectId === "new";

  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [loaded, setLoaded] = useState<ProjectRow | null>(null);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [setupMissing, setSetupMissing] = useState(false);
  const [slugTouched, setSlugTouched] = useState(!isNew);

  const load = useCallback(async () => {
    if (isNew) return;
    setLoading(true);
    const { data, error } = await db.from("projects").select("*").eq("id", projectId).maybeSingle();
    if (error) {
      const missing = /does not exist|42P01|PGRST205|schema cache/i.test(error.message);
      setSetupMissing(missing);
      if (!missing) toast.error(error.message);
    }
    if (!data) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    const row = data as ProjectRow;
    setLoaded(row);
    setForm({
      title: row.title,
      slug: row.slug,
      summary: row.summary ?? "",
      description: row.description ?? "",
      category: row.category ?? "",
      difficulty: row.difficulty ?? "",
      status: row.status,
      featured: row.featured,
      components: asComponents(row.components),
      images: asImages(row.images),
      cover: row.cover_image,
    });
    setLoading(false);
  }, [isNew, projectId]);

  useEffect(() => {
    void load();
  }, [load]);

  const patch = (next: Partial<FormState>) => setForm((current) => ({ ...current, ...next }));

  const validate = (): string | null => {
    if (form.title.trim().length < 3) return t("Jina la mradi lihitaji herufi 3 au zaidi.");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug)) {
      return t("Slug inaruhusu herufi ndogo, namba na kistari pekee.");
    }
    return null;
  };

  const save = async () => {
    const problem = validate();
    if (problem) {
      toast.error(problem);
      return;
    }

    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim(),
      summary: form.summary.trim() || null,
      description: form.description.trim() || null,
      category: form.category.trim() || null,
      difficulty: form.difficulty.trim() || null,
      components: form.components.filter((component) => component.name.trim().length > 0),
      status: form.status,
      featured: form.featured,
      cover_image: form.cover,
      images: form.images,
    };

    setSaving(true);
    if (isNew) {
      const { error } = await db.from("projects").insert({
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
      toast.success(t("Mradi umeundwa."));
      await navigate({ to: "/admin/projects" });
      return;
    }

    const { error } = await db.from("projects").update(payload).eq("id", projectId);
    setSaving(false);
    if (error) {
      toast.error(
        /duplicate key/i.test(error.message)
          ? t("Slug hii tayari inatumika. Badilisha slug.")
          : error.message,
      );
      return;
    }

    const previousPaths = new Set(
      [loaded?.cover_image ?? "", ...asImages(loaded?.images).map((image) => image.path)].filter(
        (path) => path.length > 0,
      ),
    );
    const currentPaths = new Set(
      [form.cover ?? "", ...form.images.map((image) => image.path)].filter(
        (path) => path.length > 0,
      ),
    );
    const removed = [...previousPaths].filter((path) => !currentPaths.has(path));
    if (removed.length > 0) {
      try {
        await deleteUploadedImages(BUCKETS.projects, removed);
      } catch {
        // Ignore storage cleanup failures; the database row is already correct.
      }
    }

    toast.success(t("Mradi umehifadhiwa."));
    await load();
  };

  const remove = async () => {
    if (isNew) return;
    const { error } = await db.from("projects").delete().eq("id", projectId);
    if (error) {
      toast.error(error.message);
      return;
    }
    const paths = [form.cover ?? "", ...form.images.map((image) => image.path)].filter(
      (path) => path.length > 0,
    );
    try {
      await deleteUploadedImages(BUCKETS.projects, paths);
    } catch {
      // Ignore storage cleanup failures.
    }
    toast.success(t("Mradi umeondolewa."));
    await navigate({ to: "/admin/projects" });
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (notFound) {
    return (
      <EmptyState
        title={t("Mradi haupatikani")}
        text={t("Huenda mradi huu umeondolewa. Rudi kwenye orodha ya miradi.")}
        icon={<Wrench className="h-6 w-6" />}
        action={
          <Button asChild>
            <Link to="/admin/projects">
              <ArrowLeft />
              {t("Rudi kwenye miradi")}
            </Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={isNew ? t("Mradi mpya") : t("Hariri mradi")}
        description={t(
          "Jaza taarifa za mradi, ongeza vipengele na picha, kisha uchapishe kwenye tovuti.",
        )}
        action={
          <>
            <Button asChild variant="outline" size="sm">
              <Link to="/admin/projects">
                <ArrowLeft />
                {t("Rudi")}
              </Link>
            </Button>
            {!isNew ? (
              <Button asChild variant="outline" size="sm">
                <Link to="/projects" target="_blank">
                  <Eye />
                  {t("Tazama")}
                </Link>
              </Button>
            ) : null}
            <Button size="sm" onClick={() => void save()} disabled={saving}>
              <Save />
              {saving ? t("Inahifadhi...") : t("Hifadhi")}
            </Button>
          </>
        }
      />

      {setupMissing ? (
        <SetupNotice
          text={t(
            "Jedwali la miradi halijapatikana. Endesha db/admin-and-projects.sql kwenye Supabase SQL Editor.",
          )}
        />
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-display text-lg">{t("Taarifa za msingi")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Field label={t("Jina la mradi")} htmlFor="project-title">
                <Input
                  id="project-title"
                  value={form.title}
                  onChange={(event) => {
                    const title = event.target.value;
                    patch({
                      title,
                      ...(slugTouched ? {} : { slug: slugify(title) }),
                    });
                  }}
                  placeholder={t("Mfano: Roboti inayofuata mstari")}
                />
              </Field>
              <Field
                label={t("Slug")}
                htmlFor="project-slug"
                hint={t("Inatumika kwenye anwani ya mradi. Herufi ndogo, namba na kistari.")}
              >
                <Input
                  id="project-slug"
                  value={form.slug}
                  onChange={(event) => {
                    setSlugTouched(true);
                    patch({ slug: slugify(event.target.value) });
                  }}
                  placeholder="roboti-inayofuata-mstari"
                />
              </Field>
              <Field label={t("Muhtasari mfupi")} htmlFor="project-summary">
                <Textarea
                  id="project-summary"
                  value={form.summary}
                  onChange={(event) => patch({ summary: event.target.value })}
                  rows={2}
                  placeholder={t("Sentensi moja inayoelezea mradi.")}
                />
              </Field>
              <Field
                label={t("Maelezo")}
                htmlFor="project-description"
                hint={t("Unaweza kutumia Markdown: vichwa, orodha na viungo.")}
              >
                <Textarea
                  id="project-description"
                  value={form.description}
                  onChange={(event) => patch({ description: event.target.value })}
                  rows={10}
                  placeholder={t("Eleza mradi, jinsi unavyofanya kazi na hatua za kuujenga.")}
                />
              </Field>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
              <div>
                <CardTitle className="font-display text-lg">{t("Vipengele")}</CardTitle>
                <CardDescription>
                  {t("Orodha ya vipengele vinavyohitajika kwa mradi huu.")}
                </CardDescription>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => patch({ components: [...form.components, { name: "", qty: 1 }] })}
              >
                <Plus />
                {t("Ongeza kipengele")}
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {form.components.length === 0 ? (
                <p className="text-sm text-muted-foreground">{t("Hakuna vipengele bado.")}</p>
              ) : (
                form.components.map((component, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      value={component.name}
                      onChange={(event) =>
                        patch({
                          components: form.components.map((item, itemIndex) =>
                            itemIndex === index ? { ...item, name: event.target.value } : item,
                          ),
                        })
                      }
                      placeholder={t("Jina la kipengele")}
                      aria-label={t("Jina la kipengele")}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      min={1}
                      value={component.qty}
                      onChange={(event) =>
                        patch({
                          components: form.components.map((item, itemIndex) =>
                            itemIndex === index
                              ? { ...item, qty: Math.max(1, Number(event.target.value) || 1) }
                              : item,
                          ),
                        })
                      }
                      aria-label={t("Idadi")}
                      className="w-20"
                    />
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="shrink-0 text-destructive hover:text-destructive"
                      aria-label={t("Ondoa kipengele")}
                      onClick={() =>
                        patch({
                          components: form.components.filter((_, itemIndex) => itemIndex !== index),
                        })
                      }
                    >
                      <Trash2 />
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-display text-lg">{t("Picha")}</CardTitle>
              <CardDescription>
                {t("Buruta picha, zipange kwa mpangilio, chagua jalada na ongeza maelezo ya alt.")}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ImageManager
                bucket={BUCKETS.projects}
                ownerId={user?.id ?? "admin"}
                images={form.images}
                cover={form.cover}
                onChange={({ images, cover }) => patch({ images, cover })}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-display text-lg">{t("Uchapishaji")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Field label={t("Hali")} htmlFor="project-status">
                <Select
                  value={form.status}
                  onValueChange={(value) => patch({ status: value as ContentStatus })}
                >
                  <SelectTrigger id="project-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">{t("Rasimu")}</SelectItem>
                    <SelectItem value="published">{t("Imechapishwa")}</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border p-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium">{t("Mradi maalum")}</p>
                  <p className="text-xs text-muted-foreground">
                    {t("Onyesha mradi kwenye sehemu ya kwanza.")}
                  </p>
                </div>
                <Switch
                  checked={form.featured}
                  onCheckedChange={(checked) => patch({ featured: checked })}
                  aria-label={t("Mradi maalum")}
                />
              </div>
              {form.status === "published" ? (
                <p className="flex items-start gap-2 text-xs text-muted-foreground">
                  <Eye className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {t("Mradi utaonekana kwa wageni mara baada ya kuhifadhi.")}
                </p>
              ) : (
                <p className="flex items-start gap-2 text-xs text-muted-foreground">
                  <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {t("Rasimu haionekani kwa wageni.")}
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-display text-lg">{t("Uainishaji")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Field label={t("Kategoria")} htmlFor="project-category">
                <Input
                  id="project-category"
                  value={form.category}
                  onChange={(event) => patch({ category: event.target.value })}
                  placeholder={t("Mfano: IoT, Robotics, Networking")}
                />
              </Field>
              <Field label={t("Ugumu")} htmlFor="project-difficulty">
                <Input
                  id="project-difficulty"
                  value={form.difficulty}
                  onChange={(event) => patch({ difficulty: event.target.value })}
                  placeholder={t("Mwanzo, Kati, Juu")}
                />
              </Field>
            </CardContent>
          </Card>

          {!isNew ? (
            <Card className="border-destructive/40">
              <CardHeader>
                <CardTitle className="font-display text-lg text-destructive">
                  {t("Eneo la hatari")}
                </CardTitle>
                <CardDescription>{t("Kuondoa mradi hakuwezi kurejeshwa.")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ConfirmDialog
                  title={t("Ondoa mradi?")}
                  description={`${t("Mradi")} "${form.title}" ${t(
                    "utaondolewa kabisa pamoja na picha zake.",
                  )}`}
                  confirmLabel={t("Ondoa mradi")}
                  onConfirm={remove}
                  trigger={
                    <Button type="button" variant="destructive" size="sm" className="w-full">
                      <Trash2 />
                      {t("Ondoa mradi")}
                    </Button>
                  }
                />
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}
