import { Bell, CheckCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { HubNotificationViewRow } from "@/lib/db";
import { notificationLabel } from "@/lib/hub";
import { formatDateTime } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { HubAvatar } from "./HubAvatar";

export function NotificationsPanel({
  notifications,
  busy,
  onMarkRead,
  onMarkAll,
  onOpen,
}: {
  notifications: HubNotificationViewRow[];
  busy: boolean;
  onMarkRead: (id: string) => Promise<void>;
  onMarkAll: () => Promise<void>;
  onOpen: (postId: string) => void;
}) {
  const { t, language } = useI18n();
  const unread = notifications.filter((item) => !item.read_at).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-semibold">{t("Taarifa zako")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {unread > 0
              ? `${unread} ${t("taarifa mpya hazijasomwa")}`
              : t("Taarifa zote zimesomwa.")}
          </p>
        </div>
        {unread > 0 ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => void onMarkAll()}
            disabled={busy}
          >
            <CheckCheck />
            {t("Soma zote")}
          </Button>
        ) : null}
      </div>

      {notifications.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="py-10 text-center">
            <Bell className="mx-auto h-7 w-7 text-muted-foreground" aria-hidden />
            <p className="mt-3 font-medium">{t("Hakuna taarifa bado")}</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
              {t("Ukipata majibu, maombi ya timu au taarifa za mradi, zitaonekana hapa.")}
            </p>
          </CardContent>
        </Card>
      ) : (
        <ul className="space-y-2">
          {notifications.map((item) => (
            <li key={item.id}>
              <Card
                className={cn(
                  "transition-colors",
                  !item.read_at ? "border-primary/40 bg-primary/5" : undefined,
                )}
              >
                <CardContent className="flex items-start gap-3 p-4">
                  <HubAvatar name={item.actor_name} src={item.actor_avatar} className="h-9 w-9" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className="text-[11px]">
                        {t(notificationLabel(item.kind))}
                      </Badge>
                      {!item.read_at ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
                      <span className="text-xs text-muted-foreground">
                        {formatDateTime(item.created_at, language)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed">{item.body}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {item.post_id ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            if (!item.read_at) void onMarkRead(item.id);
                            onOpen(item.post_id ?? "");
                          }}
                        >
                          {t("Fungua mada")}
                        </Button>
                      ) : null}
                      {!item.read_at ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => void onMarkRead(item.id)}
                          disabled={busy}
                        >
                          {t("Weka kama imesomwa")}
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
