import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, FileText, Gamepad2, Search, Wrench } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { courseText, serviceText } from "@/lib/academy";
import { db, type CourseRow, type ServiceRow } from "@/lib/db";
import { useI18n } from "@/lib/i18n";
import { simKey, simText } from "@/lib/simulations";
import type { SimulationFeedRow } from "@/lib/db";
import { navItems } from "./SiteHeader";

type Kind = "course" | "sim" | "service" | "page";
type Hit = { kind: Kind; title: string; sub: string; to: string; params?: Record<string, string> };

type Source = { courses: CourseRow[]; sims: SimulationFeedRow[]; services: ServiceRow[] };

let cache: Promise<Source> | null = null;
function loadSource(): Promise<Source> {
  cache ??= Promise.all([
    db.from("courses").select("*").eq("status", "published").order("sort_order"),
    db.from("simulation_feed").select("*").order("sort_order").limit(200),
    db.from("services").select("*").eq("status", "published").order("sort_order"),
  ]).then(([c, s, v]) => ({
    courses: (c.data ?? []) as CourseRow[],
    sims: (s.data ?? []) as SimulationFeedRow[],
    services: (v.data ?? []) as ServiceRow[],
  }));
  cache.catch(() => (cache = null));
  return cache;
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Every word of the query must appear somewhere in the text. Title matches rank first. */
function score(q: string[], title: string, rest: string) {
  const ti = norm(title);
  const all = `${ti} ${norm(rest)}`;
  if (!q.every((w) => all.includes(w))) return 0;
  return q.reduce((n, w) => n + (ti.includes(w) ? 3 : 1), 0) + (ti.startsWith(q[0]!) ? 2 : 0);
}

const ICON = { course: BookOpen, sim: Gamepad2, service: Wrench, page: FileText } as const;

export function SiteSearch({ big = false, onDone }: { big?: boolean; onDone?: () => void }) {
  const { t, language } = useI18n();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState<Source | null>(null);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const warm = () => {
    if (!src) void loadSource().then(setSrc);
  };

  const hits = useMemo<Hit[]>(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const out: (Hit & { s: number })[] = [];
    for (const n of navItems) {
      const title = t(n.label);
      const s = score(words, title, n.label);
      if (s) out.push({ kind: "page", title, sub: t("Ukurasa"), to: n.to, s: s + 1 });
    }
    for (const c of src?.courses ?? []) {
      const x = courseText(c, language);
      const s = score(
        words,
        x.title,
        `${c.title} ${c.title_en ?? ""} ${x.summary ?? ""} ${(x.topics ?? []).join(" ")}`,
      );
      if (s)
        out.push({
          kind: "course",
          title: x.title,
          sub: t("Kozi ya Academy"),
          to: "/academy/$slug",
          params: { slug: c.slug },
          s,
        });
    }
    for (const m of src?.sims ?? []) {
      if (!m.slug && !m.id) continue;
      const x = simText(m, language);
      const s = score(words, x.title, `${m.title} ${m.title_en ?? ""} ${x.description ?? ""}`);
      if (s)
        out.push({
          kind: "sim",
          title: x.title,
          sub: t("Simulation"),
          to: "/simulations/$simId",
          params: { simId: simKey(m) },
          s,
        });
    }
    for (const v of src?.services ?? []) {
      const x = serviceText(v, language);
      const s = score(
        words,
        x.title,
        `${v.title} ${v.title_en ?? ""} ${x.summary ?? ""} ${(x.offerings ?? []).join(" ")}`,
      );
      if (s)
        out.push({
          kind: "service",
          title: x.title,
          sub: t("Huduma yetu"),
          to: "/services/$slug",
          params: { slug: v.slug },
          s,
        });
    }
    return out.sort((a, b) => b.s - a.s).slice(0, 8);
  }, [q, src, language, t]);

  useEffect(() => setActive(0), [q]);

  function go(h: Hit | undefined) {
    if (!h) return;
    void navigate({ to: h.to, params: h.params as never });
    setOpen(false);
    setQ("");
    onDone?.();
  }

  const show = open && q.trim().length > 0;

  return (
    <div ref={box} className="relative">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          go(hits[active]);
        }}
      >
        <label className="relative block">
          <span className="sr-only">{t("Tafuta vipengele")}</span>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            name="q"
            type="search"
            autoComplete="off"
            value={q}
            role="combobox"
            aria-expanded={show}
            aria-controls="site-search-results"
            onFocus={() => {
              warm();
              setOpen(true);
            }}
            onChange={(e) => {
              warm();
              setQ(e.target.value);
              setOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, Math.max(hits.length - 1, 0)));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Escape") setOpen(false);
            }}
            placeholder={t("Tafuta vipengele, miradi, mafunzo...")}
            className={
              big
                ? "h-11 w-full rounded-full border border-input bg-secondary pl-9 pr-4 text-base outline-hidden focus:ring-2 focus:ring-ring sm:text-sm"
                : "h-10 w-full rounded-full border border-input bg-secondary pl-9 pr-4 text-sm outline-hidden focus:ring-2 focus:ring-ring"
            }
          />
        </label>
      </form>
      {show && (
        <div
          id="site-search-results"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-card shadow-lg"
        >
          {hits.length === 0 ? (
            <p className="px-4 py-3 text-sm text-muted-foreground">
              {src
                ? t("Hakuna kilicholingana. Jaribu neno jingine, mfano Arduino au multimeter.")
                : t("Inatafuta...")}
            </p>
          ) : (
            <ul className="max-h-96 overflow-y-auto p-1.5">
              {hits.map((h, i) => {
                const Icon = ICON[h.kind];
                return (
                  <li key={`${h.kind}-${h.to}-${h.title}`}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(h)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm ${i === active ? "bg-secondary" : ""}`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{h.title}</span>
                        <span className="block text-xs text-muted-foreground">{h.sub}</span>
                      </span>
                      {i === active && (
                        <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
