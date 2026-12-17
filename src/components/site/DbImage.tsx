import { useState } from "react";
import { ImageOff } from "lucide-react";
import { publicImageUrl } from "@/lib/image-upload";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Image stored in Supabase Storage. Missing paths and failed loads both fall
 * back to a calm placeholder instead of a broken image box.
 */
export function DbImage({
  bucket,
  path,
  alt,
  className,
  imgClassName,
}: {
  bucket: string;
  path: string | null;
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  const src = path ? publicImageUrl(bucket, path) : null;

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-lg border border-border bg-secondary",
        className ?? "aspect-[16/10]",
      )}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={cn("h-full w-full object-cover", imgClassName)}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="circuit-grid flex h-full w-full flex-col items-center justify-center gap-2 bg-secondary/60 px-4 text-center text-muted-foreground">
          <ImageOff className="h-8 w-8 opacity-70" aria-hidden />
          <span className="text-xs font-medium">{t("Picha haipo bado")}</span>
        </div>
      )}
    </div>
  );
}
