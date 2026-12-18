import { useEffect, useState } from "react";
import { asImages, db, NEWS_BUCKET } from "@/lib/db";
import type { NewsCategory, NewsRow, NewsVideo } from "@/lib/db";
import type { Language } from "@/lib/i18n";

export const NEWS_CATEGORIES: { value: NewsCategory; label: string }[] = [
  { value: "habari", label: "Habari" },
  { value: "matukio", label: "Matukio" },
  { value: "matangazo", label: "Matangazo" },
  { value: "mafanikio", label: "Mafanikio" },
];

export const MAX_NEWS_VIDEOS = 6;
export const MAX_NEWS_IMAGES = 12;
/** Supabase free plan caps a single upload at 50 MB. */
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024;
export const ACCEPTED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"] as const;

export function categoryLabel(value: string) {
  return NEWS_CATEGORIES.find((c) => c.value === value)?.label ?? "Habari";
}

/** Read the videos column safely: drop anything malformed. */
export function asVideos(value: unknown): NewsVideo[] {
  if (!Array.isArray(value)) return [];
  const out: NewsVideo[] = [];
  for (const v of value) {
    if (!v || typeof v !== "object") continue;
    const o = v as Record<string, unknown>;
    const title = typeof o["title"] === "string" ? o["title"] : null;
    if (o["kind"] === "upload" && typeof o["path"] === "string" && o["path"]) {
      out.push({ kind: "upload", path: o["path"], title });
    } else if (o["kind"] === "link" && typeof o["url"] === "string" && o["url"]) {
      out.push({ kind: "link", url: o["url"], title });
    }
  }
  return out.slice(0, MAX_NEWS_VIDEOS);
}

export type VideoEmbed =
  { type: "iframe"; src: string; provider: "youtube" | "vimeo" } | { type: "file"; src: string };

/**
 * Turn a pasted link into something we can play.
 * YouTube (watch, youtu.be, shorts, embed, live) and Vimeo become iframes;
 * direct .mp4/.webm links play in a <video>. Anything else returns null.
 */
export function videoEmbed(url: string): VideoEmbed | null {
  let u: URL;
  try {
    u = new URL(url.trim());
  } catch {
    return null;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  const host = u.hostname.replace(/^www\.|^m\./, "");

  let yt: string | null = null;
  if (host === "youtu.be") yt = u.pathname.slice(1).split("/")[0] ?? null;
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (u.pathname === "/watch") yt = u.searchParams.get("v");
    else {
      const m = u.pathname.match(/^\/(?:shorts|embed|live|v)\/([^/?#]+)/);
      yt = m?.[1] ?? null;
    }
  }
  if (yt && /^[\w-]{6,20}$/.test(yt)) {
    return {
      type: "iframe",
      provider: "youtube",
      src: `https://www.youtube-nocookie.com/embed/${yt}?rel=0`,
    };
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const m = u.pathname.match(/(\d{6,12})/);
    if (m)
      return { type: "iframe", provider: "vimeo", src: `https://player.vimeo.com/video/${m[1]}` };
  }

  if (/\.(mp4|webm|mov)$/i.test(u.pathname)) return { type: "file", src: u.toString() };
  return null;
}

/** Thumbnail for a YouTube link (others have none we can fetch without an API). */
export function videoThumb(video: NewsVideo): string | null {
  if (video.kind !== "link") return null;
  const e = videoEmbed(video.url);
  if (e?.type !== "iframe" || e.provider !== "youtube") return null;
  const id = e.src.split("/embed/")[1]?.split("?")[0];
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

/** Short source label for an admin list: YouTube, Vimeo, MP4 link or uploaded file. */
export function videoSource(video: NewsVideo): "youtube" | "vimeo" | "link" | "upload" {
  if (video.kind === "upload") return "upload";
  const e = videoEmbed(video.url);
  return e?.type === "iframe" ? e.provider : "link";
}

export function mediaUrl(path: string) {
  return db.storage.from(NEWS_BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Title, summary and body in the reader's language, falling back to Swahili. */
export function localizeNews(row: NewsRow, lang: Language) {
  const pick = (sw: string | null, en: string | null) =>
    lang === "en" && en && en.trim() ? en : sw;
  return {
    title: pick(row.title, row.title_en) ?? row.title,
    summary: pick(row.summary, row.summary_en),
    body: pick(row.body, row.body_en),
  };
}

export function normalizeNews(row: NewsRow): NewsRow {
  return { ...row, images: asImages(row.images), videos: asVideos(row.videos) };
}

/** Rough reading time for the body text, at ~200 words a minute. */
export function readingMinutes(text: string | null) {
  const words = (text ?? "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function newsDate(row: Pick<NewsRow, "published_at" | "created_at">) {
  return row.published_at ?? row.created_at;
}

/* ---------------------------- data hooks ---------------------------- */

type NewsState = { rows: NewsRow[]; loading: boolean; unavailable: boolean };

/** Published news, featured first, newest first. */
export function usePublishedNews(limit?: number): NewsState {
  const [state, setState] = useState<NewsState>({ rows: [], loading: true, unavailable: false });
  useEffect(() => {
    let active = true;
    let q = db
      .from("news_posts")
      .select("*")
      .eq("status", "published")
      .order("featured", { ascending: false })
      .order("published_at", { ascending: false, nullsFirst: false });
    if (limit) q = q.limit(limit);
    void q.then(({ data, error }) => {
      if (!active) return;
      setState({
        rows: error ? [] : ((data ?? []) as NewsRow[]).map(normalizeNews),
        loading: false,
        unavailable: Boolean(error),
      });
    });
    return () => {
      active = false;
    };
  }, [limit]);
  return state;
}

/** One published story by slug (managers also see drafts, for preview). */
export function useNewsPost(slug: string) {
  const [state, setState] = useState<{ row: NewsRow | null; loading: boolean }>({
    row: null,
    loading: true,
  });
  useEffect(() => {
    let active = true;
    setState({ row: null, loading: true });
    void db
      .from("news_posts")
      .select("*")
      .eq("slug", slug)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        setState({ row: data ? normalizeNews(data as NewsRow) : null, loading: false });
      });
    return () => {
      active = false;
    };
  }, [slug]);
  return state;
}
