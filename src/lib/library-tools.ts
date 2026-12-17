/**
 * Pure calculation helpers behind the Library tools. Kept free of React so
 * they can be unit tested.
 */

// ---------------------------------------------------------------------------
// Scientific calculator: a small, safe expression parser (no eval).
// Supports + - * / ^ %, parentheses, unary minus, constants pi and e, and
// sin cos tan asin acos atan sqrt log (base 10) ln abs. Angles in degrees
// when `degrees` is true.
// ---------------------------------------------------------------------------
type Token =
  { type: "num"; value: number } | { type: "op"; value: string } | { type: "id"; value: string };

function tokenize(src: string): Token[] {
  const out: Token[] = [];
  const s = src.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi");
  let i = 0;
  while (i < s.length) {
    const c = s[i]!;
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j]!)) j++;
      if (s[j] === "e" && /[-+0-9]/.test(s[j + 1] ?? "")) {
        j++;
        if (/[-+]/.test(s[j]!)) j++;
        while (j < s.length && /[0-9]/.test(s[j]!)) j++;
      }
      const value = Number(s.slice(i, j));
      if (Number.isNaN(value)) throw new Error("number");
      out.push({ type: "num", value });
      i = j;
      continue;
    }
    if (/[a-z]/i.test(c)) {
      let j = i;
      while (j < s.length && /[a-z0-9]/i.test(s[j]!)) j++;
      out.push({ type: "id", value: s.slice(i, j).toLowerCase() });
      i = j;
      continue;
    }
    if ("+-*/^%()".includes(c)) {
      out.push({ type: "op", value: c });
      i++;
      continue;
    }
    throw new Error("char");
  }
  return out;
}

const FUNCS = ["sin", "cos", "tan", "asin", "acos", "atan", "sqrt", "log", "ln", "abs"];

export function evaluate(expression: string, degrees = true): number {
  const tokens = tokenize(expression);
  let pos = 0;
  const peek = () => tokens[pos];
  const take = () => tokens[pos++];
  const toRad = (x: number) => (degrees ? (x * Math.PI) / 180 : x);
  const fromRad = (x: number) => (degrees ? (x * 180) / Math.PI : x);

  function primary(): number {
    const tk = take();
    if (!tk) throw new Error("end");
    if (tk.type === "num") return tk.value;
    if (tk.type === "op" && tk.value === "(") {
      const v = expr();
      const close = take();
      if (!close || close.type !== "op" || close.value !== ")") throw new Error("paren");
      return v;
    }
    if (tk.type === "op" && tk.value === "-") return -power();
    if (tk.type === "op" && tk.value === "+") return power();
    if (tk.type === "id") {
      if (tk.value === "pi") return Math.PI;
      if (tk.value === "e") return Math.E;
      if (FUNCS.includes(tk.value)) {
        const arg = primary();
        switch (tk.value) {
          case "sin":
            return Math.sin(toRad(arg));
          case "cos":
            return Math.cos(toRad(arg));
          case "tan":
            return Math.tan(toRad(arg));
          case "asin":
            return fromRad(Math.asin(arg));
          case "acos":
            return fromRad(Math.acos(arg));
          case "atan":
            return fromRad(Math.atan(arg));
          case "sqrt":
            return Math.sqrt(arg);
          case "log":
            return Math.log10(arg);
          case "ln":
            return Math.log(arg);
          case "abs":
            return Math.abs(arg);
        }
      }
    }
    throw new Error("syntax");
  }

  function postfix(): number {
    let v = primary();
    while (peek()?.type === "op" && peek()!.value === "%") {
      take();
      v = v / 100;
    }
    return v;
  }

  function power(): number {
    const base = postfix();
    if (peek()?.type === "op" && peek()!.value === "^") {
      take();
      return base ** power(); // right-associative
    }
    return base;
  }

  function term(): number {
    let v = power();
    for (;;) {
      const tk = peek();
      if (tk?.type === "op" && (tk.value === "*" || tk.value === "/")) {
        take();
        const r = power();
        v = tk.value === "*" ? v * r : v / r;
      } else if (
        tk &&
        (tk.type === "num" || tk.type === "id" || (tk.type === "op" && tk.value === "("))
      ) {
        v = v * power(); // implicit multiplication: 2pi, 3(4)
      } else return v;
    }
  }

  function expr(): number {
    let v = term();
    for (;;) {
      const tk = peek();
      if (tk?.type === "op" && (tk.value === "+" || tk.value === "-")) {
        take();
        const r = term();
        v = tk.value === "+" ? v + r : v - r;
      } else return v;
    }
  }

  const result = expr();
  if (pos !== tokens.length) throw new Error("syntax");
  if (!Number.isFinite(result)) throw new Error("math");
  return result;
}

