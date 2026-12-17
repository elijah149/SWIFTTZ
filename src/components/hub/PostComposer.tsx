import { useEffect, useRef, useState } from "react";
import { ImagePlus, Loader2, PenLine, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { HUB_BUCKET, db, dbErrorMessage } from "@/lib/db";
import type { HubBoard, HubPostTag } from "@/lib/db";
import { POST_TAGS, useCooldown } from "@/lib/hub";
import { useI18n } from "@/lib/i18n";
import { uploadImage, validateImageFile } from "@/lib/image-upload";

const COOLDOWN_SECONDS = 30;

export function PostComposer({
  board,
  communityId,
  userId,
  defaultTag,
  defaultTeam,
  onCreated,
}: {
  board: HubBoard;
  communityId?: string | null;
  userId: string;
  defaultTag?: HubPostTag;
  /** Start with "team project" ticked (used on a team's Projects tab). */
  defaultTeam?: boolean;
  onCreated: () => Promise<void> | void;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tag, setTag] = useState<HubPostTag>(defaultTag ?? "wazo");
  const [team, setTeam] = useState(defaultTeam ?? false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const cooldown = useCooldown(`post:${userId}:${board}:${communityId ?? "tz"}`, COOLDOWN_SECONDS);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function pickFile(next: File | null) {
    if (!next) {
      setFile(null);
      return;
    }
    const problem = validateImageFile(next);
    if (problem === "type") {
      toast.error(t("Aina ya faili haikubaliki. Tumia JPG, PNG au WEBP."));
      return;
    }
    if (problem === "size") {
      toast.error(t("Picha ni kubwa mno. Kiwango cha juu ni 5MB."));
      return;
    }
    setFile(next);
  }

  async function submit() {
    const cleanTitle = title.trim();
    const cleanBody = body.trim();
    if (cleanTitle.length < 3) {
      toast.error(t("Kichwa kihitaji herufi 3 au zaidi."));
      return;
    }
    if (cleanBody.length < 3) {
      toast.error(t("Eleza wazo lako kwa herufi 3 au zaidi."));
      return;
    }
    if (cooldown.active) {
      toast.error(`${t("Subiri sekunde")} ${cooldown.remaining} ${t("kabla ya kuchapisha tena.")}`);
      return;
    }

    setBusy(true);
    try {
      let imagePath: string | null = null;
      if (file) imagePath = await uploadImage(HUB_BUCKET, file, userId);

      const { error } = await db.from("hub_posts").insert({
        board,
        community_id: communityId ?? null,
        author_id: userId,
        title: cleanTitle,
        body: cleanBody,
        image_path: imagePath,
        tag,
        is_team_project: team,
      });
      if (error) {
        toast.error(dbErrorMessage(error, t("Imeshindwa kuchapisha mada.")));
        return;
      }

      toast.success(t("Mada yako imechapishwa."));
      setTitle("");
      setBody("");
      setTag(defaultTag ?? "wazo");
      setTeam(defaultTeam ?? false);
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
      setOpen(false);
      cooldown.start();
      await onCreated();
    } catch (error) {
      toast.error(dbErrorMessage(error, t("Imeshindwa kupakia picha au kuchapisha mada.")));
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <PenLine className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="font-medium">{t("Una wazo, swali au tatizo la kushiriki?")}</p>
              <p className="text-sm text-muted-foreground">
                {t("Anzisha mada na wanafunzi wenzako wachangie.")}
              </p>
            </div>
          </div>
          <Button type="button" onClick={() => setOpen(true)}>
            <Plus />
            {t("Anzisha mada")}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 font-display text-lg">
          <PenLine className="h-5 w-5 text-primary" aria-hidden />
          {board === "tanzania" ? t("Weka tatizo la Kitanzania") : t("Anzisha mada mpya")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="hub-post-title">{t("Kichwa")}</Label>
          <Input
            id="hub-post-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={160}
            placeholder={
              board === "tanzania"
                ? t("Mfano: Umeme haufiki vijijini wakati wa mvua")
                : t("Mfano: Msaada wa sensor ya joto kwa Arduino")
            }
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="hub-post-body">{t("Maelezo")}</Label>
          <Textarea
            id="hub-post-body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows={5}
            maxLength={8000}
            placeholder={t("Eleza wazo, swali au tatizo lako kwa undani...")}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="hub-post-tag">{t("Aina ya mada")}</Label>
            <Select value={tag} onValueChange={(value) => setTag(value as HubPostTag)}>
              <SelectTrigger id="hub-post-tag">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {POST_TAGS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {t(item.label)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hub-post-image">{t("Picha (si lazima)")}</Label>
            {file ? (
              <div className="flex items-center gap-2 rounded-md border border-border bg-secondary/50 p-2">
                {preview ? (
                  <img
                    src={preview}
                    alt={t("Hakiki ya picha")}
                    className="h-10 w-14 rounded object-cover"
                  />
                ) : null}
                <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
                  {file.name}
                </span>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  aria-label={t("Ondoa picha")}
                  onClick={() => pickFile(null)}
                >
                  <X />
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                variant="outline"
                className="w-full justify-start"
                onClick={() => inputRef.current?.click()}
              >
                <ImagePlus />
                {t("Chagua picha")}
              </Button>
            )}
            <input
              ref={inputRef}
              id="hub-post-image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => pickFile(event.target.files?.[0] ?? null)}
            />
          </div>
        </div>

        {board === "tanzania" ? (
          <label className="flex items-start gap-3 rounded-lg border border-border bg-secondary/40 p-3 text-sm">
            <Checkbox
              checked={team}
              onCheckedChange={(checked) => setTeam(checked === true)}
              className="mt-0.5"
            />
            <span>
              <span className="font-medium">{t("Fanya hii kuwa Mradi wa Timu")}</span>
              <span className="mt-0.5 block text-muted-foreground">
                {t("Wanafunzi wataweza kuomba kujiunga na mradi na kuongeza taarifa.")}
              </span>
            </span>
          </label>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            {cooldown.active
              ? `${t("Subiri sekunde")} ${cooldown.remaining} ${t("kabla ya kuchapisha tena.")}`
              : t("Tafadhali heshimu wengine na usichapishe spam.")}
          </p>
          <div className="flex gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={busy}>
              {t("Ghairi")}
            </Button>
            <Button type="button" onClick={() => void submit()} disabled={busy || cooldown.active}>
              {busy ? (
                <>
                  <Loader2 className="animate-spin" />
                  {t("Inachapisha...")}
                </>
              ) : (
                t("Chapisha")
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
