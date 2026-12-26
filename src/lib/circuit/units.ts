/** Engineering-notation helpers for the Circuit Lab (4.7k, 100n, 2m2, 1Meg). */

const PREFIX: [number, string][] = [
  [1e12, "T"],
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
  [1e-15, "f"],
];

/** 0.0123 → "12.3 m" + unit. Keeps 3 significant digits. */
export function formatSI(value: number, unit = "", digits = 3): string {
  if (!Number.isFinite(value)) return `— ${unit}`.trim();
  // Anything below 0.1 pico is numerical noise from the solver, shown as zero.
  if (value === 0 || Math.abs(value) < 1e-13) return `0 ${unit}`.trim();
  const abs = Math.abs(value);
  const [scale, prefix] = PREFIX.find(([s]) => abs >= s * 0.9995) ?? PREFIX[PREFIX.length - 1]!;
  const scaled = value / scale;
  const text = Number(scaled.toPrecision(digits)).toString();
  return `${text} ${prefix}${unit}`.trim();
}

const SUFFIX: Record<string, number> = {
  t: 1e12,
  g: 1e9,
  meg: 1e6,
  M: 1e6,
  k: 1e3,
  K: 1e3,
  m: 1e-3,
  u: 1e-6,
  µ: 1e-6,
  μ: 1e-6,
  n: 1e-9,
  p: 1e-12,
  f: 1e-15,
};

/**
 * Parse "4.7k", "4k7", "100n", "1Meg", "2.2uF", "10 mA", "1e-3".
 * Returns null when the text is not a number.
 */
export function parseSI(input: string): number | null {
  const s = input.trim().replace(/\s+/g, "").replace(",", ".");
  if (!s) return null;
  const plain = Number(s);
  if (Number.isFinite(plain)) return plain;
  // 4k7 style: the prefix stands in for the decimal point.
  const inner = /^(-?\d+)(meg|[tgMkKmuµμnpf])(\d+)([a-zA-ZΩ]*)$/.exec(s);
  if (inner) {
    const mult = SUFFIX[inner[2]!.toLowerCase() === "meg" ? "meg" : inner[2]!]!;
    return Number(`${inner[1]}.${inner[3]}`) * mult;
  }
  const m = /^(-?\d*\.?\d+(?:e-?\d+)?)(meg|[tgMkKmuµμnpf])?([a-zA-ZΩ°%]*)$/i.exec(s);
  if (!m) return null;
  const base = Number(m[1]);
  if (!Number.isFinite(base)) return null;
  const pre = m[2];
  if (!pre) return base;
  // "M" means mega, "m" milli; "meg" is SPICE mega.
  const key = pre.toLowerCase() === "meg" ? "meg" : pre;
  const mult = SUFFIX[key];
  return mult === undefined ? null : base * mult;
}

/** SPICE-friendly number: 4700 → "4.7k", 1e-7 → "100n". */
export function spiceNumber(value: number): string {
  if (value === 0) return "0";
  const map: [number, string][] = [
    [1e9, "G"],
    [1e6, "Meg"],
    [1e3, "k"],
    [1, ""],
    [1e-3, "m"],
    [1e-6, "u"],
    [1e-9, "n"],
    [1e-12, "p"],
  ];
  const abs = Math.abs(value);
  const [scale, suffix] = map.find(([s]) => abs >= s * 0.9995) ?? map[map.length - 1]!;
  return `${Number((value / scale).toPrecision(4))}${suffix}`;
}
