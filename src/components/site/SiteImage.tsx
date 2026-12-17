import { useState } from "react";
import { ImageOff, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { SitePhoto } from "@/lib/photography";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { PhotoCard, ProductStage } from "./PhotoCards";
import { Reveal } from "./Reveal";

export function PhotoCredit({ photo }: { photo: SitePhoto }) {
  const { t } = useI18n();
  if (photo.source && photo.licenseUrl) {
    return (
      <span className="text-[10px] leading-relaxed">
        <a href={photo.source} target="_blank" rel="noreferrer" className="hover:underline">
          {photo.credit}
        </a>
        {" · "}
        <a href={photo.licenseUrl} target="_blank" rel="noreferrer" className="hover:underline">
          {t(photo.license ?? "")}
        </a>
        {" · "}
        {t("imepunguzwa/kimefungwa")}
      </span>
    );
  }
  return (
    <span className="text-[10px] leading-relaxed">
      {photo.credit}
      {photo.license ? ` · ${t(photo.license)}` : ""}
    </span>
  );
}

export function SiteImage({
  photo,
  className = "aspect-[4/3]",
  fit = "cover",
  priority = false,
  zoom = false,
}: {
  photo: SitePhoto;
  className?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  zoom?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const { t } = useI18n();
  const alt = t(photo.alt);
  const people = photo.framing === "people";
  const contained = people || fit === "contain";
  return (
    <figure className="min-w-0">
      <div
        className={cn(
          "relative isolate overflow-hidden rounded-lg bg-card",
          className,
          people ? "aspect-[4/3]" : contained && "photo-product",
        )}
      >
        {failed ? (
          <div
            role="img"
            aria-label={alt}
            className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground"
          >
            <ImageOff className="h-10 w-10" />
          </div>
        ) : (
          <img
            src={photo.src}
            alt={alt}
            width={photo.width}
            height={photo.height}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            onError={() => setFailed(true)}
            className={cn(
              "absolute inset-0 h-full w-full",
              contained ? "object-contain" : "object-cover",
              contained && !people && "p-5",
            )}
          />
        )}
        {zoom && !failed && (
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="secondary"
                size="icon"
                aria-label={`${t("Kuza picha")}: ${alt}`}
                className="absolute bottom-3 right-3"
              >
                <ZoomIn />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogTitle className="pr-8 text-base">{alt}</DialogTitle>
              <div
                className={cn(
                  "overflow-hidden rounded-lg",
                  !people && contained && "photo-product",
                )}
              >
                <img
                  src={photo.src}
                  alt={alt}
                  width={photo.width}
                  height={photo.height}
                  className="max-h-[75dvh] w-full object-contain"
                />
              </div>
              <PhotoCredit photo={photo} />
            </DialogContent>
          </Dialog>
        )}
      </div>
      <figcaption className="mt-1.5 text-muted-foreground">
        <PhotoCredit photo={photo} />
      </figcaption>
    </figure>
  );
}

export function PhotoGallery({
  items,
}: {
  items: { photo: SitePhoto; title: string; contain?: boolean }[];
}) {
  const { t } = useI18n();
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ photo, title, contain }, i) => {
        const product = contain && photo.framing !== "people";
        return (
          <Reveal as="li" key={title} delay={(i % 3) * 80}>
            {product ? (
              <article className="card-lift group overflow-hidden rounded-3xl border border-border bg-card shadow-card hover:border-primary/50">
                <ProductStage photo={photo} className="aspect-[4/3]" delay={i * 0.6} />
                <h3 className="p-4 font-display text-lg font-semibold">{t(title)}</h3>
              </article>
            ) : (
              <PhotoCard photo={photo} className="aspect-[4/3]" title={t(title)} />
            )}
          </Reveal>
        );
      })}
    </ul>
  );
}
