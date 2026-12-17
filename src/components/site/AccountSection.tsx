import { Link } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import { useI18n } from "@/lib/i18n";

/**
 * Kiingilio kidogo cha mfumo wa wafanyakazi/admin.
 * Kinaonyesha icon tu — hakuna maandishi yanayomwonyesha mwanafunzi
 * kwamba kuna wafanyakazi au admin wanaoweza kufikia eneo lake.
 */
export function AccountSection({ inverted = false }: { inverted?: boolean }) {
  const { t } = useI18n();
  return (
    <Link
      to="/staff-login"
      aria-label={t("Ingia kama mfanyakazi au admin")}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
        inverted
          ? "text-ink-foreground/40 hover:text-primary"
          : "text-muted-foreground/50 hover:text-primary"
      }`}
    >
      <LockKeyhole className="h-4 w-4" aria-hidden />
    </Link>
  );
}
