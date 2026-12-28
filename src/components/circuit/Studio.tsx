import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Activity,
  ArrowLeft,
  Boxes,
  CircuitBoard,
  Copy,
  Download,
  FileJson,
  FilePlus2,
  FolderOpen,
  Gauge,
  Image as ImageIcon,
  Maximize,
  MousePointer2,
  Pause,
  Play,
  Redo2,
  RotateCw,
  Save,
  Search,
  SlidersHorizontal,
  Spline,
  Square,
  Trash2,
  Undo2,
  Upload,
  Waves,
  Zap,
  ZoomIn,
  ZoomOut,
  FlipHorizontal2,
  ListTree,
  ShoppingCart,
  Terminal,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  XCircle,
  Box,
} from "lucide-react";
import { toast } from "sonner";
import {
  CATEGORIES,
  PARTS,
  getPart,
  isSimulated,
  partDescription,
  searchParts,
  type CategoryId,
  type PartDef,
} from "@/lib/circuit/parts";
import {
  emptyCircuit,
  key,
  pinPositions,
  uid,
  type Circuit,
  type ParamValue,
  type PartInstance,
} from "@/lib/circuit/model";
import { simulate, type PartResult, type SimResult } from "@/lib/circuit/solver";
import { buildNetlist, toSpice } from "@/lib/circuit/netlist";
import { wireFlows } from "@/lib/circuit/flow";
import { buildBom, bomCsv } from "@/lib/circuit/bom";
import { EXAMPLES, exampleById, starterCircuit } from "@/lib/circuit/examples";
import { LED_COLORS } from "@/lib/circuit/catalog";
import { has3D } from "@/lib/circuit/model3d";
import { Part3DView } from "./Part3D";
import {
  autosave,
  deleteProject,
  listProjects,
  loadAutosave,
  parseCircuit,
  saveProject,
  type SavedProject,
} from "@/lib/circuit/storage";
import { formatSI, parseSI } from "@/lib/circuit/units";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import {
  CircuitCanvas,
  fitView,
  type Overlay,
  type Selection,
  type Tool,
  type View,
} from "./Canvas";
import { PartThumb } from "./Symbol";
import { Scope, traceColor, type Trace } from "./Scope";

/* ------------------------------------------------------------------------ */
/*                                 helpers                                  */
/* ------------------------------------------------------------------------ */

function download(name: string, text: string, type = "text/plain") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const safeName = (s: string) =>
  s
    .replace(/[^\p{L}\p{N} _.-]+/gu, "")
    .trim()
    .replace(/\s+/g, "-") || "saketi";

