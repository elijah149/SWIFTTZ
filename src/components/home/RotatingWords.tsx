import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";

/**
 * Hero phrase that changes every few seconds with a soft slide.
 * Screen readers hear one stable sentence; people who prefer less motion
 * see the phrases change without the slide.
 */
export function RotatingWords({
  phrases,
  interval = 2800,
  className,
}: {
  phrases: string[];
  interval?: number;
  className?: string;
}) {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || phrases.length < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % phrases.length), interval);
    return () => window.clearInterval(id);
  }, [paused, phrases.length, interval]);

  const longest = phrases.reduce((a, b) => (t(b).length > t(a).length ? b : a), phrases[0] ?? "");

  return (
    <span
      className={`relative grid w-fit max-w-full ${className ?? ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Keeps the line as wide/tall as the longest phrase so nothing jumps. */}
      <span className="invisible col-start-1 row-start-1" aria-hidden>
        {t(longest)}
      </span>
      <span className="sr-only">{t(phrases[0] ?? "")}</span>
      {phrases.map((p, n) => (
        <span
          key={p}
          aria-hidden
          className={`col-start-1 row-start-1 transition-all duration-500 ease-out motion-reduce:transition-none ${
            n === i
              ? "translate-y-0 opacity-100 blur-0"
              : n === (i + phrases.length - 1) % phrases.length
                ? "-translate-y-3 opacity-0 blur-[2px]"
                : "translate-y-3 opacity-0 blur-[2px]"
          }`}
        >
          {t(p)}
        </span>
      ))}
    </span>
  );
}
