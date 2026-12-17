/**
 * A small dependency-free 3D renderer for the rover simulator, drawn on a
 * 2D canvas: flat-shaded boxes and cylinders, a perspective camera, near-plane
 * clipping and painter's-order sorting per solid. Good enough for a few
 * hundred faces at 60 fps without pulling in a 3D library.
 *
 * World axes: X = arena x (cm), Z = arena y (cm, "down" on the 2D map), Y = up.
 */
import { ARENA, CAR, arenaWalls, sensorPose, type Rect, type RoverState } from "@/lib/rover-sim";

export type V3 = [number, number, number];
type RGB = [number, number, number];
type Decal = { ratio: number; color: string };
type Face = { pts: V3[]; normal: V3; color: RGB; decals?: Decal[] | undefined };
type Solid = { faces: Face[]; center: V3; radius: number; alpha?: number };
type Xf = (p: V3) => V3;

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const centroid = (pts: V3[]): V3 => {
  const c: V3 = [0, 0, 0];
  for (const p of pts) {
    c[0] += p[0];
    c[1] += p[1];
    c[2] += p[2];
  }
  return [c[0] / pts.length, c[1] / pts.length, c[2] / pts.length];
};

const rgbCache = new Map<string, RGB>();
function rgb(hex: string): RGB {
  let v = rgbCache.get(hex);
  if (!v) {
    const n = parseInt(hex.slice(1), 16);
    v = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    rgbCache.set(hex, v);
  }
  return v;
}

const LIGHT = norm([-0.35, 1, -0.45]);
function shade(c: RGB, n: V3) {
  const k = 0.58 + 0.42 * Math.max(0, dot(n, LIGHT));
  return `rgb(${Math.round(c[0] * k)},${Math.round(c[1] * k)},${Math.round(c[2] * k)})`;
}

/** Turn a list of faces (local points) into a convex solid with outward normals. */
function solid(
  local: V3[][],
  xf: Xf,
  colors: string[],
  decals: (Decal[] | undefined)[] = [],
): Solid {
  const faces0 = local.map((f) => f.map(xf));
  const all = faces0.flat();
  const center = centroid(all);
  let radius = 0;
  for (const p of all)
    radius = Math.max(radius, Math.hypot(p[0] - center[0], p[1] - center[1], p[2] - center[2]));
  return {
    center,
    radius,
    faces: faces0.map((pts, i) => ({
      pts,
      normal: norm(sub(centroid(pts), center)),
      color: rgb(colors[i] ?? colors[0]!),
      decals: decals[i],
    })),
  };
}

/** Axis-aligned box in local space: c = centre, s = full size [x, y, z]. */
function box(xf: Xf, c: V3, s: V3, color: string, top?: string): Solid {
  const [hx, hy, hz] = [s[0] / 2, s[1] / 2, s[2] / 2];
  const v = (x: number, y: number, z: number): V3 => [c[0] + x * hx, c[1] + y * hy, c[2] + z * hz];
  const faces: V3[][] = [
    [v(-1, 1, -1), v(1, 1, -1), v(1, 1, 1), v(-1, 1, 1)], // top
    [v(-1, -1, -1), v(-1, -1, 1), v(1, -1, 1), v(1, -1, -1)], // bottom
    [v(1, -1, -1), v(1, -1, 1), v(1, 1, 1), v(1, 1, -1)], // +x
    [v(-1, -1, -1), v(-1, 1, -1), v(-1, 1, 1), v(-1, -1, 1)], // -x
    [v(-1, -1, 1), v(-1, 1, 1), v(1, 1, 1), v(1, -1, 1)], // +z
    [v(-1, -1, -1), v(1, -1, -1), v(1, 1, -1), v(-1, 1, -1)], // -z
  ];
  return solid(faces, xf, [top ?? color, color, color, color, color, color]);
}

