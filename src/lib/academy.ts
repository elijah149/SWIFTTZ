import { useCallback, useEffect, useState } from "react";
import {
  BookOpen,
  Briefcase,
  CircuitBoard,
  Cpu,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Laptop,
  Lightbulb,
  Microchip,
  Network,
  PackageSearch,
  Palette,
  PenTool,
  Sun,
  UserRound,
  Wifi,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { BUCKETS, db } from "@/lib/db";
import type {
  CourseAvailability,
  CourseCategoryRow,
  CourseRow,
  CourseTrack,
  ServiceAvailability,
  ServiceRow,
} from "@/lib/db";
import { publicImageUrl } from "@/lib/image-upload";
import { photos, type SitePhoto } from "@/lib/photography";

// ---------------------------------------------------------------------------
// Labels (Swahili source; English comes from the i18n dictionary)
// ---------------------------------------------------------------------------
export const COURSE_AVAILABILITY: Record<
  CourseAvailability,
  { label: string; className: string; dot: string }
> = {
  available: {
    label: "Inapatikana",
    className: "bg-emerald-500/12 text-emerald-700 ring-emerald-600/25 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
  coming_soon: {
    label: "Inakuja Hivi Karibuni",
    className: "bg-amber-500/12 text-amber-800 ring-amber-600/25 dark:text-amber-300",
    dot: "bg-amber-500",
  },
  under_development: {
    label: "Inaandaliwa",
    className: "bg-sky-500/12 text-sky-800 ring-sky-600/25 dark:text-sky-300",
    dot: "bg-sky-500",
  },
};

export const SERVICE_AVAILABILITY: Record<
  ServiceAvailability,
  { label: string; className: string; dot: string }
> = {
  available: COURSE_AVAILABILITY.available,
  by_consultation: {
    label: "Kwa Makubaliano",
    className: "bg-violet-500/12 text-violet-800 ring-violet-600/25 dark:text-violet-300",
    dot: "bg-violet-500",
  },
  coming_soon: COURSE_AVAILABILITY.coming_soon,
};

export const TRACKS: Record<CourseTrack, { label: string; short: string; text: string }> = {
  everyday: {
    label: "Kwa kila mtu",
    short: "Ujuzi wa Kila Siku",
    text: "Kozi za kila mtu: ofisi, ubunifu, biashara, kompyuta na ujuzi binafsi.",
  },
  technical: {
    label: "Kwa wapenda teknolojia",
    short: "Ujuzi wa Kiufundi",
    text: "Elektroniki, Arduino na IoT, simulation, nishati na networking.",
  },
};

export const LEVELS = ["Beginner", "Intermediate"] as const;

export function levelLabel(level: string | null): string {
  if (!level) return "Anayeanza";
  if (/^inter/i.test(level)) return "Kati";
  if (/^adv/i.test(level)) return "Mzoefu";
  return "Anayeanza";
}

// ---------------------------------------------------------------------------
// Bilingual content: base columns are Kiswahili, *_en columns are English.
// Falls back to Kiswahili when an English field has not been filled in yet.
// ---------------------------------------------------------------------------
type Lang = "sw" | "en";

function pickText(base: string | null, en: string | null | undefined, lang: Lang) {
  return lang === "en" && en && en.trim() ? en : base;
}

function pickList(base: unknown, en: unknown, lang: Lang): string[] {
  const english = asList(en);
  return lang === "en" && english.length > 0 ? english : asList(base);
}

function asList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string" && item.trim() !== "")
    : [];
}

export function courseText(course: CourseRow, lang: Lang) {
  return {
    title: pickText(course.title, course.title_en, lang) ?? course.title,
    summary: pickText(course.summary, course.summary_en, lang),
    description: pickText(course.description, course.description_en, lang),
    duration: pickText(course.duration, course.duration_en, lang),
    skills: pickList(course.skills, course.skills_en, lang),
    topics: pickList(course.topics, course.topics_en, lang),
    exercises: pickList(course.exercises, course.exercises_en, lang),
  };
}

export function serviceText(service: ServiceRow, lang: Lang) {
  return {
    title: pickText(service.title, service.title_en, lang) ?? service.title,
    summary: pickText(service.summary, service.summary_en, lang),
    description: pickText(service.description, service.description_en, lang),
    offerings: pickList(service.offerings, service.offerings_en, lang),
  };
}

// ---------------------------------------------------------------------------
// Icons, colours and images
// ---------------------------------------------------------------------------
const ICONS: Record<string, LucideIcon> = {
  FileSpreadsheet,
  Palette,
  Briefcase,
  Laptop,
  UserRound,
  CircuitBoard,
  Cpu,
  PenTool,
  Sun,
  Network,
  Microchip,
  Wrench,
  PackageSearch,
  Lightbulb,
  Wifi,
  Globe,
  GraduationCap,
};

export function iconFor(name: string | null | undefined): LucideIcon {
  return (name && ICONS[name]) || BookOpen;
}

/** Gradient per course category — used when a course has no photo yet. */
const THEMES: Record<string, [string, string]> = {
  "digital-office": ["#1d4ed8", "#0e7490"],
  "creative-design": ["#be185d", "#7c3aed"],
  "business-online": ["#b45309", "#be123c"],
  "technology-computer": ["#4338ca", "#0f766e"],
  "personal-professional": ["#0f766e", "#15803d"],
  "electronics-practical": ["#166534", "#0f3d3e"],
  "arduino-iot": ["#0e7490", "#1e3a8a"],
  "design-simulation": ["#6d28d9", "#1e3a8a"],
  "power-energy": ["#ca8a04", "#c2410c"],
  "networking-telecom": ["#0369a1", "#0f3d3e"],
};

export function themeFor(slug: string | null | undefined): [string, string] {
  return (slug && THEMES[slug]) || ["#1f6f4a", "#0f2d3a"];
}

/** Gradient per service position (used when a service has no photo yet). */
const SERVICE_COLORS: [string, string][] = [
  ["#166534", "#0f3d3e"],
  ["#6d28d9", "#1e3a8a"],
  ["#b45309", "#7c2d12"],
  ["#0e7490", "#14532d"],
  ["#1d4ed8", "#0f3d3e"],
  ["#4338ca", "#0f766e"],
  ["#0369a1", "#1e3a8a"],
  ["#be185d", "#7c3aed"],
  ["#0f766e", "#1d4ed8"],
  ["#15803d", "#0e7490"],
];

export function serviceColors(index: number): [string, string] {
  return SERVICE_COLORS[index % SERVICE_COLORS.length] ?? ["#166534", "#0f3d3e"];
}

const PHOTOS = photos as unknown as Record<string, SitePhoto | undefined>;

/** Uploaded cover → built-in photo → null (gradient cover). */
export function coverSrc(
  row: { cover_image: string | null; photo_key: string | null },
  bucket: string,
): string | null {
  if (row.cover_image) return publicImageUrl(bucket, row.cover_image);
  const photo = row.photo_key ? PHOTOS[row.photo_key] : undefined;
  return photo?.src ?? null;
}

/** Focal point of a built-in photo (uploaded covers stay centred). */
export function coverPosition(row: { cover_image: string | null; photo_key: string | null }) {
  if (row.cover_image || !row.photo_key) return undefined;
  return PHOTOS[row.photo_key]?.focus;
}

/** Built-in poster artwork is shown whole instead of cropped. */
export function coverIsPoster(row: { cover_image: string | null; photo_key: string | null }) {
  if (row.cover_image || !row.photo_key) return false;
  return Boolean(PHOTOS[row.photo_key]?.poster);
}

export const courseCover = (row: CourseRow) => coverSrc(row, BUCKETS.courses);
export const serviceCover = (row: ServiceRow) => coverSrc(row, BUCKETS.services);

export const PHOTO_KEYS = Object.keys(PHOTOS).filter((key) => Boolean(PHOTOS[key]?.src));

/** YouTube / Vimeo links become embeddable URLs; anything else is used as-is. */
export function embedUrl(url: string): string {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return url;
}

export function isDirectVideo(url: string): boolean {
  return /\.(mp4|webm|ogg)(\?|$)/i.test(url);
}

// ---------------------------------------------------------------------------
// Data hooks
// ---------------------------------------------------------------------------
type Loaded<T> = { data: T; loading: boolean; error: string | null; reload: () => Promise<void> };

function useQuery<T>(
  initial: T,
  run: () => PromiseLike<{ data: unknown; error: { message: string } | null }>,
): Loaded<T> {
  const [data, setData] = useState<T>(initial);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async () => {
    setLoading(true);
    const result = await run();
    if (result.error) setError(result.error.message);
    else {
      setError(null);
      setData((result.data ?? initial) as T);
    }
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  return { data, loading, error, reload: load };
}

export function useCourseCategories() {
  return useQuery<CourseCategoryRow[]>([], () =>
    db.from("course_categories").select("*").order("sort_order"),
  );
}

export function usePublishedCourses() {
  return useQuery<CourseRow[]>([], () =>
    db.from("courses").select("*").eq("status", "published").order("sort_order").order("title"),
  );
}

export function usePublishedServices() {
  return useQuery<ServiceRow[]>([], () =>
    db.from("services").select("*").eq("status", "published").order("sort_order").order("title"),
  );
}
