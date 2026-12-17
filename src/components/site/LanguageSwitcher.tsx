import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function LanguageSwitcher({ inverted = false }: { inverted?: boolean }) {
  const { language, toggleLanguage, t } = useI18n();

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      aria-label={t("Badilisha lugha")}
      title={language === "sw" ? "Switch to English" : "Badilisha hadi Kiswahili"}
      className={`gap-1 px-2 ${inverted ? "text-ink-foreground hover:text-primary" : ""}`}
    >
      <Globe className="h-4 w-4" aria-hidden />
      <span className="text-xs font-bold">{language === "sw" ? "EN" : "SW"}</span>
    </Button>
  );
}
