import { ArrowDown, ArrowUp } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { writeCheck } from "@/lib/learn/write";
import { useI18n } from "@/lib/i18n";
import {
  l,
  type CalcLab as CalcSpec,
  type MatchLab as MatchSpec,
  type OrderLab as OrderSpec,
  type WriteLab as WriteLabSpec,
} from "@/lib/learn/types";
import { cn } from "@/lib/utils";

/** Deterministic shuffle so the same lab always starts the same (and never already solved). */
function shuffle<T>(arr: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    const j = Math.abs(h) % (i + 1);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  if (out.length > 1 && out.every((x, i) => x === arr[i])) out.push(out.shift()!);
  return out;
}

// ---- put steps in order -----------------------------------------------------

export function OrderLab({ spec, onPass }: { spec: OrderSpec; onPass: () => void }) {
  const { t } = useI18n();
  const start = useMemo(() => shuffle(spec.items, spec.items.join("|")), [spec.items]);
  const [items, setItems] = useState(start);
  const [results, setResults] = useState<boolean[] | null>(null);
  useEffect(() => {
    setItems(start);
    setResults(null);
  }, [start]);
  const move = (i: number, d: number) =>
    setItems((x) => {
      const j = i + d;
      if (j < 0 || j >= x.length) return x;
      const n = [...x];
      [n[i], n[j]] = [n[j]!, n[i]!];
      return n;
    });
  const check = () => {
    const correct = items.filter((x, i) => x === spec.items[i]).length;
    const r = [correct === spec.items.length];
    setResults(r);
    if (r[0]) onPass();
  };
  return (
    <LabShell
      task={spec.task}
      app={t("Panga kwa mpangilio sahihi")}
      labels={[l("Hatua zote ziko kwa mpangilio sahihi", "Every step is in the right order")]}
      results={results}
      onCheck={check}
      onReset={() => {
        setItems(start);
        setResults(null);
      }}
      hint={spec.hint}
    >
      <ol className="mx-auto max-w-2xl space-y-2">
        {items.map((it, i) => {
          const ok = results && it === spec.items[i];
          return (
            <li
              key={it}
              className={cn(
                "flex items-center gap-3 rounded-xl border bg-background px-3 py-2.5 text-sm shadow-sm",
                results && (ok ? "border-emerald-400" : "border-destructive/60"),
              )}
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {i + 1}
              </span>
              <span className="flex-1">{it}</span>
              <button
                type="button"
                aria-label={`${t("Sogeza juu")}: ${it}`}
                onClick={() => move(i, -1)}
                className="rounded p-1.5 hover:bg-muted disabled:opacity-30"
                disabled={i === 0}
              >
                <ArrowUp className="size-4" />
              </button>
              <button
                type="button"
                aria-label={`${t("Sogeza chini")}: ${it}`}
                onClick={() => move(i, 1)}
                className="rounded p-1.5 hover:bg-muted disabled:opacity-30"
                disabled={i === items.length - 1}
              >
                <ArrowDown className="size-4" />
              </button>
            </li>
          );
        })}
      </ol>
    </LabShell>
  );
}

// ---- sort items into groups -------------------------------------------------

