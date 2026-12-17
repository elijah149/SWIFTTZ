import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  CalendarClock,
  CalendarPlus,
  Clock,
  ExternalLink,
  Lock,
  Pencil,
  Plus,
  Radio,
  Video,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { HubAvatar } from "@/components/hub/HubAvatar";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { db, dbErrorMessage, type TeamMeetingFeedRow } from "@/lib/db";
import { useI18n, type Language } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** The join button opens this many minutes before the start. */
const EARLY_JOIN_MIN = 10;
const MEET_RE = /^https:\/\/meet\.google\.com\/[a-z0-9-]+(\?.*)?$/i;

export type MeetingState = "cancelled" | "upcoming" | "soon" | "live" | "ended";

export function meetingState(m: TeamMeetingFeedRow, now: number): MeetingState {
  if (m.status === "cancelled") return "cancelled";
  const start = new Date(m.starts_at).getTime();
  const end = new Date(m.ends_at).getTime();
  if (now >= end) return "ended";
  if (now >= start) return "live";
  if (now >= start - EARLY_JOIN_MIN * 60_000) return "soon";
  return "upcoming";
}

/** Re-render every 20 seconds so countdowns and the join button stay current. */
export function useNow(intervalMs = 20_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function useTeamMeetings(interestId: string | undefined, enabled: boolean) {
  const [meetings, setMeetings] = useState<TeamMeetingFeedRow[] | null>(null);
  const load = useCallback(async () => {
    if (!interestId || !enabled) {
      setMeetings([]);
      return;
    }
    const since = new Date(Date.now() - 7 * 24 * 3600_000).toISOString();
    const { data } = await db
      .from("team_meeting_feed")
      .select("*")
      .eq("interest_id", interestId)
      .gte("ends_at", since)
      .order("starts_at", { ascending: true })
      .limit(100);
    setMeetings((data ?? []) as TeamMeetingFeedRow[]);
  }, [interestId, enabled]);
  useEffect(() => {
    void load();
  }, [load]);
  return { meetings, reload: load };
}

function locale(lang: Language) {
  return lang === "en" ? "en-GB" : "sw-TZ";
}

function timeRange(m: TeamMeetingFeedRow, lang: Language) {
  const s = new Date(m.starts_at);
  const e = new Date(m.ends_at);
  const day = s.toLocaleDateString(locale(lang), {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const hm = (d: Date) =>
    d.toLocaleTimeString(locale(lang), { hour: "2-digit", minute: "2-digit" });
  return {
    day,
    range: `${hm(s)} – ${hm(e)}`,
    dayNum: s.getDate(),
    month: s.toLocaleDateString(locale(lang), { month: "short" }),
  };
}

function useDuration() {
  const { t } = useI18n();
  return (ms: number) => {
    const mins = Math.max(1, Math.round(ms / 60_000));
    const d = Math.floor(mins / 1440);
    const h = Math.floor((mins % 1440) / 60);
    const m = mins % 60;
    if (d > 0) return `${d} ${t("siku")}${h ? ` ${h} ${t("saa")}` : ""}`;
    if (h > 0) return `${h} ${t("saa")}${m ? ` ${m} ${t("dak")}` : ""}`;
    return `${m} ${t("dak")}`;
  };
}

function calendarUrl(m: TeamMeetingFeedRow) {
  const f = (iso: string) =>
    new Date(iso)
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: m.title,
    dates: `${f(m.starts_at)}/${f(m.ends_at)}`,
    details: `${m.description ? `${m.description}\n\n` : ""}Google Meet: ${m.meet_url}`,
    location: m.meet_url,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** One meeting: date block, time window, live state, join button and organiser tools. */
export function MeetingCard({
  meeting,
  now,
  canManage,
  onEdit,
  onCancel,
  compact = false,
}: {
  meeting: TeamMeetingFeedRow;
  now: number;
  canManage: boolean;
  onEdit?: () => void;
  onCancel?: () => void | Promise<void>;
  compact?: boolean;
}) {
  const { t, language } = useI18n();
  const dur = useDuration();
  const state = meetingState(meeting, now);
  const tr = timeRange(meeting, language);
  const start = new Date(meeting.starts_at).getTime();
  const end = new Date(meeting.ends_at).getTime();
  const canJoin = state === "live" || state === "soon";

  const badge = {
    live: { cls: "bg-red-500 text-white", text: t("Inaendelea sasa") },
    soon: { cls: "bg-amber-500 text-white", text: `${t("Inaanza baada ya")} ${dur(start - now)}` },
    upcoming: {
      cls: "bg-primary/10 text-primary",
      text: `${t("Inaanza baada ya")} ${dur(start - now)}`,
    },
    ended: { cls: "bg-secondary text-muted-foreground", text: t("Umeisha") },
    cancelled: { cls: "bg-destructive/10 text-destructive", text: t("Umeahirishwa") },
  }[state];

  return (
    <article
      className={cn(
        "card-lift relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-card",
        state === "live" ? "border-red-500/50" : "border-border",
        compact ? "p-4" : "p-5",
        (state === "ended" || state === "cancelled") && "opacity-75",
      )}
    >
      {state === "live" && (
        <span
          className="absolute inset-x-0 top-0 h-1 animate-pulse bg-linear-to-r from-red-500 via-orange-400 to-red-500"
          aria-hidden
        />
      )}
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl text-white shadow",
            state === "live"
              ? "bg-linear-to-br from-red-500 to-orange-600"
              : "bg-linear-to-br from-primary to-[#0f5b4a]",
          )}
        >
          <span className="font-display text-xl font-bold leading-none">{tr.dayNum}</span>
          <span className="text-[10px] uppercase">{tr.month}</span>
        </span>
        <div className="min-w-0 flex-1">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
              badge.cls,
            )}
          >
            {state === "live" && (
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white" aria-hidden />
            )}
            {badge.text}
          </span>
          <h3
            className={cn(
              "mt-1.5 font-display font-semibold leading-snug",
              compact ? "text-base" : "text-lg",
            )}
          >
            {meeting.title}
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden /> {tr.range}
            </span>
            {!compact && <span>{tr.day}</span>}
            <span>· {dur(end - start)}</span>
          </p>
        </div>
      </div>

      {!compact && meeting.description && (
        <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">
          {meeting.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {canJoin ? (
          <Button
            asChild
            size={compact ? "sm" : "default"}
            className={cn(state === "live" && "bg-red-500 text-white hover:bg-red-600")}
          >
            <a href={meeting.meet_url} target="_blank" rel="noreferrer">
              <Video /> {t("Jiunge na Google Meet")}
            </a>
          </Button>
        ) : state === "upcoming" ? (
          <Button
            size={compact ? "sm" : "default"}
            variant="outline"
            disabled
            title={t("Kitufe kinafunguka dakika 10 kabla ya kuanza.")}
          >
            <Lock /> {t("Inafunguka dak 10 kabla")}
          </Button>
        ) : null}
        {state !== "ended" && state !== "cancelled" && !compact && (
          <Button asChild size="default" variant="ghost">
            <a href={calendarUrl(meeting)} target="_blank" rel="noreferrer">
              <CalendarPlus /> {t("Weka kwenye kalenda")}
            </a>
          </Button>
        )}
        {canManage && !compact && state !== "ended" && (
          <div className="ml-auto flex gap-1">
            {state !== "cancelled" && onEdit && (
              <Button variant="ghost" size="icon" aria-label={t("Hariri")} onClick={onEdit}>
                <Pencil />
              </Button>
            )}
            {state !== "cancelled" && onCancel && (
              <ConfirmDialog
                trigger={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive"
                    aria-label={t("Ahirisha mkutano")}
                  >
                    <XCircle />
                  </Button>
                }
                title={t("Ahirisha mkutano huu?")}
                description={t("Wanachama wataona kuwa mkutano umeahirishwa.")}
                confirmLabel={t("Ahirisha")}
                onConfirm={onCancel}
              />
            )}
          </div>
        )}
      </div>

      {!compact && (
        <p className="mt-4 flex items-center gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
          <HubAvatar
            name={meeting.organizer_name}
            src={meeting.organizer_avatar}
            className="h-6 w-6"
          />
          {t("Imeandaliwa na")}{" "}
          <span className="font-medium text-foreground">{meeting.organizer_name}</span>
        </p>
      )}
    </article>
  );
}

type Draft = {
  id: string | null;
  title: string;
  description: string;
  date: string;
  start: string;
  end: string;
  url: string;
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function draftFrom(m: TeamMeetingFeedRow | null): Draft {
  if (m) {
    const s = new Date(m.starts_at);
    const e = new Date(m.ends_at);
    return {
      id: m.id,
      title: m.title,
      description: m.description ?? "",
      date: `${s.getFullYear()}-${pad(s.getMonth() + 1)}-${pad(s.getDate())}`,
      start: `${pad(s.getHours())}:${pad(s.getMinutes())}`,
      end: `${pad(e.getHours())}:${pad(e.getMinutes())}`,
      url: m.meet_url,
    };
  }
  const d = new Date(Date.now() + 24 * 3600_000);
  return {
    id: null,
    title: "",
    description: "",
    date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    start: "18:00",
    end: "19:00",
    url: "",
  };
}

/** Schedule or edit a team meeting. */
export function MeetingDialog({
  open,
  onOpenChange,
  interestId,
  userId,
  meeting,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  interestId: string;
  userId: string;
  meeting: TeamMeetingFeedRow | null;
  onSaved: () => void;
}) {
  const { t } = useI18n();
  const [draft, setDraft] = useState<Draft>(() => draftFrom(meeting));
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (open) setDraft(draftFrom(meeting));
  }, [open, meeting]);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => ({ ...d, [k]: v }));
  const input =
    "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  async function save() {
    const start = new Date(`${draft.date}T${draft.start}`);
    let end = new Date(`${draft.date}T${draft.end}`);
    if (draft.title.trim().length < 3) {
      toast.error(t("Weka kichwa cha mkutano (herufi 3+)."));
      return;
    }
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      toast.error(t("Weka tarehe na muda sahihi."));
      return;
    }
    // A meeting that ends after midnight (e.g. 23:00 – 00:30) ends the next day.
    if (end <= start) end = new Date(end.getTime() + 24 * 3600_000);
    if (end.getTime() - start.getTime() > 8 * 3600_000) {
      toast.error(t("Mkutano usizidi saa 8."));
      return;
    }
    if (end.getTime() <= Date.now()) {
      toast.error(t("Muda wa kuisha umeshapita."));
      return;
    }
    const url = draft.url.trim();
    if (!MEET_RE.test(url)) {
      toast.error(t("Weka link sahihi ya Google Meet (https://meet.google.com/...)."));
      return;
    }
    const row = {
      title: draft.title.trim(),
      description: draft.description.trim() || null,
      meet_url: url,
      starts_at: start.toISOString(),
      ends_at: end.toISOString(),
    };
    setSaving(true);
    const res = draft.id
      ? await db.from("team_meetings").update(row).eq("id", draft.id)
      : await db
          .from("team_meetings")
          .insert({ ...row, interest_id: interestId, created_by: userId });
    setSaving(false);
    if (res.error) {
      toast.error(dbErrorMessage(res.error, "Mkutano haukuhifadhiwa."));
      return;
    }
    toast.success(
      draft.id
        ? t("Mkutano umesasishwa.")
        : t("Mkutano umepangwa. Wanachama wataona kwenye ukurasa wa timu."),
    );
    onOpenChange(false);
    onSaved();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {draft.id ? t("Hariri mkutano") : t("Panga mkutano wa Google Meet")}
          </DialogTitle>
          <DialogDescription>
            {t(
              "Wanachama wataona mkutano na kitufe cha kujiunga kitafunguka dakika 10 kabla ya kuanza hadi muda wa kuisha.",
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Kichwa")}
            <input
              className={input}
              maxLength={120}
              value={draft.title}
              placeholder={t("mf. Kikao cha mradi wa Smart Water Meter")}
              onChange={(e) => set("title", e.target.value)}
            />
          </label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <label className="col-span-2 grid gap-1.5 text-sm font-medium sm:col-span-1">
              {t("Tarehe")}
              <input
                type="date"
                className={input}
                value={draft.date}
                onChange={(e) => set("date", e.target.value)}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              {t("Kuanza")}
              <input
                type="time"
                className={input}
                value={draft.start}
                onChange={(e) => set("start", e.target.value)}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              {t("Kuisha")}
              <input
                type="time"
                className={input}
                value={draft.end}
                onChange={(e) => set("end", e.target.value)}
              />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Link ya Google Meet")}
            <div className="flex gap-2">
              <input
                className={input}
                inputMode="url"
                placeholder="https://meet.google.com/abc-defg-hij"
                value={draft.url}
                onChange={(e) => set("url", e.target.value)}
              />
              <Button asChild variant="outline" className="h-11 shrink-0">
                <a href="https://meet.google.com/new" target="_blank" rel="noreferrer">
                  <ExternalLink /> {t("Unda link")}
                </a>
              </Button>
            </div>
            <span className="text-xs font-normal text-muted-foreground">
              {t(
                "Bonyeza 'Unda link', nakili link ya mkutano mpya kutoka Google Meet kisha ibandike hapa.",
              )}
            </span>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Maelezo (si lazima)")}
            <textarea
              className={cn(input, "h-auto py-2")}
              rows={3}
              maxLength={1000}
              value={draft.description}
              placeholder={t("Ajenda, maandalizi au kitu cha kuleta.")}
              onChange={(e) => set("description", e.target.value)}
            />
          </label>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t("Ghairi")}
          </Button>
          <Button disabled={saving} onClick={() => void save()}>
            {saving ? t("Inahifadhi...") : draft.id ? t("Hifadhi mabadiliko") : t("Panga mkutano")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** The Meetings tab: live, upcoming and recent meetings plus the schedule button. */
export function MeetingsPanel({
  meetings,
  now,
  userId,
  canSchedule,
  canModerate,
  interestId,
  onChanged,
}: {
  meetings: TeamMeetingFeedRow[];
  now: number;
  userId: string;
  canSchedule: boolean;
  canModerate: boolean;
  interestId: string;
  onChanged: () => void;
}) {
  const { t } = useI18n();
  const [editing, setEditing] = useState<TeamMeetingFeedRow | null>(null);
  const [open, setOpen] = useState(false);

  const live = meetings.filter((m) => meetingState(m, now) === "live");
  const upcoming = meetings.filter((m) => ["upcoming", "soon"].includes(meetingState(m, now)));
  const past = meetings
    .filter((m) => ["ended", "cancelled"].includes(meetingState(m, now)))
    .reverse();

  async function cancel(m: TeamMeetingFeedRow) {
    const { error } = await db.from("team_meetings").update({ status: "cancelled" }).eq("id", m.id);
    if (error) toast.error(dbErrorMessage(error, "Imeshindikana."));
    else {
      toast.success(t("Mkutano umeahirishwa."));
      onChanged();
    }
  }

  const section = (title: string, list: TeamMeetingFeedRow[], icon: typeof Radio) =>
    list.length > 0 && (
      <section>
        <h3 className="mb-3 flex items-center gap-2 font-display font-semibold">
          {(() => {
            const I = icon;
            return <I className="h-4 w-4 text-primary" aria-hidden />;
          })()}
          {title} <span className="text-sm font-normal text-muted-foreground">({list.length})</span>
        </h3>
        <ul className="grid gap-4 md:grid-cols-2">
          {list.map((m) => (
            <li key={m.id}>
              <MeetingCard
                meeting={m}
                now={now}
                canManage={canSchedule}
                onEdit={() => {
                  setEditing(m);
                  setOpen(true);
                }}
                onCancel={() => void cancel(m)}
              />
            </li>
          ))}
        </ul>
      </section>
    );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-3xl border border-border bg-linear-to-br from-primary/10 via-card to-card p-6 shadow-card">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
            <Video className="h-6 w-6" aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-xl font-semibold">{t("Mikutano ya timu")}</h2>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">
              {canSchedule
                ? t(
                    "Panga kikao cha Google Meet kwa muda maalum wa kuanza na kuisha. Kitufe cha kujiunga kinafunguka dakika 10 kabla na kufungwa mkutano ukiisha.",
                  )
                : t(
                    "Mikutano ya Google Meet inayopangwa na walimu wa timu. Kitufe cha kujiunga kinafunguka dakika 10 kabla ya kuanza.",
                  )}
            </p>
          </div>
        </div>
        {canSchedule && (
          <Button
            size="lg"
            onClick={() => {
              setEditing(null);
              setOpen(true);
            }}
          >
            <Plus /> {t("Panga mkutano")}
          </Button>
        )}
      </div>

      {meetings.length === 0 ? (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-12 text-center">
          <CalendarClock className="h-10 w-10 text-primary" aria-hidden />
          <p className="mt-3 font-display text-lg font-semibold">
            {t("Hakuna mkutano uliopangwa")}
          </p>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            {canSchedule
              ? t("Panga mkutano wa kwanza wa timu ili kujadili miradi pamoja.")
              : t("Walimu wa timu wakipanga mkutano, utaonekana hapa.")}
          </p>
        </div>
      ) : (
        <>
          {section(t("Inaendelea sasa"), live, Radio)}
          {section(t("Inayokuja"), upcoming, CalendarClock)}
          {section(t("Iliyopita (siku 7)"), past, Clock)}
        </>
      )}

      <MeetingDialog
        open={open}
        onOpenChange={setOpen}
        interestId={interestId}
        userId={userId}
        meeting={editing}
        onSaved={onChanged}
      />
    </div>
  );
}
