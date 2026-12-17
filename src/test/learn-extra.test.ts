import { describe, expect, it } from "vitest";
import { allLessons, loadLearnCourse } from "@/lib/learn";
import { extra as canva } from "@/lib/learn/extra/canva";
import { extra as excel } from "@/lib/learn/extra/excel";
import { extra as google } from "@/lib/learn/extra/google";
import { extra as gd } from "@/lib/learn/extra/graphic-design";
import { extra as pdf } from "@/lib/learn/extra/pdf";
import { extra as photo } from "@/lib/learn/extra/photography";
import { extra as ppt } from "@/lib/learn/extra/powerpoint";
import { extra as video } from "@/lib/learn/extra/video-editing";
import { extra as word } from "@/lib/learn/extra/word";

const SETS = {
  "microsoft-word-document-formatting": word,
  "microsoft-excel-for-beginners": excel,
  "powerpoint-presentation-skills": ppt,
  "pdf-digital-document-management": pdf,
  "google-workspace-essentials": google,
  "canva-for-beginners": canva,
  "graphic-design-fundamentals": gd,
  "video-editing-with-capcut": video,
  "smartphone-photography": photo,
};

describe("extended lesson notes", () => {
  for (const [slug, extra] of Object.entries(SETS)) {
    it(`${slug}: every lesson has in-depth notes and no stray ids`, async () => {
      const c = await loadLearnCourse(slug);
      const ids = allLessons(c!).map((l) => l.id);
      expect(Object.keys(extra).filter((k) => !ids.includes(k))).toEqual([]);
      for (const l of allLessons(c!)) {
        expect(extra[l.id], l.id).toBeTruthy();
        expect(l.blocks.length, l.id).toBeGreaterThanOrEqual(10);
        for (const b of l.blocks)
          if (b.k === "p" || b.k === "h") expect(b.t[0] && b.t[1], l.id).toBeTruthy();
      }
    });
  }
});

describe("extra notes (./more)", () => {
  it("every extra-notes key belongs to a lesson of that course", async () => {
    const more = import.meta.glob<{ more: Record<string, unknown[]> }>("../lib/learn/more/*.ts", {
      eager: true,
    });
    const practice = import.meta.glob<{ practice: Record<string, unknown[]> }>(
      "../lib/learn/practice/*.ts",
      { eager: true },
    );
    const files = {
      ...more,
      ...Object.fromEntries(Object.entries(practice).map(([k, v]) => [k, { more: v.practice }])),
    };
    const { loadLearnCourse, allLessons: lessonsOf } = await import("@/lib/learn");
    for (const [path, mod] of Object.entries(files)) {
      const slug = path.split("/").pop()!.replace(/\.ts$/, "");
      const c = await loadLearnCourse(slug);
      expect(c, slug).toBeTruthy();
      const ids = new Set(lessonsOf(c!).map((l) => l.id));
      for (const k of Object.keys(mod.more)) expect(ids.has(k), `${slug}: ${k}`).toBe(true);
    }
  });
});
