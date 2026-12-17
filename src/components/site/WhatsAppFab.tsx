import { useRouterState } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";

/** Floating WhatsApp button shown on every public page. */
export function WhatsAppFab() {
  const { t } = useI18n();
  // The private chat has its own send button in the same corner.
  const onMessages = useRouterState({ select: (s) => s.location.pathname.startsWith("/messages") });
  if (onMessages) return null;
  return (
    <a
      href="https://wa.me/255676100171"
      target="_blank"
      rel="noreferrer"
      aria-label={t("Tuma WhatsApp")}
      className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-black/25 transition-all duration-300 hover:pr-5"
    >
      <span
        className="animate-ping-slow absolute inset-0 rounded-full bg-[#25D366]/60"
        aria-hidden
      />
      <MessageCircle className="relative h-6 w-6" aria-hidden />
      <span className="relative hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40 sm:inline">
        {t("Tuma WhatsApp")}
      </span>
    </a>
  );
}
