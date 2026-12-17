import { describe, expect, it } from "vitest";
import { BANK_TARGET, PLANNED_COURSES, buildBank } from "@/lib/question-bank";

describe("question bank", () => {
  it.each(PLANNED_COURSES)("%s has 200+ distinct, well-formed questions", (slug) => {
    const bank = buildBank(slug);
    expect(bank.length).toBeGreaterThanOrEqual(BANK_TARGET);
    expect(new Set(bank.map((q) => q.question)).size).toBe(bank.length);
    expect(new Set(bank.map((q) => q.question_en)).size).toBe(bank.length);
    expect(new Set(bank.map((q) => q.key)).size).toBe(bank.length);
    for (const q of bank) {
      expect(q.options).toHaveLength(4);
      expect(q.options_en).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(new Set(q.options_en).size).toBe(4);
      expect(q.correct_index).toBeGreaterThanOrEqual(0);
      expect(q.correct_index).toBeLessThan(4);
      for (const s of [
        q.question,
        q.question_en,
        q.explanation,
        q.explanation_en,
        ...q.options,
        ...q.options_en,
      ]) {
        expect(s).not.toMatch(/NaN|undefined|Infinity|null/);
        expect(s.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("is deterministic", () => {
    const a = buildBank("introduction-to-electronics").map((q) => q.key);
    const b = buildBank("introduction-to-electronics", null, 221)
      .slice(0, BANK_TARGET)
      .map((q) => q.key);
    expect(b).toEqual(a);
  });
});
