import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  MapPin,
  MessageSquare,
  Megaphone,
  Pin,
  RefreshCw,
  Sparkles,
  Star,
  UserPlus,
  Users,
  Video,
} from "lucide-react";
import { RoleGate } from "@/components/auth/RoleGate";
import { TeacherList, useStartChat } from "@/components/classroom/ClassroomParts";
import { TeamUpdateDialog } from "@/components/classroom/TeamUpdateDialog";
import { useTeamTeachers, type CourseTeacher } from "@/lib/classroom";
import { CourseCard } from "@/components/academy/CourseCard";
import { HubAvatar } from "@/components/hub/HubAvatar";
import { PostCard } from "@/components/hub/PostCard";
import { PostComposer } from "@/components/hub/PostComposer";
import { PostDetail } from "@/components/hub/PostDetail";
import { ReportDialog } from "@/components/hub/ReportDialog";
import {
  MeetingCard,
  MeetingsPanel,
  meetingState,
  useNow,
  useTeamMeetings,
} from "@/components/hub/TeamMeetings";
import { Reveal, delayStyle } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useRoles } from "@/lib/auth-roles";
import { useCourseCategories } from "@/lib/academy";
import {
  db,
  dbErrorMessage,
  type CourseRow,
  type HubCommunityStatRow,
  type HubMemberRow,
  type HubPostFeedRow,
  type HubProjectStatus,
  type TeamUpdateKind,
  type TeamUpdateRow,
} from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { excerpt, interestIcon, projectStatusLabel, projectTone, skillLabel } from "@/lib/hub";
import { tStatic, useI18n, type Language } from "@/lib/i18n";
import {
  TEAM_UPDATE_KINDS,
  TEAM_UPDATE_KIND_LIST,
  isUpcoming,
  readLastSeen,
  teamCourseCategories,
  teamUpdateText,
  writeLastSeen,
} from "@/lib/teams";
import { cn } from "@/lib/utils";
import { photos } from "@/lib/photography";

