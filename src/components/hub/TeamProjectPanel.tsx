import { useState } from "react";
import { Check, CheckCircle2, Clock, Loader2, Plus, Users, X } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import type {
  HubPostFeedRow,
  HubProjectStatus,
  HubProjectUpdateViewRow,
  HubTeamRequestViewRow,
} from "@/lib/db";
import { PROJECT_STATUSES, projectStatusLabel, projectTone } from "@/lib/hub";
import { formatDateTime } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { HubAvatar } from "./HubAvatar";

export function TeamProjectPanel({
  post,
  userId,
  isAuthor,
  canModerate,
  requests,
  updates,
  onRefresh,
}: {
  post: HubPostFeedRow;
  userId: string;
  isAuthor: boolean;
  canModerate: boolean;
  requests: HubTeamRequestViewRow[];
  updates: HubProjectUpdateViewRow[];
  onRefresh: () => Promise<void>;
}) {
  const { t, language } = useI18n();
  const [joinMessage, setJoinMessage] = useState("");
  const [updateBody, setUpdateBody] = useState("");
  const [updateStatus, setUpdateStatus] = useState<"" | HubProjectStatus>("");
  const [busy, setBusy] = useState<string | null>(null);

  const myRequest = requests.find((row) => row.user_id === userId);
  const approved = requests.filter((row) => row.status === "approved");
  const pending = requests.filter((row) => row.status === "pending");
  const canUpdate = isAuthor || canModerate || myRequest?.status === "approved";

  async function requestJoin() {
    setBusy("join");
    try {
      const { error } = await db.from("hub_team_requests").insert({
        post_id: post.id,
        user_id: userId,
        message: joinMessage.trim() || null,
      });
      if (error) {
        toast.error(
          /duplicate key|unique/i.test(error.message)
            ? t("Umeshafanya ombi la kujiunga na mradi huu.")
            : dbErrorMessage(error, t("Imeshindwa kutuma ombi.")),
        );
        return;
      }
      toast.success(t("Ombi lako limetumwa. Mwandishi wa mradi atalijibu."));
      setJoinMessage("");
      await onRefresh();
    } finally {
      setBusy(null);
    }
  }

  async function respond(requestId: string, status: "approved" | "declined") {
    setBusy(requestId);
    try {
      const { error } = await db.from("hub_team_requests").update({ status }).eq("id", requestId);
      if (error) {
        toast.error(dbErrorMessage(error, t("Imeshindwa kujibu ombi.")));
        return;
      }
      toast.success(status === "approved" ? t("Ombi limekubaliwa.") : t("Ombi limekataliwa."));
      await onRefresh();
    } finally {
      setBusy(null);
    }
  }

  async function addUpdate() {
    const clean = updateBody.trim();
    if (clean.length < 3) {
      toast.error(t("Eleza taarifa ya mradi kwa herufi 3 au zaidi."));
      return;
    }
    setBusy("update");
    try {
      const { error } = await db.from("hub_project_updates").insert({
        post_id: post.id,
        author_id: userId,
        body: clean,
        status: updateStatus === "" ? null : updateStatus,
      });
      if (error) {
        toast.error(dbErrorMessage(error, t("Imeshindwa kuongeza taarifa.")));
        return;
      }
      toast.success(t("Taarifa ya mradi imeongezwa."));
      setUpdateBody("");
      setUpdateStatus("");
      await onRefresh();
    } finally {
      setBusy(null);
    }
  }

  async function changeStatus(status: HubProjectStatus) {
    setBusy("status");
    try {
      const { error } = await db
        .from("hub_posts")
        .update({ project_status: status })
        .eq("id", post.id);
      if (error) {
        toast.error(dbErrorMessage(error, t("Imeshindwa kubadilisha hali ya mradi.")));
        return;
      }
      toast.success(t("Hali ya mradi imebadilishwa."));
      await onRefresh();
    } finally {
      setBusy(null);
    }
  }

  async function makeTeamProject() {
    setBusy("convert");
    try {
      const { error } = await db
        .from("hub_posts")
        .update({ is_team_project: true })
        .eq("id", post.id);
      if (error) {
        toast.error(dbErrorMessage(error, t("Imeshindwa kufanya hii kuwa mradi wa timu.")));
        return;
      }
      toast.success(t("Sasa hii ni Mradi wa Timu."));
      await onRefresh();
    } finally {
      setBusy(null);
    }
  }

  if (!post.is_team_project) {
    return isAuthor ? (
      <Card className="border-dashed">
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div>
            <p className="font-medium">{t("Tafuta wanafunzi wa kushirikiana nao")}</p>
            <p className="text-sm text-muted-foreground">
              {t("Fanya tatizo hili kuwa Mradi wa Timu ili wanafunzi waombe kujiunga.")}
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={() => void makeTeamProject()}
            disabled={busy === "convert"}
          >
            {busy === "convert" ? <Loader2 className="animate-spin" /> : <Users />}
            {t("Fanya Mradi wa Timu")}
          </Button>
        </CardContent>
      </Card>
    ) : null;
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <Users className="h-5 w-5 text-primary" aria-hidden />
              {t("Mradi wa Timu")}
            </CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              {approved.length} {t("wanachama wa timu")} · {pending.length} {t("maombi yanasubiri")}
            </p>
          </div>
          <Badge variant="outline" className={cn("border", projectTone(post.project_status))}>
            {t(projectStatusLabel(post.project_status))}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        {isAuthor || canModerate ? (
          <div className="flex flex-wrap items-end gap-2">
            <div className="min-w-40 flex-1 space-y-1.5">
              <Label htmlFor="hub-project-status">{t("Hali ya mradi")}</Label>
              <Select
                value={post.project_status}
                onValueChange={(value) => void changeStatus(value as HubProjectStatus)}
                disabled={busy === "status"}
              >
                <SelectTrigger id="hub-project-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PROJECT_STATUSES.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      {t(status.label)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        ) : null}

        {isAuthor || canModerate ? (
          <section>
            <h4 className="text-sm font-semibold">{t("Maombi ya kujiunga")}</h4>
            {pending.length === 0 ? (
              <p className="mt-1 text-sm text-muted-foreground">
                {t("Hakuna maombi mapya bado. Wanafunzi wataomba kujiunga na mradi wako.")}
              </p>
            ) : (
              <ul className="mt-2 space-y-2">
                {pending.map((request) => (
                  <li
                    key={request.id}
                    className="flex flex-wrap items-center gap-3 rounded-lg border border-border p-3"
                  >
                    <HubAvatar
                      name={request.user_name}
                      src={request.user_avatar}
                      className="h-8 w-8"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{request.user_name}</p>
                      {request.message ? (
                        <p className="text-xs text-muted-foreground">{request.message}</p>
                      ) : null}
                    </div>
                    <div className="flex gap-1.5">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => void respond(request.id, "approved")}
                        disabled={busy !== null}
                      >
                        <Check />
                        {t("Kubali")}
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => void respond(request.id, "declined")}
                        disabled={busy !== null}
                      >
                        <X />
                        {t("Kataa")}
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : null}

        {!isAuthor && !canModerate ? (
          <section className="rounded-lg border border-border bg-secondary/40 p-3">
            {myRequest?.status === "approved" ? (
              <p className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" aria-hidden />
                {t("Wewe ni mwanachama wa timu hii. Unaweza kuongeza taarifa za mradi.")}
              </p>
            ) : myRequest?.status === "pending" ? (
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" aria-hidden />
                {t("Ombi lako la kujiunga linachunguzwa na mwandishi wa mradi.")}
              </p>
            ) : myRequest?.status === "declined" ? (
              <p className="text-sm text-muted-foreground">
                {t("Ombi lako la kujiunga halijakubaliwa.")}
              </p>
            ) : (
              <div className="space-y-2">
                <p className="text-sm font-medium">{t("Jiunge na timu hii")}</p>
                <Textarea
                  value={joinMessage}
                  onChange={(event) => setJoinMessage(event.target.value)}
                  rows={2}
                  maxLength={400}
                  placeholder={t("Eleza ujuzi wako au jinsi unavyotaka kuchangia...")}
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={() => void requestJoin()}
                  disabled={busy === "join"}
                >
                  {busy === "join" ? <Loader2 className="animate-spin" /> : <Plus />}
                  {t("Omba kujiunga")}
                </Button>
              </div>
            )}
          </section>
        ) : null}

        <section>
          <h4 className="text-sm font-semibold">{t("Timu")}</h4>
          {approved.length === 0 ? (
            <p className="mt-1 text-sm text-muted-foreground">
              {t("Bado hakuna wanachama waliokubaliwa.")}
            </p>
          ) : (
            <ul className="mt-2 flex flex-wrap gap-2">
              {approved.map((member) => (
                <li
                  key={member.id}
                  className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3"
                >
                  <HubAvatar name={member.user_name} src={member.user_avatar} className="h-7 w-7" />
                  <span className="text-sm">{member.user_name}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h4 className="text-sm font-semibold">{t("Taarifa za maendeleo")}</h4>
          {updates.length === 0 ? (
            <p className="mt-1 text-sm text-muted-foreground">
              {t("Hakuna taarifa bado. Ongeza maendeleo ya kwanza ya mradi.")}
            </p>
          ) : (
            <ol className="mt-3 space-y-3 border-l border-border pl-4">
              {updates.map((update) => (
                <li key={update.id} className="relative">
                  <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary" />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium">{update.author_name}</span>
                    {update.status ? (
                      <Badge variant="outline" className={cn("border", projectTone(update.status))}>
                        {t(projectStatusLabel(update.status))}
                      </Badge>
                    ) : null}
                    <span className="text-xs text-muted-foreground">
                      {formatDateTime(update.created_at, language)}
                    </span>
                  </div>
                  <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">
                    {update.body}
                  </p>
                </li>
              ))}
            </ol>
          )}

          {canUpdate ? (
            <div className="mt-4 space-y-2">
              <Textarea
                value={updateBody}
                onChange={(event) => setUpdateBody(event.target.value)}
                rows={3}
                maxLength={4000}
                placeholder={t("Eleza maendeleo mapya ya mradi...")}
              />
              <div className="flex flex-wrap items-center gap-2">
                <Select
                  value={updateStatus === "" ? "none" : updateStatus}
                  onValueChange={(value) =>
                    setUpdateStatus(value === "none" ? "" : (value as HubProjectStatus))
                  }
                >
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder={t("Hali (si lazima)")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">{t("Bila kubadilisha hali")}</SelectItem>
                    {PROJECT_STATUSES.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {t(status.label)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => void addUpdate()}
                  disabled={busy === "update"}
                >
                  {busy === "update" ? <Loader2 className="animate-spin" /> : <Plus />}
                  {t("Ongeza taarifa")}
                </Button>
              </div>
            </div>
          ) : null}
        </section>
      </CardContent>
    </Card>
  );
}
