import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  CalendarDays,
  Eye,
  EyeOff,
  GraduationCap,
  Pencil,
  Pin,
  Plus,
  Power,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { CourseTeachersDialog } from "@/components/admin/CourseTeachersDialog";
import { raw } from "@/lib/classroom";
import { AdminPageHeader, EmptyState, Field, TableLoading } from "@/components/admin/AdminUI";
import { StatCard, adminInput, adminTextarea } from "@/components/admin/CatalogKit";
import {
  db,
  dbErrorMessage,
  isTeamActive,
  type HubInterestRow,
  type TeamUpdateKind,
  type TeamUpdateRow,
} from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { tStatic, useI18n } from "@/lib/i18n";
import { TEAM_UPDATE_KINDS, TEAM_UPDATE_KIND_LIST, isUpcoming } from "@/lib/teams";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

export const Route = createFileRoute("/admin/team-updates")({
  head: () => ({
    meta: [
      { title: tStatic("Habari za Timu — Admin — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: TeamUpdatesPage,
});

type Draft = {
  id: string | null;
  interest_ids: string[];
  kind: TeamUpdateKind;
  title: string;
  body: string;
  title_en: string;
  body_en: string;
  event_at: string;
  location: string;
  link_url: string;
  is_pinned: boolean;
  is_published: boolean;
};

const EMPTY: Draft = {
  id: null,
  interest_ids: [],
  kind: "tangazo",
  title: "",
  body: "",
  title_en: "",
  body_en: "",
  event_at: "",
  location: "",
  link_url: "",
  is_pinned: false,
  is_published: true,
};

/** ISO -> value for <input type="datetime-local"> in the browser's time zone. */
function toLocalInput(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function TeamUpdatesPage() {
  const { t, language } = useI18n();
  const [teams, setTeams] = useState<HubInterestRow[]>([]);
  const [rows, setRows] = useState<TeamUpdateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [teamFilter, setTeamFilter] = useState<string>("all");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const [teamRes, rowRes] = await Promise.all([
      db.from("hub_interests").select("*").order("sort_order"),
      db.from("team_updates").select("*").order("created_at", { ascending: false }).limit(500),
    ]);
    const err = teamRes.error ?? rowRes.error;
    if (err) setError(dbErrorMessage(err, "Habari za timu hazikupakia."));
    else {
      setError(null);
      setTeams((teamRes.data ?? []) as HubInterestRow[]);
      setRows((rowRes.data ?? []) as TeamUpdateRow[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const [teacherFor, setTeacherFor] = useState<HubInterestRow | null>(null);
  const [savingTeam, setSavingTeam] = useState<string | null>(null);

  const setTeamActive = async (team: HubInterestRow, active: boolean) => {
    setSavingTeam(team.id);
    // Optimistic: flip now, undo if the save fails.
    setTeams((list) => list.map((x) => (x.id === team.id ? { ...x, is_active: active } : x)));
    const { error } = await db
      .from("hub_interests")
      .update({ is_active: active })
      .eq("id", team.id);
    setSavingTeam(null);
    if (error) {
      setTeams((list) => list.map((x) => (x.id === team.id ? { ...x, is_active: !active } : x)));
      toast.error(
        /is_active|column/i.test(error.message)
          ? t("Endesha migration mpya kwanza: npx supabase db push --remote")
          : dbErrorMessage(error, t("Imeshindwa kubadilisha hali.")),
      );
      return;
    }
    toast.success(`${t(team.name)}: ${active ? "Active" : "Inactive"}`);
  };
  const [teacherCounts, setTeacherCounts] = useState<Record<string, number>>({});
  const loadTeacherCounts = useCallback(async () => {
    const { data } = await raw.from("team_teachers").select("interest_id").limit(5000);
    const out: Record<string, number> = {};
    for (const r of (data ?? []) as { interest_id: string }[])
      out[r.interest_id] = (out[r.interest_id] ?? 0) + 1;
    setTeacherCounts(out);
  }, []);
  useEffect(() => {
    void loadTeacherCounts();
  }, [loadTeacherCounts]);

  const teamName = useMemo(() => Object.fromEntries(teams.map((x) => [x.id, x.name])), [teams]);
  const visible = rows.filter((r) => teamFilter === "all" || r.interest_id === teamFilter);
  const upcoming = rows.filter((r) => r.is_published && isUpcoming(r)).length;

  function edit(row: TeamUpdateRow) {
    setDraft({
      id: row.id,
      interest_ids: [row.interest_id],
      kind: row.kind,
      title: row.title,
      body: row.body,
      title_en: row.title_en ?? "",
      body_en: row.body_en ?? "",
      event_at: toLocalInput(row.event_at),
      location: row.location ?? "",
      link_url: row.link_url ?? "",
      is_pinned: row.is_pinned,
      is_published: row.is_published,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save() {
    if (!draft) return;
    if (draft.interest_ids.length === 0) {
      toast.error(t("Chagua angalau timu moja."));
      return;
    }
    if (draft.title.trim().length < 3 || draft.body.trim().length < 1) {
      toast.error(t("Weka kichwa (herufi 3+) na maelezo."));
      return;
    }
    if (draft.link_url.trim() && !/^https?:\/\//i.test(draft.link_url.trim())) {
      toast.error(t("Kiungo kianze na http:// au https://"));
      return;
    }
    const base = {
      kind: draft.kind,
      title: draft.title.trim(),
      body: draft.body.trim(),
      title_en: draft.title_en.trim() || null,
      body_en: draft.body_en.trim() || null,
      event_at: draft.event_at ? new Date(draft.event_at).toISOString() : null,
      location: draft.location.trim() || null,
      link_url: draft.link_url.trim() || null,
      is_pinned: draft.is_pinned,
      is_published: draft.is_published,
    };
    setSaving(true);
    const res = draft.id
      ? await db
          .from("team_updates")
          .update({ ...base, interest_id: draft.interest_ids[0]! })
          .eq("id", draft.id)
      : await db
          .from("team_updates")
          .insert(draft.interest_ids.map((id) => ({ ...base, interest_id: id })));
    setSaving(false);
    if (res.error) {
      toast.error(dbErrorMessage(res.error, "Haikuhifadhiwa."));
      return;
    }
    toast.success(
      draft.id ? t("Imesasishwa.") : `${t("Imechapishwa kwa timu")} ${draft.interest_ids.length}`,
    );
    setDraft(null);
    await load();
  }

  async function patch(row: TeamUpdateRow, change: Partial<TeamUpdateRow>) {
    const { error: err } = await db.from("team_updates").update(change).eq("id", row.id);
    if (err) toast.error(dbErrorMessage(err, "Imeshindikana."));
    else await load();
  }

  async function remove(row: TeamUpdateRow) {
    const { error: err } = await db.from("team_updates").delete().eq("id", row.id);
    if (err) toast.error(dbErrorMessage(err, "Imeshindikana."));
    else {
      toast.success(t("Imefutwa."));
      await load();
    }
  }

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) =>
    setDraft((d) => (d ? { ...d, [key]: value } : d));

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Habari za Timu")}
        description={t(
          "Chapisha matangazo, matukio, fursa na rasilimali kwa timu. Wanachama wa timu wanaziona kwenye ukurasa wa timu yao.",
        )}
        action={
          <>
            <Button variant="outline" onClick={() => void load()}>
              <RefreshCw /> {t("Pakia upya")}
            </Button>
            <Button
              onClick={() =>
                setDraft({ ...EMPTY, interest_ids: teamFilter !== "all" ? [teamFilter] : [] })
              }
            >
              <Plus /> {t("Habari mpya")}
            </Button>
          </>
        }
      />

      <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-display font-semibold">
              <Power className="h-5 w-5 text-primary" aria-hidden /> {t("Hali ya timu")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t(
                "Timu iliyo Active inapokea wanachama wapya. Ukiiweka Inactive, inaonekana kama imefungwa: wanachama waliopo wanabaki, lakini hakuna mpya anayeweza kujiunga.",
              )}
            </p>
          </div>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            {teams.filter(isTeamActive).length}/{teams.length} Active
          </span>
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((x) => {
            const open = isTeamActive(x);
            return (
              <li
                key={x.id}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-xl border p-3 transition-colors",
                  open
                    ? "border-emerald-500/40 bg-emerald-500/5"
                    : "border-dashed border-border bg-muted/40",
                )}
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium">{t(x.name)}</span>
                  <span
                    className={cn(
                      "mt-0.5 inline-flex items-center gap-1 text-xs font-semibold",
                      open ? "text-emerald-700 dark:text-emerald-300" : "text-muted-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        open ? "bg-emerald-500" : "bg-muted-foreground",
                      )}
                    />
                    {open ? "Active" : "Inactive"}
                  </span>
                </span>
                <Switch
                  checked={open}
                  disabled={savingTeam === x.id}
                  onCheckedChange={(checked) => void setTeamActive(x, checked)}
                  aria-label={`${t(x.name)}: ${open ? "Active" : "Inactive"}`}
                />
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
        <h2 className="flex items-center gap-2 font-display font-semibold">
          <GraduationCap className="h-5 w-5 text-primary" aria-hidden /> {t("Walimu wa timu")}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {t(
            "Panga staff kuwa walimu wa kila timu. Wao ndio wanaopanga mikutano na kutuma matangazo kwenye ukurasa wa timu, na wanachama wanaweza kuwatumia ujumbe binafsi.",
          )}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {teams.map((x) => {
            const n = teacherCounts[x.id] ?? 0;
            return (
              <li key={x.id}>
                <button
                  type="button"
                  onClick={() => setTeacherFor(x)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors hover:border-primary",
                    n === 0 ? "border-dashed border-amber-500/60" : "border-border",
                  )}
                >
                  {t(x.name)}
                  <span
                    className={cn(
                      "rounded-full px-1.5 text-xs font-semibold",
                      n === 0
                        ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                        : "bg-primary/10 text-primary",
                    )}
                  >
                    {n}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {teacherFor && (
        <CourseTeachersDialog
          team={{ id: teacherFor.id, name: teacherFor.name }}
          onClose={(changed) => {
            setTeacherFor(null);
            if (changed) void loadTeacherCounts();
          }}
        />
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t("Habari zote")} value={rows.length} />
        <StatCard label={t("Zimebandikwa")} value={rows.filter((r) => r.is_pinned).length} />
        <StatCard label={t("Matukio yanayokuja")} value={upcoming} />
      </div>

      {draft && (
        <section className="rounded-xl border border-primary/40 bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold">
              {draft.id ? t("Hariri habari") : t("Habari mpya")}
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
            <Field label={draft.id ? t("Timu") : t("Timu (unaweza kuchagua zaidi ya moja)")}>
              <div className="flex flex-wrap gap-2">
                {!draft.id && (
                  <button
                    type="button"
                    onClick={() =>
                      set(
                        "interest_ids",
                        draft.interest_ids.length === teams.length ? [] : teams.map((x) => x.id),
                      )
                    }
                    className="rounded-full border border-dashed border-primary px-3 py-1 text-xs font-semibold text-primary"
                  >
                    {draft.interest_ids.length === teams.length ? t("Ondoa zote") : t("Timu zote")}
                  </button>
                )}
                {teams.map((x) => {
                  const on = draft.interest_ids.includes(x.id);
                  return (
                    <button
                      key={x.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() =>
                        set(
                          "interest_ids",
                          draft.id
                            ? [x.id]
                            : on
                              ? draft.interest_ids.filter((i) => i !== x.id)
                              : [...draft.interest_ids, x.id],
                        )
                      }
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs transition-colors",
                        on
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary/60",
                      )}
                    >
                      {t(x.name)}
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label={t("Aina")}>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {TEAM_UPDATE_KIND_LIST.map((k) => {
                  const meta = TEAM_UPDATE_KINDS[k];
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => set("kind", k)}
                      aria-pressed={draft.kind === k}
                      className={cn(
                        "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                        draft.kind === k ? meta.tone : "border-border hover:border-primary/40",
                      )}
                    >
                      <meta.icon className="h-4 w-4" aria-hidden /> {t(meta.label)}
                    </button>
                  );
                })}
              </div>
            </Field>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label={t("Kichwa (Kiswahili)")} htmlFor="tu-title">
                <input
                  id="tu-title"
                  className={adminInput}
                  maxLength={160}
                  value={draft.title}
                  onChange={(e) => set("title", e.target.value)}
                />
              </Field>
              <Field label={t("Kichwa (Kiingereza, si lazima)")} htmlFor="tu-title-en">
                <input
                  id="tu-title-en"
                  className={adminInput}
                  maxLength={160}
                  value={draft.title_en}
                  onChange={(e) => set("title_en", e.target.value)}
                />
              </Field>
              <Field label={t("Maelezo (Kiswahili)")} htmlFor="tu-body">
                <textarea
                  id="tu-body"
                  rows={5}
                  className={adminTextarea}
                  maxLength={4000}
                  value={draft.body}
                  onChange={(e) => set("body", e.target.value)}
                />
              </Field>
              <Field label={t("Maelezo (Kiingereza, si lazima)")} htmlFor="tu-body-en">
                <textarea
                  id="tu-body-en"
                  rows={5}
                  className={adminTextarea}
                  maxLength={4000}
                  value={draft.body_en}
                  onChange={(e) => set("body_en", e.target.value)}
                />
              </Field>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Field
                label={
                  draft.kind === "fursa" ? t("Tarehe ya mwisho") : t("Tarehe na saa (si lazima)")
                }
                htmlFor="tu-when"
                hint={t("Matukio yenye tarehe yanaonekana kwenye 'Matukio yanayokuja'.")}
              >
                <input
                  id="tu-when"
                  type="datetime-local"
                  className={adminInput}
                  value={draft.event_at}
                  onChange={(e) => set("event_at", e.target.value)}
                />
              </Field>
              <Field label={t("Mahali (si lazima)")} htmlFor="tu-where">
                <input
                  id="tu-where"
                  className={adminInput}
                  maxLength={160}
                  placeholder={t("mf. DIT, Lab ya Elektroniki au Google Meet")}
                  value={draft.location}
                  onChange={(e) => set("location", e.target.value)}
                />
              </Field>
              <Field label={t("Kiungo (si lazima)")} htmlFor="tu-link">
                <input
                  id="tu-link"
                  type="url"
                  className={adminInput}
                  placeholder="https://"
                  value={draft.link_url}
                  onChange={(e) => set("link_url", e.target.value)}
                />
              </Field>
            </div>

            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[var(--primary)]"
                  checked={draft.is_pinned}
                  onChange={(e) => set("is_pinned", e.target.checked)}
                />
                {t("Bandika juu ya ukurasa wa timu")}
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[var(--primary)]"
                  checked={draft.is_published}
                  onChange={(e) => set("is_published", e.target.checked)}
                />
                {t("Onyesha kwa wanachama")}
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button disabled={saving} onClick={() => void save()}>
                {saving ? t("Inahifadhi...") : draft.id ? t("Hifadhi mabadiliko") : t("Chapisha")}
              </Button>
              <Button variant="ghost" onClick={() => setDraft(null)}>
                {t("Ghairi")}
              </Button>
            </div>
          </div>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="tu-filter" className="text-sm font-medium">
          {t("Timu")}
        </label>
        <NiceSelect
          id="tu-filter"
          className={cn(adminInput, "w-auto min-w-56")}
          value={teamFilter}
          onChange={(e) => setTeamFilter(e.target.value)}
        >
          <option value="all">{t("Timu zote")}</option>
          {teams.map((x) => (
            <option key={x.id} value={x.id}>
              {t(x.name)}
            </option>
          ))}
        </NiceSelect>
      </div>

      {error ? (
        <p className="rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
          {error}
        </p>
      ) : loading ? (
        <TableLoading rows={4} columns={4} />
      ) : visible.length === 0 ? (
        <EmptyState
          title={t("Hakuna habari bado")}
          text={t("Bonyeza 'Habari mpya' kuchapisha kwa timu.")}
        />
      ) : (
        <ul className="space-y-3">
          {visible.map((r) => {
            const meta = TEAM_UPDATE_KINDS[r.kind];
            return (
              <li
                key={r.id}
                className={cn(
                  "rounded-xl border bg-card p-4",
                  r.is_published ? "border-border" : "border-dashed border-amber-500/50 opacity-80",
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-medium",
                          meta.tone,
                        )}
                      >
                        <meta.icon className="h-3.5 w-3.5" aria-hidden /> {t(meta.label)}
                      </span>
                      <span className="rounded-full bg-secondary px-2 py-0.5">
                        {t(teamName[r.interest_id] ?? "—")}
                      </span>
                      {r.is_pinned && (
                        <Pin className="h-3.5 w-3.5 text-primary" aria-label={t("Imebandikwa")} />
                      )}
                      {!r.is_published && (
                        <span className="font-semibold text-amber-600">{t("Imefichwa")}</span>
                      )}
                      <span className="text-muted-foreground">
                        {formatDateTime(r.created_at, language)}
                      </span>
                    </div>
                    <p className="mt-2 font-semibold">{r.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{r.body}</p>
                    {r.event_at && (
                      <p className="mt-2 flex items-center gap-1 text-xs font-medium">
                        <CalendarDays className="h-3.5 w-3.5 text-primary" aria-hidden />{" "}
                        {formatDateTime(r.event_at, language)}
                        {r.location ? ` · ${r.location}` : ""}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={r.is_pinned ? t("Ondoa kibandiko") : t("Bandika")}
                      onClick={() => void patch(r, { is_pinned: !r.is_pinned })}
                    >
                      <Pin className={cn(r.is_pinned && "fill-primary text-primary")} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={r.is_published ? t("Ficha") : t("Onyesha")}
                      onClick={() => void patch(r, { is_published: !r.is_published })}
                    >
                      {r.is_published ? <Eye /> : <EyeOff />}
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
                      title={t("Futa habari hii?")}
                      description={t("Wanachama hawataiona tena. Hatua hii haiwezi kurudishwa.")}
                      confirmLabel={t("Futa")}
                      onConfirm={() => remove(r)}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
