import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

/** Brand wordmark: "SwiftTech" + "Tz". */
export function Wordmark({
  inverted = false,
  className = "",
}: {
  inverted?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`font-display font-bold tracking-tight ${inverted ? "text-ink-foreground" : "text-foreground"} ${className}`}
    >
      SwiftTech<span className="ml-1 text-primary">Tz</span>
    </span>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  const { t } = useI18n();
  return (
    <Link
      to="/"
      className="flex shrink-0 items-center gap-2.5"
      aria-label={t("SwiftTech Tz mwanzo")}
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl ${inverted ? "bg-white/95" : "bg-secondary ring-1 ring-border"}`}
      >
        <img
          src="/favicon.png"
          alt=""
          width={28}
          height={28}
          className="h-7 w-7 object-contain"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </span>
      <Wordmark inverted={inverted} className="text-[1.05rem] min-[380px]:text-lg sm:text-xl" />
    </Link>
  );
}
