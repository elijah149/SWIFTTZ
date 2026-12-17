import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, FolderKanban, MessageSquare, Radio } from "lucide-react";
import { db, type HubCommunityStatRow, type HubPostFeedRow, type TeamUpdateRow } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { TEAM_UPDATE_KINDS, readLastSeen, teamUpdateText } from "@/lib/teams";
import { cn } from "@/lib/utils";

type Item = {
  id: string;
  at: string;
  title: string;
  label: string;
  icon: typeof Radio;
  fresh: boolean;
};

/** The three latest things that happened in a team, shown on the Student Hub. */
export function TeamPulse({ team }: { team: HubCommunityStatRow }) {
  const { t, language } = useI18n();
  const [items, setItems] = useState<Item[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const seen = readLastSeen(team.interest_slug);
      const [updates, posts] = await Promise.all([
        db
          .from("team_updates")
          .select("*")
          .eq("interest_id", team.interest_id)
          .order("created_at", { ascending: false })
          .limit(3),
        db
          .from("hub_post_feed")
          .select("*")
          .eq("community_id", team.community_id)
          .order("created_at", { ascending: false })
          .limit(3),
      ]);
      if (cancelled) return;
      const fresh = (at: string) => seen > 0 && new Date(at).getTime() > seen;
      const list: Item[] = [
        ...((updates.data ?? []) as TeamUpdateRow[]).map((u) => ({
          id: u.id,
          at: u.created_at,
          title: teamUpdateText(u, language).title,
          label: TEAM_UPDATE_KINDS[u.kind].label,
          icon: TEAM_UPDATE_KINDS[u.kind].icon,
          fresh: fresh(u.created_at),
        })),
        ...((posts.data ?? []) as HubPostFeedRow[]).map((p) => ({
          id: p.id,
          at: p.created_at,
          title: p.title,
          label: p.is_team_project ? "Mradi" : "Majadiliano",
          icon: p.is_team_project ? FolderKanban : MessageSquare,
          fresh: fresh(p.created_at),
        })),
      ]
        .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
        .slice(0, 3);
      setItems(list);
    })();
    return () => {
      cancelled = true;
    };
  }, [team.interest_id, team.community_id, team.interest_slug, language]);

  return (
    <div className="border-b border-border bg-secondary/40 p-6 sm:px-8">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          {t("Kinachoendelea kwenye timu yako")}
        </p>
        <Link
          to="/team/$slug"
          params={{ slug: team.interest_slug }}
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          {t("Ona zote")} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      {items === null ? (
        <div className="mt-4 space-y-2">
          {[0, 1].map((i) => (
            <div key={i} className="h-12 animate-pulse rounded-xl bg-secondary" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">{t("Bado kimya hapa")}</p>
      ) : (
        <ul className="mt-4 grid gap-2 md:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.id} className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <Link
                to="/team/$slug"
                params={{ slug: team.interest_slug }}
                className={cn(
                  "flex h-full items-start gap-3 rounded-xl border bg-card p-3 transition-colors hover:border-primary",
                  item.fresh ? "border-primary/50" : "border-border",
                )}
              >
                <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{item.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {t(item.label)} · {formatDateTime(item.at, language)}
                    {item.fresh && (
                      <span className="ml-1 font-semibold text-primary">· {t("Mpya")}</span>
                    )}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
