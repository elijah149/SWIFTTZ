import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { db, dbErrorMessage, type TeamUpdateKind } from "@/lib/db";
import { useI18n } from "@/lib/i18n";
import { TEAM_UPDATE_KINDS, TEAM_UPDATE_KIND_LIST } from "@/lib/teams";
import { cn } from "@/lib/utils";

const inputCls =
  "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

/** Staff: post an announcement, event, opportunity or resource to one team. */
export function TeamUpdateDialog({
  open,
  onOpenChange,
  interestId,
  teamName,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  interestId: string;
  teamName: string;
  onSaved: () => void;
}) {
  const { t } = useI18n();
  const [kind, setKind] = useState<TeamUpdateKind>("tangazo");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [eventAt, setEventAt] = useState("");
  const [link, setLink] = useState("");
  const [pinned, setPinned] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setKind("tangazo");
    setTitle("");
    setBody("");
    setEventAt("");
    setLink("");
    setPinned(false);
  }, [open]);

  async function save() {
    if (title.trim().length < 3) return void toast.error(t("Weka kichwa cha tangazo (herufi 3+)."));
    if (!body.trim()) return void toast.error(t("Andika ujumbe wa tangazo."));
    if (link.trim() && !/^https?:\/\//i.test(link.trim()))
      return void toast.error(t("Kiungo kianze na http:// au https://"));
    setSaving(true);
    const { error } = await db.from("team_updates").insert({
      interest_id: interestId,
      kind,
      title: title.trim(),
      body: body.trim(),
      event_at: eventAt ? new Date(eventAt).toISOString() : null,
      link_url: link.trim() || null,
      is_pinned: pinned,
      is_published: true,
    });
    setSaving(false);
    if (error) return void toast.error(dbErrorMessage(error, "Haikuhifadhiwa."));
    toast.success(t("Tangazo limetumwa kwa wanachama wa timu."));
    onOpenChange(false);
    onSaved();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("Tangazo jipya la timu")}</DialogTitle>
          <DialogDescription>
            {t("Wanachama wote wa timu")} {t(teamName)} {t("wataliona.")}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t("Aina")}>
            {TEAM_UPDATE_KIND_LIST.map((k) => {
              const K = TEAM_UPDATE_KINDS[k];
              const I = K.icon;
              return (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={kind === k}
                  onClick={() => setKind(k)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors",
                    kind === k ? K.tone : "border-border text-muted-foreground hover:bg-secondary",
                  )}
                >
                  <I className="h-4 w-4" aria-hidden /> {t(K.label)}
                </button>
              );
            })}
          </div>
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Kichwa")}
            <input
              className={inputCls}
              maxLength={160}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Ujumbe")}
            <textarea
              className={cn(inputCls, "h-auto py-2")}
              rows={5}
              maxLength={4000}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </label>
          {(kind === "tukio" || kind === "fursa") && (
            <label className="grid gap-1.5 text-sm font-medium">
              {kind === "tukio" ? t("Tarehe na saa ya tukio") : t("Mwisho wa kutuma maombi")}
              <input
                type="datetime-local"
                className={inputCls}
                value={eventAt}
                onChange={(e) => setEventAt(e.target.value)}
              />
            </label>
          )}
          <label className="grid gap-1.5 text-sm font-medium">
            {t("Kiungo (si lazima)")}
            <input
              className={inputCls}
              inputMode="url"
              placeholder="https://"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
          </label>
          <label className="flex items-center justify-between gap-3 rounded-xl border border-border p-3 text-sm">
            <span className="font-medium">{t("Bandika juu")}</span>
            <Switch checked={pinned} onCheckedChange={setPinned} />
          </label>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t("Ghairi")}
          </Button>
          <Button disabled={saving} onClick={() => void save()}>
            {saving ? t("Inatuma...") : t("Tuma tangazo")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
