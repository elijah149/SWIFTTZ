import { useState, type ReactNode } from "react";
import { Copy, ExternalLink, ImageOff, Inbox, RefreshCw, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { publicImageUrl } from "@/lib/image-upload";
import { useI18n } from "@/lib/i18n";
import { supabaseProjectRef, supabaseSqlEditorUrl } from "@/lib/supabase-setup";
import { cn } from "@/lib/utils";

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-bold tracking-tight">{title}</h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action ? <div className="flex max-w-full flex-wrap gap-2">{action}</div> : null}
    </div>
  );
}

export function EmptyState({
  title,
  text,
  icon,
  action,
}: {
  title: string;
  text?: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/60 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-muted-foreground">
        {icon ?? <Inbox className="h-6 w-6" />}
      </div>
      <h2 className="mt-4 font-display text-lg font-semibold">{title}</h2>
      {text ? <p className="mt-2 max-w-md text-sm text-muted-foreground">{text}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function TableLoading({ rows = 5, columns = 5 }: { rows?: number; columns?: number }) {
  return (
    <div className="space-y-2 rounded-xl border border-border bg-card p-4">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="grid gap-3"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: columns }).map((__, columnIndex) => (
            <Skeleton key={columnIndex} className="h-4 w-full" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function SetupNotice({
  text,
  missing,
  onRetry,
}: {
  text: string;
  /** Tables that the API reported as missing (PGRST205). */
  missing?: readonly string[];
  onRetry?: () => void;
}) {
  const { t } = useI18n();
  const [copying, setCopying] = useState(false);
  const projectRef = supabaseProjectRef();
  const sqlUrl = supabaseSqlEditorUrl();

  async function copySetupSql() {
    setCopying(true);
    try {
      const { adminSetupSql } = await import("@/lib/admin-setup-sql");
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(adminSetupSql);
      } else {
        const area = document.createElement("textarea");
        area.value = adminSetupSql;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand("copy");
        area.remove();
        if (!copied) throw new Error("copy failed");
      }
      toast.success(t("SQL imenakiliwa. Ifungue kwenye SQL Editor kisha endesha."));
    } catch {
      toast.error(t("Imeshindwa kunakili. Fungua db/admin-and-projects.sql na unakili mwenyewe."));
    } finally {
      setCopying(false);
    }
  }

  function checkAgain() {
    if (onRetry) onRetry();
    else window.location.reload();
  }

  return (
    <div className="flex gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
      <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
      <div className="min-w-0 space-y-3">
        <p className="leading-relaxed">{text}</p>
        {missing && missing.length > 0 ? (
          <p className="text-xs leading-relaxed">
            <span className="font-medium">{t("Majedwali yanayokosekana")}: </span>
            <code className="break-words">{missing.join(", ")}</code>
          </p>
        ) : null}
        {projectRef ? (
          <p className="text-xs text-muted-foreground">
            {t("Mradi wa Supabase")}: <code>{projectRef}</code>
          </p>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => void copySetupSql()}
            disabled={copying}
          >
            <Copy />
            {t("Nakili SQL ya usanidi")}
          </Button>
          {sqlUrl ? (
            <Button asChild size="sm">
              <a href={sqlUrl} target="_blank" rel="noreferrer">
                <ExternalLink />
                {t("Fungua SQL Editor")}
              </a>
            </Button>
          ) : null}
          <Button type="button" size="sm" variant="ghost" onClick={checkAgain}>
            <RefreshCw />
            {t("Angalia tena")}
          </Button>
        </div>
      </div>
    </div>
  );
}

type BadgeTone = "default" | "secondary" | "destructive" | "outline";

const STATUS_LABELS: Record<string, { label: string; tone: BadgeTone }> = {
  draft: { label: "Rasimu", tone: "outline" },
  published: { label: "Imechapishwa", tone: "default" },
  visible: { label: "Inaonekana", tone: "default" },
  hidden: { label: "Imefichwa", tone: "destructive" },
  new: { label: "Mpya", tone: "default" },
  handled: { label: "Imeshughulikiwa", tone: "secondary" },
  active: { label: "Hai", tone: "default" },
  inactive: { label: "Imezimwa", tone: "destructive" },
  mute: { label: "Imenyamazishwa", tone: "outline" },
  ban: { label: "Imefungiwa", tone: "destructive" },
};

export function StatusBadge({ status }: { status: string }) {
  const { t } = useI18n();
  const entry = STATUS_LABELS[status] ?? { label: status, tone: "outline" as BadgeTone };
  return (
    <Badge variant={entry.tone} className="whitespace-nowrap">
      {t(entry.label)}
    </Badge>
  );
}

const ROLE_LABELS: Record<string, string> = {
  admin: "Admin",
  staff: "Mfanyakazi",
  student: "Mwanafunzi",
};

export function RoleBadge({ role }: { role: string }) {
  const { t } = useI18n();
  const tone: BadgeTone = role === "admin" ? "default" : role === "staff" ? "secondary" : "outline";
  return (
    <Badge variant={tone} className="whitespace-nowrap">
      {t(ROLE_LABELS[role] ?? role)}
    </Badge>
  );
}

/** Image thumbnail with a neat placeholder when the path or the file is missing. */
export function ImageThumb({
  bucket,
  path,
  alt,
  className,
}: {
  bucket: string;
  path: string | null;
  alt?: string;
  className?: string;
}) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  const label = alt?.trim() ? alt : t("Picha haipo");
  const src = path ? publicImageUrl(bucket, path) : null;

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-md border border-border bg-secondary",
        className ?? "h-12 w-16",
      )}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={label}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <ImageOff className="h-5 w-5 text-muted-foreground" aria-label={t("Picha haipo")} />
      )}
    </div>
  );
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  hint?: string | undefined;
  error?: string | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium leading-none">
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
      {error ? <p className="text-xs font-medium text-destructive">{error}</p> : null}
    </div>
  );
}

/** Small key/value line used in detail panels. */
export function MetaLine({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="min-w-0 truncate text-right font-medium">{value}</span>
    </div>
  );
}
