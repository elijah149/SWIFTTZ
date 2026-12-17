import { CalendarDays, Link2, Megaphone, Trophy, type LucideIcon } from "lucide-react";
import type { Language } from "@/lib/i18n";
import type { TeamUpdateKind, TeamUpdateRow } from "@/lib/db";

/** How each kind of team update is labelled and coloured. */
export const TEAM_UPDATE_KINDS: Record<
  TeamUpdateKind,
  { label: string; plural: string; icon: LucideIcon; tone: string; dot: string }
> = {
  tangazo: {
    label: "Tangazo",
    plural: "Matangazo",
    icon: Megaphone,
    tone: "bg-primary/10 text-primary border-primary/30",
    dot: "from-emerald-500 to-emerald-700",
  },
  tukio: {
    label: "Tukio",
    plural: "Matukio",
    icon: CalendarDays,
    tone: "bg-sky-500/10 text-sky-600 border-sky-500/30 dark:text-sky-300",
    dot: "from-sky-500 to-blue-700",
  },
  fursa: {
    label: "Fursa",
    plural: "Fursa",
    icon: Trophy,
    tone: "bg-amber-500/10 text-amber-700 border-amber-500/30 dark:text-amber-300",
    dot: "from-amber-500 to-orange-700",
  },
  rasilimali: {
    label: "Rasilimali",
    plural: "Rasilimali",
    icon: Link2,
    tone: "bg-violet-500/10 text-violet-700 border-violet-500/30 dark:text-violet-300",
    dot: "from-violet-500 to-purple-700",
  },
};

export const TEAM_UPDATE_KIND_LIST = Object.keys(TEAM_UPDATE_KINDS) as TeamUpdateKind[];

/** Title and body in the reader's language (falls back to Swahili). */
export function teamUpdateText(row: TeamUpdateRow, lang: Language) {
  const en = lang === "en";
  return {
    title: en && row.title_en?.trim() ? row.title_en : row.title,
    body: en && row.body_en?.trim() ? row.body_en : row.body,
  };
}

/** Is this an event or deadline that has not passed yet? */
export function isUpcoming(row: TeamUpdateRow, now = Date.now()): boolean {
  return Boolean(row.event_at && new Date(row.event_at).getTime() >= now - 2 * 60 * 60 * 1000);
}

/**
 * Academy course categories that fit each team, used for the team's
 * "recommended courses". Teams not listed fall back to technology skills.
 */
export const TEAM_COURSE_CATEGORIES: Record<string, string[]> = {
  electronics: ["electronics-practical", "design-simulation"],
  "embedded-arduino": ["arduino-iot", "electronics-practical"],
  iot: ["arduino-iot", "networking-telecom"],
  "software-web": ["technology-computer"],
  "mobile-apps": ["technology-computer"],
  "ai-data": ["technology-computer", "digital-office"],
  "networking-telecom": ["networking-telecom"],
  "renewable-energy": ["power-energy"],
  agritech: ["arduino-iot", "power-energy"],
  healthtech: ["arduino-iot", "electronics-practical"],
  "fintech-mpesa": ["business-online", "technology-computer"],
  robotics: ["arduino-iot", "electronics-practical"],
  "3d-cad": ["design-simulation", "creative-design"],
  cybersecurity: ["technology-computer", "networking-telecom"],
  "cloud-devops": ["technology-computer", "networking-telecom"],
  "ui-ux-design": ["creative-design"],
  "pcb-design": ["design-simulation"],
  "electrical-installation": ["power-energy", "electronics-practical"],
  mechatronics: ["arduino-iot", "electronics-practical"],
  "device-repair": ["electronics-practical"],
  drones: ["arduino-iot", "electronics-practical"],
  "automotive-electronics": ["electronics-practical", "power-energy"],
  "game-dev": ["technology-computer", "creative-design"],
  "tech-business": ["business-online", "personal-professional"],
};

export function teamCourseCategories(slug: string): string[] {
  return TEAM_COURSE_CATEGORIES[slug] ?? ["technology-computer"];
}

/** When the member last opened this team's page (for "new" badges). */
export function readLastSeen(slug: string): number {
  try {
    return Number(window.localStorage.getItem(`swift-team-seen:${slug}`) ?? 0) || 0;
  } catch {
    return 0;
  }
}

export function writeLastSeen(slug: string, when = Date.now()) {
  try {
    window.localStorage.setItem(`swift-team-seen:${slug}`, String(when));
  } catch {
    /* storage unavailable: badges simply reset */
  }
}
