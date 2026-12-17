import { useRef, useState, type DragEvent } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Star, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import type { ContentImage } from "@/lib/db";
import { MAX_IMAGE_BYTES, ACCEPTED_IMAGE_TYPES } from "@/lib/db";
import { publicImageUrl, uploadImage, validateImageFile } from "@/lib/image-upload";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Drag & drop image manager:
 * validate → compress in the browser → upload → preview → reorder → cover → delete.
 */
export function ImageManager({
  bucket,
  ownerId,
  images,
  cover,
  onChange,
  multiple = true,
  max = 8,
}: {
  bucket: string;
  ownerId: string;
  images: ContentImage[];
  cover: string | null;
  onChange: (next: { images: ContentImage[]; cover: string | null }) => void;
  multiple?: boolean;
  max?: number;
}) {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);
  const [draggingOver, setDraggingOver] = useState(false);
  const [uploading, setUploading] = useState(0);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const limit = multiple ? max : 1;

  const validationMessage = (problem: "type" | "size" | "read") => {
    if (problem === "type") return t("Aina ya faili haikubaliki. Tumia JPG, PNG au WEBP.");
    if (problem === "size") return t("Picha ni kubwa mno. Kiwango cha juu ni 5MB.");
    return t("Imeshindwa kusoma picha.");
  };

  const addFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const remaining = Math.max(0, limit - images.length);
    if (remaining === 0) {
      toast.error(
        multiple
          ? `${t("Unaweza kuweka picha")} ${limit} ${t("tu.")}`
          : t("Picha moja tu inaruhusiwa. Ondoa ya sasa kwanza."),
      );
      return;
    }

    const accepted = files.slice(0, remaining);
    if (files.length > remaining) {
      toast.error(`${t("Picha")} ${remaining} ${t("zimeongezwa. Kiwango ni")} ${limit}.`);
    }

    setUploading((count) => count + accepted.length);
    const added: ContentImage[] = [];
    let lastError: string | null = null;

    for (const file of accepted) {
      const problem = validateImageFile(file);
      if (problem) {
        toast.error(validationMessage(problem));
        continue;
      }
      try {
        const path = await uploadImage(bucket, file, ownerId);
        added.push({ path, alt: file.name.replace(/\.[^.]+$/, "") });
      } catch {
        lastError = t("Imeshindwa kupakia picha. Jaribu tena.");
      }
    }
    setUploading((count) => Math.max(0, count - accepted.length));

    if (added.length > 0) {
      const nextImages = multiple ? [...images, ...added] : added.slice(0, 1);
      onChange({
        images: nextImages,
        cover: multiple ? (cover ?? added[0]?.path ?? null) : (added[0]?.path ?? null),
      });
      toast.success(
        `${added.length} ${added.length === 1 ? t("picha imepakiwa") : t("picha zimepakiwa")}`,
      );
    }
    if (lastError) toast.error(lastError);
  };

  const removeAt = (index: number) => {
    const removed = images[index];
    const nextImages = images.filter((_, i) => i !== index);
    let nextCover = cover;
    if (removed && removed.path === cover) {
      nextCover = nextImages[0]?.path ?? null;
    }
    onChange({ images: nextImages, cover: nextCover });
    toast.success(t("Picha imeondolewa kwenye orodha"));
  };

  const move = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    const next = [...images];
    const [moved] = next.splice(from, 1);
    if (!moved) return;
    next.splice(to, 0, moved);
    onChange({ images: next, cover });
  };

  const updateAlt = (index: number, alt: string) => {
    onChange({
      images: images.map((image, i) => (i === index ? { ...image, alt } : image)),
      cover,
    });
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDraggingOver(false);
    if (event.dataTransfer.files.length > 0) {
      void addFiles(event.dataTransfer.files);
    }
  };

  return (
    <div className="space-y-3">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDraggingOver(true);
        }}
        onDragLeave={() => setDraggingOver(false)}
        onDrop={onDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border px-4 py-8 text-center transition-colors",
          draggingOver
            ? "border-primary bg-primary/5"
            : "hover:border-primary/60 hover:bg-secondary/40",
        )}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
          {uploading > 0 ? (
            <Upload className="h-5 w-5 animate-pulse" />
          ) : (
            <ImagePlus className="h-5 w-5" />
          )}
        </span>
        <span className="text-sm font-medium">
          {uploading > 0
            ? `${t("Inapakia picha")} (${uploading})...`
            : t("Buruta picha hapa au bofya kuchagua")}
        </span>
        <span className="text-xs text-muted-foreground">
          {`JPG, PNG, WEBP · ${t("kiwango cha juu")} ${Math.round(MAX_IMAGE_BYTES / (1024 * 1024))}MB · ${t(
            "hadi",
          )} ${limit}`}
        </span>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          multiple={multiple}
          className="hidden"
          onChange={(event) => {
            if (event.target.files) void addFiles(event.target.files);
            event.target.value = "";
          }}
        />
      </div>

      {images.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2">
          {images.map((image, index) => {
            const isCover = image.path === cover;
            const src = publicImageUrl(bucket, image.path);
            return (
              <li
                key={image.path}
                draggable
                onDragStart={() => setDragIndex(index)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => {
                  if (dragIndex !== null && dragIndex !== index) move(dragIndex, index);
                  setDragIndex(null);
                }}
                className="space-y-2 rounded-lg border border-border bg-card p-2"
              >
                <div className="relative overflow-hidden rounded-md bg-secondary">
                  {failed[image.path] ? (
                    <div className="flex aspect-video items-center justify-center text-xs text-muted-foreground">
                      {t("Picha haipo")}
                    </div>
                  ) : (
                    <img
                      src={src}
                      alt={image.alt || t("Picha ya content")}
                      className="aspect-video w-full object-cover"
                      onError={() => setFailed((state) => ({ ...state, [image.path]: true }))}
                    />
                  )}
                  {isCover ? (
                    <span className="absolute left-2 top-2 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary-foreground">
                      {t("Jalada")}
                    </span>
                  ) : null}
                </div>

                <Input
                  value={image.alt}
                  onChange={(event) => updateAlt(index, event.target.value)}
                  placeholder={t("Maelezo ya picha (alt)")}
                  aria-label={t("Maelezo ya picha (alt)")}
                  className="h-8 text-xs"
                />

                <div className="flex flex-wrap items-center gap-1">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7"
                    aria-label={t("Sogeza kushoto")}
                    disabled={index === 0}
                    onClick={() => move(index, index - 1)}
                  >
                    <ArrowLeft />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7"
                    aria-label={t("Sogeza kulia")}
                    disabled={index === images.length - 1}
                    onClick={() => move(index, index + 1)}
                  >
                    <ArrowRight />
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={isCover ? "secondary" : "outline"}
                    className="h-7 px-2 text-xs"
                    disabled={isCover}
                    onClick={() => onChange({ images, cover: image.path })}
                  >
                    <Star />
                    {isCover ? t("Jalada") : t("Weka jalada")}
                  </Button>
                  <ConfirmDialog
                    title={t("Ondoa picha?")}
                    description={t(
                      "Picha itaondolewa kwenye mradi. Faili lake litasafishwa baada ya kuhifadhi.",
                    )}
                    confirmLabel={t("Ondoa picha")}
                    onConfirm={() => removeAt(index)}
                    trigger={
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="ml-auto h-7 w-7 text-destructive hover:text-destructive"
                        aria-label={t("Ondoa picha")}
                      >
                        <Trash2 />
                      </Button>
                    }
                  />
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-xs text-muted-foreground">{t("Hakuna picha bado.")}</p>
      )}
    </div>
  );
}
