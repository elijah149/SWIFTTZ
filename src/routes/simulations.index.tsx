import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  Clock3,
  ExternalLink,
  FlaskConical,
  History,
  Gamepad2,
  Link2,
  MonitorPlay,
  Plus,
  Search,
  Star,
  Trash2,
  Wrench,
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
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { courseText, usePublishedCourses } from "@/lib/academy";
import { useAuth } from "@/lib/auth";
import { db, dbErrorMessage, type SimulationCategory, type SimulationFeedRow } from "@/lib/db";
import { tStatic, useI18n } from "@/lib/i18n";
import { BUILTINS } from "@/components/simulations/registry";
import { photos } from "@/lib/photography";
import { readProgress, useFavourites, useRecent } from "@/lib/sim-progress";
import {
  EMBED_HOSTS,
  SIM_CATEGORIES,
  SIM_CATEGORY,
  hostOf,
  parseSimUrl,
  simKey,
  simText,
  slugify,
  useSimulations,
} from "@/lib/simulations";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

type SimSearch = { category?: SimulationCategory | undefined };

export const Route = createFileRoute("/simulations/")({
  validateSearch: (search: Record<string, unknown>): SimSearch => {
    const c = search["category"];
    return typeof c === "string" && c in SIM_CATEGORY ? { category: c as SimulationCategory } : {};
  },
  head: () => ({
    meta: [
      { title: tStatic("Maabara ya Simulation — SwiftTech Tz") },
      {
        name: "description",
        content: tStatic(
          "Jaribu saketi, Arduino na roboti mtandaoni kabla ya kununua kifaa. Endesha gari la roboti, fungua simulators maarufu na ongeza zako.",
        ),
      },
    ],
  }),
  component: SimulationsPage,
});

const KIND_META = {
  builtin: { label: "Ndani ya SwiftTech", icon: Gamepad2 },
  embed: { label: "Inafunguka hapa", icon: MonitorPlay },
  link: { label: "Kiungo cha nje", icon: ExternalLink },
} as const;

