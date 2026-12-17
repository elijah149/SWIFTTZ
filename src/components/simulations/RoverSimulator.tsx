import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bot,
  Check,
  Code2,
  Copy,
  Gauge,
  Hand,
  Map as MapIcon,
  Minus,
  MousePointerClick,
  Plus,
  Video,
  Octagon,
  RotateCcw,
  Shuffle,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import {
  ARENA,
  CAR,
  ROVER_SKETCH,
  arenaWalls,
  initialRover,
  randomObstacles,
  sensorPose,
  setMode,
  step,
  type Controls,
  type Mode,
  type Rect,
  type RoverState,
} from "@/lib/rover-sim";
import { orbitCamera, renderScene } from "@/lib/rover-3d";
import { cn } from "@/lib/utils";
import type { BuiltinProps, Goal } from "./types";

type LogLine = { t: string; text: string };

const KEYMAP: Record<string, keyof Controls> = {
  w: "forward",
  arrowup: "forward",
  s: "back",
  arrowdown: "back",
  a: "left",
  arrowleft: "left",
  d: "right",
  arrowright: "right",
};

function useBeeper() {
  const ctx = useRef<AudioContext | null>(null);
  return useCallback((ms = 150) => {
    try {
      ctx.current ??= new AudioContext();
      const c = ctx.current;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.frequency.value = 1800;
      gain.gain.value = 0.05;
      osc.connect(gain).connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + ms / 1000);
    } catch {
      /* audio not available: silent */
    }
  }, []);
}

