import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const { t } = useI18n();
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("swift-theme");
    } catch {
      /* storage unavailable */
    }
    const initial = stored
      ? stored === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(initial);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={dark ? t("Badilisha hadi mwanga") : t("Badilisha hadi giza")}
      onClick={() => {
        const next = !dark;
        setDark(next);
        try {
          localStorage.setItem("swift-theme", next ? "dark" : "light");
        } catch {
          /* storage unavailable */
        }
      }}
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}
