import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Rotating "digital earth" drawn on a canvas in the SwiftTech Tz palette:
 * dotted continents, a faint lat/long grid, data arcs with moving pulses,
 * an atmosphere glow and two tilted orbits with satellites.
 * - Pauses when off screen; draws a single still frame for reduced motion.
 * - Purely decorative (aria-hidden).
 */

type Vec = [number, number, number];

const GREEN = "62, 159, 102"; // brand green
const MINT = "110, 231, 168"; // light highlight
const CYAN = "56, 189, 248"; // accent for data
const TILT = (-23.4 * Math.PI) / 180; // earth axis tilt

// Cheap smooth 3D "noise" from sines — gives continent-like blobs.
function landValue([x, y, z]: Vec): number {
  return (
    Math.sin(x * 3.1 + 1.7) * Math.cos(y * 2.7 - 0.4) +
    Math.sin(z * 3.7 + y * 1.3) * 0.8 +
    Math.cos(x * 5.3 - z * 4.1) * 0.35 +
    Math.sin(y * 6.1 + x * 2.2) * 0.25
  );
}

function fibonacciSphere(count: number): Vec[] {
  const points: Vec[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
  }
  return points;
}

function rotate([x, y, z]: Vec, angle: number): Vec {
  // spin around Y, then tilt around Z
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const rx = x * cos + z * sin;
  const rz = -x * sin + z * cos;
  const ct = Math.cos(TILT);
  const st = Math.sin(TILT);
  return [rx * ct - y * st, rx * st + y * ct, rz];
}

