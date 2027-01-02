import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, CalendarClock, MessagesSquare, Users } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useTeachingCourses, useTeachingTeams } from "@/lib/classroom";
import { useI18n } from "@/lib/i18n";
import { nextMeetingText, TeachingCourseGrid, TeachingTeamGrid } from "./TeachingCourseGrid";

type View = "all" | "courses" | "teams";

const ROLES = [
  {
    key: "lead",
    label: "Mwalimu mkuu",
    duty: "Unasimamia ratiba, matangazo na maendeleo ya darasa au timu.",
  },
  { key: "instructor", label: "Mwalimu", duty: "Unafundisha, unapanga vipindi na kujibu maswali." },
  {
    key: "assistant",
    label: "Msaidizi",
    duty: "Unamsaidia mwalimu kufuatilia wanafunzi na maswali.",
  },
] as const;

/** One page for everything a staff member is assigned to: courses, teams and role. */
export function StaffWorkspace() {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const { courses } = useTeachingCourses(!!user);
  const { teams, failed: teamsFailed } = useTeachingTeams(!!user);
  const [view, setView] = useState<View>("all");

  const ready = courses !== null && teams !== null;
  const all = [...(courses ?? []), ...(teams ?? [])];
  const unread = all.reduce((sum, x) => sum + x.unread, 0);
  const myRoles = ROLES.filter((r) => all.some((x) => x.role === r.key));

  const upcoming = [
    ...(courses ?? []).map((c) => ({
      id: c.course_id,
      to: "/teach/$slug" as const,
      slug: c.slug,
      name: language === "en" && c.title_en ? c.title_en : c.title,
      kind: "Kozi",
      at: c.next_meeting,
    })),
    ...(teams ?? []).map((x) => ({
      id: x.interest_id,
      to: "/team/$slug" as const,
      slug: x.slug,
      name: t(x.name),
      kind: "Timu",
      at: x.next_meeting,
    })),
  ]
    .flatMap((x) => (x.at ? [{ ...x, at: x.at }] : []))
    .sort((a, b) => new Date(a.at).getTime() - new Date(b.at).getTime())
    .slice(0, 4);

  const stats = [
    { label: "Kozi zangu", value: courses?.length, icon: BookOpen },
    { label: "Timu zangu", value: teams?.length, icon: Users },
    { label: "Ujumbe mpya", value: ready ? unread : undefined, icon: MessagesSquare },
  ];
  const tabs: { key: View; label: string }[] = [
    { key: "all", label: "Zote" },
    { key: "courses", label: "Kozi zangu" },
    { key: "teams", label: "Timu zangu" },
  ];

  return (
    <div className="mt-6">
      {myRoles.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {myRoles.map((r) => (
            <li key={r.key} className="rounded-xl border border-primary/30 bg-primary/5 px-4 py-2">
              <p className="text-sm font-semibold text-primary">{t(r.label)}</p>
              <p className="text-xs text-muted-foreground">{t(r.duty)}</p>
            </li>
          ))}
        </ul>
      )}

      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <dt className="flex items-center gap-2 text-sm text-muted-foreground">
              <s.icon className="h-4 w-4 text-primary" aria-hidden /> {t(s.label)}
            </dt>
            <dd className="mt-1 font-display text-3xl font-bold">{s.value ?? "–"}</dd>
          </div>
        ))}
      </dl>

      {upcoming.length > 0 && (
        <section className="mt-6 rounded-2xl border border-border bg-card p-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <CalendarClock className="h-5 w-5 text-primary" aria-hidden /> {t("Ratiba inayofuata")}
          </h2>
          <ul className="mt-2 divide-y divide-border">
            {upcoming.map((x) => (
              <li key={x.id}>
                <Link
                  to={x.to}
                  params={{ slug: x.slug }}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm hover:text-primary"
                >
                  <span className="font-medium">
                    <span className="mr-2 rounded-full bg-secondary px-2 py-0.5 text-xs">
                      {t(x.kind)}
                    </span>
                    {x.name}
                  </span>
                  <span className="text-muted-foreground">
                    {nextMeetingText(x.at, language, t)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map((x) => (
            <button
              key={x.key}
              type="button"
              aria-pressed={view === x.key}
              onClick={() => setView(x.key)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
                view === x.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-primary"
              }`}
            >
              {t(x.label)}
            </button>
          ))}
        </div>
        <Link to="/messages" className="text-sm font-medium text-primary hover:underline">
          {t("Fungua ujumbe")} →
        </Link>
      </div>

      {view !== "teams" && (
        <section className="mt-8">
          <h2 className="font-display text-xl font-semibold">{t("Kozi zangu")}</h2>
          <TeachingCourseGrid courses={courses} hasTeams={(teams?.length ?? 0) > 0} />
        </section>
      )}

      {view !== "courses" && (
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold">{t("Timu zangu")}</h2>
          {teams === null ? (
            <div className="mt-6 h-44 animate-pulse rounded-2xl bg-secondary/60" />
          ) : teams.length > 0 ? (
            <TeachingTeamGrid teams={teams} />
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              {teamsFailed
                ? t("Imeshindikana kupakia timu. Onyesha ukurasa upya.")
                : t("Bado hujapangiwa timu. Admin anakupanga kwenye Admin → Team Updates.")}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
