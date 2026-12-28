/**
 * Parametric 3D models of real component packages (mm units, y is up).
 * Pure geometry: a list of flat polygons with colour and material, rendered by
 * Part3D.tsx with a tiny canvas engine (no WebGL library needed).
 */
import type { PartDef } from "./parts";

export type V3 = [number, number, number];
export type Mat = "plastic" | "metal" | "glass" | "pcb" | "glow";
export type Poly = { v: V3[]; c: string; m: Mat; a?: number };
export type Model3D = { polys: Poly[]; glow?: { at: V3; color: string; r: number } };

/* ------------------------------ primitives ------------------------------ */

type Axis = "x" | "y" | "z";
/** map local (u, along, w) to world for an axis-aligned extrusion */
const place = (axis: Axis, c: V3, u: number, t: number, w: number): V3 =>
  axis === "y"
    ? [c[0] + u, c[1] + t, c[2] + w]
    : axis === "x"
      ? [c[0] + t, c[1] + u, c[2] + w]
      : [c[0] + u, c[1] + w, c[2] + t];

/** Extrude a closed 2D profile along an axis. `colorAt(i)` colours side i. */
function prism(
  out: Poly[],
  axis: Axis,
  c: V3,
  profile: [number, number][],
  len: number,
  color: string,
  m: Mat = "plastic",
  opts: { colorAt?: (i: number) => string; caps?: boolean; a?: number; t0?: number } = {},
) {
  const t0 = opts.t0 ?? -len / 2;
  const t1 = t0 + len;
  const n = profile.length;
  for (let i = 0; i < n; i++) {
    const [u0, w0] = profile[i]!;
    const [u1, w1] = profile[(i + 1) % n]!;
    out.push({
      v: [
        place(axis, c, u0, t0, w0),
        place(axis, c, u1, t0, w1),
        place(axis, c, u1, t1, w1),
        place(axis, c, u0, t1, w0),
      ],
      c: opts.colorAt ? opts.colorAt(i) : color,
      m,
      ...(opts.a !== undefined ? { a: opts.a } : {}),
    });
  }
  if (opts.caps !== false) {
    out.push({
      v: profile.map(([u, w]) => place(axis, c, u, t0, w)),
      c: color,
      m,
      ...(opts.a !== undefined ? { a: opts.a } : {}),
    });
    out.push({
      v: profile.map(([u, w]) => place(axis, c, u, t1, w)).reverse(),
      c: color,
      m,
      ...(opts.a !== undefined ? { a: opts.a } : {}),
    });
  }
}

const circle = (r: number, seg = 22, a0 = 0, a1 = Math.PI * 2): [number, number][] => {
  const pts: [number, number][] = [];
  const full = Math.abs(a1 - a0 - Math.PI * 2) < 1e-6;
  const n = full ? seg : seg + 1;
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * i) / (full ? seg : seg);
    pts.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  return pts;
};
const rect = (w: number, d: number): [number, number][] => [
  [-w / 2, -d / 2],
  [w / 2, -d / 2],
  [w / 2, d / 2],
  [-w / 2, d / 2],
];
const roundRect = (w: number, d: number, r: number, seg = 5): [number, number][] => {
  const pts: [number, number][] = [];
  const cs: [number, number, number][] = [
    [w / 2 - r, d / 2 - r, 0],
    [-w / 2 + r, d / 2 - r, Math.PI / 2],
    [-w / 2 + r, -d / 2 + r, Math.PI],
    [w / 2 - r, -d / 2 + r, (3 * Math.PI) / 2],
  ];
  for (const [cx, cz, a0] of cs)
    for (let i = 0; i <= seg; i++) {
      const a = a0 + (Math.PI / 2) * (i / seg);
      pts.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
    }
  return pts;
};

function box(
  out: Poly[],
  c: V3,
  w: number,
  h: number,
  d: number,
  color: string,
  m: Mat = "plastic",
  a?: number,
) {
  prism(
    out,
    "y",
    [c[0], c[1] + h / 2, c[2]],
    rect(w, d),
    h,
    color,
    m,
    a !== undefined ? { a } : {},
  );
}
function cyl(
  out: Poly[],
  axis: Axis,
  c: V3,
  r: number,
  len: number,
  color: string,
  m: Mat = "plastic",
  seg = 22,
  a?: number,
) {
  prism(out, axis, c, circle(r, seg), len, color, m, a !== undefined ? { a } : {});
}
/** hemisphere dome sitting on (c), pointing +y */
function dome(
  out: Poly[],
  c: V3,
  r: number,
  color: string,
  m: Mat = "plastic",
  a?: number,
  rings = 6,
  seg = 22,
) {
  for (let j = 0; j < rings; j++) {
    const p0 = (j / rings) * (Math.PI / 2);
    const p1 = ((j + 1) / rings) * (Math.PI / 2);
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const pt = (p: number, q: number): V3 => [
        c[0] + r * Math.cos(p) * Math.cos(q),
        c[1] + r * Math.sin(p),
        c[2] + r * Math.cos(p) * Math.sin(q),
      ];
      const v =
        j === rings - 1
          ? [pt(p0, a0), pt(p0, a1), pt(p1, a0)]
          : [pt(p0, a0), pt(p0, a1), pt(p1, a1), pt(p1, a0)];
      out.push({ v, c: color, m, ...(a !== undefined ? { a } : {}) });
    }
  }
}
/** a lead/pin going straight down from (x, y0, z) */
const leg = (out: Poly[], x: number, y0: number, z: number, len: number, r = 0.3) =>
  cyl(out, "y", [x, y0 - len / 2, z], r, len, "#cbd5e1", "metal", 8);
const flatLeg = (out: Poly[], x: number, y0: number, z: number, len: number, w = 0.8, t = 0.45) =>
  box(out, [x, y0 - len, z], w, len, t, "#d1d5db", "metal");

/* ----------------------------- colour helpers ---------------------------- */

