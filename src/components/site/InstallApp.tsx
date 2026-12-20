import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Check,
  Download,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  WifiOff,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useI18n } from "@/lib/i18n";
import { usePwaInstall } from "@/lib/pwa";
import { cn } from "@/lib/utils";

/** Opens the browser's install dialog, or iPhone instructions, or how-to for other browsers. */
function useInstallAction() {
  const { t } = useI18n();
  const state = usePwaInstall();
  const [guide, setGuide] = useState(false);
  const run = async () => {
    if (state.canPrompt) {
      const outcome = await state.install();
      if (outcome === "accepted") toast.success(t("SwiftTech Tz imesakinishwa kama app."));
      return;
    }
    setGuide(true);
  };
  return { state, run, guide, setGuide };
}

function InstallGuide({
  open,
  onOpenChange,
  ios,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ios: boolean;
}) {
  const { t } = useI18n();
  const steps = ios
    ? [
        {
          icon: Share,
          text: t("Bonyeza kitufe cha Share (mraba wenye mshale juu) chini ya Safari."),
        },
        {
          icon: PlusSquare,
          text: t("Chagua “Add to Home Screen” (Ongeza kwenye skrini ya mwanzo)."),
        },
        {
          icon: Check,
          text: t("Bonyeza “Add”. Ikoni ya SwiftTech Tz itaonekana kwenye skrini yako."),
        },
      ]
    : [
        { icon: MoreVertical, text: t("Fungua menyu ya browser (vitone vitatu ⋮ juu kulia).") },
        { icon: Download, text: t("Chagua “Install app” au “Add to Home screen”.") },
        { icon: Check, text: t("Thibitisha. App itafunguka kama programu ya kawaida.") },
      ];
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <img src="/icons/icon-192.png" alt="" className="h-9 w-9 rounded-xl" />
            {t("Sakinisha SwiftTech Tz")}
          </DialogTitle>
          <DialogDescription>
            {ios
              ? t("Kwenye iPhone na iPad, tumia Safari:")
              : t("Browser hii haikuonyesha kitufe cha kusakinisha moja kwa moja. Fanya hivi:")}
          </DialogDescription>
        </DialogHeader>
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <li key={i} className="flex items-start gap-3 rounded-xl bg-secondary/60 p-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <span className="flex flex-1 items-start gap-2 text-sm">
                <s.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                {s.text}
              </span>
            </li>
          ))}
        </ol>
      </DialogContent>
    </Dialog>
  );
}

/** Compact button for menus and the header. Hidden once the app is installed. */
export function InstallAppButton({
  className,
  variant = "outline",
  size = "sm",
  label,
}: {
  className?: string;
  variant?: "outline" | "default" | "ghost" | "secondary";
  size?: "sm" | "default" | "lg" | "icon";
  label?: string;
}) {
  const { t } = useI18n();
  const { state, run, guide, setGuide } = useInstallAction();
  if (state.installed) return null;
  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={() => void run()}
        aria-label={t("Sakinisha app")}
      >
        <Download />
        {size !== "icon" && (label ?? t("Sakinisha app"))}
      </Button>
      <InstallGuide open={guide} onOpenChange={setGuide} ios={state.ios} />
    </>
  );
}

/** Footer card that explains the benefits and installs the app. */
export function InstallAppCard({ className }: { className?: string }) {
  const { t } = useI18n();
  const { state, run, guide, setGuide } = useInstallAction();
  if (state.installed) return null;
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent p-5 sm:p-6",
        className,
      )}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <img
          src="/icons/icon-192.png"
          alt=""
          className="h-16 w-16 shrink-0 rounded-2xl shadow-lg shadow-primary/30"
        />
        <div className="min-w-0 flex-1">
          <p className="font-display text-xl font-bold">{t("Pakua app ya SwiftTech Tz")}</p>
          <p className="mt-1 text-sm text-ink-foreground/70">
            {t(
              "Ifungue moja kwa moja kutoka skrini ya simu au kompyuta yako — bure, bila Play Store.",
            )}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-foreground/75">
            <li className="inline-flex items-center gap-1">
              <Zap className="h-3.5 w-3.5 text-primary" /> {t("Inafunguka haraka")}
            </li>
            <li className="inline-flex items-center gap-1">
              <WifiOff className="h-3.5 w-3.5 text-primary" />{" "}
              {t("Kurasa ulizofungua hufanya kazi bila mtandao")}
            </li>
            <li className="inline-flex items-center gap-1">
              <Smartphone className="h-3.5 w-3.5 text-primary" /> {t("Android, iPhone na kompyuta")}
            </li>
          </ul>
        </div>
        <Button type="button" size="lg" className="shrink-0" onClick={() => void run()}>
          <Download /> {t("Sakinisha app")}
        </Button>
      </div>
      <InstallGuide open={guide} onOpenChange={setGuide} ios={state.ios} />
    </div>
  );
}

const BANNER_KEY = "swifttech:install-banner";

/**
 * One-time bottom banner on phones, shown when the browser can install the app.
 * Closing it hides it for 30 days.
 */
export function InstallBanner() {
  const { t } = useI18n();
  const { state, run, guide, setGuide } = useInstallAction();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!state.available) return setShow(false);
    let dismissedAt = 0;
    try {
      dismissedAt = Number(localStorage.getItem(BANNER_KEY) ?? 0);
    } catch {
      /* storage blocked */
    }
    if (Date.now() - dismissedAt < 30 * 24 * 3600 * 1000) return;
    const id = window.setTimeout(() => setShow(true), 12000);
    return () => window.clearTimeout(id);
  }, [state.available]);

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(BANNER_KEY, String(Date.now()));
    } catch {
      /* storage blocked */
    }
  };

  if (!show) return <InstallGuide open={guide} onOpenChange={setGuide} ios={state.ios} />;
  return (
    <>
      <div
        role="dialog"
        aria-label={t("Sakinisha app")}
        className="animate-fade-up fixed inset-x-3 bottom-3 z-[60] flex items-center gap-3 rounded-2xl border border-border bg-card/95 p-3 shadow-2xl backdrop-blur md:hidden"
      >
        <img src="/icons/icon-192.png" alt="" className="h-11 w-11 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{t("Weka SwiftTech Tz kwenye simu")}</p>
          <p className="truncate text-xs text-muted-foreground">
            {t("Fungua haraka, kama app ya kawaida")}
          </p>
        </div>
        <Button
          size="sm"
          onClick={() => {
            close();
            void run();
          }}
        >
          {t("Sakinisha")}
        </Button>
        <button
          type="button"
          onClick={close}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary"
          aria-label={t("Funga")}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <InstallGuide open={guide} onOpenChange={setGuide} ios={state.ios} />
    </>
  );
}
