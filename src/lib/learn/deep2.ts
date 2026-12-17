/**
 * Bilingual (Swahili + English) builder for the extended "in depth" sections of the original
 * office courses. Every text is a [sw, en] pair.
 */
import type { Block, L } from "@/lib/learn/types";

type T = readonly [string, string];
export type Deep2 = {
  about?: T[];
  table?: (T | string)[][];
  steps?: T[];
  example?: T;
  mistakes?: T[];
  practice?: T[];
};

const h = (sw: string, en: string): Block => ({ k: "h", t: [sw, en] as L });

export function deep2(o: Deep2): Block[] {
  const out: Block[] = [];
  if (o.about?.length)
    out.push(h("Maelezo zaidi", "In more detail"), ...o.about.map((t) => ({ k: "p", t }) as Block));
  if (o.table?.length) out.push({ k: "table", head: o.table[0]!, rows: o.table.slice(1) } as Block);
  if (o.steps?.length)
    out.push(h("Hatua kwa hatua", "Step by step"), {
      k: "list",
      ordered: true,
      items: o.steps,
    } as Block);
  if (o.example) out.push(h("Mfano halisi", "Worked example"), { k: "p", t: o.example } as Block);
  if (o.mistakes?.length)
    out.push(h("Makosa ya kawaida", "Common mistakes"), { k: "list", items: o.mistakes } as Block);
  if (o.practice?.length)
    out.push(h("Mazoezi ya ziada", "More practice"), {
      k: "list",
      ordered: true,
      items: o.practice,
    } as Block);
  return out;
}

/** Bilingual quick-check question: every text is a [sw, en] pair. */
export const Q2 = (q: T, options: T[], answer: number, why: T) => ({
  q: q as L,
  options: options as L[],
  answer,
  why: why as L,
});
