import { describe, expect, it } from "vitest";
import { allLessons, loadAllLearnCourses } from "@/lib/learn";
import { LEARN_SLUGS } from "@/lib/learn/slugs";
import { display, evaluateSheetFull } from "@/lib/learn/formula";
import { writeCheck } from "@/lib/learn/write";
import { codeCheck } from "@/lib/learn/code";
import { spawnSync } from "node:child_process";

const LEARN_COURSES = await loadAllLearnCourses();

describe("learn course content", () => {
  it("every Python lab's solution runs and passes its checks", () => {
    const probe = spawnSync("python3", ["--version"]);
    if (probe.status !== 0) return; // python3 not installed: skip
    for (const c of LEARN_COURSES)
      for (const l of allLessons(c)) {
        const lab = l.lab;
        if (lab?.kind !== "code") continue;
        const r = spawnSync("python3", ["-I", "-c", lab.solution], {
          input: (lab.stdin ?? []).join("\n") + "\n",
          encoding: "utf8",
          timeout: 10000,
        });
        const out = (r.stdout ?? "") + (r.stderr ?? "");
        const failed = r.status !== 0;
        expect(failed, `${l.id} crashed: ${r.stderr}`).toBe(false);
        lab.checks.forEach((ch) =>
          expect(codeCheck(ch, lab.solution, out, failed), `${l.id}: ${ch.label[1]}\n${out}`).toBe(
            true,
          ),
        );
      }
  });

  it("every writing lab's example passes its own checks", () => {
    for (const c of LEARN_COURSES)
      for (const l of allLessons(c)) {
        const lab = l.lab;
        if (lab?.kind !== "write" || !lab.example) continue;
        lab.checks.forEach((ch) =>
          expect(writeCheck(ch, lab.example!), `${l.id}: ${ch.label[1]}`).toBe(true),
        );
      }
  });

  it("covers every course with unique lesson ids", () => {
    for (const app of ["excel", "google", "pdf", "powerpoint", "word"]) {
      expect(LEARN_COURSES.map((c) => c.app)).toContain(app);
    }
    for (const c of LEARN_COURSES.filter(
      (c) => !["excel", "google", "pdf", "powerpoint", "word"].includes(c.app),
    )) {
      expect(allLessons(c).length, c.slug).toBeGreaterThanOrEqual(25);
      for (const l of allLessons(c)) {
        expect(l.lab, l.id).toBeTruthy();
        expect(l.blocks.length, l.id).toBeGreaterThanOrEqual(10);
      }
    }
    for (const c of LEARN_COURSES) expect((c.exam ?? []).length, c.slug).toBeGreaterThanOrEqual(12);
    expect([...LEARN_SLUGS].sort()).toEqual(LEARN_COURSES.map((c) => c.slug).sort());
    const ids = LEARN_COURSES.flatMap(allLessons).map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const c of LEARN_COURSES) {
    it(`${c.slug}: every lesson is bilingual and has valid quick checks`, () => {
      for (const l of allLessons(c)) {
        expect(l.title[0] && l.title[1]).toBeTruthy();
        expect(l.blocks.length).toBeGreaterThan(1);
        expect(l.quiz.length).toBeGreaterThanOrEqual(3);
        for (const q of l.quiz) {
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(q.options.length);
          expect(q.q[0] && q.q[1] && q.why[0] && q.why[1]).toBeTruthy();
        }
      }
    });
  }

  it("every spreadsheet solution passes its own checks", () => {
    for (const l of LEARN_COURSES.flatMap(allLessons)) {
      if (l.lab?.kind !== "sheet") continue;
      const sheet = { ...l.lab.cells, ...l.lab.solution };
      const { values } = evaluateSheetFull(sheet);
      for (const ch of l.lab.checks) {
        if ("feature" in ch || ch.value === undefined) continue;
        const v = values[ch.cell] ?? null;
        if (typeof ch.value === "number")
          expect(Math.abs(Number(v) - ch.value), `${l.id} ${ch.cell}`).toBeLessThan(
            1e-6 * Math.max(1, Math.abs(ch.value)),
          );
        else expect(display(v).toLowerCase(), `${l.id} ${ch.cell}`).toBe(ch.value.toLowerCase());
      }
    }
  });
});