const BAND = [
  "#111111",
  "#7c2d12",
  "#dc2626",
  "#f97316",
  "#facc15",
  "#16a34a",
  "#2563eb",
  "#7c3aed",
  "#9ca3af",
  "#f8fafc",
];
const GOLD = "#d4a017";
const SILVER = "#c0c0c0";

/** 4-band resistor colour code for a value in ohms. */
export function resistorBands(r: number): string[] {
  if (!(r > 0)) return [BAND[0]!, BAND[0]!, BAND[0]!, GOLD];
  let exp = Math.floor(Math.log10(r)) - 1;
  let sig = Math.round(r / Math.pow(10, exp));
  if (sig >= 100) {
    sig = Math.round(sig / 10);
    exp += 1;
  }
  const d1 = Math.floor(sig / 10);
  const d2 = sig % 10;
  const mult =
    exp === -1 ? GOLD : exp === -2 ? SILVER : (BAND[Math.max(0, Math.min(9, exp))] ?? BAND[0]!);
  return [BAND[d1] ?? BAND[0]!, BAND[d2] ?? BAND[0]!, mult, GOLD];
}

/* -------------------------------- models -------------------------------- */

function axialBody(
  out: Poly[],
  len: number,
  r: number,
  body: string,
  bands: { x: number; c: string; w?: number }[],
  m: Mat = "plastic",
  a?: number,
) {
  cyl(out, "x", [0, 0, 0], r, len, body, m, 22, a);
  for (const b of bands)
    cyl(out, "x", [b.x, 0, 0], r * 1.04, b.w ?? len * 0.07, b.c, "plastic", 22);
  // leads bent down like a part ready for a breadboard
  const lx = len / 2 + 2.2;
  cyl(out, "x", [len / 2 + 1.1, 0, 0], 0.3, 2.2, "#cbd5e1", "metal", 8);
  cyl(out, "x", [-len / 2 - 1.1, 0, 0], 0.3, 2.2, "#cbd5e1", "metal", 8);
  leg(out, lx, 0, 0, 8);
  leg(out, -lx, 0, 0, 8);
}

function smdChip(
  out: Poly[],
  w: number,
  h: number,
  d: number,
  body: string,
  caps = SILVER,
  top?: string,
) {
  box(out, [0, 0, 0], w * 0.7, h, d, body);
  box(out, [w * 0.425, 0, 0], w * 0.15, h * 1.02, d * 1.02, caps, "metal");
  box(out, [-w * 0.425, 0, 0], w * 0.15, h * 1.02, d * 1.02, caps, "metal");
  if (top) box(out, [0, h, 0], w * 0.55, h * 0.08, d * 0.7, top);
}

function to92(out: Poly[], body = "#1f2937", legs = 3) {
  const r = 2.4;
  const prof: [number, number][] = [...circle(r, 18, -Math.PI * 0.18, Math.PI * 1.18)];
  prism(out, "y", [0, 3.5, 0], prof, 4.8, body);
  const xs = legs === 2 ? [-1.27, 1.27] : [-1.27, 0, 1.27];
  for (const x of xs) leg(out, x, 1.1, -0.5, 12, 0.25);
}

function to220(out: Poly[], legs = 3, big = false) {
  const w = big ? 16 : 10;
  const bh = big ? 20 : 9;
  box(out, [0, 0, 0.4], w, bh, big ? 5 : 4.5, "#111827");
  if (!big) {
    box(out, [0, bh, -1.6], w, 6.5, 1.3, "#d1d5db", "metal");
    cyl(out, "z", [0, bh + 3, -1.6], 1.8, 1.5, "#0f172a", "plastic", 16);
  } else {
    cyl(out, "z", [0, bh - 4, 0.4], 1.8, 5.2, "#0f172a", "plastic", 16);
  }
  const pitch = legs === 5 ? 1.7 : 2.54 * (big ? 2.15 : 1);
  for (let i = 0; i < legs; i++) flatLeg(out, (i - (legs - 1) / 2) * pitch, 0, 0.4, 13);
}

function dip(out: Poly[], n: number, body = "#18181b") {
  const half = Math.max(2, Math.ceil(n / 2));
  const L = half * 2.54 + 0.6;
  const W = 6.4;
  box(out, [0, 0.8, 0], L, 3.3, W, body);
  // pin-1 notch and dot
  cyl(out, "y", [-L / 2, 4.12, 0], 0.9, 0.05, "#0a0a0a", "plastic", 14);
  cyl(out, "y", [-L / 2 + 1.6, 4.12, -W / 2 + 1.2], 0.5, 0.05, "#3f3f46", "plastic", 12);
  for (let i = 0; i < half; i++) {
    const x = -L / 2 + 0.3 + 1.27 + i * 2.54;
    for (const s of [-1, 1]) {
      box(out, [x, 2.0, s * (W / 2 + 0.5)], 0.5, 0.3, 1.0, SILVER, "metal");
      box(out, [x, -2.2, s * (W / 2 + 0.9)], 0.5, 4.5, 0.3, SILVER, "metal");
    }
  }
}

function soic(out: Poly[], n: number, w = 3.9, pitch = 1.27) {
  const half = Math.max(1, Math.ceil(n / 2));
  const L = Math.max(half * pitch + 0.6, 2.9);
  box(out, [0, 0.2, 0], L, 1.5, w, "#18181b");
  cyl(out, "y", [-L / 2 + 0.6, 1.71, -w / 2 + 0.6], 0.25, 0.03, "#52525b", "plastic", 10);
  for (let i = 0; i < half; i++) {
    const x = -L / 2 + 0.3 + pitch / 2 + i * pitch;
    for (const s of [-1, 1]) {
      box(out, [x, 0.8, s * (w / 2 + 0.3)], 0.4, 0.2, 0.6, SILVER, "metal");
      box(out, [x, 0, s * (w / 2 + 0.75)], 0.4, 0.2, 0.6, SILVER, "metal");
    }
  }
}

