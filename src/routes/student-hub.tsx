import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  ArrowUpRight,
  CircuitBoard,
  GraduationCap,
  Hammer,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { photos } from "@/lib/photography";
import { RoleGate } from "@/components/auth/RoleGate";
import { TeamPicker } from "@/components/hub/TeamPicker";
import { TeamPulse } from "@/components/hub/TeamPulse";
import {
  EditProfileDialog,
  HubHeader,
  MyCourses,
  ProfileCard,
  useStudentProfile,
} from "@/components/hub/StudentDashboard";
import { MemberDirectory } from "@/components/hub/MemberDirectory";
import { HubAvatar } from "@/components/hub/HubAvatar";
import { useAuth } from "@/lib/auth";
import { interestIcon } from "@/lib/hub";
import {
  db,
  dbErrorMessage,
  type HubCommunityStatRow,
  type HubInterestRow,
  type HubMemberRow,
} from "@/lib/db";
import { tStatic, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/student-hub")({
  head: () => ({
    meta: [
      { title: tStatic("Kituo cha Mwanafunzi — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "Timu za wanafunzi, jumuiya na mwongozo wa miradi kwa wanafunzi wa DIT na wahandisi vijana.",
        ),
      },
      { property: "og:title", content: tStatic("Kituo cha Mwanafunzi — SwiftTech Tz") },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => (
    <RoleGate allow={["student"]}>
      <Page />
    </RoleGate>
  ),
});

type HubState = {
  teams: HubCommunityStatRow[];
  members: HubMemberRow[];
  primaryId: string | null;
  myInterestIds: string[];
};

function useHubData(userId: string | undefined) {
  const [state, setState] = useState<HubState | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!userId) return;
    const [teams, members, extra, mine] = await Promise.all([
      db.from("hub_community_stats").select("*").order("sort_order"),
      db.from("hub_member_directory").select("*"),
      db.from("profiles_extra").select("primary_interest_id").eq("user_id", userId).maybeSingle(),
      db.from("student_interests").select("interest_id").eq("user_id", userId),
    ]);
    const firstError = teams.error ?? members.error ?? extra.error ?? mine.error;
    if (firstError) {
      setError(dbErrorMessage(firstError, "Kituo cha Mwanafunzi hakikupakia."));
      return;
    }
    setError(null);
    setState({
      teams: (teams.data ?? []) as HubCommunityStatRow[],
      members: (members.data ?? []) as HubMemberRow[],
      primaryId:
        (extra.data as { primary_interest_id: string | null } | null)?.primary_interest_id ?? null,
      myInterestIds: ((mine.data ?? []) as { interest_id: string }[]).map((r) => r.interest_id),
    });
  }, [userId]);

  useEffect(() => {
    void load();
  }, [load]);

  return { state, error, reload: load };
}

function toInterest(row: HubCommunityStatRow): HubInterestRow {
  return {
    id: row.interest_id,
    slug: row.interest_slug,
    name: row.interest_name,
    description: row.interest_description,
    icon: row.interest_icon,
    sort_order: row.sort_order,
    created_at: "",
  };
}