/** Cylinder along a local axis, with optional rings painted on the end caps. */
function cylinder(
  xf: Xf,
  c: V3,
  axis: "x" | "y" | "z",
  r: number,
  len: number,
  side: string,
  cap: string,
  capDecals?: Decal[],
  sides = 14,
): Solid {
  const ring = (t: number): V3[] =>
    Array.from({ length: sides }, (_, i) => {
      const a = (i / sides) * Math.PI * 2;
      const u = Math.cos(a) * r;
      const w = Math.sin(a) * r;
      if (axis === "x") return [c[0] + t, c[1] + u, c[2] + w];
      if (axis === "y") return [c[0] + u, c[1] + t, c[2] + w];
      return [c[0] + u, c[1] + w, c[2] + t];
    });
  const a = ring(-len / 2);
  const b = ring(len / 2);
  const faces: V3[][] = [a, b];
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides;
    faces.push([a[i]!, a[j]!, b[j]!, b[i]!]);
  }
  const colors = [
    cap,
    cap,
    ...Array.from({ length: sides }, (_, i) => (i % 2 ? side : shadeHex(side, 0.85))),
  ];
  return solid(faces, xf, colors, [capDecals, capDecals]);
}

function shadeHex(hex: string, k: number) {
  const [r, g, b] = rgb(hex);
  const h = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n * k)))
      .toString(16)
      .padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

/* ------------------------------------------------------------------ models */

function carXf(s: RoverState): Xf {
  const c = Math.cos(s.heading);
  const n = Math.sin(s.heading);
  return ([lx, ly, lz]) => [s.x + lx * c - lz * n, ly, s.y + lx * n + lz * c];
}

const WHEEL_R = 3.4;
const TYRE = "#1c1c1c";
const RIM = [
  { ratio: 0.66, color: "#f2c230" },
  { ratio: 0.22, color: "#9a7a10" },
];

export function roverSolids(s: RoverState): Solid[] {
  const xf = carXf(s);
  const out: Solid[] = [];
  const half = CAR.length / 2;
  // wheels and yellow TT gear motors
  for (const fx of [-7, 7])
    for (const side of [-1, 1]) {
      out.push(
        cylinder(xf, [fx, WHEEL_R, side * 9.7], "z", WHEEL_R, 2.8, TYRE, "#262626", RIM, 16),
      );
      out.push(box(xf, [fx, WHEEL_R, side * 5.4], [2.8, 2.4, 5.6], "#f0c419"));
    }
  // two acrylic decks and brass standoffs
  // clear acrylic: drawn see-through so the parts underneath show
  out.push({ ...box(xf, [0, 5.4, 0], [CAR.length, 0.45, 13], "#cfe6ef"), alpha: 0.55 });
  out.push({ ...box(xf, [-0.5, 10.4, 0], [CAR.length - 2, 0.45, 13], "#cfe6ef"), alpha: 0.55 });
  for (const fx of [-8.6, 8.6])
    for (const fz of [-5.6, 5.6]) out.push(box(xf, [fx, 7.9, fz], [0.7, 4.6, 0.7], "#c9a227"));
  // L298N motor driver with heat sink on the lower deck
  out.push(box(xf, [-3.5, 5.8, 0], [5, 0.35, 5], "#c62828"));
  out.push(box(xf, [-4.2, 7, 0], [1.6, 2.2, 4.2], "#2b2b2b"));
  out.push(box(xf, [-1.4, 6.2, -1.8], [0.8, 0.8, 1], "#1a6fd8"));
  // battery holder with two 18650 cells (rear of the top deck)
  out.push(box(xf, [-5.6, 11.6, 0], [8, 1.9, 5.2], "#222222"));
  for (const fz of [-1.25, 1.25])
    out.push(cylinder(xf, [-5.6, 12.7, fz], "x", 1.1, 6.8, "#2f6fdb", "#c9ced6", undefined, 10));
  // Arduino UNO with USB, DC jack, headers and chip
  out.push(box(xf, [3.6, 10.8, 0], [6.8, 0.35, 5.3], "#1f6fb8"));
  out.push(box(xf, [0.6, 11.5, -1.5], [1.8, 1.1, 1.2], "#c8ccd2"));
  out.push(box(xf, [0.6, 11.5, 1.6], [1.6, 1.1, 0.9], "#151515"));
  out.push(box(xf, [4, 11.35, 2.35], [5.2, 0.8, 0.3], "#111111"));
  out.push(box(xf, [4, 11.35, -2.35], [5.2, 0.8, 0.3], "#111111"));
  out.push(box(xf, [4.4, 11.15, 0.2], [3, 0.4, 0.8], "#202020"));
  // jumper wires rising from the header
  const wires = ["#e53935", "#fb8c00", "#fdd835", "#43a047", "#1e88e5", "#8e24aa"];
  wires.forEach((col, i) => {
    const x = 1.9 + i * 0.85;
    const h = 2 + (i % 3) * 0.7;
    out.push(box(xf, [x, 11.75 + h / 2, 2.35], [0.28, h, 0.28], col));
    out.push(box(xf, [x + 1.1, 11.75 + h, 2.35], [2.2, 0.28, 0.28], col));
  });
  // buzzer and LED at the back
  out.push(cylinder(xf, [-9.6, 11.2, 4.6], "y", 0.9, 1.1, "#111111", "#1d1d1d", undefined, 10));
  out.push(box(xf, [-10, 11.1, -4.8], [0.8, 0.9, 0.8], s.led ? "#ff3b30" : "#6b1b17"));
  // SG90 servo at the nose, sensor turning with it
  out.push(box(xf, [half - 1.8, 6.9, 0], [2.4, 2.4, 1.3], "#2557b8"));
  const yaw = ((90 - s.servo) * Math.PI) / 180;
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const mount: V3 = [half - 1.6, 9.2, 0];
  const sxf: Xf = ([x, y, z]) =>
    xf([mount[0] + x * cy - z * sy, mount[1] + y, mount[2] + x * sy + z * cy]);
  out.push(box(sxf, [0, -0.9, 0], [1.2, 0.3, 2.4], "#f5f5f5"));
  out.push(box(sxf, [0.4, 0.4, 0], [0.3, 2.2, 4.6], "#1d4f9c"));
  for (const fz of [-1.25, 1.25])
    out.push(
      cylinder(
        sxf,
        [1.15, 0.3, fz],
        "x",
        0.8,
        1.2,
        "#cfd6de",
        "#cfd6de",
        [{ ratio: 0.62, color: "#4a4f55" }],
        12,
      ),
    );
  return out;
}

