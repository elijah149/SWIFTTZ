import { useCallback, useEffect, useState } from "react";
import {
  Box,
  Brain,
  Bot,
  Car,
  CircuitBoard,
  Cloud,
  Cog,
  Gamepad2,
  Microchip,
  Palette,
  Plane,
  Plug,
  Rocket,
  ShieldCheck,
  Wrench,
  Code2,
  Cpu,
  HeartPulse,
  Network,
  Smartphone,
  Sprout,
  Sun,
  Wallet,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import type {
  HubNotificationKind,
  HubPostTag,
  HubProjectStatus,
  HubReportReason,
  HubSkillLevel,
} from "@/lib/db";

/** Selectable interest chips for onboarding and directory filters. */
export const SKILL_LEVELS: { value: HubSkillLevel; label: string }[] = [
  { value: "mwanzo", label: "Anayeanza" },
  { value: "kati", label: "Kati" },
  { value: "juu", label: "Juu" },
];

export const POST_TAGS: { value: HubPostTag; label: string }[] = [
  { value: "wazo", label: "Wazo" },
  { value: "swali", label: "Swali" },
  { value: "tatizo", label: "Tatizo" },
  { value: "mradi", label: "Mradi unaoendelea" },
];

export const PROJECT_STATUSES: { value: HubProjectStatus; label: string }[] = [
  { value: "wazo", label: "Wazo" },
  { value: "inaendelea", label: "Inaendelea" },
  { value: "imekamilika", label: "Imekamilika" },
];

export const REPORT_REASONS: { value: HubReportReason; label: string }[] = [
  { value: "spam", label: "Spam au matangazo" },
  { value: "matusi", label: "Matusi au lugha mbaya" },
  { value: "udanganyifu", label: "Udanganyifu au taarifa za uongo" },
  { value: "hatari", label: "Maudhui hatari" },
  { value: "nyingine", label: "Sababu nyingine" },
];

const INTEREST_ICONS: Record<string, LucideIcon> = {
  electronics: CircuitBoard,
  "embedded-arduino": Cpu,
  iot: Wifi,
  "software-web": Code2,
  "mobile-apps": Smartphone,
  "ai-data": Brain,
  "networking-telecom": Network,
  "renewable-energy": Sun,
  agritech: Sprout,
  healthtech: HeartPulse,
  "fintech-mpesa": Wallet,
  robotics: Bot,
  "3d-cad": Box,
  cybersecurity: ShieldCheck,
  "cloud-devops": Cloud,
  "ui-ux-design": Palette,
  "pcb-design": Microchip,
  "electrical-installation": Plug,
  mechatronics: Cog,
  "device-repair": Wrench,
  drones: Plane,
  "automotive-electronics": Car,
  "game-dev": Gamepad2,
  "tech-business": Rocket,
};

/** Years of study offered on the sign-up form. */
export const STUDY_YEARS = [
  "Mwaka wa 1",
  "Mwaka wa 2",
  "Mwaka wa 3",
  "Mwaka wa 4",
  "Mhitimu",
  "Si mwanafunzi",
] as const;

export function interestIcon(slug: string | null | undefined): LucideIcon {
  if (!slug) return CircuitBoard;
  return INTEREST_ICONS[slug] ?? CircuitBoard;
}

export function skillLabel(value: HubSkillLevel): string {
  return SKILL_LEVELS.find((item) => item.value === value)?.label ?? "Anayeanza";
}

export function tagLabel(value: HubPostTag): string {
  return POST_TAGS.find((item) => item.value === value)?.label ?? "Wazo";
}

export function projectStatusLabel(value: HubProjectStatus): string {
  return PROJECT_STATUSES.find((item) => item.value === value)?.label ?? "Wazo";
}

export function reportReasonLabel(value: HubReportReason): string {
  return REPORT_REASONS.find((item) => item.value === value)?.label ?? "Nyingine";
}

export function notificationLabel(kind: HubNotificationKind): string {
  switch (kind) {
    case "comment":
      return "Maoni mapya";
    case "reply":
      return "Jibu jipya";
    case "solution":
      return "Suluhisho";
    case "team_request":
      return "Ombi la timu";
    case "team_response":
      return "Jibu la ombi";
    case "project_update":
      return "Taarifa ya mradi";
    default:
      return "Taarifa";
  }
}

export function tagTone(value: HubPostTag): string {
  switch (value) {
    case "swali":
      return "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300";
    case "tatizo":
      return "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300";
    case "mradi":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
    default:
      return "border-primary/30 bg-primary/10 text-primary";
  }
}

export function projectTone(value: HubProjectStatus): string {
  switch (value) {
    case "inaendelea":
      return "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300";
    case "imekamilika":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
    default:
      return "border-border bg-secondary text-secondary-foreground";
  }
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean).slice(0, 2);
  if (parts.length === 0) return "?";
  return parts.map((part) => part.charAt(0).toUpperCase()).join("");
}

export function excerpt(text: string, max = 220): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max).trimEnd()}…`;
}

function readCooldownUntil(storageKey: string): number {
  if (typeof window === "undefined") return 0;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(storageKey);
  } catch {
    return 0;
  }
  if (!raw) return 0;
  const until = Number(raw);
  return Number.isFinite(until) ? until : 0;
}

/**
 * Small client-side cooldown between submissions, persisted in localStorage so
 * a refresh does not reset it. The database still owns the real permissions.
 */
export function useCooldown(key: string, seconds: number) {
  const storageKey = `swift-hub-cooldown:${key}`;
  const [until, setUntil] = useState<number>(() => readCooldownUntil(storageKey));
  const [remaining, setRemaining] = useState<number>(() =>
    Math.max(0, Math.ceil((readCooldownUntil(storageKey) - Date.now()) / 1000)),
  );

  useEffect(() => {
    const next = readCooldownUntil(storageKey);
    setUntil(next);
    setRemaining(Math.max(0, Math.ceil((next - Date.now()) / 1000)));
  }, [storageKey]);

  useEffect(() => {
    if (until === 0) {
      setRemaining(0);
      return;
    }
    const tick = () => {
      const left = Math.max(0, Math.ceil((until - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) {
        setUntil(0);
        try {
          window.localStorage.removeItem(storageKey);
        } catch {
          /* storage unavailable */
        }
      }
    };
    tick();
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [until, storageKey]);

  const start = useCallback(() => {
    if (typeof window === "undefined") return;
    const next = Date.now() + seconds * 1000;
    try {
      window.localStorage.setItem(storageKey, String(next));
    } catch {
      /* storage unavailable: cooldown lasts for this page only */
    }
    setUntil(next);
    setRemaining(seconds);
  }, [seconds, storageKey]);

  return { remaining, active: remaining > 0, start };
}