export const Route = createFileRoute("/team/$slug")({
  head: () => ({
    meta: [
      { title: tStatic("Timu — SwiftTech Tz") },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => (
    <RoleGate allow={["student", "staff", "admin"]}>
      <TeamPage />
    </RoleGate>
  ),
});

type Tab = "overview" | "meetings" | "projects" | "discussions" | "updates" | "members" | "courses";

type TeamData = {
  team: HubCommunityStatRow;
  posts: HubPostFeedRow[];
  updates: TeamUpdateRow[];
  members: HubMemberRow[];
  courses: CourseRow[];
  likedIds: string[];
  isMember: boolean;
  isPrimary: boolean;
};

function useTeamData(slug: string, userId: string | undefined) {
  const [data, setData] = useState<TeamData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);

  const load = useCallback(async () => {
    if (!userId) return;
    const teamRes = await db
      .from("hub_community_stats")
      .select("*")
      .eq("interest_slug", slug)
      .maybeSingle();
    if (teamRes.error) {
      setError(dbErrorMessage(teamRes.error, "Timu haikupakia."));
      return;
    }
    const team = teamRes.data as HubCommunityStatRow | null;
    if (!team) {
      setMissing(true);
      return;
    }
    const [posts, updates, members, mine, extra, courses] = await Promise.all([
      db
        .from("hub_post_feed")
        .select("*")
        .eq("community_id", team.community_id)
        .order("created_at", { ascending: false })
        .limit(150),
      db
        .from("team_updates")
        .select("*")
        .eq("interest_id", team.interest_id)
        .order("is_pinned", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(100),
      db.from("hub_member_directory").select("*").contains("interest_slugs", [slug]),
      db
        .from("student_interests")
        .select("interest_id")
        .eq("user_id", userId)
        .eq("interest_id", team.interest_id),
      db.from("profiles_extra").select("primary_interest_id").eq("user_id", userId).maybeSingle(),
      db
        .from("courses")
        .select("*")
        .eq("status", "published")
        .in("category", teamCourseCategories(slug))
        .order("sort_order")
        .limit(6),
    ]);
    const firstError =
      posts.error ?? updates.error ?? members.error ?? mine.error ?? extra.error ?? courses.error;
    if (firstError) {
      setError(dbErrorMessage(firstError, "Timu haikupakia."));
      return;
    }
    const postRows = (posts.data ?? []) as HubPostFeedRow[];
    let likedIds: string[] = [];
    if (postRows.length > 0) {
      const likes = await db
        .from("hub_post_likes")
        .select("post_id")
        .eq("user_id", userId)
        .in(
          "post_id",
          postRows.map((p) => p.id),
        );
      likedIds = ((likes.data ?? []) as { post_id: string }[]).map((r) => r.post_id);
    }
    setError(null);
    setData({
      team,
      posts: postRows,
      updates: (updates.data ?? []) as TeamUpdateRow[],
      members: (members.data ?? []) as HubMemberRow[],
      courses: (courses.data ?? []) as CourseRow[],
      likedIds,
      isMember: (mine.data ?? []).length > 0,
      isPrimary:
        (extra.data as { primary_interest_id: string | null } | null)?.primary_interest_id ===
        team.interest_id,
    });
  }, [slug, userId]);

  useEffect(() => {
    setData(null);
    setMissing(false);
    void load();
  }, [load]);

  return { data, error, missing, reload: load };
}

function canModerateRef(isAdmin: boolean, isStaff: boolean) {
  return isAdmin || isStaff;
}

function eventParts(value: string, lang: Language) {
  const date = new Date(value);
  const locale = lang === "en" ? "en-GB" : "sw-TZ";
  return {
    day: date.toLocaleDateString(locale, { day: "2-digit" }),
    month: date.toLocaleDateString(locale, { month: "short" }),
    full: date.toLocaleString(locale, {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

function TeamPage() {
  const { slug } = Route.useParams();
  const { t, language } = useI18n();
  const { user } = useAuth();
  const { isAdmin, isStaff } = useRoles();
  const canModerate = isAdmin || isStaff;
  const { data, error, missing, reload } = useTeamData(slug, user?.id);
  const now = useNow();
  const meetingsEnabled = Boolean(data && (data.isMember || canModerateRef(isAdmin, isStaff)));
  const { meetings, reload: reloadMeetings } = useTeamMeetings(
    data?.team.interest_id,
    meetingsEnabled,
  );
  const { teachers: teamTeachers } = useTeamTeachers(data?.team.interest_id);
  const isTeamTeacher = Boolean(user && (teamTeachers ?? []).some((x) => x.user_id === user.id));
  const { start: startChat, busy: chatBusy } = useStartChat();
  const [updateOpen, setUpdateOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("overview");
  const [joining, setJoining] = useState(false);
  const [openPost, setOpenPost] = useState<HubPostFeedRow | null>(null);
  const [reportId, setReportId] = useState<string | null>(null);
  const [projectFilter, setProjectFilter] = useState<"all" | HubProjectStatus>("all");
  const [updateFilter, setUpdateFilter] = useState<"all" | TeamUpdateKind>("all");
  const tabsRef = useRef<HTMLDivElement>(null);

  // Remember the previous visit so new items can be marked, then record this one.
  const [lastSeen, setLastSeen] = useState(0);
  useEffect(() => {
    setLastSeen(readLastSeen(slug));
    const id = window.setTimeout(() => writeLastSeen(slug), 1500);
    return () => window.clearTimeout(id);
  }, [slug]);

  const isNew = useCallback(
    (createdAt: string, authorId?: string | null) =>
      lastSeen > 0 && new Date(createdAt).getTime() > lastSeen && authorId !== user?.id,
    [lastSeen, user?.id],
  );

  const projects = useMemo(() => (data?.posts ?? []).filter((p) => p.is_team_project), [data]);
  const discussions = useMemo(() => (data?.posts ?? []).filter((p) => !p.is_team_project), [data]);
  const upcoming = useMemo(
    () =>
      (data?.updates ?? [])
        .filter((u) => isUpcoming(u))
        .sort((a, b) => new Date(a.event_at!).getTime() - new Date(b.event_at!).getTime()),
    [data],
  );
  const nextMeeting = useMemo(
    () =>
      (meetings ?? []).find((m) => ["live", "soon", "upcoming"].includes(meetingState(m, now))) ??
      null,
    [meetings, now],
  );
  const pinned = useMemo(() => (data?.updates ?? []).filter((u) => u.is_pinned), [data]);

  const activity = useMemo(() => {
    const items: {
      id: string;
      at: string;
      kind: "update" | "project" | "post";
      update?: TeamUpdateRow;
      post?: HubPostFeedRow;
    }[] = [
      ...(data?.updates ?? [])
        .filter((u) => !u.is_pinned)
        .map((u) => ({ id: u.id, at: u.created_at, kind: "update" as const, update: u })),
      ...(data?.posts ?? []).map((p) => ({
        id: p.id,
        at: p.created_at,
        kind: p.is_team_project ? ("project" as const) : ("post" as const),
        post: p,
      })),
    ];
    return items.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()).slice(0, 10);
  }, [data]);

  const newCount = useMemo(
    () =>
      (data?.updates ?? []).filter((u) => isNew(u.created_at, u.created_by)).length +
      (data?.posts ?? []).filter((p) => isNew(p.created_at, p.author_id)).length,
    [data, isNew],
  );

  function go(next: Tab) {
    setTab(next);
    const bar = tabsRef.current;
    if (bar && window.scrollY > bar.offsetTop)
      bar.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function join() {
    if (!data) return;
    setJoining(true);
    const { error: err } = await db.rpc("hub_set_team_membership", {
      p_interest_id: data.team.interest_id,
      p_join: true,
    });
    setJoining(false);
    if (err) {
      toast.error(dbErrorMessage(err, "Imeshindikana."));
      return;
    }
    toast.success(`${t("Umejiunga na")} ${t(data.team.interest_name)}`);
    await reload();
  }

  async function toggleLike(post: HubPostFeedRow) {
    if (!user || !data) return;
    const liked = data.likedIds.includes(post.id);
    const res = liked
      ? await db.from("hub_post_likes").delete().eq("post_id", post.id).eq("user_id", user.id)
      : await db.from("hub_post_likes").insert({ post_id: post.id, user_id: user.id });
    if (res.error) {
      toast.error(dbErrorMessage(res.error, "Imeshindikana."));
      return;
    }
    await reload();
  }

  async function removePost(post: HubPostFeedRow) {
    const { error: err } = await db.from("hub_posts").delete().eq("id", post.id);
    if (err) toast.error(dbErrorMessage(err, "Imeshindikana."));
    else {
      toast.success(t("Mada imefutwa."));
      await reload();
    }
  }

  async function hidePost(post: HubPostFeedRow) {
    const { error: err } = await db
      .from("hub_posts")
      .update({ status: post.status === "hidden" ? "visible" : "hidden" })
      .eq("id", post.id);
    if (err) toast.error(dbErrorMessage(err, "Imeshindikana."));
    else await reload();
  }

  if (missing) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold">{t("Timu haipo")}</h1>
        <Button asChild className="mt-6">
          <Link to="/student-hub">{t("Rudi Kituo cha Mwanafunzi")}</Link>
        </Button>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20">
        <div className="rounded-2xl border border-destructive/40 bg-destructive/5 p-5 text-sm">
          <p className="font-medium text-destructive">{error}</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => void reload()}>
            <RefreshCw /> {t("Jaribu tena")}
          </Button>
        </div>
      </div>
    );
  }

  if (!data || !user) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="h-56 animate-pulse rounded-3xl bg-secondary" />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl bg-secondary" />
          ))}
        </div>
      </div>
    );
  }

  const { team } = data;
  const Icon = interestIcon(team.interest_slug);
  const canSee = data.isMember || canModerate;
  const canPost = data.isMember;

  const tabs: { id: Tab; label: string; icon: typeof Icon; count?: number }[] = [
    { id: "overview", label: "Muhtasari", icon: LayoutDashboard },
    { id: "projects", label: "Miradi", icon: FolderKanban, count: projects.length },
    { id: "discussions", label: "Majadiliano", icon: MessageSquare, count: discussions.length },
    {
      id: "meetings",
      label: "Mikutano",
      icon: Video,
      count: (meetings ?? []).filter((m) =>
        ["live", "soon", "upcoming"].includes(meetingState(m, now)),
      ).length,
    },
    { id: "updates", label: "Matangazo na Matukio", icon: Megaphone, count: data.updates.length },
    { id: "members", label: "Wanachama", icon: Users, count: data.members.length },
    { id: "courses", label: "Kozi", icon: BookOpen, count: data.courses.length },
  ];

  const stats = [
    { label: "Wanachama", value: team.member_count, icon: Users },
    { label: "Miradi", value: projects.length, icon: FolderKanban },
    { label: "Majadiliano", value: discussions.length, icon: MessageSquare },
    { label: "Matukio yanayokuja", value: upcoming.length, icon: CalendarDays },
  ];

  return (
    <>
      {/* Team hero */}
      <section className="bg-hero relative isolate overflow-hidden text-ink-foreground">
        <img
          src={photos.studentsLabCoats.src}
          alt=""
          aria-hidden
          className="animate-kenburns absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/90 to-ink/55"
          aria-hidden
        />
        <div className="circuit-grid absolute inset-0 opacity-30" aria-hidden />
        <div
          className="animate-glow absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/25 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 md:pb-14 md:pt-10">
          <Link
            to="/student-hub"
            className="animate-fade-up inline-flex items-center gap-1.5 text-sm opacity-75 transition-opacity hover:opacity-100"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> {t("Kituo cha Mwanafunzi")}
          </Link>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center">
            <span
              className="animate-fade-up relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-linear-to-br from-primary to-[#0f5b4a] text-primary-foreground shadow-[0_20px_50px_-12px_var(--primary)]"
              style={delayStyle(60)}
            >
              <span
                className="animate-glow absolute -inset-3 -z-10 rounded-[2rem] bg-primary/25 blur-xl"
                aria-hidden
              />
              <Icon className="relative h-10 w-10" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <div
                className="animate-fade-up flex flex-wrap items-center gap-2"
                style={delayStyle(90)}
              >
                <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                  {data.isPrimary ? t("Timu yako kuu") : data.isMember ? t("Timu yako") : t("Timu")}
                </p>
                {data.isPrimary && (
                  <Star className="h-4 w-4 fill-primary text-primary" aria-hidden />
                )}
                {newCount > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                    <Sparkles className="h-3 w-3" aria-hidden /> {newCount}{" "}
                    {t("mpya tangu ulipotembelea")}
                  </span>
                )}
              </div>
              <h1
                className="animate-fade-up mt-2 font-display text-3xl font-bold md:text-5xl"
                style={delayStyle(120)}
              >
                {t(team.interest_name)}
              </h1>
              {team.interest_description && (
                <p
                  className="animate-fade-up mt-3 max-w-2xl text-base opacity-85 md:text-lg"
                  style={delayStyle(180)}
                >
                  {t(team.interest_description)}
                </p>
              )}
            </div>
            {!data.isMember && !canModerate ? (
              <Button size="lg" className="shrink-0" disabled={joining} onClick={() => void join()}>
                <UserPlus /> {joining ? t("Inajiunga...") : t("Jiunge na timu hii")}
              </Button>
            ) : (
              <div
                className="animate-fade-up flex shrink-0 flex-col gap-4 md:items-end"
                style={delayStyle(240)}
              >
                {data.members.length > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {data.members.slice(0, 5).map((m) => (
                        <HubAvatar
                          key={m.user_id}
                          name={m.full_name}
                          src={m.avatar_url}
                          className="h-9 w-9 ring-2 ring-ink"
                        />
                      ))}
                    </div>
                    <span className="text-sm opacity-80">
                      {team.member_count} {t("wanachama")}
                    </span>
                  </div>
                )}
                {canPost && (
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="lg"
                      className="shadow-lg shadow-primary/30"
                      onClick={() => go("projects")}
                    >
                      <FolderKanban /> {t("Anzisha mradi")}
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
                      onClick={() => go("discussions")}
                    >
                      <MessageSquare /> {t("Chapisha")}
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map((s, i) => (
              <li
                key={s.label}
                className="animate-fade-up flex items-center gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur"
                style={delayStyle(220 + i * 70)}
              >
                <s.icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="font-display text-2xl font-bold leading-none">{s.value}</p>
                  <p className="mt-1 text-xs opacity-75">{t(s.label)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tabs */}
      <div
        ref={tabsRef}
        className="sticky top-16 z-30 scroll-mt-16 border-b lg:top-[106px] lg:scroll-mt-[106px] border-border bg-background/90 backdrop-blur"
      >
        <div
          className="no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4"
          role="tablist"
          aria-label={t("Sehemu za timu")}
        >
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => go(item.id)}
              className={cn(
                "relative flex shrink-0 items-center gap-2 whitespace-nowrap px-3 py-3 text-sm font-medium transition-colors",
                tab === item.id ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <item.icon className="h-4 w-4" aria-hidden />
              {t(item.label)}
              {item.count !== undefined && canSee && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[11px] leading-none",
                    tab === item.id ? "bg-primary text-primary-foreground" : "bg-secondary",
                  )}
                >
                  {item.count}
                </span>
              )}
              {tab === item.id && (
                <span
                  className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary"
                  aria-hidden
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10">
        {!canSee ? (
          <Reveal className="mx-auto max-w-xl rounded-3xl border border-primary/40 bg-card p-8 text-center shadow-card">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Users className="h-7 w-7" aria-hidden />
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold">
              {t("Jiunge ili uone kinachoendelea")}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {t(
                "Matangazo, matukio, miradi na majadiliano ya timu yanaonekana kwa wanachama wa timu pekee.",
              )}
            </p>
            <Button size="lg" className="mt-6" disabled={joining} onClick={() => void join()}>
              <UserPlus /> {joining ? t("Inajiunga...") : t("Jiunge na timu hii")}
            </Button>
          </Reveal>
        ) : (
          <div key={tab} className="animate-fade-up">
            {tab === "overview" && (
              <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
                <div className="min-w-0 space-y-6">
                  {pinned.map((u) => (
                    <PinnedUpdate key={u.id} update={u} isNew={isNew(u.created_at, u.created_by)} />
                  ))}

                  <section>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h2 className="font-display text-xl font-semibold">
                        {t("Kinachoendelea kwenye timu")}
                      </h2>
                      {canPost && (
                        <Button size="sm" variant="outline" onClick={() => go("discussions")}>
                          <MessageSquare /> {t("Chapisha")}
                        </Button>
                      )}
                    </div>
                    {activity.length === 0 ? (
                      <EmptyBox
                        icon={Sparkles}
                        title={t("Bado kimya hapa")}
                        text={t(
                          "Kuwa wa kwanza: jitambulishe, uliza swali au anzisha mradi wa timu.",
                        )}
                      />
                    ) : (
                      <ol className="relative space-y-3 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-0.5 before:bg-border">
                        {activity.map((item, i) => (
                          <Reveal
                            as="li"
                            key={item.id}
                            delay={Math.min(i, 6) * 60}
                            className="relative pl-14"
                          >
                            <ActivityDot kind={item.kind} update={item.update} />
                            {item.update ? (
                              <UpdateCard
                                update={item.update}
                                isNew={isNew(item.update.created_at, item.update.created_by)}
                                compact
                              />
                            ) : item.post ? (
                              <button
                                type="button"
                                onClick={() => setOpenPost(item.post!)}
                                className="card-lift group block w-full rounded-2xl border border-border bg-card p-4 text-left shadow-card"
                              >
                                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                  <HubAvatar
                                    name={item.post.author_name}
                                    src={item.post.author_avatar}
                                    className="h-6 w-6"
                                  />
                                  <span className="font-medium text-foreground">
                                    {item.post.author_name}
                                  </span>
                                  <span>
                                    {item.post.is_team_project
                                      ? t("ameanzisha mradi")
                                      : t("amechapisha")}
                                  </span>
                                  <span>· {formatDateTime(item.post.created_at, language)}</span>
                                  {isNew(item.post.created_at, item.post.author_id) && <NewBadge />}
                                </div>
                                <p className="mt-2 font-display font-semibold group-hover:text-primary">
                                  {item.post.title}
                                </p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                  {excerpt(item.post.body, 140)}
                                </p>
                                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                                  {item.post.is_team_project && (
                                    <span
                                      className={cn(
                                        "rounded-full border px-2 py-0.5",
                                        projectTone(item.post.project_status),
                                      )}
                                    >
                                      {t(projectStatusLabel(item.post.project_status))}
                                    </span>
                                  )}
                                  <span>
                                    {item.post.comment_count} {t("maoni")}
                                  </span>
                                  <span>
                                    {item.post.like_count} {t("wamependa")}
                                  </span>
                                </div>
                              </button>
                            ) : null}
                          </Reveal>
                        ))}
                      </ol>
                    )}
                  </section>
                </div>

                <aside className="space-y-6">
                  <TeamTeachersBox
                    interestId={team.interest_id}
                    teachers={teamTeachers}
                    canMessage={data.isMember}
                    userId={user.id}
                  />
                  {nextMeeting && (
                    <Reveal>
                      <section>
                        <div className="mb-3 flex items-center justify-between">
                          <h2 className="flex items-center gap-2 font-display font-semibold">
                            <Video className="h-4 w-4 text-primary" aria-hidden />
                            {meetingState(nextMeeting, now) === "live"
                              ? t("Mkutano unaoendelea")
                              : t("Mkutano unaofuata")}
                          </h2>
                          <button
                            type="button"
                            onClick={() => go("meetings")}
                            className="text-xs font-semibold text-primary hover:underline"
                          >
                            {t("Ona zote")}
                          </button>
                        </div>
                        <MeetingCard meeting={nextMeeting} now={now} canManage={false} compact />
                      </section>
                    </Reveal>
                  )}
                  <SideBox
                    title={t("Matukio yanayokuja")}
                    icon={CalendarDays}
                    onMore={() => go("updates")}
                  >
                    {upcoming.length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        {t("Hakuna tukio lililopangwa kwa sasa.")}
                      </p>
                    ) : (
                      <ul className="space-y-3">
                        {upcoming.slice(0, 4).map((u) => {
                          const parts = eventParts(u.event_at!, language);
                          const meta = TEAM_UPDATE_KINDS[u.kind];
                          return (
                            <li key={u.id} className="flex gap-3">
                              <span
                                className={cn(
                                  "flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-linear-to-br text-white shadow",
                                  meta.dot,
                                )}
                              >
                                <span className="font-display text-lg font-bold leading-none">
                                  {parts.day}
                                </span>
                                <span className="text-[10px] uppercase">{parts.month}</span>
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold">
                                  {teamUpdateText(u, language).title}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {t(meta.label)} · {parts.full}
                                </p>
                                {u.location && (
                                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <MapPin className="h-3 w-3" aria-hidden /> {u.location}
                                  </p>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </SideBox>

                  <SideBox
                    title={t("Miradi inayoendelea")}
                    icon={FolderKanban}
                    onMore={() => go("projects")}
                  >
                    {projects.filter((p) => p.project_status !== "imekamilika").length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        {t("Bado hakuna mradi wa timu. Anzisha wa kwanza!")}
                      </p>
                    ) : (
                      <ul className="space-y-2">
                        {projects
                          .filter((p) => p.project_status !== "imekamilika")
                          .slice(0, 4)
                          .map((p) => (
                            <li key={p.id}>
                              <button
                                type="button"
                                onClick={() => setOpenPost(p)}
                                className="flex w-full items-center justify-between gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-secondary"
                              >
                                <span className="min-w-0 truncate text-sm font-medium">
                                  {p.title}
                                </span>
                                <span
                                  className={cn(
                                    "shrink-0 rounded-full border px-2 py-0.5 text-[11px]",
                                    projectTone(p.project_status),
                                  )}
                                >
                                  {t(projectStatusLabel(p.project_status))}
                                </span>
                              </button>
                            </li>
                          ))}
                      </ul>
                    )}
                  </SideBox>

                  <SideBox title={t("Wanachama")} icon={Users} onMore={() => go("members")}>
                    <div className="flex flex-wrap gap-2">
                      {data.members.slice(0, 14).map((m) => (
                        <HubAvatar
                          key={m.user_id}
                          name={m.full_name}
                          src={m.avatar_url}
                          className="h-9 w-9 ring-2 ring-card"
                        />
                      ))}
                      {data.members.length > 14 && (
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                          +{data.members.length - 14}
                        </span>
                      )}
                    </div>
                  </SideBox>
                </aside>
              </div>
            )}

            {tab === "projects" && (
              <section className="space-y-6">
                {canPost && (
                  <PostComposer
                    board="community"
                    communityId={team.community_id}
                    userId={user.id}
                    defaultTag="mradi"
                    defaultTeam
                    onCreated={reload}
                  />
                )}
                <FilterChips
                  value={projectFilter}
                  onChange={setProjectFilter}
                  options={[
                    { value: "all", label: "Zote", count: projects.length },
                    ...(["wazo", "inaendelea", "imekamilika"] as HubProjectStatus[]).map((s) => ({
                      value: s,
                      label: projectStatusLabel(s),
                      count: projects.filter((p) => p.project_status === s).length,
                    })),
                  ]}
                />
                {(() => {
                  const list = projects.filter(
                    (p) => projectFilter === "all" || p.project_status === projectFilter,
                  );
                  if (list.length === 0)
                    return (
                      <EmptyBox
                        icon={FolderKanban}
                        title={t("Hakuna miradi hapa bado")}
                        text={t(
                          "Anzisha mradi wa timu: wenzako wataomba kujiunga na utaweka maendeleo hapa.",
                        )}
                      />
                    );
                  return (
                    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                      {list.map((p, i) => (
                        <Reveal as="li" key={p.id} delay={(i % 3) * 80}>
                          <button
                            type="button"
                            onClick={() => setOpenPost(p)}
                            className="card-lift group flex h-full w-full flex-col rounded-3xl border border-border bg-card p-5 text-left shadow-card"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={cn(
                                  "rounded-full border px-2.5 py-0.5 text-xs font-medium",
                                  projectTone(p.project_status),
                                )}
                              >
                                {t(projectStatusLabel(p.project_status))}
                              </span>
                              {isNew(p.created_at, p.author_id) && <NewBadge />}
                            </div>
                            <h3 className="mt-3 font-display text-lg font-semibold leading-snug group-hover:text-primary">
                              {p.title}
                            </h3>
                            <p className="mt-2 flex-1 text-sm text-muted-foreground">
                              {excerpt(p.body, 160)}
                            </p>
                            <ProjectProgress status={p.project_status} />
                            <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
                              <span className="flex min-w-0 items-center gap-2">
                                <HubAvatar
                                  name={p.author_name}
                                  src={p.author_avatar}
                                  className="h-6 w-6"
                                />
                                <span className="truncate">{p.author_name}</span>
                              </span>
                              <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary">
                                {t("Fungua")}{" "}
                                <ArrowRight
                                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                                  aria-hidden
                                />
                              </span>
                            </div>
                          </button>
                        </Reveal>
                      ))}
                    </ul>
                  );
                })()}
              </section>
            )}

            {tab === "discussions" && (
              <section className="mx-auto max-w-3xl space-y-4">
                {canPost && (
                  <PostComposer
                    board="community"
                    communityId={team.community_id}
                    userId={user.id}
                    onCreated={reload}
                  />
                )}
                {discussions.length === 0 ? (
                  <EmptyBox
                    icon={MessageSquare}
                    title={t("Bado hakuna majadiliano")}
                    text={t(
                      "Anza mazungumzo: uliza swali, shiriki wazo au eleza tatizo unalotaka kutatua.",
                    )}
                  />
                ) : (
                  discussions.map((p, i) => (
                    <Reveal key={p.id} delay={Math.min(i, 5) * 60}>
                      <PostCard
                        post={p}
                        liked={data.likedIds.includes(p.id)}
                        isAuthor={p.author_id === user.id}
                        canModerate={canModerate}
                        onOpen={() => setOpenPost(p)}
                        onToggleLike={() => toggleLike(p)}
                        onReport={() => setReportId(p.id)}
                        onDelete={() => removePost(p)}
                        onHide={() => hidePost(p)}
                      />
                    </Reveal>
                  ))
                )}
              </section>
            )}

            {tab === "updates" && (
              <section className="space-y-6">
                {(canModerate || isTeamTeacher) && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4">
                    <p className="text-sm text-muted-foreground">
                      {t("Wewe ni staff: tuma tangazo, tukio, fursa au rasilimali kwa timu hii.")}
                    </p>
                    <Button onClick={() => setUpdateOpen(true)}>
                      <Megaphone /> {t("Tangazo jipya")}
                    </Button>
                  </div>
                )}
                <FilterChips
                  value={updateFilter}
                  onChange={setUpdateFilter}
                  options={[
                    { value: "all", label: "Zote", count: data.updates.length },
                    ...TEAM_UPDATE_KIND_LIST.map((k) => ({
                      value: k,
                      label: TEAM_UPDATE_KINDS[k].plural,
                      count: data.updates.filter((u) => u.kind === k).length,
                    })),
                  ]}
                />
                {(() => {
                  const list = data.updates.filter(
                    (u) => updateFilter === "all" || u.kind === updateFilter,
                  );
                  if (list.length === 0)
                    return (
                      <EmptyBox
                        icon={Megaphone}
                        title={t("Hakuna kitu hapa bado")}
                        text={t(
                          "Matangazo, matukio, fursa na rasilimali za timu zitaonekana hapa zikichapishwa.",
                        )}
                      />
                    );
                  return (
                    <ul className="grid gap-5 md:grid-cols-2">
                      {list.map((u, i) => (
                        <Reveal as="li" key={u.id} delay={(i % 2) * 80}>
                          <UpdateCard update={u} isNew={isNew(u.created_at, u.created_by)} />
                        </Reveal>
                      ))}
                    </ul>
                  );
                })()}
              </section>
            )}

            {tab === "meetings" && (
              <MeetingsPanel
                meetings={meetings ?? []}
                now={now}
                userId={user.id}
                canSchedule={canModerate || isTeamTeacher}
                canModerate={canModerate}
                interestId={team.interest_id}
                onChanged={() => void reloadMeetings()}
              />
            )}

            {tab === "members" && (
              <section className="space-y-6">
                <TeamTeachersBox
                  interestId={team.interest_id}
                  teachers={teamTeachers}
                  canMessage={data.isMember}
                  userId={user.id}
                />
                {data.members.length === 0 ? (
                  <EmptyBox icon={Users} title={t("Bado hakuna wanachama")} />
                ) : (
                  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {data.members.map((m, i) => (
                      <Reveal as="li" key={m.user_id} delay={(i % 4) * 60}>
                        <div className="card-lift relative flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
                          <HubAvatar name={m.full_name} src={m.avatar_url} className="h-12 w-12" />
                          <div className="min-w-0">
                            <p className="truncate font-semibold">
                              {m.full_name}
                              {m.user_id === user.id && (
                                <span className="ml-1 text-xs font-normal text-muted-foreground">
                                  ({t("wewe")})
                                </span>
                              )}
                            </p>
                            {m.institution && (
                              <p className="truncate text-xs text-muted-foreground">
                                {m.institution}
                              </p>
                            )}
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px]">
                                {t(skillLabel(m.skill_level))}
                              </span>
                              {m.year_of_study && (
                                <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px]">
                                  {t(m.year_of_study)}
                                </span>
                              )}
                            </div>
                            {isTeamTeacher && m.user_id !== user.id && (
                              <Button
                                size="sm"
                                variant="outline"
                                className="mt-3 h-8"
                                disabled={chatBusy === m.user_id}
                                onClick={() => void startChat(team.interest_id, m.user_id, "team")}
                              >
                                <MessageSquare /> {t("Ujumbe")}
                              </Button>
                            )}
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {tab === "courses" && <TeamCourses courses={data.courses} />}
          </div>
        )}
      </div>

      {(canModerate || isTeamTeacher) && (
        <TeamUpdateDialog
          open={updateOpen}
          onOpenChange={setUpdateOpen}
          interestId={team.interest_id}
          teamName={team.interest_name}
          onSaved={reload}
        />
      )}
      <PostDetail
        post={openPost}
        open={Boolean(openPost)}
        onOpenChange={(o) => !o && setOpenPost(null)}
        userId={user.id}
        liked={openPost ? data.likedIds.includes(openPost.id) : false}
        onToggleLike={async () => {
          if (openPost) await toggleLike(openPost);
        }}
        canModerate={canModerate}
        onChanged={reload}
      />
      <ReportDialog
        open={Boolean(reportId)}
        onOpenChange={(o) => !o && setReportId(null)}
        userId={user.id}
        postId={reportId}
      />
    </>
  );
}

/** Who teaches this team, with a private message button for members. */
function TeamTeachersBox({
  interestId,
  teachers,
  canMessage,
  userId,
}: {
  interestId: string;
  teachers: CourseTeacher[] | null;
  canMessage: boolean;
  userId: string;
}) {
  const { t } = useI18n();
  if (!teachers || teachers.length === 0) return null;
  return (
    <section className="rounded-2xl border border-primary/30 bg-card p-5 shadow-card">
      <h2 className="flex items-center gap-2 font-display font-semibold">
        <GraduationCap className="h-4 w-4 text-primary" aria-hidden />
        {teachers.length > 1 ? t("Walimu wa timu") : t("Mwalimu wa timu")}
      </h2>
      <div className="mt-4">
        <TeacherList
          courseId={interestId}
          place="team"
          teachers={teachers}
          canMessage={canMessage}
          userId={userId}
        />
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        {canMessage
          ? t("Muulize mwalimu swali kwa ujumbe binafsi. Ninyi wawili tu ndio mnaouona.")
          : t("Jiunge na timu ili uweze kumtumia mwalimu ujumbe binafsi.")}
      </p>
    </section>
  );
}

function TeamCourses({ courses }: { courses: CourseRow[] }) {
  const { t } = useI18n();
  const { data: categories } = useCourseCategories();
  if (courses.length === 0) {
    return (
      <EmptyBox
        icon={BookOpen}
        title={t("Kozi za timu hii zinakuja")}
        text={t("Tembelea Academy kuona kozi zote zinazopatikana sasa.")}
        action={
          <Button asChild>
            <Link to="/academy">{t("Tembelea Academy")}</Link>
          </Button>
        }
      />
    );
  }
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold">
            {t("Kozi zinazopendekezwa kwa timu hii")}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("Jenga ujuzi unaohitajika kwenye miradi ya timu yako.")}
          </p>
        </div>
        <Button asChild variant="outline">
          <Link to="/academy">
            {t("Kozi zote")} <ArrowRight />
          </Link>
        </Button>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c, i) => (
          <CourseCard
            key={c.id}
            course={c}
            category={categories.find((cat) => cat.slug === c.category)}
            delay={(i % 3) * 80}
          />
        ))}
      </ul>
    </section>
  );
}

function PinnedUpdate({ update, isNew }: { update: TeamUpdateRow; isNew: boolean }) {
  const { t, language } = useI18n();
  const text = teamUpdateText(update, language);
  const meta = TEAM_UPDATE_KINDS[update.kind];
  return (
    <Reveal>
      <article className="relative overflow-hidden rounded-3xl border border-primary/40 bg-linear-to-br from-primary/10 via-card to-card p-6 shadow-card">
        <div
          className="animate-glow absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/20 blur-2xl"
          aria-hidden
        />
        <div className="relative flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
          <Pin className="h-4 w-4" aria-hidden /> {t("Imebandikwa")} · {t(meta.label)}
          {isNew && <NewBadge />}
        </div>
        <h2 className="relative mt-2 font-display text-2xl font-bold">{text.title}</h2>
        <p className="relative mt-2 whitespace-pre-line text-muted-foreground">{text.body}</p>
        <UpdateMeta update={update} />
      </article>
    </Reveal>
  );
}

function UpdateCard({
  update,
  isNew,
  compact = false,
}: {
  update: TeamUpdateRow;
  isNew: boolean;
  compact?: boolean;
}) {
  const { t, language } = useI18n();
  const text = teamUpdateText(update, language);
  const meta = TEAM_UPDATE_KINDS[update.kind];
  const KindIcon = meta.icon;
  const past = update.event_at && !isUpcoming(update);
  return (
    <article
      className={cn(
        "card-lift relative flex h-full flex-col rounded-2xl border border-border bg-card shadow-card",
        compact ? "p-4" : "p-5",
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
            meta.tone,
          )}
        >
          <KindIcon className="h-3.5 w-3.5" aria-hidden /> {t(meta.label)}
        </span>
        {update.is_pinned && (
          <Pin className="h-3.5 w-3.5 text-primary" aria-label={t("Imebandikwa")} />
        )}
        {past && <span className="text-xs text-muted-foreground">{t("Imepita")}</span>}
        {isNew && <NewBadge />}
        <span className="ml-auto text-xs text-muted-foreground">
          {formatDateTime(update.created_at, language)}
        </span>
      </div>
      <h3 className={cn("mt-2 font-display font-semibold", compact ? "text-base" : "text-lg")}>
        {text.title}
      </h3>
      <p
        className={cn(
          "mt-1 whitespace-pre-line text-sm text-muted-foreground",
          compact && "line-clamp-3",
        )}
      >
        {text.body}
      </p>
      <UpdateMeta update={update} />
    </article>
  );
}

function UpdateMeta({ update }: { update: TeamUpdateRow }) {
  const { t, language } = useI18n();
  if (!update.event_at && !update.location && !update.link_url) return null;
  return (
    <div className="relative mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      {update.event_at && (
        <span className="inline-flex items-center gap-1.5 font-medium">
          <CalendarDays className="h-4 w-4 text-primary" aria-hidden />
          {update.kind === "fursa" ? `${t("Mwisho")}: ` : ""}
          {eventParts(update.event_at, language).full}
        </span>
      )}
      {update.location && (
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="h-4 w-4" aria-hidden /> {update.location}
        </span>
      )}
      {update.link_url && (
        <a
          href={update.link_url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
        >
          {update.kind === "rasilimali" ? t("Fungua rasilimali") : t("Maelezo zaidi")}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      )}
    </div>
  );
}

function ActivityDot({
  kind,
  update,
}: {
  kind: "update" | "project" | "post";
  update?: TeamUpdateRow | undefined;
}) {
  const meta = update ? TEAM_UPDATE_KINDS[update.kind] : null;
  const DotIcon = meta ? meta.icon : kind === "project" ? FolderKanban : MessageSquare;
  const colors = meta
    ? meta.dot
    : kind === "project"
      ? "from-teal-500 to-emerald-700"
      : "from-slate-500 to-slate-700";
  return (
    <span
      className={cn(
        "absolute left-0 top-3 flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-md ring-4 ring-background",
        colors,
      )}
      aria-hidden
    >
      <DotIcon className="h-4 w-4" />
    </span>
  );
}

function ProjectProgress({ status }: { status: HubProjectStatus }) {
  const { t } = useI18n();
  const steps: HubProjectStatus[] = ["wazo", "inaendelea", "imekamilika"];
  const at = steps.indexOf(status);
  return (
    <div className="mt-4" aria-label={t(projectStatusLabel(status))}>
      <div className="flex gap-1.5">
        {steps.map((s, i) => (
          <span
            key={s}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors",
              i <= at
                ? status === "imekamilika"
                  ? "bg-emerald-500"
                  : "bg-primary"
                : "bg-secondary",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function SideBox({
  title,
  icon: BoxIcon,
  onMore,
  children,
}: {
  title: string;
  icon: typeof Users;
  onMore: () => void;
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  return (
    <Reveal>
      <section className="rounded-3xl border border-border bg-card p-5 shadow-card">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display font-semibold">
            <BoxIcon className="h-4 w-4 text-primary" aria-hidden /> {title}
          </h2>
          <button
            type="button"
            onClick={onMore}
            className="text-xs font-semibold text-primary hover:underline"
          >
            {t("Ona zote")}
          </button>
        </div>
        {children}
      </section>
    </Reveal>
  );
}

function FilterChips<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; count: number }[];
}) {
  const { t } = useI18n();
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all",
            value === o.value
              ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20"
              : "border-border bg-card hover:border-primary/50",
          )}
        >
          {t(o.label)} <span className="opacity-60">{o.count}</span>
        </button>
      ))}
    </div>
  );
}

function EmptyBox({
  icon: BoxIcon,
  title,
  text,
  action,
}: {
  icon: typeof Users;
  title: string;
  text?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-12 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <BoxIcon className="h-6 w-6" aria-hidden />
      </span>
      <p className="mt-4 font-display text-lg font-semibold">{title}</p>
      {text && <p className="mt-1 max-w-md text-sm text-muted-foreground">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

function NewBadge() {
  const { t } = useI18n();
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" aria-hidden />
      {t("Mpya")}
    </span>
  );
}