function Page() {
  const { t } = useI18n();
  const { user } = useAuth();
  const { state, error, reload } = useHubData(user?.id);
  const [busy, setBusy] = useState(false);
  const [changing, setChanging] = useState(false);
  const [pick, setPick] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const fallbackName = String(user?.user_metadata?.["full_name"] ?? "");
  const { profile, reload: reloadProfile } = useStudentProfile(user?.id, fallbackName);

  const firstName =
    String(user?.user_metadata?.["full_name"] ?? "").split(" ")[0] || t("Mwanafunzi");

  const interests = useMemo(() => (state?.teams ?? []).map(toInterest), [state]);
  const counts = useMemo(
    () => Object.fromEntries((state?.teams ?? []).map((r) => [r.interest_slug, r.member_count])),
    [state],
  );
  const primary = state?.teams.find((r) => r.interest_id === state.primaryId) ?? null;
  const mySlugs = useMemo(
    () =>
      (state?.teams ?? [])
        .filter((r) => state?.myInterestIds.includes(r.interest_id))
        .map((r) => r.interest_slug),
    [state],
  );
  const teammates = useMemo(
    () =>
      primary
        ? (state?.members ?? []).filter(
            (m) => m.user_id !== user?.id && m.interest_slugs.includes(primary.interest_slug),
          )
        : [],
    [state, primary, user?.id],
  );

  async function savePrimary(slug: string | null) {
    const row = state?.teams.find((r) => r.interest_slug === slug);
    if (!row) {
      toast.error(t("Chagua timu yako"));
      return;
    }
    setBusy(true);
    const { error: rpcError } = await db.rpc("hub_set_primary_team", {
      p_interest_id: row.interest_id,
    });
    setBusy(false);
    if (rpcError) {
      toast.error(dbErrorMessage(rpcError, "Timu haikuhifadhiwa."));
      return;
    }
    toast.success(`${t("Timu yako kuu sasa ni")} ${t(row.interest_name)}`);
    setChanging(false);
    setPick(null);
    await reload();
  }

  async function toggleMembership(slug: string) {
    const row = state?.teams.find((r) => r.interest_slug === slug);
    if (!row || busy) return;
    if (row.interest_id === state?.primaryId) {
      toast.info(t("Hii ni timu yako kuu. Badilisha timu kuu kwanza ili kuiacha."));
      return;
    }
    const join = !mySlugs.includes(slug);
    setBusy(true);
    const { error: rpcError } = await db.rpc("hub_set_team_membership", {
      p_interest_id: row.interest_id,
      p_join: join,
    });
    setBusy(false);
    if (rpcError) {
      toast.error(dbErrorMessage(rpcError, "Imeshindikana."));
      return;
    }
    toast.success(
      join
        ? `${t("Umejiunga na")} ${t(row.interest_name)}`
        : `${t("Umeondoka")} ${t(row.interest_name)}`,
    );
    await reload();
  }

  const showPicker = state && (!primary || changing);

  return (
    <>
      <HubHeader
        userId={user?.id}
        profile={profile}
        teamName={primary?.interest_name ?? null}
        teamSlug={primary?.interest_slug ?? null}
        onEditProfile={() => setEditing(true)}
        onChooseTeam={() =>
          document.getElementById("choose-team")?.scrollIntoView({ behavior: "smooth" })
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        {error && (
          <div className="rounded-2xl border border-destructive/40 bg-destructive/5 p-5 text-sm">
            <p className="font-medium text-destructive">{error}</p>
            <Button variant="outline" size="sm" className="mt-3" onClick={() => void reload()}>
              <RefreshCw /> {t("Jaribu tena")}
            </Button>
          </div>
        )}

        {!state && !error && (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="h-80 animate-pulse rounded-3xl bg-secondary" />
            <div className="h-80 animate-pulse rounded-3xl bg-secondary" />
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 space-y-14">
            {/* Main team */}
            {state && primary && !changing && (
              <section>
                <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                  {t("Timu yako kuu")}
                </p>
                <div className="mt-3 overflow-hidden rounded-3xl border border-border bg-card shadow-card">
                  <div className="bg-hero relative p-6 text-ink-foreground sm:p-8">
                    <div className="circuit-grid absolute inset-0 opacity-25" aria-hidden />
                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                      {(() => {
                        const Icon = interestIcon(primary.interest_slug);
                        return (
                          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
                            <Icon className="h-8 w-8" aria-hidden />
                          </span>
                        );
                      })()}
                      <div className="min-w-0 flex-1">
                        <h2 className="font-display text-3xl font-bold">
                          {t(primary.interest_name)}
                        </h2>
                        {primary.interest_description && (
                          <p className="mt-1 max-w-2xl opacity-85">
                            {t(primary.interest_description)}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button asChild size="lg" className="shadow-lg shadow-primary/30">
                          <Link to="/team/$slug" params={{ slug: primary.interest_slug }}>
                            {t("Ingia kwenye timu")} <ArrowRight />
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="lg"
                          className="border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
                          onClick={() => {
                            setPick(primary.interest_slug);
                            setChanging(true);
                          }}
                        >
                          <RefreshCw /> {t("Badilisha timu kuu")}
                        </Button>
                      </div>
                    </div>
                  </div>
                  <TeamPulse team={primary} />
                  <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
                    <div>
                      <p className="font-display text-3xl font-bold">{primary.member_count}</p>
                      <p className="text-sm text-muted-foreground">{t("Wanachama wa timu")}</p>
                    </div>
                    <div>
                      <p className="font-display text-3xl font-bold">{primary.post_count}</p>
                      <p className="text-sm text-muted-foreground">{t("Machapisho")}</p>
                    </div>
                    <div>
                      <p className="font-display text-3xl font-bold">{mySlugs.length}</p>
                      <p className="text-sm text-muted-foreground">{t("Timu ulizojiunga nazo")}</p>
                    </div>
                    <div className="sm:col-span-3">
                      <p className="mb-3 text-sm font-medium">{t("Wenzako kwenye timu")}</p>
                      {teammates.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                          {t(
                            "Bado hakuna wenzako hapa. Waalike marafiki wajisajili na wachague timu hii!",
                          )}
                        </p>
                      ) : (
                        <div className="flex flex-wrap gap-3">
                          {teammates.slice(0, 12).map((m) => (
                            <div
                              key={m.user_id}
                              className="flex items-center gap-2 rounded-full border border-border bg-secondary/60 py-1 pl-1 pr-3"
                            >
                              <HubAvatar
                                name={m.full_name}
                                src={m.avatar_url}
                                className="h-7 w-7"
                              />
                              <span className="text-sm font-medium">{m.full_name}</span>
                            </div>
                          ))}
                          {teammates.length > 12 && (
                            <span className="self-center text-sm text-muted-foreground">
                              +{teammates.length - 12}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Teams I belong to */}
            {state && primary && !changing && mySlugs.length > 1 && (
              <section>
                <h2 className="font-display text-xl font-semibold">{t("Timu zako")}</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {state.teams
                    .filter((r) => mySlugs.includes(r.interest_slug))
                    .map((r) => {
                      const TeamIcon = interestIcon(r.interest_slug);
                      return (
                        <li key={r.interest_id}>
                          <Link
                            to="/team/$slug"
                            params={{ slug: r.interest_slug }}
                            className="card-lift group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card"
                          >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                              <TeamIcon className="h-5 w-5" aria-hidden />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate font-semibold">
                                {t(r.interest_name)}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {r.member_count} {t("wanachama")} · {r.post_count} {t("machapisho")}
                              </span>
                            </span>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                              aria-hidden
                            />
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              </section>
            )}

            {/* Choose / change main team */}
            {showPicker && (
              <section
                id="choose-team"
                className="scroll-mt-32 rounded-3xl border border-primary/40 bg-card p-6 shadow-card sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <Star className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden />
                  <div>
                    <h2 className="font-display text-2xl font-bold">
                      {primary ? t("Badilisha timu kuu") : t("Chagua timu yako kuu")}
                    </h2>
                    <p className="mt-1 text-muted-foreground">
                      {t("Chagua timu moja kuu. Unaweza pia kujiunga na timu nyingine hapa chini.")}
                    </p>
                  </div>
                </div>
                <div className="mt-6">
                  <TeamPicker
                    teams={interests}
                    selected={pick ? [pick] : []}
                    onToggle={setPick}
                    memberCounts={counts}
                  />
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button size="lg" disabled={busy || !pick} onClick={() => void savePrimary(pick)}>
                    {busy ? t("Inahifadhi...") : t("Hifadhi timu")}
                  </Button>
                  {primary && (
                    <Button
                      size="lg"
                      variant="ghost"
                      onClick={() => {
                        setChanging(false);
                        setPick(null);
                      }}
                    >
                      {t("Ghairi")}
                    </Button>
                  )}
                </div>
              </section>
            )}

            {/* Other teams */}
            {state && primary && !changing && (
              <section>
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                      {t("Timu zote")}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-bold">
                      {t("Jiunge na timu nyingine")}
                    </h2>
                    <p className="mt-2 max-w-2xl text-muted-foreground">
                      {t(
                        "Bonyeza timu kujiunga au kuondoka. Alama ya ✓ inaonyesha timu ulizojiunga nazo.",
                      )}
                    </p>
                  </div>
                  <span className="rounded-full bg-secondary px-3 py-1 text-sm font-medium">
                    {interests.length} {t("timu")}
                  </span>
                </div>
                <TeamPicker
                  teams={interests}
                  selected={mySlugs}
                  onToggle={(slug) => void toggleMembership(slug)}
                  memberCounts={counts}
                />
              </section>
            )}
          </div>
          {user && (
            <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
              <ProfileCard
                userId={user.id}
                profile={profile}
                email={user.email ?? ""}
                onEdit={() => setEditing(true)}
              />
              <MyCourses userId={user.id} />
            </aside>
          )}
        </div>

        <div className="mt-14 space-y-14">
          {/* Members */}
          {state && user && primary && (
            <section>
              <div className="mb-6 flex items-center gap-3">
                <Users className="h-6 w-6 text-primary" aria-hidden />
                <h2 className="font-display text-3xl font-bold">{t("Wanachama")}</h2>
              </div>
              <MemberDirectory
                members={state.members}
                interests={interests}
                currentUserId={user.id}
                myInterestSlugs={mySlugs}
              />
            </section>
          )}

          {/* Support */}
          <section>
            <h2 className="font-display text-2xl font-bold">
              {t("Msaada kwa hatua yako inayofuata")}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Hammer,
                  title: "Mwongozo wa miradi",
                  to: "/services" as const,
                  action: "Angalia huduma za uhandisi",
                },
                {
                  icon: CircuitBoard,
                  title: "Vipengele na kits za vitendo",
                  to: "/components" as const,
                  action: "Angalia vipengele",
                },
                {
                  icon: GraduationCap,
                  title: "Kujifunza kwa vitendo",
                  to: "/academy" as const,
                  action: "Tembelea Academy",
                },
                {
                  icon: Users,
                  title: "Mawazo na maonyesho ya miradi",
                  to: "/projects" as const,
                  action: "Angalia miradi",
                },
              ].map(({ icon: Icon, title, to, action }) => (
                <Link
                  key={title}
                  to={to}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary"
                >
                  <Icon className="h-6 w-6 text-primary" aria-hidden />
                  <h3 className="mt-3 font-display font-semibold">{t(title)}</h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    {t(action)}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
      {user && (
        <EditProfileDialog
          open={editing}
          onOpenChange={setEditing}
          userId={user.id}
          profile={profile}
          onSaved={() => {
            void reloadProfile();
            void reload();
          }}
        />
      )}
    </>
  );
}