function sot23(out: Poly[], pins = 3) {
  box(out, [0, 0.1, 0], 2.9, 1, 1.3, "#18181b");
  const top = pins === 3 ? [0] : pins === 5 ? [-0.95, 0.95] : [-0.95, 0, 0.95];
  const bottom = pins === 3 ? [-0.95, 0.95] : [-0.95, 0, 0.95];
  for (const x of top) box(out, [x, 0, -1.05], 0.4, 0.15, 0.8, SILVER, "metal");
  for (const x of bottom) box(out, [x, 0, 1.05], 0.4, 0.15, 0.8, SILVER, "metal");
}

function ledTht(
  out: Poly[],
  d: number,
  color: string,
  glow: boolean,
  straw = false,
): Model3D["glow"] {
  const r = d / 2;
  const h = straw ? r * 0.5 : d * 1.15;
  cyl(out, "y", [0, 0.45, 0], r * 1.13, 0.9, color, "glass", 26, 0.85);
  cyl(out, "y", [0, 0.9 + h / 2, 0], r, h, color, "glass", 26, glow ? 0.75 : 0.6);
  dome(out, [0, 0.9 + h, 0], r, color, glow ? "glow" : "glass", glow ? 0.85 : 0.65, 7, 26);
  // die inside the lens
  box(out, [0, 1.6, 0], 0.6, 0.4, 0.6, "#94a3b8", "metal");
  leg(out, 1.27, 0, 0, 27, 0.25); // anode (longer)
  leg(out, -1.27, 0, 0, 24, 0.25); // cathode
  return glow ? { at: [0, 0.9 + h, 0], color, r: d * 2.4 } : undefined;
}

function pcb(out: Poly[], w: number, d: number, color: string) {
  box(out, [0, 0, 0], w, 1.6, d, color, "pcb");
}
function headerRow(out: Poly[], n: number, x0: number, z: number, female: boolean, alongX = true) {
  const L = n * 2.54;
  const cx = alongX ? x0 + L / 2 - 1.27 : x0;
  const cz = alongX ? z : z + L / 2 - 1.27;
  box(out, [cx, 1.6, cz], alongX ? L : 2.5, female ? 8.5 : 2.5, alongX ? 2.5 : L, "#111827");
  for (let i = 0; i < n; i++) {
    const px = alongX ? x0 + i * 2.54 : x0;
    const pz = alongX ? z : z + i * 2.54;
    if (female) box(out, [px, 10.05, pz], 1, 0.08, 1, "#020617");
    else box(out, [px, 1.6, pz], 0.64, 8.5, 0.64, GOLD, "metal");
  }
}

function boardModel(out: Poly[], def: PartDef) {
  const id = def.id;
  const pins = def.pins.length;
  if (/arduino-uno|arduino-leonardo|uno-r4/.test(id)) {
    pcb(out, 68.6, 53.4, "#00878f");
    headerRow(out, 10, -16, -24.5, true);
    headerRow(out, 8, 8, -24.5, true);
    headerRow(out, 8, -14, 24.5, true);
    headerRow(out, 6, 8, 24.5, true);
    box(out, [-28, 1.6, -12], 16, 11, 12, "#c0c0c0", "metal"); // USB-B
    box(out, [-29, 1.6, 15], 14, 11, 9, "#111827"); // DC jack
    dip(out, 28);
    return;
  }
  if (/mega/.test(id)) {
    pcb(out, 101.6, 53.3, "#00878f");
    headerRow(out, 18, -20, -24.5, true);
    headerRow(out, 18, -20, 24.5, true);
    box(out, [0, 1.6, 0], 14, 1.2, 14, "#18181b");
    box(out, [-45, 1.6, -12], 16, 11, 12, SILVER, "metal");
    return;
  }
  const blue = /nano|pro-mini|micro\b|arduino-micro|leonardo/.test(id);
  const black = /esp32|esp-|wemos|wroom|teensy|xiao|jetson/.test(id);
  const green = /pico|rpi|raspberry|microbit|stm32|blackpill|bluepill/.test(id);
  const color = blue ? "#1d4ed8" : black ? "#18181b" : green ? "#15803d" : "#0f5132";
  const n = Math.max(4, Math.ceil(pins / 2));
  const L = Math.min(90, n * 2.54 + 6);
  const W = /rpi-5|jetson/.test(id) ? 56 : /rpi-zero/.test(id) ? 30 : 20;
  pcb(out, L, W, color);
  headerRow(out, n, -L / 2 + 3, -W / 2 + 1.6, false);
  headerRow(out, n, -L / 2 + 3, W / 2 - 1.6, false);
  if (/esp32|wroom|esp-12/.test(id)) {
    box(out, [L * 0.1, 1.6, 0], 18, 3.1, 16, SILVER, "metal");
    box(out, [L * 0.1 + 12, 1.6, 0], 6, 0.3, 16, "#111827");
  } else box(out, [0, 1.6, 0], 7, 1.1, 7, "#18181b");
  box(out, [-L / 2 + 2, 1.6, 0], 6, 2.8, 7.5, SILVER, "metal"); // USB
}

function moduleModel(out: Poly[], def: PartDef) {
  const n = Math.max(2, def.pins.length);
  const id = def.id;
  const isDisplay = def.category === "displays";
  const W = Math.max(14, n * 2.54 + 4);
  const D = isDisplay ? Math.max(20, W * 0.6) : 20;
  const color = /lcd|tft|eink/.test(id)
    ? "#14532d"
    : isDisplay
      ? "#1e3a8a"
      : /relay/.test(id)
        ? "#1e40af"
        : "#1d4ed8";
  pcb(out, W, D, color);
  headerRow(out, n, -((n - 1) * 2.54) / 2, D / 2 - 2, false);
  if (isDisplay) {
    box(
      out,
      [0, 1.6, -1.5],
      W * 0.86,
      1.6,
      D * 0.68,
      /oled/.test(id) ? "#020617" : /lcd|tft/.test(id) ? "#1e3a8a" : "#0f172a",
      "glass",
    );
  } else if (/relay/.test(id)) {
    box(out, [0, 1.6, -2], 15, 15, 19 > D ? D - 4 : 12, "#1d4ed8");
  } else if (/ultrasonic|hc-sr04|jsn/.test(id)) {
    cyl(out, "z", [-6, 6, -4], 4.2, 10, SILVER, "metal");
    cyl(out, "z", [6, 6, -4], 4.2, 10, SILVER, "metal");
  } else if (/pir|am312/.test(id)) {
    dome(out, [0, 1.6, -2], 6, "#f8fafc", "glass", 0.9);
  } else {
    box(out, [0, 1.6, -2], Math.min(7, W * 0.4), 1.2, 7, "#18181b");
    box(out, [W * 0.25, 1.6, -3], 2, 0.8, 1.2, "#a16207");
    box(out, [-W * 0.25, 1.6, -3], 2, 0.8, 1.2, "#a16207");
  }
}

