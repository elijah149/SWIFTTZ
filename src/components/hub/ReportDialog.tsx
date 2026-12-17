import { useState } from "react";
import { Flag } from "lucide-react";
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { db, dbErrorMessage } from "@/lib/db";
import type { HubReportReason } from "@/lib/db";
import { REPORT_REASONS } from "@/lib/hub";
import { useI18n } from "@/lib/i18n";

export function ReportDialog({
  open,
  onOpenChange,
  userId,
  postId,
  commentId,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  postId?: string | null;
  commentId?: string | null;
}) {
  const { t } = useI18n();
  const [reason, setReason] = useState<HubReportReason>("spam");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!postId && !commentId) return;
    setBusy(true);
    try {
      const { error } = await db.from("hub_reports").insert({
        reporter_id: userId,
        post_id: postId ?? null,
        comment_id: commentId ?? null,
        reason,
        details: details.trim() || null,
      });
      if (error) {
        toast.error(
          /duplicate key|unique/i.test(error.message)
            ? t("Umeshafanya ripoti ya chapisho hili. Msimamizi ataifanyia kazi.")
            : dbErrorMessage(error, t("Imeshindwa kutuma ripoti.")),
        );
        return;
      }
      toast.success(t("Ripoti imetumwa. Asante kwa kutusaidia kuweka jumuiya salama."));
      setDetails("");
      setReason("spam");
      onOpenChange(false);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !busy && onOpenChange(next)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <Flag className="h-5 w-5 text-primary" aria-hidden />
            {t("Ripoti maudhui")}
          </DialogTitle>
          <DialogDescription>
            {t("Msimamizi ataangalia taarifa hii. Ripoti yako haionekani kwa wanafunzi wengine.")}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="report-reason">{t("Sababu")}</Label>
            <Select value={reason} onValueChange={(value) => setReason(value as HubReportReason)}>
              <SelectTrigger id="report-reason">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {REPORT_REASONS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {t(item.label)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="report-details">{t("Maelezo (si lazima)")}</Label>
            <Textarea
              id="report-details"
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              rows={3}
              maxLength={500}
              placeholder={t("Eleza kwa ufupi tatizo uliloliona.")}
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={busy}
          >
            {t("Ghairi")}
          </Button>
          <Button type="button" onClick={() => void submit()} disabled={busy}>
            {busy ? t("Inatuma...") : t("Tuma ripoti")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
