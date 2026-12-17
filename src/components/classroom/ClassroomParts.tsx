import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  CalendarPlus,
  Clock,
  ExternalLink,
  Lock,
  MessageSquare,
  Pencil,
  Pin,
  PinOff,
  Trash2,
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
import { Switch } from "@/components/ui/switch";
import { HubAvatar } from "@/components/hub/HubAvatar";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import {
  MEETING_URL_RE,
  meetingPlatform,
  openTeamThread,
  openThread,
  raw,
  type CourseAnnouncement,
  type CourseMeeting,
  type CourseTeacher,
  type TeacherRole,
} from "@/lib/classroom";
import { useI18n, type Language } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EARLY_JOIN_MIN = 10;

const ERRORS: Record<string, string> = {
  "Messages in a team are only between its members and its teachers":
    "Ujumbe ndani ya timu ni kati ya wanachama na walimu wa timu pekee.",
  "Messages are only between enrolled students and the teachers of the course":
    "Ujumbe ni kati ya wanafunzi waliojiandikisha na walimu wa kozi pekee.",
  "Too many messages. Wait a moment and try again.":
    "Umetuma ujumbe mwingi sana. Subiri kidogo kisha ujaribu tena.",
  "Only staff members can be assigned as course teachers":
    "Ni wafanyakazi (staff) pekee wanaoweza kuwa walimu.",
  "Only the teachers of this course can see its students":
    "Ni walimu wa kozi hii pekee wanaoweza kuona wanafunzi wake.",
  "Your account is not active": "Akaunti yako haijawashwa.",
  "You cannot message yourself": "Huwezi kujitumia ujumbe.",
  "Sign in first": "Ingia kwanza.",
};

/** Turn a database error into a sentence in the reader's language. */
export function useClassError() {
  const { t } = useI18n();
  return (error: { message?: string } | null | undefined, fallback: string) => {
    const msg = error?.message ?? "";
    const known = Object.entries(ERRORS).find(([en]) => msg.includes(en));
    if (known) return t(known[1]);
    if (/schema cache|does not exist|Could not find/i.test(msg))
      return `${t("Hifadhidata bado haina sehemu ya walimu. Run migration 20261213000001_classroom.sql kwenye Supabase.")} (${msg})`;
    if (/row-level security|permission denied/i.test(msg))
      return `${t("Huna ruhusa ya kufanya hivi kwenye kozi hii.")} (${msg})`;
    // Show the real reason too, so problems can be fixed quickly.
    return msg ? `${t(fallback)} (${msg})` : t(fallback);
  };
}

function locale(lang: Language) {
  return lang === "en" ? "en-GB" : "sw-TZ";
}