// ---------------------------------------------------------------------------
// Formatting with engineering prefixes (1.5 kΩ, 220 µF ...)
// ---------------------------------------------------------------------------
const PREFIXES: [number, string][] = [
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
];

export function withPrefix(value: number, unit: string, digits = 3): string {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return `0 ${unit}`;
  const abs = Math.abs(value);
  const [scale, prefix] = PREFIXES.find(([s]) => abs >= s) ?? PREFIXES[PREFIXES.length - 1]!;
  const n = value / scale;
  return `${Number(n.toPrecision(digits))} ${prefix}${unit}`;
}

// ---------------------------------------------------------------------------
// Ohm's law: give any two of V, I, R, P and get all four.
// ---------------------------------------------------------------------------
export type OhmInput = {
  v?: number | undefined;
  i?: number | undefined;
  r?: number | undefined;
  p?: number | undefined;
};

export function solveOhm(input: OhmInput): { v: number; i: number; r: number; p: number } | null {
  const { v, i, r, p } = input;
  const ok = (x: number | undefined): x is number => typeof x === "number" && Number.isFinite(x);
  let V: number, I: number;
  if (ok(v) && ok(i)) [V, I] = [v, i];
  else if (ok(v) && ok(r)) [V, I] = [v, v / r];
  else if (ok(i) && ok(r)) [V, I] = [i * r, i];
  else if (ok(p) && ok(v)) [V, I] = [v, p / v];
  else if (ok(p) && ok(i)) [V, I] = [p / i, i];
  else if (ok(p) && ok(r)) [V, I] = [Math.sqrt(p * r), Math.sqrt(p / r)];
  else return null;
  const R = V / I;
  const result = { v: V, i: I, r: R, p: V * I };
  return Object.values(result).every(Number.isFinite) ? result : null;
}

// ---------------------------------------------------------------------------
// Resistor colour code
// ---------------------------------------------------------------------------
export const BAND_COLOURS = [
  { key: "black", sw: "Nyeusi", en: "Black", hex: "#111111", digit: 0, mult: 1 },
  { key: "brown", sw: "Kahawia", en: "Brown", hex: "#7b3f00", digit: 1, mult: 10, tol: 1 },
  { key: "red", sw: "Nyekundu", en: "Red", hex: "#d1202f", digit: 2, mult: 100, tol: 2 },
  { key: "orange", sw: "Machungwa", en: "Orange", hex: "#f07f13", digit: 3, mult: 1e3 },
  { key: "yellow", sw: "Njano", en: "Yellow", hex: "#f5d90a", digit: 4, mult: 1e4 },
  { key: "green", sw: "Kijani", en: "Green", hex: "#169c3a", digit: 5, mult: 1e5, tol: 0.5 },
  { key: "blue", sw: "Bluu", en: "Blue", hex: "#1f5bd6", digit: 6, mult: 1e6, tol: 0.25 },
  { key: "violet", sw: "Zambarau", en: "Violet", hex: "#7a3fc8", digit: 7, mult: 1e7, tol: 0.1 },
  { key: "grey", sw: "Kijivu", en: "Grey", hex: "#8a8a8a", digit: 8, mult: 1e8, tol: 0.05 },
  { key: "white", sw: "Nyeupe", en: "White", hex: "#f4f4f4", digit: 9, mult: 1e9 },
  { key: "gold", sw: "Dhahabu", en: "Gold", hex: "#c9a227", mult: 0.1, tol: 5 },
  { key: "silver", sw: "Fedha", en: "Silver", hex: "#c0c0c0", mult: 0.01, tol: 10 },
] as const;

export type BandColour = (typeof BAND_COLOURS)[number];

export function resistorValue(digits: BandColour[], multiplier: BandColour, tolerance: BandColour) {
  if (digits.some((d) => !("digit" in d))) return null;
  const base = Number(digits.map((d) => ("digit" in d ? d.digit : 0)).join(""));
  const ohms = base * multiplier.mult;
  const tol = "tol" in tolerance ? tolerance.tol : null;
  return { ohms, tolerance: tol };
}

