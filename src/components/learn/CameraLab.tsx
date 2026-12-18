import { Grid3x3, Zap, ZapOff } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { LabShell } from "@/components/learn/LabShell";
import { useI18n } from "@/lib/i18n";
import type { CameraCheck, CameraLab as Spec, CameraScene } from "@/lib/learn/types";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

const ISOS = [50, 100, 200, 400, 800, 1600, 3200, 6400];
const SHUTTERS = [2000, 1000, 500, 250, 125, 60, 30, 15, 8, 4, 2, 1];
const APERTURES = [1.4, 1.8, 2.8, 4, 5.6, 8, 11, 16];
// Light level of each scene (EV at ISO 100) and where its subject sits (0..1).
const SCENES: Record<
  CameraScene,
  { ev: number; subject: [number, number]; sky: string; ground: string; name: string }
> = {
  portrait: {
    ev: 12,
    subject: [0.5, 0.55],
    sky: "#bfdbfe",
    ground: "#65a30d",
    name: "Portrait in open shade",
  },
  landscape: {
    ev: 15,
    subject: [0.5, 0.5],
    sky: "#7dd3fc",
    ground: "#4d7c0f",
    name: "Sunny landscape",
  },
  night: { ev: 5, subject: [0.5, 0.58], sky: "#0f172a", ground: "#1e293b", name: "Night street" },
  sports: {
    ev: 14,
    subject: [0.5, 0.55],
    sky: "#93c5fd",
    ground: "#16a34a",
    name: "Football match, sunny",
  },
  food: {
    ev: 9,
    subject: [0.5, 0.55],
    sky: "#fde68a",
    ground: "#78350f",
    name: "Food by a window",
  },
  product: {
    ev: 11,
    subject: [0.5, 0.52],
    sky: "#f1f5f9",
    ground: "#e2e8f0",
    name: "Product on a table",
  },
};

type S = {
  iso: number;
  sh: number;
  f: number;
  pan: [number, number];
  focus: [number, number] | null;
  grid: boolean;
  wb: "auto" | "daylight" | "cloudy" | "tungsten";
  lens: "0.5x" | "1x" | "2x";
  flash: boolean;
};

const camEV = (s: S) => Math.log2((s.f * s.f) / (1 / s.sh)) - Math.log2(s.iso / 100);
const zoomOf = (lens: S["lens"]) => (lens === "0.5x" ? 0.6 : lens === "2x" ? 1.8 : 1);
function subjectOnScreen(scene: CameraScene, s: S): [number, number] {
  const [x, y] = SCENES[scene].subject;
  const z = zoomOf(s.lens);
  return [0.5 + (x + s.pan[0] - 0.5) * z, 0.5 + (y + s.pan[1] - 0.5) * z];
}

function checkCam(checks: CameraCheck[], scene: CameraScene, s: S) {
  const err = SCENES[scene].ev - camEV(s);
  const [sx, sy] = subjectOnScreen(scene, s);
  return checks.map((c) => {
    switch (c.type) {
      case "exposure":
        return Math.abs(err) <= 0.7;
      case "shutterMin":
        return s.sh >= c.denom;
      case "isoMax":
        return s.iso <= c.max;
      case "apertureMax":
        return s.f <= c.f;
      case "apertureMin":
        return s.f >= c.f;
      case "thirds":
        return [1 / 3, 2 / 3].some((a) =>
          [1 / 3, 2 / 3].some((b) => Math.hypot(sx - a, sy - b) <= 0.07),
        );
      case "focus":
        return !!s.focus && Math.hypot(s.focus[0] - sx, s.focus[1] - sy) <= 0.09;
      case "grid":
        return s.grid;
      case "wb":
        return s.wb === c.value;
      case "lens":
        return s.lens === c.value;
      case "flashOff":
        return !s.flash;
    }
  });
}

