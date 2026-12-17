import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Flag,
  Heart,
  Loader2,
  MessageCircle,
  Pencil,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DbImage } from "@/components/site/DbImage";
import { HUB_BUCKET, db, dbErrorMessage } from "@/lib/db";
import type {
  HubCommentViewRow,
  HubPostFeedRow,
  HubPostTag,
  HubProjectUpdateViewRow,
  HubTeamRequestViewRow,
} from "@/lib/db";
import {
  POST_TAGS,
  projectStatusLabel,
  projectTone,
  tagLabel,
  tagTone,
  useCooldown,
} from "@/lib/hub";
import { formatDateTime } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { HubAvatar } from "./HubAvatar";
import { ReportDialog } from "./ReportDialog";
import { TeamProjectPanel } from "./TeamProjectPanel";

export function PostDetail({
  post,
  open,
  onOpenChange,
  userId,
  liked,
  onToggleLike,
  canModerate,
  onChanged,
}: {
  post: HubPostFeedRow | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  liked: boolean;
  onToggleLike: () => Promise<void>;
  canModerate: boolean;
  onChanged: () => Promise<void>;
}) {
  const { t, language } = useI18n();
  const postId = post?.id ?? null;
  const isAuthor = post?.author_id === userId;
  const [comments, setComments] = useState<HubCommentViewRow[]>([]);
  const [requests, setRequests] = useState<HubTeamRequestViewRow[]>([]);
  const [updates, setUpdates] = useState<HubProjectUpdateViewRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [body, setBody] = useState("");
  const [replyToId, setReplyToId] = useState<string | null>(null);
  const [replyToName, setReplyToName] = useState("");
  const [busy, setBusy] = useState(false);
  const [reportTarget, setReportTarget] = useState<
    { kind: "post"; id: string } | { kind: "comment"; id: string } | null
  >(null);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editBody, setEditBody] = useState("");
  const [editingPost, setEditingPost] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editBodyPost, setEditBodyPost] = useState("");
  const [editTag, setEditTag] = useState<HubPostTag>("wazo");
  const cooldown = useCooldown(`comment:${userId}:${postId ?? "none"}`, 15);

  const loadDetail = useCallback(async () => {
    if (!postId) return;
    setLoading(true);
    const [commentResult, requestResult, updateResult] = await Promise.all([
      db
        .from("hub_comments_with_author")
        .select("*")
        .eq("post_id", postId)
        .order("created_at", { ascending: true }),
      db
        .from("hub_team_requests_with_author")
        .select("*")
        .eq("post_id", postId)
        .order("created_at", { ascending: true }),
      db
        .from("hub_project_updates_with_author")
        .select("*")
        .eq("post_id", postId)
        .order("created_at", { ascending: true }),
    ]);

    const error = commentResult.error ?? requestResult.error ?? updateResult.error;
    if (error) {
      toast.error(error.message);
    }
    setComments((commentResult.data ?? []) as HubCommentViewRow[]);
    setRequests((requestResult.data ?? []) as HubTeamRequestViewRow[]);
    setUpdates((updateResult.data ?? []) as HubProjectUpdateViewRow[]);
    setLoading(false);
  }, [postId]);

  useEffect(() => {
    if (open && postId) void loadDetail();
  }, [open, postId, loadDetail]);

  useEffect(() => {
    if (!open) {
      setReplyToId(null);
      setBody("");
      setEditingCommentId(null);
      setEditingPost(false);
    }
  }, [open]);

  function startEditPost() {
    if (!post) return;
    setEditTitle(post.title);
    setEditBodyPost(post.body);
    setEditTag(post.tag);
    setEditingPost(true);
  }

  async function savePost() {
    if (!post) return;
    if (editTitle.trim().length < 3 || editBodyPost.trim().length < 3) {
      toast.error(t("Kichwa na maelezo yahitaji herufi 3 au zaidi."));
      return;
    }
    setBusy(true);
    try {
      const { error } = await db
        .from("hub_posts")
        .update({ title: editTitle.trim(), body: editBodyPost.trim(), tag: editTag })
        .eq("id", post.id);
      if (error) {
        toast.error(dbErrorMessage(error, t("Imeshindwa kuhifadhi mada.")));
        return;
      }
      toast.success(t("Mada imehifadhiwa."));
      setEditingPost(false);
      await onChanged();
    } finally {
      setBusy(false);
    }
  }

  async function deletePost() {
    if (!post) return;
    const { error } = await db.from("hub_posts").delete().eq("id", post.id);
    if (error) {
      toast.error(dbErrorMessage(error, t("Imeshindwa kuondoa mada.")));
      return;
    }
    toast.success(t("Mada imeondolewa."));
    onOpenChange(false);
    await onChanged();
  }

  async function submitComment() {
    if (!post) return;
    const clean = body.trim();
    if (clean.length < 1) {
      toast.error(t("Andika maoni kwanza."));
      return;
    }
    if (cooldown.active) {
      toast.error(`${t("Subiri sekunde")} ${cooldown.remaining} ${t("kabla ya kutuma tena.")}`);
      return;
    }
    setBusy(true);
    try {
      const { error } = await db.from("hub_comments").insert({
        post_id: post.id,
        author_id: userId,
        parent_id: replyToId,
        body: clean,
      });
      if (error) {
        toast.error(dbErrorMessage(error, t("Imeshindwa kutuma maoni.")));
        return;
      }
      setBody("");
      setReplyToId(null);
      setReplyToName("");
      cooldown.start();
      await loadDetail();
      await onChanged();
    } finally {
      setBusy(false);
    }
  }

  async function toggleSolution(comment: HubCommentViewRow) {
    const { error } = await db.rpc("hub_toggle_solution", { p_comment_id: comment.id });
    if (error) {
      toast.error(dbErrorMessage(error, t("Imeshindwa kuweka suluhisho.")));
      return;
    }
    toast.success(
      comment.is_solution ? t("Suluhisho limeondolewa.") : t("Maoni yamewekwa kama suluhisho."),
    );
    await loadDetail();
  }

  async function saveComment(comment: HubCommentViewRow) {
    const clean = editBody.trim();
    if (clean.length < 1) {
      toast.error(t("Maoni hayawezi kuwa tupu."));
      return;
    }
    const { error } = await db.from("hub_comments").update({ body: clean }).eq("id", comment.id);
    if (error) {
      toast.error(dbErrorMessage(error, t("Imeshindwa kuhifadhi maoni.")));
      return;
    }
    toast.success(t("Maoni yamehifadhiwa."));
    setEditingCommentId(null);
    setEditBody("");
    await loadDetail();
  }

  async function deleteComment(comment: HubCommentViewRow) {
    const { error } = await db.from("hub_comments").delete().eq("id", comment.id);
    if (error) {
      toast.error(dbErrorMessage(error, t("Imeshindwa kuondoa maoni.")));
      return;
    }
    toast.success(t("Maoni yameondolewa."));
    await loadDetail();
    await onChanged();
  }

  async function refreshAll() {
    await loadDetail();
    await onChanged();
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[92vh] w-[calc(100vw-1rem)] max-w-3xl overflow-y-auto p-0">
          {post ? (
            <>
              <DialogHeader className="border-b border-border px-5 pb-3 pt-5 pr-12">
                <DialogTitle className="font-display text-lg leading-snug">
                  {post.title}
                </DialogTitle>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <Badge variant="outline" className={cn("border", tagTone(post.tag))}>
                    {t(tagLabel(post.tag))}
                  </Badge>
                  {post.board === "tanzania" ? (
                    <Badge variant="outline" className="border-amber-500/40">
                      {t("Matatizo ya Tanzania")}
                    </Badge>
                  ) : post.community_name ? (
                    <Badge variant="outline">{t(post.community_name)}</Badge>
                  ) : null}
                  {post.is_team_project ? (
                    <Badge
                      variant="outline"
                      className={cn("border", projectTone(post.project_status))}
                    >
                      {t("Mradi wa Timu")}: {t(projectStatusLabel(post.project_status))}
                    </Badge>
                  ) : null}
                </div>
              </DialogHeader>

              <div className="space-y-6 px-5 py-5">
                <article className="space-y-3">
                  <div className="flex items-start gap-3">
                    <HubAvatar name={post.author_name} src={post.author_avatar} />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium leading-tight">
                        {post.author_name}
                        {isAuthor ? (
                          <span className="ml-1.5 text-xs text-muted-foreground">
                            ({t("wewe")})
                          </span>
                        ) : null}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDateTime(post.created_at, language)}
                      </p>
                    </div>
                    {isAuthor || canModerate ? (
                      <div className="flex gap-1">
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          aria-label={t("Hariri mada")}
                          onClick={startEditPost}
                        >
                          <Pencil />
                        </Button>
                        <ConfirmDialog
                          title={t("Ondoa mada?")}
                          description={t("Mada pamoja na maoni yake yote itaondolewa kabisa.")}
                          confirmLabel={t("Ondoa")}
                          onConfirm={deletePost}
                          trigger={
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              aria-label={t("Ondoa mada")}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 />
                            </Button>
                          }
                        />
                      </div>
                    ) : null}
                  </div>

                  {editingPost ? (
                    <div className="space-y-3 rounded-lg border border-border p-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="edit-post-title">{t("Kichwa")}</Label>
                        <Input
                          id="edit-post-title"
                          value={editTitle}
                          onChange={(event) => setEditTitle(event.target.value)}
                          maxLength={160}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="edit-post-body">{t("Maelezo")}</Label>
                        <Textarea
                          id="edit-post-body"
                          value={editBodyPost}
                          onChange={(event) => setEditBodyPost(event.target.value)}
                          rows={5}
                          maxLength={8000}
                        />
                      </div>
                      <div className="flex flex-wrap items-end gap-2">
                        <div className="min-w-40 flex-1 space-y-1.5">
                          <Label htmlFor="edit-post-tag">{t("Aina ya mada")}</Label>
                          <Select
                            value={editTag}
                            onValueChange={(value) => setEditTag(value as HubPostTag)}
                          >
                            <SelectTrigger id="edit-post-tag">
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
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="ghost"
                            onClick={() => setEditingPost(false)}
                            disabled={busy}
                          >
                            {t("Ghairi")}
                          </Button>
                          <Button type="button" onClick={() => void savePost()} disabled={busy}>
                            {busy ? t("Inahifadhi...") : t("Hifadhi")}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="whitespace-pre-line leading-relaxed">{post.body}</p>
                      {post.image_path ? (
                        <DbImage
                          bucket={HUB_BUCKET}
                          path={post.image_path}
                          alt={post.title}
                          className="aspect-[16/9] w-full"
                        />
                      ) : null}
                    </>
                  )}

                  <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
                    <Button
                      type="button"
                      size="sm"
                      variant={liked ? "secondary" : "ghost"}
                      onClick={() => void onToggleLike()}
                      aria-pressed={liked}
                    >
                      <Heart className={cn(liked ? "fill-primary text-primary" : undefined)} />
                      {post.like_count} {t("wanapenda")}
                    </Button>
                    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MessageCircle className="h-4 w-4" aria-hidden />
                      {post.comment_count} {t("maoni")}
                    </span>
                    {!isAuthor ? (
                      <Badge variant="outline" className="ml-auto gap-1 border-border">
                        <Flag className="h-3 w-3" aria-hidden />
                        <button
                          type="button"
                          onClick={() => setReportTarget({ kind: "post", id: post.id })}
                          className="hover:text-primary"
                        >
                          {t("Ripoti")}
                        </button>
                      </Badge>
                    ) : null}
                  </div>
                </article>

                <TeamProjectPanel
                  post={post}
                  userId={userId}
                  isAuthor={Boolean(isAuthor)}
                  canModerate={canModerate}
                  requests={requests}
                  updates={updates}
                  onRefresh={refreshAll}
                />

                <section className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">
                      {t("Majadiliano")} ({comments.length})
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {t("Jibu kwa heshima na shiriki maarifa.")}
                    </span>
                  </div>

                  {loading ? (
                    <div className="space-y-3">
                      <Skeleton className="h-20 w-full" />
                      <Skeleton className="h-20 w-full" />
                    </div>
                  ) : comments.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-border bg-secondary/30 p-6 text-center">
                      <MessageCircle
                        className="mx-auto h-6 w-6 text-muted-foreground"
                        aria-hidden
                      />
                      <p className="mt-2 font-medium">{t("Hakuna maoni bado")}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {t("Kuwa wa kwanza kujibu mada hii kwa wazo au suluhisho.")}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <CommentThread
                        comments={comments}
                        parentId={null}
                        depth={0}
                        userId={userId}
                        canModerate={canModerate}
                        isPostAuthor={Boolean(isAuthor)}
                        editingCommentId={editingCommentId}
                        editBody={editBody}
                        onReply={(comment) => {
                          setReplyToId(comment.id);
                          setReplyToName(comment.author_name);
                        }}
                        onReport={(comment) => setReportTarget({ kind: "comment", id: comment.id })}
                        onDelete={deleteComment}
                        onToggleSolution={toggleSolution}
                        onStartEdit={(comment) => {
                          setEditingCommentId(comment.id);
                          setEditBody(comment.body);
                        }}
                        onEditBodyChange={setEditBody}
                        onSaveEdit={saveComment}
                        onCancelEdit={() => {
                          setEditingCommentId(null);
                          setEditBody("");
                        }}
                      />
                    </div>
                  )}

                  <div className="space-y-2 rounded-lg border border-border p-3">
                    {replyToId ? (
                      <div className="flex items-center justify-between gap-2 rounded-md bg-secondary px-2 py-1 text-xs">
                        <span>
                          {t("Unamjibu")} <strong>{replyToName}</strong>
                        </span>
                        <button
                          type="button"
                          className="text-muted-foreground hover:text-foreground"
                          onClick={() => {
                            setReplyToId(null);
                            setReplyToName("");
                          }}
                        >
                          {t("Ghairi")}
                        </button>
                      </div>
                    ) : null}
                    <Label htmlFor="hub-comment-body">{t("Andika maoni au suluhisho")}</Label>
                    <Textarea
                      id="hub-comment-body"
                      value={body}
                      onChange={(event) => setBody(event.target.value)}
                      rows={3}
                      maxLength={4000}
                      placeholder={t("Shiriki wazo lako kwa ufupi na kwa heshima...")}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-muted-foreground">
                        {cooldown.active
                          ? `${t("Subiri sekunde")} ${cooldown.remaining} ${t("kabla ya kutuma tena.")}`
                          : t("Maoni yako yataonekana kwa wanafunzi wote wa jumuiya.")}
                      </p>
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => void submitComment()}
                        disabled={busy || cooldown.active}
                      >
                        {busy ? <Loader2 className="animate-spin" /> : <Send />}
                        {t("Tuma")}
                      </Button>
                    </div>
                  </div>
                </section>
              </div>
            </>
          ) : (
            <div className="p-6 text-sm text-muted-foreground">{t("Mada haipatikani.")}</div>
          )}
        </DialogContent>
      </Dialog>

      <ReportDialog
        open={reportTarget !== null}
        onOpenChange={(next) => {
          if (!next) setReportTarget(null);
        }}
        userId={userId}
        postId={reportTarget?.kind === "post" ? reportTarget.id : null}
        commentId={reportTarget?.kind === "comment" ? reportTarget.id : null}
      />
    </>
  );
}

