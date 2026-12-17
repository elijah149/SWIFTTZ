import type { CodeCheck } from "@/lib/learn/types";

/** Checks one rule against the program's source, output and error state. */
export function codeCheck(c: CodeCheck, code: string, out: string, error: boolean): boolean {
  const norm = (s: string) => s.replace(/\r/g, "").trim();
  switch (c.type) {
    case "output":
      return !error && out.toLowerCase().includes(c.includes.toLowerCase());
    case "outputLines": {
      const lines = norm(out)
        .split("\n")
        .map((x) => x.trim());
      return !error && lines.length === c.equals.length && c.equals.every((e, i) => lines[i] === e);
    }
    case "codeHas":
      return c.words.every((w) => code.includes(w));
    case "noError":
      return !error && code.trim() !== "";
  }
}