function arenaSolids(obstacles: Rect[]): Solid[] {
  const id: Xf = (p) => p;
  const out: Solid[] = [];
  const WALL_H = 14;
  for (const r of arenaWalls()) {
    // split long walls so depth sorting stays right near the car
    const n = Math.max(1, Math.ceil(Math.max(r.w, r.h) / 30));
    for (let i = 0; i < n; i++) {
      const horiz = r.w >= r.h;
      const x = horiz ? r.x + (r.w / n) * i : r.x;
      const z = horiz ? r.y : r.y + (r.h / n) * i;
      const w = horiz ? r.w / n : r.w;
      const d = horiz ? r.h : r.h / n;
      out.push(box(id, [x + w / 2, WALL_H / 2, z + d / 2], [w, WALL_H, d], "#e6dccb", "#f1ebe0"));
    }
  }
  for (const r of obstacles) {
    const h = Math.min(30, Math.max(14, ((r.w + r.h) / 2) * 0.8));
    const b = box(id, [r.x + r.w / 2, h / 2, r.y + r.h / 2], [r.w, h, r.h], "#c99560", "#d6a86f");
    // packing tape across the lid
    b.faces[0]!.decals = [{ ratio: -1, color: "#e9c99a" }];
    out.push(b);
  }
  return out;
}

/* ------------------------------------------------------------------ camera */

export type Camera = { eye: V3; target: V3; fov: number };

export function orbitCamera(target: V3, yaw: number, pitch: number, dist: number): Camera {
  const h = Math.cos(pitch) * dist;
  return {
    target,
    eye: [
      target[0] - Math.cos(yaw) * h,
      target[1] + Math.sin(pitch) * dist,
      target[2] - Math.sin(yaw) * h,
    ],
    fov: (50 * Math.PI) / 180,
  };
}

const NEAR = 2;

