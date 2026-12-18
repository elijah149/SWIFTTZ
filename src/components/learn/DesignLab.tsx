import {
  AlignCenter,
  AlignHorizontalJustifyCenter,
  AlignLeft,
  AlignRight,
  AlignStartVertical,
  BringToFront,
  Circle,
  Image as ImageIcon,
  Square,
  Trash2,
  Type,
} from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import type { DesignCheck, DesignEl, DesignLab as Spec } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

const PRESETS: [string, number, number][] = [
  ["Instagram post 1080×1080", 1080, 1080],
  ["Instagram/WhatsApp story 1080×1920", 1080, 1920],
  ["YouTube thumbnail 1280×720", 1280, 720],
  ["Facebook cover 1640×624", 1640, 624],
  ["A4 flyer 794×1123", 794, 1123],
  ["Business card 1050×600", 1050, 600],
  ["Presentation 1920×1080", 1920, 1080],
];
const SWATCHES = [
  "#ffffff",
  "#f8fafc",
  "#111827",
  "#1f2937",
  "#0f3d2e",
  "#2f9e66",
  "#f5b041",
  "#ea580c",
  "#dc2626",
  "#2563eb",
  "#7c3aed",
  "#facc15",
  "#9ca3af",
];
const FONTS = ["Inter", "Poppins", "Montserrat", "Playfair Display", "Georgia", "Courier New"];

// WCAG relative luminance and contrast ratio.
function lum(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return 0.5;
  const n = parseInt(m[1]!, 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0]! + 0.7152 * ch[1]! + 0.0722 * ch[2]!;
}
function contrast(a: string, b: string) {
  const x = lum(a);
  const y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function backdrop(els: DesignEl[], el: DesignEl, bg: string) {
  const cx = el.x + el.w / 2;
  const cy = el.y + el.h / 2;
  const i = els.indexOf(el);
  for (let k = i - 1; k >= 0; k--) {
    const b = els[k]!;
    if (b.type === "text") continue;
    if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h)
      return b.type === "image" ? "#94a3b8" : (b.fill ?? "#cccccc");
  }
  return bg;
}

function checkDesign(checks: DesignCheck[], W: number, H: number, bg: string, els: DesignEl[]) {
  const texts = els.filter((e) => e.type === "text" && (e.text ?? "").trim());
  return checks.map((c) => {
    switch (c.type) {
      case "size":
        return W === c.w && H === c.h;
      case "text":
        return texts.some(
          (e) =>
            (e.text ?? "").toLowerCase().includes(c.includes.toLowerCase()) &&
            (e.size ?? 0) >= (c.minSize ?? 0),
        );
      case "contrast":
        return (
          texts.length > 0 &&
          texts.every((e) => contrast(e.color ?? "#000000", backdrop(els, e, bg)) >= c.min)
        );
      case "align": {
        if (c.mode === "center")
          return (
            texts.filter(
              (e) => Math.abs(e.x + e.w / 2 - W / 2) <= 4 && (e.align ?? "left") === "center",
            ).length >= c.minCount
          );
        const xs = texts.filter((e) => (e.align ?? "left") === "left").map((e) => Math.round(e.x));
        return xs.some((x) => xs.filter((y) => Math.abs(x - y) <= 3).length >= c.minCount);
      }
      case "margin":
        return (
          els
            // Background bands that run edge to edge (full width or full height) are allowed to bleed.
            .filter(
              (e) =>
                !(
                  e.type !== "text" &&
                  ((e.x <= 0 && e.x + e.w >= W) || (e.y <= 0 && e.y + e.h >= H))
                ),
            )
            .every(
              (e) =>
                e.x >= c.min - 0.5 &&
                e.y >= c.min - 0.5 &&
                e.x + e.w <= W - c.min + 0.5 &&
                e.y + e.h <= H - c.min + 0.5,
            )
        );
      case "maxColors": {
        const set = new Set<string>();
        els.forEach((e) => {
          if (e.type === "text") set.add((e.color ?? "#000000").toLowerCase());
          else if (e.type !== "image") set.add((e.fill ?? "").toLowerCase());
        });
        set.delete(bg.toLowerCase());
        return set.size <= c.max;
      }
      case "maxFonts":
        return new Set(texts.map((e) => e.font ?? "Inter")).size <= c.max;
      case "hierarchy": {
        const s = texts.map((e) => e.size ?? 16);
        return s.length >= 2 && Math.max(...s) / Math.min(...s) >= c.ratio;
      }
      case "count":
        return els.filter((e) => e.type === c.el).length >= c.min;
      case "bg":
        return bg.toLowerCase() !== c.not.toLowerCase();
    }
  });
}

