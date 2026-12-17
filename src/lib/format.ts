import type { Language } from "@/lib/i18n";

const LOCALES: Record<Language, string> = { sw: "sw-TZ", en: "en-GB" };

export function formatDateTime(value: string | null | undefined, language: Language): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString(LOCALES[language], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDate(value: string | null | undefined, language: Language): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(LOCALES[language], {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatNumber(value: number, language: Language): string {
  return new Intl.NumberFormat(LOCALES[language]).format(value);
}

export function formatMoney(value: number | null, language: Language): string {
  if (value === null) return "—";
  return new Intl.NumberFormat(LOCALES[language], {
    style: "currency",
    currency: "TZS",
    maximumFractionDigits: 0,
  }).format(value);
}