export function formatWhen(iso: string, lang: Language) {
  return new Date(iso).toLocaleString(locale(lang), {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function roleLabel(role: TeacherRole) {
  return role === "lead" ? "Mwalimu mkuu" : role === "assistant" ? "Msaidizi" : "Mwalimu";
}

type MState = "cancelled" | "upcoming" | "soon" | "live" | "ended";

export function courseMeetingState(m: CourseMeeting, now: number): MState {
  if (m.status === "cancelled") return "cancelled";
  const s = new Date(m.starts_at).getTime();
  const e = new Date(m.ends_at).getTime();
  if (now >= e) return "ended";
  if (now >= s) return "live";
  if (now >= s - EARLY_JOIN_MIN * 60_000) return "soon";
  return "upcoming";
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

function calendarUrl(m: CourseMeeting) {
  const f = (iso: string) =>
    new Date(iso)
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: m.title,
    dates: `${f(m.starts_at)}/${f(m.ends_at)}`,
    details: `${m.description ? `${m.description}\n\n` : ""}${meetingPlatform(m.meet_url)}: ${m.meet_url}`,
    location: m.meet_url,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** A live class: date block, countdown, join button and teacher tools. */
export function CourseMeetingCard({
  meeting,
  now,
  canManage,
  onEdit,
  onCancel,
}: {
  meeting: CourseMeeting;
  now: number;
  canManage: boolean;
  onEdit?: () => void;
  onCancel?: () => void | Promise<void>;
}) {
  const { t, language } = useI18n();
  const dur = useDuration();
  const state = courseMeetingState(meeting, now);
  const s = new Date(meeting.starts_at);
  const start = s.getTime();
  const end = new Date(meeting.ends_at).getTime();
  const hm = (d: number) =>
    new Date(d).toLocaleTimeString(locale(language), { hour: "2-digit", minute: "2-digit" });
  const platform = meetingPlatform(meeting.meet_url);
  const badge = {
    live: { cls: "bg-red-500 text-white", text: t("Darasa linaendelea sasa") },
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
        "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-4 shadow-card",
        state === "live" ? "border-red-500/50" : "border-border",
        (state === "ended" || state === "cancelled") && "opacity-70",
      )}
    >
      {state === "live" && (
        <span
          className="absolute inset-x-0 top-0 h-1 animate-pulse bg-linear-to-r from-red-500 via-orange-400 to-red-500"
          aria-hidden
        />
      )}
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl text-white shadow",
            state === "live"
              ? "bg-linear-to-br from-red-500 to-orange-600"
              : "bg-linear-to-br from-primary to-[#0f5b4a]",
          )}
        >
          <span className="font-display text-xl font-bold leading-none">{s.getDate()}</span>
          <span className="text-[10px] uppercase">
            {s.toLocaleDateString(locale(language), { month: "short" })}
          </span>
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
          <h4 className="mt-1.5 font-display font-semibold leading-snug">{meeting.title}</h4>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden /> {hm(start)} – {hm(end)}
            </span>
            <span>
              {s.toLocaleDateString(locale(language), { weekday: "long" })} · {platform}
            </span>
          </p>
        </div>
      </div>
      {meeting.description && (
        <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">
          {meeting.description}
        </p>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        {state === "live" || state === "soon" ? (
          <Button
            asChild
            size="sm"
            className={cn(state === "live" && "bg-red-500 text-white hover:bg-red-600")}
          >
            <a href={meeting.meet_url} target="_blank" rel="noreferrer">
              <Video /> {t("Jiunge na darasa")}
            </a>
          </Button>
        ) : state === "upcoming" ? (
          <Button
            size="sm"
            variant="outline"
            disabled
            title={t("Kitufe kinafunguka dakika 10 kabla ya kuanza.")}
          >
            <Lock /> {t("Inafunguka dak 10 kabla")}
          </Button>
        ) : null}
        {(state === "upcoming" || state === "soon") && (
          <Button asChild size="sm" variant="ghost">
            <a href={calendarUrl(meeting)} target="_blank" rel="noreferrer">
              <CalendarPlus /> {t("Weka kwenye kalenda")}
            </a>
          </Button>
        )}
        {canManage && state !== "ended" && state !== "cancelled" && (
          <div className="ml-auto flex gap-1">
            {onEdit && (
              <Button variant="ghost" size="icon" aria-label={t("Hariri")} onClick={onEdit}>
                <Pencil />
              </Button>
            )}
            {onCancel && (
              <ConfirmDialog
                trigger={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive"
                    aria-label={t("Ahirisha darasa")}
                  >
                    <XCircle />
                  </Button>
                }
                title={t("Ahirisha darasa hili?")}
                description={t("Wanafunzi wataona kuwa darasa limeahirishwa.")}
                confirmLabel={t("Ahirisha")}
                onConfirm={onCancel}
              />
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

type MeetingDraft = {
  id: string | null;
  title: string;
  description: string;
  date: string;
  start: string;
  end: string;
  url: string;
};

function meetingDraft(m: CourseMeeting | null): MeetingDraft {
  const s = m ? new Date(m.starts_at) : new Date(Date.now() + 24 * 3600_000);
  const e = m ? new Date(m.ends_at) : null;
  return {
    id: m?.id ?? null,
    title: m?.title ?? "",
    description: m?.description ?? "",
    date: `${s.getFullYear()}-${pad(s.getMonth() + 1)}-${pad(s.getDate())}`,
    start: m ? `${pad(s.getHours())}:${pad(s.getMinutes())}` : "18:00",
    end: e ? `${pad(e.getHours())}:${pad(e.getMinutes())}` : "19:30",
    url: m?.meet_url ?? "",
  };
}

const inputCls =
  "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

/** Schedule or edit a live class. */
export function CourseMeetingDialog({
  open,
  onOpenChange,
  courseId,
  userId,
  meeting,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  courseId: string;
  userId: string;
  meeting: CourseMeeting | null;
  onSaved: () => void;
}) {
  const { t } = useI18n();
  const errorText = useClassError();
  const [d, setD] = useState<MeetingDraft>(() => meetingDraft(meeting));
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (open) setD(meetingDraft(meeting));
  }, [open, meeting]);
  const set = <K extends keyof MeetingDraft>(k: K, v: MeetingDraft[K]) =>
    setD((x) => ({ ...x, [k]: v }));

  async function save() {
    const start = new Date(`${d.date}T${d.start}`);
    let end = new Date(`${d.date}T${d.end}`);
    if (d.title.trim().length < 3)
      return void toast.error(t("Weka kichwa cha darasa (herufi 3+)."));
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()))
      return void toast.error(t("Weka tarehe na muda sahihi."));
    if (end <= start) end = new Date(end.getTime() + 24 * 3600_000);
    if (end.getTime() - start.getTime() > 8 * 3600_000)
      return void toast.error(t("Darasa lisizidi saa 8."));
    if (end.getTime() <= Date.now()) return void toast.error(t("Muda wa kuisha umeshapita."));
    const url = d.url.trim();
    if (!MEETING_URL_RE.test(url))
      return void toast.error(
        t("Weka link sahihi ya Google Meet, Zoom, Microsoft Teams au Jitsi."),
      );
    const row = {
      title: d.title.trim(),
      description: d.description.trim() || null,
      meet_url: url,
      starts_at: start.toISOString(),
      ends_at: end.toISOString(),
    };
    setSaving(true);
    const res = d.id
      ? await raw.from("course_meetings").update(row).eq("id", d.id)
      : await raw
          .from("course_meetings")
          .insert({ ...row, course_id: courseId, created_by: userId });
    setSaving(false);
    if (res.error) return void toast.error(errorText(res.error, "Darasa halikuhifadhiwa."));
    toast.success(
      d.id ? t("Darasa limesasishwa.") : t("Darasa limepangwa. Wanafunzi wataliona kwenye kozi."),
    );
    onOpenChange(false);
    onSaved();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {d.id ? t("Hariri darasa") : t("Panga darasa la moja kwa moja")}
          </DialogTitle>
          <DialogDescription>
            {t(
              "Wanafunzi wa kozi hii wataona darasa. Kitufe cha kujiunga kinafunguka dakika 10 kabla ya kuanza.",
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Kichwa")}
            <input
              className={inputCls}
              maxLength={120}
              value={d.title}
              placeholder={t("mf. Darasa la subnetting kwa vitendo")}
              onChange={(e) => set("title", e.target.value)}
            />
          </label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <label className="col-span-2 grid gap-1.5 text-sm font-medium sm:col-span-1">
              {t("Tarehe")}
              <input
                type="date"
                className={inputCls}
                value={d.date}
                onChange={(e) => set("date", e.target.value)}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              {t("Kuanza")}
              <input
                type="time"
                className={inputCls}
                value={d.start}
                onChange={(e) => set("start", e.target.value)}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              {t("Kuisha")}
              <input
                type="time"
                className={inputCls}
                value={d.end}
                onChange={(e) => set("end", e.target.value)}
              />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Link ya darasa")}
            <div className="flex gap-2">
              <input
                className={inputCls}
                inputMode="url"
                placeholder="https://meet.google.com/abc-defg-hij"
                value={d.url}
                onChange={(e) => set("url", e.target.value)}
              />
              <Button asChild variant="outline" className="h-11 shrink-0">
                <a href="https://meet.google.com/new" target="_blank" rel="noreferrer">
                  <ExternalLink /> {t("Unda link")}
                </a>
              </Button>
            </div>
            <span className="text-xs font-normal text-muted-foreground">
              {t("Inakubali Google Meet, Zoom, Microsoft Teams na Jitsi.")}
            </span>
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Maelezo (si lazima)")}
            <textarea
              className={cn(inputCls, "h-auto py-2")}
              rows={3}
              maxLength={1000}
              value={d.description}
              placeholder={t("Mada ya darasa, maandalizi au vifaa vya kuleta.")}
              onChange={(e) => set("description", e.target.value)}
            />
          </label>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t("Ghairi")}
          </Button>
          <Button disabled={saving} onClick={() => void save()}>
            {saving ? t("Inahifadhi...") : d.id ? t("Hifadhi mabadiliko") : t("Panga darasa")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** One announcement, with teacher tools. */
export function AnnouncementCard({
  item,
  author,
  canManage,
  onEdit,
  onChanged,
}: {
  item: CourseAnnouncement;
  author?: CourseTeacher | undefined;
  canManage: boolean;
  onEdit?: () => void;
  onChanged?: () => void;
}) {
  const { t, language } = useI18n();
  const errorText = useClassError();
  const isNew = Date.now() - new Date(item.created_at).getTime() < 3 * 24 * 3600_000;

  async function togglePin() {
    const { error } = await raw
      .from("course_announcements")
      .update({ pinned: !item.pinned })
      .eq("id", item.id);
    if (error) toast.error(errorText(error, "Imeshindikana."));
    else onChanged?.();
  }
  async function remove() {
    const { error } = await raw.from("course_announcements").delete().eq("id", item.id);
    if (error) toast.error(errorText(error, "Imeshindikana."));
    else {
      toast.success(t("Tangazo limefutwa."));
      onChanged?.();
    }
  }

  return (
    <article
      className={cn(
        "rounded-2xl border bg-card p-4 shadow-card",
        item.pinned ? "border-primary/40 bg-primary/5" : "border-border",
      )}
    >
      <div className="flex items-start gap-3">
        <HubAvatar
          name={author?.full_name ?? "SwiftTech Tz"}
          src={author?.avatar_url ?? null}
          className="h-9 w-9"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-display font-semibold leading-snug">{item.title}</h4>
            {item.pinned && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary">
                <Pin className="h-3 w-3" aria-hidden /> {t("Limebandikwa")}
              </span>
            )}
            {isNew && (
              <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                {t("Jipya")}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            {author?.full_name ?? "SwiftTech Tz"} · {formatWhen(item.created_at, language)}
          </p>
        </div>
        {canManage && (
          <div className="flex shrink-0 gap-0.5">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              aria-label={item.pinned ? t("Ondoa kibandiko") : t("Bandika juu")}
              onClick={() => void togglePin()}
            >
              {item.pinned ? <PinOff /> : <Pin />}
            </Button>
            {onEdit && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                aria-label={t("Hariri")}
                onClick={onEdit}
              >
                <Pencil />
              </Button>
            )}
            <ConfirmDialog
              trigger={
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive"
                  aria-label={t("Futa")}
                >
                  <Trash2 />
                </Button>
              }
              title={t("Futa tangazo hili?")}
              description={t("Wanafunzi hawataliona tena.")}
              confirmLabel={t("Futa")}
              onConfirm={remove}
            />
          </div>
        )}
      </div>
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">{item.body}</p>
    </article>
  );
}

/** Write or edit an announcement. */
export function AnnouncementDialog({
  open,
  onOpenChange,
  courseId,
  userId,
  item,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  courseId: string;
  userId: string;
  item: CourseAnnouncement | null;
  onSaved: () => void;
}) {
  const { t } = useI18n();
  const errorText = useClassError();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [pinned, setPinned] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (!open) return;
    setTitle(item?.title ?? "");
    setBody(item?.body ?? "");
    setPinned(item?.pinned ?? false);
  }, [open, item]);

  async function save() {
    if (title.trim().length < 3) return void toast.error(t("Weka kichwa cha tangazo (herufi 3+)."));
    if (!body.trim()) return void toast.error(t("Andika ujumbe wa tangazo."));
    const row = { title: title.trim(), body: body.trim(), pinned };
    setSaving(true);
    const res = item
      ? await raw.from("course_announcements").update(row).eq("id", item.id)
      : await raw
          .from("course_announcements")
          .insert({ ...row, course_id: courseId, created_by: userId });
    setSaving(false);
    if (res.error) return void toast.error(errorText(res.error, "Tangazo halikuhifadhiwa."));
    toast.success(item ? t("Tangazo limesasishwa.") : t("Tangazo limetumwa kwa wanafunzi."));
    onOpenChange(false);
    onSaved();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{item ? t("Hariri tangazo") : t("Tangazo jipya")}</DialogTitle>
          <DialogDescription>
            {t("Wanafunzi wote waliojiandikisha kwenye kozi hii wataliona.")}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Kichwa")}
            <input
              className={inputCls}
              maxLength={140}
              value={title}
              placeholder={t("mf. Kazi ya wiki hii imetoka")}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Ujumbe")}
            <textarea
              className={cn(inputCls, "h-auto py-2")}
              rows={6}
              maxLength={4000}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <span className="text-right text-xs font-normal text-muted-foreground">
              {body.length}/4000
            </span>
          </label>
          <label className="flex items-center justify-between gap-3 rounded-xl border border-border p-3 text-sm">
            <span>
              <span className="font-medium">{t("Bandika juu")}</span>
              <span className="block text-xs text-muted-foreground">
                {t("Tangazo litaonekana juu ya mengine.")}
              </span>
            </span>
            <Switch checked={pinned} onCheckedChange={setPinned} />
          </label>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t("Ghairi")}
          </Button>
          <Button disabled={saving} onClick={() => void save()}>
            {saving ? t("Inatuma...") : item ? t("Hifadhi mabadiliko") : t("Tuma tangazo")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Opens the private chat with someone in a course and goes to the inbox. */
export function useStartChat() {
  const navigate = useNavigate();
  const errorText = useClassError();
  const [busy, setBusy] = useState<string | null>(null);
  async function start(placeId: string, otherId: string, place: "course" | "team" = "course") {
    setBusy(otherId);
    const { data, error } =
      place === "team"
        ? await openTeamThread(placeId, otherId)
        : await openThread(placeId, otherId);
    setBusy(null);
    if (error || !data) {
      toast.error(errorText(error, "Mazungumzo hayakufunguka."));
      return;
    }
    void navigate({ to: "/messages", search: { thread: data } });
  }
  return { start, busy };
}

/** The course's teachers, with a private message button for class members. */
export function TeacherList({
  courseId,
  teachers,
  canMessage,
  userId,
  place = "course",
}: {
  courseId: string;
  place?: "course" | "team";
  teachers: CourseTeacher[];
  canMessage: boolean;
  userId?: string | undefined;
}) {
  const { t } = useI18n();
  const { start, busy } = useStartChat();
  return (
    <ul className="space-y-3">
      {teachers.map((tc) => (
        <li key={tc.user_id} className="flex items-center gap-3">
          <HubAvatar name={tc.full_name} src={tc.avatar_url} className="h-11 w-11" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{tc.full_name}</p>
            <p className="text-xs text-muted-foreground">{t(roleLabel(tc.role))}</p>
          </div>
          {canMessage && tc.user_id !== userId && (
            <Button
              size="sm"
              variant="outline"
              disabled={busy === tc.user_id}
              onClick={() => void start(courseId, tc.user_id, place)}
            >
              <MessageSquare /> {t("Ujumbe")}
            </Button>
          )}
        </li>
      ))}
    </ul>
  );
}