// ---------------------------------------------------------------------------
// Small circuit helpers
// ---------------------------------------------------------------------------
export const voltageDivider = (vin: number, r1: number, r2: number) => (vin * r2) / (r1 + r2);

export function ledResistor(supply: number, ledV: number, currentmA: number) {
  const r = (supply - ledV) / (currentmA / 1000);
  const power = (supply - ledV) * (currentmA / 1000);
  return { r, power };
}

/** Nearest standard E12 value at or above r (safer for an LED). */
export function nextE12(r: number): number {
  const series = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
  if (!(r > 0)) return NaN;
  const decade = 10 ** Math.floor(Math.log10(r));
  for (const s of series) if (s * decade >= r - 1e-9) return Number((s * decade).toPrecision(3));
  return 10 * decade;
}

export function rcTime(rOhms: number, cFarads: number) {
  const tau = rOhms * cFarads;
  return { tau, full: 5 * tau, cutoffHz: 1 / (2 * Math.PI * tau) };
}

export function batteryBackup(
  ah: number,
  volts: number,
  loadW: number,
  dodPct: number,
  efficiencyPct: number,
) {
  const usableWh = ah * volts * (dodPct / 100) * (efficiencyPct / 100);
  return { usableWh, hours: usableWh / loadW };
}

// ---------------------------------------------------------------------------
// IPv4 subnet
// ---------------------------------------------------------------------------
function ipToInt(ip: string): number | null {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return null;
  let n = 0;
  for (const p of parts) {
    if (!/^\d{1,3}$/.test(p)) return null;
    const v = Number(p);
    if (v > 255) return null;
    n = n * 256 + v;
  }
  return n;
}

const intToIp = (n: number) => [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256).join(".");

export function subnet(ip: string, prefix: number) {
  const addr = ipToInt(ip);
  if (addr === null || !Number.isInteger(prefix) || prefix < 0 || prefix > 32) return null;
  const size = 2 ** (32 - prefix);
  const network = Math.floor(addr / size) * size;
  const broadcast = network + size - 1;
  const maskInt = 2 ** 32 - size;
  const hosts = prefix >= 31 ? (prefix === 31 ? 2 : 1) : size - 2;
  return {
    network: intToIp(network),
    broadcast: intToIp(broadcast),
    mask: intToIp(maskInt),
    firstHost: prefix >= 31 ? intToIp(network) : intToIp(network + 1),
    lastHost: prefix >= 31 ? intToIp(broadcast) : intToIp(broadcast - 1),
    hosts,
  };
}

// ---------------------------------------------------------------------------
// Number bases
// ---------------------------------------------------------------------------
export function convertBase(value: string, from: 2 | 8 | 10 | 16) {
  const clean = value
    .trim()
    .toLowerCase()
    .replace(/^0[bxo]/, "");
  const valid = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^\d+$/, 16: /^[0-9a-f]+$/ }[from];
  if (!clean || !valid.test(clean)) return null;
  const n = BigInt(from === 10 ? clean : `0${{ 2: "b", 8: "o", 16: "x" }[from]}${clean}`);
  return {
    bin: n.toString(2),
    oct: n.toString(8),
    dec: n.toString(10),
    hex: n.toString(16).toUpperCase(),
  };
}

// ---------------------------------------------------------------------------
// Which tools suit which Academy category
// ---------------------------------------------------------------------------
export type ToolId =
  "calculator" | "ohm" | "resistor" | "divider" | "led" | "rc" | "battery" | "subnet" | "bases";

export const TOOLS_FOR_CATEGORY: Record<string, ToolId[]> = {
  "electronics-practical": ["ohm", "resistor", "divider", "led", "rc", "calculator"],
  "arduino-iot": ["led", "divider", "ohm", "bases", "calculator"],
  "design-simulation": ["rc", "divider", "resistor", "ohm", "calculator"],
  "power-energy": ["battery", "ohm", "calculator"],
  "networking-telecom": ["subnet", "bases", "calculator"],
  "technology-computer": ["bases", "calculator"],
  "digital-office": ["calculator"],
  "business-online": ["calculator"],
  "creative-design": ["calculator"],
  "personal-professional": ["calculator"],
};

export const ALL_TOOLS: ToolId[] = [
  "calculator",
  "ohm",
  "resistor",
  "divider",
  "led",
  "rc",
  "battery",
  "subnet",
  "bases",
];
