import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Eye, EyeOff, Pencil, Plus, RefreshCw, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { AdminPageHeader, EmptyState, Field, TableLoading } from "@/components/admin/AdminUI";
import { StatCard, adminInput, adminTextarea } from "@/components/admin/CatalogKit";
import { courseText } from "@/lib/academy";
import { db, dbErrorMessage, type CourseRow, type LibraryQuestionRow } from "@/lib/db";
import { tStatic, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

export const Route = createFileRoute("/admin/library")({
  head: () => ({
    meta: [
      { title: tStatic("Maswali ya Maktaba — Admin — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: LibraryAdmin,
});

type Draft = {
  id: string | null;
  course_id: string;
  question: string;
  question_en: string;
  options: string[];
  options_en: string[];
  correct_index: number;
  explanation: string;
  explanation_en: string;
  published: boolean;
};

const blank = (courseId: string): Draft => ({
  id: null,
  course_id: courseId,
  question: "",
  question_en: "",
  options: ["", "", "", ""],
  options_en: ["", "", "", ""],
  correct_index: 0,
  explanation: "",
  explanation_en: "",
  published: true,
});

function LibraryAdmin() {
  const { t, language } = useI18n();
  const [courses, setCourses] = useState<CourseRow[]>([]);
  const [rows, setRows] = useState<LibraryQuestionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const [c, q] = await Promise.all([
      db.from("courses").select("*").order("sort_order"),
      db.from("library_questions").select("*").order("course_id").order("sort_order").limit(2000),
    ]);
    if (c.error || q.error) toast.error(dbErrorMessage((c.error ?? q.error)!, "Haikupakia."));
    setCourses((c.data ?? []) as CourseRow[]);
    setRows((q.data ?? []) as LibraryQuestionRow[]);
    setLoading(false);
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  const courseName = useMemo(
    () => Object.fromEntries(courses.map((c) => [c.id, courseText(c, language).title])),
    [courses, language],
  );
  const visible = rows.filter((r) => filter === "all" || r.course_id === filter);

  function edit(r: LibraryQuestionRow) {
    const pad = (a: string[] | null, n: number) => [
      ...(a ?? []),
      ...Array(Math.max(0, n - (a?.length ?? 0))).fill(""),
    ];
    const n = Math.max(r.options.length, 2);
    setDraft({
      id: r.id,
      course_id: r.course_id,
      question: r.question,
      question_en: r.question_en ?? "",
      options: pad(r.options, n),
      options_en: pad(r.options_en, n),
      correct_index: r.correct_index,
      explanation: r.explanation ?? "",
      explanation_en: r.explanation_en ?? "",
      published: r.status === "published",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save() {
    if (!draft) return;
    const opts = draft.options.map((o) => o.trim());
    const filled = opts.filter(Boolean);
    if (!draft.course_id) return void toast.error(t("Chagua kozi."));
    if (draft.question.trim().length < 5) return void toast.error(t("Andika swali (herufi 5+)."));
    if (filled.length < 2 || filled.length !== opts.length)
      return void toast.error(t("Jaza majibu yote (angalau mawili)."));
    const en = draft.options_en.map((o) => o.trim());
    const enComplete = en.every(Boolean);
    const row = {
      course_id: draft.course_id,
      question: draft.question.trim(),
      question_en: draft.question_en.trim() || null,
      options: opts,
      options_en: enComplete ? en : null,
      correct_index: draft.correct_index,
      explanation: draft.explanation.trim() || null,
      explanation_en: draft.explanation_en.trim() || null,
      status: draft.published ? ("published" as const) : ("draft" as const),
    };
    setSaving(true);
    const res = draft.id
      ? await db.from("library_questions").update(row).eq("id", draft.id)
      : await db.from("library_questions").insert({
          ...row,
          sort_order: rows.filter((r) => r.course_id === draft.course_id).length + 1,
        });
    setSaving(false);
    if (res.error) return void toast.error(dbErrorMessage(res.error, "Haikuhifadhiwa."));
    toast.success(draft.id ? t("Imesasishwa.") : t("Swali limeongezwa."));
    setDraft(null);
    await load();
  }

  const setOpt = (key: "options" | "options_en", i: number, v: string) =>
    setDraft((d) => (d ? { ...d, [key]: d[key].map((o, j) => (j === i ? v : o)) } : d));

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Maswali ya Maktaba")}
        description={t("Maswali ya mazoezi yanayoonekana kwenye Maktaba kwa kila kozi.")}
        action={
          <>
            <Button variant="outline" onClick={() => void load()}>
              <RefreshCw /> {t("Pakia upya")}
            </Button>
            <Button
              onClick={() => setDraft(blank(filter !== "all" ? filter : (courses[0]?.id ?? "")))}
            >
              <Plus /> {t("Swali jipya")}
            </Button>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t("Maswali yote")} value={rows.length} />
        <StatCard
          label={t("Kozi zenye maswali")}
          value={new Set(rows.map((r) => r.course_id)).size}
        />
        <StatCard label={t("Rasimu")} value={rows.filter((r) => r.status === "draft").length} />
      </div>

      {draft && (
        <section className="rounded-xl border border-primary/40 bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">
              {draft.id ? t("Hariri swali") : t("Swali jipya")}
            </h2>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("Funga")}
              onClick={() => setDraft(null)}
            >
              <X />
            </Button>
          </div>
          <div className="space-y-4">
            <Field label={t("Kozi")} htmlFor="lq-course">
              <NiceSelect
                id="lq-course"
                className={adminInput}
                value={draft.course_id}
                onChange={(e) => setDraft({ ...draft, course_id: e.target.value })}
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {courseName[c.id]}
                  </option>
                ))}
              </NiceSelect>
            </Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label={t("Swali (Kiswahili)")} htmlFor="lq-q">
                <textarea
                  id="lq-q"
                  rows={2}
                  className={adminTextarea}
                  value={draft.question}
                  onChange={(e) => setDraft({ ...draft, question: e.target.value })}
                />
              </Field>
              <Field label={t("Swali (Kiingereza, si lazima)")} htmlFor="lq-qen">
                <textarea
                  id="lq-qen"
                  rows={2}
                  className={adminTextarea}
                  value={draft.question_en}
                  onChange={(e) => setDraft({ ...draft, question_en: e.target.value })}
                />
              </Field>
            </div>
            <fieldset className="space-y-2">
              <legend className="mb-1 text-sm font-medium">
                {t("Majibu — chagua jibu sahihi")}
              </legend>
              {draft.options.map((o, i) => (
                <div key={i} className="grid items-center gap-2 md:grid-cols-[auto_1fr_1fr_auto]">
                  <label
                    className={cn(
                      "flex h-10 items-center gap-2 rounded-lg border px-3 text-sm",
                      draft.correct_index === i
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-border",
                    )}
                  >
                    <input
                      type="radio"
                      name="correct"
                      checked={draft.correct_index === i}
                      onChange={() => setDraft({ ...draft, correct_index: i })}
                    />
                    {String.fromCharCode(65 + i)}
                  </label>
                  <input
                    className={adminInput}
                    placeholder={t("Jibu (Kiswahili)")}
                    value={o}
                    onChange={(e) => setOpt("options", i, e.target.value)}
                  />
                  <input
                    className={adminInput}
                    placeholder={t("Jibu (Kiingereza)")}
                    value={draft.options_en[i] ?? ""}
                    onChange={(e) => setOpt("options_en", i, e.target.value)}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={draft.options.length <= 2}
                    aria-label={t("Ondoa jibu")}
                    onClick={() =>
                      setDraft({
                        ...draft,
                        options: draft.options.filter((_, j) => j !== i),
                        options_en: draft.options_en.filter((_, j) => j !== i),
                        correct_index:
                          draft.correct_index === i
                            ? 0
                            : draft.correct_index > i
                              ? draft.correct_index - 1
                              : draft.correct_index,
                      })
                    }
                  >
                    <X />
                  </Button>
                </div>
              ))}
              {draft.options.length < 6 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      options: [...draft.options, ""],
                      options_en: [...draft.options_en, ""],
                    })
                  }
                >
                  <Plus /> {t("Ongeza jibu")}
                </Button>
              )}
            </fieldset>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label={t("Maelezo ya jibu (Kiswahili)")} htmlFor="lq-ex">
                <textarea
                  id="lq-ex"
                  rows={2}
                  className={adminTextarea}
                  value={draft.explanation}
                  onChange={(e) => setDraft({ ...draft, explanation: e.target.value })}
                />
              </Field>
              <Field label={t("Maelezo ya jibu (Kiingereza)")} htmlFor="lq-exen">
                <textarea
                  id="lq-exen"
                  rows={2}
                  className={adminTextarea}
                  value={draft.explanation_en}
                  onChange={(e) => setDraft({ ...draft, explanation_en: e.target.value })}
                />
              </Field>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={draft.published}
                onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
              />
              {t("Onyesha kwenye Maktaba")}
            </label>
            <div className="flex gap-2">
              <Button disabled={saving} onClick={() => void save()}>
                {saving ? t("Inahifadhi...") : t("Hifadhi")}
              </Button>
              <Button variant="ghost" onClick={() => setDraft(null)}>
                {t("Ghairi")}
              </Button>
            </div>
          </div>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="lq-filter" className="text-sm font-medium">
          {t("Kozi")}
        </label>
        <NiceSelect
          id="lq-filter"
          className={cn(adminInput, "w-auto min-w-64")}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">{t("Kozi zote")}</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {courseName[c.id]} ({rows.filter((r) => r.course_id === c.id).length})
            </option>
          ))}
        </NiceSelect>
      </div>

      {loading ? (
        <TableLoading rows={4} columns={3} />
      ) : visible.length === 0 ? (
        <EmptyState title={t("Hakuna maswali hapa")} text={t("Bonyeza 'Swali jipya' kuongeza.")} />
      ) : (
        <ul className="space-y-3">
          {visible.map((r) => (
            <li
              key={r.id}
              className={cn(
                "rounded-xl border bg-card p-4",
                r.status === "draft" ? "border-dashed border-amber-500/50" : "border-border",
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground">
                    {courseName[r.course_id] ?? "—"}
                    {r.status === "draft" && (
                      <span className="ml-2 font-semibold text-amber-600">{t("Rasimu")}</span>
                    )}
                  </p>
                  <p className="mt-1 font-semibold">{r.question}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5 text-xs">
                    {r.options.map((o, i) => (
                      <li
                        key={i}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5",
                          i === r.correct_index
                            ? "bg-emerald-500/15 font-semibold text-emerald-700 dark:text-emerald-300"
                            : "bg-secondary",
                        )}
                      >
                        {i === r.correct_index && <CheckCircle2 className="h-3 w-3" aria-hidden />}
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={r.status === "published" ? t("Ficha") : t("Onyesha")}
                    onClick={async () => {
                      const { error } = await db
                        .from("library_questions")
                        .update({ status: r.status === "published" ? "draft" : "published" })
                        .eq("id", r.id);
                      if (error) toast.error(dbErrorMessage(error, "Imeshindikana."));
                      else await load();
                    }}
                  >
                    {r.status === "published" ? <Eye /> : <EyeOff />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t("Hariri")}
                    onClick={() => edit(r)}
                  >
                    <Pencil />
                  </Button>
                  <ConfirmDialog
                    trigger={
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive"
                        aria-label={t("Futa")}
                      >
                        <Trash2 />
                      </Button>
                    }
                    title={t("Futa swali hili?")}
                    description={r.question}
                    confirmLabel={t("Futa")}
                    onConfirm={async () => {
                      const { error } = await db.from("library_questions").delete().eq("id", r.id);
                      if (error) toast.error(dbErrorMessage(error, "Imeshindikana."));
                      else await load();
                    }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
