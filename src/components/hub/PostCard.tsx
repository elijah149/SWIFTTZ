import { EyeOff, Flag, Heart, MapPin, MessageCircle, Trash2, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DbImage } from "@/components/site/DbImage";
import { HUB_BUCKET } from "@/lib/db";
import type { HubPostFeedRow } from "@/lib/db";
import { excerpt, projectStatusLabel, projectTone, tagLabel, tagTone } from "@/lib/hub";
import { formatDateTime } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { HubAvatar } from "./HubAvatar";

export function PostCard({
  post,
  liked,
  isAuthor,
  canModerate,
  onOpen,
  onToggleLike,
  onReport,
  onDelete,
  onHide,
}: {
  post: HubPostFeedRow;
  liked: boolean;
  isAuthor: boolean;
  canModerate: boolean;
  onOpen: () => void;
  onToggleLike: () => Promise<void>;
  onReport: () => void;
  onDelete: () => Promise<void>;
  onHide: () => Promise<void>;
}) {
  const { t, language } = useI18n();

  return (
    <Card className={cn(post.status === "hidden" ? "border-amber-500/40" : undefined)}>
      <CardContent className="space-y-3 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <HubAvatar name={post.author_name} src={post.author_avatar} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-medium leading-tight">{post.author_name}</span>
              {isAuthor ? (
                <span className="text-xs text-muted-foreground">({t("wewe")})</span>
              ) : null}
              <span className="text-xs text-muted-foreground">
                · {formatDateTime(post.created_at, language)}
              </span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <Badge variant="outline" className={cn("border", tagTone(post.tag))}>
                {t(tagLabel(post.tag))}
              </Badge>
              {post.board === "tanzania" ? (
                <Badge
                  variant="outline"
                  className="gap-1 border-amber-500/40 text-amber-700 dark:text-amber-300"
                >
                  <MapPin className="h-3 w-3" aria-hidden />
                  {t("Matatizo ya Tanzania")}
                </Badge>
              ) : post.interest_name ? (
                <Badge variant="outline" className="border-border">
                  {t(post.interest_name)}
                </Badge>
              ) : null}
              {post.is_team_project ? (
                <Badge
                  variant="outline"
                  className={cn("gap-1 border", projectTone(post.project_status))}
                >
                  <Users className="h-3 w-3" aria-hidden />
                  {t("Mradi wa Timu")}: {t(projectStatusLabel(post.project_status))}
                </Badge>
              ) : null}
              {post.status === "hidden" ? (
                <Badge
                  variant="outline"
                  className="border-amber-500/50 text-amber-700 dark:text-amber-300"
                >
                  {t("Imefichwa")}
                </Badge>
              ) : null}
            </div>
          </div>
        </div>

        <button type="button" onClick={onOpen} className="block w-full text-left">
          <h3 className="font-display text-lg font-semibold leading-snug hover:text-primary">
            {post.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {excerpt(post.body)}
          </p>
        </button>

        {post.image_path ? (
          <button type="button" onClick={onOpen} className="block w-full" aria-label={post.title}>
            <DbImage
              bucket={HUB_BUCKET}
              path={post.image_path}
              alt={post.title}
              className="aspect-[16/9] max-h-72 w-full"
            />
          </button>
        ) : null}

        <div className="flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
          <Button
            type="button"
            size="sm"
            variant={liked ? "secondary" : "ghost"}
            onClick={() => void onToggleLike()}
            aria-pressed={liked}
          >
            <Heart className={cn(liked ? "fill-primary text-primary" : undefined)} />
            {post.like_count}
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={onOpen}>
            <MessageCircle />
            {post.comment_count} {t("maoni")}
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={onOpen}>
            {t("Fungua")}
          </Button>
          <div className="ml-auto flex items-center gap-1">
            {canModerate || isAuthor ? (
              <ConfirmDialog
                title={t("Ondoa mada?")}
                description={t("Mada pamoja na maoni yake yote itaondolewa kabisa.")}
                confirmLabel={t("Ondoa")}
                onConfirm={onDelete}
                trigger={
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="text-destructive hover:text-destructive"
                    aria-label={t("Ondoa mada")}
                  >
                    <Trash2 />
                    <span className="hidden sm:inline">{t("Ondoa")}</span>
                  </Button>
                }
              />
            ) : null}
            {canModerate && post.status === "visible" ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => void onHide()}
                aria-label={t("Ficha mada")}
              >
                <EyeOff />
                <span className="hidden sm:inline">{t("Ficha")}</span>
              </Button>
            ) : null}
            {!isAuthor ? (
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={onReport}
                aria-label={t("Ripoti mada")}
              >
                <Flag />
              </Button>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
