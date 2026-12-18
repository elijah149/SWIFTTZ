import {
  ArrowDownToLine,
  ArrowDownWideNarrow,
  ArrowRightToLine,
  ArrowUpNarrowWide,
  BarChart3,
  Bold,
  Filter,
  ListChecks,
  Paintbrush,
  Table2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import {
  addr,
  colName,
  display,
  evaluateSheetFull,
  formatNumberAs,
  FormulaError,
  parseAddr,
  parseDateLiteral,
  shiftFormula,
  type CellValue,
  type Sheet,
} from "@/lib/learn/formula";
import type { NumberFormatKind, SheetCheck, SheetLab as Spec } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

type Pos = { c: number; r: number };
type Box = { c0: number; c1: number; r0: number; r1: number };
type CfRule = { range: string; op: ">" | "<" | "="; value: string };
type DvRule = { range: string; list: string[] };
type Pivot = { source: string; rows: string; values: string; fn: "sum" | "count" | "average" };
type Chart = { source: string; type: "column" | "bar" | "line" | "pie" };
type Extras = {
  cf: CfRule[];
  dv: DvRule[];
  pivot: Pivot | null;
  chart: Chart | null;
  fmt: Record<string, NumberFormatKind>;
};

const FORMAT_STRING: Record<NumberFormatKind, string> = {
  comma: "#,##0",
  decimal: "#,##0.00",
  percent: "0%",
  currency: "TSh #,##0",
  date: "dd/mm/yyyy",
};
const EMPTY: Extras = { cf: [], dv: [], pivot: null, chart: null, fmt: {} };

function box(range: string): Box | null {
  const [a, b] = range.toUpperCase().replace(/\$/g, "").split(":");
  const p = parseAddr(a ?? "");
  const q = parseAddr(b ?? a ?? "");
  if (!p || !q) return null;
  return {
    c0: Math.min(p.c, q.c),
    c1: Math.max(p.c, q.c),
    r0: Math.min(p.r, q.r),
    r1: Math.max(p.r, q.r),
  };
}
const inBox = (b: Box | null, c: number, r: number) =>
  !!b && c >= b.c0 && c <= b.c1 && r >= b.r0 && r <= b.r1;
const covers = (outer: string, inner: string) => {
  const o = box(outer);
  const i = box(inner);
  return !!o && !!i && o.c0 <= i.c0 && o.c1 >= i.c1 && o.r0 <= i.r0 && o.r1 >= i.r1;
};
const boxLabel = (b: Box) =>
  b.c0 === b.c1 && b.r0 === b.r1 ? addr(b.c0, b.r0) : `${addr(b.c0, b.r0)}:${addr(b.c1, b.r1)}`;

function cfHit(rule: CfRule, v: CellValue | FormulaError | undefined) {
  if (v === undefined || v === null || v instanceof FormulaError) return false;
  const n = Number(rule.value);
  if (typeof v === "number" && Number.isFinite(n))
    return rule.op === ">" ? v > n : rule.op === "<" ? v < n : v === n;
  return rule.op === "=" && String(display(v)).toLowerCase() === rule.value.toLowerCase();
}

/** Group the source table (with a header row) by one column and aggregate another. */
function pivotRows(sheet: Sheet, values: Record<string, CellValue | FormulaError>, p: Pivot) {
  const b = box(p.source);
  if (!b) return null;
  const head = (c: number) =>
    String(display(values[addr(c, b.r0)] ?? null))
      .trim()
      .toLowerCase();
  let rc = -1;
  let vc = -1;
  for (let c = b.c0; c <= b.c1; c++) {
    if (head(c) === p.rows.toLowerCase()) rc = c;
    if (head(c) === p.values.toLowerCase()) vc = c;
  }
  if (rc < 0 || vc < 0) return null;
  const groups = new Map<string, number[]>();
  for (let r = b.r0 + 1; r <= b.r1; r++) {
    const k = String(display(values[addr(rc, r)] ?? null));
    if (!k) continue;
    const v = values[addr(vc, r)];
    const arr = groups.get(k) ?? [];
    if (typeof v === "number") arr.push(v);
    else if (p.fn === "count" && v !== null && v !== undefined) arr.push(0);
    groups.set(k, arr);
  }
  void sheet;
  const agg = (a: number[]) =>
    p.fn === "count"
      ? a.length
      : p.fn === "sum"
        ? a.reduce((x, y) => x + y, 0)
        : a.length
          ? a.reduce((x, y) => x + y, 0) / a.length
          : 0;
  const rows = [...groups.entries()]
    .map(([k, a]) => [k, agg(a)] as const)
    .sort((x, y) => x[0].localeCompare(y[0]));
  const total = agg([...groups.values()].flat());
  return { rows, total };
}

function checkSheet(spec: Spec, sheet: Sheet, x: Extras): boolean[] {
  const { values } = evaluateSheetFull(sheet);
  return spec.checks.map((ch: SheetCheck) => {
    if ("feature" in ch) {
      switch (ch.feature) {
        case "cf":
          return x.cf.some(
            (r) =>
              covers(r.range, ch.range) &&
              r.op === ch.op &&
              String(r.value).toLowerCase() === String(ch.value).toLowerCase(),
          );
        case "dv":
          return x.dv.some(
            (r) =>
              covers(r.range, ch.range) &&
              ch.list.every((v) => r.list.map((y) => y.toLowerCase()).includes(v.toLowerCase())),
          );
        case "pivot":
          return (
            !!x.pivot &&
            x.pivot.rows.toLowerCase() === ch.rows.toLowerCase() &&
            x.pivot.values.toLowerCase() === ch.values.toLowerCase() &&
            x.pivot.fn === ch.fn &&
            !!pivotRows(sheet, values, x.pivot)
          );
        case "chart":
          return x.chart?.type === ch.type;
        case "format": {
          const b = box(ch.range);
          if (!b) return false;
          for (let r = b.r0; r <= b.r1; r++)
            for (let c = b.c0; c <= b.c1; c++) if (x.fmt[addr(c, r)] !== ch.kind) return false;
          return true;
        }
      }
    }
    const raw = (sheet[ch.cell] ?? "").trim();
    if (ch.formulaHas) {
      if (!raw.startsWith("=")) return false;
      const f = raw.toUpperCase().replace(/\s+/g, "");
      if (!ch.formulaHas.every((p) => f.includes(p.toUpperCase().replace(/\s+/g, ""))))
        return false;
    }
    if (ch.value !== undefined) {
      const v = values[ch.cell] ?? null;
      if (v instanceof FormulaError || v === null) return false;
      if (typeof ch.value === "number") {
        const n = typeof v === "number" ? v : Number(v);
        return (
          Number.isFinite(n) && Math.abs(n - ch.value) < 1e-6 * Math.max(1, Math.abs(ch.value))
        );
      }
      return String(display(v)).trim().toLowerCase() === ch.value.toLowerCase();
    }
    return true;
  });
}

export function SheetLab({ spec, onPass }: { spec: Spec; onPass: () => void }) {
  const { t } = useI18n();
  const g = spec.flavor === "gsheets";
  const tools = spec.tools ?? [];
  const [sheet, setSheet] = useState<Sheet>(spec.cells);
  const [extras, setExtras] = useState<Extras>(EMPTY);
  const [bold, setBold] = useState<Set<string>>(() => new Set());
  const [sel, setSel] = useState<Pos>({ c: 0, r: 0 });
  const [anchor, setAnchor] = useState<Pos | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[] | null>(null);
  const [panel, setPanel] = useState<"cf" | "dv" | "pivot" | "chart" | "format" | null>(null);
  const [msg, setMsg] = useState("");
  const [dvPick, setDvPick] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setSheet(spec.cells);
    setExtras(EMPTY);
    setBold(new Set(Object.keys(spec.cells).filter((k) => /^[A-Z]+1$/.test(k))));
    setResults(null);
    setEditing(null);
    setPanel(null);
    setMsg("");
    setSel({ c: 0, r: 0 });
    setAnchor(null);
  };
  useEffect(reset, [spec]);

  const { values, spilled } = useMemo(() => evaluateSheetFull(sheet), [sheet]);
  const selAddr = addr(sel.c, sel.r);
  const range: Box = useMemo(() => {
    const a = anchor ?? sel;
    return {
      c0: Math.min(a.c, sel.c),
      c1: Math.max(a.c, sel.c),
      r0: Math.min(a.r, sel.r),
      r1: Math.max(a.r, sel.r),
    };
  }, [anchor, sel]);
  const rangeLabel = boxLabel(range);

  const specFormats = useMemo(
    () => Object.entries(spec.formats ?? {}).map(([k, f]) => [box(k), f] as const),
    [spec.formats],
  );
  const formatOf = (c: number, r: number, a: string) => {
    const user = extras.fmt[a];
    if (user) return FORMAT_STRING[user];
    for (const [b, f] of specFormats) if (inBox(b, c, r)) return f;
    if (parseDateLiteral((sheet[a] ?? "").trim()) !== null) return FORMAT_STRING.date;
    return null;
  };
  const show = (v: CellValue | FormulaError | undefined, fmt: string | null) =>
    typeof v === "number" && fmt ? formatNumberAs(v, fmt) : display(v ?? null);

  const dvFor = (a: string) => {
    const p = parseAddr(a)!;
    return extras.dv.find((r) => inBox(box(r.range), p.c, p.r));
  };
  const commit = (a: string, text: string) => {
    const rule = dvFor(a);
    if (
      rule &&
      text.trim() &&
      !text.startsWith("=") &&
      !rule.list.some((x) => x.toLowerCase() === text.trim().toLowerCase())
    ) {
      setMsg(`${t("Thamani hii hairuhusiwi. Chagua:")} ${rule.list.join(", ")}`);
      return;
    }
    setMsg("");
    setSheet((s) => {
      const n = { ...s };
      if (text.trim() === "") delete n[a];
      else n[a] = text;
      return n;
    });
  };
  const move = (dc: number, dr: number, extend = false) => {
    const next = {
      c: Math.min(spec.cols - 1, Math.max(0, sel.c + dc)),
      r: Math.min(spec.rows - 1, Math.max(0, sel.r + dr)),
    };
    if (extend) setAnchor((a) => a ?? sel);
    else setAnchor(null);
    setSel(next);
  };
  const finish = (dc: number, dr: number) => {
    if (editing !== null) commit(selAddr, editing);
    setEditing(null);
    move(dc, dr);
    gridRef.current?.focus();
  };

  const fill = (dir: "down" | "right") =>
    setSheet((s) => {
      const n = { ...s };
      if (dir === "down")
        for (let c = range.c0; c <= range.c1; c++) {
          const src = s[addr(c, range.r0)] ?? "";
          for (let r = range.r0 + 1; r <= range.r1; r++) {
            const v = shiftFormula(src, r - range.r0, 0);
            if (v) n[addr(c, r)] = v;
            else delete n[addr(c, r)];
          }
        }
      else
        for (let r = range.r0; r <= range.r1; r++) {
          const src = s[addr(range.c0, r)] ?? "";
          for (let c = range.c0 + 1; c <= range.c1; c++) {
            const v = shiftFormula(src, 0, c - range.c0);
            if (v) n[addr(c, r)] = v;
            else delete n[addr(c, r)];
          }
        }
      return n;
    });

  const sort = (desc: boolean) => {
    if (range.r1 <= range.r0) return;
    setSheet((s) => {
      const vals = evaluateSheetFull(s).values;
      const rows: { cells: Record<number, string>; key: string | number }[] = [];
      for (let r = range.r0; r <= range.r1; r++) {
        const cells: Record<number, string> = {};
        for (let c = range.c0; c <= range.c1; c++) cells[c] = s[addr(c, r)] ?? "";
        const v = vals[addr(sel.c, r)];
        rows.push({ cells, key: typeof v === "number" ? v : display(v ?? null).toLowerCase() });
      }
      rows.sort((a, b) => {
        const d =
          typeof a.key === "number" && typeof b.key === "number"
            ? a.key - b.key
            : String(a.key).localeCompare(String(b.key));
        return desc ? -d : d;
      });
      const n = { ...s };
      rows.forEach((row, i) => {
        for (let c = range.c0; c <= range.c1; c++) {
          const v = row.cells[c]!;
          if (v) n[addr(c, range.r0 + i)] = v;
          else delete n[addr(c, range.r0 + i)];
        }
      });
      return n;
    });
  };

  const toggleBold = () =>
    setBold((b) => {
      const n = new Set(b);
      const on = !n.has(selAddr);
      for (let r = range.r0; r <= range.r1; r++)
        for (let c = range.c0; c <= range.c1; c++) {
          if (on) n.add(addr(c, r));
          else n.delete(addr(c, r));
        }
      return n;
    });

  const setFormat = (kind: NumberFormatKind) =>
    setExtras((x) => {
      const fmt = { ...x.fmt };
      for (let r = range.r0; r <= range.r1; r++)
        for (let c = range.c0; c <= range.c1; c++) fmt[addr(c, r)] = kind;
      return { ...x, fmt };
    });

  const onGridKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (editing !== null) return;
    const ctrl = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();
    if (ctrl && k === "d") return (e.preventDefault(), fill("down"));
    if (ctrl && k === "r") return (e.preventDefault(), fill("right"));
    if (ctrl && k === "b") return (e.preventDefault(), toggleBold());
    const map: Record<string, [number, number]> = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    };
    if (map[e.key]) {
      e.preventDefault();
      move(map[e.key]![0], map[e.key]![1], e.shiftKey);
    } else if (e.key === "Enter" || e.key === "F2") {
      e.preventDefault();
      setDvPick(!!dvFor(selAddr));
      setEditing(sheet[selAddr] ?? "");
    } else if (e.key === "Tab") {
      e.preventDefault();
      move(e.shiftKey ? -1 : 1, 0);
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      setSheet((s) => {
        const n = { ...s };
        for (let r = range.r0; r <= range.r1; r++)
          for (let c = range.c0; c <= range.c1; c++) delete n[addr(c, r)];
        return n;
      });
    } else if (e.key.length === 1 && !ctrl && !e.altKey) {
      e.preventDefault();
      setDvPick(false);
      setEditing(e.key);
    }
  };

  const check = () => {
    const r = checkSheet(spec, sheet, extras);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };

  const pivot = extras.pivot ? pivotRows(sheet, values, extras.pivot) : null;
  const headerNames = (() => {
    const out: string[] = [];
    for (let c = range.c0; c <= range.c1; c++) {
      const v = display(values[addr(c, range.r0)] ?? null);
      if (v) out.push(v);
    }
    return out;
  })();
  const chartData = (() => {
    if (!extras.chart) return [];
    const b = box(extras.chart.source);
    if (!b) return [];
    const out: { label: string; value: number }[] = [];
    for (let r = b.r0; r <= b.r1; r++) {
      const v = values[addr(Math.min(b.c0 + 1, b.c1), r)];
      if (typeof v === "number")
        out.push({ label: display(values[addr(b.c0, r)] ?? null), value: v });
    }
    return out;
  })();

  const solution = () => {
    setSheet({ ...spec.cells, ...spec.solution });
    setResults(null);
  };

  return (
    <LabShell
      task={spec.task}
      app={g ? "Google Sheets · SwiftTech" : "Excel · SwiftTech"}
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={check}
      onReset={reset}
      onSolve={Object.keys(spec.solution).length ? solution : undefined}
      hint={spec.hint}
    >
      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div
          className={cn(
            "flex flex-wrap items-center gap-1 border-b px-2 py-1.5 text-xs",
            g ? "bg-[#f1f4f9] dark:bg-slate-900" : "bg-[#217346] text-white",
          )}
        >
          <ToolBtn g={g} onClick={toggleBold} label={t("Herufi nzito (Ctrl+B)")}>
            <Bold className="size-3.5" />
          </ToolBtn>
          <ToolBtn g={g} onClick={() => fill("down")} label={t("Jaza chini (Ctrl+D)")}>
            <ArrowDownToLine className="size-3.5" />{" "}
            <span className="hidden sm:inline">{t("Jaza chini")}</span>
          </ToolBtn>
          <ToolBtn g={g} onClick={() => fill("right")} label={t("Jaza kulia (Ctrl+R)")}>
            <ArrowRightToLine className="size-3.5" />{" "}
            <span className="hidden sm:inline">{t("Jaza kulia")}</span>
          </ToolBtn>
          <ToolBtn g={g} onClick={() => sort(false)} label={t("Panga A→Z / ndogo→kubwa")}>
            <ArrowUpNarrowWide className="size-3.5" /> <span className="hidden sm:inline">A→Z</span>
          </ToolBtn>
          <ToolBtn g={g} onClick={() => sort(true)} label={t("Panga Z→A / kubwa→ndogo")}>
            <ArrowDownWideNarrow className="size-3.5" />{" "}
            <span className="hidden sm:inline">Z→A</span>
          </ToolBtn>
          {tools.includes("format") && (
            <ToolBtn
              g={g}
              active={panel === "format"}
              onClick={() => setPanel(panel === "format" ? null : "format")}
              label={t("Muundo wa namba")}
            >
              <span className="font-mono">0.0</span>{" "}
              <span className="hidden sm:inline">{t("Muundo wa namba")}</span>
            </ToolBtn>
          )}
          {tools.includes("cf") && (
            <ToolBtn
              g={g}
              active={panel === "cf"}
              onClick={() => setPanel(panel === "cf" ? null : "cf")}
              label="Conditional Formatting"
            >
              <Paintbrush className="size-3.5" />{" "}
              <span className="hidden sm:inline">Conditional</span>
            </ToolBtn>
          )}
          {tools.includes("dv") && (
            <ToolBtn
              g={g}
              active={panel === "dv"}
              onClick={() => setPanel(panel === "dv" ? null : "dv")}
              label="Data Validation"
            >
              <ListChecks className="size-3.5" />{" "}
              <span className="hidden sm:inline">Validation</span>
            </ToolBtn>
          )}
          {tools.includes("pivot") && (
            <ToolBtn
              g={g}
              active={panel === "pivot"}
              onClick={() => setPanel(panel === "pivot" ? null : "pivot")}
              label="PivotTable"
            >
              <Table2 className="size-3.5" /> <span className="hidden sm:inline">PivotTable</span>
            </ToolBtn>
          )}
          {tools.includes("chart") && (
            <ToolBtn
              g={g}
              active={panel === "chart"}
              onClick={() => setPanel(panel === "chart" ? null : "chart")}
              label={t("Chati")}
            >
              <BarChart3 className="size-3.5" />{" "}
              <span className="hidden sm:inline">{t("Chati")}</span>
            </ToolBtn>
          )}
          <span
            className={cn(
              "ml-auto hidden text-[11px] lg:inline",
              g ? "text-muted-foreground" : "text-white/80",
            )}
          >
            {t("Shift + mshale huchagua eneo")}
          </span>
        </div>

        {panel && (
          <ToolPanel
            panel={panel}
            rangeLabel={rangeLabel}
            headers={headerNames}
            onFormat={setFormat}
            onCf={(r) => setExtras((x) => ({ ...x, cf: [...x.cf, { ...r, range: rangeLabel }] }))}
            onDv={(list) =>
              setExtras((x) => ({
                ...x,
                dv: [...x.dv.filter((d) => d.range !== rangeLabel), { range: rangeLabel, list }],
              }))
            }
            onPivot={(p) => setExtras((x) => ({ ...x, pivot: { ...p, source: rangeLabel } }))}
            onChart={(type) => setExtras((x) => ({ ...x, chart: { type, source: rangeLabel } }))}
            onClose={() => setPanel(null)}
          />
        )}

        <div className="flex items-center gap-2 border-b px-2 py-1.5">
          <span className="w-24 shrink-0 rounded border bg-muted/40 px-2 py-1 text-center font-mono text-xs">
            {rangeLabel}
          </span>
          <span className="font-serif text-sm italic text-muted-foreground">fx</span>
          <input
            ref={barRef}
            value={editing ?? sheet[selAddr] ?? ""}
            onFocus={() => editing === null && setEditing(sheet[selAddr] ?? "")}
            onChange={(e) => setEditing(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                finish(0, 1);
              } else if (e.key === "Escape") {
                setEditing(null);
                gridRef.current?.focus();
              }
            }}
            aria-label={t("Upau wa fomula")}
            spellCheck={false}
            className="h-8 min-w-0 flex-1 rounded border bg-background px-2 font-mono text-sm outline-none focus:border-primary"
          />
        </div>

        <div
          ref={gridRef}
          tabIndex={0}
          onKeyDown={onGridKey}
          className="max-h-[440px] overflow-auto outline-none"
          role="grid"
          aria-label={t("Jedwali la mazoezi")}
        >
          <table className="w-max min-w-full select-none border-collapse text-sm">
            <thead className="sticky top-0 z-10">
              <tr>
                <th className="w-10 border bg-muted text-xs font-medium text-muted-foreground" />
                {Array.from({ length: spec.cols }, (_, c) => (
                  <th
                    key={c}
                    className={cn(
                      "min-w-[104px] border bg-muted px-2 py-1 text-xs font-medium text-muted-foreground",
                      c >= range.c0 && c <= range.c1 && "bg-primary/15 text-foreground",
                    )}
                  >
                    {colName(c)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: spec.rows }, (_, r) => (
                <tr key={r}>
                  <td
                    className={cn(
                      "border bg-muted px-2 text-center text-xs text-muted-foreground",
                      r >= range.r0 && r <= range.r1 && "bg-primary/15 text-foreground",
                    )}
                  >
                    {r + 1}
                  </td>
                  {Array.from({ length: spec.cols }, (_, c) => {
                    const a = addr(c, r);
                    const v = values[a];
                    const isSel = sel.c === c && sel.r === r;
                    const num = typeof v === "number";
                    const hit = extras.cf.some(
                      (rule) => inBox(box(rule.range), c, r) && cfHit(rule, v),
                    );
                    const dv = extras.dv.some((rule) => inBox(box(rule.range), c, r));
                    return (
                      <td
                        key={c}
                        onMouseDown={(e) => {
                          if (editing !== null && !isSel) {
                            commit(selAddr, editing);
                            setEditing(null);
                          }
                          if (e.shiftKey) setAnchor((x) => x ?? sel);
                          else setAnchor(null);
                          setSel({ c, r });
                          requestAnimationFrame(() => gridRef.current?.focus());
                        }}
                        onDoubleClick={() => {
                          setDvPick(dv);
                          setEditing(sheet[a] ?? "");
                        }}
                        className={cn(
                          "relative h-8 max-w-[220px] truncate border px-2",
                          inBox(range, c, r) && !isSel && "bg-primary/8",
                          isSel &&
                            (g
                              ? "outline outline-2 -outline-offset-2 outline-[#1a73e8]"
                              : "outline outline-2 -outline-offset-2 outline-[#217346]"),
                          num && "text-right tabular-nums",
                          bold.has(a) && "font-semibold",
                          spilled.has(a) &&
                            "bg-sky-50 text-sky-900 dark:bg-sky-500/10 dark:text-sky-200",
                          hit &&
                            "bg-rose-100 font-medium text-rose-800 dark:bg-rose-500/20 dark:text-rose-200",
                          v instanceof FormulaError && "text-destructive",
                        )}
                      >
                        {isSel && editing !== null ? (
                          dv && dvPick && !editing.startsWith("=") ? (
                            <select
                              autoFocus
                              value={editing}
                              onChange={(e) => {
                                commit(a, e.target.value);
                                setEditing(null);
                                gridRef.current?.focus();
                              }}
                              onBlur={() => setEditing(null)}
                              className="absolute inset-0 w-full bg-background px-1 text-sm"
                            >
                              <option value="">—</option>
                              {dvFor(a)!.list.map((o) => (
                                <option key={o}>{o}</option>
                              ))}
                            </select>
                          ) : (
                            <input
                              autoFocus
                              value={editing}
                              onChange={(e) => setEditing(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  finish(0, e.shiftKey ? -1 : 1);
                                } else if (e.key === "Tab") {
                                  e.preventDefault();
                                  finish(e.shiftKey ? -1 : 1, 0);
                                } else if (e.key === "Escape") {
                                  setEditing(null);
                                  gridRef.current?.focus();
                                }
                              }}
                              onBlur={() => {
                                if (document.activeElement !== barRef.current && editing !== null) {
                                  commit(selAddr, editing);
                                  setEditing(null);
                                }
                              }}
                              className="absolute inset-0 w-full bg-background px-2 font-mono text-sm outline-none"
                              spellCheck={false}
                            />
                          )
                        ) : (
                          <>
                            {show(v, formatOf(c, r, a))}
                            {dv && (
                              <span className="absolute right-1 top-1.5 text-[10px] text-muted-foreground">
                                ▾
                              </span>
                            )}
                          </>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {(pivot || extras.chart) && (
          <div className="grid gap-4 border-t bg-muted/20 p-3 md:grid-cols-2">
            {pivot && extras.pivot && (
              <div className="overflow-hidden rounded-lg border bg-background">
                <p className="border-b bg-muted/50 px-3 py-1.5 text-xs font-semibold">
                  PivotTable · {extras.pivot.source}
                </p>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-muted-foreground">
                      <th className="px-3 py-1.5">Row Labels: {extras.pivot.rows}</th>
                      <th className="px-3 py-1.5 text-right">
                        {extras.pivot.fn === "sum"
                          ? "Sum"
                          : extras.pivot.fn === "count"
                            ? "Count"
                            : "Average"}{" "}
                        of {extras.pivot.values}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pivot.rows.map(([k, v]) => (
                      <tr key={k} className="border-t">
                        <td className="px-3 py-1">{k}</td>
                        <td className="px-3 py-1 text-right tabular-nums">
                          {formatNumberAs(v, "#,##0.##")}
                        </td>
                      </tr>
                    ))}
                    <tr className="border-t font-semibold">
                      <td className="px-3 py-1">Grand Total</td>
                      <td className="px-3 py-1 text-right tabular-nums">
                        {formatNumberAs(pivot.total, "#,##0.##")}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
            {extras.chart && <MiniChart type={extras.chart.type} data={chartData} />}
          </div>
        )}
        {msg && (
          <p className="border-t bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
            {msg}
          </p>
        )}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {t("Bofya kisanduku, andika, kisha bonyeza Enter. Fomula zinaanza na =")}
      </p>
    </LabShell>
  );
}

function ToolPanel({
  panel,
  rangeLabel,
  headers,
  onFormat,
  onCf,
  onDv,
  onPivot,
  onChart,
  onClose,
}: {
  panel: "cf" | "dv" | "pivot" | "chart" | "format";
  rangeLabel: string;
  headers: string[];
  onFormat: (k: NumberFormatKind) => void;
  onCf: (r: Omit<CfRule, "range">) => void;
  onDv: (list: string[]) => void;
  onPivot: (p: Omit<Pivot, "source">) => void;
  onChart: (type: Chart["type"]) => void;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const [op, setOp] = useState<CfRule["op"]>(">");
  const [val, setVal] = useState("");
  const [list, setList] = useState("");
  const [rows, setRows] = useState("");
  const [vals, setVals] = useState("");
  const [fn, setFn] = useState<Pivot["fn"]>("sum");
  const sel = "h-8 rounded border bg-background px-2 text-sm";
  const wrap = (title: string, body: ReactNode) => (
    <div className="flex flex-wrap items-center gap-2 border-b bg-muted/40 px-3 py-2 text-sm">
      <span className="font-semibold">{title}</span>
      <span className="rounded bg-background px-1.5 py-0.5 font-mono text-xs">{rangeLabel}</span>
      {body}
      <button
        type="button"
        onClick={onClose}
        className="ml-auto text-xs text-muted-foreground hover:underline"
      >
        {t("Funga")}
      </button>
    </div>
  );
  if (panel === "format")
    return wrap(
      t("Muundo wa namba"),
      (["comma", "decimal", "percent", "currency", "date"] as NumberFormatKind[]).map((k) => (
        <Button key={k} size="sm" variant="outline" onClick={() => onFormat(k)}>
          {
            {
              comma: "1,234",
              decimal: "1,234.00",
              percent: "%",
              currency: "TSh",
              date: "dd/mm/yyyy",
            }[k]
          }
        </Button>
      )),
    );
  if (panel === "cf")
    return wrap(
      "Highlight Cells Rules",
      <>
        <NiceSelect
          value={op}
          onChange={(e) => setOp(e.target.value as CfRule["op"])}
          className={sel}
          aria-label={t("Sharti")}
        >
          <option value=">">{t("Kubwa kuliko")}</option>
          <option value="<">{t("Ndogo kuliko")}</option>
          <option value="=">{t("Sawa na")}</option>
        </NiceSelect>
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder={t("Thamani")}
          className={cn(sel, "w-28")}
        />
        <Button size="sm" onClick={() => val.trim() && onCf({ op, value: val.trim() })}>
          <Paintbrush /> {t("Weka kanuni")}
        </Button>
      </>,
    );
  if (panel === "dv")
    return wrap(
      "Data Validation → List",
      <>
        <input
          value={list}
          onChange={(e) => setList(e.target.value)}
          placeholder={t("Chaguo, zitenganishwe kwa koma")}
          className={cn(sel, "w-64")}
        />
        <Button
          size="sm"
          onClick={() =>
            onDv(
              list
                .split(",")
                .map((x) => x.trim())
                .filter(Boolean),
            )
          }
        >
          <Filter /> {t("Weka orodha")}
        </Button>
      </>,
    );
  if (panel === "pivot")
    return wrap(
      t("PivotTable kutoka eneo lililochaguliwa"),
      headers.length < 2 ? (
        <span className="text-xs text-muted-foreground">
          {t("Chagua jedwali lote pamoja na mstari wa vichwa kwanza.")}
        </span>
      ) : (
        <>
          <label className="text-xs">Rows</label>
          <NiceSelect value={rows} onChange={(e) => setRows(e.target.value)} className={sel}>
            <option value="">—</option>
            {headers.map((h) => (
              <option key={h}>{h}</option>
            ))}
          </NiceSelect>
          <label className="text-xs">Values</label>
          <NiceSelect value={vals} onChange={(e) => setVals(e.target.value)} className={sel}>
            <option value="">—</option>
            {headers.map((h) => (
              <option key={h}>{h}</option>
            ))}
          </NiceSelect>
          <NiceSelect
            value={fn}
            onChange={(e) => setFn(e.target.value as Pivot["fn"])}
            className={sel}
            aria-label="Summarize"
          >
            <option value="sum">Sum</option>
            <option value="count">Count</option>
            <option value="average">Average</option>
          </NiceSelect>
          <Button size="sm" onClick={() => rows && vals && onPivot({ rows, values: vals, fn })}>
            <Table2 /> {t("Tengeneza")}
          </Button>
        </>
      ),
    );
  return wrap(
    t("Chati kutoka eneo lililochaguliwa"),
    (["column", "bar", "line", "pie"] as Chart["type"][]).map((k) => (
      <Button key={k} size="sm" variant="outline" onClick={() => onChart(k)}>
        {{ column: "Column", bar: "Bar", line: "Line", pie: "Pie" }[k]}
      </Button>
    )),
  );
}

const PIE = ["#217346", "#2f9e66", "#5fbf8f", "#9bd7b6", "#0b57d0", "#f59e0b", "#e11d48"];

function MiniChart({
  type,
  data,
}: {
  type: Chart["type"];
  data: { label: string; value: number }[];
}) {
  const W = 320;
  const H = 180;
  const max = Math.max(1, ...data.map((d) => d.value));
  const body = (() => {
    if (!data.length)
      return (
        <text x={W / 2} y={H / 2} textAnchor="middle" fontSize="12" fill="currentColor">
          —
        </text>
      );
    if (type === "pie") {
      const total = data.reduce((a, d) => a + d.value, 0) || 1;
      let a0 = -Math.PI / 2;
      return data.map((d, i) => {
        const a1 = a0 + (d.value / total) * Math.PI * 2;
        const large = a1 - a0 > Math.PI ? 1 : 0;
        const p = `M110,90 L${110 + 70 * Math.cos(a0)},${90 + 70 * Math.sin(a0)} A70,70 0 ${large} 1 ${110 + 70 * Math.cos(a1)},${90 + 70 * Math.sin(a1)} Z`;
        a0 = a1;
        return (
          <g key={i}>
            <path d={p} fill={PIE[i % PIE.length]} stroke="white" />
            <rect x={200} y={20 + i * 18} width={10} height={10} fill={PIE[i % PIE.length]} />
            <text x={215} y={29 + i * 18} fontSize="11" fill="currentColor">
              {d.label}
            </text>
          </g>
        );
      });
    }
    const n = data.length;
    if (type === "bar")
      return data.map((d, i) => {
        const h = (H - 20) / n;
        return (
          <g key={i}>
            <text x={4} y={10 + i * h + h / 2 + 4} fontSize="10" fill="currentColor">
              {d.label.slice(0, 10)}
            </text>
            <rect
              x={70}
              y={10 + i * h + 3}
              width={((W - 80) * d.value) / max}
              height={h - 6}
              rx={2}
              fill="#217346"
            />
          </g>
        );
      });
    const step = (W - 30) / n;
    if (type === "line") {
      const pts = data
        .map((d, i) => `${20 + i * step + step / 2},${H - 25 - ((H - 40) * d.value) / max}`)
        .join(" ");
      return (
        <>
          <polyline points={pts} fill="none" stroke="#217346" strokeWidth={2.5} />
          {data.map((d, i) => (
            <text
              key={i}
              x={20 + i * step + step / 2}
              y={H - 8}
              fontSize="10"
              textAnchor="middle"
              fill="currentColor"
            >
              {d.label.slice(0, 6)}
            </text>
          ))}
        </>
      );
    }
    return data.map((d, i) => {
      const h = ((H - 40) * d.value) / max;
      return (
        <g key={i}>
          <rect
            x={20 + i * step + step * 0.15}
            y={H - 25 - h}
            width={step * 0.7}
            height={h}
            rx={2}
            fill="#217346"
          />
          <text
            x={20 + i * step + step / 2}
            y={H - 8}
            fontSize="10"
            textAnchor="middle"
            fill="currentColor"
          >
            {d.label.slice(0, 6)}
          </text>
        </g>
      );
    });
  })();
  return (
    <figure className="rounded-lg border bg-background p-2">
      <figcaption className="px-1 pb-1 text-xs font-semibold">
        {type[0]!.toUpperCase() + type.slice(1)} chart
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full text-muted-foreground"
        role="img"
        aria-label={`${type} chart`}
      >
        {body}
      </svg>
    </figure>
  );
}

function ToolBtn({
  g,
  onClick,
  label,
  children,
  active,
}: {
  g: boolean;
  onClick: () => void;
  label: string;
  children: ReactNode;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      title={label}
      aria-label={label}
      className={cn(
        "inline-flex h-8 min-w-8 items-center justify-center gap-1 rounded px-2 font-medium transition",
        g ? "hover:bg-black/5 dark:hover:bg-white/10" : "hover:bg-white/15",
        active && (g ? "bg-black/10" : "bg-white/20"),
      )}
    >
      {children}
    </button>
  );
}
