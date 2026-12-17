import {
  Archive,
  ArrowLeft,
  Bookmark,
  FileSpreadsheet,
  FileType,
  Hash,
  ScanText,
  Stamp,
  ArrowRight,
  Combine,
  FileDown,
  FileOutput,
  Lock,
  PenLine,
  RotateCw,
  TextCursorInput,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { pickAny, type L, type PdfFile, type PdfLab as Spec } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

type Page = {
  id: string;
  title: string | L;
  blank: boolean;
  rotation: number;
  form: boolean;
  signed: boolean;
  filled: string;
  scanned: boolean;
  bookmark: string;
};
type File = { name: string; sizeKb: number; pages: Page[] };
type State = {
  files: File[];
  extracted: File[];
  password: string;
  merged: boolean;
  watermark: string;
  pageNumbers: boolean;
  exported: string[];
};

const init = (files: PdfFile[]): State => ({
  files: files.map((f) => ({
    name: f.name,
    sizeKb: f.sizeKb,
    pages: f.pages.map((p) => ({
      id: p.id,
      title: p.title,
      blank: !!p.blank,
      rotation: p.rotation ?? 0,
      form: !!p.form,
      signed: false,
      filled: "",
      scanned: !!p.scanned,
      bookmark: "",
    })),
  })),
  extracted: [],
  password: "",
  merged: false,
  watermark: "",
  pageNumbers: false,
  exported: [],
});

const fmtSize = (kb: number) =>
  kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.round(kb)} KB`;

function checkPdf(spec: Spec, s: State): boolean[] {
  const main = s.files[0];
  const ids = main?.pages.map((p) => p.id) ?? [];
  return spec.checks.map((c) => {
    switch (c.type) {
      case "order":
        return ids.join() === c.ids.join();
      case "upright":
        return (main?.pages ?? []).every((p) => p.rotation % 360 === 0);
      case "removed":
        return !ids.includes(c.id);
      case "signed":
        return !!main?.pages.find((p) => p.id === c.id)?.signed;
      case "filled":
        return (main?.pages.find((p) => p.id === c.id)?.filled.trim().length ?? 0) >= 3;
      case "protected":
        return s.password.length >= 4;
      case "maxSize":
        return (main?.sizeKb ?? Infinity) <= c.kb;
      case "merged":
        return s.merged && s.files.length === 1;
      case "extracted":
        return s.extracted.some((f) => f.pages.map((p) => p.id).join() === c.ids.join());
      case "ocr":
        return (main?.pages ?? []).every((p) => !p.scanned);
      case "watermark":
        return (
          s.watermark.trim() !== "" && s.watermark.toLowerCase().includes(c.text.toLowerCase())
        );
      case "pageNumbers":
        return s.pageNumbers;
      case "bookmark":
        return !!main?.pages.find((p) => p.id === c.id)?.bookmark.trim();
      case "exported":
        return s.exported.includes(c.format);
    }
  });
}

export function PdfLab({ spec, onPass }: { spec: Spec; onPass: () => void }) {
  const { t, language } = useI18n();
  const [s, setS] = useState<State>(() => init(spec.files));
  const [fi, setFi] = useState(0);
  const [sel, setSel] = useState<string[]>([]);
  const [results, setResults] = useState<boolean[] | null>(null);
  const [pw, setPw] = useState<string | null>(null);
  const [fill, setFill] = useState<string | null>(null);
  const [log, setLog] = useState<string>("");

  const reset = () => {
    setS(init(spec.files));
    setFi(0);
    setSel([]);
    setResults(null);
    setPw(null);
    setFill(null);
    setLog("");
  };
  useEffect(reset, [spec]);

  const file = s.files[fi] ?? s.files[0]!;
  const update = (fn: (f: File) => File) =>
    setS((st) => ({ ...st, files: st.files.map((f, i) => (i === fi ? fn(f) : f)) }));
  const onSel = (fn: (p: Page) => Page) =>
    update((f) => ({ ...f, pages: f.pages.map((p) => (sel.includes(p.id) ? fn(p) : p)) }));
  const need = () => {
    if (sel.length) return true;
    setLog(t("Chagua ukurasa kwanza (bofya picha ya ukurasa)."));
    return false;
  };

  const rotate = () =>
    need() &&
    (onSel((p) => ({ ...p, rotation: (p.rotation + 90) % 360 })),
    setLog(t("Umezungusha ukurasa kwa 90°.")));
  const remove = () => {
    if (!need()) return;
    update((f) => ({
      ...f,
      sizeKb: f.sizeKb * (1 - sel.length / Math.max(1, f.pages.length)) * 1.0,
      pages: f.pages.filter((p) => !sel.includes(p.id)),
    }));
    setLog(t("Ukurasa umefutwa."));
    setSel([]);
  };
  const shift = (d: number) => {
    if (!need() || sel.length !== 1) return;
    update((f) => {
      const i = f.pages.findIndex((p) => p.id === sel[0]);
      const j = i + d;
      if (i < 0 || j < 0 || j >= f.pages.length) return f;
      const pages = [...f.pages];
      [pages[i], pages[j]] = [pages[j]!, pages[i]!];
      return { ...f, pages };
    });
  };
  const merge = () => {
    if (s.files.length < 2) {
      setLog(t("Kuna faili moja tu, hakuna cha kuunganisha."));
      return;
    }
    setS((st) => ({
      ...st,
      merged: true,
      files: [
        {
          name: "merged.pdf",
          sizeKb: st.files.reduce((a, f) => a + f.sizeKb, 0),
          pages: st.files.flatMap((f) => f.pages),
        },
      ],
    }));
    setFi(0);
    setSel([]);
    setLog(t("Faili zimeunganishwa kuwa merged.pdf."));
  };
  const extract = () => {
    if (!need()) return;
    const pages = file.pages.filter((p) => sel.includes(p.id));
    setS((st) => ({
      ...st,
      extracted: [
        ...st.extracted,
        { name: `extract-${st.extracted.length + 1}.pdf`, sizeKb: 90 * pages.length, pages },
      ],
    }));
    setLog(`${t("Umetoa kurasa")} ${pages.length} ${t("kwenda faili jipya")}.`);
  };
  const sign = () =>
    need() && (onSel((p) => ({ ...p, signed: true })), setLog(t("Sahihi imewekwa.")));
  const compress = () => {
    update((f) => ({ ...f, sizeKb: Math.round(f.sizeKb * 0.32) }));
    setLog(t("Faili imebanwa."));
  };

  const tools = spec.tools ?? [];
  const [wm, setWm] = useState<string | null>(null);
  const [bm, setBm] = useState<string | null>(null);
  const ocr = () => {
    update((f) => ({ ...f, pages: f.pages.map((p) => ({ ...p, scanned: false })) }));
    setLog(t("OCR imekamilika: maandishi sasa yanatafutika na kunakilika."));
  };
  const exportAs = (fmt: string) => {
    setS((st) => ({ ...st, exported: [...new Set([...st.exported, fmt])] }));
    setLog(`${t("Imehamishwa kama")} ${fmt === "pdfa" ? "PDF/A" : "." + fmt}`);
  };

  const check = () => {
    const r = checkPdf(spec, s);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };

  const formPage = file.pages.find((p) => sel.includes(p.id) && p.form);

  const Tool = ({
    on,
    icon: I,
    label,
    disabled,
  }: {
    on: () => void;
    icon: typeof RotateCw;
    label: string;
    disabled?: boolean;
  }) => (
    <button
      type="button"
      onClick={on}
      disabled={disabled}
      className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium hover:bg-black/5 disabled:opacity-40 dark:hover:bg-white/10"
    >
      <I className="size-4 text-[#d32f2f]" /> {label}
    </button>
  );

  return (
    <LabShell
      task={spec.task}
      app="PDF Tools · SwiftTech"
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={check}
      onReset={reset}
      hint={spec.hint}
    >
      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div className="flex flex-wrap items-center gap-1 border-b bg-[#fdf3f2] px-2 py-1 dark:bg-red-500/10">
          <Tool on={rotate} icon={RotateCw} label={t("Zungusha")} />
          <Tool on={remove} icon={Trash2} label={t("Futa")} />
          <Tool on={() => shift(-1)} icon={ArrowLeft} label={t("Sogeza")} />
          <Tool on={() => shift(1)} icon={ArrowRight} label={t("Sogeza")} />
          <Tool
            on={merge}
            icon={Combine}
            label={t("Unganisha (Merge)")}
            disabled={s.files.length < 2}
          />
          <Tool on={extract} icon={FileOutput} label={t("Toa kurasa (Split)")} />
          <Tool on={sign} icon={PenLine} label={t("Weka sahihi")} />
          <Tool
            on={() =>
              formPage ? setFill(formPage.filled) : setLog(t("Chagua ukurasa wenye fomu."))
            }
            icon={TextCursorInput}
            label={t("Jaza fomu")}
          />
          <Tool on={compress} icon={FileDown} label={t("Banisha")} />
          <Tool on={() => setPw(s.password)} icon={Lock} label={t("Weka nenosiri")} />
          {tools.includes("ocr") && <Tool on={ocr} icon={ScanText} label="OCR" />}
          {tools.includes("watermark") && (
            <Tool on={() => setWm(s.watermark)} icon={Stamp} label="Watermark" />
          )}
          {tools.includes("pageNumbers") && (
            <Tool
              on={() => {
                setS((st) => ({ ...st, pageNumbers: !st.pageNumbers }));
                setLog(t("Namba za kurasa zimebadilishwa."));
              }}
              icon={Hash}
              label={t("Namba za kurasa")}
            />
          )}
          {tools.includes("bookmark") && (
            <Tool
              on={() =>
                need() ? setBm(file.pages.find((p) => p.id === sel[0])?.bookmark ?? "") : undefined
              }
              icon={Bookmark}
              label="Bookmark"
            />
          )}
          {tools.includes("export") && (
            <>
              <Tool on={() => exportAs("docx")} icon={FileType} label={t("Hamisha → Word")} />
              <Tool
                on={() => exportAs("xlsx")}
                icon={FileSpreadsheet}
                label={t("Hamisha → Excel")}
              />
              <Tool on={() => exportAs("pdfa")} icon={Archive} label="PDF/A" />
            </>
          )}
        </div>
        {wm !== null && (
          <div className="flex flex-wrap items-center gap-2 border-b bg-muted/40 px-3 py-2 text-sm">
            <input
              autoFocus
              value={wm}
              onChange={(e) => setWm(e.target.value)}
              placeholder={t("Maandishi ya watermark")}
              className="h-8 w-56 rounded border bg-background px-2"
            />
            <Button
              size="sm"
              onClick={() => {
                setS((st) => ({ ...st, watermark: wm }));
                setWm(null);
                setLog(t("Watermark imewekwa kwenye kurasa zote."));
              }}
            >
              {t("Hifadhi")}
            </Button>
          </div>
        )}
        {bm !== null && (
          <div className="flex flex-wrap items-center gap-2 border-b bg-muted/40 px-3 py-2 text-sm">
            <input
              autoFocus
              value={bm}
              onChange={(e) => setBm(e.target.value)}
              placeholder={t("Jina la bookmark")}
              className="h-8 w-56 rounded border bg-background px-2"
            />
            <Button
              size="sm"
              onClick={() => {
                update((f) => ({
                  ...f,
                  pages: f.pages.map((p) => (sel.includes(p.id) ? { ...p, bookmark: bm } : p)),
                }));
                setBm(null);
                setLog(t("Bookmark imeongezwa."));
              }}
            >
              {t("Hifadhi")}
            </Button>
          </div>
        )}

        {pw !== null && (
          <div className="flex flex-wrap items-center gap-2 border-b bg-muted/40 px-3 py-2 text-sm">
            <input
              type="password"
              autoFocus
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder={t("Nenosiri (angalau herufi 4)")}
              className="h-8 w-56 rounded border bg-background px-2"
            />
            <Button
              size="sm"
              onClick={() => {
                setS((st) => ({ ...st, password: pw }));
                setPw(null);
                setLog(
                  pw.length >= 4 ? t("Faili imelindwa kwa nenosiri.") : t("Nenosiri ni fupi mno."),
                );
              }}
            >
              {t("Hifadhi")}
            </Button>
          </div>
        )}
        {fill !== null && formPage && (
          <div className="flex flex-wrap items-center gap-2 border-b bg-muted/40 px-3 py-2 text-sm">
            <label className="text-xs font-medium">{t("Jina kamili")}</label>
            <input
              autoFocus
              value={fill}
              onChange={(e) => setFill(e.target.value)}
              className="h-8 w-56 rounded border bg-background px-2"
            />
            <Button
              size="sm"
              onClick={() => {
                update((f) => ({
                  ...f,
                  pages: f.pages.map((p) => (p.id === formPage.id ? { ...p, filled: fill } : p)),
                }));
                setFill(null);
                setLog(t("Fomu imejazwa."));
              }}
            >
              {t("Hifadhi")}
            </Button>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 border-b px-3 py-2 text-xs">
          {s.files.map((f, i) => (
            <button
              key={f.name + i}
              type="button"
              onClick={() => {
                setFi(i);
                setSel([]);
              }}
              className={cn(
                "rounded-md border px-2.5 py-1 font-medium",
                i === fi ? "border-[#d32f2f] bg-[#d32f2f]/10" : "bg-muted/40",
              )}
            >
              📄 {f.name} · {fmtSize(f.sizeKb)}
            </button>
          ))}
          {s.extracted.map((f) => (
            <span
              key={f.name}
              className="rounded-md border border-dashed px-2.5 py-1 text-muted-foreground"
            >
              ⤴ {f.name} ({f.pages.length})
            </span>
          ))}
          {s.password.length >= 4 && (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
              <Lock className="size-3" /> {t("Imelindwa")}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 bg-[#525659] p-4 sm:grid-cols-3 md:grid-cols-4">
          {file.pages.map((p, i) => {
            const on = sel.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={(e) =>
                  setSel((cur) =>
                    e.ctrlKey || e.metaKey || e.shiftKey
                      ? cur.includes(p.id)
                        ? cur.filter((x) => x !== p.id)
                        : [...cur, p.id]
                      : [p.id],
                  )
                }
                className="group flex flex-col items-center gap-1.5 text-white"
                aria-pressed={on}
              >
                <span
                  className={cn(
                    "relative flex aspect-[1/1.3] w-full max-w-[130px] flex-col gap-1 overflow-hidden rounded-sm bg-white p-2.5 text-left shadow-lg ring-offset-2 ring-offset-[#525659] transition-transform",
                    on && "ring-4 ring-sky-400",
                  )}
                  style={{ transform: `rotate(${p.rotation}deg)` }}
                >
                  {s.watermark && (
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[13px] font-bold uppercase tracking-widest text-rose-500/30 [transform:rotate(-35deg)]">
                      {s.watermark}
                    </span>
                  )}
                  {s.pageNumbers && (
                    <span className="absolute bottom-1 left-0 right-0 text-center text-[8px] text-slate-500">
                      {i + 1}
                    </span>
                  )}
                  {p.scanned && (
                    <span className="absolute right-1 top-1 rounded bg-amber-200 px-1 text-[7px] font-bold text-amber-900">
                      SCAN
                    </span>
                  )}
                  {!p.blank && (
                    <>
                      <span className="text-[9px] font-bold leading-tight text-slate-800">
                        {pickAny(p.title, language)}
                      </span>
                      {Array.from({ length: 6 }, (_, k) => (
                        <span
                          key={k}
                          className="h-1 rounded bg-slate-200"
                          style={{ width: `${60 + ((k * 37 + i * 13) % 40)}%` }}
                        />
                      ))}
                      {p.form && (
                        <span className="mt-1 rounded border border-dashed border-sky-400 px-1 py-0.5 text-[8px] text-sky-700">
                          {p.filled || t("Jina: ______")}
                        </span>
                      )}
                      {p.signed && (
                        <span className="mt-auto self-end font-serif text-[13px] italic text-blue-700">
                          ~ Sign ✓
                        </span>
                      )}
                    </>
                  )}
                </span>
                <span className="text-[11px] opacity-80">
                  {i + 1}
                  {p.bookmark && ` · 🔖 ${p.bookmark}`}
                </span>
              </button>
            );
          })}
          {file.pages.length === 0 && (
            <p className="col-span-full py-10 text-center text-sm text-white/70">
              {t("Hakuna kurasa.")}
            </p>
          )}
        </div>
        {log && <p className="border-t px-3 py-2 text-xs text-muted-foreground">{log}</p>}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {t("Bofya ukurasa kuuchagua. Ctrl + bofya huchagua kurasa kadhaa.")}
      </p>
    </LabShell>
  );
}
