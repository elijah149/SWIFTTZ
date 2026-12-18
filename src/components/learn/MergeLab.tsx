import { ChevronLeft, ChevronRight, Eye, FileStack, Plus } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { pickAny, type MergeCheck, type MergeLab as Spec } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

const fill = (tpl: string, rec: Record<string, string>) =>
  tpl.replace(/«([^»]+)»/g, (_m, k: string) => rec[k] ?? `«${k}»`);

function checkMerge(checks: MergeCheck[], tpl: string, previewed: boolean, merged: number) {
  return checks.map((c) =>
    c.type === "field"
      ? tpl.includes(`«${c.field}»`)
      : c.type === "preview"
        ? previewed
        : merged > 0,
  );
}

/** Word Mail Merge: a letter template + a data source → one document per record. */
export function MergeLab({ spec, onPass }: { spec: Spec; onPass: () => void }) {
  const { t, language } = useI18n();
  const fields = useMemo(() => Object.keys(spec.records[0] ?? {}), [spec.records]);
  const [tpl, setTpl] = useState("");
  const [preview, setPreview] = useState(false);
  const [previewed, setPreviewed] = useState(false);
  const [rec, setRec] = useState(0);
  const [merged, setMerged] = useState(0);
  const [results, setResults] = useState<boolean[] | null>(null);
  const area = useRef<HTMLTextAreaElement>(null);

  const reset = () => {
    setTpl(pickAny(spec.template, language));
    setPreview(false);
    setPreviewed(false);
    setRec(0);
    setMerged(0);
    setResults(null);
  };
  useEffect(reset, [spec, language]);

  const insert = (f: string) => {
    const el = area.current;
    const token = `«${f}»`;
    if (!el) return setTpl((x) => x + token);
    const a = el.selectionStart;
    const b = el.selectionEnd;
    const next = tpl.slice(0, a) + token + tpl.slice(b);
    setTpl(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(a + token.length, a + token.length);
    });
  };

  const check = (m = merged, p = previewed) => {
    const r = checkMerge(spec.checks, tpl, p, m);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };

  return (
    <LabShell
      task={spec.task}
      app="Word · Mailings · SwiftTech"
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={() => check()}
      onReset={reset}
      hint={spec.hint}
    >
      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div className="flex flex-wrap items-center gap-2 border-b bg-[#2b579a] px-3 py-2 text-xs text-white">
          <span className="font-semibold">Mailings</span>
          <NiceSelect
            aria-label={t("Ingiza sehemu ya kuunganisha")}
            value=""
            onChange={(e) => e.target.value && insert(e.target.value)}
            className="h-8 rounded bg-white/95 px-2 text-xs text-slate-900"
          >
            <option value="">{t("Ingiza Merge Field ▾")}</option>
            {fields.map((f) => (
              <option key={f} value={f}>
                «{f}»
              </option>
            ))}
          </NiceSelect>
          <button
            type="button"
            onClick={() => {
              setPreview((v) => !v);
              setPreviewed(true);
            }}
            className={cn(
              "inline-flex h-8 items-center gap-1 rounded px-2 hover:bg-white/15",
              preview && "bg-white/20",
            )}
          >
            <Eye className="size-4" /> Preview Results
          </button>
          {preview && (
            <span className="inline-flex items-center gap-1">
              <button
                type="button"
                aria-label={t("Rekodi iliyotangulia")}
                onClick={() => setRec((r) => Math.max(0, r - 1))}
                className="rounded p-1 hover:bg-white/15"
              >
                <ChevronLeft className="size-4" />
              </button>
              {rec + 1}/{spec.records.length}
              <button
                type="button"
                aria-label={t("Rekodi inayofuata")}
                onClick={() => setRec((r) => Math.min(spec.records.length - 1, r + 1))}
                className="rounded p-1 hover:bg-white/15"
              >
                <ChevronRight className="size-4" />
              </button>
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              setMerged(spec.records.length);
              check(spec.records.length, previewed);
            }}
            className="ml-auto inline-flex h-8 items-center gap-1 rounded bg-white/15 px-2 font-semibold hover:bg-white/25"
          >
            <FileStack className="size-4" /> Finish &amp; Merge
          </button>
        </div>

        <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_260px]">
          <div className="bg-[#e8eaed] p-3 sm:p-5 dark:bg-slate-800">
            {preview ? (
              <div className="min-h-[280px] whitespace-pre-wrap rounded-sm bg-white px-6 py-6 text-[15px] leading-relaxed text-slate-900 shadow-md">
                {fill(tpl, spec.records[rec] ?? {})}
              </div>
            ) : (
              <textarea
                ref={area}
                value={tpl}
                onChange={(e) => setTpl(e.target.value)}
                aria-label={t("Kiolezo cha barua")}
                className="min-h-[280px] w-full resize-y rounded-sm bg-white px-6 py-6 font-[inherit] text-[15px] leading-relaxed text-slate-900 shadow-md outline-none"
              />
            )}
          </div>
          <aside className="border-t p-3 md:border-l md:border-t-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("Chanzo cha data (Excel)")}
            </p>
            <div className="overflow-x-auto rounded border">
              <table className="w-full text-xs">
                <thead className="bg-muted/60">
                  <tr>
                    {fields.map((f) => (
                      <th key={f} className="px-2 py-1 text-left font-semibold">
                        {f}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {spec.records.map((r, i) => (
                    <tr key={i} className={cn("border-t", preview && i === rec && "bg-primary/10")}>
                      {fields.map((f) => (
                        <td key={f} className="px-2 py-1">
                          {r[f]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {fields.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => insert(f)}
                  className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs hover:bg-muted"
                >
                  <Plus className="size-3" /> «{f}»
                </button>
              ))}
            </div>
            {merged > 0 && (
              <p className="mt-3 rounded bg-emerald-50 px-2 py-1.5 text-xs text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
                {merged} {t("nyaraka zimetengenezwa (Letters1.docx)")}
              </p>
            )}
          </aside>
        </div>
      </div>
      <Button variant="link" className="mt-1 h-auto p-0 text-xs" onClick={() => setPreview(false)}>
        {t("Rudi kwenye kiolezo")}
      </Button>
    </LabShell>
  );
}