/** A phone camera "Pro mode" simulator: exposure triangle, focus, grid, lens and white balance. */
export function CameraLab({ spec, onPass }: { spec: Spec; onPass: () => void }) {
  const { t } = useI18n();
  const init: S = {
    iso: 100,
    sh: 60,
    f: 4,
    pan: [0, 0],
    focus: null,
    grid: false,
    wb: "auto",
    lens: "1x",
    flash: true,
  };
  const [s, setS] = useState<S>(init);
  const [results, setResults] = useState<boolean[] | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; p: [number, number]; moved: boolean } | null>(null);
  useEffect(() => {
    setS(init);
    setResults(null);
  }, [spec]); // eslint-disable-line react-hooks/exhaustive-deps

  const sc = SCENES[spec.scene];
  const err = sc.ev - camEV(s);
  const bright = Math.min(3, Math.max(0.15, 2 ** (err * 0.55)));
  const [sx, sy] = subjectOnScreen(spec.scene, s);
  const moving = spec.scene === "sports";
  const blur = moving
    ? Math.max(0, Math.log2(500 / s.sh)) * 2.5
    : s.sh < 15
      ? Math.log2(15 / s.sh) * 1.5
      : 0;
  const bgBlur =
    s.f <= 2.8 && (spec.scene === "portrait" || spec.scene === "food" || spec.scene === "product")
      ? (2.8 / s.f) * 3
      : 0;
  const noise = s.iso >= 1600 ? Math.min(0.5, Math.log2(s.iso / 800) * 0.15) : 0;
  const tint =
    s.wb === "tungsten"
      ? "hue-rotate(-12deg) saturate(0.9)"
      : s.wb === "cloudy"
        ? "sepia(0.15)"
        : "";
  const z = zoomOf(s.lens);

  const down = (e: RPointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, p: s.pan, moved: false };
  };
  const moveP = (e: RPointerEvent) => {
    const d = drag.current;
    const r = box.current?.getBoundingClientRect();
    if (!d || !r) return;
    const dx = (e.clientX - d.x) / r.width / z;
    const dy = (e.clientY - d.y) / r.height / z;
    if (Math.abs(dx) + Math.abs(dy) > 0.01) d.moved = true;
    setS((x) => ({
      ...x,
      pan: [Math.max(-0.3, Math.min(0.3, d.p[0] + dx)), Math.max(-0.3, Math.min(0.3, d.p[1] + dy))],
    }));
  };
  const up = (e: RPointerEvent) => {
    const d = drag.current;
    drag.current = null;
    const r = box.current?.getBoundingClientRect();
    if (d && !d.moved && r)
      setS((x) => ({
        ...x,
        focus: [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height],
      }));
  };
  const check = () => {
    const r = checkCam(spec.checks, spec.scene, s);
    setResults(r);
    if (r.every(Boolean)) onPass();
  };

  const sel = "h-8 rounded bg-white/10 px-1.5 text-xs";
  const subj = (() => {
    const W = 100;
    const cx = sx * W;
    const cy = sy * 62.5;
    const k = z;
    switch (spec.scene) {
      case "food":
        return (
          <g>
            <ellipse cx={cx} cy={cy + 4 * k} rx={16 * k} ry={6 * k} fill="#f8fafc" />
            <ellipse cx={cx} cy={cy + 2 * k} rx={10 * k} ry={4 * k} fill="#dc2626" />
            <circle cx={cx - 4 * k} cy={cy} r={2.5 * k} fill="#65a30d" />
          </g>
        );
      case "product":
        return (
          <g>
            <rect
              x={cx - 4 * k}
              y={cy - 12 * k}
              width={8 * k}
              height={22 * k}
              rx={2 * k}
              fill="#2f9e66"
            />
            <rect x={cx - 2 * k} y={cy - 16 * k} width={4 * k} height={5 * k} fill="#0f3d2e" />
            <rect x={cx - 3.5 * k} y={cy - 4 * k} width={7 * k} height={6 * k} fill="#f5b041" />
          </g>
        );
      case "landscape":
        return (
          <g>
            <rect x={cx - 1.2 * k} y={cy - 2 * k} width={2.4 * k} height={10 * k} fill="#78350f" />
            <circle cx={cx} cy={cy - 5 * k} r={7 * k} fill="#166534" />
          </g>
        );
      case "sports":
        return (
          <g>
            <circle cx={cx} cy={cy - 9 * k} r={3 * k} fill="#7c2d12" />
            <rect
              x={cx - 3 * k}
              y={cy - 6 * k}
              width={6 * k}
              height={10 * k}
              rx={2 * k}
              fill="#dc2626"
            />
            <circle
              cx={cx + 7 * k}
              cy={cy + 7 * k}
              r={2.4 * k}
              fill="#f8fafc"
              stroke="#111"
              strokeWidth={0.4}
            />
          </g>
        );
      default:
        return (
          <g>
            <circle cx={cx} cy={cy - 10 * k} r={4.5 * k} fill="#7c2d12" />
            <rect
              x={cx - 6 * k}
              y={cy - 5 * k}
              width={12 * k}
              height={18 * k}
              rx={4 * k}
              fill={spec.scene === "night" ? "#38bdf8" : "#f5b041"}
            />
          </g>
        );
    }
  })();

  return (
    <LabShell
      task={spec.task}
      app={`Camera · ${sc.name}`}
      labels={spec.checks.map((c) => c.label)}
      results={results}
      onCheck={check}
      onReset={() => (setS(init), setResults(null))}
      hint={spec.hint}
    >
      <div className="mx-auto max-w-3xl overflow-hidden rounded-[1.6rem] border-4 border-neutral-800 bg-black text-white shadow-xl">
        <div className="flex items-center justify-between px-4 py-2 text-xs">
          <button
            type="button"
            onClick={() => setS((x) => ({ ...x, flash: !x.flash }))}
            aria-label={s.flash ? t("Zima flash") : t("Washa flash")}
            className="rounded-full p-1.5 hover:bg-white/10"
          >
            {s.flash ? <Zap className="size-4 text-yellow-300" /> : <ZapOff className="size-4" />}
          </button>
          <span className="font-mono">PRO</span>
          <button
            type="button"
            onClick={() => setS((x) => ({ ...x, grid: !x.grid }))}
            aria-label={t("Gridi ya theluthi")}
            aria-pressed={s.grid}
            className={cn("rounded-full p-1.5 hover:bg-white/10", s.grid && "text-yellow-300")}
          >
            <Grid3x3 className="size-4" />
          </button>
        </div>
        <div
          ref={box}
          onPointerDown={down}
          onPointerMove={moveP}
          onPointerUp={up}
          className="relative aspect-[16/10] w-full cursor-grab touch-none select-none overflow-hidden"
          role="img"
          aria-label={t("Kitazamio cha kamera: buruta kupanga picha, gusa kuweka focus")}
        >
          <svg
            viewBox="0 0 100 62.5"
            className="absolute inset-0 h-full w-full"
            style={{ filter: `brightness(${bright}) ${tint}` }}
            preserveAspectRatio="none"
          >
            <g style={{ filter: bgBlur ? `blur(${bgBlur * 0.3}px)` : undefined }}>
              <rect width="100" height="62.5" fill={sc.sky} />
              <rect y={36 + s.pan[1] * 40 * z} width="100" height="40" fill={sc.ground} />
              {spec.scene === "night" &&
                [15, 45, 80].map((x) => (
                  <circle key={x} cx={x + s.pan[0] * 60} cy={14} r={2.2} fill="#fde047" />
                ))}
              {spec.scene === "landscape" && (
                <path
                  d={`M0 ${38 + s.pan[1] * 40} L25 18 L45 34 L70 12 L100 36 V62.5 H0Z`}
                  fill="#64748b"
                  opacity="0.7"
                />
              )}
            </g>
            <g style={{ filter: blur ? `blur(${blur * 0.25}px)` : undefined }}>{subj}</g>
          </svg>
          {noise > 0 && (
            <div
              className="pointer-events-none absolute inset-0 mix-blend-overlay"
              style={{
                opacity: noise,
                backgroundImage: "repeating-conic-gradient(#fff 0 2%, #000 0 4%)",
                backgroundSize: "4px 4px",
              }}
            />
          )}
          {s.grid && (
            <div className="pointer-events-none absolute inset-0">
              {[33.33, 66.66].map((p) => (
                <span
                  key={`v${p}`}
                  className="absolute top-0 h-full w-px bg-white/60"
                  style={{ left: `${p}%` }}
                />
              ))}
              {[33.33, 66.66].map((p) => (
                <span
                  key={`h${p}`}
                  className="absolute left-0 h-px w-full bg-white/60"
                  style={{ top: `${p}%` }}
                />
              ))}
            </div>
          )}
          {s.focus && (
            <span
              className="pointer-events-none absolute size-12 -translate-x-1/2 -translate-y-1/2 rounded-md border-2 border-yellow-300"
              style={{ left: `${s.focus[0] * 100}%`, top: `${s.focus[1] * 100}%` }}
            />
          )}
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[10px]">
            <span>-3</span>
            <span className="relative h-1.5 w-28 rounded bg-white/30">
              <span
                className="absolute top-1/2 h-3 w-1 -translate-y-1/2 rounded bg-yellow-300"
                style={{ left: `${Math.max(0, Math.min(100, 50 + (err / 3) * 50))}%` }}
              />
            </span>
            <span>+3</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 p-3 text-xs sm:grid-cols-4">
          <label className="flex flex-col gap-1">
            ISO
            <NiceSelect
              className={sel}
              value={s.iso}
              onChange={(e) => setS((x) => ({ ...x, iso: Number(e.target.value) }))}
              aria-label="ISO"
            >
              {ISOS.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </NiceSelect>
          </label>
          <label className="flex flex-col gap-1">
            {t("Kasi ya shutter")}
            <NiceSelect
              className={sel}
              value={s.sh}
              onChange={(e) => setS((x) => ({ ...x, sh: Number(e.target.value) }))}
              aria-label="Shutter"
            >
              {SHUTTERS.map((v) => (
                <option key={v} value={v}>
                  {v === 1 ? "1s" : `1/${v}`}
                </option>
              ))}
            </NiceSelect>
          </label>
          <label className="flex flex-col gap-1">
            {t("Aperture (Portrait)")}
            <NiceSelect
              className={sel}
              value={s.f}
              onChange={(e) => setS((x) => ({ ...x, f: Number(e.target.value) }))}
              aria-label="Aperture"
            >
              {APERTURES.map((v) => (
                <option key={v} value={v}>
                  f/{v}
                </option>
              ))}
            </NiceSelect>
          </label>
          <label className="flex flex-col gap-1">
            WB
            <NiceSelect
              className={sel}
              value={s.wb}
              onChange={(e) => setS((x) => ({ ...x, wb: e.target.value as S["wb"] }))}
              aria-label="White balance"
            >
              {(["auto", "daylight", "cloudy", "tungsten"] as const).map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </NiceSelect>
          </label>
        </div>
        <div className="flex items-center justify-center gap-2 pb-4">
          {(["0.5x", "1x", "2x"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setS((x) => ({ ...x, lens: v }))}
              className={cn(
                "size-10 rounded-full text-xs font-semibold",
                s.lens === v ? "bg-yellow-300 text-black" : "bg-white/10",
              )}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {t(
          "Buruta picha kupanga (composition). Gusa kitu kuweka focus. Mita ya mwanga (−3…+3) inaonyesha kama picha ina giza au mwanga mwingi.",
        )}
      </p>
    </LabShell>
  );
}
