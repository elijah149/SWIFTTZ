/** Shared helpers for the generated practice question bank. */

export type L = readonly [sw: string, en: string];

export type BankQuestion = {
  key: string;
  question: string;
  question_en: string;
  options: string[];
  options_en: string[];
  correct_index: number;
  explanation: string;
  explanation_en: string;
};

/** What a generator returns before options are shuffled. Plain strings are the same in both languages. */
export type Draft = { q: L; a: L | string; wrong: (L | string)[]; ex: L };
export type Gen = (r: Rng) => Draft | null;

export class Rng {
  private s: number;
  constructor(seed: number) {
    this.s = seed >>> 0 || 1;
  }
  next() {
    // mulberry32
    let t = (this.s += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(a: number, b: number) {
    return a + Math.floor(this.next() * (b - a + 1));
  }
  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.next() * arr.length)]!;
  }
  shuffle<T>(arr: readonly T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [a[i], a[j]] = [a[j]!, a[i]!];
    }
    return a;
  }
}

export function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Up to `sig` significant figures, no exponent, no trailing zeros. */
export function num(n: number, sig = 3): string {
  if (!Number.isFinite(n)) return "—";
  if (n === 0) return "0";
  const p = Number(n.toPrecision(sig));
  if (Math.abs(p) >= 1e15 || Math.abs(p) < 1e-6) return p.toExponential(2);
  const s = p.toFixed(Math.max(0, sig - 1 - Math.floor(Math.log10(Math.abs(p)))));
  return s.includes(".") ? s.replace(/\.?0+$/, "") : s;
}

/** Thousands separators for whole numbers (1,250,000). */
export function grp(n: number) {
  return Math.round(n).toLocaleString("en-US");
}

const PREFIX: [number, string][] = [
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
];

/** 4700, "Ω" -> "4.7 kΩ" */
export function si(v: number, unit: string, sig = 3) {
  if (v === 0) return `0 ${unit}`;
  const a = Math.abs(v);
  for (const [f, p] of PREFIX) if (a >= f * 0.9995) return `${num(v / f, sig)} ${p}${unit}`;
  return `${num(v / 1e-12, sig)} p${unit}`;
}

export const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];

export function e12(r: Rng, minExp = 1, maxExp = 4) {
  return r.pick(E12) * 10 ** r.int(minExp, maxExp);
}

/**
 * Numeric answer plus likely mistakes as distractors. Fills up with
 * scaled versions of the answer until there are three distinct wrong options.
 */
export function numeric(
  correct: number,
  mistakes: number[],
  fmt: (n: number) => string,
): { a: string; wrong: string[] } {
  const a = fmt(correct);
  const seen = new Set([a]);
  const wrong: string[] = [];
  const zero = fmt(0);
  const add = (n: number) => {
    if (wrong.length >= 3 || !Number.isFinite(n) || n <= 0 === correct > 0) return;
    const s = fmt(n);
    if (s !== zero && !seen.has(s)) {
      seen.add(s);
      wrong.push(s);
    }
  };
  for (const m of mistakes) add(m);
  for (const k of [10, 0.1, 2, 0.5, 1.5, 0.75, 1000, 0.001, 3, 1.25, 0.8, 4]) add(correct * k);
  return { a, wrong };
}

/** Integer answer with near neighbours as distractors. */
export function intOpts(
  correct: number,
  mistakes: number[] = [],
  fmt: (n: number) => string = grp,
) {
  const a = fmt(correct);
  const seen = new Set([a]);
  const wrong: string[] = [];
  const add = (n: number) => {
    if (wrong.length >= 3 || !Number.isFinite(n) || n < 0) return;
    const s = fmt(n);
    if (!seen.has(s)) {
      seen.add(s);
      wrong.push(s);
    }
  };
  for (const m of mistakes) add(m);
  for (const d of [1, -1, 2, -2, 3, 5, -3, 10, 4, -4]) add(correct + d);
  return { a, wrong };
}

/** Shuffle a draft into a finished question; null if it lacks 3 distinct wrong answers. */
export function finish(d: Draft, key: string, r: Rng): BankQuestion | null {
  const both = (x: L | string): [string, string] => (typeof x === "string" ? [x, x] : [x[0], x[1]]);
  const a = both(d.a);
  if (!a[0].trim() || !a[1].trim()) return null;
  const seen = new Set([a[0]]);
  const wrong: [string, string][] = [];
  for (const w of d.wrong) {
    const b = both(w);
    if (seen.has(b[0]) || !b[0].trim() || !b[1].trim()) continue;
    seen.add(b[0]);
    wrong.push(b);
    if (wrong.length === 3) break;
  }
  if (wrong.length < 3) return null;
  const opts = r.shuffle([a, ...wrong]);
  return {
    key,
    question: d.q[0],
    question_en: d.q[1],
    options: opts.map((o) => o[0]),
    options_en: opts.map((o) => o[1]),
    correct_index: opts.indexOf(a),
    explanation: d.ex[0],
    explanation_en: d.ex[1],
  };
}

/** Build both directions of a term/definition fact into drafts. */
export type Fact = { term: L; def: L };

export function factGens(facts: Fact[]): Gen[] {
  if (facts.length < 4) return [];
  const gens: Gen[] = [];
  facts.forEach((f, i) => {
    const others = facts.filter((_, j) => j !== i);
    gens.push((r) => {
      const w = r.shuffle(others).slice(0, 3);
      return {
        q: [`Ni ipi maana sahihi ya "${f.term[0]}"?`, `What best describes "${f.term[1]}"?`],
        a: f.def,
        wrong: w.map((o) => o.def),
        ex: [`${f.term[0]}: ${f.def[0]}`, `${f.term[1]}: ${f.def[1]}`],
      };
    });
    gens.push((r) => {
      const w = r.shuffle(others).slice(0, 3);
      return {
        q: [
          `Ni neno lipi linaendana na maelezo haya: "${f.def[0]}"?`,
          `Which term matches this description: "${f.def[1]}"?`,
        ],
        a: f.term,
        wrong: w.map((o) => o.term),
        ex: [`Hiyo ni maana ya ${f.term[0]}.`, `That describes ${f.term[1]}.`],
      };
    });
  });
  return gens;
}

/** Fixed multiple-choice items (scenarios), one generator each. */
export type Fixed = { q: L; a: L; wrong: L[]; ex: L };
export const fixedGens = (items: Fixed[]): Gen[] => items.map((it) => () => ({ ...it }));
