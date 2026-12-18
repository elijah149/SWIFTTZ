import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  BookOpen,
  Camera,
  ImagePlus,
  Loader2,
  Trash2,
  Building2,
  CalendarRange,
  CheckCircle2,
  GraduationCap,
  Package,
  Pencil,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AvatarError, removeAvatar, uploadAvatar } from "@/lib/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { courseText } from "@/lib/academy";
import {
  db,
  dbErrorMessage,
  type CourseEnrollmentRow,
  type CourseRow,
  type HubSkillLevel,
} from "@/lib/db";
import { SKILL_LEVELS, STUDY_YEARS, skillLabel } from "@/lib/hub";
import { photos } from "@/lib/photography";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

export type StudentProfile = {
  full_name: string;
  avatar_url: string | null;
  phone: string;
  institution: string;
  year_of_study: string;
  skill_level: HubSkillLevel;
  bio: string;
};

export function useStudentProfile(userId: string | undefined, fallbackName: string) {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const load = useCallback(async () => {
    if (!userId) return;
    const [base, extra] = await Promise.all([
      db.from("profiles").select("full_name, phone, avatar_url").eq("id", userId).maybeSingle(),
      db
        .from("profiles_extra")
        .select("institution, year_of_study, skill_level, bio")
        .eq("user_id", userId)
        .maybeSingle(),
    ]);
    const b = (base.data ?? {}) as {
      full_name?: string | null;
      phone?: string | null;
      avatar_url?: string | null;
    };
    const e = (extra.data ?? {}) as {
      institution?: string | null;
      year_of_study?: string | null;
      skill_level?: HubSkillLevel;
      bio?: string | null;
    };
    setProfile({
      full_name: b.full_name || fallbackName,
      avatar_url: b.avatar_url ?? null,
      phone: b.phone ?? "",
      institution: e.institution ?? "",
      year_of_study: e.year_of_study ?? "",
      skill_level: e.skill_level ?? "mwanzo",
      bio: e.bio ?? "",
    });
  }, [userId, fallbackName]);
  useEffect(() => {
    void load();
  }, [load]);
  // Keep the picture in step when it is changed from another card on the page.
  useEffect(() => {
    const onChange = (e: Event) =>
      setProfile((p) => (p ? { ...p, avatar_url: (e as CustomEvent<string | null>).detail } : p));
    window.addEventListener("swift-avatar-updated", onChange);
    return () => window.removeEventListener("swift-avatar-updated", onChange);
  }, []);
  return { profile, reload: load };
}

function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]!.toUpperCase())
      .join("") || "S"
  );
}

/** Completeness of the profile fields students can fill in. */
export function profileCompleteness(p: StudentProfile) {
  const fields = [p.full_name, p.avatar_url ?? "", p.phone, p.institution, p.year_of_study, p.bio];
  return Math.round((fields.filter((f) => f.trim().length > 0).length / fields.length) * 100);
}