function CommentThread({
  comments,
  parentId,
  depth,
  userId,
  canModerate,
  isPostAuthor,
  editingCommentId,
  editBody,
  onReply,
  onReport,
  onDelete,
  onToggleSolution,
  onStartEdit,
  onEditBodyChange,
  onSaveEdit,
  onCancelEdit,
}: {
  comments: HubCommentViewRow[];
  parentId: string | null;
  depth: number;
  userId: string;
  canModerate: boolean;
  isPostAuthor: boolean;
  editingCommentId: string | null;
  editBody: string;
  onReply: (comment: HubCommentViewRow) => void;
  onReport: (comment: HubCommentViewRow) => void;
  onDelete: (comment: HubCommentViewRow) => Promise<void>;
  onToggleSolution: (comment: HubCommentViewRow) => Promise<void>;
  onStartEdit: (comment: HubCommentViewRow) => void;
  onEditBodyChange: (value: string) => void;
  onSaveEdit: (comment: HubCommentViewRow) => Promise<void>;
  onCancelEdit: () => void;
}) {
  const { t, language } = useI18n();
  const nodes = comments.filter((comment) => comment.parent_id === parentId);
  if (nodes.length === 0) return null;

  return (
    <div className={depth > 0 ? "space-y-3" : "space-y-4"}>
      {nodes.map((comment) => {
        const mine = comment.author_id === userId;
        const canMark = isPostAuthor || canModerate;
        const editing = editingCommentId === comment.id;
        return (
          <div key={comment.id}>
            <div className="flex items-start gap-3">
              <HubAvatar
                name={comment.author_name}
                src={comment.author_avatar}
                className="h-8 w-8"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium">{comment.author_name}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatDateTime(comment.created_at, language)}
                  </span>
                  {comment.is_solution ? (
                    <Badge
                      variant="outline"
                      className="gap-1 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                    >
                      <CheckCircle2 className="h-3 w-3" aria-hidden />
                      {t("Suluhisho")}
                    </Badge>
                  ) : null}
                  {comment.status === "hidden" ? (
                    <Badge variant="outline" className="border-amber-500/50">
                      {t("Imefichwa")}
                    </Badge>
                  ) : null}
                </div>

                {editing ? (
                  <div className="mt-2 space-y-2">
                    <Textarea
                      value={editBody}
                      onChange={(event) => onEditBodyChange(event.target.value)}
                      rows={3}
                      maxLength={4000}
                    />
                    <div className="flex gap-2">
                      <Button type="button" size="sm" onClick={() => void onSaveEdit(comment)}>
                        {t("Hifadhi")}
                      </Button>
                      <Button type="button" size="sm" variant="ghost" onClick={onCancelEdit}>
                        {t("Ghairi")}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-1 whitespace-pre-line text-sm leading-relaxed">{comment.body}</p>
                )}

                <div className="mt-1.5 flex flex-wrap items-center gap-1">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="h-7 px-2 text-xs"
                    onClick={() => onReply(comment)}
                  >
                    {t("Jibu")}
                  </Button>
                  {canMark ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className={cn(
                        "h-7 px-2 text-xs",
                        comment.is_solution ? "text-emerald-700 dark:text-emerald-300" : undefined,
                      )}
                      onClick={() => void onToggleSolution(comment)}
                    >
                      <Sparkles />
                      {comment.is_solution ? t("Ondoa suluhisho") : t("Weka kama suluhisho")}
                    </Button>
                  ) : null}
                  {mine ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-xs"
                      onClick={() => onStartEdit(comment)}
                    >
                      <Pencil />
                      {t("Hariri")}
                    </Button>
                  ) : null}
                  {mine || canModerate ? (
                    <ConfirmDialog
                      title={t("Ondoa maoni?")}
                      description={t("Maoni haya yataondolewa kabisa.")}
                      confirmLabel={t("Ondoa")}
                      onConfirm={() => onDelete(comment)}
                      trigger={
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2 text-xs text-destructive hover:text-destructive"
                        >
                          <Trash2 />
                          {t("Ondoa")}
                        </Button>
                      }
                    />
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-xs"
                      onClick={() => onReport(comment)}
                    >
                      <Flag />
                      {t("Ripoti")}
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {comment.reply_count > 0 ? (
              <div className={depth < 2 ? "ml-6 border-l border-border pl-3" : "ml-3"}>
                <CommentThread
                  comments={comments}
                  parentId={comment.id}
                  depth={depth + 1}
                  userId={userId}
                  canModerate={canModerate}
                  isPostAuthor={isPostAuthor}
                  editingCommentId={editingCommentId}
                  editBody={editBody}
                  onReply={onReply}
                  onReport={onReport}
                  onDelete={onDelete}
                  onToggleSolution={onToggleSolution}
                  onStartEdit={onStartEdit}
                  onEditBodyChange={onEditBodyChange}
                  onSaveEdit={onSaveEdit}
                  onCancelEdit={onCancelEdit}
                />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