function connectorModel(out: Poly[], def: PartDef) {
  const n = def.pins.length;
  const id = def.id;
  if (id.startsWith("term-") || id.startsWith("terminal")) {
    const p = id.includes("350") ? 3.5 : 5.08;
    const L = n * p;
    box(out, [0, 0, 0], L, 10, 8, id.includes("350") ? "#2563eb" : "#15803d");
    for (let i = 0; i < n; i++) {
      const x = -L / 2 + p / 2 + i * p;
      cyl(out, "y", [x, 10.05, -1], p * 0.32, 0.4, SILVER, "metal", 14);
      box(out, [x, 10.3, -1], p * 0.5, 0.2, 0.3, "#334155");
      box(out, [x, 2, 4.05], p * 0.55, 4, 0.1, "#020617");
    }
    return;
  }
  if (id.startsWith("jst") || id.startsWith("molex")) {
    const p = id.includes("-sh") ? 1 : id.includes("-gh") ? 1.25 : id.includes("-ph") ? 2 : 2.5;
    const L = n * p + 2;
    box(out, [0, 0, 0], L, 6, 5, "#f5f5dc");
    for (let i = 0; i < n; i++)
      box(out, [-L / 2 + 1 + p / 2 + i * p, 1, 2.55], p * 0.5, 3.5, 0.1, "#78716c");
    return;
  }
  if (id.startsWith("hdr-2x") || id.startsWith("idc")) {
    const half = Math.ceil(n / 2);
    if (id.startsWith("idc")) box(out, [0, 0, 0], half * 2.54 + 10, 9, 8.9, "#1f2937");
    headerRow(out, half, -((half - 1) * 2.54) / 2, -1.27, false);
    headerRow(out, half, -((half - 1) * 2.54) / 2, 1.27, false);
    return;
  }
  if (id.startsWith("hdr-") || id.startsWith("header")) {
    headerRow(out, n, -((n - 1) * 2.54) / 2, 0, id.startsWith("hdr-f"));
    return;
  }
  // generic panel connector
  box(out, [0, 0, 0], Math.max(8, n * 2.54), 8, 10, "#334155");
  box(out, [0, 2, 5.05], Math.max(5, n * 2), 4, 0.1, "#020617");
}

