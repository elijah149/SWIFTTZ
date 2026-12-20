import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Install-as-app support.
 * Chrome, Edge and Android fire `beforeinstallprompt`; we keep it so a button can open
 * the real install dialog later. iPhone Safari has no such event, so there we show
 * "Share → Add to Home Screen" instructions instead.
 */

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

let deferred: InstallPromptEvent | null = null;
let installedNow = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e as InstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    installedNow = true;
    notify();
  });
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function isStandalone() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function isIos() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  // iPadOS reports itself as a Mac with touch.
  return /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
}

export type InstallState = {
  /** The browser can show its own install dialog right now. */
  canPrompt: boolean;
  /** iPhone/iPad: install is done by hand from the Share menu. */
  ios: boolean;
  /** Already running as an installed app. */
  installed: boolean;
  /** Something to offer: a prompt or iOS instructions. */
  available: boolean;
  install: () => Promise<"accepted" | "dismissed" | "unavailable">;
};

export function usePwaInstall(): InstallState {
  const hasPrompt = useSyncExternalStore(
    subscribe,
    () => deferred !== null,
    () => false,
  );
  const justInstalled = useSyncExternalStore(
    subscribe,
    () => installedNow,
    () => false,
  );
  // Decided after mount so server and first client render match.
  const [env, setEnv] = useState({ ios: false, standalone: false });
  useEffect(() => {
    setEnv({ ios: isIos(), standalone: isStandalone() });
  }, []);

  const installed = env.standalone || justInstalled;
  const ios = env.ios && !installed;
  return {
    canPrompt: hasPrompt && !installed,
    ios,
    installed,
    available: !installed && (hasPrompt || ios),
    install: async () => {
      if (!deferred) return "unavailable";
      const event = deferred;
      deferred = null;
      notify();
      await event.prompt();
      const { outcome } = await event.userChoice;
      return outcome;
    },
  };
}

/** Register the service worker in production builds only (dev reloads must stay fresh). */
export function registerServiceWorker() {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
  if (!import.meta.env.PROD) return;
  const go = () => {
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      /* offline support is a bonus; never break the page */
    });
  };
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
}