function IconBtn({
  label,
  onClick,
  children,
  active,
  disabled,
  className,
}: {
  label: string;
  onClick?: () => void;
  children: ReactNode;
  active?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white disabled:pointer-events-none disabled:opacity-35",
        active && "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40",
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------------ */
/*                                 library                                  */
/* ------------------------------------------------------------------------ */

const POPULAR_PARTS = [
  "battery-9v",
  "dc-source",
  "ground",
  "resistor",
  "led-red",
  "push-button",
  "cap-elec-100u",
  "bc547",
  "voltmeter",
  "ammeter",
  "scope-probe",
  "arduino-uno",
];
const WELCOME_KEY = "swift-circuit-lab:welcome-seen";

function LibraryPanel({
  onPick,
  activeId,
}: {
  onPick: (id: string) => void;
  activeId?: string | undefined;
}) {
  const { t, language } = useI18n();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [open, setOpen] = useState<Set<string>>(new Set());
  useEffect(() => setOpen(new Set()), [q, cat]);
  const list = useMemo(() => {
    const found = searchParts(q);
    return cat === "all" ? found : found.filter((p) => p.category === cat);
  }, [q, cat]);
  const grouped = useMemo(() => {
    const m = new Map<CategoryId, PartDef[]>();
    for (const p of list) m.set(p.category, [...(m.get(p.category) ?? []), p]);
    return CATEGORIES.filter((c) => m.has(c.id)).map((c) => ({ c, parts: m.get(c.id)! }));
  }, [list]);
  const sections = useMemo(() => {
    const groups = grouped.map(({ c, parts }) => ({
      key: c.id as string,
      label: language === "en" ? c.en : c.name,
      parts,
    }));
    if (q.trim() || cat !== "all") return groups;
    const popular = POPULAR_PARTS.map((id) => getPart(id)).filter((p): p is PartDef => Boolean(p));
    return [{ key: "popular", label: t("Vinavyotumika sana"), parts: popular }, ...groups];
  }, [grouped, q, cat, language, t]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="space-y-2 border-b border-white/10 p-3">
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-semibold text-white">{t("Maktaba ya vifaa")}</p>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            {PARTS.length}
          </span>
        </div>
        <label className="relative block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("Tafuta: resistor, 555, arduino…")}
            className="h-9 w-full rounded-lg border border-white/10 bg-white/5 pl-8 pr-2 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400/60 focus:outline-none"
          />
        </label>
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value as CategoryId | "all")}
          className="h-9 w-full rounded-lg border border-white/10 bg-[#0d2129] px-2 text-sm text-slate-200 focus:outline-none"
          aria-label={t("Kundi")}
        >
          <option value="all">{t("Makundi yote")}</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {language === "en" ? c.en : c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
        {sections.map(({ key: sectionKey, label, parts }) => (
          <section key={sectionKey} className="mb-3">
            <p
              className={cn(
                "sticky top-0 z-10 bg-[#0a1c23]/95 px-1 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur",
                sectionKey === "popular" ? "text-emerald-300" : "text-slate-400",
              )}
            >
              {sectionKey === "popular" ? "★ " : ""}
              {label} <span className="text-slate-600">· {parts.length}</span>
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {parts
                .slice(0, open.has(sectionKey) ? parts.length : q.trim() || cat !== "all" ? 30 : 9)
                .map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("application/x-swift-part", p.id);
                      e.dataTransfer.effectAllowed = "copy";
                    }}
                    onClick={() => onPick(p.id)}
                    title={`${t(p.name)}\n${p.en ? partDescription(p, language) : t(p.description)}`}
                    className={cn(
                      "group relative flex flex-col items-center gap-1 rounded-lg border border-white/5 bg-white/[0.03] p-1.5 text-center transition hover:border-emerald-400/50 hover:bg-emerald-400/10",
                      activeId === p.id && "border-emerald-400 bg-emerald-400/15",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-11 w-full items-center justify-center",
                        isSimulated(p) ? "text-slate-100" : "text-sky-200/80",
                      )}
                    >
                      <PartThumb def={p} size={44} />
                    </span>
                    <span className="line-clamp-2 text-[10px] leading-tight text-slate-300 group-hover:text-white">
                      {t(p.name)}
                    </span>
                    {has3D(p) ? (
                      <span className="absolute right-1 top-1 rounded bg-emerald-400/15 px-1 text-[8px] font-bold text-emerald-300">
                        3D
                      </span>
                    ) : null}
                    {!isSimulated(p) ? (
                      <span className="text-[8px] uppercase tracking-wide text-sky-300/70">
                        {t("Mchoro")}
                      </span>
                    ) : null}
                  </button>
                ))}
            </div>
            {parts.length > (q.trim() || cat !== "all" ? 30 : 9) ? (
              <button
                type="button"
                onClick={() =>
                  setOpen((o) => {
                    const n = new Set(o);
                    if (n.has(sectionKey)) n.delete(sectionKey);
                    else n.add(sectionKey);
                    return n;
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-white/5 py-1.5 text-[11px] font-medium text-emerald-300 hover:bg-white/5"
              >
                {open.has(sectionKey)
                  ? t("Onyesha machache")
                  : `${t("Onyesha zote")} (${parts.length})`}
              </button>
            ) : null}
          </section>
        ))}
        {!list.length ? (
          <p className="p-4 text-center text-sm text-slate-400">
            {t("Hakuna kifaa kinacholingana.")}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/*                                inspector                                 */
/* ------------------------------------------------------------------------ */

function SIInput({
  value,
  unit,
  onCommit,
}: {
  value: number;
  unit?: string | undefined;
  onCommit: (v: number) => void;
}) {
  const [text, setText] = useState(formatSI(value, "", 4));
  const [bad, setBad] = useState(false);
  useEffect(() => setText(formatSI(value, "", 4)), [value]);
  const commit = () => {
    const v = parseSI(text);
    if (v === null) {
      setBad(true);
      return;
    }
    setBad(false);
    onCommit(v);
  };
  return (
    <div className="relative">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") (e.target as HTMLInputElement).blur();
        }}
        className={cn(
          "h-9 w-full rounded-lg border bg-white/5 px-2.5 pr-10 font-mono text-sm text-white focus:outline-none",
          bad ? "border-red-400" : "border-white/10 focus:border-emerald-400/60",
        )}
        inputMode="decimal"
      />
      {unit ? (
        <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">
          {unit}
        </span>
      ) : null}
    </div>
  );
}

function Stat({
  label,
  value,
  tone = "emerald",
}: {
  label: string;
  value: string;
  tone?: "emerald" | "sky" | "amber";
}) {
  const c =
    tone === "sky" ? "text-sky-300" : tone === "amber" ? "text-amber-300" : "text-emerald-300";
  return (
    <div className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-2">
      <p className="truncate text-[10px] uppercase tracking-wide text-slate-400" title={label}>
        {label}
      </p>
      <p className={cn("font-mono text-sm font-semibold", c)}>{value}</p>
    </div>
  );
}

function Part3DCard({
  def,
  params,
  lit,
}: {
  def: PartDef;
  params: Record<string, ParamValue>;
  lit: boolean;
}) {
  const { t } = useI18n();
  const [on, setOn] = useState(false);
  const [big, setBig] = useState(false);
  const isLed = def.kind === "led" || def.kind === "lamp";
  const glowing = lit || on;
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-black/20">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
          <Box className="h-3.5 w-3.5" /> 3D
        </span>
        <div className="flex items-center gap-1">
          {isLed ? (
            <button
              type="button"
              onClick={() => setOn((o) => !o)}
              className={cn(
                "rounded-md px-2 py-0.5 text-[11px] font-medium",
                glowing ? "bg-amber-400/20 text-amber-200" : "text-slate-400 hover:bg-white/5",
              )}
            >
              {glowing ? t("Inawaka") : t("Washa")}
            </button>
          ) : null}
          <IconBtn label={t("Kuza 3D")} onClick={() => setBig(true)} className="h-7 w-7">
            <Maximize className="h-3.5 w-3.5" />
          </IconBtn>
        </div>
      </div>
      <Part3DView def={def} params={params} lit={glowing} className="relative h-44 w-full" />
      <p className="px-3 pb-2 text-center text-[10px] text-slate-500">{t("Buruta kuzungusha")}</p>
      {big ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setBig(false)}
          role="dialog"
          aria-modal="true"
          aria-label={def.name}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a1c23] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3">
              <div>
                <p className="font-display text-lg font-semibold text-white">{t(def.name)}</p>
                <p className="text-xs text-slate-400">{def.package}</p>
              </div>
              <div className="flex items-center gap-2">
                {isLed ? (
                  <button
                    type="button"
                    onClick={() => setOn((o) => !o)}
                    className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white hover:bg-white/15"
                  >
                    {glowing ? t("Zima") : t("Washa")}
                  </button>
                ) : null}
                <IconBtn label={t("Funga")} onClick={() => setBig(false)}>
                  <XCircle className="h-4 w-4" />
                </IconBtn>
              </div>
            </div>
            <Part3DView
              def={def}
              params={params}
              lit={glowing}
              className="relative h-[60vh] w-full"
            />
            <p className="py-2 text-center text-xs text-slate-500">
              {t("Buruta kuzungusha · gurudumu la kipanya kukuza")}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Inspector({
  circuit,
  selection,
  result,
  series,
  onParam,
  onRef,
  onRotate,
  onFlip,
  onDelete,
  onCircuit,
}: {
  circuit: Circuit;
  selection: Selection;
  result: PartResult | null;
  /** the selected part over a whole transient run */
  series?: PartResult[] | undefined;
  onParam: (id: string, k: string, v: ParamValue, live?: boolean) => void;
  onRef: (id: string, ref: string) => void;
  onRotate: () => void;
  onFlip: () => void;
  onDelete: () => void;
  onCircuit: (c: Circuit) => void;
}) {
  const { t, language } = useI18n();
  const inst =
    selection.parts.length === 1
      ? circuit.parts.find((p) => p.id === selection.parts[0])
      : undefined;
  const def = inst ? getPart(inst.partId) : undefined;

  if (!inst || !def) {
    const a = circuit.analysis;
    const simCount = circuit.parts.filter((p) => {
      const d = getPart(p.partId);
      return d && isSimulated(d);
    }).length;
    return (
      <div className="space-y-4 p-4">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {t("Mipangilio ya simulation")}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {selection.parts.length + selection.wires.length > 1
              ? `${selection.parts.length + selection.wires.length} ${t("vimechaguliwa")}`
              : t("Chagua kifaa kuona na kubadilisha sifa zake.")}
          </p>
        </div>
        <label className="block space-y-1.5">
          <span className="text-xs text-slate-400">{t("Jina la saketi")}</span>
          <input
            value={circuit.name}
            onChange={(e) => onCircuit({ ...circuit, name: e.target.value })}
            className="h-9 w-full rounded-lg border border-white/10 bg-white/5 px-2.5 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
          />
        </label>
        <div className="space-y-1.5">
          <span className="text-xs text-slate-400">{t("Aina ya uchambuzi")}</span>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-black/30 p-1">
            {(["op", "tran"] as const).map((ty) => (
              <button
                key={ty}
                type="button"
                onClick={() =>
                  onCircuit({
                    ...circuit,
                    analysis: ty === "op" ? { type: "op" } : { type: "tran", stop: 1, step: 0.001 },
                  })
                }
                className={cn(
                  "rounded-md px-2 py-1.5 text-xs font-medium",
                  a.type === ty
                    ? "bg-emerald-500 text-emerald-950"
                    : "text-slate-300 hover:bg-white/5",
                )}
              >
                {ty === "op" ? t("DC (hali ya kudumu)") : t("Transient (muda)")}
              </button>
            ))}
          </div>
        </div>
        {a.type === "tran" ? (
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1.5">
              <span className="text-xs text-slate-400">{t("Muda wote")}</span>
              <SIInput
                value={a.stop}
                unit="s"
                onCommit={(v) =>
                  onCircuit({ ...circuit, analysis: { ...a, stop: Math.max(1e-6, v) } })
                }
              />
            </label>
            <label className="space-y-1.5">
              <span className="text-xs text-slate-400">{t("Hatua")}</span>
              <SIInput
                value={a.step}
                unit="s"
                onCommit={(v) =>
                  onCircuit({ ...circuit, analysis: { ...a, step: Math.max(1e-9, v) } })
                }
              />
            </label>
          </div>
        ) : null}
        <div className="grid grid-cols-3 gap-2">
          <Stat label={t("Vifaa")} value={String(circuit.parts.length)} />
          <Stat label={t("Nyaya")} value={String(circuit.wires.length)} tone="sky" />
          <Stat label={t("Vinasimuliwa")} value={String(simCount)} tone="amber" />
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-slate-300">
          <p className="mb-1.5 font-semibold text-white">{t("Njia za mkato")}</p>
          <ul className="space-y-1 text-slate-400">
            <li>
              <kbd className="rounded border border-white/15 bg-white/5 px-1 font-mono text-[10px] text-slate-200">
                W
              </kbd>{" "}
              {t("chora waya")} ·{" "}
              <kbd className="rounded border border-white/15 bg-white/5 px-1 font-mono text-[10px] text-slate-200">
                R
              </kbd>{" "}
              {t("zungusha")} ·{" "}
              <kbd className="rounded border border-white/15 bg-white/5 px-1 font-mono text-[10px] text-slate-200">
                Del
              </kbd>{" "}
              {t("futa")}
            </li>
            <li>
              <kbd className="rounded border border-white/15 bg-white/5 px-1 font-mono text-[10px] text-slate-200">
                Ctrl Z
              </kbd>{" "}
              /{" "}
              <kbd className="rounded border border-white/15 bg-white/5 px-1 font-mono text-[10px] text-slate-200">
                Ctrl Y
              </kbd>{" "}
              {t("rudisha / rudia")} ·{" "}
              <kbd className="rounded border border-white/15 bg-white/5 px-1 font-mono text-[10px] text-slate-200">
                Ctrl D
              </kbd>{" "}
              {t("nakili")}
            </li>
            <li>
              <kbd className="rounded border border-white/15 bg-white/5 px-1 font-mono text-[10px] text-slate-200">
                Space
              </kbd>{" "}
              {t("endesha/simamisha")} ·{" "}
              <kbd className="rounded border border-white/15 bg-white/5 px-1 font-mono text-[10px] text-slate-200">
                Shift
              </kbd>
              +{t("buruta: chagua vingi")}
            </li>
            <li>{t("Buruta eneo tupu kusogeza; gurudumu la kipanya kukuza.")}</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/30 text-slate-100">
          <PartThumb def={def} size={46} />
        </span>
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold text-white">{t(def.name)}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
            {def.en ? partDescription(def, language) : t(def.description)}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {isSimulated(def) ? (
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                {t("Inasimuliwa")}
              </span>
            ) : (
              <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] text-sky-300">
                {t("Mchoro na BOM tu")}
              </span>
            )}
            {def.package ? (
              <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-slate-300">
                {def.package}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {has3D(def) ? (
        <Part3DCard
          def={def}
          params={{ ...def.defaults, ...inst.params }}
          lit={Boolean(result?.glow && result.glow > 0.05)}
        />
      ) : null}

      <div className="flex gap-1">
        <IconBtn label={t("Zungusha (R)")} onClick={onRotate}>
          <RotateCw className="h-4 w-4" />
        </IconBtn>
        <IconBtn label={t("Geuza (F)")} onClick={onFlip}>
          <FlipHorizontal2 className="h-4 w-4" />
        </IconBtn>
        <IconBtn
          label={t("Futa (Del)")}
          onClick={onDelete}
          className="hover:bg-red-500/20 hover:text-red-300"
        >
          <Trash2 className="h-4 w-4" />
        </IconBtn>
      </div>

      {def.model !== "GND" ? (
        <label className="block space-y-1.5">
          <span className="text-xs text-slate-400">{t("Jina (reference)")}</span>
          <input
            value={inst.ref}
            onChange={(e) => onRef(inst.id, e.target.value.slice(0, 12))}
            className="h-9 w-full rounded-lg border border-white/10 bg-white/5 px-2.5 font-mono text-sm text-white focus:border-emerald-400/60 focus:outline-none"
          />
        </label>
      ) : null}

      {def.params.map((p) => {
        const v = inst.params[p.key] ?? def.defaults[p.key];
        if (p.type === "bool")
          return (
            <label
              key={p.key}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"
            >
              <span className="text-sm text-slate-200">{t(p.label)}</span>
              <Switch
                checked={Boolean(v)}
                onCheckedChange={(c) => onParam(inst.id, p.key, c, p.live)}
              />
            </label>
          );
        if (p.key === "color" && p.options)
          return (
            <div key={p.key} className="space-y-1.5">
              <span className="text-xs text-slate-400">
                {t(p.label)}:{" "}
                <span className="text-slate-200">
                  {p.options.find((o) => o.value === v)?.label ?? String(v)}
                </span>
              </span>
              <div className="grid grid-cols-8 gap-1.5">
                {p.options.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    title={o.label}
                    aria-label={o.label}
                    onClick={() => onParam(inst.id, p.key, o.value, true)}
                    className={cn(
                      "h-7 rounded-md border-2 transition hover:scale-110",
                      v === o.value
                        ? "border-white shadow-[0_0_10px_currentColor]"
                        : "border-white/10",
                    )}
                    style={{ background: o.value, color: o.value }}
                  />
                ))}
              </div>
            </div>
          );
        if (p.type === "select")
          return (
            <label key={p.key} className="block space-y-1.5">
              <span className="text-xs text-slate-400">{t(p.label)}</span>
              <select
                value={String(v)}
                onChange={(e) => onParam(inst.id, p.key, e.target.value)}
                className="h-9 w-full rounded-lg border border-white/10 bg-[#0d2129] px-2 text-sm text-white focus:outline-none"
              >
                {p.options?.map((o) => (
                  <option key={o.value} value={o.value}>
                    {t(o.label)}
                  </option>
                ))}
              </select>
            </label>
          );
        const num = Number(v);
        return (
          <div key={p.key} className="space-y-1.5">
            <span className="text-xs text-slate-400">{t(p.label)}</span>
            {p.live && p.min !== undefined && p.max !== undefined ? (
              <div className="flex items-center gap-3">
                <Slider
                  value={[num]}
                  min={p.min}
                  max={p.max}
                  step={(p.max - p.min) / 200}
                  onValueChange={([x]) => onParam(inst.id, p.key, Number(x!.toPrecision(4)), true)}
                  className="flex-1"
                />
                <span className="w-20 text-right font-mono text-xs text-emerald-300">
                  {formatSI(num, p.unit ?? "", 3)}
                </span>
              </div>
            ) : (
              <SIInput
                value={num}
                unit={p.unit}
                onCommit={(x) =>
                  onParam(inst.id, p.key, p.min !== undefined ? Math.max(p.min, x) : x)
                }
              />
            )}
          </div>
        );
      })}

      {result && def.model !== "GND" ? (
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {t("Matokeo")}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {result.reading !== undefined ? (
              <Stat
                label={t("Kipimo")}
                value={formatSI(result.reading, def.model === "METER_A" ? "A" : "V")}
              />
            ) : null}
            <Stat label={t("Voltage")} value={formatSI(result.v, "V")} />
            <Stat label={t("Current")} value={formatSI(result.i, "A")} tone="sky" />
            <Stat label={t("Nguvu")} value={formatSI(Math.abs(result.p), "W")} tone="amber" />
          </div>
        </div>
      ) : null}

      {series && series.length > 2 && def.model !== "GND"
        ? (() => {
            const isA = def.model === "METER_A";
            const vals = series.map((r) => (isA ? r.i : (r.reading ?? r.v)));
            const unit = isA ? "A" : "V";
            const max = Math.max(...vals);
            const min = Math.min(...vals);
            const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
            const rms = Math.sqrt(vals.reduce((a, b) => a + b * b, 0) / vals.length);
            return (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t("Vipimo vya muda wote")}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Stat label="Max" value={formatSI(max, unit)} />
                  <Stat label="Min" value={formatSI(min, unit)} tone="sky" />
                  <Stat label="Avg (DC)" value={formatSI(avg, unit)} tone="amber" />
                  <Stat label="RMS" value={formatSI(rms, unit)} />
                  <Stat label="Peak-to-peak" value={formatSI(max - min, unit)} tone="sky" />
                </div>
              </div>
            );
          })()
        : null}

      <div>
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
          {t("Pini")}
        </p>
        <div className="flex flex-wrap gap-1">
          {def.pins.map((p) => (
            <span
              key={p.name}
              className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
            >
              {p.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/*                               bottom panel                               */
/* ------------------------------------------------------------------------ */

type Tab = "console" | "results" | "scope" | "netlist" | "bom";

function BottomPanel({
  tab,
  setTab,
  circuit,
  result,
  frame,
  log,
  selectedId,
  onSelect,
}: {
  tab: Tab;
  setTab: (t: Tab) => void;
  circuit: Circuit;
  result: SimResult | null;
  frame: number;
  log: string[];
  selectedId?: string | undefined;
  onSelect: (id: string) => void;
}) {
  const { t } = useI18n();
  const tabs: { id: Tab; label: string; icon: ReactNode }[] = [
    { id: "console", label: t("Console"), icon: <Terminal className="h-3.5 w-3.5" /> },
    { id: "results", label: t("Matokeo"), icon: <Gauge className="h-3.5 w-3.5" /> },
    { id: "scope", label: t("Oscilloscope"), icon: <Waves className="h-3.5 w-3.5" /> },
    { id: "netlist", label: "Netlist", icon: <ListTree className="h-3.5 w-3.5" /> },
    { id: "bom", label: "BOM", icon: <ShoppingCart className="h-3.5 w-3.5" /> },
  ];
  const liveIssues = useMemo(
    () => (result ? null : buildNetlist(circuit).issues),
    [result, circuit],
  );
  const issues = result ? result.issues : (liveIssues ?? []);
  const errors = issues.filter((i) => i.level === "error").length;
  const frameParts = result?.ok
    ? result.type === "op"
      ? result.parts
      : result.parts[Math.min(frame, result.parts.length - 1)]
    : undefined;

  const spice = useMemo(() => (tab === "netlist" ? toSpice(circuit) : ""), [tab, circuit]);
  const bom = useMemo(() => (tab === "bom" ? buildBom(circuit) : []), [tab, circuit]);

  const traces: Trace[] = useMemo(() => {
    if (!result?.ok || result.type !== "tran") return [];
    const picks: { id: string; name: string; unit: string; get: (r: PartResult) => number }[] = [];
    for (const p of circuit.parts) {
      const d = getPart(p.partId);
      if (!d) continue;
      if (d.model === "PROBE") picks.push({ id: p.id, name: p.ref, unit: "V", get: (r) => r.v });
      else if (d.model === "METER_V")
        picks.push({ id: p.id, name: p.ref, unit: "V", get: (r) => r.reading ?? r.v });
    }
    if (selectedId && !picks.some((p) => p.id === selectedId)) {
      const p = circuit.parts.find((x) => x.id === selectedId);
      const d = p && getPart(p.partId);
      if (p && d && isSimulated(d))
        picks.push({ id: p.id, name: `${p.ref} (V)`, unit: "V", get: (r) => r.v });
    }
    return picks.slice(0, 6).map((pk, i) => ({
      name: pk.name,
      unit: pk.unit,
      color: traceColor(i),
      values: result.parts.map((s) => {
        const r = s[pk.id];
        return r ? pk.get(r) : 0;
      }),
    }));
  }, [result, circuit.parts, selectedId]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-1 overflow-x-auto border-b border-white/10 px-2">
        {tabs.map((tb) => (
          <button
            key={tb.id}
            type="button"
            onClick={() => setTab(tb.id)}
            className={cn(
              "flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-medium transition",
              tab === tb.id
                ? "border-emerald-400 text-white"
                : "border-transparent text-slate-400 hover:text-slate-200",
            )}
          >
            {tb.icon}
            {tb.label}
            {tb.id === "console" && errors ? (
              <span className="rounded-full bg-red-500 px-1.5 text-[10px] text-white">
                {errors}
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-3 text-sm">
        {tab === "console" ? (
          <div className="space-y-2 text-xs">
            {(() => {
              const errs = issues.filter((i) => i.level === "error").length;
              const warns = issues.filter((i) => i.level === "warning").length;
              const ok = errs === 0 && warns === 0;
              return (
                <div
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-3 py-2 font-semibold",
                    errs
                      ? "border-red-500/30 bg-red-500/10 text-red-200"
                      : warns
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-100"
                        : "border-emerald-500/30 bg-emerald-500/10 text-emerald-200",
                  )}
                >
                  {errs ? (
                    <XCircle className="h-4 w-4 shrink-0" />
                  ) : warns ? (
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  )}
                  {ok
                    ? circuit.parts.length
                      ? "No problems found — the circuit is wired correctly."
                      : "The board is empty — add parts from the library to start."
                    : `${errs ? `${errs} error${errs > 1 ? "s" : ""}` : ""}${errs && warns ? ", " : ""}${
                        warns ? `${warns} warning${warns > 1 ? "s" : ""}` : ""
                      } — click a message to find the part on the board.`}
                </div>
              );
            })()}
            {issues.map((i, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => i.partId && onSelect(i.partId)}
                className={cn(
                  "flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left transition hover:brightness-125",
                  i.level === "error"
                    ? "border-red-500/20 bg-red-500/[0.07]"
                    : i.level === "warning"
                      ? "border-amber-500/20 bg-amber-500/[0.06]"
                      : "border-sky-500/15 bg-sky-500/[0.05]",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold",
                    i.level === "error"
                      ? "bg-red-500 text-white"
                      : i.level === "warning"
                        ? "bg-amber-400 text-amber-950"
                        : "bg-sky-500/30 text-sky-100",
                  )}
                >
                  {i.level === "error" ? "ERROR" : i.level === "warning" ? "WARNING" : "INFO"}
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-slate-100">{i.message}</span>
                  {i.hint ? (
                    <span className="mt-0.5 flex gap-1 text-slate-400">
                      <Lightbulb className="mt-px h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      {i.hint}
                    </span>
                  ) : null}
                </span>
              </button>
            ))}
            {log.length ? (
              <div className="rounded-lg bg-black/25 p-2 font-mono text-[11px] text-slate-500">
                {log.map((l, i) => (
                  <p key={`l${i}`}>{l}</p>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        {tab === "results" ? (
          frameParts ? (
            <table className="w-full min-w-[460px] text-left font-mono text-xs">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-1 pr-3 font-medium">Ref</th>
                  <th className="py-1 pr-3 font-medium">{t("Kifaa")}</th>
                  <th className="py-1 pr-3 text-right font-medium">V</th>
                  <th className="py-1 pr-3 text-right font-medium">I</th>
                  <th className="py-1 text-right font-medium">P</th>
                </tr>
              </thead>
              <tbody>
                {circuit.parts.map((p) => {
                  const d = getPart(p.partId);
                  const r = frameParts[p.id];
                  if (!d || !r || !isSimulated(d) || d.model === "GND") return null;
                  return (
                    <tr
                      key={p.id}
                      onClick={() => onSelect(p.id)}
                      className={cn(
                        "cursor-pointer border-t border-white/5 hover:bg-white/5",
                        selectedId === p.id && "bg-emerald-500/10",
                      )}
                    >
                      <td className="py-1 pr-3 font-semibold text-emerald-300">{p.ref}</td>
                      <td className="py-1 pr-3 text-slate-300">{t(d.name)}</td>
                      <td className="py-1 pr-3 text-right text-white">{formatSI(r.v, "V")}</td>
                      <td className="py-1 pr-3 text-right text-sky-300">{formatSI(r.i, "A")}</td>
                      <td className="py-1 text-right text-amber-300">
                        {formatSI(Math.abs(r.p), "W")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <p className="text-slate-500">
              {t("Endesha simulation kuona voltage, current na nguvu ya kila kifaa.")}
            </p>
          )
        ) : null}

        {tab === "scope" ? (
          result?.ok && result.type === "tran" ? (
            traces.length ? (
              <div className="h-full min-h-[160px]">
                <Scope
                  times={result.times}
                  traces={traces}
                  cursor={result.times[Math.min(frame, result.times.length - 1)]}
                />
              </div>
            ) : (
              <p className="text-slate-500">
                {t(
                  "Weka 'Oscilloscope probe' au voltmeter kwenye saketi, au chagua kifaa, kuona waveform.",
                )}
              </p>
            )
          ) : (
            <p className="text-slate-500">
              {t(
                "Oscilloscope inahitaji uchambuzi wa Transient. Badilisha aina ya uchambuzi kisha Endesha.",
              )}
            </p>
          )
        ) : null}

        {tab === "netlist" ? (
          <div className="space-y-2">
            <div className="flex gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:bg-white/10"
                onClick={() => {
                  void navigator.clipboard?.writeText(spice);
                  toast.success(t("Netlist imenakiliwa"));
                }}
              >
                <Copy className="h-3.5 w-3.5" /> {t("Nakili")}
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:bg-white/10"
                onClick={() => download(`${safeName(circuit.name)}.cir`, spice)}
              >
                <Download className="h-3.5 w-3.5" /> .cir
              </button>
            </div>
            <pre className="overflow-auto rounded-lg bg-black/40 p-3 font-mono text-[11px] leading-relaxed text-emerald-200">
              {spice}
            </pre>
            <p className="text-xs text-slate-500">
              {t("Netlist hii ni ya SPICE: unaweza kuiendesha kwenye ngspice au LTspice.")}
            </p>
          </div>
        ) : null}

        {tab === "bom" ? (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:bg-white/10"
                onClick={() =>
                  download(`${safeName(circuit.name)}-BOM.csv`, bomCsv(bom), "text/csv")
                }
              >
                <Download className="h-3.5 w-3.5" /> CSV
              </button>
              <Link
                to="/sourcing"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-emerald-950 hover:bg-emerald-400"
              >
                <ShoppingCart className="h-3.5 w-3.5" /> {t("Omba vifaa hivi")}
              </Link>
            </div>
            <table className="w-full min-w-[460px] text-left text-xs">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-1 pr-3 font-medium">{t("Idadi")}</th>
                  <th className="py-1 pr-3 font-medium">Refs</th>
                  <th className="py-1 pr-3 font-medium">{t("Kifaa")}</th>
                  <th className="py-1 pr-3 font-medium">{t("Thamani")}</th>
                  <th className="py-1 font-medium">{t("Kifurushi")}</th>
                </tr>
              </thead>
              <tbody>
                {bom.map((r) => (
                  <tr key={r.partId + r.value} className="border-t border-white/5">
                    <td className="py-1 pr-3 font-mono font-semibold text-white">{r.qty}</td>
                    <td className="py-1 pr-3 font-mono text-emerald-300">{r.refs.join(", ")}</td>
                    <td className="py-1 pr-3 text-slate-200">{t(r.name)}</td>
                    <td className="py-1 pr-3 font-mono text-slate-300">{r.value}</td>
                    <td className="py-1 text-slate-400">{r.package}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!bom.length ? <p className="text-slate-500">{t("Saketi haina vifaa bado.")}</p> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/*                                open dialog                               */
/* ------------------------------------------------------------------------ */

function OpenSheet({
  open,
  onOpenChange,
  onLoad,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onLoad: (c: Circuit, id?: string) => void;
}) {
  const { t } = useI18n();
  const [saved, setSaved] = useState<SavedProject[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) setSaved(listProjects());
  }, [open]);
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="dark w-[92vw] max-w-md overflow-y-auto border-white/10 bg-[#0a1c23] text-slate-100"
      >
        <SheetHeader>
          <SheetTitle className="text-white">{t("Fungua saketi")}</SheetTitle>
        </SheetHeader>
        <div className="mt-4 space-y-6">
          <section>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t("Majaribio ya mfano")}
            </p>
            <div className="space-y-1.5">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => onLoad(ex.build())}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition hover:border-emerald-400/50 hover:bg-emerald-400/10"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{t(ex.title)}</span>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-slate-300">
                      {t(ex.level)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{t(ex.summary)}</p>
                </button>
              ))}
            </div>
          </section>
          <section>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t("Miradi yangu (kwenye kifaa hiki)")}
            </p>
            {saved.length ? (
              <div className="space-y-1.5">
                {saved.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2.5"
                  >
                    <button
                      type="button"
                      className="min-w-0 flex-1 text-left"
                      onClick={() => onLoad(p.circuit, p.id)}
                    >
                      <p className="truncate text-sm font-semibold text-white">{p.name}</p>
                      <p className="text-[11px] text-slate-400">
                        {new Date(p.updated).toLocaleString()} · {p.circuit.parts.length}{" "}
                        {t("vifaa")}
                      </p>
                    </button>
                    <IconBtn
                      label={t("Futa")}
                      onClick={() => {
                        deleteProject(p.id);
                        setSaved(listProjects());
                      }}
                      className="hover:bg-red-500/20 hover:text-red-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </IconBtn>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                {t("Bado hujahifadhi mradi. Tumia kitufe cha Hifadhi.")}
              </p>
            )}
          </section>
          <section>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t("Ingiza faili")}
            </p>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 p-4 text-sm text-slate-300 hover:border-emerald-400/60 hover:text-white"
            >
              <Upload className="h-4 w-4" /> {t("Chagua faili la .json la saketi")}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                const c = parseCircuit(await f.text());
                if (c) onLoad(c);
                else toast.error(t("Faili hili si saketi ya SWIFT CIRCUIT LAB."));
                e.target.value = "";
              }}
            />
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function NewDialog({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (kind: "blank" | "starter" | "example", newTab: boolean) => void;
}) {
  const { t } = useI18n();
  const [newTab, setNewTab] = useState(false);
  if (!open) return null;
  const options = [
    {
      kind: "blank" as const,
      icon: <FilePlus2 className="h-5 w-5" />,
      title: t("Saketi tupu"),
      body: t("Ubao safi kabisa — anza kutoka mwanzo."),
    },
    {
      kind: "starter" as const,
      icon: <Zap className="h-5 w-5" />,
      title: t("Betri + Ground tayari"),
      body: t("Betri ya 9V imeshaunganishwa na Ground — ongeza vifaa vyako tu."),
    },
    {
      kind: "example" as const,
      icon: <FolderOpen className="h-5 w-5" />,
      title: t("Kutoka kwenye mfano"),
      body: t("Chagua jaribio kati ya 12 na ulibadilishe."),
    },
  ];
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t("Kazi mpya")}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a1c23] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6">
          <div>
            <h2 className="font-display text-xl font-bold text-white">{t("Kazi mpya")}</h2>
            <p className="mt-1 text-sm text-slate-400">
              {t("Saketi ulizobadilisha huhifadhiwa zenyewe kwenye Miradi yangu.")}
            </p>
          </div>
          <IconBtn label={t("Funga")} onClick={onClose}>
            <XCircle className="h-4 w-4" />
          </IconBtn>
        </div>
        <div className="grid gap-3 p-6 sm:grid-cols-3">
          {options.map((o) => (
            <button
              key={o.kind}
              type="button"
              onClick={() => onCreate(o.kind, newTab)}
              className="group flex flex-col items-start rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-400/10"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300 transition group-hover:bg-emerald-400 group-hover:text-emerald-950">
                {o.icon}
              </span>
              <span className="mt-3 text-sm font-semibold text-white">{o.title}</span>
              <span className="mt-1 text-xs leading-relaxed text-slate-400">{o.body}</span>
            </button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-3 border-t border-white/10 px-6 py-4 text-sm text-slate-300">
          <Switch checked={newTab} onCheckedChange={setNewTab} />
          <span>
            {t("Fungua kwenye tab mpya ya kivinjari")}
            <span className="block text-xs text-slate-500">
              {t("Kazi ya sasa inabaki wazi kwenye tab hii.")}
            </span>
          </span>
        </label>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/*                                  studio                                  */
/* ------------------------------------------------------------------------ */

export function CircuitStudio({
  exampleId,
  newMode,
}: {
  exampleId?: string | undefined;
  newMode?: "blank" | "starter" | undefined;
}) {
  const { t } = useI18n();
  const [circuit, setCircuit] = useState<Circuit>(() => emptyCircuit());
  const [projectId, setProjectId] = useState(() => uid("prj"));
  const past = useRef<Circuit[]>([]);
  const future = useRef<Circuit[]>([]);
  const pending = useRef<Circuit | null>(null);
  const [, bump] = useState(0);
  const [selection, setSelection] = useState<Selection>({ parts: [], wires: [] });
  const [tool, setTool] = useState<Tool>({ type: "select" });
  const [view, setView] = useState<View>({ x: 200, y: 120, k: 1 });
  const [result, setResult] = useState<SimResult | null>(null);
  const [running, setRunning] = useState(false);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showFlow, setShowFlow] = useState(true);
  const [showVolts, setShowVolts] = useState(true);
  const [tab, setTab] = useState<Tab>("console");
  const [log, setLog] = useState<string[]>([]);
  const [openSheet, setOpenSheet] = useState(false);
  const [newOpen, setNewOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"library" | "inspector" | "bottom" | null>(null);
  const [bottomOpen, setBottomOpen] = useState(true);
  const canvasBox = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);
  const [welcome, setWelcome] = useState(false);
  useEffect(() => {
    try {
      if (!window.localStorage.getItem(WELCOME_KEY)) setWelcome(true);
    } catch {
      /* storage unavailable: skip the tour */
    }
  }, []);
  const closeWelcome = () => {
    setWelcome(false);
    try {
      window.localStorage.setItem(WELCOME_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  const fit = useCallback((c: Circuit) => {
    const el = canvasBox.current;
    if (!el) return;
    setView(fitView(c, el.clientWidth, el.clientHeight));
  }, []);

  const load = useCallback(
    (c: Circuit, id?: string) => {
      past.current = [];
      future.current = [];
      setCircuit(c);
      setProjectId(id ?? uid("prj"));
      setSelection({ parts: [], wires: [] });
      setResult(null);
      setRunning(false);
      setPlaying(false);
      setFrame(0);
      setLog([]);
      setOpenSheet(false);
      requestAnimationFrame(() => fit(c));
    },
    [fit],
  );

  // First load: example from the URL, else the last autosave, else the LED example.
  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    // Drop ?example / ?new from the address so a refresh does not wipe the work.
    if (exampleId || newMode) window.history.replaceState(null, "", window.location.pathname);
    if (newMode === "blank") return load(emptyCircuit(t("Saketi mpya")));
    if (newMode === "starter") return load(starterCircuit(t("Saketi mpya")));
    const ex = exampleId ? exampleById(exampleId) : null;
    if (ex) return load(ex.build());
    const auto = loadAutosave();
    if (auto?.circuit?.parts?.length) return load(auto.circuit, auto.id);
    load(EXAMPLES[0]!.build());
  }, [exampleId, newMode, load, t]);

  useEffect(() => {
    const id = setTimeout(() => {
      autosave(projectId, circuit);
      // every circuit with parts is kept in "My projects", so work in other tabs is never lost
      if (circuit.parts.length && past.current.length) saveProject(projectId, circuit);
    }, 600);
    return () => clearTimeout(id);
  }, [circuit, projectId]);

  /* -------------------------------- history -------------------------------- */

  const change = useCallback((next: Circuit, commit = true) => {
    setCircuit((cur) => {
      if (commit) {
        past.current.push(pending.current ?? cur);
        if (past.current.length > 200) past.current.shift();
        future.current = [];
        pending.current = null;
      }
      return next;
    });
    if (commit) bump((n) => n + 1);
  }, []);
  const onBegin = useCallback(() => {
    pending.current = circuit;
  }, [circuit]);
  const onCommit = useCallback(() => {
    if (pending.current) {
      past.current.push(pending.current);
      future.current = [];
      pending.current = null;
      bump((n) => n + 1);
    }
  }, []);
  const undo = useCallback(() => {
    const prev = past.current.pop();
    if (!prev) return;
    future.current.push(circuit);
    setCircuit(prev);
    bump((n) => n + 1);
  }, [circuit]);
  const redo = useCallback(() => {
    const next = future.current.pop();
    if (!next) return;
    past.current.push(circuit);
    setCircuit(next);
    bump((n) => n + 1);
  }, [circuit]);

  /* ------------------------------ edit actions ----------------------------- */

  const removeSelection = useCallback(() => {
    if (!selection.parts.length && !selection.wires.length) return;
    change({
      ...circuit,
      parts: circuit.parts.filter((p) => !selection.parts.includes(p.id)),
      wires: circuit.wires.filter((w) => !selection.wires.includes(w.id)),
    });
    setSelection({ parts: [], wires: [] });
  }, [change, circuit, selection]);

  const rotateSelection = useCallback(() => {
    if (tool.type === "place")
      return setTool({ ...tool, rot: ((tool.rot + 1) % 4) as 0 | 1 | 2 | 3 });
    if (!selection.parts.length) return;
    change({
      ...circuit,
      parts: circuit.parts.map((p) =>
        selection.parts.includes(p.id) ? { ...p, rot: ((p.rot + 1) % 4) as 0 | 1 | 2 | 3 } : p,
      ),
    });
  }, [change, circuit, selection.parts, tool]);

  const flipSelection = useCallback(() => {
    if (!selection.parts.length) return;
    change({
      ...circuit,
      parts: circuit.parts.map((p) =>
        selection.parts.includes(p.id) ? { ...p, flip: !p.flip } : p,
      ),
    });
  }, [change, circuit, selection.parts]);

  const duplicate = useCallback(() => {
    if (!selection.parts.length && !selection.wires.length) return;
    const used = new Set(circuit.parts.map((p) => p.ref));
    const nextRef = (prefix: string) => {
      for (let n = 1; ; n++)
        if (!used.has(`${prefix}${n}`)) return (used.add(`${prefix}${n}`), `${prefix}${n}`);
    };
    const parts: PartInstance[] = circuit.parts
      .filter((p) => selection.parts.includes(p.id))
      .map((p) => {
        const d = getPart(p.partId);
        const prefix = d?.ref ?? "U";
        return {
          ...p,
          id: uid("p"),
          x: p.x + 40,
          y: p.y + 40,
          ref: d?.model === "GND" || d?.model === "RAIL" ? p.ref : nextRef(prefix),
          params: { ...p.params },
        };
      });
    const wires = circuit.wires
      .filter((w) => selection.wires.includes(w.id))
      .map((w) => ({ id: uid("w"), points: w.points.map((q) => ({ x: q.x + 40, y: q.y + 40 })) }));
    change({
      ...circuit,
      parts: [...circuit.parts, ...parts],
      wires: [...circuit.wires, ...wires],
    });
    setSelection({ parts: parts.map((p) => p.id), wires: wires.map((w) => w.id) });
  }, [change, circuit, selection]);

  const addPartAtCenter = useCallback(
    (partId: string) => {
      const def = getPart(partId);
      const el = canvasBox.current;
      if (!def || !el) return;
      // Desktop: pick up the part and place it with a click. Touch/small screens: drop it in the middle.
      if (window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 1024) {
        setTool({ type: "place", partId, rot: 0 });
        return;
      }
      const cx = (el.clientWidth / 2 - view.x) / view.k;
      const cy = (el.clientHeight / 2 - view.y) / view.k;
      const used = new Set(circuit.parts.map((p) => p.ref));
      let ref = def.model === "GND" ? "GND" : def.model === "RAIL" ? "VCC" : def.ref;
      if (ref === def.ref)
        for (let n = 1; ; n++)
          if (!used.has(`${def.ref}${n}`)) {
            ref = `${def.ref}${n}`;
            break;
          }
      const inst: PartInstance = {
        id: uid("p"),
        partId,
        ref,
        x: Math.round(cx / 10) * 10,
        y: Math.round(cy / 10) * 10,
        rot: 0,
        params: { ...def.defaults },
      };
      change({ ...circuit, parts: [...circuit.parts, inst] });
      setSelection({ parts: [inst.id], wires: [] });
      setMobilePanel(null);
    },
    [change, circuit, view],
  );

  const setParam = useCallback(
    (id: string, k: string, v: ParamValue, live = false) => {
      const next = {
        ...circuit,
        parts: circuit.parts.map((p) =>
          p.id === id
            ? {
                ...p,
                params: {
                  ...p.params,
                  [k]: v,
                  // a new LED colour also brings that colour's forward voltage
                  ...(k === "color"
                    ? { vf: LED_COLORS.find((c) => c.hex === v)?.vf ?? p.params["vf"] ?? 2 }
                    : {}),
                },
              }
            : p,
        ),
      };
      change(next, !live || !running);
    },
    [change, circuit, running],
  );

  /* ------------------------------- simulation ------------------------------ */

  const runSim = useCallback(
    (c: Circuit, keepFrame = false) => {
      const t0 = performance.now();
      const r = simulate(c);
      const ms = performance.now() - t0;
      setResult(r);
      if (!r.ok) {
        setTab("console");
        setPlaying(false);
        setLog((l) => [
          ...l.slice(-4),
          `${new Date().toLocaleTimeString()} — Simulation failed — see the messages above`,
        ]);
        return r;
      }
      setLog((l) => [
        ...l.slice(-4),
        `${new Date().toLocaleTimeString()} — ${r.type === "op" ? `DC operating point: ${r.iterations} iterations` : `Transient: ${r.times.length} time steps`} · ${ms.toFixed(1)} ms · ${r.netlist.netCount} nets`,
      ]);
      if (r.type === "tran") {
        if (!keepFrame) setFrame(0);
        setPlaying(true);
      }
      return r;
    },
    [t],
  );

  const start = useCallback(() => {
    setRunning(true);
    setTool({ type: "select" });
    let c = circuit;
    // AC / pulse sources and blinking boards only make sense over time: switch to Transient.
    if (c.analysis.type === "op") {
      let freq = 0;
      let mcu = false;
      for (const p of c.parts) {
        const d = getPart(p.partId);
        if (!d) continue;
        if (d.model === "VAC" || d.model === "VPULSE")
          freq = Math.max(freq, Number(p.params["freq"] ?? d.defaults["freq"] ?? 50));
        if (d.model === "MCU" && String(p.params["fn"] ?? d.defaults["fn"]) === "blink") mcu = true;
      }
      if (freq > 0 || mcu) {
        const stop = freq > 0 ? Math.min(10, 5 / freq) : 3;
        c = { ...c, analysis: { type: "tran", stop, step: stop / 1000 } };
        change(c);
        setLog((l) => [
          ...l.slice(-4),
          `${new Date().toLocaleTimeString()} — Time-varying source found: switched to Transient (${formatSI(stop, "s", 3)}).`,
        ]);
      }
    }
    const r = runSim(c);
    if (r.ok && r.type === "op" && tab === "console") setTab("results");
    if (r.ok && r.type === "tran" && tab !== "scope") setTab("scope");
  }, [circuit, runSim, tab, change]);
  const stop = useCallback(() => {
    setRunning(false);
    setPlaying(false);
    setResult(null);
  }, []);

  // While running, any edit re-simulates (switch toggles, sliders, moved wires).
  const lastSimmed = useRef<Circuit | null>(null);
  useEffect(() => {
    if (!running) {
      lastSimmed.current = null;
      return;
    }
    if (lastSimmed.current === null) {
      lastSimmed.current = circuit;
      return;
    }
    if (lastSimmed.current === circuit) return;
    const id = setTimeout(() => {
      lastSimmed.current = circuit;
      runSim(circuit, true);
    }, 90);
    return () => clearTimeout(id);
  }, [circuit, running, runSim]);

  // Transient playback.
  useEffect(() => {
    if (!playing || !result?.ok || result.type !== "tran") return;
    const times = result.times;
    const stopT = times[times.length - 1]!;
    const seconds = stopT >= 0.5 && stopT <= 20 ? stopT : stopT < 0.5 ? 4 : 20;
    const speed = stopT / seconds;
    let raf = 0;
    const startWall = performance.now();
    const startSim = times[Math.min(frame, times.length - 1)] ?? 0;
    const tick = () => {
      const simT = startSim + ((performance.now() - startWall) / 1000) * speed;
      if (simT >= stopT) {
        setFrame(times.length - 1);
        setPlaying(false);
        return;
      }
      let lo = 0;
      let hi = times.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (times[mid]! < simT) lo = mid + 1;
        else hi = mid;
      }
      setFrame(lo);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, result]);

  const liveIssuesAll = useMemo(() => buildNetlist(circuit).issues, [circuit]);
  const boardIssues = result && (running || !result.ok) ? result.issues : liveIssuesAll;

  const frameParts = useMemo(() => {
    if (!running || !result?.ok) return null;
    return result.type === "op"
      ? result.parts
      : (result.parts[Math.min(frame, result.parts.length - 1)] ?? null);
  }, [running, result, frame]);

  const overlay: Overlay | null = useMemo(() => {
    if (!frameParts || !result?.ok) return null;
    const flows = showFlow ? wireFlows(circuit, frameParts) : [];
    const tags: Overlay["tags"] = [];
    if (showVolts) {
      const nodeV =
        result.type === "op"
          ? result.nodeV
          : result.nodeV[Math.min(frame, result.nodeV.length - 1)]!;
      const seen = new Set<number>();
      for (const w of circuit.wires) {
        for (const p of w.points) {
          const n = result.netlist.pointNet.get(key(p));
          if (n === undefined || n === 0 || seen.has(n)) continue;
          seen.add(n);
          tags.push({ at: p, v: nodeV[n] ?? 0 });
        }
      }
    }
    return { parts: frameParts, flows, tags };
  }, [frameParts, result, circuit, showFlow, showVolts, frame]);

  /* ------------------------------- shortcuts ------------------------------- */

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tg = e.target as HTMLElement;
      if (
        tg &&
        (tg.tagName === "INPUT" ||
          tg.tagName === "TEXTAREA" ||
          tg.tagName === "SELECT" ||
          tg.isContentEditable)
      )
        return;
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if (mod && e.key.toLowerCase() === "y") {
        e.preventDefault();
        redo();
      } else if (mod && e.key.toLowerCase() === "d") {
        e.preventDefault();
        duplicate();
      } else if (mod && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (saveProject(projectId, circuit))
          toast.success(t("Saketi imehifadhiwa kwenye kifaa hiki"));
      } else if (e.key === "Delete" || e.key === "Backspace") {
        removeSelection();
      } else if ((e.key === "r" || e.key === "R") && !mod) {
        rotateSelection();
      } else if ((e.key === "f" || e.key === "F") && !mod) {
        flipSelection();
      } else if ((e.key === "w" || e.key === "W") && !mod) {
        setTool({ type: "wire" });
      } else if (e.key === " ") {
        e.preventDefault();
        if (running) stop();
        else start();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    undo,
    redo,
    duplicate,
    removeSelection,
    rotateSelection,
    flipSelection,
    running,
    start,
    stop,
    projectId,
    circuit,
    t,
  ]);

  /* ---------------------------------- export --------------------------------- */

  const exportSvg = () => {
    const live = canvasBox.current?.querySelector("svg");
    if (!live) return;
    const clone = live.cloneNode(true) as SVGSVGElement;
    clone.querySelector("[data-grid]")?.remove();
    const world = clone.querySelector("[data-world]");
    world?.setAttribute("transform", "");
    const v = fitView(circuit, 1000, 700);
    const x0 = -v.x / v.k;
    const y0 = -v.y / v.k;
    const w = 1000 / v.k;
    const h = 700 / v.k;
    clone.setAttribute("viewBox", `${x0} ${y0} ${w} ${h}`);
    clone.setAttribute("width", String(Math.round(w)));
    clone.setAttribute("height", String(Math.round(h)));
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.removeAttribute("class");
    clone.removeAttribute("style");
    const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bg.setAttribute("x", String(x0));
    bg.setAttribute("y", String(y0));
    bg.setAttribute("width", String(w));
    bg.setAttribute("height", String(h));
    bg.setAttribute("fill", "#071a20");
    world?.parentNode?.insertBefore(bg, world);
    // Tailwind colour classes do not exist outside the page: inline the ink colour.
    clone.querySelectorAll("[class]").forEach((el) => {
      const cls = el.getAttribute("class") ?? "";
      if (cls.includes("text-"))
        (el as SVGElement).setAttribute("color", cls.includes("sky") ? "#bae6fd" : "#f1f5f9");
      el.removeAttribute("class");
    });
    download(
      `${safeName(circuit.name)}.svg`,
      new XMLSerializer().serializeToString(clone),
      "image/svg+xml",
    );
  };

  /* --------------------------------- render -------------------------------- */

  const selectedPart = selection.parts.length === 1 ? selection.parts[0] : undefined;
  const tranResult = result?.ok && result.type === "tran" ? result : null;
  const errorCount =
    result && !result.ok ? result.issues.filter((i) => i.level === "error").length : 0;

  const inspector = (
    <Inspector
      circuit={circuit}
      selection={selection}
      result={selectedPart && frameParts ? (frameParts[selectedPart] ?? null) : null}
      series={
        running && selectedPart && result?.ok && result.type === "tran"
          ? result.parts.map((f) => f[selectedPart]).filter((r): r is PartResult => Boolean(r))
          : undefined
      }
      onParam={setParam}
      onRef={(id, ref) =>
        change({ ...circuit, parts: circuit.parts.map((p) => (p.id === id ? { ...p, ref } : p)) })
      }
      onRotate={rotateSelection}
      onFlip={flipSelection}
      onDelete={removeSelection}
      onCircuit={(c) => change(c)}
    />
  );
  const bottom = (
    <BottomPanel
      tab={tab}
      setTab={setTab}
      circuit={circuit}
      result={running ? result : result && !result.ok ? result : null}
      frame={frame}
      log={log}
      selectedId={selectedPart}
      onSelect={(id) => setSelection({ parts: [id], wires: [] })}
    />
  );

  return (
    <div className="dark fixed inset-0 z-40 flex flex-col bg-[#071a20] font-sans text-slate-100">
      {/* top bar */}
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-white/10 bg-[#0a1c23] px-2 sm:px-3">
        <Link
          to="/circuit-lab"
          className="flex shrink-0 items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-white/5"
          aria-label={t("Rudi Circuit Lab")}
        >
          <ArrowLeft className="h-4 w-4 text-slate-400" />
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 text-emerald-950">
            <CircuitBoard className="h-4.5 w-4.5" />
          </span>
          <span className="hidden font-display text-sm font-bold leading-tight tracking-wide text-white md:block">
            SWIFT<span className="text-emerald-400"> CIRCUIT LAB</span>
          </span>
        </Link>
        <input
          value={circuit.name}
          onChange={(e) => change({ ...circuit, name: e.target.value })}
          className="h-8 min-w-0 max-w-[14rem] flex-1 rounded-md border border-transparent bg-transparent px-2 text-sm font-medium text-white hover:border-white/10 focus:border-emerald-400/60 focus:outline-none"
          aria-label={t("Jina la saketi")}
        />
        <div className="ml-auto flex items-center gap-0.5">
          <div className="hidden items-center gap-0.5 sm:flex">
            <button
              type="button"
              onClick={() => setNewOpen(true)}
              className="mr-1 inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 text-sm font-medium text-white transition hover:border-emerald-400/50 hover:bg-emerald-400/10"
            >
              <FilePlus2 className="h-4 w-4 text-emerald-300" /> {t("Mpya")}
            </button>
            <IconBtn label={t("Fungua")} onClick={() => setOpenSheet(true)}>
              <FolderOpen className="h-4 w-4" />
            </IconBtn>
            <IconBtn
              label={t("Hifadhi (Ctrl S)")}
              onClick={() => {
                if (saveProject(projectId, circuit))
                  toast.success(t("Saketi imehifadhiwa kwenye kifaa hiki"));
                else toast.error(t("Imeshindwa kuhifadhi kwenye kifaa hiki"));
              }}
            >
              <Save className="h-4 w-4" />
            </IconBtn>
            <IconBtn
              label={t("Pakua JSON")}
              onClick={() =>
                download(
                  `${safeName(circuit.name)}.json`,
                  JSON.stringify(circuit, null, 2),
                  "application/json",
                )
              }
            >
              <FileJson className="h-4 w-4" />
            </IconBtn>
            <IconBtn label={t("Pakua picha (SVG)")} onClick={exportSvg}>
              <ImageIcon className="h-4 w-4" />
            </IconBtn>
            <span className="mx-1 h-6 w-px bg-white/10" />
          </div>
          <IconBtn label={t("Rudisha (Ctrl Z)")} onClick={undo} disabled={!past.current.length}>
            <Undo2 className="h-4 w-4" />
          </IconBtn>
          <IconBtn label={t("Rudia (Ctrl Y)")} onClick={redo} disabled={!future.current.length}>
            <Redo2 className="h-4 w-4" />
          </IconBtn>
          <IconBtn label={t("Saketi mpya")} onClick={() => setNewOpen(true)} className="sm:hidden">
            <FilePlus2 className="h-4 w-4" />
          </IconBtn>
          <IconBtn label={t("Fungua")} onClick={() => setOpenSheet(true)} className="sm:hidden">
            <FolderOpen className="h-4 w-4" />
          </IconBtn>
          <span className="mx-1 h-6 w-px bg-white/10" />
          <button
            type="button"
            onClick={running ? stop : start}
            aria-label={running ? t("Simamisha") : t("Endesha")}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold shadow-lg transition sm:px-4",
              running
                ? "bg-red-500 text-white shadow-red-500/30 hover:bg-red-400"
                : "bg-emerald-500 text-emerald-950 shadow-emerald-500/30 hover:bg-emerald-400",
            )}
          >
            {running ? (
              <Square className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current" />
            )}
            <span className="hidden sm:inline">{running ? t("Simamisha") : t("Endesha")}</span>
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* library */}
        <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-[#0a1c23] lg:block">
          <LibraryPanel
            onPick={addPartAtCenter}
            activeId={tool.type === "place" ? tool.partId : undefined}
          />
        </aside>

        <div className="relative flex min-w-0 flex-1 flex-col">
          <div
            ref={canvasBox}
            className="relative min-h-0 flex-1"
            onDragOver={(e) => {
              if (e.dataTransfer.types.includes("application/x-swift-part")) e.preventDefault();
            }}
            onDrop={(e) => {
              const id = e.dataTransfer.getData("application/x-swift-part");
              const def = getPart(id);
              if (!def) return;
              e.preventDefault();
              const r = e.currentTarget.getBoundingClientRect();
              const x = Math.round((e.clientX - r.left - view.x) / view.k / 10) * 10;
              const y = Math.round((e.clientY - r.top - view.y) / view.k / 10) * 10;
              const used = new Set(circuit.parts.map((p) => p.ref));
              let ref = def.model === "GND" ? "GND" : def.model === "RAIL" ? "VCC" : "";
              if (!ref)
                for (let n = 1; ; n++)
                  if (!used.has(`${def.ref}${n}`)) {
                    ref = `${def.ref}${n}`;
                    break;
                  }
              const inst: PartInstance = {
                id: uid("p"),
                partId: id,
                ref,
                x,
                y,
                rot: 0,
                params: { ...def.defaults },
              };
              change({ ...circuit, parts: [...circuit.parts, inst] });
              setSelection({ parts: [inst.id], wires: [] });
              setTool({ type: "select" });
            }}
          >
            <CircuitCanvas
              circuit={circuit}
              view={view}
              setView={setView}
              selection={selection}
              setSelection={setSelection}
              tool={tool}
              setTool={setTool}
              onChange={change}
              onBegin={onBegin}
              onCommit={onCommit}
              overlay={overlay}
              showFlow={showFlow}
              running={running}
              onToggleSwitch={(id) => {
                const inst = circuit.parts.find((p) => p.id === id);
                const def = inst && getPart(inst.partId);
                if (!inst || !def) return;
                const k = def.model === "SPDT" ? "pos" : "closed";
                setParam(id, k, !inst.params[k], true);
              }}
              onInspect={() => setMobilePanel("inspector")}
              issues={boardIssues}
            />

            {circuit.parts.length === 0 && !welcome ? (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
                <div className="pointer-events-auto max-w-sm rounded-2xl border border-dashed border-emerald-400/30 bg-[#0a1c23]/85 p-6 text-center shadow-2xl backdrop-blur">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                    <Boxes className="h-6 w-6" />
                  </span>
                  <p className="mt-3 font-display text-base font-semibold text-white">
                    {t("Ubao uko tayari")}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    {t(
                      "Chagua kifaa kwenye maktaba kisha bofya ubaoni kukiweka — au anza na jaribio la mfano.",
                    )}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMobilePanel("library")}
                      className="rounded-lg bg-white/10 px-3 py-2 text-sm font-medium text-white hover:bg-white/15 lg:hidden"
                    >
                      {t("Fungua maktaba")}
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenSheet(true)}
                      className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-emerald-950 hover:bg-emerald-400"
                    >
                      {t("Fungua jaribio la mfano")}
                    </button>
                  </div>
                </div>
              </div>
            ) : null}

            {/* floating tool palette */}
            <div className="absolute left-2 top-2 flex flex-col gap-1 rounded-xl border border-white/10 bg-[#0a1c23]/90 p-1 shadow-xl backdrop-blur">
              <IconBtn
                label={t("Chagua / sogeza (Esc)")}
                active={tool.type === "select"}
                onClick={() => setTool({ type: "select" })}
              >
                <MousePointer2 className="h-4 w-4" />
              </IconBtn>
              <IconBtn
                label={t("Chora waya (W)")}
                active={tool.type === "wire"}
                onClick={() => setTool({ type: "wire" })}
                disabled={running}
              >
                <Spline className="h-4 w-4" />
              </IconBtn>
              <IconBtn
                label={t("Zungusha (R)")}
                onClick={rotateSelection}
                disabled={!selection.parts.length && tool.type !== "place"}
              >
                <RotateCw className="h-4 w-4" />
              </IconBtn>
              <IconBtn
                label={t("Nakili (Ctrl D)")}
                onClick={duplicate}
                disabled={!selection.parts.length && !selection.wires.length}
              >
                <Copy className="h-4 w-4" />
              </IconBtn>
              <IconBtn
                label={t("Futa (Del)")}
                onClick={removeSelection}
                disabled={!selection.parts.length && !selection.wires.length}
                className="hover:bg-red-500/20 hover:text-red-300"
              >
                <Trash2 className="h-4 w-4" />
              </IconBtn>
            </div>

            <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-xl border border-white/10 bg-[#0a1c23]/90 p-1 shadow-xl backdrop-blur">
              <IconBtn
                label={t("Punguza")}
                onClick={() => setView((v) => ({ ...v, k: Math.max(0.2, v.k / 1.2) }))}
              >
                <ZoomOut className="h-4 w-4" />
              </IconBtn>
              <span className="w-11 text-center font-mono text-[11px] text-slate-400">
                {Math.round(view.k * 100)}%
              </span>
              <IconBtn
                label={t("Kuza")}
                onClick={() => setView((v) => ({ ...v, k: Math.min(4, v.k * 1.2) }))}
              >
                <ZoomIn className="h-4 w-4" />
              </IconBtn>
              <IconBtn label={t("Onyesha yote")} onClick={() => fit(circuit)}>
                <Maximize className="h-4 w-4" />
              </IconBtn>
            </div>

            <div className="absolute right-2 top-2 flex flex-col items-end gap-1.5">
              <div className="flex gap-1 rounded-xl border border-white/10 bg-[#0a1c23]/90 p-1 shadow-xl backdrop-blur">
                <IconBtn
                  label={t("Mtiririko wa current")}
                  active={showFlow}
                  onClick={() => setShowFlow((s) => !s)}
                >
                  <Zap className="h-4 w-4" />
                </IconBtn>
                <IconBtn
                  label={t("Voltage za nodes")}
                  active={showVolts}
                  onClick={() => setShowVolts((s) => !s)}
                >
                  <Activity className="h-4 w-4" />
                </IconBtn>
              </div>
              {running ? (
                <span
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                    result?.ok
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-red-500/20 text-red-300",
                  )}
                >
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      result?.ok ? "animate-pulse bg-emerald-400" : "bg-red-400",
                    )}
                  />
                  {result?.ok
                    ? result.type === "op"
                      ? t("DC inaendeshwa — bofya swichi kuzibadilisha")
                      : t("Transient inaendeshwa")
                    : `${errorCount} ${t("kosa")}`}
                </span>
              ) : null}
              {tool.type === "place" ? (
                <span className="rounded-full bg-pink-500/20 px-2.5 py-1 text-[11px] font-semibold text-pink-200">
                  {t("Bofya kuweka · R kuzungusha · Esc kuacha")}
                </span>
              ) : null}
            </div>

            {tranResult && running ? (
              <div className="absolute bottom-2 left-2 right-36 flex max-w-xl items-center gap-2 rounded-xl border border-white/10 bg-[#0a1c23]/90 px-2 py-1.5 shadow-xl backdrop-blur sm:right-48">
                <IconBtn
                  label={playing ? t("Sitisha") : t("Cheza")}
                  onClick={() => {
                    if (!playing && frame >= tranResult.times.length - 1) setFrame(0);
                    setPlaying((p) => !p);
                  }}
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </IconBtn>
                <input
                  type="range"
                  min={0}
                  max={tranResult.times.length - 1}
                  value={Math.min(frame, tranResult.times.length - 1)}
                  onChange={(e) => {
                    setPlaying(false);
                    setFrame(Number(e.target.value));
                  }}
                  className="min-w-0 flex-1 accent-emerald-400"
                  aria-label={t("Muda")}
                />
                <span className="w-16 shrink-0 text-right font-mono text-[11px] text-emerald-300">
                  {formatSI(
                    tranResult.times[Math.min(frame, tranResult.times.length - 1)] ?? 0,
                    "s",
                    3,
                  )}
                </span>
              </div>
            ) : null}
          </div>

          {/* bottom panel (desktop) */}
          <div
            className={cn(
              "hidden shrink-0 border-t border-white/10 bg-[#0a1c23] md:block",
              bottomOpen ? "h-60" : "h-9",
            )}
          >
            <div className="relative h-full">
              <button
                type="button"
                onClick={() => setBottomOpen((o) => !o)}
                className="absolute right-2 top-1.5 z-10 rounded-md px-2 py-0.5 text-[11px] text-slate-400 hover:bg-white/5 hover:text-white"
              >
                {bottomOpen ? t("Ficha") : t("Onyesha")}
              </button>
              {bottom}
            </div>
          </div>
        </div>

        {/* inspector */}
        <aside className="hidden w-80 shrink-0 overflow-y-auto border-l border-white/10 bg-[#0a1c23] xl:block">
          {inspector}
        </aside>
      </div>

      {/* mobile / tablet bar */}
      <nav
        className="flex shrink-0 items-stretch border-t border-white/10 bg-[#0a1c23] xl:hidden"
        aria-label={t("Paneli za studio")}
      >
        {(
          [
            {
              id: "library",
              label: t("Vifaa"),
              icon: <Boxes className="h-5 w-5" />,
              cls: "lg:hidden",
            },
            {
              id: "inspector",
              label: t("Sifa"),
              icon: <SlidersHorizontal className="h-5 w-5" />,
              cls: "",
            },
            {
              id: "bottom",
              label: t("Matokeo"),
              icon: <Gauge className="h-5 w-5" />,
              cls: "md:hidden",
            },
          ] as const
        ).map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setMobilePanel(b.id)}
            className={cn(
              "flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] text-slate-300 hover:bg-white/5",
              b.cls,
            )}
          >
            {b.icon}
            {b.label}
          </button>
        ))}
      </nav>

      <Sheet open={mobilePanel !== null} onOpenChange={(o) => !o && setMobilePanel(null)}>
        <SheetContent
          side={mobilePanel === "library" ? "left" : "bottom"}
          className={cn(
            "dark border-white/10 bg-[#0a1c23] p-0 text-slate-100",
            mobilePanel === "library" ? "w-[88vw] max-w-sm" : "h-[72vh]",
          )}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>
              {mobilePanel === "library"
                ? t("Maktaba ya vifaa")
                : mobilePanel === "inspector"
                  ? t("Sifa")
                  : t("Matokeo")}
            </SheetTitle>
          </SheetHeader>

          <div className="h-full overflow-y-auto pt-10">
            {mobilePanel === "library" ? (
              <LibraryPanel onPick={addPartAtCenter} />
            ) : mobilePanel === "inspector" ? (
              inspector
            ) : mobilePanel === "bottom" ? (
              bottom
            ) : null}
          </div>
        </SheetContent>
      </Sheet>

      <OpenSheet open={openSheet} onOpenChange={setOpenSheet} onLoad={load} />
      <NewDialog
        open={newOpen}
        onClose={() => setNewOpen(false)}
        onCreate={(kind, newTab) => {
          setNewOpen(false);
          if (kind === "example") return setOpenSheet(true);
          if (newTab) {
            window.open(`/circuit-lab/studio?new=${kind}`, "_blank", "noopener");
            return;
          }
          load(
            kind === "starter" ? starterCircuit(t("Saketi mpya")) : emptyCircuit(t("Saketi mpya")),
          );
        }}
      />

      {welcome ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t("Karibu Studio")}
        >
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0a1c23] shadow-2xl">
            <div className="relative bg-[radial-gradient(ellipse_at_80%_0%,rgba(16,185,129,0.35),transparent_60%)] px-6 pb-4 pt-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-emerald-950">
                <CircuitBoard className="h-5 w-5" />
              </span>
              <h2 className="mt-3 font-display text-xl font-bold text-white">
                {t("Karibu SWIFT CIRCUIT LAB")}
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {t("Hatua tatu tu za kuwasha saketi yako ya kwanza:")}
              </p>
            </div>
            <ol className="space-y-3 px-6 py-4">
              {[
                {
                  icon: <Boxes className="h-4 w-4" />,
                  title: t("Weka vifaa"),
                  body: t(
                    "Bofya kifaa kwenye maktaba, kisha bofya ubaoni. Kwenye simu kinawekwa katikati.",
                  ),
                },
                {
                  icon: <Spline className="h-4 w-4" />,
                  title: t("Unganisha nyaya"),
                  body: t("Bofya pini ya kifaa kimoja kisha pini ya kingine. Usisahau Ground."),
                },
                {
                  icon: <Play className="h-4 w-4" />,
                  title: t("Bonyeza Endesha"),
                  body: t(
                    "Ona LED zikiwaka, current ikitembea na vipimo. Bofya swichi kuzibadilisha.",
                  ),
                },
              ].map((st, i) => (
                <li key={st.title} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
                    {st.icon}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {i + 1}. {st.title}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-400">{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap justify-end gap-2 border-t border-white/10 px-6 py-4">
              <button
                type="button"
                onClick={closeWelcome}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/5"
              >
                {t("Nimeelewa")}
              </button>
              <button
                type="button"
                onClick={() => {
                  closeWelcome();
                  start();
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-emerald-950 hover:bg-emerald-400"
              >
                <Play className="h-4 w-4 fill-current" /> {t("Endesha mfano huu")}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