/** Build a 3D model for a part, or null when there is none. */
export function buildModel3D(
  def: PartDef,
  params: Record<string, number | string | boolean>,
  lit = false,
): Model3D | null {
  const out: Poly[] = [];
  const pkg = (def.package ?? "").toLowerCase();
  const smd = /smd|0201|0402|0603|0805|1206|1210|1812|2512|mlcc|chip/.test(pkg);
  let glow: Model3D["glow"];

  switch (def.kind) {
    case "res": {
      const r = Number(params["r"] ?? def.defaults["r"] ?? 1000);
      if (smd) {
        smdChip(out, 2.0 * 3, 0.6 * 3, 1.25 * 3, "#111111");
        break;
      }
      const big = /1w|2w|5w|power|ceramic/.test(pkg + def.id);
      const metal = /metal|1%/.test(pkg + def.id + def.name.toLowerCase());
      const len = big ? 10 : 6.3;
      const rad = big ? 2 : 1.2;
      const bands = resistorBands(r);
      axialBody(out, len, rad, metal ? "#6b9bd8" : big ? "#7dd3fc" : "#d9c08c", [
        { x: -len * 0.3, c: bands[0]! },
        { x: -len * 0.15, c: bands[1]! },
        { x: 0, c: bands[2]! },
        { x: len * 0.3, c: bands[3]! },
      ]);
      break;
    }
    case "cap":
    case "capPol": {
      const c = Number(params["c"] ?? def.defaults["c"] ?? 1e-7);
      if (smd) {
        smdChip(out, 6, 2.6, 3.75, "#c8a26b");
        break;
      }
      if (/tantalum/.test(pkg)) {
        box(out, [0, 0, 0], 4.5, 6, 3, "#eab308");
        box(out, [-1.2, 6, 0], 1, 0.05, 2.2, "#78350f");
        leg(out, -1.27, 0, 0, 10);
        leg(out, 1.27, 0, 0, 10);
        break;
      }
      if (/box|film/.test(pkg)) {
        const sz = 5 + Math.log10(c / 1e-9 + 1) * 1.6;
        box(out, [0, 0, 0], sz * 1.4, sz * 1.2, sz * 0.6, /250/.test(pkg) ? "#dc2626" : "#eab308");
        leg(out, -sz * 0.45, 0, 0, 8);
        leg(out, sz * 0.45, 0, 0, 8);
        break;
      }
      if (def.kind === "capPol" || /radial|supercap/.test(pkg)) {
        const uf = c * 1e6;
        const r = Math.min(9, 2.5 + Math.log10(uf + 1) * 1.1);
        const h = r * 2.5;
        const stripe = (i: number) => (i >= 2 && i <= 5 ? "#cbd5e1" : "#1e3a8a");
        prism(out, "y", [0, h / 2 + 1, 0], circle(r, 24), h, "#1e3a8a", "plastic", {
          colorAt: stripe,
        });
        cyl(out, "y", [0, h + 1.02, 0], r * 0.9, 0.05, "#d1d5db", "metal", 24);
        box(out, [0, h + 1.06, 0], r * 1.4, 0.02, 0.25, "#94a3b8");
        box(out, [0, h + 1.06, 0], 0.25, 0.02, r * 1.4, "#94a3b8");
        leg(out, -r * 0.4, 1, 0, 9);
        leg(out, r * 0.4, 1, 0, 8);
        break;
      }
      cyl(
        out,
        "z",
        [0, 4.5, 0],
        2.6 + Math.log10(c / 1e-12 + 1) * 0.15,
        1.2,
        "#c2410c",
        "plastic",
        24,
      );
      leg(out, -1.27, 2, 0, 9);
      leg(out, 1.27, 2, 0, 9);
      break;
    }
    case "ind":
      if (/smd|power/.test(pkg)) {
        box(out, [0, 0, 0], 7, 4, 7, "#18181b");
        cyl(out, "y", [0, 4.05, 0], 2.6, 0.1, "#6b7280", "metal", 20);
        break;
      }
      axialBody(out, 7, 1.8, "#4d7c0f", [
        { x: -2, c: "#7c2d12" },
        { x: -0.8, c: "#111111" },
        { x: 0.4, c: "#dc2626" },
        { x: 2.2, c: GOLD },
      ]);
      break;
    case "diode":
    case "zener":
    case "schottky":
    case "tvs":
    case "photodiode": {
      if (/sod|smd/.test(pkg)) {
        box(out, [0, 0, 0], 2.7, 1.1, 1.6, "#18181b");
        box(out, [0.9, 1.11, 0], 0.4, 0.02, 1.6, "#d4d4d8");
        box(out, [1.6, 0, 0], 0.6, 0.3, 1, SILVER, "metal");
        box(out, [-1.6, 0, 0], 0.6, 0.3, 1, SILVER, "metal");
        break;
      }
      const glass = /do-35/.test(pkg);
      const big = /201|do-15/.test(pkg);
      const len = big ? 9 : glass ? 3.8 : 5.2;
      const r = big ? 2.6 : glass ? 0.9 : 1.35;
      axialBody(
        out,
        len,
        r,
        glass ? "#f59e0b" : "#18181b",
        [{ x: len * 0.36, c: glass ? "#111111" : "#d4d4d8", w: len * 0.12 }],
        glass ? "glass" : "plastic",
        glass ? 0.8 : undefined,
      );
      break;
    }
    case "led": {
      const color = String(params["color"] ?? def.defaults["color"] ?? "#ef4444");
      if (/5050/.test(pkg)) {
        box(out, [0, 0, 0], 5, 1.6, 5, "#f8fafc");
        cyl(out, "y", [0, 1.62, 0], 1.9, 0.05, color, lit ? "glow" : "glass", 24, 0.95);
        if (lit) glow = { at: [0, 1.7, 0], color, r: 10 };
        break;
      }
      if (/3528|2835|3030|5730/.test(pkg)) {
        box(out, [0, 0, 0], 5.6, 1.4, 3.5, "#f8fafc");
        box(out, [0, 1.4, 0], 4.4, 0.06, 2.6, color, lit ? "glow" : "glass", 0.95);
        if (lit) glow = { at: [0, 1.5, 0], color, r: 9 };
        break;
      }
      if (/star/.test(pkg)) {
        const hex: [number, number][] = Array.from({ length: 6 }, (_, i) => [
          10 * Math.cos((i * Math.PI) / 3),
          10 * Math.sin((i * Math.PI) / 3),
        ]);
        prism(out, "y", [0, 0.8, 0], hex, 1.6, "#cbd5e1", "metal");
        cyl(out, "y", [0, 2.2, 0], 3.5, 1.2, "#f8fafc", "plastic", 22);
        dome(out, [0, 2.8, 0], 2.8, color, lit ? "glow" : "glass", 0.85);
        if (lit) glow = { at: [0, 4.5, 0], color, r: 22 };
        break;
      }
      if (/0805|0603|1206|smd/.test(pkg)) {
        smdChip(out, 6, 2.4, 3.75, "#f8fafc", SILVER, color);
        if (lit) glow = { at: [0, 2.6, 0], color, r: 8 };
        break;
      }
      const d = /10mm/.test(pkg)
        ? 10
        : /8mm/.test(pkg)
          ? 8
          : /1\.8mm/.test(pkg)
            ? 1.8
            : /3mm/.test(pkg)
              ? 3
              : 5;
      glow = ledTht(out, d, color, lit, /straw/.test(pkg));
      break;
    }
    case "npn":
    case "pnp":
    case "nmos":
    case "pmos":
      if (/to-220|to-220-5/.test(pkg)) to220(out);
      else if (/to-247|to-264|to-3p|to-218/.test(pkg)) to220(out, 3, true);
      else if (/to-126/.test(pkg)) {
        box(out, [0, 0, 0], 8, 11, 2.8, "#111827");
        cyl(out, "z", [0, 7.8, 0], 1.6, 3, "#0f172a", "plastic", 14);
        for (const x of [-2.29, 0, 2.29]) flatLeg(out, x, 0, 0, 13, 0.7);
      } else if (/to-3\b/.test(pkg) || pkg === "to-3") {
        prism(out, "y", [0, 0.5, 0], roundRect(39, 26, 9), 1, SILVER, "metal");
        cyl(out, "y", [0, 4.5, 0], 11, 7, SILVER, "metal", 28);
        leg(out, -5.5, 0, 0, 10, 0.5);
        leg(out, 5.5, 0, 0, 10, 0.5);
      } else if (/to-18|to-39/.test(pkg)) {
        const r = /39/.test(pkg) ? 4.6 : 2.7;
        cyl(out, "y", [0, r * 0.9, 0], r, r * 1.8, SILVER, "metal", 24);
        cyl(out, "y", [0, 0.2, 0], r * 1.12, 0.4, SILVER, "metal", 24);
        for (const a of [0, 2.1, 4.2])
          leg(out, Math.cos(a) * r * 0.5, 0, Math.sin(a) * r * 0.5, 12, 0.22);
      } else if (/sot-23/.test(pkg)) sot23(out);
      else if (/dpak|d2pak/.test(pkg)) {
        box(out, [0, 0, 0], 6.6, 2.3, 6.1, "#18181b");
        box(out, [0, 0, -3.6], 5.4, 0.5, 1.5, SILVER, "metal");
        for (const x of [-2.29, 2.29]) box(out, [x, 0, 3.6], 0.7, 0.5, 2.5, SILVER, "metal");
      } else if (/so-8/.test(pkg)) soic(out, 8);
      else to92(out);
      break;
    case "reg":
      if (/to-92/.test(pkg)) to92(out);
      else if (/sot-223/.test(pkg)) {
        box(out, [0, 0, 0], 6.5, 1.7, 3.5, "#18181b");
        box(out, [0, 0, -2.6], 3, 0.25, 1.6, SILVER, "metal");
        for (const x of [-2.3, 0, 2.3]) box(out, [x, 0, 2.4], 0.7, 0.25, 1.4, SILVER, "metal");
      } else if (/sot-23/.test(pkg)) sot23(out);
      else if (/dpak/.test(pkg)) {
        box(out, [0, 0, 0], 6.6, 2.3, 6.1, "#18181b");
        box(out, [0, 0, -3.6], 5.4, 0.5, 1.5, SILVER, "metal");
      } else if (/module/.test(pkg)) moduleModel(out, def);
      else to220(out, /-5/.test(pkg) ? 5 : 3);
      break;
    case "opamp":
    case "ic": {
      if (def.category === "connectors") {
        connectorModel(out, def);
        break;
      }
      if (/board/.test(pkg) || (def.category === "mcu" && !/dip|tqfp|qfp/.test(pkg))) {
        if (/module|board/.test(pkg) || def.category === "mcu") {
          boardModel(out, def);
          break;
        }
      }
      if (/module/.test(pkg)) {
        moduleModel(out, def);
        break;
      }
      const m = /(\d+)/.exec(pkg);
      const n = m ? Number(m[1]) : def.kind === "opamp" ? 8 : Math.max(8, def.pins.length);
      if (/sip/.test(pkg)) {
        box(out, [0, 0.8, 0], n * 2.54, 5, 2.4, "#ca8a04");
        cyl(out, "z", [-(n * 2.54) / 2 + 1.27, 4.5, 1.21], 0.5, 0.05, "#1f2937", "plastic", 10);
        for (let i = 0; i < n; i++)
          flatLeg(out, -((n - 1) * 2.54) / 2 + i * 2.54, 0.8, 0, 4, 0.5, 0.25);
      } else if (/sot-23/.test(pkg)) sot23(out, n);
      else if (/tssop/.test(pkg)) soic(out, n, 3, 0.65);
      else if (/soic|so-|tqfp|sc70|qfp/.test(pkg)) soic(out, n);
      else if (/to-220/.test(pkg)) to220(out, 5);
      else if (/to-92/.test(pkg)) to92(out);
      else dip(out, n);
      break;
    }
    case "battery":
    case "cell": {
      const v = Number(params["v"] ?? def.defaults["v"] ?? 9);
      const id = def.id;
      if (/9v/.test(id)) {
        box(out, [0, 0, 0], 26.5, 33, 17.5, "#111827");
        box(out, [0, 33, 0], 26.5, 15.5, 17.5, "#b45309", "metal");
        cyl(out, "y", [-6.35, 49.5, 0], 2.9, 2.2, SILVER, "metal", 18);
        cyl(out, "y", [6.35, 49.5, 0], 4, 2.2, SILVER, "metal", 6);
        break;
      }
      if (/cr\d|coin|lr44/.test(id)) {
        const r = /2450/.test(id) ? 12 : /1220|lr44/.test(id) ? 6 : 10;
        cyl(out, "y", [0, 1.6, 0], r, /lr44/.test(id) ? 5.4 : 3.2, SILVER, "metal", 28);
        break;
      }
      if (/sla|lead|12v-7|24v|6v/.test(id)) {
        box(out, [0, 0, 0], 90, 64, 70, "#111827");
        box(out, [0, 64, 0], 90, 4, 70, "#1f2937");
        cyl(out, "y", [-30, 70, -20], 3, 5, "#dc2626", "plastic", 14);
        cyl(out, "y", [30, 70, -20], 3, 5, "#111111", "plastic", 14);
        break;
      }
      if (/lipo/.test(id)) {
        box(out, [0, 0, 0], 60, 15 + v, 30, "#94a3b8", "metal");
        box(out, [0, 2, 15.1], 40, 10, 0.2, "#1d4ed8");
        break;
      }
      if (/holder|2aa|4aa|8aa|4-5v/.test(id + def.name.toLowerCase())) {
        const cells = Math.max(2, Math.round(v / 1.5));
        box(out, [0, 0, 0], cells * 14.5 + 2, 15, 57, "#18181b");
        for (let i = 0; i < cells; i++)
          cyl(
            out,
            "z",
            [-((cells - 1) * 14.5) / 2 + i * 14.5, 9, 0],
            7,
            50,
            i % 2 ? "#b45309" : "#111827",
            "plastic",
            18,
          );
        break;
      }
      const dims: [RegExp, number, number, string][] = [
        [/aaa/, 5.2, 44.5, "#111827"],
        [/aa/, 7, 50.5, "#b45309"],
        [/21700/, 10.5, 70, "#16a34a"],
        [/18650/, 9, 65, "#2563eb"],
        [/bat-c/, 13, 50, "#111827"],
        [/bat-d/, 17, 61, "#111827"],
        [/23a/, 5, 28, SILVER],
      ];
      const [, r, h, col] = dims.find(([re]) => re.test(id)) ?? [/./, 9, 65, "#2563eb"];
      cyl(out, "y", [0, h / 2, 0], r, h, col, col === SILVER ? "metal" : "plastic", 26);
      cyl(out, "y", [0, h * 0.12, 0], r * 1.005, h * 0.22, SILVER, "metal", 26);
      cyl(out, "y", [0, h + 0.8, 0], r * 0.35, 1.6, SILVER, "metal", 16);
      break;
    }
    case "button": {
      if (/arcade|mushroom|metal-push/.test(def.id)) {
        cyl(out, "y", [0, 4, 0], 15, 8, "#18181b", "plastic", 26);
        dome(
          out,
          [0, 8, 0],
          12,
          /mushroom/.test(def.id) ? "#dc2626" : /metal/.test(def.id) ? SILVER : "#2563eb",
          /metal/.test(def.id) ? "metal" : "plastic",
        );
        break;
      }
      const tall = Number(/h(\d+(?:\.\d+)?)mm/.exec(def.name)?.[1] ?? 5);
      box(out, [0, 0, 0], 6, 3.4, 6, "#18181b");
      box(out, [0, 3.4, 0], 6, 0.3, 6, SILVER, "metal");
      cyl(
        out,
        "y",
        [0, 3.7 + (tall - 3.7) / 2, 0],
        1.75,
        Math.max(0.6, tall - 3.7),
        "#111827",
        "plastic",
        18,
      );
      for (const [x, z] of [
        [-3.25, -2.25],
        [3.25, -2.25],
        [-3.25, 2.25],
        [3.25, 2.25],
      ] as const)
        flatLeg(out, x, 0.6, z, 4, 0.7, 0.3);
      break;
    }
    case "pot":
      if (/trim|3296|mt-/.test(def.id + pkg)) {
        box(out, [0, 0, 0], 9.5, 10, 4.8, "#1d4ed8");
        cyl(out, "y", [3, 10.4, 0], 1.3, 0.8, GOLD, "metal", 14);
        for (const x of [-2.54, 0, 2.54]) leg(out, x, 0, 0, 5, 0.25);
        break;
      }
      if (/slide/.test(def.id + pkg)) {
        box(out, [0, 0, 0], 58, 7, 9, "#334155");
        box(out, [0, 7, 0], 50, 0.3, 1.2, "#020617");
        box(out, [(Number(params["pos"] ?? 50) / 100 - 0.5) * 44, 7, 0], 4, 10, 4, "#18181b");
        break;
      }
      cyl(out, "z", [0, 9, 0], 8, 5, "#3f3f46", "metal", 26);
      cyl(out, "z", [0, 9, 5.5], 3.5, 6, SILVER, "metal", 18);
      cyl(out, "z", [0, 9, 14], 3, 12, "#e5e7eb", "metal", 18);
      box(out, [0, 9, 20.1], 0.5, 6, 0.2, "#475569");
      for (const x of [-5, 0, 5]) flatLeg(out, x, 2, 0, 6, 1.2, 0.3);
      break;
    case "crystal":
      if (/watch/.test(pkg)) {
        cyl(out, "x", [0, 1.2, 0], 1.2, 6, SILVER, "metal", 18);
        leg(out, -3.6, 1.2, -0.4, 6, 0.2);
        leg(out, -3.6, 1.2, 0.4, 6, 0.2);
        break;
      }
      prism(out, "y", [0, 2, 0], roundRect(11, 4.6, 2.2), 3.5, SILVER, "metal");
      leg(out, -2.44, 0.3, 0, 12, 0.25);
      leg(out, 2.44, 0.3, 0, 12, 0.25);
      break;
    case "fuse":
      if (/blade/.test(pkg)) {
        const a = Number(/(\d+(?:\.\d+)?)A/.exec(def.name)?.[1] ?? 10);
        const col =
          a <= 2
            ? "#9ca3af"
            : a <= 5
              ? "#f97316"
              : a <= 10
                ? "#dc2626"
                : a <= 15
                  ? "#2563eb"
                  : a <= 20
                    ? "#eab308"
                    : "#f8fafc";
        box(out, [0, 6, 0], 19, 12, 5, col, "glass", 0.9);
        for (const x of [-5, 5]) box(out, [x, 0, 0], 2.8, 8, 0.8, SILVER, "metal");
        break;
      }
      cyl(out, "x", [0, 0, 0], 2.5, 12, "#e2e8f0", "glass", 22, 0.45);
      cyl(out, "x", [-8.5, 0, 0], 2.6, 5, SILVER, "metal", 22);
      cyl(out, "x", [8.5, 0, 0], 2.6, 5, SILVER, "metal", 22);
      cyl(out, "x", [0, 0, 0], 0.15, 12, "#a1a1aa", "metal", 6);
      break;
    case "ntc":
      dome(out, [0, 3, 0], 2.2, "#1e40af");
      cyl(out, "y", [0, 3, 0], 2.2, 0.01, "#1e40af");
      leg(out, -1, 3, 0, 12, 0.2);
      leg(out, 1, 3, 0, 12, 0.2);
      break;
    case "ldr":
      cyl(out, "y", [0, 1.1, 0], 2.6, 2.2, "#b45309", "plastic", 24);
      cyl(out, "y", [0, 2.25, 0], 2.4, 0.1, "#ea580c", "glass", 24, 0.9);
      for (let i = -2; i <= 2; i++) box(out, [0, 2.3, i * 0.8], 3.5, 0.02, 0.25, "#fde68a");
      leg(out, -1.7, 0, 0, 14, 0.25);
      leg(out, 1.7, 0, 0, 14, 0.25);
      break;
    case "buzzer":
      cyl(out, "y", [0, 4.75, 0], 6, 9.5, "#111827", "plastic", 26);
      cyl(out, "y", [0, 9.55, 0], 1, 0.1, "#020617", "plastic", 12);
      leg(out, -3.8, 0, 0, 6, 0.3);
      leg(out, 3.8, 0, 0, 5, 0.3);
      break;
    case "motor":
      cyl(out, "z", [0, 10, 0], 10, 25, SILVER, "metal", 28);
      cyl(out, "z", [0, 10, 13.5], 3, 2, "#e5e7eb", "metal", 18);
      cyl(out, "z", [0, 10, 18], 1, 8, "#cbd5e1", "metal", 10);
      box(out, [0, 10, -13], 8, 4, 1.5, "#ea580c");
      break;
    case "switch":
    case "spdt":
      box(out, [0, 0, 0], 12, 8, 8, "#18181b");
      cyl(out, "y", [0, 10, 0], 3, 4, SILVER, "metal", 18);
      prism(out, "y", [1.8, 16, 0], circle(1.1, 12), 9, SILVER, "metal");
      for (const x of def.kind === "spdt" ? [-4, 0, 4] : [-3, 3])
        flatLeg(out, x, 0, 0, 5, 1.2, 0.4);
      break;
    case "solar":
      box(out, [0, 0, 0], 60, 2, 40, "#e2e8f0", "metal");
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3; j++)
          box(out, [-22.5 + i * 15, 2, -12.5 + j * 12.5], 14, 0.2, 11.6, "#1e3a8a", "glass");
      break;
    case "lamp": {
      cyl(out, "y", [0, 4, 0], 5, 8, SILVER, "metal", 22);
      dome(out, [0, 8, 0], 8, lit ? "#fde047" : "#f1f5f9", lit ? "glow" : "glass", 0.7);
      if (lit) glow = { at: [0, 12, 0], color: "#fde047", r: 30 };
      break;
    }
    case "varistor":
      cyl(
        out,
        "z",
        [0, 6, 0],
        Number(/(\d+)mm/.exec(pkg)?.[1] ?? 10) / 2,
        3.5,
        "#1d4ed8",
        "plastic",
        24,
      );
      leg(out, -2.5, 2, 0, 9);
      leg(out, 2.5, 2, 0, 9);
      break;
    case "xfmr": {
      const va = Number(/(\d+)va/.exec(pkg)?.[1] ?? 12);
      const k = 1 + Math.log10(va) * 0.5;
      box(out, [0, 0, 0], 40 * k, 34 * k, 22 * k, "#475569", "metal");
      box(out, [0, 6 * k, 0], 26 * k, 22 * k, 26 * k, "#b45309");
      box(out, [0, 34 * k, 0], 40 * k, 1, 22 * k, "#334155", "metal");
      for (const x of [-14, -7, 7, 14])
        cyl(out, "y", [x * k, -3, 0], 0.5, 6, "#cbd5e1", "metal", 8);
      break;
    }
    case "speaker": {
      const dia = Number(/(\d+)mm/.exec(pkg)?.[1] ?? 40);
      const r = dia / 2;
      prism(out, "y", [0, 1, 0], circle(r, 28), 2, "#1f2937", "metal");
      cyl(out, "y", [0, 2.1, 0], r * 0.85, 0.2, "#111827", "plastic", 28);
      dome(out, [0, 2.2, 0], r * 0.3, "#334155");
      cyl(out, "y", [0, -r * 0.25, 0], r * 0.45, r * 0.5, SILVER, "metal", 24);
      break;
    }
    case "gate1":
    case "gate2":
      dip(out, 14);
      break;
    case "vdc":
    case "vac":
    case "vpulse":
    case "isrc": {
      // bench instrument: power supply / signal generator
      box(out, [0, 0, 0], 70, 40, 60, "#e2e8f0");
      box(out, [0, 0, 30.05], 70, 40, 0.1, "#334155");
      box(out, [-14, 22, 30.2], 30, 11, 0.3, "#052e16", "glass");
      box(out, [-14, 25, 30.5], 24, 5, 0.1, def.kind === "vdc" ? "#4ade80" : "#22d3ee", "glow");
      for (const [x, y] of [
        [18, 26],
        [28, 26],
      ] as const)
        cyl(out, "z", [x, y, 32], 4, 4, "#1f2937", "plastic", 18);
      cyl(out, "z", [10, 8, 31], 2.2, 2, "#dc2626", "plastic", 14);
      cyl(out, "z", [22, 8, 31], 2.2, 2, "#111827", "plastic", 14);
      break;
    }
    case "meterV":
    case "meterA": {
      // handheld multimeter
      prism(out, "z", [0, 40, 0], roundRect(42, 80, 6), 14, "#facc15");
      box(out, [0, 54, 7.05], 32, 18, 0.3, "#94a3b8", "glass");
      box(out, [0, 58, 7.3], 26, 9, 0.1, "#0f172a");
      cyl(out, "z", [0, 30, 7.5], 10, 2, "#1f2937", "plastic", 24);
      box(out, [0, 30, 8.6], 2, 15, 0.4, "#e5e7eb");
      cyl(out, "z", [-12, 8, 7.2], 2.4, 1, "#dc2626", "plastic", 14);
      cyl(out, "z", [12, 8, 7.2], 2.4, 1, "#111827", "plastic", 14);
      break;
    }
    case "bridge": {
      if (/kbpc/.test(pkg)) {
        box(out, [0, 0, 0], 28.6, 10, 28.6, SILVER, "metal");
        cyl(out, "y", [0, 10.02, 0], 2.6, 0.05, "#0f172a", "plastic", 16);
        for (const [x, z] of [
          [-8, -8],
          [8, -8],
          [-8, 8],
          [8, 8],
        ] as const)
          box(out, [x, 10, z], 1.6, 6, 0.8, SILVER, "metal");
        break;
      }
      const w = /gbu|kbl/.test(pkg) ? 20 : /kbp/.test(pkg) ? 14 : 8;
      const h = /gbu|kbl/.test(pkg) ? 18 : /kbp/.test(pkg) ? 11 : 4;
      const t = /gbu|kbl|kbp/.test(pkg) ? 3.6 : 6;
      box(out, [0, 0, 0], w, h, t, "#18181b");
      const pitch = w / 4.5;
      for (let i = 0; i < 4; i++) flatLeg(out, (i - 1.5) * pitch, 0, 0, 8, 0.8, 0.5);
      break;
    }
    default:
      return null;
  }
  if (!out.length) return null;
  return glow ? { polys: out, glow } : { polys: out };
}

const HAS = new Map<string, boolean>();
/** True when a 3D model exists for this part (cached; used for "3D" badges). */
export function has3D(def: PartDef) {
  let v = HAS.get(def.id);
  if (v === undefined) {
    v = buildModel3D(def, def.defaults) !== null;
    HAS.set(def.id, v);
  }
  return v;
}
