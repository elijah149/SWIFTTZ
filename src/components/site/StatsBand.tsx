import { useEffect, useRef, useState } from "react";
import { BookOpen, Boxes, ServerCog, Users, type LucideIcon } from "lucide-react";
import { db } from "@/lib/db";
import { useI18n } from "@/lib/i18n";

type Stat = { label: string; value: number; icon: LucideIcon };

/** Counts up from zero the first time the number scrolls into view. */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || value === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    let frame = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1200);
        setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

/** Live numbers from the database: courses, services, teams and equipment groups. */
export function StatsBand({ equipmentGroups }: { equipmentGroups: number }) {
  const { t } = useI18n();
  const [stats, setStats] = useState<Stat[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const [courses, services, teams] = await Promise.all([
        db.from("courses").select("id", { count: "exact", head: true }).eq("status", "published"),
        db.from("services").select("id", { count: "exact", head: true }).eq("status", "published"),
        db.from("hub_interests").select("id", { count: "exact", head: true }),
      ]);
      if (cancelled) return;
      const list: Stat[] = [
        { label: "Kozi fupi za vitendo", value: courses.count ?? 0, icon: BookOpen },
        { label: "Huduma za uhandisi", value: services.count ?? 0, icon: ServerCog },
        { label: "Timu za wanafunzi", value: teams.count ?? 0, icon: Users },
        { label: "Makundi ya vifaa", value: equipmentGroups, icon: Boxes },
      ].filter((s) => s.value > 0);
      setStats(list);
    })();
    return () => {
      cancelled = true;
    };
  }, [equipmentGroups]);

  if (!stats || stats.length === 0) return null;

  return (
    <section className="relative z-10 mx-auto -mb-4 max-w-7xl px-4 pt-10">
      <ul className="grid grid-cols-2 gap-3 rounded-3xl border border-border bg-card p-3 shadow-card sm:gap-4 sm:p-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <li
            key={s.label}
            className="animate-fade-up flex items-center gap-3 rounded-2xl bg-secondary/50 p-4 sm:gap-4 sm:p-5"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary to-[#0f5b4a] text-primary-foreground shadow-md">
              <s.icon className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="font-display text-2xl font-bold leading-none sm:text-3xl">
                <CountUp value={s.value} />
              </p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{t(s.label)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
