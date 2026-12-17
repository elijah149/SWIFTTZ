import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { db, dbErrorMessage } from "@/lib/db";
import { cn } from "@/lib/utils";

/** Textarea "one item per line" → string[] */
export function linesToList(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.replace(/^[-•*\d.)\s]+/, "").trim())
    .filter(Boolean);
}

export function listToLines(list: unknown): string {
  return Array.isArray(list) ? list.filter((x) => typeof x === "string").join("\n") : "";
}

export const adminInput =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-hidden focus:ring-2 focus:ring-ring";
export const adminTextarea =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-hidden focus:ring-2 focus:ring-ring";

type SortableTable = "courses" | "services" | "course_lessons" | "course_materials";

/** Load every row of a table (managers see drafts too), ordered for display. */
export function useAdminRows<T extends { id: string; sort_order: number }>(
  table: SortableTable,
  filter?: { column: string; value: string },
) {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const column = filter?.column;
  const value = filter?.value;

  const reload = useCallback(async () => {
    setLoading(true);
    let query = db.from(table as "courses").select("*");
    if (column && value) query = query.eq(column as "id", value);
    const { data, error: err } = await query.order("sort_order").order("created_at");
    if (err) setError(dbErrorMessage(err, "Haikupakia."));
    else {
      setError(null);
      setRows((data ?? []) as unknown as T[]);
    }
    setLoading(false);
  }, [table, column, value]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { rows, setRows, loading, error, reload };
}

/** Swap a row with its neighbour and renumber sort_order (10, 20, 30...). */
export async function moveRow<T extends { id: string; sort_order: number }>(
  table: SortableTable,
  rows: T[],
  index: number,
  direction: -1 | 1,
): Promise<T[] | null> {
  const target = index + direction;
  if (target < 0 || target >= rows.length) return null;
  const next = [...rows];
  const [item] = next.splice(index, 1);
  if (!item) return null;
  next.splice(target, 0, item);
  const renumbered = next.map((row, i) => ({ ...row, sort_order: (i + 1) * 10 }));
  const before = new Map(rows.map((row) => [row.id, row.sort_order]));
  const changed = renumbered.filter((row) => before.get(row.id) !== row.sort_order);
  const results = await Promise.all(
    changed.map((row) =>
      db
        .from(table as "courses")
        .update({ sort_order: row.sort_order })
        .eq("id", row.id),
    ),
  );
  const failed = results.find((r) => r.error);
  if (failed?.error) {
    toast.error(dbErrorMessage(failed.error, "Mpangilio haukuhifadhiwa."));
    return null;
  }
  return renumbered;
}

export function OrderButtons({
  onUp,
  onDown,
  first,
  last,
}: {
  onUp: () => void;
  onDown: () => void;
  first: boolean;
  last: boolean;
}) {
  return (
    <div className="flex flex-col">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-6 w-6"
        disabled={first}
        onClick={onUp}
        aria-label="Juu"
      >
        <ArrowUp className="h-3.5 w-3.5" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-6 w-6"
        disabled={last}
        onClick={onDown}
        aria-label="Chini"
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}

export function StatCard({
  label,
  value,
  active,
  onClick,
  dot,
}: {
  label: string;
  value: number;
  active?: boolean;
  onClick?: () => void;
  /** Optional colour dot class (e.g. "bg-emerald-500") shown beside the label. */
  dot?: string;
}) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      {...(onClick ? { type: "button" as const, onClick, "aria-pressed": Boolean(active) } : {})}
      className={cn(
        "group relative overflow-hidden rounded-2xl border p-4 text-left transition-all",
        onClick && "hover:-translate-y-0.5 hover:shadow-md",
        active
          ? "border-primary/60 bg-primary/[0.07] shadow-sm ring-1 ring-primary/30"
          : "border-border bg-card hover:border-primary/40",
      )}
    >
      {active && <span className="absolute inset-x-0 top-0 h-0.5 bg-primary" aria-hidden />}
      <p className="font-display text-3xl font-bold tabular-nums tracking-tight">{value}</p>
      <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        {dot && <span className={cn("h-2 w-2 rounded-full", dot)} aria-hidden />}
        {label}
      </p>
    </Tag>
  );
}

export function FormGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}
