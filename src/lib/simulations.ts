import { useCallback, useEffect, useState } from "react";
import { withBuiltins } from "@/lib/sim-builtins";
import { Bot, Cable, Cpu, Network, Plug, Sparkles, Zap, type LucideIcon } from "lucide-react";
import { db, type SimulationCategory, type SimulationFeedRow, type SimulationKind } from "@/lib/db";
import type { Language } from "@/lib/i18n";

export const SIM_CATEGORIES: { id: SimulationCategory; label: string; icon: LucideIcon }[] = [
  { id: "electronics", label: "Elektroniki", icon: Zap },
  { id: "arduino-iot", label: "Arduino na IoT", icon: Cpu },
  { id: "robotics", label: "Roboti", icon: Bot },
  { id: "networking", label: "Mitandao", icon: Network },
  { id: "power-energy", label: "Umeme na nishati", icon: Plug },
  { id: "programming", label: "Programu", icon: Cable },
  { id: "other", label: "Nyingine", icon: Sparkles },
];

export const SIM_CATEGORY = Object.fromEntries(SIM_CATEGORIES.map((c) => [c.id, c])) as Record<
  SimulationCategory,
  (typeof SIM_CATEGORIES)[number]
>;

/**
 * Sites known to allow being shown inside another page. Anything else opens
 * in a new tab, because most sites refuse to be framed.
 */
export const EMBED_HOSTS = [
  "falstad.com",
  "phet.colorado.edu",
  "circuitverse.org",
  "geogebra.org",
  "desmos.com",
] as const;

export type ParsedSimUrl =
  | { ok: true; url: string; host: string; kind: Exclude<SimulationKind, "builtin"> }
  | { ok: false; error: string };

/** Validate a submitted link and decide whether it can be embedded. */
export function parseSimUrl(raw: string): ParsedSimUrl {
  const text = raw.trim();
  if (!text) return { ok: false, error: "Weka kiungo cha simulation." };
  let u: URL;
  try {
    u = new URL(/^[a-z]+:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    return { ok: false, error: "Kiungo si sahihi." };
  }
  if (u.protocol !== "https:") return { ok: false, error: "Tumia kiungo kinachoanza na https://" };
  if (!u.hostname.includes(".") || u.username || u.password)
    return { ok: false, error: "Kiungo si sahihi." };
  const url = u.toString();
  if (url.length > 600) return { ok: false, error: "Kiungo ni kirefu mno." };
  const host = u.hostname.replace(/^www\./, "").toLowerCase();
  const embeddable = EMBED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  return { ok: true, url, host, kind: embeddable ? "embed" : "link" };
}

export function hostOf(url: string | null) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function slugify(title: string) {
  const base = title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "simulation"}-${Math.random().toString(36).slice(2, 7)}`;
}

export function simText(s: SimulationFeedRow, lang: Language) {
  const en = lang === "en";
  const steps = ((en && s.instructions_en?.trim()) || s.instructions || "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  return {
    title: (en && s.title_en?.trim()) || s.title,
    description: (en && s.description_en?.trim()) || s.description,
    steps,
  };
}

/** Path segment used for the viewer: the slug when there is one, else the id. */
export const simKey = (s: Pick<SimulationFeedRow, "slug" | "id">) => s.slug ?? s.id;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (v: string) => UUID.test(v);

export function useSimulations() {
  const [data, setData] = useState<SimulationFeedRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(async () => {
    setLoading(true);
    const res = await db
      .from("simulation_feed")
      .select("*")
      .order("is_featured", { ascending: false })
      .order("sort_order")
      .order("created_at", { ascending: false })
      .limit(500);
    setError(res.error ? res.error.message : null);
    // Built-in simulators show even if their database rows are missing.
    setData(withBuiltins(res.error ? [] : ((res.data ?? []) as SimulationFeedRow[])));
    setLoading(false);
  }, []);
  useEffect(() => {
    void reload();
  }, [reload]);
  return { data, loading, error, reload };
}
