import { Link } from "@tanstack/react-router";
import { CalendarClock, GraduationCap, MessagesSquare, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { TeachingCourse, TeachingTeam } from "@/lib/classroom";
import { useI18n, type Language } from "@/lib/i18n";
import { useRoles } from "@/lib/auth-roles";

export function nextMeetingText(iso: string | null, lang: Language, t: (s: string) => string) {
  if (!iso) return t("Hakuna darasa lililopangwa");
  return new Date(iso).toLocaleString(lang === "en" ? "en-GB" : "sw-TZ", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function TeachingCourseGrid({
  courses,
  hasTeams = false,
}: {
  courses: TeachingCourse[] | null;
  /** The person leads a team: keep the empty course notice small. */
  hasTeams?: boolean;
}) {
  const { t, language } = useI18n();
  const { isAdmin } = useRoles();
  if (courses === null) {
    return (
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-44 animate-pulse rounded-2xl bg-secondary/60" />
        ))}
      </div>
    );
  }
  if (courses.length === 0 && hasTeams) {
    return (
      <p className="mt-4 rounded-xl border border-dashed border-border px-4 py-3 text-sm text-muted-foreground">
        {t(
          "Hufundishi kozi ya Academy kwa sasa; unaongoza timu zilizo hapa chini. Kozi hupangwa kwenye Admin → Academy → 'Walimu'.",
        )}
      </p>
    );
  }
  if (courses.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-border p-8 text-center">
        <GraduationCap className="mx-auto h-10 w-10 text-muted-foreground" aria-hidden />
        <p className="mt-3 font-medium">{t("Bado hujapangiwa kozi yoyote.")}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t(
            "Kozi hupangwa kwenye Admin → Academy → kitufe cha 'Walimu' kwenye kozi. Kupangwa kwenye timu (Admin → Team Updates) ni tofauti.",
          )}
        </p>
        {isAdmin && (
          <Button asChild size="sm" className="mt-4">
            <Link to="/admin/courses">{t("Panga walimu wa kozi sasa")}</Link>
          </Button>
        )}
      </div>
    );
  }
  return (
    <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((c) => (
        <li
          key={c.course_id}
          className="card-lift flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card"
        >
          <span className="w-fit rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
            {t(
              c.role === "lead" ? "Mwalimu mkuu" : c.role === "assistant" ? "Msaidizi" : "Mwalimu",
            )}
          </span>
          <h2 className="mt-2 font-display text-lg font-semibold leading-snug">
            {language === "en" && c.title_en ? c.title_en : c.title}
          </h2>
          <dl className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" aria-hidden />
              <dt className="sr-only">{t("Wanafunzi")}</dt>
              <dd>
                {c.students} {t("wanafunzi")}
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4" aria-hidden />
              <dt className="sr-only">{t("Darasa lijalo")}</dt>
              <dd>{nextMeetingText(c.next_meeting, language, t)}</dd>
            </div>
            <div className="flex items-center gap-2">
              <MessagesSquare className="h-4 w-4" aria-hidden />
              <dt className="sr-only">{t("Ujumbe")}</dt>
              <dd className={c.unread > 0 ? "font-semibold text-primary" : undefined}>
                {c.unread > 0 ? `${c.unread} ${t("ujumbe mpya")}` : t("Hakuna ujumbe mpya")}
              </dd>
            </div>
          </dl>
          <Button asChild className="mt-5 w-full">
            <Link to="/teach/$slug" params={{ slug: c.slug }}>
              {t("Fungua darasa")}
            </Link>
          </Button>
        </li>
      ))}
    </ul>
  );
}

export function TeachingTeamGrid({ teams }: { teams: TeachingTeam[] }) {
  const { t, language } = useI18n();
  return (
    <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {teams.map((x) => (
        <li
          key={x.interest_id}
          className="card-lift flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card"
        >
          <span className="w-fit rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
            {t(
              x.role === "lead" ? "Mwalimu mkuu" : x.role === "assistant" ? "Msaidizi" : "Mwalimu",
            )}
          </span>
          <h3 className="mt-2 font-display text-lg font-semibold leading-snug">{t(x.name)}</h3>
          <p className="text-xs text-muted-foreground">{t("Timu ya Kituo cha Mwanafunzi")}</p>
          <dl className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" aria-hidden />
              <dt className="sr-only">{t("Wanachama")}</dt>
              <dd>
                {x.members} {t("wanachama")}
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4" aria-hidden />
              <dt className="sr-only">{t("Mkutano unaofuata")}</dt>
              <dd>
                {x.next_meeting
                  ? nextMeetingText(x.next_meeting, language, t)
                  : t("Hakuna mkutano uliopangwa")}
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <MessagesSquare className="h-4 w-4" aria-hidden />
              <dt className="sr-only">{t("Ujumbe")}</dt>
              <dd className={x.unread > 0 ? "font-semibold text-primary" : undefined}>
                {x.unread > 0 ? `${x.unread} ${t("ujumbe mpya")}` : t("Hakuna ujumbe mpya")}
              </dd>
            </div>
          </dl>
          <Button asChild className="mt-5 w-full">
            <Link to="/team/$slug" params={{ slug: x.slug }}>
              {t("Fungua timu")}
            </Link>
          </Button>
        </li>
      ))}
    </ul>
  );
}