class View {
  r: V3;
  u: V3;
  f: V3;
  focal: number;
  constructor(
    public cam: Camera,
    public w: number,
    public h: number,
  ) {
    this.f = norm(sub(cam.target, cam.eye));
    this.r = norm(cross(this.f, [0, 1, 0]));
    this.u = cross(this.r, this.f);
    this.focal = h / 2 / Math.tan(cam.fov / 2);
  }
  toCam(p: V3): V3 {
    const d = sub(p, this.cam.eye);
    return [dot(d, this.r), dot(d, this.u), dot(d, this.f)];
  }
  /** Project a world polygon: camera space, clipped to the near plane, then screen. */
  poly(pts: V3[]): [number, number][] | null {
    const cam = pts.map((p) => this.toCam(p));
    const clipped: V3[] = [];
    for (let i = 0; i < cam.length; i++) {
      const a = cam[i]!;
      const b = cam[(i + 1) % cam.length]!;
      const ina = a[2] >= NEAR;
      const inb = b[2] >= NEAR;
      if (ina) clipped.push(a);
      if (ina !== inb) {
        const t = (NEAR - a[2]) / (b[2] - a[2]);
        clipped.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]);
      }
    }
    if (clipped.length < 3) return null;
    return clipped.map(([x, y, z]) => [
      this.w / 2 + (x * this.focal) / z,
      this.h / 2 - (y * this.focal) / z,
    ]);
  }
  point(p: V3): [number, number] | null {
    const [x, y, z] = this.toCam(p);
    if (z < NEAR) return null;
    return [this.w / 2 + (x * this.focal) / z, this.h / 2 - (y * this.focal) / z];
  }
}

