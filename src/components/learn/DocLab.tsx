import {
  AlignCenter,
  Check,
  CheckCheck,
  Hash,
  ListTree,
  Superscript,
  X,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Highlighter,
  Italic,
  List,
  ListOrdered,
  MessageSquarePlus,
  Redo2,
  Replace,
  RemoveFormatting,
  Table,
  Underline,
  Undo2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { pickAny, type DocCheck, type DocLab as Spec } from "@/lib/learn/types";
import { cn } from "@/lib/utils";

const norm = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();

const MARKS: Record<"b" | "i" | "u" | "mark", string> = {
  b: 'b, strong, [style*="font-weight: bold"], [style*="font-weight: 700"]',
  i: 'i, em, [style*="italic"]',
  u: 'u, [style*="underline"]',
  mark: 'mark, [style*="background-color"]',
};

function alignOf(el: Element): string {
  const a = getComputedStyle(el).textAlign;
  if (a === "start" || a === "-webkit-left") return "left";
  if (a === "-webkit-center") return "center";
  if (a === "end") return "right";
  return a;
}

function checkDoc(
  root: HTMLElement,
  checks: DocCheck[],
  header: HTMLElement | null,
  footer: HTMLElement | null,
): boolean[] {
  const text = norm(root.innerText);
  const withText = (sel: string, t?: string) =>
    Array.from(root.querySelectorAll(sel)).filter(
      (el) => !t || norm(el.textContent ?? "").includes(norm(t)),
    );
  return checks.map((c) => {
    switch (c.type) {
      case "contains":
        return text.includes(norm(c.text));
      case "absent":
        return !text.includes(norm(c.text));
      case "tag":
        return withText(c.tag, c.text).length >= (c.min ?? 1);
      case "align": {
        const els = withText(c.tag, c.text);
        return els.length > 0 && els.every((el) => alignOf(el) === c.value);
      }
      case "mark":
        return withText(MARKS[c.mark], c.text).length > 0;
      case "list":
        return Array.from(root.querySelectorAll(c.ordered ? "ol" : "ul")).some(
          (l) => l.querySelectorAll(":scope > li").length >= c.min,
        );
      case "table":
        return Array.from(root.querySelectorAll("table")).some((tb) => {
          const rows = tb.querySelectorAll("tr");
          return (
            rows.length >= c.minRows &&
            (rows[0]?.querySelectorAll("td,th").length ?? 0) >= c.minCols
          );
        });
      case "comment":
        return root.querySelector("[data-comment]") !== null;
      case "toc":
        return root.querySelector("[data-toc] p.toc-1") !== null;
      case "footnote":
        return (
          root.querySelectorAll("sup[data-fn]").length >= (c.min ?? 1) &&
          root.querySelector("[data-footnotes] p") !== null
        );
      case "noRevisions":
        return root.querySelector("ins, del") === null;
      case "header":
        return norm(header?.innerText ?? "").includes(norm(c.text));
      case "pageNumber":
        return !!footer?.querySelector("[data-page]") || !!header?.querySelector("[data-page]");
    }
  });
}

export function DocLab({ spec, onPass }: { spec: Spec; onPass: () => void }) {
  const { t, language } = useI18n();
  const g = spec.flavor === "gdocs";
  const ref = useRef<HTMLDivElement>(null);
  const [results, setResults] = useState<boolean[] | null>(null);
  const [find, setFind] = useState<{ open: boolean; a: string; b: string; n: number | null }>({
    open: false,
    a: "",
    b: "",
    n: null,
  });
  const [comments, setComments] = useState<string[]>([]);

  const load = () => {
    if (ref.current) ref.current.innerHTML = pickAny(spec.html, language);
    if (headRef.current) headRef.current.innerHTML = "";
    if (footRef.current) footRef.current.innerHTML = "";
    setFootnote(null);
    setResults(null);
    setComments([]);
  };
  useEffect(load, [spec, language]);

  const exec = (cmd: string, value?: string) => {
    ref.current?.focus();
    document.execCommand("styleWithCSS", false, cmd === "hiliteColor" ? "true" : "false");
    document.execCommand(cmd, false, value);
  };

  const insertTable = () => {
    const cells = (tag: string, n: number, row: number) =>
      Array.from(
        { length: n },
        (_, i) => `<${tag}>${row === 0 ? `${t("Kichwa cha safu")} ${i + 1}` : "&nbsp;"}</${tag}>`,
      ).join("");
    exec(
      "insertHTML",
      `<table><tbody>${[0, 1, 2].map((r) => `<tr>${cells(r === 0 ? "th" : "td", 3, r)}</tr>`).join("")}</tbody></table><p><br></p>`,
    );
  };

  const headRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const feats = spec.features ?? [];
  const [footnote, setFootnote] = useState<string | null>(null);
  const fnRange = useRef<Range | null>(null);

  const buildToc = () => {
    const root = ref.current;
    if (!root) return "";
    const hs = Array.from(root.querySelectorAll("h1, h2")).filter((h) => !h.closest("[data-toc]"));
    const rows = hs
      .map(
        (h, i) =>
          `<p class="toc-${h.tagName === "H1" ? 1 : 2}"><span>${(h.textContent ?? "").replace(/</g, "&lt;")}</span><span>${1 + Math.floor(i / 3)}</span></p>`,
      )
      .join("");
    return `<p class="doc-toc-title">${t("Yaliyomo")}</p>${rows || `<p class="toc-empty">${t("Hakuna vichwa (Headings) bado.")}</p>`}`;
  };
  const insertToc = () => {
    const root = ref.current;
    if (!root) return;
    const existing = root.querySelector("[data-toc]");
    if (existing) {
      existing.innerHTML = buildToc();
      return;
    }
    const nav = document.createElement("div");
    nav.dataset["toc"] = "1";
    nav.contentEditable = "false";
    nav.className = "doc-toc";
    nav.innerHTML = buildToc();
    root.insertBefore(nav, root.firstChild);
  };
  const startFootnote = () => {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || !ref.current?.contains(sel.anchorNode)) return;
    const r = sel.getRangeAt(0).cloneRange();
    r.collapse(false);
    fnRange.current = r;
    setFootnote("");
  };
  const saveFootnote = () => {
    const root = ref.current;
    const r = fnRange.current;
    if (root && r) {
      const n = root.querySelectorAll("sup[data-fn]").length + 1;
      const sup = document.createElement("sup");
      sup.dataset["fn"] = String(n);
      sup.textContent = String(n);
      r.insertNode(sup);
      let box = root.querySelector("[data-footnotes]");
      if (!box) {
        box = document.createElement("div");
        box.setAttribute("data-footnotes", "1");
        box.className = "doc-footnotes";
        root.appendChild(box);
      }
      const p = document.createElement("p");
      p.textContent = `${n}. ${(footnote ?? "").trim() || t("Chanzo")}`;
      box.appendChild(p);
    }
    fnRange.current = null;
    setFootnote(null);
  };
  const revise = (accept: boolean, all: boolean) => {
    const root = ref.current;
    if (!root) return;
    let targets: Element[];
    if (all) targets = Array.from(root.querySelectorAll("ins, del"));
    else {
      const node = window.getSelection()?.anchorNode;
      const el = node instanceof Element ? node : node?.parentElement;
      const hit = el?.closest("ins, del");
      targets = hit && root.contains(hit) ? [hit] : [];
    }
    for (const el of targets) {
      const keep = (el.tagName === "INS") === accept;
      if (keep) el.replaceWith(...Array.from(el.childNodes));
      else el.remove();
    }
  };
  const pageNumber = () => {
    const f = footRef.current;
    if (!f || f.querySelector("[data-page]")) return;
    const s2 = document.createElement("span");
    s2.dataset["page"] = "1";
    s2.contentEditable = "false";
    s2.className = "doc-page-no";
    s2.textContent = `${t("Ukurasa")} 1`;
    f.appendChild(s2);
  };

  const savedRange = useRef<Range | null>(null);
  const [commenting, setCommenting] = useState<string | null>(null);
  const startComment = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !ref.current?.contains(sel.anchorNode)) {
      setCommenting(null);
      return;
    }
    savedRange.current = sel.getRangeAt(0).cloneRange();
    setCommenting("");
  };
  const saveComment = () => {
    const r = savedRange.current;
    const text = (commenting ?? "").trim() || t("Maoni");
    if (r) {
      const span = document.createElement("span");
      span.dataset["comment"] = text;
      span.className = "doc-comment";
      try {
        r.surroundContents(span);
        setComments((c) => [...c, text]);
      } catch {
        /* selection crossed paragraphs */
      }
    }
    savedRange.current = null;
    setCommenting(null);
  };

  const replaceAll = () => {
    const root = ref.current;
    if (!root || !find.a) return;
    let n = 0;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const re = new RegExp(find.a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const v = node.nodeValue ?? "";
      const m = v.match(re);
      if (m) {
        n += m.length;
        node.nodeValue = v.replace(re, find.b);
      }
    }
    setFind((f) => ({ ...f, n }));
  };

  const check = () => {
    if (!ref.current) return;
    const r = checkDoc(ref.current, spec.checks, headRef.current, footRef.current);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };

  const B = ({
    on,
    label,
    children,
    active,
  }: {
    on: () => void;
    label: string;
    children: React.ReactNode;
    active?: boolean;
  }) => (
    <button
      type="button"
      title={label}
      aria-label={label}
      onMouseDown={(e) => e.preventDefault()}
      onClick={on}
      className={cn(
        "inline-flex h-8 min-w-8 items-center justify-center gap-1 rounded px-1.5 text-xs font-medium text-foreground/80 hover:bg-black/5 dark:hover:bg-white/10",
        active && "bg-primary/15",
      )}
    >
      {children}
    </button>
  );
  const sep = <span className="mx-1 h-5 w-px bg-border" aria-hidden />;

  return (
    <LabShell
      task={spec.task}
      app={g ? "Google Docs · SwiftTech" : "Word · SwiftTech"}
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={check}
      onReset={load}
      hint={spec.hint}
    >
      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        {!g && (
          <div className="flex gap-4 bg-[#2b579a] px-3 py-1.5 text-xs text-white/90">
            <span className="font-semibold text-white">{t("Mwanzo")}</span>
            <span>{t("Ingiza")}</span>
            <span>{t("Mpangilio")}</span>
            <span>{t("Kagua")}</span>
          </div>
        )}
        <div
          className={cn(
            "flex flex-wrap items-center gap-0.5 border-b px-2 py-1",
            g ? "bg-[#edf2fa] dark:bg-slate-900" : "bg-muted/60",
          )}
        >
          <B on={() => exec("undo")} label={t("Rudisha (Ctrl+Z)")}>
            <Undo2 className="size-4" />
          </B>
          <B on={() => exec("redo")} label={t("Rudia (Ctrl+Y)")}>
            <Redo2 className="size-4" />
          </B>
          {sep}
          <select
            aria-label={t("Mtindo")}
            onMouseDown={(e) => e.stopPropagation()}
            onChange={(e) => {
              exec("formatBlock", e.target.value);
              e.target.value = "";
            }}
            defaultValue=""
            className="h-8 rounded border bg-background px-1 text-xs"
          >
            <option value="" disabled>
              {t("Mtindo")}
            </option>
            <option value="<p>">{t("Maandishi ya kawaida")}</option>
            <option value="<h1>">Heading 1</option>
            <option value="<h2>">Heading 2</option>
            <option value="<h3>">Heading 3</option>
          </select>
          {sep}
          <B on={() => exec("bold")} label={t("Herufi nzito (Ctrl+B)")}>
            <Bold className="size-4" />
          </B>
          <B on={() => exec("italic")} label={t("Mlalo (Ctrl+I)")}>
            <Italic className="size-4" />
          </B>
          <B on={() => exec("underline")} label={t("Mstari chini (Ctrl+U)")}>
            <Underline className="size-4" />
          </B>
          <B on={() => exec("hiliteColor", "#fde047")} label={t("Rangi ya kuangazia")}>
            <Highlighter className="size-4" />
          </B>
          <B on={() => exec("removeFormat")} label={t("Ondoa mpangilio")}>
            <RemoveFormatting className="size-4" />
          </B>
          {sep}
          <B on={() => exec("justifyLeft")} label={t("Kushoto (Ctrl+L)")}>
            <AlignLeft className="size-4" />
          </B>
          <B on={() => exec("justifyCenter")} label={t("Katikati (Ctrl+E)")}>
            <AlignCenter className="size-4" />
          </B>
          <B on={() => exec("justifyRight")} label={t("Kulia (Ctrl+R)")}>
            <AlignRight className="size-4" />
          </B>
          <B on={() => exec("justifyFull")} label={t("Pande zote (Ctrl+J)")}>
            <AlignJustify className="size-4" />
          </B>
          {sep}
          <B on={() => exec("insertUnorderedList")} label={t("Vitone")}>
            <List className="size-4" />
          </B>
          <B on={() => exec("insertOrderedList")} label={t("Namba")}>
            <ListOrdered className="size-4" />
          </B>
          <B on={insertTable} label={t("Ingiza jedwali")}>
            <Table className="size-4" />
          </B>
          {sep}
          <B
            on={() => setFind((f) => ({ ...f, open: !f.open }))}
            label={t("Tafuta na badilisha (Ctrl+H)")}
            active={find.open}
          >
            <Replace className="size-4" />
          </B>
          {feats.length > 0 && sep}
          {feats.includes("toc") && (
            <B on={insertToc} label={t("Weka / sasisha Yaliyomo (TOC)")}>
              <ListTree className="size-4" /> <span className="hidden sm:inline">TOC</span>
            </B>
          )}
          {feats.includes("footnote") && (
            <B on={startFootnote} label={t("Ingiza footnote")}>
              <Superscript className="size-4" /> <span className="hidden sm:inline">Footnote</span>
            </B>
          )}
          {feats.includes("headerFooter") && (
            <B on={pageNumber} label={t("Namba ya ukurasa kwenye footer")}>
              <Hash className="size-4" />{" "}
              <span className="hidden sm:inline">{t("Namba ya ukurasa")}</span>
            </B>
          )}
          {feats.includes("track") && (
            <>
              <B on={() => revise(true, false)} label={t("Kubali badiliko hili")}>
                <Check className="size-4 text-emerald-600" />
              </B>
              <B on={() => revise(false, false)} label={t("Kataa badiliko hili")}>
                <X className="size-4 text-destructive" />
              </B>
              <B on={() => revise(true, true)} label={t("Kubali yote")}>
                <CheckCheck className="size-4 text-emerald-600" />{" "}
                <span className="hidden sm:inline">{t("Kubali yote")}</span>
              </B>
            </>
          )}
          {g && (
            <B on={startComment} label={t("Ongeza maoni (chagua maneno kwanza)")}>
              <MessageSquarePlus className="size-4" />
            </B>
          )}
        </div>
        {footnote !== null && (
          <div className="flex flex-wrap items-center gap-2 border-b bg-sky-50 px-3 py-2 text-sm dark:bg-sky-500/10">
            <input
              autoFocus
              value={footnote}
              onChange={(e) => setFootnote(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && saveFootnote()}
              placeholder={t("Maandishi ya footnote (mf. chanzo)")}
              className="h-8 min-w-0 flex-1 rounded border bg-background px-2"
            />
            <Button size="sm" onClick={saveFootnote}>
              {t("Weka")}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setFootnote(null)}>
              {t("Ghairi")}
            </Button>
          </div>
        )}
        {commenting !== null && (
          <div className="flex flex-wrap items-center gap-2 border-b bg-amber-50 px-3 py-2 text-sm dark:bg-amber-500/10">
            <input
              autoFocus
              value={commenting}
              onChange={(e) => setCommenting(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && saveComment()}
              placeholder={t("Andika maoni yako")}
              className="h-8 min-w-0 flex-1 rounded border bg-background px-2"
            />
            <Button size="sm" onClick={saveComment}>
              {t("Weka maoni")}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setCommenting(null)}>
              {t("Ghairi")}
            </Button>
          </div>
        )}
        {find.open && (
          <div className="flex flex-wrap items-center gap-2 border-b bg-muted/40 px-3 py-2 text-sm">
            <input
              value={find.a}
              onChange={(e) => setFind((f) => ({ ...f, a: e.target.value, n: null }))}
              placeholder={t("Tafuta")}
              className="h-8 w-40 rounded border bg-background px-2"
            />
            <input
              value={find.b}
              onChange={(e) => setFind((f) => ({ ...f, b: e.target.value }))}
              placeholder={t("Badilisha kwa")}
              className="h-8 w-40 rounded border bg-background px-2"
            />
            <Button size="sm" variant="secondary" onClick={replaceAll}>
              {t("Badilisha zote")}
            </Button>
            {find.n !== null && (
              <span className="text-xs text-muted-foreground">
                {find.n} {t("zimebadilishwa")}
              </span>
            )}
          </div>
        )}
        <div className="flex gap-3 bg-[#e8eaed] p-3 sm:p-6 dark:bg-slate-800">
          <div className="mx-auto w-full max-w-[680px]">
            {feats.includes("headerFooter") && (
              <div
                ref={headRef}
                contentEditable
                suppressContentEditableWarning
                data-placeholder={t("Header: bofya kuandika")}
                aria-label="Header"
                className="doc-hf rounded-t-sm border-b border-dashed border-slate-300 bg-white px-6 py-2 text-xs text-slate-600 outline-none sm:px-12"
              />
            )}
            <div
              ref={ref}
              contentEditable
              suppressContentEditableWarning
              spellCheck={false}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "h") {
                  e.preventDefault();
                  setFind((f) => ({ ...f, open: true }));
                }
                const k = e.key.toLowerCase();
                if ((e.ctrlKey || e.metaKey) && ["e", "l", "r", "j"].includes(k)) {
                  e.preventDefault();
                  exec(
                    { e: "justifyCenter", l: "justifyLeft", r: "justifyRight", j: "justifyFull" }[
                      k
                    ]!,
                  );
                }
              }}
              className="doc-page min-h-[300px] w-full rounded-sm bg-white px-6 py-8 text-[15px] leading-relaxed text-slate-900 shadow-md outline-none sm:px-12"
              aria-label={t("Hati ya mazoezi")}
            />
            {feats.includes("headerFooter") && (
              <div
                ref={footRef}
                contentEditable
                suppressContentEditableWarning
                data-placeholder={t("Footer")}
                aria-label="Footer"
                className="doc-hf flex justify-end rounded-b-sm border-t border-dashed border-slate-300 bg-white px-6 py-2 text-xs text-slate-600 outline-none sm:px-12"
              />
            )}
          </div>
          {g && comments.length > 0 && (
            <aside className="hidden w-44 shrink-0 space-y-2 md:block">
              {comments.map((c, i) => (
                <div
                  key={i}
                  className="rounded-lg border bg-white p-2 text-xs text-slate-800 shadow-sm"
                >
                  <b className="block text-[11px] text-slate-500">{t("Wewe")}</b>
                  {c}
                </div>
              ))}
            </aside>
          )}
        </div>
      </div>
    </LabShell>
  );
}
