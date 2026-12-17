import { describe, expect, it } from "vitest";
import { loadAllLearnCourses } from "@/lib/learn";
import { buildExam, EXAM_QUESTIONS } from "@/lib/learn/exam";

const COURSES = await loadAllLearnCourses();

describe("professional final exam", () => {
  for (const c of COURSES) {
    it(`${c.slug}: builds a balanced ${EXAM_QUESTIONS}-question exam with valid answers`, () => {
      for (let run = 0; run < 5; run++) {
        const e = buildExam(c);
        expect(e.length).toBe(EXAM_QUESTIONS);
        const texts = e.map((q) => q.q[1]);
        expect(new Set(texts).size).toBe(texts.length);
        for (const q of e) {
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(q.options.length);
        }
        const chapters = new Set(e.map((q) => q.chapter).filter((x) => x >= 0));
        expect(chapters.size).toBe(c.chapters.length);
      }
    });
  }
});