function fillPoly(ctx: CanvasRenderingContext2D, pts: [number, number][], fill: string) {
  ctx.beginPath();
  ctx.moveTo(pts[0]![0], pts[0]![1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i]![0], pts[i]![1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function line(ctx: CanvasRenderingContext2D, v: View, a: V3, b: V3) {
  const ca = v.toCam(a);
  const cb = v.toCam(b);
  if (ca[2] < NEAR && cb[2] < NEAR) return;
  const clip = (p: V3, q: V3): V3 => {
    const t = (NEAR - p[2]) / (q[2] - p[2]);
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, NEAR];
  };
  const p = ca[2] < NEAR ? clip(ca, cb) : ca;
  const q = cb[2] < NEAR ? clip(cb, ca) : cb;
  const s = (c: V3) =>
    [v.w / 2 + (c[0] * v.focal) / c[2], v.h / 2 - (c[1] * v.focal) / c[2]] as const;
  const [x1, y1] = s(p);
  const [x2, y2] = s(q);
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
}

/* ------------------------------------------------------------------ render */

export function renderScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cam: Camera,
  s: RoverState,
  obstacles: Rect[],
) {
  const v = new View(cam, w, h);

  // backdrop
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#f3efe6");
  sky.addColorStop(1, "#e7e0d3");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // table and arena floor
  const fl = (x0: number, z0: number, x1: number, z1: number, y = 0): V3[] => [
    [x0, y, z0],
    [x1, y, z0],
    [x1, y, z1],
    [x0, y, z1],
  ];
  const table = v.poly(fl(-900, -900, ARENA.w + 900, ARENA.h + 900));
  if (table) fillPoly(ctx, table, "#f6f3ed");
  const floor = v.poly(fl(0, 0, ARENA.w, ARENA.h));
  if (floor) fillPoly(ctx, floor, "#f1ebdf");
  ctx.beginPath();
  for (let i = 25; i < ARENA.w; i += 25) {
    line(ctx, v, [i, 0, 0], [i, 0, ARENA.h]);
    line(ctx, v, [0, 0, i], [ARENA.w, 0, i]);
  }
  ctx.strokeStyle = "rgba(120,100,70,0.13)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // trail
  if (s.trail.length > 1) {
    ctx.beginPath();
    for (let i = 1; i < s.trail.length; i++) {
      const a = s.trail[i - 1]!;
      const b = s.trail[i]!;
      line(ctx, v, [a.x, 0.1, a.y], [b.x, 0.1, b.y]);
    }
    ctx.strokeStyle = "rgba(34,150,90,0.45)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // soft shadow under the car
  const c = Math.cos(s.heading);
  const n = Math.sin(s.heading);
  const at = (lx: number, lz: number): V3 => [s.x + lx * c - lz * n, 0.15, s.y + lx * n + lz * c];
  const shadow = v.poly([at(-13, -12), at(13, -12), at(13, 12), at(-13, 12)]);
  if (shadow) fillPoly(ctx, shadow, "rgba(60,45,25,0.16)");

  // ultrasonic beam on the floor
  const p = sensorPose(s);
  const d = Math.min(s.distance, 400);
  const col = d < 25 ? "239,68,68" : d < 60 ? "245,158,11" : "34,197,94";
  const fan: V3[] = [[p.x, 0.2, p.y]];
  for (let i = -3; i <= 3; i++) {
    const a = p.angle + (i / 3) * ((7.5 * Math.PI) / 180);
    fan.push([p.x + Math.cos(a) * d, 0.2, p.y + Math.sin(a) * d]);
  }
  const beam = v.poly(fan);
  if (beam) fillPoly(ctx, beam, `rgba(${col},0.22)`);
  ctx.beginPath();
  line(ctx, v, [p.x, 0.25, p.y], [p.x + Math.cos(p.angle) * d, 0.25, p.y + Math.sin(p.angle) * d]);
  ctx.strokeStyle = `rgba(${col},0.85)`;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // solids, far to near
  const eye = cam.eye;
  const arena = arenaSolids(obstacles);
  // fade walls and boxes that stand between the camera and the car
  const carPos: V3 = [s.x, 6, s.y];
  const toCar = sub(carPos, eye);
  const carDist = Math.hypot(...toCar);
  const dir = norm(toCar);
  for (const so of arena) {
    const rel = sub(so.center, eye);
    const along = dot(rel, dir);
    if (along <= 0 || along >= carDist - 4) continue;
    const perp = Math.hypot(
      rel[0] - dir[0] * along,
      rel[1] - dir[1] * along,
      rel[2] - dir[2] * along,
    );
    if (perp < so.radius * 0.75 + 10) so.alpha = 0.22;
  }
  const solids = [...arena, ...roverSolids(s)];
  const dist2 = (q: V3) => (q[0] - eye[0]) ** 2 + (q[1] - eye[1]) ** 2 + (q[2] - eye[2]) ** 2;
  solids.sort((a, b) => dist2(b.center) - dist2(a.center));
  for (const so of solids) {
    ctx.globalAlpha = so.alpha ?? 1;
    for (const f of so.faces) {
      const fc = centroid(f.pts);
      if (dot(f.normal, sub(fc, eye)) >= 0) continue; // facing away
      const scr = v.poly(f.pts);
      if (!scr) continue;
      const fill = shade(f.color, f.normal);
      fillPoly(ctx, scr, fill);
      ctx.strokeStyle = fill;
      ctx.lineWidth = 0.6;
      ctx.stroke();
      for (const dc of f.decals ?? []) {
        let pts: V3[];
        if (dc.ratio < 0) {
          // a strip across the face (tape on a cardboard box)
          const [a, b, cc, dd] = f.pts as [V3, V3, V3, V3];
          const mix = (p1: V3, p2: V3, t: number): V3 => [
            p1[0] + (p2[0] - p1[0]) * t,
            p1[1] + (p2[1] - p1[1]) * t,
            p1[2] + (p2[2] - p1[2]) * t,
          ];
          pts = [mix(a, dd, 0.42), mix(b, cc, 0.42), mix(b, cc, 0.58), mix(a, dd, 0.58)];
        } else
          pts = f.pts.map((q) => [
            fc[0] + (q[0] - fc[0]) * dc.ratio,
            fc[1] + (q[1] - fc[1]) * dc.ratio,
            fc[2] + (q[2] - fc[2]) * dc.ratio,
          ]);
        const ds = v.poly(pts);
        if (ds) fillPoly(ctx, ds, shade(rgb(dc.color), f.normal));
      }
    }
  }

  ctx.globalAlpha = 1;

  // LED glow
  if (s.led) {
    const g = v.point(carXf(s)([-10, 11.6, -4.8]));
    if (g) {
      const rad = ctx.createRadialGradient(g[0], g[1], 0, g[0], g[1], 14);
      rad.addColorStop(0, "rgba(255,70,60,0.75)");
      rad.addColorStop(1, "rgba(255,70,60,0)");
      ctx.fillStyle = rad;
      ctx.fillRect(g[0] - 14, g[1] - 14, 28, 28);
    }
  }
}
