import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { useI18n } from "@/lib/i18n";

/** Thin green bar at the top of the page while a route is loading. */
export function RouteProgress() {
  const loading = useRouterState({ select: (s) => s.status === "pending" || s.isLoading });
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (loading) {
      const id = window.setTimeout(() => setVisible(true), 120);
      return () => window.clearTimeout(id);
    }
    setVisible(false);
    return undefined;
  }, [loading]);
  return (
    <div
      className={`pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
      aria-hidden
    >
      <div className="route-progress h-full bg-linear-to-r from-primary via-emerald-300 to-primary shadow-[0_0_10px_var(--primary)]" />
    </div>
  );
}

/** Round "back to top" button that appears after scrolling down. */
export function BackToTop() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label={t("Rudi juu")}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-[max(5.25rem,calc(env(safe-area-inset-bottom)+4rem))] right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-lg backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary sm:right-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden />
    </button>
  );
}

/** Keyboard users can jump straight past the header. */
export function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#main"
      className="sr-only z-[70] rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      {t("Ruka hadi maudhui")}
    </a>
  );
}