function SimulationsPage() {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data, loading, reload } = useSimulations();
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<"all" | "here" | "link">("all");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const { favs } = useFavourites();
  const recentIds = useRecent();
  const [open, setOpen] = useState(false);
  const category = search.category ?? null;

  const approved = useMemo(() => data.filter((s) => s.status === "approved"), [data]);
  const mine = useMemo(
    () => (user ? data.filter((s) => s.submitted_by === user.id && s.status !== "approved") : []),
    [data, user],
  );
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const s of approved) m.set(s.category, (m.get(s.category) ?? 0) + 1);
    return m;
  }, [approved]);

  const visible = approved.filter((s) => {
    if (category && s.category !== category) return false;
    if (onlyFavs && !favs.includes(s.id)) return false;
    if (kindFilter === "here" && s.kind === "link") return false;
    if (kindFilter === "link" && s.kind !== "link") return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const txt = simText(s, language);
    return [txt.title, txt.description, s.credit ?? "", hostOf(s.url) ?? ""]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
  const featured =
    !category && !query && kindFilter === "all" && !onlyFavs
      ? visible.find((s) => s.kind === "builtin")
      : undefined;
  const rest = visible.filter((s) => s !== featured);

  const setCategory = (c: SimulationCategory | null) =>
    void navigate({ search: c ? { category: c } : {}, replace: true, resetScroll: false });

  async function remove(s: SimulationFeedRow) {
    const res = await db.from("simulations").delete().eq("id", s.id);
    if (res.error) return void toast.error(dbErrorMessage(res.error, "Haikufutwa."));
    toast.success(t("Imefutwa."));
    await reload();
  }

  return (
    <>
      <section className="bg-hero relative isolate overflow-hidden text-ink-foreground">
        <img
          src={photos.ultrasonic.src}
          alt=""
          aria-hidden
          className="animate-kenburns absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/90 to-ink/60"
          aria-hidden
        />
        <div className="circuit-grid absolute inset-0 opacity-25" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-14 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="animate-fade-up flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
              <FlaskConical className="h-4 w-4" aria-hidden /> {t("Maabara ya Simulation")}
            </p>
            <h1
              className="animate-fade-up mt-3 max-w-3xl font-display text-4xl font-bold md:text-5xl"
              style={{ animationDelay: "80ms" }}
            >
              {t("Jaribu kwanza, jenga baadaye.")}
            </h1>
            <p
              className="animate-fade-up mt-4 max-w-2xl text-lg opacity-85"
              style={{ animationDelay: "160ms" }}
            >
              {t(
                "Endesha gari la roboti, jenga saketi na andika code ya Arduino mtandaoni — bila kuunguza kifaa chochote. Una simulation nzuri? Iongeze hapa iwasaidie wengine.",
              )}
            </p>
            <div
              className="animate-fade-up mt-7 flex flex-wrap gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <Button asChild size="lg">
                <Link to="/simulations/$simId" params={{ simId: "rover-obstacle-avoider" }}>
                  <Gamepad2 /> {t("Endesha gari la roboti")}
                </Link>
              </Button>
              {user ? (
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-white/5 text-ink-foreground hover:bg-white/10"
                  onClick={() => setOpen(true)}
                >
                  <Plus /> {t("Ongeza simulation")}
                </Button>
              ) : (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-white/5 text-ink-foreground hover:bg-white/10"
                >
                  <Link to="/login">
                    <Plus /> {t("Ingia kuongeza simulation")}
                  </Link>
                </Button>
              )}
            </div>
          </div>
          <div
            className="animate-fade-up rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur md:p-6"
            style={{ animationDelay: "320ms" }}
          >
            <dl className="grid grid-cols-3 gap-3">
              {[
                { k: t("Simulations"), v: approved.length },
                { k: t("Makundi"), v: counts.size },
                { k: t("Zinafunguka hapa"), v: approved.filter((s) => s.kind !== "link").length },
              ].map((x) => (
                <div key={x.k}>
                  <dd className="font-display text-3xl font-bold tabular-nums md:text-4xl">
                    {loading ? "–" : x.v}
                  </dd>
                  <dt className="mt-1 text-xs opacity-75 md:text-sm">{x.k}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-xs font-semibold uppercase tracking-widest opacity-60">
                {t("Inafanya kazi na")}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {["SwiftTech Rover", "Falstad", "PhET", "Wokwi", "Tinkercad", "CircuitVerse"].map(
                  (n) => (
                    <li
                      key={n}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/10"
                    >
                      {n}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur lg:top-[106px]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center">
          <label className="relative block md:w-72">
            <span className="sr-only">{t("Tafuta simulation")}</span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("Tafuta simulation")}
              className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm"
            />
          </label>
          <nav
            aria-label={t("Makundi")}
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0"
          >
            {favs.length > 0 && (
              <Chip active={onlyFavs} onClick={() => setOnlyFavs((v) => !v)}>
                <Star
                  className={cn(
                    "h-3.5 w-3.5",
                    onlyFavs ? "fill-amber-300 text-amber-300" : "text-amber-500",
                  )}
                  aria-hidden
                />
                {t("Nilizohifadhi")} <span className="opacity-60">{favs.length}</span>
              </Chip>
            )}
            <Chip active={!category} onClick={() => setCategory(null)}>
              {t("Zote")} <span className="opacity-60">{approved.length}</span>
            </Chip>
            {SIM_CATEGORIES.filter((c) => counts.get(c.id)).map((c) => (
              <Chip key={c.id} active={category === c.id} onClick={() => setCategory(c.id)}>
                <c.icon className="h-3.5 w-3.5" aria-hidden /> {t(c.label)}{" "}
                <span className="opacity-60">{counts.get(c.id)}</span>
              </Chip>
            ))}
          </nav>
          <div
            role="group"
            aria-label={t("Aina")}
            className="flex shrink-0 rounded-xl bg-secondary p-1 text-xs font-semibold md:ml-auto"
          >
            {(
              [
                ["all", "Zote"],
                ["here", "Zinafunguka hapa"],
                ["link", "Kiungo cha nje"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={kindFilter === id}
                onClick={() => setKindFilter(id)}
                className={cn(
                  "flex-1 whitespace-nowrap rounded-lg px-3 py-1.5 transition-colors",
                  kindFilter === id
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t(label)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10">
        {mine.length > 0 && (
          <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
            <h2 className="font-display text-lg font-semibold">{t("Simulations zangu")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("Zinaonekana kwako tu hadi timu ya SwiftTech izikague.")}
            </p>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {mine.map((s) => (
                <li
                  key={s.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{simText(s, language).title}</p>
                    <p className="truncate text-xs text-muted-foreground">{hostOf(s.url)}</p>
                    {s.status === "pending" ? (
                      <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                        <Clock3 className="h-3 w-3" aria-hidden /> {t("Inasubiri ukaguzi")}
                      </p>
                    ) : (
                      <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-red-500/10 px-2 py-0.5 text-xs font-semibold text-red-600 dark:text-red-300">
                        <XCircle className="h-3 w-3" aria-hidden /> {t("Haikukubaliwa")}
                      </p>
                    )}
                    {s.review_note && (
                      <p className="mt-2 text-sm text-muted-foreground">“{s.review_note}”</p>
                    )}
                  </div>
                  {s.status === "pending" && (
                    <ConfirmDialog
                      title={t("Futa simulation hii?")}
                      description={t("Itaondolewa kwenye orodha ya ukaguzi.")}
                      confirmLabel={t("Futa")}
                      onConfirm={() => remove(s)}
                      trigger={
                        <Button variant="ghost" size="icon" aria-label={t("Futa")}>
                          <Trash2 />
                        </Button>
                      }
                    />
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {(() => {
          const recent = recentIds
            .map((id) => data.find((s) => s.id === id))
            .filter((s): s is SimulationFeedRow => Boolean(s))
            .slice(0, 4);
          if (!recent.length || query || category || onlyFavs) return null;
          return (
            <section>
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                <History className="h-4 w-4" aria-hidden /> {t("Endelea ulipoishia")}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {recent.map((s) => {
                  const st = simProgressSummary(s);
                  const Icon = SIM_CATEGORY[s.category].icon;
                  return (
                    <li key={s.id}>
                      <Link
                        to="/simulations/$simId"
                        params={{ simId: simKey(s) }}
                        className="card-lift flex items-center gap-3 rounded-2xl border border-border bg-card p-3"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">
                            {simText(s, language).title}
                          </span>
                          {st.total > 0 ? (
                            <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-secondary">
                              <span
                                className="block h-full rounded-full bg-primary"
                                style={{ width: `${(st.done / st.total) * 100}%` }}
                              />
                            </span>
                          ) : (
                            <span className="block truncate text-xs text-muted-foreground">
                              {t(SIM_CATEGORY[s.category].label)}
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })()}

        {featured && <FeaturedCard sim={featured} />}

        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold">
              {category ? t(SIM_CATEGORY[category].label) : t("Simulations zote")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("Zimekaguliwa na timu ya SwiftTech kabla ya kuonekana hapa.")}
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            {loading ? "" : `${visible.length} ${t("simulations")}`}
          </p>
        </div>

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="h-56 animate-pulse rounded-2xl bg-muted" />
            ))}
          </div>
        ) : rest.length === 0 && !featured ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="font-semibold">{t("Hakuna simulation iliyopatikana.")}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("Badilisha utafutaji au chagua kundi lingine.")}
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((s) => (
              <li key={s.id}>
                <SimCard sim={s} />
              </li>
            ))}
          </ul>
        )}

        <section className="pt-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            {t("Jinsi inavyofanya kazi")}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            {t("Kutoka wazo hadi kifaa kinachofanya kazi")}
          </h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Search,
                title: "Chagua simulation",
                text: "Tafuta kwa kundi au kozi: saketi, Arduino, roboti au mitandao.",
              },
              {
                icon: Gamepad2,
                title: "Jaribu bila hatari",
                text: "Badilisha thamani, endesha code na uone matokeo papo hapo bila kuunguza kifaa.",
              },
              {
                icon: Wrench,
                title: "Jenga cha kweli",
                text: "Nakili code, agiza vipengele kutoka SwiftTech na ujenge mradi wako halisi.",
              },
            ].map((st, i) => (
              <li
                key={st.title}
                className="relative rounded-3xl border border-border bg-card p-6 shadow-card"
              >
                <span className="absolute right-5 top-5 font-display text-5xl font-bold text-primary/10">
                  0{i + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <st.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{t(st.title)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(st.text)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-6 rounded-3xl bg-ink p-6 text-ink-foreground md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <h2 className="font-display text-2xl font-bold">
              {t("Una simulation inayowasaidia wanafunzi?")}
            </h2>
            <p className="mt-2 max-w-2xl opacity-80">
              {t(
                "Weka kiungo cha simulation yoyote — Wokwi, Tinkercad, Falstad, PhET au tovuti yako. Tutaikagua kisha itaonekana kwa wote, ikiwa na jina lako.",
              )}
            </p>
          </div>
          {user ? (
            <Button size="lg" onClick={() => setOpen(true)}>
              <Plus /> {t("Ongeza simulation")}
            </Button>
          ) : (
            <Button asChild size="lg">
              <Link to="/login">{t("Ingia kuongeza simulation")}</Link>
            </Button>
          )}
        </section>
      </div>

      {user && (
        <SubmitDialog
          open={open}
          onOpenChange={setOpen}
          onSaved={async () => {
            setOpen(false);
            await reload();
          }}
        />
      )}
    </>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-ink bg-ink text-ink-foreground"
          : "border-border bg-card hover:border-primary/60",
      )}
    >
      {children}
    </button>
  );
}

function KindBadge({ sim }: { sim: SimulationFeedRow }) {
  const { t } = useI18n();
  const meta = KIND_META[sim.kind];
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-card/90 px-2 py-0.5 text-[11px] font-semibold text-foreground ring-1 ring-border backdrop-blur">
      <meta.icon className="h-3 w-3" aria-hidden /> {t(meta.label)}
    </span>
  );
}

const CATEGORY_TINT: Record<SimulationCategory, string> = {
  electronics: "from-amber-500/25 via-amber-500/5",
  "arduino-iot": "from-sky-500/25 via-sky-500/5",
  robotics: "from-emerald-500/25 via-emerald-500/5",
  networking: "from-violet-500/25 via-violet-500/5",
  "power-energy": "from-orange-500/25 via-orange-500/5",
  programming: "from-cyan-500/25 via-cyan-500/5",
  other: "from-slate-500/25 via-slate-500/5",
};

/** Goals + steps the learner has ticked for a simulation, read from this browser. */
function simProgressSummary(sim: SimulationFeedRow) {
  if (typeof window === "undefined") return { done: 0, total: 0 };
  const p = readProgress(sim.id);
  const goals =
    sim.kind === "builtin" && sim.builtin_key ? (BUILTINS[sim.builtin_key]?.goals ?? []) : [];
  const steps = (sim.instructions ?? "").split("\n").filter((l) => l.trim()).length;
  const done =
    goals.filter((g) => p.goals.includes(g.id)).length + p.steps.filter((i) => i < steps).length;
  return { done, total: goals.length + steps };
}

function SimCard({ sim }: { sim: SimulationFeedRow }) {
  const { t, language } = useI18n();
  const txt = simText(sim, language);
  const cat = SIM_CATEGORY[sim.category];
  const host = hostOf(sim.url);
  return (
    <Link
      to="/simulations/$simId"
      params={{ simId: simKey(sim) }}
      className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card"
    >
      <div
        className={cn(
          "relative flex h-36 items-center justify-center overflow-hidden bg-linear-to-br to-transparent",
          CATEGORY_TINT[sim.category],
        )}
      >
        <div className="circuit-grid absolute inset-0 opacity-40" aria-hidden />
        <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-card text-primary shadow-lg ring-1 ring-border transition-transform duration-300 group-hover:scale-110">
          <cat.icon className="h-8 w-8" aria-hidden />
        </span>
        <div className="absolute left-3 top-3 flex flex-wrap gap-1">
          <KindBadge sim={sim} />
        </div>
        {sim.is_featured && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-semibold text-amber-950">
            <Star className="h-3 w-3 fill-current" aria-hidden /> {t("Bora")}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {t(cat.label)}
        </p>
        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug">{txt.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">{txt.description}</p>
        {(() => {
          const st = simProgressSummary(sim);
          if (!st.total || !st.done) return null;
          return (
            <div className="mt-4">
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>{t("Maendeleo yako")}</span>
                <span className="tabular-nums">
                  {st.done}/{st.total}
                </span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${(st.done / st.total) * 100}%` }}
                />
              </div>
            </div>
          );
        })()}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="min-w-0 truncate text-xs text-muted-foreground">
            {sim.credit ?? host ?? "SwiftTech Tz"}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
            {t("Fungua sasa")}
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

function featureOf(key: string | null | undefined, t: (s: string) => string) {
  switch (key) {
    case "multimeter":
      return {
        photo: photos.multimeter,
        points: [
          t("Dial na jacks halisi"),
          t("Volt, ohm, current, diode na capacitor"),
          t("Fuse inaungua ukikosea"),
          t("Sensa: LDR, thermistor na sola"),
        ],
      };
    case "network":
      return {
        photo: photos.rack,
        points: [
          t("PC, simu, printer, switch na router"),
          t("Wi-Fi na Internet (ISP)"),
          t("Cisco IOS CLI"),
          t("Mazoezi 7 na changamoto"),
        ],
      };
    case "circuit":
      return {
        photo: photos.breadboardCircuit,
        points: [
          t("LED, resistors na swichi"),
          t("Multimeter ya kidijitali"),
          t("Sheria ya Ohm moja kwa moja"),
          t("Onyo la LED kuungua"),
        ],
      };
    case "rc":
      return {
        photo: photos.oscilloscope,
        points: [
          t("Oscilloscope ya RC"),
          t("Badilisha R na C"),
          t("Time constant τ"),
          t("Grafu ya kuchaji"),
        ],
      };
    case "logic":
      return {
        photo: photos.componentsKit,
        points: [
          "AND, OR, NOT, XOR",
          t("Jedwali la ukweli"),
          t("Changamoto za logic"),
          t("Kwa wanaoanza"),
        ],
      };
    case "solar":
      return {
        photo: photos.iotPrototype,
        points: [
          t("Paneli, betri na mizigo"),
          t("Saa 24 kwa dakika moja"),
          t("Ukubwa wa betri"),
          t("Hali ya mawingu"),
        ],
      };
    default:
      return {
        photo: photos.workbench,
        points: [
          t("Mkono, Auto na Stop"),
          t("Sensa ya HC-SR04 kwenye servo"),
          "Serial Monitor",
          t("Code ya Arduino tayari"),
        ],
      };
  }
}

function FeaturedCard({ sim }: { sim: SimulationFeedRow }) {
  const { t, language } = useI18n();
  const txt = simText(sim, language);
  const feat = featureOf(sim.builtin_key, t);
  return (
    <section className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-card md:grid-cols-[1.1fr_1fr]">
      <div className="relative min-h-56 overflow-hidden bg-ink">
        <img
          src={feat.photo.src}
          alt={t(feat.photo.alt)}
          className="absolute inset-0 h-full w-full object-cover opacity-80"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent" aria-hidden />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
          <Gamepad2 className="h-3.5 w-3.5" aria-hidden /> {t("Simulator yetu")}
        </span>
      </div>
      <div className="flex flex-col justify-center p-6 md:p-8">
        <h2 className="font-display text-2xl font-bold">{txt.title}</h2>
        <p className="mt-3 text-muted-foreground">{txt.description}</p>
        <ul className="mt-5 grid grid-cols-2 gap-2 text-sm">
          {feat.points.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden /> {f}
            </li>
          ))}
        </ul>
        <Button asChild className="mt-6 self-start">
          <Link to="/simulations/$simId" params={{ simId: simKey(sim) }}>
            {t("Anza simulation")} <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function SubmitDialog({
  open,
  onOpenChange,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSaved: () => Promise<void>;
}) {
  const { t, language } = useI18n();
  const { data: courses } = usePublishedCourses();
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<SimulationCategory>("electronics");
  const [courseId, setCourseId] = useState("");
  const [credit, setCredit] = useState("");
  const [steps, setSteps] = useState("");
  const [saving, setSaving] = useState(false);
  const parsed = url.trim() ? parseSimUrl(url) : null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (title.trim().length < 3) return void toast.error(t("Andika jina (herufi 3+)."));
    const p = parseSimUrl(url);
    if (!p.ok) return void toast.error(t(p.error));
    setSaving(true);
    const res = await db.from("simulations").insert({
      slug: slugify(title),
      title: title.trim().slice(0, 120),
      description: description.trim().slice(0, 1500),
      kind: p.kind,
      url: p.url,
      category,
      course_id: courseId || null,
      credit: credit.trim().slice(0, 160) || null,
      instructions: steps.trim().slice(0, 3000) || null,
      status: "pending",
    });
    setSaving(false);
    if (res.error) return void toast.error(dbErrorMessage(res.error, "Haikutumwa."));
    toast.success(t("Asante! Simulation yako itaonekana baada ya kukaguliwa."));
    setTitle("");
    setUrl("");
    setDescription("");
    setCredit("");
    setSteps("");
    setCourseId("");
    await onSaved();
  }

  const input = "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm";
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("Ongeza simulation")}</DialogTitle>
          <DialogDescription>
            {t("Itaonekana kwa wote baada ya timu ya SwiftTech kuikagua.")}
          </DialogDescription>
        </DialogHeader>
        <form id="sim-submit" onSubmit={submit} className="space-y-4">
          <label className="block space-y-1.5 text-sm font-medium">
            <span>{t("Jina la simulation")}</span>
            <input
              className={input}
              value={title}
              maxLength={120}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t("mf. Taa ya trafiki kwa Arduino")}
              required
            />
          </label>
          <label className="block space-y-1.5 text-sm font-medium">
            <span>{t("Kiungo (https://)")}</span>
            <input
              className={input}
              value={url}
              inputMode="url"
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://wokwi.com/projects/..."
              required
            />
            {parsed && (
              <span
                className={cn(
                  "flex items-center gap-1.5 text-xs font-normal",
                  parsed.ok ? "text-muted-foreground" : "text-destructive",
                )}
              >
                {parsed.ok ? (
                  parsed.kind === "embed" ? (
                    <>
                      <MonitorPlay className="h-3.5 w-3.5 text-primary" aria-hidden />
                      {t("Itafunguka ndani ya SwiftTech")} · {parsed.host}
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5" aria-hidden />
                      {t("Itafunguka kwenye tab mpya")} · {parsed.host}
                    </>
                  )
                ) : (
                  t(parsed.error)
                )}
              </span>
            )}
          </label>
          <label className="block space-y-1.5 text-sm font-medium">
            <span>{t("Maelezo mafupi")}</span>
            <textarea
              className="min-h-24 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
              value={description}
              maxLength={1500}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t("Inafundisha nini? Mwanafunzi afanye nini?")}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5 text-sm font-medium">
              <span>{t("Kundi")}</span>
              <NiceSelect
                className={input}
                value={category}
                onChange={(e) => setCategory(e.target.value as SimulationCategory)}
              >
                {SIM_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {t(c.label)}
                  </option>
                ))}
              </NiceSelect>
            </label>
            <label className="block space-y-1.5 text-sm font-medium">
              <span>{t("Kozi (si lazima)")}</span>
              <NiceSelect
                className={input}
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
              >
                <option value="">—</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {courseText(c, language).title}
                  </option>
                ))}
              </NiceSelect>
            </label>
          </div>
          <label className="block space-y-1.5 text-sm font-medium">
            <span>{t("Aliyeitengeneza (si lazima)")}</span>
            <input
              className={input}
              value={credit}
              maxLength={160}
              onChange={(e) => setCredit(e.target.value)}
              placeholder={t("Jina la mtengenezaji au tovuti")}
            />
          </label>
          <label className="block space-y-1.5 text-sm font-medium">
            <span>{t("Hatua za kufuata (si lazima)")}</span>
            <textarea
              className="min-h-20 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
              value={steps}
              maxLength={3000}
              onChange={(e) => setSteps(e.target.value)}
              placeholder={t('Hatua moja kwa kila mstari, mf. "Unganisha LED kwenye pin 13"')}
            />
          </label>
          <p className="rounded-xl bg-secondary p-3 text-xs text-muted-foreground">
            {t("Tovuti zinazofunguka ndani ya SwiftTech:")} {EMBED_HOSTS.join(", ")}.{" "}
            {t("Nyingine zote zitafunguka kwenye tab mpya.")}
          </p>
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t("Ghairi")}
          </Button>
          <Button type="submit" form="sim-submit" disabled={saving}>
            {saving ? t("Inatuma...") : t("Tuma kwa ukaguzi")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