/** Dark dashboard header: greeting, profile chips and quick actions. */
export function HubHeader({
  userId,
  profile,
  teamName,
  teamSlug,
  onEditProfile,
  onChooseTeam,
}: {
  userId: string | undefined;
  profile: StudentProfile | null;
  teamName: string | null;
  teamSlug: string | null;
  onEditProfile: () => void;
  onChooseTeam: () => void;
}) {
  const { t } = useI18n();
  const name = profile?.full_name ?? "";
  const first = name.split(" ")[0] || t("Mwanafunzi");
  const chips = [
    profile?.institution && { icon: Building2, text: profile.institution },
    profile?.year_of_study && { icon: CalendarRange, text: t(profile.year_of_study) },
    profile && { icon: Sparkles, text: t(skillLabel(profile.skill_level)) },
  ].filter(Boolean) as { icon: typeof Building2; text: string }[];

  const actionCls =
    "group flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-left ring-1 ring-white/10 backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/10 hover:ring-primary/60";
  const actions = (
    <>
      {teamSlug ? (
        <Link to="/team/$slug" params={{ slug: teamSlug }} className={actionCls}>
          <ActionIcon icon={Users} />
          <ActionText title={t("Timu yangu")} sub={teamName ? t(teamName) : ""} />
        </Link>
      ) : (
        <button type="button" onClick={onChooseTeam} className={actionCls}>
          <ActionIcon icon={Users} />
          <ActionText title={t("Chagua timu")} sub={t("Anza hapa")} />
        </button>
      )}
      <a href="#my-courses" className={actionCls}>
        <ActionIcon icon={BookOpen} />
        <ActionText title={t("Kozi zangu")} sub={t("Endelea kujifunza")} />
      </a>
      <Link to="/sourcing" className={actionCls}>
        <ActionIcon icon={Package} />
        <ActionText title={t("Omba vifaa")} sub={t("Vipengele vya mradi")} />
      </Link>
      <button type="button" onClick={onEditProfile} className={actionCls}>
        <ActionIcon icon={UserRound} />
        <ActionText title={t("Wasifu wangu")} sub={t("Hariri taarifa")} />
      </button>
    </>
  );

  return (
    <section className="bg-hero relative overflow-hidden text-ink-foreground">
      <img
        src={photos.studentsLabCoats.src}
        alt=""
        aria-hidden
        className="animate-kenburns absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/90 to-ink/70" aria-hidden />
      <div className="circuit-grid absolute inset-0 opacity-25" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:items-center">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {userId ? (
            <AvatarPhoto
              userId={userId}
              name={name || first}
              url={profile?.avatar_url ?? null}
              size="lg"
              className="animate-fade-up"
            />
          ) : null}
          <div className="min-w-0">
            <p className="animate-fade-up text-sm font-semibold uppercase tracking-widest text-primary">
              {t("Kituo cha Mwanafunzi")}
            </p>
            <h1
              className="animate-fade-up mt-1 font-display text-3xl font-bold md:text-5xl"
              style={{ animationDelay: "80ms" }}
            >
              {t("Karibu")}, {first}
            </h1>
            <p className="animate-fade-up mt-2 opacity-85" style={{ animationDelay: "160ms" }}>
              {teamName
                ? `${t("Mwanachama wa timu ya")} ${t(teamName)}`
                : t("Chagua timu yako ili kuungana na wanafunzi wenzako na miradi inayokuvutia.")}
            </p>
            {chips.length > 0 && (
              <ul
                className="animate-fade-up mt-4 flex flex-wrap gap-2"
                style={{ animationDelay: "240ms" }}
              >
                {chips.map((c) => (
                  <li
                    key={c.text}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/15"
                  >
                    <c.icon className="h-3.5 w-3.5 text-primary" aria-hidden /> {c.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <nav
          aria-label={t("Vitendo vya haraka")}
          className="animate-fade-up grid grid-cols-2 gap-3"
          style={{ animationDelay: "200ms" }}
        >
          {actions}
        </nav>
      </div>
    </section>
  );
}

function ActionIcon({ icon: Icon }: { icon: typeof Users }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
      <Icon className="h-5 w-5" aria-hidden />
    </span>
  );
}

function ActionText({ title, sub }: { title: string; sub: string }) {
  return (
    <span className="min-w-0">
      <span className="block text-sm font-semibold leading-tight">{title}</span>
      {sub && <span className="mt-0.5 block text-xs leading-tight opacity-70">{sub}</span>}
    </span>
  );
}

/** Sidebar card: who you are, how complete your profile is, and an edit button. */
export function ProfileCard({
  userId,
  profile,
  email,
  onEdit,
}: {
  userId: string;
  profile: StudentProfile | null;
  email: string;
  onEdit: () => void;
}) {
  const { t } = useI18n();
  if (!profile) return <div className="h-64 animate-pulse rounded-3xl bg-secondary" />;
  const pct = profileCompleteness(profile);
  const rows = [
    { label: "Barua pepe", value: email },
    { label: "Simu", value: profile.phone },
    { label: "Chuo", value: profile.institution },
    { label: "Mwaka wa masomo", value: profile.year_of_study ? t(profile.year_of_study) : "" },
    { label: "Kiwango cha ujuzi", value: t(skillLabel(profile.skill_level)) },
  ];
  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display font-semibold">
          <UserRound className="h-4 w-4 text-primary" aria-hidden /> {t("Wasifu wangu")}
        </h2>
        <Button size="sm" variant="outline" onClick={onEdit}>
          <Pencil /> {t("Hariri")}
        </Button>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <AvatarPhoto userId={userId} name={profile.full_name} url={profile.avatar_url} size="sm" />
        <div className="min-w-0">
          <p className="truncate font-semibold">{profile.full_name}</p>
          {!profile.avatar_url && (
            <p className="text-xs text-muted-foreground">
              {t("Bonyeza kamera kuweka picha yako.")}
            </p>
          )}
        </div>
      </div>
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">{t("Ukamilifu wa wasifu")}</span>
          <span className="font-semibold text-primary">{pct}%</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-linear-to-r from-primary to-emerald-400 transition-[width] duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
        {pct < 100 && (
          <p className="mt-2 text-xs text-muted-foreground">
            {t("Kamilisha wasifu ili wenzako wakutambue kwa urahisi.")}
          </p>
        )}
      </div>
      <dl className="mt-4 divide-y divide-border text-sm">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-muted-foreground">{t(r.label)}</dt>
            <dd
              className={cn(
                "min-w-0 truncate text-right font-medium",
                !r.value && "font-normal italic text-muted-foreground",
              )}
            >
              {r.value || t("Haijawekwa")}
            </dd>
          </div>
        ))}
      </dl>
      {profile.bio && (
        <p className="mt-3 rounded-xl bg-secondary/60 p-3 text-sm text-muted-foreground">
          {profile.bio}
        </p>
      )}
    </section>
  );
}