export function MatchLab({ spec, onPass }: { spec: MatchSpec; onPass: () => void }) {
  const { t } = useI18n();
  const order = useMemo(
    () =>
      shuffle(
        spec.items.map((x) => x.text),
        spec.groups.join("|"),
      ),
    [spec],
  );
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [active, setActive] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[] | null>(null);
  useEffect(() => {
    setPlaced({});
    setActive(null);
    setResults(null);
  }, [spec]);
  const truth = Object.fromEntries(spec.items.map((x) => [x.text, x.group]));
  const check = () => {
    const allPlaced = spec.items.every((x) => placed[x.text]);
    const right = spec.items.every((x) => placed[x.text] === x.group);
    const r = [allPlaced, right];
    setResults(r);
    if (r.every(Boolean)) onPass();
  };
  const pool = order.filter((x) => !placed[x]);
  const chip = (text: string) => {
    const wrong = results && placed[text] && placed[text] !== truth[text];
    return (
      <button
        key={text}
        type="button"
        onClick={() => setActive(active === text ? null : text)}
        aria-pressed={active === text}
        className={cn(
          "rounded-full border bg-background px-3 py-1.5 text-left text-sm shadow-sm transition",
          active === text && "border-primary bg-primary/10 ring-2 ring-primary/30",
          wrong && "border-destructive text-destructive",
        )}
      >
        {text}
      </button>
    );
  };
  return (
    <LabShell
      task={spec.task}
      app={t("Linganisha na kundi sahihi")}
      labels={[
        l("Kila kipengele kimewekwa kwenye kundi", "Every item is placed in a group"),
        l("Vyote viko kwenye kundi sahihi", "Every item is in the right group"),
      ]}
      results={results}
      onCheck={check}
      onReset={() => {
        setPlaced({});
        setResults(null);
      }}
      hint={spec.hint}
    >
      <p className="mb-2 text-xs text-muted-foreground">
        {t("Bofya kipengele, kisha bofya kundi lake.")}
      </p>
      <div className="mb-4 flex min-h-12 flex-wrap gap-2 rounded-xl border border-dashed bg-background/60 p-3">
        {pool.length ? (
          pool.map(chip)
        ) : (
          <span className="text-xs text-muted-foreground">{t("Vipengele vyote vimewekwa.")}</span>
        )}
      </div>
      <div
        className={cn("grid gap-3", spec.groups.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2")}
      >
        {spec.groups.map((g) => (
          <div
            key={g}
            role="button"
            tabIndex={0}
            aria-label={g}
            onClick={() => {
              if (!active) return;
              setPlaced((p) => ({ ...p, [active]: g }));
              setActive(null);
              setResults(null);
            }}
            onKeyDown={(e) => {
              if ((e.key === "Enter" || e.key === " ") && active) {
                e.preventDefault();
                setPlaced((p) => ({ ...p, [active]: g }));
                setActive(null);
              }
            }}
            className={cn(
              "min-h-28 rounded-xl border-2 bg-background p-3 transition",
              active ? "cursor-pointer border-primary/50 hover:bg-primary/5" : "border-border",
            )}
          >
            <p className="mb-2 text-sm font-semibold">{g}</p>
            <div className="flex flex-wrap gap-2">
              {order
                .filter((x) => placed[x] === g)
                .map((x) => (
                  <span key={x} className="inline-flex items-center gap-1">
                    {chip(x)}
                    <button
                      type="button"
                      aria-label={`${t("Ondoa")}: ${x}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlaced((p) => {
                          const n = { ...p };
                          delete n[x];
                          return n;
                        });
                      }}
                      className="text-xs text-muted-foreground"
                    >
                      ×
                    </button>
                  </span>
                ))}
            </div>
          </div>
        ))}
      </div>
    </LabShell>
  );
}

// ---- numeric answers ----------------------------------------------------------

export function CalcLab({ spec, onPass }: { spec: CalcSpec; onPass: () => void }) {
  const { t } = useI18n();
  const [vals, setVals] = useState<string[]>(() => spec.questions.map(() => ""));
  const [results, setResults] = useState<boolean[] | null>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    setVals(spec.questions.map(() => ""));
    setResults(null);
    setShow(false);
  }, [spec]);
  const check = () => {
    const r = spec.questions.map((q, i) => {
      const n = Number((vals[i] ?? "").replace(/,/g, ""));
      if (!Number.isFinite(n) || (vals[i] ?? "").trim() === "") return false;
      const tol = q.tol ?? 0.02;
      return Math.abs(n - q.answer) <= Math.max(1e-9, Math.abs(q.answer) * tol);
    });
    setResults(r);
    if (r.every(Boolean)) onPass();
  };
  return (
    <LabShell
      task={spec.task}
      app={t("Kikokotoo cha mazoezi")}
      labels={spec.questions.map((q) => l(q.label, q.label))}
      results={results}
      onCheck={check}
      onReset={() => {
        setVals(spec.questions.map(() => ""));
        setResults(null);
      }}
      onSolve={spec.working ? () => setShow(true) : undefined}
      hint={spec.hint}
    >
      <div className="mx-auto grid max-w-2xl gap-3">
        {spec.questions.map((q, i) => (
          <label
            key={i}
            className="flex flex-wrap items-center gap-3 rounded-xl border bg-background p-3 text-sm"
          >
            <span className="min-w-0 flex-1 font-medium">{q.label}</span>
            <span className="flex items-center gap-2">
              <input
                inputMode="decimal"
                value={vals[i]}
                onChange={(e) => {
                  setResults(null);
                  setVals((v) => v.map((x, k) => (k === i ? e.target.value : x)));
                }}
                className={cn(
                  "h-10 w-32 rounded-lg border bg-background px-3 text-right font-mono",
                  results && (results[i] ? "border-emerald-500" : "border-destructive"),
                )}
                aria-label={q.label}
              />
              {q.unit && <span className="w-10 text-muted-foreground">{q.unit}</span>}
            </span>
          </label>
        ))}
        {show && spec.working && (
          <pre className="whitespace-pre-wrap rounded-xl border bg-muted/40 p-3 font-mono text-xs leading-relaxed">
            {spec.working}
          </pre>
        )}
      </div>
    </LabShell>
  );
}

type WriteSpec = WriteLabSpec;

/** Writing exercise: type a caption, email, proposal or prompt; rules are checked live. */
export function WriteLab({ spec, onPass }: { spec: WriteSpec; onPass: () => void }) {
  const { t } = useI18n();
  const [text, setText] = useState(spec.start ?? "");
  const [results, setResults] = useState<boolean[] | null>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    setText(spec.start ?? "");
    setResults(null);
    setShow(false);
  }, [spec]);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const check = () => {
    const r = spec.checks.map((c) => writeCheck(c, text));
    setResults(r);
    if (r.every(Boolean)) onPass();
  };
  return (
    <LabShell
      task={spec.task}
      app={t("Kihariri cha maandishi")}
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={check}
      onReset={() => {
        setText(spec.start ?? "");
        setResults(null);
      }}
      onSolve={spec.example ? () => setShow(true) : undefined}
      hint={spec.hint}
    >
      <div className="mx-auto max-w-2xl space-y-2">
        <textarea
          value={text}
          onChange={(e) => {
            setResults(null);
            setText(e.target.value);
          }}
          rows={spec.rows ?? 6}
          placeholder={spec.placeholder}
          aria-label={t("Andika jibu lako hapa")}
          className="w-full rounded-xl border bg-background p-3 text-[15px] leading-relaxed"
        />
        <p className="text-right text-xs text-muted-foreground">
          {text.length} {t("herufi")} · {words} {t("maneno")}
        </p>
        {show && spec.example && (
          <div className="rounded-xl border bg-muted/40 p-3 text-sm">
            <p className="mb-1 font-medium">{t("Mfano wa jibu zuri")}</p>
            <p className="whitespace-pre-wrap">{spec.example}</p>
          </div>
        )}
      </div>
    </LabShell>
  );
}
