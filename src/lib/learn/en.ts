/**
 * Compact builders for English-only course notes. Each helper produces the same data
 * structures as the bilingual courses (the English text is used for both languages).
 */
import type {
  Block,
  CalcLab,
  CameraCheck,
  CameraLab,
  CameraScene,
  Chapter,
  DesignCheck,
  DesignEl,
  DesignLab,
  L,
  Lab,
  Lesson,
  Level,
  MatchLab,
  OrderLab,
  QuickCheck,
  TimelineCheck,
  TimelineClip,
  TimelineLab,
  SheetCheck,
  SheetLab,
  SheetTool,
  WriteCheck,
  WriteLab,
  CodeCheck,
  CodeLab,
} from "@/lib/learn/types";

export const E = (s: string): L => [s, s] as const;

export const P = (t: string): Block => ({ k: "p", t: E(t) });
export const H = (t: string): Block => ({ k: "h", t: E(t) });
export const UL = (...items: string[]): Block => ({ k: "list", items: items.map(E) });
export const OL = (...items: string[]): Block => ({
  k: "list",
  ordered: true,
  items: items.map(E),
});
export const TIP = (t: string): Block => ({ k: "tip", t: E(t) });
export const WARN = (t: string): Block => ({ k: "warn", t: E(t) });
export const CODE = (code: string, caption?: string): Block =>
  caption ? { k: "code", code, t: E(caption) } : { k: "code", code };
export const KEYS = (...rows: [string, string][]): Block => ({
  k: "keys",
  rows: rows.map(([k, a]) => [k, E(a)] as const),
});
export const TABLE = (head: string[], ...rows: string[][]): Block => ({
  k: "table",
  head: head.map(E),
  rows: rows.map((r) => r.map(E)),
});

export const Q = (q: string, options: string[], answer: number, why: string): QuickCheck => ({
  q: E(q),
  options: options.map(E),
  answer,
  why: E(why),
});

export function lesson(
  id: string,
  title: string,
  minutes: number,
  intro: string,
  blocks: Block[],
  quiz: QuickCheck[],
  lab?: Lab,
): Lesson {
  return { id, title: E(title), minutes, intro: E(intro), blocks, quiz, ...(lab ? { lab } : {}) };
}

export const chapter = (title: string, level: Level, lessons: Lesson[]): Chapter => ({
  title: E(title),
  level,
  lessons,
});

// ---- lab builders ---------------------------------------------------------------

export const orderLab = (task: string, items: string[], hint: string): OrderLab => ({
  kind: "order",
  task: E(task),
  items,
  hint: E(hint),
});

export const matchLab = (
  task: string,
  groups: string[],
  items: [string, string][],
  hint: string,
): MatchLab => ({
  kind: "match",
  task: E(task),
  groups,
  items: items.map(([text, group]) => ({ text, group })),
  hint: E(hint),
});

export const calcLab = (
  task: string,
  questions: CalcLab["questions"],
  hint: string,
  working?: string,
): CalcLab => ({
  kind: "calc",
  task: E(task),
  questions,
  hint: E(hint),
  ...(working ? { working } : {}),
});

type DC = DesignCheck extends infer T
  ? T extends { label: L }
    ? Omit<T, "label"> & { label: string }
    : never
  : never;
export const designLab = (
  task: string,
  frame: { w: number; h: number; bg: string },
  elements: DesignEl[],
  checks: DC[],
  hint: string,
): DesignLab => ({
  kind: "design",
  task: E(task),
  width: frame.w,
  height: frame.h,
  bg: frame.bg,
  elements,
  checks: checks.map((c) => ({ ...c, label: E(c.label) }) as DesignCheck),
  hint: E(hint),
});

type TC = TimelineCheck extends infer T
  ? T extends { label: L }
    ? Omit<T, "label"> & { label: string }
    : never
  : never;
export const timelineLab = (
  task: string,
  clips: TimelineClip[],
  checks: TC[],
  hint: string,
): TimelineLab => ({
  kind: "timeline",
  task: E(task),
  clips,
  checks: checks.map((c) => ({ ...c, label: E(c.label) }) as TimelineCheck),
  hint: E(hint),
});

type CC = CameraCheck extends infer T
  ? T extends { label: L }
    ? Omit<T, "label"> & { label: string }
    : never
  : never;