export function EditProfileDialog({
  open,
  onOpenChange,
  userId,
  profile,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  profile: StudentProfile | null;
  onSaved: () => void;
}) {
  const { t } = useI18n();
  const [draft, setDraft] = useState<StudentProfile | null>(profile);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (open) setDraft(profile);
  }, [open, profile]);
  if (!draft) return null;
  const set = <K extends keyof StudentProfile>(k: K, v: StudentProfile[K]) =>
    setDraft({ ...draft, [k]: v });
  const input =
    "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  async function save() {
    if (!draft) return;
    if (draft.full_name.trim().length < 2) {
      toast.error(t("Tafadhali weka jina lako"));
      return;
    }
    setSaving(true);
    const [a, b] = await Promise.all([
      db
        .from("profiles")
        .update({ full_name: draft.full_name.trim(), phone: draft.phone.trim() || null })
        .eq("id", userId),
      db
        .from("profiles_extra")
        .update({
          institution: draft.institution.trim() || null,
          year_of_study: draft.year_of_study || null,
          skill_level: draft.skill_level,
          bio: draft.bio.trim() || null,
        })
        .eq("user_id", userId),
    ]);
    setSaving(false);
    const err = a.error ?? b.error;
    if (err) {
      toast.error(dbErrorMessage(err, "Haikuhifadhiwa."));
      return;
    }
    toast.success(t("Wasifu umesasishwa."));
    onOpenChange(false);
    onSaved();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("Hariri wasifu wako")}</DialogTitle>
          <DialogDescription>
            {t("Taarifa hizi zinaonekana kwa wenzako kwenye timu, isipokuwa namba ya simu.")}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="flex items-center gap-4 rounded-2xl bg-secondary/60 p-4">
            <AvatarPhoto userId={userId} name={draft.full_name} url={profile?.avatar_url ?? null} />
            <div className="min-w-0 text-sm">
              <p className="font-semibold">{t("Picha ya wasifu")}</p>
              <p className="text-muted-foreground">
                {t(
                  "Bonyeza kamera. Picha inakatwa kuwa mraba na kubanwa kiotomatiki (JPG, PNG au WebP, hadi MB 5).",
                )}
              </p>
            </div>
          </div>
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Jina kamili")}
            <input
              className={input}
              value={draft.full_name}
              maxLength={100}
              onChange={(e) => set("full_name", e.target.value)}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium">
              {t("Simu")}
              <input
                className={input}
                type="tel"
                value={draft.phone}
                maxLength={20}
                placeholder="+255..."
                onChange={(e) => set("phone", e.target.value)}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              {t("Chuo")}
              <input
                className={input}
                value={draft.institution}
                maxLength={120}
                placeholder="DIT"
                onChange={(e) => set("institution", e.target.value)}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              {t("Mwaka wa masomo")}
              <NiceSelect
                className={input}
                value={draft.year_of_study}
                onChange={(e) => set("year_of_study", e.target.value)}
              >
                <option value="">{t("Chagua")}</option>
                {STUDY_YEARS.map((y) => (
                  <option key={y} value={y}>
                    {t(y)}
                  </option>
                ))}
              </NiceSelect>
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              {t("Kiwango cha ujuzi")}
              <NiceSelect
                className={input}
                value={draft.skill_level}
                onChange={(e) => set("skill_level", e.target.value as HubSkillLevel)}
              >
                {SKILL_LEVELS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {t(s.label)}
                  </option>
                ))}
              </NiceSelect>
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Kuhusu wewe")}
            <textarea
              className={cn(input, "h-auto py-2")}
              rows={3}
              maxLength={300}
              value={draft.bio}
              placeholder={t("mf. Napenda IoT na nishati ya jua, natafuta wenzangu wa mradi.")}
              onChange={(e) => set("bio", e.target.value)}
            />
          </label>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t("Ghairi")}
          </Button>
          <Button disabled={saving} onClick={() => void save()}>
            {saving ? t("Inahifadhi...") : t("Hifadhi")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Sidebar card: the courses the student enrolled in, with progress. */
export function MyCourses({ userId }: { userId: string }) {
  const { t, language } = useI18n();
  const [items, setItems] = useState<
    { enrollment: CourseEnrollmentRow; course: CourseRow }[] | null
  >(null);
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const { data } = await db
        .from("course_enrollments")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(6);
      const enrollments = (data ?? []) as CourseEnrollmentRow[];
      if (enrollments.length === 0) {
        if (!cancelled) setItems([]);
        return;
      }
      const courses = await db
        .from("courses")
        .select("*")
        .in(
          "id",
          enrollments.map((e) => e.course_id),
        );
      const byId = new Map(((courses.data ?? []) as CourseRow[]).map((c) => [c.id, c]));
      if (!cancelled)
        setItems(
          enrollments.flatMap((e) => {
            const course = byId.get(e.course_id);
            return course ? [{ enrollment: e, course }] : [];
          }),
        );
    })();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <section
      id="my-courses"
      className="scroll-mt-32 rounded-3xl border border-border bg-card p-5 shadow-card"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display font-semibold">
          <GraduationCap className="h-4 w-4 text-primary" aria-hidden /> {t("Kozi zangu")}
        </h2>
        <Link to="/academy" className="text-xs font-semibold text-primary hover:underline">
          {t("Academy")}
        </Link>
      </div>
      {items === null ? (
        <div className="mt-4 space-y-2">
          {[0, 1].map((i) => (
            <div key={i} className="h-12 animate-pulse rounded-xl bg-secondary" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-border p-4 text-center">
          <p className="text-sm text-muted-foreground">{t("Bado hujajiunga na kozi yoyote.")}</p>
          <Button asChild size="sm" className="mt-3">
            <Link to="/academy">
              {t("Chagua kozi")} <ArrowRight />
            </Link>
          </Button>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map(({ enrollment, course }) => {
            const done = enrollment.status === "completed" || enrollment.progress_percent >= 100;
            return (
              <li key={enrollment.id}>
                <Link
                  to="/academy/$slug"
                  params={{ slug: course.slug }}
                  className="group block rounded-xl p-2 transition-colors hover:bg-secondary"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium group-hover:text-primary">
                      {courseText(course, language).title}
                    </span>
                    {done ? (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-500"
                        aria-label={t("Imekamilika")}
                      />
                    ) : (
                      <span className="shrink-0 text-xs font-semibold text-primary">
                        {enrollment.progress_percent}%
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div
                      className={cn("h-full rounded-full", done ? "bg-emerald-500" : "bg-primary")}
                      style={{ width: `${done ? 100 : enrollment.progress_percent}%` }}
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/**
 * Round profile picture with a camera button. Choosing a file uploads it at
 * once (square-cropped and compressed); the menu also allows removing it.
 */
export function AvatarPhoto({
  userId,
  name,
  url,
  size = "md",
  editable = true,
  className,
}: {
  userId: string;
  name: string;
  url: string | null;
  size?: "sm" | "md" | "lg";
  editable?: boolean;
  className?: string;
}) {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [url]);
  const box = { sm: "h-14 w-14 text-lg", md: "h-20 w-20 text-2xl", lg: "h-24 w-24 text-3xl" }[size];
  const btn = { sm: "h-7 w-7", md: "h-8 w-8", lg: "h-9 w-9" }[size];

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    try {
      await uploadAvatar(userId, file, url);
      toast.success(t("Picha ya wasifu imebadilishwa."));
    } catch (err) {
      const reason = err instanceof AvatarError ? err.reason : "upload";
      toast.error(
        reason === "type"
          ? t("Tumia picha ya JPG, PNG au WebP.")
          : reason === "size"
            ? t("Picha ni kubwa mno (zaidi ya MB 5).")
            : t("Picha haikupakiwa. Jaribu tena."),
      );
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function onRemove() {
    setBusy(true);
    try {
      await removeAvatar(userId, url);
      toast.success(t("Picha imeondolewa."));
    } catch {
      toast.error(t("Imeshindikana."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={cn("relative shrink-0", className)}>
      <span
        className={cn(
          "relative flex items-center justify-center overflow-hidden rounded-full bg-linear-to-br from-primary to-[#0f5b4a] font-display font-bold text-primary-foreground shadow-xl ring-4 ring-primary/30",
          box,
        )}
      >
        {url && !broken ? (
          <img
            src={url}
            alt={name}
            onError={() => setBroken(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          initials(name)
        )}
        {busy && (
          <span
            className="absolute inset-0 flex items-center justify-center bg-black/50"
            aria-hidden
          >
            <Loader2 className="h-6 w-6 animate-spin text-white" />
          </span>
        )}
      </span>
      {editable && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            tabIndex={-1}
            onChange={(e) => void onFile(e.target.files?.[0])}
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                disabled={busy}
                aria-label={t("Badilisha picha ya wasifu")}
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 flex items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-md transition-transform hover:scale-110 disabled:opacity-60",
                  btn,
                )}
              >
                <Camera className="h-4 w-4" aria-hidden />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onSelect={() => inputRef.current?.click()}>
                <ImagePlus /> {url ? t("Badilisha picha") : t("Weka picha")}
              </DropdownMenuItem>
              {url && (
                <DropdownMenuItem className="text-destructive" onSelect={() => void onRemove()}>
                  <Trash2 /> {t("Ondoa picha")}
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      )}
    </div>
  );
}
