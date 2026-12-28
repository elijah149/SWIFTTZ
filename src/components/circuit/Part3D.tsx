import { useEffect, useMemo, useRef } from "react";
import type { PartDef } from "@/lib/circuit/parts";
import { buildModel3D, type Model3D, type V3 } from "@/lib/circuit/model3d";

/**
 * A small software 3D renderer on a 2D canvas: rotate with the mouse or a
 * finger, it turns slowly by itself. Flat-shaded polygons, painter's order,
 * Lambert + Blinn specular, translucent glass and an LED glow.
 */

const hexRgb = (h: string): [number, number, number] => {
  const x = h.replace("#", "");
  const n = parseInt(x.length === 3 ? x.replace(/(.)/g, "$1$1") : x, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

type Prepared = { v: V3[]; rgb: [number, number, number]; m: string; a: number };

function prepare(model: Model3D) {
  let min: V3 = [Infinity, Infinity, Infinity];
  let max: V3 = [-Infinity, -Infinity, -Infinity];
  for (const p of model.polys)
    for (const v of p.v) {
      min = [Math.min(min[0], v[0]), Math.min(min[1], v[1]), Math.min(min[2], v[2])];
      max = [Math.max(max[0], v[0]), Math.max(max[1], v[1]), Math.max(max[2], v[2])];
    }
  const c: V3 = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
  let radius = 0;
  const polys: Prepared[] = model.polys.map((p) => ({
    v: p.v.map((v) => {
      const q: V3 = [v[0] - c[0], v[1] - c[1], v[2] - c[2]];
      radius = Math.max(radius, Math.hypot(q[0], q[1], q[2]));
      return q;
    }),
    rgb: hexRgb(p.c),
    m: p.m,
    a: p.a ?? 1,
  }));
  const glow = model.glow
    ? {
        at: [model.glow.at[0] - c[0], model.glow.at[1] - c[1], model.glow.at[2] - c[2]] as V3,
        color: model.glow.color,
        r: model.glow.r,
      }
    : null;
  return { polys, radius: radius || 1, floor: min[1] - c[1], glow };
}

export function Part3DView({
  def,
  params,
  lit = false,
  className,
  autoRotate = true,
}: {
  def: PartDef;
  params: Record<string, number | string | boolean>;
  lit?: boolean;
  className?: string;
  autoRotate?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const view = useRef({ yaw: -0.6, pitch: 0.42, zoom: 1, dragging: false, lx: 0, ly: 0 });
  const model = useMemo(() => buildModel3D(def, params, lit), [def, params, lit]);
  const scene = useMemo(() => (model ? prepare(model) : null), [model]);

  useEffect(() => {
    const canvas = cv.current;
    const el = wrap.current;
    if (!canvas || !el || !scene) return;
    let raf = 0;
    let W = 0;
    let H = 0;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = el.clientWidth;
      H = el.clientHeight;
      canvas.width = Math.max(1, W * dpr);
      canvas.height = Math.max(1, H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const L = (() => {
      const l: V3 = [-0.45, 0.75, 0.55];
      const n = Math.hypot(...l);
      return l.map((x) => x / n) as V3;
    })();
    const Hv = (() => {
      const h: V3 = [L[0], L[1], L[2] + 1];
      const n = Math.hypot(...h);
      return h.map((x) => x / n) as V3;
    })();

    const draw = () => {
      const g = canvas.getContext("2d");
      if (!g) return;
      const st = view.current;
      if (autoRotate && !st.dragging) st.yaw += 0.006;
      const cy = Math.cos(st.yaw);
      const sy = Math.sin(st.yaw);
      const cp = Math.cos(st.pitch);
      const sp = Math.sin(st.pitch);
      const rot = (v: V3): V3 => {
        const x1 = v[0] * cy + v[2] * sy;
        const z1 = -v[0] * sy + v[2] * cy;
        const y2 = v[1] * cp - z1 * sp;
        const z2 = v[1] * sp + z1 * cp;
        return [x1, y2, z2];
      };
      const scale = (Math.min(W, H) * 0.42 * st.zoom) / scene.radius;
      const camD = scene.radius * 4;
      const proj = (v: V3): [number, number] => {
        const f = camD / (camD - v[2]);
        return [W / 2 + v[0] * scale * f, H / 2 - v[1] * scale * f];
      };

      // background
      const bg = g.createRadialGradient(W / 2, H * 0.45, 10, W / 2, H / 2, Math.max(W, H) * 0.7);
      bg.addColorStop(0, "#12313a");
      bg.addColorStop(1, "#061a20");
      g.fillStyle = bg;
      g.fillRect(0, 0, W, H);

      // soft floor shadow
      const fl = proj(rot([0, scene.floor, 0]));
      const sh = g.createRadialGradient(fl[0], fl[1], 2, fl[0], fl[1], scene.radius * scale * 0.9);
      sh.addColorStop(0, "rgba(0,0,0,0.45)");
      sh.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = sh;
      g.beginPath();
      g.ellipse(
        fl[0],
        fl[1],
        scene.radius * scale * 0.9,
        scene.radius * scale * 0.25,
        0,
        0,
        Math.PI * 2,
      );
      g.fill();

      const items = scene.polys.map((p) => {
        const r = p.v.map(rot);
        // face normal (two-sided)
        const a = r[0]!;
        const b = r[1]!;
        const c = r[2] ?? r[1]!;
        let n: V3 = [
          (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]),
          (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]),
          (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]),
        ];
        const nl = Math.hypot(...n) || 1;
        n = [n[0] / nl, n[1] / nl, n[2] / nl];
        if (n[2] < 0) n = [-n[0], -n[1], -n[2]];
        let z = 0;
        for (const v of r) z += v[2];
        return { r, n, z: z / r.length, p };
      });
      items.sort((a, b) => a.z - b.z);

      for (const { r, n, p } of items) {
        const diff = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]);
        const specK =
          p.m === "metal"
            ? 0.9
            : p.m === "glass" || p.m === "glow"
              ? 0.7
              : p.m === "pcb"
                ? 0.15
                : 0.3;
        const spec =
          Math.pow(
            Math.max(0, n[0] * Hv[0] + n[1] * Hv[1] + n[2] * Hv[2]),
            p.m === "metal" ? 18 : 40,
          ) * specK;
        const amb = p.m === "glow" ? 0.95 : 0.32;
        const k = amb + (1 - amb) * diff * (p.m === "metal" ? 0.75 : 1);
        const col = p.rgb.map((c) => Math.min(255, Math.round(c * k + 255 * spec)));
        g.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${p.a})`;
        g.beginPath();
        r.forEach((v, i) => {
          const [x, y] = proj(v);
          if (i === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        });
        g.closePath();
        g.fill();
        if (p.a >= 1) {
          g.strokeStyle = g.fillStyle;
          g.lineWidth = 0.6;
          g.stroke();
        }
      }

      if (scene.glow) {
        const [gx, gy] = proj(rot(scene.glow.at));
        const [r, gg, b] = hexRgb(scene.glow.color);
        const rad = scene.glow.r * scale;
        const halo = g.createRadialGradient(gx, gy, 0, gx, gy, rad);
        halo.addColorStop(0, `rgba(${r},${gg},${b},0.75)`);
        halo.addColorStop(0.35, `rgba(${r},${gg},${b},0.25)`);
        halo.addColorStop(1, `rgba(${r},${gg},${b},0)`);
        g.globalCompositeOperation = "lighter";
        g.fillStyle = halo;
        g.fillRect(gx - rad, gy - rad, rad * 2, rad * 2);
        g.globalCompositeOperation = "source-over";
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [scene, autoRotate]);

  if (!scene) return null;
  return (
    <div
      ref={wrap}
      className={className ?? "relative h-56 w-full overflow-hidden rounded-xl"}
      style={{ touchAction: "none", cursor: "grab" }}
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        view.current.dragging = true;
        view.current.lx = e.clientX;
        view.current.ly = e.clientY;
      }}
      onPointerMove={(e) => {
        const st = view.current;
        if (!st.dragging) return;
        st.yaw += (e.clientX - st.lx) * 0.01;
        st.pitch = Math.max(-1.4, Math.min(1.4, st.pitch + (e.clientY - st.ly) * 0.01));
        st.lx = e.clientX;
        st.ly = e.clientY;
      }}
      onPointerUp={() => {
        view.current.dragging = false;
      }}
      onWheel={(e) => {
        view.current.zoom = Math.max(
          0.5,
          Math.min(3, view.current.zoom * Math.exp(-e.deltaY * 0.001)),
        );
      }}
      role="img"
      aria-label={`3D: ${def.name}`}
    >
      <canvas ref={cv} className="block" />
    </div>
  );
}