function draw(
  canvas: HTMLCanvasElement,
  s: RoverState,
  obstacles: Rect[],
  dark: boolean,
  mini = false,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth;
  const cssH = canvas.clientHeight;
  if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
  }
  const pad = mini ? 5 : 14;
  const scale = Math.min((cssW - pad * 2) / ARENA.w, (cssH - pad * 2) / ARENA.h);
  const ox = (cssW - ARENA.w * scale) / 2;
  const oy = (cssH - ARENA.h * scale) / 2;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssW, cssH);
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);

  // floor + grid (every 25 cm)
  ctx.fillStyle = dark ? "#10292d" : "#f6f1e6";
  ctx.fillRect(0, 0, ARENA.w, ARENA.h);
  ctx.strokeStyle = dark ? "rgba(255,255,255,0.06)" : "rgba(15,40,45,0.07)";
  ctx.lineWidth = 0.6;
  for (let i = 25; i < ARENA.w; i += 25) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, ARENA.h);
    ctx.moveTo(0, i);
    ctx.lineTo(ARENA.w, i);
    ctx.stroke();
  }

  // walls
  ctx.fillStyle = dark ? "#c9b48a" : "#d8c39a";
  for (const r of arenaWalls()) ctx.fillRect(r.x, r.y, r.w, r.h);

  // trail
  if (s.trail.length > 1) {
    ctx.strokeStyle = "rgba(34,160,90,0.45)";
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    s.trail.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // obstacles (cardboard boxes)
  for (const r of obstacles) {
    ctx.fillStyle = dark ? "#b8895a" : "#c99a63";
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = "rgba(0,0,0,0.25)";
    ctx.lineWidth = 0.8;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    ctx.beginPath();
    ctx.moveTo(r.x, r.y + r.h / 2);
    ctx.lineTo(r.x + r.w, r.y + r.h / 2);
    ctx.strokeStyle = "rgba(0,0,0,0.15)";
    ctx.stroke();
  }

  // ultrasonic beam
  const p = sensorPose(s);
  const d = Math.min(s.distance, 400);
  const beamColor = d < 25 ? "239,68,68" : d < 60 ? "245,158,11" : "34,197,94";
  const spread = (15 * Math.PI) / 180;
  const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, d);
  grad.addColorStop(0, `rgba(${beamColor},0.35)`);
  grad.addColorStop(1, `rgba(${beamColor},0.05)`);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.arc(p.x, p.y, d, p.angle - spread / 2, p.angle + spread / 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = `rgba(${beamColor},0.9)`;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(p.x + Math.cos(p.angle) * d, p.y + Math.sin(p.angle) * d);
  ctx.stroke();
  if (d < 400) {
    ctx.fillStyle = `rgb(${beamColor})`;
    ctx.beginPath();
    ctx.arc(p.x + Math.cos(p.angle) * d, p.y + Math.sin(p.angle) * d, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // car
  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.rotate(s.heading);
  const L = CAR.length;
  const W = CAR.width;
  ctx.fillStyle = "#1b1b1b"; // wheels
  for (const [wx, wy] of [
    [-L / 2 + 1, -W / 2 - 2.5],
    [L / 2 - 7, -W / 2 - 2.5],
    [-L / 2 + 1, W / 2 - 0.5],
    [L / 2 - 7, W / 2 - 0.5],
  ] as const)
    ctx.fillRect(wx, wy, 6, 3);
  ctx.fillStyle = "#e2b93b";
  ctx.fillRect(-L / 2, -W / 2, L, W); // chassis
  ctx.fillStyle = "#1f5bd6";
  ctx.fillRect(-L / 2 + 2, -W / 2 + 2, 7, W - 4); // battery pack
  ctx.fillStyle = "#0f6b4a";
  ctx.fillRect(-1, -W / 2 + 2.5, 8, W - 5); // Arduino board
  // servo + sensor head
  ctx.save();
  ctx.translate(L / 2, 0);
  ctx.rotate(((90 - s.servo) * Math.PI) / 180);
  ctx.fillStyle = "#2a6fdb";
  ctx.fillRect(-1.5, -4, 3, 8);
  ctx.fillStyle = "#d0d6dd";
  ctx.beginPath();
  ctx.arc(1.8, -2.2, 1.4, 0, Math.PI * 2);
  ctx.arc(1.8, 2.2, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // LED
  ctx.fillStyle = s.led ? "#ff3b30" : "#5b1a17";
  ctx.beginPath();
  ctx.arc(-L / 2 + 3, W / 2 - 3, 1.5, 0, Math.PI * 2);
  ctx.fill();
  if (s.led) {
    ctx.fillStyle = "rgba(255,59,48,0.25)";
    ctx.beginPath();
    ctx.arc(-L / 2 + 3, W / 2 - 3, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();

  if (mini) return;
  // scale bar (50 cm)
  ctx.fillStyle = dark ? "rgba(255,255,255,0.7)" : "rgba(15,40,45,0.7)";
  ctx.fillRect(ox + 10, oy + ARENA.h * scale - 14, 50 * scale, 2);
  ctx.font = "10px ui-sans-serif, system-ui";
  ctx.fillText("50 cm", ox + 10, oy + ARENA.h * scale - 18);
}

/** Follow camera starts at the car's front-left corner, like a photo of the build. */
const FRONT_VIEW = 2.35;

type CamView = {
  mode: "follow" | "arena";
  yaw: number;
  yawOff: number;
  pitch: number;
  zoom: number;
};

function draw3d(canvas: HTMLCanvasElement, s: RoverState, obstacles: Rect[], v: CamView) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // ease the follow camera round behind the car
  let diff = s.heading - v.yaw;
  diff = Math.atan2(Math.sin(diff), Math.cos(diff));
  v.yaw += diff * 0.06;
  const cam =
    v.mode === "follow"
      ? orbitCamera([s.x, 6, s.y], v.yaw + v.yawOff, v.pitch, 58 / v.zoom)
      : orbitCamera(
          [ARENA.w / 2, 0, ARENA.h / 2],
          Math.PI / 4 + v.yawOff,
          v.pitch + 0.25,
          470 / v.zoom,
        );
  renderScene(ctx, w, h, cam, s, obstacles);
}

/** Pixel position on the canvas -> arena centimetres. */
function toArena(canvas: HTMLCanvasElement, clientX: number, clientY: number, pad = 5) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min((rect.width - pad * 2) / ARENA.w, (rect.height - pad * 2) / ARENA.h);
  const ox = (rect.width - ARENA.w * scale) / 2;
  const oy = (rect.height - ARENA.h * scale) / 2;
  return { x: (clientX - rect.left - ox) / scale, y: (clientY - rect.top - oy) / scale };
}

export { ROVER_GOALS } from "./goals";

export function RoverSimulator({ onGoal }: Partial<BuiltinProps> = {}) {
  const goal = useRef(onGoal);
  goal.current = onGoal;
  const turns = useRef(0);
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const miniRef = useRef<HTMLCanvasElement>(null);
  const viewRef = useRef<CamView>({
    mode: "follow",
    yaw: -Math.PI / 4,
    yawOff: FRONT_VIEW,
    pitch: 0.5,
    zoom: 1,
  });
  const dragRef = useRef<{ x: number; y: number } | null>(null);
  const [camMode, setCamMode] = useState<CamView["mode"]>("follow");
  const stateRef = useRef<RoverState>(initialRover());
  const obstaclesRef = useRef<Rect[]>(randomObstacles(7, 0.42));
  const controlsRef = useRef<Controls>({ forward: false, back: false, left: false, right: false });
  const beep = useBeeper();
  const [sound, setSound] = useState(true);
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const [hud, setHud] = useState({
    distance: 0,
    speed: 70,
    mode: "manual" as Mode,
    servo: 90,
    led: false,
    buzzer: false,
    odometer: 0,
    phase: "forward",
  });
  const [log, setLog] = useState<LogLine[]>(() => {
    const now = new Date();
    const ts = [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    return [
      { t: ts, text: "SwiftTech Tz rover ready" },
      { t: ts, text: "Mode: MANUAL" },
    ];
  });
  const [tab, setTab] = useState<"drive" | "code">("drive");
  const [copied, setCopied] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  const pushLog = useCallback((lines: string[]) => {
    if (lines.length === 0) return;
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    setLog((l) => [...l, ...lines.map((text) => ({ t: ts, text }))].slice(-80));
  }, []);

  // Main loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let hudTimer = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = stateRef.current;
      const res = step(s, dt, controlsRef.current, obstaclesRef.current);
      if (res.log.length) {
        pushLog(res.log);
        if (s.mode === "auto") {
          turns.current += res.log.filter((l) => l.startsWith("Turning")).length;
          if (turns.current >= 3) goal.current?.("auto-3");
        }
      }
      if (s.mode === "manual" && s.odometer >= 200) goal.current?.("drive-2m");
      if (s.led) goal.current?.("led");
      if (res.beep && soundRef.current) beep();
      const canvas = canvasRef.current;
      if (canvas) draw3d(canvas, s, obstaclesRef.current, viewRef.current);
      const mini = miniRef.current;
      if (mini) draw(mini, s, obstaclesRef.current, false, true);
      hudTimer += dt;
      if (hudTimer > 0.1) {
        hudTimer = 0;
        setHud({
          distance: s.distance,
          speed: s.speedPct,
          mode: s.mode,
          servo: s.servo,
          led: s.led,
          buzzer: s.buzzer,
          odometer: s.odometer,
          phase: s.phase,
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [beep, pushLog]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [log]);

  const changeMode = useCallback(
    (m: Mode) => {
      setMode(stateRef.current, m);
      pushLog([`Mode: ${m.toUpperCase()}`]);
    },
    [pushLog],
  );

  // Keyboard
  useEffect(() => {
    const typing = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      return (
        !!el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.tagName === "SELECT" ||
          el.isContentEditable)
      );
    };
    const down = (e: KeyboardEvent) => {
      if (typing(e)) return;
      const k = e.key.toLowerCase();
      const c = KEYMAP[k];
      if (c) {
        e.preventDefault();
        if (stateRef.current.mode !== "manual") changeMode("manual");
        controlsRef.current[c] = true;
      } else if (k === " ") {
        e.preventDefault();
        changeMode("stop");
      } else if (k === "1") changeMode("manual");
      else if (k === "2") changeMode("auto");
      else if (k === "3") changeMode("stop");
      else if (k === "l") {
        stateRef.current.led = !stateRef.current.led;
        pushLog([`LED: ${stateRef.current.led ? "ON" : "OFF"}`]);
      } else if (k === "b" && !e.repeat) {
        stateRef.current.buzzer = true;
        if (soundRef.current) beep(250);
      }
    };
    const up = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const c = KEYMAP[k];
      if (c) controlsRef.current[c] = false;
      if (k === "b") stateRef.current.buzzer = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [beep, changeMode, pushLog]);

  const hold = (c: keyof Controls) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      if (stateRef.current.mode !== "manual") changeMode("manual");
      controlsRef.current[c] = true;
    },
    onPointerUp: () => (controlsRef.current[c] = false),
    onPointerCancel: () => (controlsRef.current[c] = false),
    onPointerLeave: () => (controlsRef.current[c] = false),
  });

  function onMapClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = miniRef.current;
    if (!canvas) return;
    const pt = toArena(canvas, e.clientX, e.clientY);
    if (pt.x < 0 || pt.y < 0 || pt.x > ARENA.w || pt.y > ARENA.h) return;
    const hit = obstaclesRef.current.findIndex(
      (r) => pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h,
    );
    if (hit >= 0) {
      obstaclesRef.current = obstaclesRef.current.filter((_, i) => i !== hit);
      return;
    }
    const s = stateRef.current;
    if ((pt.x - s.x) ** 2 + (pt.y - s.y) ** 2 < 30 ** 2) return; // never drop a box on the car
    obstaclesRef.current = [...obstaclesRef.current, { x: pt.x - 15, y: pt.y - 15, w: 30, h: 30 }];
    goal.current?.("add-box");
  }

  const zoom = (k: number) => {
    const v = viewRef.current;
    v.zoom = Math.min(3, Math.max(0.5, v.zoom * k));
  };
  const toggleCam = () => {
    const v = viewRef.current;
    v.mode = v.mode === "follow" ? "arena" : "follow";
    v.yawOff = v.mode === "follow" ? FRONT_VIEW : 0;
    v.zoom = 1;
    setCamMode(v.mode);
  };
  const drag = {
    onPointerDown: (e: React.PointerEvent<HTMLCanvasElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      dragRef.current = { x: e.clientX, y: e.clientY };
    },
    onPointerMove: (e: React.PointerEvent<HTMLCanvasElement>) => {
      const d = dragRef.current;
      if (!d) return;
      const v = viewRef.current;
      v.yawOff += (e.clientX - d.x) * 0.008;
      v.pitch = Math.min(1.35, Math.max(0.2, v.pitch + (e.clientY - d.y) * 0.005));
      dragRef.current = { x: e.clientX, y: e.clientY };
    },
    onPointerUp: () => (dragRef.current = null),
    onPointerCancel: () => (dragRef.current = null),
  };

  function resetCar() {
    const keepSpeed = stateRef.current.speedPct;
    stateRef.current = { ...initialRover(), speedPct: keepSpeed };
    pushLog(["Car reset to start"]);
  }

  const distColor =
    hud.distance < 25 ? "text-red-500" : hud.distance < 60 ? "text-amber-500" : "text-emerald-500";
  const phaseLabel: Record<string, string> = {
    forward: "Inasonga mbele",
    stop: "Imesimama - kizuizi",
    lookRight: "Inaangalia kulia",
    lookLeft: "Inaangalia kushoto",
    center: "Inaamua",
    reverse: "Inarudi nyuma",
    turn: "Inageuka",
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
      {/* Arena */}
      <section className="relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card">
        <div className="pointer-events-none grid grid-cols-4 gap-1.5 p-2 sm:absolute sm:inset-x-3 sm:top-3 sm:z-10 sm:gap-2 sm:p-0">
          {[
            {
              label: t("Umbali"),
              value: `${hud.distance >= 400 ? "400+" : hud.distance.toFixed(1)}`,
              unit: "cm",
              cls: distColor,
            },
            { label: t("Kasi"), value: String(hud.speed), unit: "%" },
            {
              label: t("Hali"),
              value: hud.mode === "manual" ? t("Mkono") : hud.mode === "auto" ? "AUTO" : "STOP",
            },
            { label: "Servo", value: String(Math.round(hud.servo)), unit: "°" },
          ].map((c) => (
            <div
              key={c.label}
              className="rounded-xl bg-card/90 px-2 py-1.5 shadow-sm ring-1 ring-border backdrop-blur sm:px-3 sm:py-2"
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {c.label}
              </p>
              <p
                className={cn(
                  "font-display text-base font-bold leading-tight tabular-nums sm:text-lg",
                  c.cls,
                )}
              >
                {c.value}
                {c.unit && (
                  <span className="ml-0.5 text-xs font-medium text-muted-foreground">{c.unit}</span>
                )}
              </p>
            </div>
          ))}
        </div>
        <div className="relative lg:flex-1">
          <canvas
            ref={canvasRef}
            {...drag}
            className="block aspect-square w-full cursor-grab touch-none select-none active:cursor-grabbing sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[620px]"
            aria-label={t("Uwanja wa majaribio wa gari la roboti")}
            role="img"
          />
          <div className="absolute right-2 top-2 flex flex-col gap-1.5 sm:right-3 sm:top-24">
            {[
              { label: t("Karibia"), icon: Plus, run: () => zoom(1.2) },
              { label: t("Ondoka mbali"), icon: Minus, run: () => zoom(1 / 1.2) },
              {
                label: camMode === "follow" ? t("Ona uwanja wote") : t("Fuata gari"),
                icon: camMode === "follow" ? MapIcon : Video,
                run: toggleCam,
              },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                title={b.label}
                aria-label={b.label}
                onClick={b.run}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-slate-700 shadow ring-1 ring-black/10 hover:bg-white"
              >
                <b.icon className="h-4 w-4" aria-hidden />
              </button>
            ))}
          </div>
          <figure className="absolute bottom-2 left-2 w-24 rounded-xl bg-white/90 p-1.5 shadow ring-1 ring-black/10 sm:bottom-16 sm:left-3 sm:w-40 sm:p-2">
            <canvas
              ref={miniRef}
              onClick={onMapClick}
              className="block aspect-square w-full cursor-crosshair rounded-md"
              aria-label={t("Ramani ya uwanja")}
              role="img"
            />
            <figcaption className="mt-1 hidden text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:block">
              {t("Uwanja")} · 3 × 3 m
            </figcaption>
          </figure>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 p-2 sm:absolute sm:inset-x-3 sm:bottom-3 sm:p-0">
          <p className="flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1 text-xs text-muted-foreground ring-1 ring-border backdrop-blur">
            <MousePointerClick className="h-3.5 w-3.5 text-primary" aria-hidden />
            {t("Bonyeza ramani kuweka au kuondoa kizuizi · buruta kuzungusha kamera")}
          </p>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className="bg-card/90"
              onClick={() => (obstaclesRef.current = randomObstacles(7))}
            >
              <Shuffle /> {t("Panga upya")}
            </Button>
            <Button size="sm" variant="outline" className="bg-card/90" onClick={resetCar}>
              <RotateCcw /> {t("Rudisha gari")}
            </Button>
          </div>
        </div>
        {hud.mode === "auto" && (
          <p className="absolute left-3 top-[4.5rem] rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow sm:top-[5.5rem]">
            <Bot className="mr-1 inline h-3.5 w-3.5" aria-hidden />
            {t(phaseLabel[hud.phase] ?? "")}
          </p>
        )}
      </section>

      {/* Controls */}
      <aside className="flex flex-col gap-4">
        <div className="grid grid-cols-2 rounded-xl bg-secondary p-1 text-sm font-semibold">
          {(["drive", "code"] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                if (id === "code") goal.current?.("code");
              }}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-lg py-2 transition-colors",
                tab === id ? "bg-card shadow-sm" : "text-muted-foreground",
              )}
            >
              {id === "drive" ? (
                <Gauge className="h-4 w-4" aria-hidden />
              ) : (
                <Code2 className="h-4 w-4" aria-hidden />
              )}
              {id === "drive" ? t("Endesha") : t("Code ya Arduino")}
            </button>
          ))}
        </div>

        {tab === "drive" ? (
          <>
            <section className="rounded-2xl border border-border bg-card p-4 shadow-card">
              <div className="flex items-start gap-4">
                <div className="grid grid-cols-3 gap-1.5" aria-label={t("Vitufe vya kuendesha")}>
                  <span />
                  <DirButton label={t("Mbele")} {...hold("forward")}>
                    <ArrowUp />
                  </DirButton>
                  <span />
                  <DirButton label={t("Kushoto")} {...hold("left")}>
                    <ArrowLeft />
                  </DirButton>
                  <button
                    type="button"
                    aria-label={t("Simama")}
                    onClick={() => changeMode("stop")}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-ink-foreground shadow-md active:scale-95"
                  >
                    <Square className="h-4 w-4 fill-current" />
                  </button>
                  <DirButton label={t("Kulia")} {...hold("right")}>
                    <ArrowRight />
                  </DirButton>
                  <span />
                  <DirButton label={t("Nyuma")} {...hold("back")}>
                    <ArrowDown />
                  </DirButton>
                  <span />
                </div>
                <div className="min-w-0 flex-1 space-y-3">
                  <label className="block text-sm font-medium">
                    <span className="flex justify-between">
                      {t("Kasi")} <span className="font-display tabular-nums">{hud.speed}%</span>
                    </span>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      value={hud.speed}
                      onChange={(e) => (stateRef.current.speedPct = Number(e.target.value))}
                      className="mt-1 w-full accent-[var(--primary)]"
                    />
                  </label>
                  <div>
                    <p className="mb-1 text-sm font-medium">{t("Hali")}</p>
                    <div className="grid grid-cols-3 gap-1 rounded-xl bg-secondary p-1 text-xs font-semibold">
                      {(
                        [
                          ["manual", t("Mkono"), Hand],
                          ["auto", "Auto", Bot],
                          ["stop", "Stop", Octagon],
                        ] as const
                      ).map(([m, label, Icon]) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => changeMode(m)}
                          className={cn(
                            "flex items-center justify-center gap-1 rounded-lg py-2 transition-colors",
                            hud.mode === m
                              ? "bg-ink text-ink-foreground shadow"
                              : "text-muted-foreground hover:text-foreground",
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden /> {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-card p-4 shadow-card">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t("Vifaa vya kutoa")}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    stateRef.current.led = !stateRef.current.led;
                    pushLog([`LED: ${stateRef.current.led ? "ON" : "OFF"}`]);
                  }}
                  className={cn(
                    "flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-medium",
                    hud.led ? "border-red-500/50 bg-red-500/10" : "border-border",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-2.5 w-2.5 rounded-full",
                        hud.led ? "bg-red-500 shadow-[0_0_8px_rgb(239,68,68)]" : "bg-red-900/40",
                      )}
                    />{" "}
                    LED
                  </span>
                  <span className="text-xs text-muted-foreground">{hud.led ? "ON" : "OFF"}</span>
                </button>
                <button
                  type="button"
                  onPointerDown={() => {
                    stateRef.current.buzzer = true;
                    if (sound) beep(250);
                    pushLog(["Buzzer: BEEP"]);
                  }}
                  onPointerUp={() => (stateRef.current.buzzer = false)}
                  onPointerLeave={() => (stateRef.current.buzzer = false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-medium",
                    hud.buzzer ? "border-amber-500/50 bg-amber-500/10" : "border-border",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-2.5 w-2.5 rounded-full",
                        hud.buzzer ? "bg-amber-500" : "bg-amber-900/40",
                      )}
                    />{" "}
                    Buzzer
                  </span>
                  <span className="text-xs text-muted-foreground">{t("Bonyeza")}</span>
                </button>
              </div>
              <label className="mt-3 block text-sm font-medium">
                <span className="flex justify-between">
                  Servo <span className="tabular-nums">{Math.round(hud.servo)}°</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={180}
                  value={hud.servo}
                  disabled={hud.mode === "auto"}
                  onChange={(e) => {
                    stateRef.current.servo = Number(e.target.value);
                  }}
                  className="mt-1 w-full accent-[var(--primary)] disabled:opacity-50"
                />
              </label>
              <p className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
                {[
                  ["WASD", t("kuendesha")],
                  ["Space", "stop"],
                  ["1–3", t("hali")],
                  ["L", "LED"],
                  ["B", "buzzer"],
                ].map(([k, v]) => (
                  <span key={k}>
                    <kbd className="rounded border border-border bg-secondary px-1 font-mono">
                      {k}
                    </kbd>{" "}
                    {v}
                  </span>
                ))}
              </p>
            </section>

            <section className="flex min-h-0 flex-1 flex-col rounded-2xl border border-border bg-card p-4 shadow-card">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Serial Monitor
                </p>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    aria-label={sound ? t("Zima sauti") : t("Washa sauti")}
                    onClick={() => setSound((x) => !x)}
                  >
                    {sound ? <Volume2 /> : <VolumeX />}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => setLog([])}
                  >
                    {t("Futa")}
                  </Button>
                </div>
              </div>
              <div
                ref={logRef}
                className="h-52 overflow-y-auto rounded-xl bg-[#0b1a1d] p-3 font-mono text-[12px] leading-relaxed text-emerald-300 lg:h-64"
              >
                {log.map((l, i) => (
                  <p key={i}>
                    <span className="text-slate-500">[{l.t}]</span>{" "}
                    <span
                      className={cn(
                        l.text.startsWith("Obstacle") || l.text.startsWith("Bump")
                          ? "text-amber-300"
                          : l.text.startsWith("Turning")
                            ? "text-sky-300"
                            : "",
                      )}
                    >
                      {l.text}
                    </span>
                  </p>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">
                {t("Umbali uliotembea")}: {(hud.odometer / 100).toFixed(1)} m
              </p>
            </section>
          </>
        ) : (
          <section className="flex flex-col rounded-2xl border border-border bg-card p-4 shadow-card">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-sm text-muted-foreground">
                {t("Sketch hii ndiyo Auto inaiga. Ipakie kwenye Arduino UNO yako.")}
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(ROVER_SKETCH);
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1500);
                  } catch {
                    toast.error(t("Imeshindikana kunakili."));
                  }
                }}
              >
                {copied ? <Check /> : <Copy />} {copied ? t("Imenakiliwa") : t("Nakili")}
              </Button>
            </div>
            <pre className="max-h-[560px] overflow-auto rounded-xl bg-[#0b1a1d] p-3 font-mono text-[11.5px] leading-relaxed text-slate-200">
              {ROVER_SKETCH}
            </pre>
            <p className="mt-2 text-xs text-muted-foreground">
              {t(
                "Vifaa: Arduino UNO, L298N, motor 4 za TT, HC-SR04, servo SG90, LED, buzzer, betri 2×18650.",
              )}
            </p>
          </section>
        )}
      </aside>
    </div>
  );
}

function DirButton({
  label,
  children,
  ...handlers
}: { label: string; children: React.ReactNode } & React.HTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-12 w-12 select-none items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-transform active:scale-95 [&_svg]:h-5 [&_svg]:w-5"
      {...handlers}
    >
      {children}
    </button>
  );
}
