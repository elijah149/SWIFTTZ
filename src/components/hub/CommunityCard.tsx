import { useState } from "react";
import { ArrowRight, Check, LogOut, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useI18n } from "@/lib/i18n";
import { interestIcon } from "@/lib/hub";
import type { HubCommunityStatRow } from "@/lib/db";
import { cn } from "@/lib/utils";

export function CommunityCard({
  community,
  joined,
  busy,
  onJoin,
  onLeave,
  onOpen,
}: {
  community: HubCommunityStatRow;
  joined: boolean;
  busy: boolean;
  onJoin: () => Promise<void>;
  onLeave: () => Promise<void>;
  onOpen: () => void;
}) {
  const { t } = useI18n();
  const [rulesOpen, setRulesOpen] = useState(false);
  const Icon = interestIcon(community.interest_slug);

  async function join() {
    await onJoin();
    setRulesOpen(false);
  }

  return (
    <Card className={cn("flex flex-col", joined ? "border-primary/40" : undefined)}>
      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-semibold leading-snug">
                {t(community.name)}
              </h3>
              {joined ? (
                <Badge variant="secondary" className="gap-1">
                  <Check className="h-3 w-3" aria-hidden />
                  {t("Umejiunga")}
                </Badge>
              ) : null}
            </div>
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
              {t(community.description ?? community.interest_description ?? "")}
            </p>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {community.member_count} {t("wanachama")}
          </span>
          <span>
            {community.post_count} {t("mada")}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {joined ? (
            <>
              <Button type="button" size="sm" onClick={onOpen}>
                {t("Fungua jumuiya")}
                <ArrowRight />
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={busy}
                onClick={() => void onLeave()}
              >
                <LogOut />
                {t("Ondoka")}
              </Button>
            </>
          ) : (
            <Button type="button" size="sm" disabled={busy} onClick={() => setRulesOpen(true)}>
              <Users />
              {t("Jiunge")}
            </Button>
          )}
        </div>
      </CardContent>

      <Dialog open={rulesOpen} onOpenChange={(next) => !busy && setRulesOpen(next)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-display">
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden />
              {t("Kanuni za jumuiya")}
            </DialogTitle>
            <DialogDescription>
              {t("Kabla ya kujiunga na")} {t(community.name)}, {t("tafadhali kubali kanuni hizi:")}
            </DialogDescription>
          </DialogHeader>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>{t("Heshimu wanafunzi wenzako na maoni yao.")}</li>
            <li>{t("Shiriki maarifa, si matangazo au spam.")}</li>
            <li>{t("Ripoti maudhui yasiyofaa kwa msimamizi.")}</li>
            <li>{t("Usichapishe taarifa za kibinafsi za wengine.")}</li>
          </ul>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setRulesOpen(false)}
              disabled={busy}
            >
              {t("Ghairi")}
            </Button>
            <Button type="button" onClick={() => void join()} disabled={busy}>
              {busy ? t("Inaendelea...") : t("Kubali na ujiunge")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
