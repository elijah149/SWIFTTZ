import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { english } from "./translations";

export type Language = "sw" | "en";

type I18nContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  /** English lookup kutoka kamusi; Swahili ndio chanzo. */
  t: (swahili: string) => string;
};

const STORAGE_KEY = "swift-language";
const I18nContext = createContext<I18nContextValue | undefined>(undefined);

// Kwa head()/meta ambapo hook haiwezi kutumika.
let currentLanguage: Language = "sw";
export function tStatic(swahili: string) {
  return currentLanguage === "en" ? (english[swahili] ?? swahili) : swahili;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  // Huanza kwa Swahili kila wakati (SSR + hydration), kisha husoma chaguo la mtumiaji.
  const [language, setLanguage] = useState<Language>("sw");
  // Only save the language after the stored choice has been read; otherwise the
  // initial "sw" would overwrite the user's saved "en" (seen in dev/StrictMode).
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "sw") setLanguage(stored);
    } catch {
      // storage unavailable — keep Swahili
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    currentLanguage = language;
    document.documentElement.lang = language;
    if (!restored) return;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // ignore
    }
  }, [language, restored]);

  // `t` is stable per language so it can safely be a hook dependency.
  const t = useCallback(
    (swahili: string) => (language === "en" ? (english[swahili] ?? swahili) : swahili),
    [language],
  );

  const value: I18nContextValue = {
    language,
    setLanguage,
    toggleLanguage: () => setLanguage((l) => (l === "sw" ? "en" : "sw")),
    t,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n lazima itumike ndani ya I18nProvider");
  return ctx;
}
