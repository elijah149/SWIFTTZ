import { Loader2, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { codeCheck } from "@/lib/learn/code";
import type { CodeLab as CodeSpec } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

type Py = {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (o: { batched: (s: string) => void }) => void;
  setStderr: (o: { batched: (s: string) => void }) => void;
  setStdin: (o: { stdin: () => string | undefined }) => void;
};
declare global {
  interface Window {
    loadPyodide?: (o: { indexURL: string }) => Promise<Py>;
  }
}

const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
let pyPromise: Promise<Py> | null = null;
/** Loads Python (Pyodide) once per page, the first time a learner presses Run. */
function loadPython(): Promise<Py> {
  if (pyPromise) return pyPromise;
  pyPromise = new Promise<Py>((resolve, reject) => {
    const go = () => window.loadPyodide!({ indexURL: PYODIDE }).then(resolve, reject);
    if (window.loadPyodide) {
      void go();
      return;
    }
    const s = document.createElement("script");
    s.src = `${PYODIDE}pyodide.js`;
    s.onload = () => void go();
    s.onerror = () => {
      pyPromise = null;
      reject(new Error("load"));
    };
    document.head.appendChild(s);
  });
  return pyPromise;
}

/** Python editor that runs code in the browser and checks the output. */
export function CodeLab({ spec, onPass }: { spec: CodeSpec; onPass: () => void }) {
  const { t } = useI18n();
  const [code, setCode] = useState(spec.start);
  const [out, setOut] = useState("");
  const [err, setErr] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<boolean[] | null>(null);
  const ta = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    setCode(spec.start);
    setOut("");
    setErr(false);
    setResults(null);
  }, [spec]);

  const run = async (src = code) => {
    setBusy(true);
    setResults(null);
    let text = "";
    let failed = false;
    try {
      setLoading(!pyPromise);
      const py = await loadPython();
      setLoading(false);
      const input = [...(spec.stdin ?? [])];
      py.setStdout({ batched: (s) => (text += s + "\n") });
      py.setStderr({ batched: (s) => (text += s + "\n") });
      py.setStdin({ stdin: () => input.shift() });
      await py.runPythonAsync(src);
    } catch (e) {
      failed = true;
      const msg = e instanceof Error ? e.message : String(e);
      text +=
        msg === "load"
          ? t("Imeshindikana kupakia Python. Hakikisha una intaneti kisha ujaribu tena.")
          : msg.split("\n").slice(-4).join("\n");
    }
    setLoading(false);
    setOut(text);
    setErr(failed);
    setBusy(false);
    return { text, failed };
  };

  const check = async () => {
    const r = await run();
    const res = spec.checks.map((c) => codeCheck(c, code, r.text, r.failed));
    setResults(res);
    if (res.every(Boolean)) onPass();
  };

  return (
    <LabShell
      task={spec.task}
      app="Python"
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={() => void check()}
      onReset={() => {
        setCode(spec.start);
        setOut("");
        setResults(null);
      }}
      onSolve={() => setCode(spec.solution)}
      hint={spec.hint}
    >
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border bg-[#0f172a]">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5 text-xs text-slate-300">
            <span>main.py</span>
            <Button size="sm" className="h-7" onClick={() => void run()} disabled={busy}>
              {busy ? <Loader2 className="animate-spin" /> : <Play />} {t("Endesha msimbo")}
            </Button>
          </div>
          <textarea
            ref={ta}
            value={code}
            spellCheck={false}
            aria-label={t("Msimbo wa Python")}
            onChange={(e) => {
              setResults(null);
              setCode(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Tab") {
                e.preventDefault();
                const el = e.currentTarget;
                const { selectionStart: a, selectionEnd: b } = el;
                const next = code.slice(0, a) + "    " + code.slice(b);
                setCode(next);
                requestAnimationFrame(() => el.setSelectionRange(a + 4, a + 4));
              }
            }}
            rows={Math.max(10, code.split("\n").length + 2)}
            className="block w-full resize-y bg-transparent p-3 font-mono text-[13px] leading-relaxed text-slate-100 outline-none"
          />
        </div>
        <div className="overflow-hidden rounded-xl border bg-background">
          <div className="border-b px-3 py-2 text-xs text-muted-foreground">
            {t("Matokeo (output)")}
            {spec.stdin?.length ? ` · input(): ${spec.stdin.join(", ")}` : ""}
          </div>
          <pre
            aria-live="polite"
            className={cn(
              "min-h-40 whitespace-pre-wrap p-3 font-mono text-[13px]",
              err && "text-destructive",
            )}
          >
            {loading
              ? t("Inapakia Python (mara ya kwanza tu)…")
              : out || t("Bonyeza Endesha msimbo kuona matokeo.")}
          </pre>
        </div>
      </div>
    </LabShell>
  );
}
