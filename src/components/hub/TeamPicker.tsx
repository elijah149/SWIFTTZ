import { useMemo, useState } from "react";
import { Check, Search } from "lucide-react";
import { isTeamActive, type HubInterestRow } from "@/lib/db";
import { interestIcon } from "@/lib/hub";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Grid of team cards (Electronics, IoT, Networking, ...).
 * `selected` holds team slugs. In "single" mode exactly one can be chosen.
 */
export function TeamPicker({
  teams,
  selected,
  onToggle,
  memberCounts,
  name,
  searchable = true,
  dense = false,
}: {
  teams: HubInterestRow[];
  selected: string[];
  onToggle: (slug: string) => void;
  memberCounts?: Record<string, number>;
  /** When set, renders a hidden input so the value is part of a <form>. */
  name?: string;
  searchable?: boolean;
  dense?: boolean;
}) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      needle
        ? teams.filter((team) =>
            `${team.name} ${t(team.name)} ${team.description ?? ""} ${t(team.description ?? "")}`
              .toLowerCase()
              .includes(needle),
          )
        : teams,
    [teams, needle, t],
  );

  return (
    <div>
      {name && <input type="hidden" name={name} value={selected[0] ?? ""} />}
      {searchable && teams.length > 8 && (
        <label className="relative mb-3 block">
          <span className="sr-only">{t("Tafuta timu")}</span>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Tafuta timu, mfano Electronics...")}
            className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm outline-hidden focus:ring-2 focus:ring-ring"
          />
        </label>
      )}
      <div
        role="listbox"
        aria-label={t("Timu")}
        className={cn("grid gap-2.5", dense ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3")}
      >
        {visible.map((team) => {
          const Icon = interestIcon(team.slug);
          const active = selected.includes(team.slug);
          const closed = !isTeamActive(team);
          // A closed team can still be left by its members, but not joined.
          const locked = closed && !active;
          const count = memberCounts?.[team.slug];
          return (
            <button
              key={team.id}
              type="button"
              role="option"
              aria-selected={active}
              aria-disabled={locked}
              disabled={locked}
              title={locked ? t("Timu hii haipokei wanachama wapya kwa sasa.") : undefined}
              onClick={() => onToggle(team.slug)}
              className={cn(
                "group relative flex items-start gap-3 rounded-xl border p-3 text-left transition-all",
                locked
                  ? "cursor-not-allowed border-dashed border-border bg-muted/40 opacity-70"
                  : active
                    ? "border-primary bg-primary/8 ring-1 ring-primary"
                    : "border-border bg-card hover:border-primary/50 hover:bg-secondary/60",
              )}
            >
              <span
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-primary group-hover:bg-primary/15",
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-1.5 font-display text-sm font-semibold leading-tight">
                  {t(team.name)}
                  {closed && (
                    <span className="rounded-full bg-muted px-1.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wide text-muted-foreground ring-1 ring-border">
                      {t("Imefungwa")}
                    </span>
                  )}
                </span>
                {!dense && team.description && (
                  <span className="mt-1 line-clamp-2 block text-xs leading-snug text-muted-foreground">
                    {t(team.description)}
                  </span>
                )}
                {count !== undefined && (
                  <span className="mt-1 block text-xs font-medium text-muted-foreground">
                    {count} {t(count === 1 ? "mwanachama" : "wanachama")}
                  </span>
                )}
              </span>
              {active && (
                <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3 w-3" aria-hidden />
                </span>
              )}
            </button>
          );
        })}
        {visible.length === 0 && (
          <p className="col-span-full py-6 text-center text-sm text-muted-foreground">
            {t("Hakuna timu inayolingana na utafutaji wako.")}
          </p>
        )}
      </div>
    </div>
  );
}
