import { useRef, useState } from "react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, Film, Link2, Loader2, Trash2, Upload, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { db, NEWS_BUCKET, type NewsVideo } from "@/lib/db";
import { useI18n } from "@/lib/i18n";
import {
  ACCEPTED_VIDEO_TYPES,
  MAX_NEWS_VIDEOS,
  MAX_VIDEO_BYTES,
  mediaUrl,
  videoEmbed,
  videoSource,
  videoThumb,
} from "@/lib/news";
import { adminInput } from "@/components/admin/CatalogKit";
import { cn } from "@/lib/utils";

const randomSuffix = () => Math.random().toString(36).slice(2, 8);

function extensionOf(file: File) {
  if (file.type === "video/webm") return "webm";
  if (file.type === "video/quicktime") return "mov";
  return "mp4";
}

/** Videos for a news post: upload a file (≤ 50 MB) or paste a YouTube / Vimeo link. */
export function NewsVideoManager({
  ownerId,
  videos,
  onChange,
}: {
  ownerId: string;
  videos: NewsVideo[];
  onChange: (next: NewsVideo[]) => void;
}) {
  const { t } = useI18n();
  const fileRef = useRef<HTMLInputElement>(null);
  const [link, setLink] = useState("");
  const [uploading, setUploading] = useState<string | null>(null);
  const full = videos.length >= MAX_NEWS_VIDEOS;

  const addLink = () => {
    const url = link.trim();
    if (!url) return;
    if (!videoEmbed(url)) {
      toast.error(t("Kiungo hiki si cha video. Tumia kiungo cha YouTube, Vimeo au faili la .mp4."));
      return;
    }
    if (videos.some((v) => v.kind === "link" && v.url === url)) {
      toast.error(t("Video hii tayari imeongezwa."));
      return;
    }
    onChange([...videos, { kind: "link", url, title: null }]);
    setLink("");
  };

  const upload = async (file: File) => {
    if (!(ACCEPTED_VIDEO_TYPES as readonly string[]).includes(file.type)) {
      toast.error(t("Tumia video ya MP4, WebM au MOV."));
      return;
    }
    if (file.size > MAX_VIDEO_BYTES) {
      toast.error(
        t("Video ni kubwa kuliko MB 50. Ipunguze, au iweke YouTube kisha ubandike kiungo."),
      );
      return;
    }
    setUploading(file.name);
    try {
      const path = `${ownerId}/videos/${Date.now()}-${randomSuffix()}.${extensionOf(file)}`;
      const { error } = await db.storage.from(NEWS_BUCKET).upload(path, file, {
        contentType: file.type,
        upsert: false,
        cacheControl: "31536000",
      });
      if (error) throw error;
      const title = file.name.replace(/\.[^.]+$/, "").slice(0, 120);
      onChange([...videos, { kind: "upload", path, title }]);
      toast.success(t("Video imepakiwa."));
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      toast.error(`${t("Imeshindwa kupakia video.")} ${msg}`.trim());
    } finally {
      setUploading(null);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= videos.length) return;
    const next = [...videos];
    [next[i], next[j]] = [next[j]!, next[i]!];
    onChange(next);
  };

  const setTitle = (i: number, title: string) =>
    onChange(videos.map((v, k) => (k === i ? { ...v, title } : v)));

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <div className="relative">
          <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            className={cn(adminInput, "pl-9")}
            value={link}
            disabled={full}
            onChange={(e) => setLink(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addLink();
              }
            }}
            placeholder="https://youtube.com/watch?v=…"
            inputMode="url"
          />
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={addLink} disabled={full || !link.trim()}>
            <Youtube /> {t("Ongeza kiungo")}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => fileRef.current?.click()}
            disabled={full || uploading !== null}
          >
            {uploading ? <Loader2 className="animate-spin" /> : <Upload />}
            {t("Pakia video")}
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept={ACCEPTED_VIDEO_TYPES.join(",")}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void upload(file);
            }}
          />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        {t("Video hadi")} {MAX_NEWS_VIDEOS}.{" "}
        {t(
          "Faili la video lisizidi MB 50 (MP4, WebM, MOV). Video ndefu ziweke YouTube kisha ubandike kiungo.",
        )}
      </p>

      {uploading && (
        <div className="flex items-center gap-3 rounded-xl border border-primary/40 bg-primary/5 p-3 text-sm">
          <Loader2 className="h-4 w-4 animate-spin text-primary" />
          <span className="min-w-0 truncate">
            {t("Inapakia")} <b>{uploading}</b>…
          </span>
        </div>
      )}

      {videos.length > 0 && (
        <ul className="space-y-2">
          {videos.map((v, i) => {
            const thumb = videoThumb(v);
            return (
              <li
                key={v.kind === "link" ? v.url : v.path}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-2.5"
              >
                <div className="relative flex h-14 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black">
                  {thumb ? (
                    <img
                      src={thumb}
                      alt=""
                      className="h-full w-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : v.kind === "upload" ? (
                    <video
                      src={mediaUrl(v.path)}
                      className="h-full w-full object-cover"
                      preload="metadata"
                      muted
                    />
                  ) : (
                    <Film className="h-6 w-6 text-white/70" />
                  )}
                  <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-white">
                    {
                      {
                        upload: t("Faili"),
                        youtube: "YouTube",
                        vimeo: "Vimeo",
                        link: "Link",
                      }[videoSource(v)]
                    }
                  </span>
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <input
                    className={cn(adminInput, "h-9")}
                    value={v.title ?? ""}
                    onChange={(e) => setTitle(i, e.target.value)}
                    placeholder={t("Kichwa cha video (si lazima)")}
                    maxLength={120}
                  />
                  {v.kind === "link" && (
                    <p className="truncate text-xs text-muted-foreground">{v.url}</p>
                  )}
                </div>
                <div className="flex shrink-0 flex-col gap-1 sm:flex-row">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8"
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    aria-label={t("Panda juu")}
                  >
                    <ArrowUp />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8"
                    onClick={() => move(i, 1)}
                    disabled={i === videos.length - 1}
                    aria-label={t("Shuka chini")}
                  >
                    <ArrowDown />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-destructive"
                    onClick={() => onChange(videos.filter((_, k) => k !== i))}
                    aria-label={t("Ondoa video")}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