function slerp(a: Vec, b: Vec, t: number): Vec {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  if (omega < 1e-4) return a;
  const s = Math.sin(omega);
  const k1 = Math.sin((1 - t) * omega) / s;
  const k2 = Math.sin(t * omega) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

export function TechGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const all = fibonacciSphere(3200);
    const land = all.filter((p) => landValue(p) > 0.3);
    const ocean = all.filter((_, i) => i % 9 === 0).filter((p) => landValue(p) <= 0.3);

    // A few "cities" on land, connected by data arcs (Dar es Salaam-ish first).
    const middle = land.filter((p) => Math.abs(p[1]) < 0.55);
    const hubs = Array.from(
      { length: 9 },
      (_, i) => middle[Math.floor((i * middle.length) / 9)],
    ).filter((p): p is Vec => Boolean(p));
    const arcs = hubs.slice(1).map((to, i) => ({
      from: hubs[0] as Vec,
      to,
      offset: i * 0.37,
      speed: 0.12 + (i % 3) * 0.04,
    }));

    let size = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = Math.min(rect.width, rect.height);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    let running = true;
    let visible = true;
    const start = performance.now();

    const draw = (now: number) => {
      const time = (now - start) / 1000;
      const angle = reduced ? 0.8 : time * 0.12;
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const R = ((size * dpr) / 2) * 0.62;
      ctx.clearRect(0, 0, w, h);

      // Atmosphere glow
      const glow = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.45);
      glow.addColorStop(0, `rgba(${GREEN}, 0.35)`);
      glow.addColorStop(0.45, `rgba(${GREEN}, 0.10)`);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Planet body
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      body.addColorStop(0, "rgba(22, 78, 70, 0.95)");
      body.addColorStop(0.7, "rgba(8, 38, 48, 0.96)");
      body.addColorStop(1, "rgba(4, 22, 32, 0.98)");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      const project = (p: Vec, lift = 1) => {
        const [x, y, z] = rotate(p, angle);
        return { x: cx + x * R * lift, y: cy - y * R * lift, z };
      };

      // Lat/long grid (front half only)
      ctx.lineWidth = 0.6 * dpr;
      for (let lat = -60; lat <= 60; lat += 30) {
        const phi = (lat * Math.PI) / 180;
        ctx.beginPath();
        let pen = false;
        for (let lon = 0; lon <= 360; lon += 6) {
          const th = (lon * Math.PI) / 180;
          const q = project([
            Math.cos(phi) * Math.cos(th),
            Math.sin(phi),
            Math.cos(phi) * Math.sin(th),
          ]);
          if (q.z > 0) {
            if (pen) ctx.lineTo(q.x, q.y);
            else ctx.moveTo(q.x, q.y);
            pen = true;
          } else pen = false;
        }
        ctx.strokeStyle = `rgba(${GREEN}, 0.16)`;
        ctx.stroke();
      }
      for (let lon = 0; lon < 360; lon += 30) {
        const th = (lon * Math.PI) / 180;
        ctx.beginPath();
        let pen = false;
        for (let lat = -90; lat <= 90; lat += 6) {
          const phi = (lat * Math.PI) / 180;
          const q = project([
            Math.cos(phi) * Math.cos(th),
            Math.sin(phi),
            Math.cos(phi) * Math.sin(th),
          ]);
          if (q.z > 0) {
            if (pen) ctx.lineTo(q.x, q.y);
            else ctx.moveTo(q.x, q.y);
            pen = true;
          } else pen = false;
        }
        ctx.strokeStyle = `rgba(${GREEN}, 0.12)`;
        ctx.stroke();
      }

      // Ocean specks
      for (const p of ocean) {
        const q = project(p);
        if (q.z <= 0) continue;
        ctx.fillStyle = `rgba(${CYAN}, ${0.08 + q.z * 0.12})`;
        ctx.fillRect(q.x, q.y, 1.2 * dpr, 1.2 * dpr);
      }
      // Land dots (bigger + brighter towards the viewer)
      for (const p of land) {
        const q = project(p);
        if (q.z <= -0.05) continue;
        const a = 0.25 + Math.max(0, q.z) * 0.7;
        const r = (0.55 + Math.max(0, q.z) * 0.95) * dpr;
        ctx.fillStyle = q.z > 0.55 ? `rgba(${MINT}, ${a})` : `rgba(${GREEN}, ${a})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Data arcs with travelling pulses
      for (const arc of arcs) {
        ctx.beginPath();
        let pen = false;
        let lastFront = false;
        for (let i = 0; i <= 40; i++) {
          const t = i / 40;
          const lift = 1 + Math.sin(Math.PI * t) * 0.22;
          const q = project(slerp(arc.from, arc.to, t), lift);
          lastFront = q.z > -0.15;
          if (lastFront) {
            if (pen) ctx.lineTo(q.x, q.y);
            else ctx.moveTo(q.x, q.y);
            pen = true;
          } else pen = false;
        }
        ctx.strokeStyle = `rgba(${CYAN}, 0.35)`;
        ctx.lineWidth = 1 * dpr;
        ctx.stroke();
        const t = reduced ? 0.5 : (time * arc.speed + arc.offset) % 1;
        const pulse = project(slerp(arc.from, arc.to, t), 1 + Math.sin(Math.PI * t) * 0.22);
        if (pulse.z > -0.15) {
          const g = ctx.createRadialGradient(pulse.x, pulse.y, 0, pulse.x, pulse.y, 7 * dpr);
          g.addColorStop(0, `rgba(${MINT}, 0.95)`);
          g.addColorStop(1, `rgba(${MINT}, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, 7 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Hub cities
      for (const hub of hubs) {
        const q = project(hub);
        if (q.z <= 0) continue;
        ctx.fillStyle = `rgba(${MINT}, ${0.6 + q.z * 0.4})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 2.2 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rim light
      ctx.strokeStyle = `rgba(${MINT}, 0.35)`;
      ctx.lineWidth = 1.2 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Two tilted orbits with satellites
      const orbits = [
        { rx: 1.42, ry: 0.42, rot: -0.35, speed: 0.35, color: GREEN },
        { rx: 1.3, ry: 0.32, rot: 0.55, speed: -0.25, color: CYAN },
      ];
      for (const o of orbits) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(o.rot);
        ctx.strokeStyle = `rgba(${o.color}, 0.28)`;
        ctx.lineWidth = 1 * dpr;
        ctx.setLineDash([4 * dpr, 6 * dpr]);
        ctx.beginPath();
        ctx.ellipse(0, 0, R * o.rx, R * o.ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        const a = reduced ? 1 : time * o.speed;
        const sx = Math.cos(a) * R * o.rx;
        const sy = Math.sin(a) * R * o.ry;
        // hide the satellite while it passes behind the planet
        const behind = Math.sin(a) < 0 && Math.hypot(sx, sy) < R;
        if (!behind) {
          ctx.fillStyle = `rgba(${MINT}, 0.95)`;
          ctx.shadowColor = `rgba(${MINT}, 0.9)`;
          ctx.shadowBlur = 10 * dpr;
          ctx.beginPath();
          ctx.arc(sx, sy, 3 * dpr, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
        ctx.restore();
      }

      if (running && visible && !reduced) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver((entries) => {
      const nowVisible = entries.some((e) => e.isIntersecting);
      if (nowVisible && !visible && !reduced) raf = requestAnimationFrame(draw);
      visible = nowVisible;
    });
    io.observe(canvas);
    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("pointer-events-none block h-full w-full", className)}
    />
  );
}