export const cameraLab = (
  task: string,
  scene: CameraScene,
  checks: CC[],
  hint: string,
): CameraLab => ({
  kind: "camera",
  task: E(task),
  scene,
  checks: checks.map((c) => ({ ...c, label: E(c.label) }) as CameraCheck),
  hint: E(hint),
});

/** Shorthand for design elements. */
export const txt = (
  id: string,
  text: string,
  x: number,
  y: number,
  w: number,
  size: number,
  more: Partial<DesignEl> = {},
): DesignEl => ({
  id,
  type: "text",
  text,
  x,
  y,
  w,
  h: Math.round(size * (1.2 * text.split("\n").length + 0.25)),
  size,
  weight: 400,
  color: "#111827",
  font: "Inter",
  align: "left",
  ...more,
});
export const box = (
  id: string,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  type: "rect" | "circle" | "image" = "rect",
): DesignEl => ({
  id,
  type,
  x,
  y,
  w,
  h,
  fill,
});

/** Extra in-depth sections appended to a lesson: explanation, steps, example, mistakes, practice. */
export type Deep = {
  about?: string[];
  steps?: string[];
  example?: string;
  table?: string[][];
  mistakes?: string[];
  practice?: string[];
};
export function deep(o: Deep): Block[] {
  const out: Block[] = [];
  if (o.about?.length) out.push(H("In more detail"), ...o.about.map(P));
  if (o.table?.length) out.push(TABLE(o.table[0]!, ...o.table.slice(1)));
  if (o.steps?.length) out.push(H("Step by step"), OL(...o.steps));
  if (o.example) out.push(H("Worked example"), P(o.example));
  if (o.mistakes?.length) out.push(H("Common mistakes"), UL(...o.mistakes));
  if (o.practice?.length) out.push(H("More practice"), OL(...o.practice));
  return out;
}

type WC = WriteCheck extends infer T
  ? T extends { label: L }
    ? Omit<T, "label"> & { label: string }
    : never
  : never;
export const writeLab = (
  task: string,
  checks: WC[],
  hint: string,
  more: { start?: string; placeholder?: string; rows?: number; example?: string } = {},
): WriteLab => ({
  kind: "write",
  task: E(task),
  checks: checks.map((c) => ({ ...c, label: E(c.label) }) as WriteCheck),
  hint: E(hint),
  ...more,
});

type SC = SheetCheck extends infer T
  ? T extends { label: L }
    ? Omit<T, "label"> & { label: string }
    : never
  : never;
export const sheetLab = (
  task: string,
  grid: {
    cols: number;
    rows: number;
    cells: Record<string, string>;
    formats?: Record<string, string>;
    tools?: SheetTool[];
  },
  checks: SC[],
  hint: string,
  solution: Record<string, string>,
): SheetLab => ({
  kind: "sheet",
  task: E(task),
  ...grid,
  checks: checks.map((c) => ({ ...c, label: E(c.label) }) as SheetCheck),
  hint: E(hint),
  solution,
});

type CK = CodeCheck extends infer T
  ? T extends { label: L }
    ? Omit<T, "label"> & { label: string }
    : never
  : never;
export const codeLab = (
  task: string,
  start: string,
  checks: CK[],
  hint: string,
  solution: string,
  stdin?: string[],
): CodeLab => ({
  kind: "code",
  lang: "python",
  task: E(task),
  start,
  checks: checks.map((c) => ({ ...c, label: E(c.label) }) as CodeCheck),
  hint: E(hint),
  solution,
  ...(stdin ? { stdin } : {}),
});

/**
 * Extra notes added on top of a lesson: a deeper explanation, real-world use,
 * key terms and a pro tip.
 */
export function more(
  deeper: string,
  real: string,
  terms: [string, string][],
  tip: string,
): Block[] {
  return [
    H("Going deeper"),
    P(deeper),
    H("In the real world"),
    P(real),
    TABLE(["Key term", "Meaning"], ...terms),
    TIP(tip),
  ];
}

/** A short hands-on exercise appended to a lesson. */
export function exercise(title: string, ...steps: string[]): Block[] {
  return [H(`Hands-on exercise: ${title}`), OL(...steps)];
}