let nid = 1;

/** A small Canva-style editor: frames, text, shapes, colour and alignment, with design-rule checks. */
export function DesignLab({ spec, onPass }: { spec: Spec; onPass: () => void }) {
  const { t } = useI18n();
  const [W, setW] = useState(spec.width);
  const [H, setH] = useState(spec.height);
  const [bg, setBg] = useState(spec.bg);
  const [els, setEls] = useState<DesignEl[]>(spec.elements);
  const [sel, setSel] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[] | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{
    id: string;
    mode: "move" | "resize";
    sx: number;
    sy: number;
    ox: number;
    oy: number;
    ow: number;
    oh: number;
  } | null>(null);

  const reset = () => {
    setW(spec.width);
    setH(spec.height);
    setBg(spec.bg);
    setEls(spec.elements);
    setSel(null);
    setResults(null);
  };
  useEffect(reset, [spec]);

  const cur = els.find((e) => e.id === sel) ?? null;
  const upd = (patch: Partial<DesignEl>) =>
    sel &&
    setEls((all) =>
      all.map((e) => {
        if (e.id !== sel) return e;
        const n = { ...e, ...patch };
        if (n.type === "text" && ("size" in patch || "text" in patch)) {
          const lines = (n.text ?? "").split("\n").length;
          n.h = Math.round((n.size ?? 32) * (1.2 * lines + 0.25));
        }
        return n;
      }),
    );
  const scale = () => {
    const r = svgRef.current?.getBoundingClientRect();
    return r ? W / r.width : 1;
  };
  const down = (e: RPointerEvent, el: DesignEl, mode: "move" | "resize") => {
    e.stopPropagation();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    setSel(el.id);
    drag.current = {
      id: el.id,
      mode,
      sx: e.clientX,
      sy: e.clientY,
      ox: el.x,
      oy: el.y,
      ow: el.w,
      oh: el.h,
    };
  };
  const move = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const k = scale();
    const dx = (e.clientX - d.sx) * k;
    const dy = (e.clientY - d.sy) * k;
    setEls((all) =>
      all.map((x) =>
        x.id !== d.id
          ? x
          : d.mode === "move"
            ? { ...x, x: Math.round(d.ox + dx), y: Math.round(d.oy + dy) }
            : {
                ...x,
                w: Math.max(20, Math.round(d.ow + dx)),
                h: Math.max(20, Math.round(d.oh + dy)),
              },
      ),
    );
  };
  const add = (type: DesignEl["type"]) => {
    const id = `n${nid++}`;
    const base = {
      id,
      x: Math.round(W * 0.1),
      y: Math.round(H * 0.4),
      w: Math.round(W * 0.5),
      h: Math.round(H * 0.12),
    };
    const el: DesignEl =
      type === "text"
        ? {
            ...base,
            type,
            text: "New text",
            size: Math.round(W / 18),
            weight: 700,
            color: "#111827",
            font: "Inter",
            align: "left",
          }
        : type === "image"
          ? { ...base, type, h: Math.round(H * 0.3) }
          : { ...base, type, fill: "#2f9e66" };
    setEls((a) => [...a, el]);
    setSel(id);
  };
  const check = () => {
    const r = checkDesign(spec.checks, W, H, bg, els);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };

  const ratio =
    cur?.type === "text" ? contrast(cur.color ?? "#000000", backdrop(els, cur, bg)) : null;
  const field = "h-8 rounded border bg-background px-2 text-xs";

  return (
    <LabShell
      task={spec.task}
      app="Design · SwiftTech"
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={check}
      onReset={reset}
      hint={spec.hint}
    >
      <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
        <div className="flex flex-wrap items-center gap-1 border-b bg-[#7d2ae8] px-2 py-1.5 text-xs text-white">
          <NiceSelect
            aria-label={t("Ukubwa wa ukurasa")}
            value={`${W}x${H}`}
            onChange={(e) => {
              const [w, h] = e.target.value.split("x").map(Number);
              setW(w!);
              setH(h!);
            }}
            className="h-8 max-w-56 rounded bg-white/95 px-2 text-xs text-slate-900"
          >
            {!PRESETS.some(([, w, h]) => w === W && h === H) && (
              <option value={`${W}x${H}`}>{`Custom ${W}×${H}`}</option>
            )}
            {PRESETS.map(([n, w, h]) => (
              <option key={n} value={`${w}x${h}`}>
                {n}
              </option>
            ))}
          </NiceSelect>
          {(
            [
              ["text", Type, t("Ongeza maandishi")],
              ["rect", Square, t("Ongeza mstatili")],
              ["circle", Circle, t("Ongeza duara")],
              ["image", ImageIcon, t("Ongeza picha")],
            ] as const
          ).map(([k, I, label]) => (
            <button
              key={k}
              type="button"
              title={label}
              aria-label={label}
              onClick={() => add(k)}
              className="inline-flex h-8 items-center gap-1 rounded px-2 hover:bg-white/15"
            >
              <I className="size-4" />
            </button>
          ))}
          <span className="mx-1 h-5 w-px bg-white/30" />
          <span className="text-white/80">{t("Mandhari")}</span>
          {SWATCHES.slice(0, 7).map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`bg ${c}`}
              onClick={() => setBg(c)}
              className={cn(
                "size-6 rounded-full border border-white/60",
                bg === c && "ring-2 ring-white",
              )}
              style={{ background: c }}
            />
          ))}
          <input
            type="color"
            value={bg}
            onChange={(e) => setBg(e.target.value)}
            aria-label={t("Rangi ya mandhari")}
            className="h-7 w-8 cursor-pointer rounded bg-transparent"
          />
        </div>

        <div className="grid md:grid-cols-[minmax(0,1fr)_260px]">
          <div
            className="flex items-center justify-center bg-[#ebecf0] p-3 sm:p-5 dark:bg-slate-800"
            onPointerDown={() => setSel(null)}
          >
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              className="h-auto max-h-[520px] w-full max-w-[640px] touch-none shadow-lg"
              style={{ aspectRatio: `${W}/${H}` }}
              onPointerMove={move}
              onPointerUp={() => (drag.current = null)}
              role="img"
              aria-label={t("Ukurasa wa muundo")}
            >
              <rect width={W} height={H} fill={bg} />
              {els.map((el) => {
                const common = {
                  onPointerDown: (e: RPointerEvent) => down(e, el, "move"),
                  style: { cursor: "move" },
                };
                if (el.type === "rect")
                  return (
                    <rect
                      key={el.id}
                      x={el.x}
                      y={el.y}
                      width={el.w}
                      height={el.h}
                      rx={Math.min(el.w, el.h) * 0.06}
                      fill={el.fill}
                      {...common}
                    />
                  );
                if (el.type === "circle")
                  return (
                    <ellipse
                      key={el.id}
                      cx={el.x + el.w / 2}
                      cy={el.y + el.h / 2}
                      rx={el.w / 2}
                      ry={el.h / 2}
                      fill={el.fill}
                      {...common}
                    />
                  );
                if (el.type === "image")
                  return (
                    <g key={el.id} {...common}>
                      <rect x={el.x} y={el.y} width={el.w} height={el.h} fill="#94a3b8" />
                      <circle
                        cx={el.x + el.w * 0.72}
                        cy={el.y + el.h * 0.3}
                        r={Math.min(el.w, el.h) * 0.09}
                        fill="#fde68a"
                      />
                      <path
                        d={`M${el.x} ${el.y + el.h} L${el.x + el.w * 0.35} ${el.y + el.h * 0.45} L${el.x + el.w * 0.6} ${el.y + el.h * 0.75} L${el.x + el.w * 0.78} ${el.y + el.h * 0.55} L${el.x + el.w} ${el.y + el.h} Z`}
                        fill="#475569"
                      />
                    </g>
                  );
                const lines = (el.text ?? "").split("\n");
                const size = el.size ?? 32;
                const anchor =
                  el.align === "center" ? "middle" : el.align === "right" ? "end" : "start";
                const tx =
                  el.align === "center"
                    ? el.x + el.w / 2
                    : el.align === "right"
                      ? el.x + el.w
                      : el.x;
                return (
                  <text
                    key={el.id}
                    x={tx}
                    y={el.y + size}
                    fontSize={size}
                    fontWeight={el.weight ?? 400}
                    fill={el.color}
                    fontFamily={el.font}
                    textAnchor={anchor}
                    {...common}
                  >
                    {lines.map((ln, i) => (
                      <tspan key={i} x={tx} dy={i === 0 ? 0 : size * 1.2}>
                        {ln}
                      </tspan>
                    ))}
                  </text>
                );
              })}
              {cur && (
                <g pointerEvents="none">
                  <rect
                    x={cur.x}
                    y={cur.y}
                    width={cur.w}
                    height={cur.h}
                    fill="none"
                    stroke="#7d2ae8"
                    strokeWidth={W / 300}
                    strokeDasharray={`${W / 80} ${W / 160}`}
                  />
                </g>
              )}
              {cur && (
                <rect
                  x={cur.x + cur.w - W / 60}
                  y={cur.y + cur.h - W / 60}
                  width={W / 30}
                  height={W / 30}
                  fill="#ffffff"
                  stroke="#7d2ae8"
                  strokeWidth={W / 300}
                  style={{ cursor: "nwse-resize" }}
                  onPointerDown={(e) => down(e, cur, "resize")}
                />
              )}
            </svg>
          </div>

          <aside className="space-y-3 border-t p-3 text-xs md:border-l md:border-t-0">
            <p className="font-semibold">
              {W} × {H}px
            </p>
            {!cur && (
              <p className="text-muted-foreground">
                {t(
                  "Bofya kitu kwenye ukurasa kukihariri. Buruta kukisogeza, buruta kona kubadilisha ukubwa.",
                )}
              </p>
            )}
            {cur && (
              <>
                {cur.type === "text" && (
                  <>
                    <textarea
                      value={cur.text}
                      onChange={(e) => upd({ text: e.target.value })}
                      rows={2}
                      aria-label={t("Maandishi")}
                      className="w-full rounded border bg-background px-2 py-1 text-sm"
                    />
                    <div className="flex flex-wrap items-center gap-1.5">
                      <NiceSelect
                        value={cur.font ?? "Inter"}
                        onChange={(e) => upd({ font: e.target.value })}
                        className={field}
                        aria-label="Font"
                      >
                        {FONTS.map((f) => (
                          <option key={f}>{f}</option>
                        ))}
                      </NiceSelect>
                      <input
                        type="number"
                        min={8}
                        value={cur.size ?? 32}
                        onChange={(e) => upd({ size: Number(e.target.value) })}
                        className={cn(field, "w-16")}
                        aria-label={t("Ukubwa wa herufi")}
                      />
                      <Button
                        size="sm"
                        variant={cur.weight === 700 ? "default" : "outline"}
                        className="h-8 px-2"
                        onClick={() => upd({ weight: cur.weight === 700 ? 400 : 700 })}
                      >
                        B
                      </Button>
                    </div>
                    <div className="flex gap-1">
                      {(
                        [
                          ["left", AlignLeft],
                          ["center", AlignCenter],
                          ["right", AlignRight],
                        ] as const
                      ).map(([a, I]) => (
                        <Button
                          key={a}
                          size="sm"
                          variant={(cur.align ?? "left") === a ? "default" : "outline"}
                          className="h-8 px-2"
                          onClick={() => upd({ align: a })}
                          aria-label={`align ${a}`}
                        >
                          <I className="size-3.5" />
                        </Button>
                      ))}
                    </div>
                    <p className="font-medium">{t("Rangi ya maandishi")}</p>
                    <div className="flex flex-wrap gap-1">
                      {SWATCHES.map((c) => (
                        <button
                          key={c}
                          type="button"
                          aria-label={`text ${c}`}
                          onClick={() => upd({ color: c })}
                          className={cn(
                            "size-6 rounded-full border",
                            cur.color === c && "ring-2 ring-primary",
                          )}
                          style={{ background: c }}
                        />
                      ))}
                      <input
                        type="color"
                        value={cur.color ?? "#000000"}
                        onChange={(e) => upd({ color: e.target.value })}
                        className="h-6 w-8"
                        aria-label={t("Rangi ya maandishi")}
                      />
                    </div>
                    {ratio !== null && (
                      <p
                        className={cn(
                          "rounded px-2 py-1 font-medium",
                          ratio >= 4.5
                            ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300"
                            : "bg-rose-50 text-rose-800 dark:bg-rose-500/10 dark:text-rose-300",
                        )}
                      >
                        {t("Contrast")}: {ratio.toFixed(1)}:1 {ratio >= 4.5 ? "✓ AA" : "✗ < 4.5"}
                      </p>
                    )}
                  </>
                )}
                {(cur.type === "rect" || cur.type === "circle") && (
                  <>
                    <p className="font-medium">{t("Rangi ya kujaza")}</p>
                    <div className="flex flex-wrap gap-1">
                      {SWATCHES.map((c) => (
                        <button
                          key={c}
                          type="button"
                          aria-label={`fill ${c}`}
                          onClick={() => upd({ fill: c })}
                          className={cn(
                            "size-6 rounded-full border",
                            cur.fill === c && "ring-2 ring-primary",
                          )}
                          style={{ background: c }}
                        />
                      ))}
                      <input
                        type="color"
                        value={cur.fill ?? "#cccccc"}
                        onChange={(e) => upd({ fill: e.target.value })}
                        className="h-6 w-8"
                        aria-label={t("Rangi ya kujaza")}
                      />
                    </div>
                  </>
                )}
                <div className="grid grid-cols-4 gap-1">
                  {(["x", "y", "w", "h"] as const).map((k) => (
                    <label key={k} className="flex flex-col gap-0.5">
                      <span className="uppercase text-muted-foreground">{k}</span>
                      <input
                        type="number"
                        value={cur[k]}
                        onChange={(e) => upd({ [k]: Number(e.target.value) })}
                        className={cn(field, "w-full px-1")}
                        aria-label={k}
                      />
                    </label>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8"
                    onClick={() =>
                      upd({
                        x: Math.round((W - cur.w) / 2),
                        ...(cur.type === "text" ? { align: "center" as const } : {}),
                      })
                    }
                  >
                    <AlignHorizontalJustifyCenter /> {t("Katikati")}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8"
                    onClick={() => upd({ x: Math.round(W * 0.08) })}
                  >
                    <AlignStartVertical /> {t("Kushoto 8%")}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8"
                    aria-label={t("Leta mbele")}
                    onClick={() => setEls((a) => [...a.filter((e) => e.id !== cur.id), cur])}
                  >
                    <BringToFront />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8"
                    aria-label={t("Futa kitu")}
                    onClick={() => (setEls((a) => a.filter((e) => e.id !== cur.id)), setSel(null))}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </>
            )}
            <div className="border-t pt-2">
              <p className="mb-1 font-medium">{t("Tabaka (Layers)")}</p>
              <ul className="max-h-40 space-y-0.5 overflow-y-auto">
                {[...els].reverse().map((e) => (
                  <li key={e.id}>
                    <button
                      type="button"
                      onClick={() => setSel(e.id)}
                      className={cn(
                        "w-full truncate rounded px-2 py-1 text-left hover:bg-muted",
                        sel === e.id && "bg-primary/10 font-medium",
                      )}
                    >
                      {e.type === "text" ? `T · ${(e.text ?? "").split("\n")[0]}` : e.type}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </LabShell>
  );
}
