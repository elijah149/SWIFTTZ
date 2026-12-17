import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Ban,
  Eye,
  EyeOff,
  MessageSquare,
  MessagesSquare,
  MicOff,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  VolumeX,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import {
  AdminPageHeader,
  EmptyState,
  Field,
  SetupNotice,
  StatusBadge,
  TableLoading,
} from "@/components/admin/AdminUI";
import { useAuth } from "@/lib/auth";
import { db } from "@/lib/db";
import type {
  CommentRow,
  DiscussionRow,
  ModerationStatus,
  RestrictionKind,
  RestrictionRow,
} from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/admin/moderation")({
  component: AdminModerationPage,
});

type PersonMap = Map<string, { name: string; email: string }>;
type PersonOption = { id: string; full_name: string | null; email: string | null };

export function AdminModerationPage() {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const [discussions, setDiscussions] = useState<DiscussionRow[]>([]);
  const [comments, setComments] = useState<CommentRow[]>([]);
  const [restrictions, setRestrictions] = useState<RestrictionRow[]>([]);
  const [people, setPeople] = useState<PersonMap>(new Map());
  const [profiles, setProfiles] = useState<PersonOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [setupMissing, setSetupMissing] = useState(false);
  const [query, setQuery] = useState("");
  const [restrictOpen, setRestrictOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const [discussionResult, commentResult, restrictionResult, profileResult] = await Promise.all([
      db.from("discussions").select("*").order("created_at", { ascending: false }),
      db.from("discussion_comments").select("*").order("created_at", { ascending: false }),
      db.from("hub_restrictions").select("*").order("created_at", { ascending: false }),
      db.from("profiles").select("id, full_name, email"),
    ]);

    const errors = [
      discussionResult.error,
      commentResult.error,
      restrictionResult.error,
      profileResult.error,
    ].filter((error) => error !== null);
    const missing = errors.some((error) =>
      /does not exist|42703|PGRST20[45]|schema cache/i.test(error?.message ?? ""),
    );
    setSetupMissing(missing);
    if (errors.length > 0 && !missing) {
      toast.error(errors[0]?.message ?? t("Imeshindwa kupakia data."));
    }

    const profileRows = (profileResult.data ?? []) as PersonOption[];
    const map: PersonMap = new Map(
      profileRows.map((profile) => [
        profile.id,
        {
          name: profile.full_name?.trim() || profile.email || profile.id.slice(0, 8),
          email: profile.email ?? "",
        },
      ]),
    );
    setPeople(map);
    setProfiles(profileRows);
    setDiscussions((discussionResult.data ?? []) as DiscussionRow[]);
    setComments((commentResult.data ?? []) as CommentRow[]);
    setRestrictions((restrictionResult.data ?? []) as RestrictionRow[]);
    setLoading(false);
  }, [t]);

  useEffect(() => {
    void load();
  }, [load]);

  const personName = (id: string) => people.get(id)?.name ?? id.slice(0, 8);
  const personEmail = (id: string) => people.get(id)?.email ?? "";

  const needle = query.trim().toLowerCase();
  const visibleDiscussions = useMemo(
    () =>
      discussions.filter(
        (row) =>
          !needle ||
          row.title.toLowerCase().includes(needle) ||
          (row.body ?? "").toLowerCase().includes(needle) ||
          personName(row.author_id).toLowerCase().includes(needle),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [discussions, needle, people],
  );
  const visibleComments = useMemo(
    () =>
      comments.filter(
        (row) =>
          !needle ||
          row.body.toLowerCase().includes(needle) ||
          personName(row.author_id).toLowerCase().includes(needle),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [comments, needle, people],
  );

  const activeRestrictions = restrictions.filter((row) => row.revoked_at === null);

  const setDiscussionStatus = async (row: DiscussionRow, status: ModerationStatus) => {
    const { error } = await db.from("discussions").update({ status }).eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(
      status === "hidden" ? t("Majadiliano yamefichwa.") : t("Majadiliano yameonekana tena."),
    );
    await load();
  };

  const setCommentStatus = async (row: CommentRow, status: ModerationStatus) => {
    const { error } = await db.from("discussion_comments").update({ status }).eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(status === "hidden" ? t("Maoni yamefichwa.") : t("Maoni yameonekana tena."));
    await load();
  };

  const removeDiscussion = async (row: DiscussionRow) => {
    const { error } = await db.from("discussions").delete().eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(t("Majadiliano yameondolewa."));
    await load();
  };

  const removeComment = async (row: CommentRow) => {
    const { error } = await db.from("discussion_comments").delete().eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(t("Maoni yameondolewa."));
    await load();
  };

  const revokeRestriction = async (row: RestrictionRow) => {
    const { error } = await db
      .from("hub_restrictions")
      .update({ revoked_at: new Date().toISOString() })
      .eq("id", row.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(t("Kizuizi kimeondolewa."));
    await load();
  };

  const addRestriction = async (input: {
    userId: string;
    kind: RestrictionKind;
    reason: string;
    expiresAt: string;
  }) => {
    const { error } = await db.from("hub_restrictions").insert({
      user_id: input.userId,
      kind: input.kind,
      reason: input.reason.trim() || null,
      expires_at: input.expiresAt ? new Date(input.expiresAt).toISOString() : null,
      created_by: user?.id ?? null,
    });
    if (error) {
      toast.error(
        /duplicate key|unique/i.test(error.message)
          ? t("Mtumiaji huyu tayari ana kizuizi cha aina hii.")
          : error.message,
      );
      return;
    }
    toast.success(t("Kizuizi kimewekwa."));
    setRestrictOpen(false);
    await load();
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Udhibiti wa Jamii")}
        description={t(
          "Ficha au ondoa majadiliano na maoni, na weka vikwazo kwa wanafunzi kwenye jumuiya.",
        )}
        action={
          <>
            <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
              <RefreshCw className={loading ? "animate-spin" : undefined} />
              {t("Sasisha")}
            </Button>
            <Button size="sm" onClick={() => setRestrictOpen(true)}>
              <Plus />
              {t("Weka kizuizi")}
            </Button>
          </>
        }
      />

      {setupMissing ? (
        <SetupNotice
          text={t(
            "Majedwali ya jamii hayajapatikana. Endesha db/admin-and-projects.sql kwenye Supabase SQL Editor kisha sasisha.",
          )}
        />
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Tafuta mada, maoni au mwanafunzi...")}
            aria-label={t("Tafuta maudhui ya jamii")}
            className="pl-9"
          />
        </div>
        <Badge variant="outline" className="h-9 px-3 text-xs">
          {activeRestrictions.length} {t("vikwazo hai")}
        </Badge>
      </div>

      <Tabs defaultValue="discussions">
        <TabsList>
          <TabsTrigger value="discussions">
            <MessagesSquare className="mr-1.5 h-4 w-4" />
            {t("Majadiliano")} ({discussions.length})
          </TabsTrigger>
          <TabsTrigger value="comments">
            <MessageSquare className="mr-1.5 h-4 w-4" />
            {t("Maoni")} ({comments.length})
          </TabsTrigger>
          <TabsTrigger value="restrictions">
            <ShieldCheck className="mr-1.5 h-4 w-4" />
            {t("Vikwazo")} ({activeRestrictions.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="discussions" className="mt-4">
          {loading ? (
            <TableLoading rows={4} columns={4} />
          ) : visibleDiscussions.length === 0 ? (
            <EmptyState
              title={t("Hakuna majadiliano")}
              text={t("Majadiliano ya wanafunzi yataonekana hapa yakianza.")}
              icon={<MessagesSquare className="h-6 w-6" />}
            />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("Mada")}</TableHead>
                    <TableHead>{t("Mwandishi")}</TableHead>
                    <TableHead>{t("Hali")}</TableHead>
                    <TableHead>{t("Imeundwa")}</TableHead>
                    <TableHead className="text-right">{t("Vitendo")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visibleDiscussions.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="max-w-[320px]">
                        <p className="truncate font-medium">{row.title}</p>
                        <p className="line-clamp-2 text-xs text-muted-foreground">{row.body}</p>
                      </TableCell>
                      <TableCell className="text-sm">
                        <p className="font-medium">{personName(row.author_id)}</p>
                        <p className="text-xs text-muted-foreground">
                          {personEmail(row.author_id)}
                        </p>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={row.status} />
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatDateTime(row.created_at, language)}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          <ConfirmDialog
                            title={
                              row.status === "visible"
                                ? t("Ficha majadiliano?")
                                : t("Onyesha majadiliano?")
                            }
                            description={
                              row.status === "visible"
                                ? t("Yataondolewa kwenye jumuiya hadi utakapoyaonyesha tena.")
                                : t("Yataonekana kwa wanafunzi kwenye jumuiya.")
                            }
                            confirmLabel={row.status === "visible" ? t("Ficha") : t("Onyesha")}
                            destructive={row.status === "visible"}
                            onConfirm={() =>
                              setDiscussionStatus(
                                row,
                                row.status === "visible" ? "hidden" : "visible",
                              )
                            }
                            trigger={
                              <Button type="button" size="sm" variant="outline">
                                {row.status === "visible" ? <EyeOff /> : <Eye />}
                                {row.status === "visible" ? t("Ficha") : t("Onyesha")}
                              </Button>
                            }
                          />
                          <ConfirmDialog
                            title={t("Ondoa majadiliano?")}
                            description={t(
                              "Majadiliano pamoja na maoni yake yote yataondolewa kabisa.",
                            )}
                            confirmLabel={t("Ondoa")}
                            onConfirm={() => removeDiscussion(row)}
                            trigger={
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 />
                                {t("Ondoa")}
                              </Button>
                            }
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        <TabsContent value="comments" className="mt-4">
          {loading ? (
            <TableLoading rows={4} columns={4} />
          ) : visibleComments.length === 0 ? (
            <EmptyState
              title={t("Hakuna maoni")}
              text={t("Maoni ya wanafunzi yataonekana hapa yakianza.")}
              icon={<MessageSquare className="h-6 w-6" />}
            />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("Maoni")}</TableHead>
                    <TableHead>{t("Mwandishi")}</TableHead>
                    <TableHead>{t("Hali")}</TableHead>
                    <TableHead>{t("Imeundwa")}</TableHead>
                    <TableHead className="text-right">{t("Vitendo")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visibleComments.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="max-w-[420px]">
                        <p className="line-clamp-3 text-sm">{row.body}</p>
                      </TableCell>
                      <TableCell className="text-sm">
                        <p className="font-medium">{personName(row.author_id)}</p>
                        <p className="text-xs text-muted-foreground">
                          {personEmail(row.author_id)}
                        </p>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={row.status} />
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatDateTime(row.created_at, language)}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          <ConfirmDialog
                            title={
                              row.status === "visible" ? t("Ficha maoni?") : t("Onyesha maoni?")
                            }
                            description={
                              row.status === "visible"
                                ? t("Maoni yataondolewa kwenye jumuiya hadi utakapoyaonyesha tena.")
                                : t("Maoni yataonekana kwa wanafunzi kwenye jumuiya.")
                            }
                            confirmLabel={row.status === "visible" ? t("Ficha") : t("Onyesha")}
                            destructive={row.status === "visible"}
                            onConfirm={() =>
                              setCommentStatus(row, row.status === "visible" ? "hidden" : "visible")
                            }
                            trigger={
                              <Button type="button" size="sm" variant="outline">
                                {row.status === "visible" ? <EyeOff /> : <Eye />}
                                {row.status === "visible" ? t("Ficha") : t("Onyesha")}
                              </Button>
                            }
                          />
                          <ConfirmDialog
                            title={t("Ondoa maoni?")}
                            description={t("Maoni haya yataondolewa kabisa.")}
                            confirmLabel={t("Ondoa")}
                            onConfirm={() => removeComment(row)}
                            trigger={
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 />
                                {t("Ondoa")}
                              </Button>
                            }
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        <TabsContent value="restrictions" className="mt-4">
          {loading ? (
            <TableLoading rows={3} columns={5} />
          ) : activeRestrictions.length === 0 ? (
            <EmptyState
              title={t("Hakuna vikwazo hai")}
              text={t("Weka kizuizi cha kunyamazisha au kufungia mwanafunzi kwenye jumuiya.")}
              icon={<ShieldCheck className="h-6 w-6" />}
              action={
                <Button onClick={() => setRestrictOpen(true)}>
                  <Plus />
                  {t("Weka kizuizi")}
                </Button>
              }
            />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("Mwanafunzi")}</TableHead>
                    <TableHead>{t("Aina")}</TableHead>
                    <TableHead>{t("Sababu")}</TableHead>
                    <TableHead>{t("Inaisha")}</TableHead>
                    <TableHead className="text-right">{t("Vitendo")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeRestrictions.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>
                        <p className="font-medium">{personName(row.user_id)}</p>
                        <p className="text-xs text-muted-foreground">{personEmail(row.user_id)}</p>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={row.kind} />
                      </TableCell>
                      <TableCell className="max-w-[260px] text-sm text-muted-foreground">
                        {row.reason ?? "—"}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {row.expires_at
                          ? formatDateTime(row.expires_at, language)
                          : t("Bila kikomo")}
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end">
                          <ConfirmDialog
                            title={t("Ondoa kizuizi?")}
                            description={`${personName(row.user_id)} ${t(
                              "ataweza kuandika kwenye jumuiya tena.",
                            )}`}
                            confirmLabel={t("Ondoa kizuizi")}
                            destructive={false}
                            onConfirm={() => revokeRestriction(row)}
                            trigger={
                              <Button type="button" size="sm" variant="outline">
                                <MicOff />
                                {t("Ondoa kizuizi")}
                              </Button>
                            }
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>
      </Tabs>

      <RestrictionDialog
        open={restrictOpen}
        onOpenChange={setRestrictOpen}
        profiles={profiles}
        active={activeRestrictions}
        onSubmit={addRestriction}
      />
    </div>
  );
}

function RestrictionDialog({
  open,
  onOpenChange,
  profiles,
  active,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profiles: PersonOption[];
  active: RestrictionRow[];
  onSubmit: (input: {
    userId: string;
    kind: RestrictionKind;
    reason: string;
    expiresAt: string;
  }) => Promise<void>;
}) {
  const { t } = useI18n();
  const [userId, setUserId] = useState("");
  const [kind, setKind] = useState<RestrictionKind>("mute");
  const [reason, setReason] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [busy, setBusy] = useState(false);

  const blocked = useMemo(
    () => new Set(active.map((row) => `${row.user_id}:${row.kind}`)),
    [active],
  );

  const options = profiles.filter((profile) => !blocked.has(`${profile.id}:${kind}`));

  return (
    <Dialog open={open} onOpenChange={(next) => !busy && onOpenChange(next)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">{t("Weka kizuizi")}</DialogTitle>
          <DialogDescription>
            {t(
              "Kunyamazisha kunazuia kuandika kwa muda; kufungia kunazuia kuandika bila kikomo hadi kizuizi kiondolewe.",
            )}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!userId) {
              toast.error(t("Chagua mwanafunzi."));
              return;
            }
            setBusy(true);
            void onSubmit({ userId, kind, reason, expiresAt }).finally(() => setBusy(false));
          }}
        >
          <Field label={t("Mwanafunzi")} htmlFor="restrict-user">
            <Select value={userId} onValueChange={setUserId}>
              <SelectTrigger id="restrict-user">
                <SelectValue placeholder={t("Chagua mwanafunzi")} />
              </SelectTrigger>
              <SelectContent>
                {options.map((profile) => (
                  <SelectItem key={profile.id} value={profile.id}>
                    {profile.full_name?.trim() || profile.email || profile.id.slice(0, 8)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("Aina ya kizuizi")} htmlFor="restrict-kind">
              <Select value={kind} onValueChange={(value) => setKind(value as RestrictionKind)}>
                <SelectTrigger id="restrict-kind">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mute">
                    <span className="flex items-center gap-2">
                      <VolumeX className="h-4 w-4" />
                      {t("Kunyamazisha")}
                    </span>
                  </SelectItem>
                  <SelectItem value="ban">
                    <span className="flex items-center gap-2">
                      <Ban className="h-4 w-4" />
                      {t("Kufungia")}
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label={t("Inaisha (si lazima)")} htmlFor="restrict-expiry">
              <Input
                id="restrict-expiry"
                type="datetime-local"
                value={expiresAt}
                onChange={(event) => setExpiresAt(event.target.value)}
              />
            </Field>
          </div>

          <Field label={t("Sababu")} htmlFor="restrict-reason">
            <Textarea
              id="restrict-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              rows={3}
              placeholder={t("Eleza sababu kwa ufupi.")}
            />
          </Field>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={busy}
            >
              {t("Ghairi")}
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? t("Inahifadhi...") : t("Weka kizuizi")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
