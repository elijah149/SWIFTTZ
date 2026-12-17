import type { WriteCheck } from "@/lib/learn/types";

/** Checks one writing rule against the learner's text. */
export function writeCheck(c: WriteCheck, text: string): boolean {
  const low = text.toLowerCase();
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  switch (c.type) {
    case "any":
      return c.words.some((w) => low.includes(w.toLowerCase()));
    case "all":
      return c.words.every((w) => low.includes(w.toLowerCase()));
    case "none":
      return text.trim() !== "" && !c.words.some((w) => low.includes(w.toLowerCase()));
    case "maxChars":
      return text.trim() !== "" && text.length <= c.n;
    case "minWords":
      return words >= c.n;
    case "maxWords":
      return words > 0 && words <= c.n;
    case "count": {
      const n = (text.match(new RegExp(c.pattern, "gi")) ?? []).length;
      return n >= c.min && (c.max == null || n <= c.max);
    }
  }
}
