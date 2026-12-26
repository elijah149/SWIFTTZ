import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  FolderKanban,
  GraduationCap,
  MessagesSquare,
  Trophy,
  Users,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { db, isTeamActive, type HubInterestRow } from "@/lib/db";
import { interestIcon } from "@/lib/hub";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const BENEFITS = [
  {
    icon: FolderKanban,
    title: "Miradi ya timu",
    text: "Anzisha mradi au jiunge na wa mwenzako na mfuatilie maendeleo pamoja.",
  },
  {
    icon: CalendarDays,
    title: "Matukio na warsha",
    text: "Vikao, warsha za vitendo na ziara, vyenye tarehe na mahali.",
  },
  {
    icon: Trophy,
    title: "Fursa na mashindano",
    text: "Mashindano, nafasi za mafunzo kazini na fursa nyingine za timu yako.",
  },
  {
    icon: GraduationCap,
    title: "Kozi zinazokufaa",
    text: "Kozi za Academy zinazoendana na kazi ya timu yako.",
  },
];

/** Home-page section: the student teams, scrolling in two rows, and what a member gets. */
export function TeamsShowcase() {
  const { t } = useI18n();
  const { user } = useAuth();
  const [teams, setTeams] = useState<HubInterestRow[]>([]);

  useEffect(() => {
    let cancelled = false;
    void db
      .from("hub_interests")
      .select("*")
      .order("sort_order")
      .then(({ data }) => {
        if (!cancelled) setTeams((data ?? []) as HubInterestRow[]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const openCount = teams.filter(isTeamActive).length;
  const half = Math.ceil(teams.length / 2);
  const rows = [teams.slice(0, half), teams.slice(half)].filter((r) => r.length > 0);

  return (
    <section className="relative overflow-hidden py-16">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              {t("Timu za wanafunzi")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              {t("Jiunge na timu. Jenga pamoja.")}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {t(
                "Chagua timu unapojisajili. Utaona miradi, majadiliano, matukio na fursa za timu yako sehemu moja, na utakutana na wanafunzi wenye malengo kama yako.",
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {teams.length > 0 && (
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold">
                <span className="relative flex h-2.5 w-2.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                {openCount}/{teams.length} {t("timu zinapokea wanachama")}
              </span>
            )}
            <Link
              to={user ? "/student-hub" : "/signup"}
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              {user ? t("Fungua timu yako") : t("Jisajili uchague timu")}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </div>
        </Reveal>
      </div>

      {rows.length > 0 && (
        <div className="space-y-3" aria-label={t("Timu za wanafunzi")}>
          {rows.map((row, r) => {
            const loop = [...row, ...row];
            return (
              <div key={r} className="marquee group relative overflow-hidden py-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-background to-transparent sm:w-32" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-background to-transparent sm:w-32" />
                <ul
                  className={`${r % 2 ? "animate-marquee-reverse" : "animate-marquee"} flex w-max gap-3 group-hover:[animation-play-state:paused]`}
                  style={{ animationDuration: `${row.length * 4.5}s` }}
                >
                  {loop.map((team, i) => {
                    const Icon = interestIcon(team.slug);
                    const open = isTeamActive(team);
                    return (
                      <li
                        key={`${team.id}-${i}`}
                        aria-hidden={i >= row.length}
                        className={cn(
                          "flex shrink-0 items-center gap-3 rounded-2xl border bg-card py-2.5 pl-2.5 pr-4 shadow-sm",
                          open
                            ? "glow-frame border-border"
                            : "border-dashed border-border opacity-75",
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-xl text-primary-foreground",
                            open
                              ? "bg-linear-to-br from-primary to-[#0f5b4a]"
                              : "bg-muted-foreground/40 grayscale",
                          )}
                        >
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="flex flex-col">
                          <span className="whitespace-nowrap font-semibold leading-tight">
                            {t(team.name)}
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide",
                              open
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-muted-foreground",
                            )}
                          >
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                open ? "bg-emerald-500" : "bg-muted-foreground",
                              )}
                            />
                            {open ? t("Active") : t("Inactive")}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      <div className="mx-auto mt-10 max-w-7xl px-4">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <Reveal as="li" key={b.title} delay={i * 90}>
              <div className="card-lift group relative h-full rounded-2xl border border-border bg-card p-5 shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <b.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display font-semibold">{t(b.title)}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t(b.text)}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <MessagesSquare className="h-4 w-4 text-primary" aria-hidden />
          {t("Pia unaweza kujiunga na timu zaidi ya moja kutoka Kituo cha Mwanafunzi.")}
        </p>
      </div>
    </section>
  );
}
