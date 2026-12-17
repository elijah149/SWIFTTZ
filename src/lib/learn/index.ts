import { useEffect, useState } from "react";
import type { LearnCourse, LessonExtra, Lesson } from "@/lib/learn/types";
import { withLabs } from "@/lib/learn/labs-extra";

export type { LessonExtra };

export const withExtra = (c: LearnCourse, extra: LessonExtra): LearnCourse => ({
  ...c,
  chapters: c.chapters.map((ch) => ({
    ...ch,
    lessons: ch.lessons.map((l) =>
      extra[l.id] ? { ...l, blocks: [...l.blocks, ...extra[l.id]!] } : l,
    ),
  })),
});

/**
 * Each course (with its extended notes) is a separate chunk, loaded only when that course is opened,
 * so adding more courses and longer notes doesn't slow down other pages.
 */
/** Extra notes for single-file courses, one file per course slug in ./more. */
const MORE = import.meta.glob<{ more: LessonExtra }>("./more/*.ts");
/** Hands-on exercises for single-file courses, one file per course slug in ./practice. */
const PRACTICE = import.meta.glob<{ practice: LessonExtra }>("./practice/*.ts");
const withMore = (slug: string, load: () => Promise<LearnCourse>) => () =>
  Promise.all([
    load(),
    MORE[`./more/${slug}.ts`]?.().then((m) => m.more) ?? {},
    PRACTICE[`./practice/${slug}.ts`]?.().then((m) => m.practice) ?? {},
  ]).then(([c, x, p]) => withExtra(withExtra(c, x), p));

/** Courses written in the single-file format (notes, labs and exam questions together). */
const NEW_COURSES: Record<string, () => Promise<LearnCourse>> = {
  "digital-marketing-basics": () =>
    import("@/lib/learn/courses/digital-marketing").then((m) => m.course),
  "social-media-management": () => import("@/lib/learn/courses/social-media").then((m) => m.course),
  "basic-bookkeeping-with-excel": () =>
    import("@/lib/learn/courses/bookkeeping").then((m) => m.course),
  "introduction-to-freelancing": () =>
    import("@/lib/learn/courses/freelancing").then((m) => m.course),
  "python-programming-for-beginners": () =>
    import("@/lib/learn/courses/python").then((m) => m.course),
  "basic-computer-skills": () =>
    import("@/lib/learn/courses/computer-skills").then((m) => m.course),
  "ai-tools-for-everyday-productivity": () =>
    import("@/lib/learn/courses/ai-tools").then((m) => m.course),
  "internet-cybersecurity-awareness": () =>
    import("@/lib/learn/courses/cybersecurity").then((m) => m.course),
  "effective-communication-skills": () =>
    import("@/lib/learn/courses/communication").then((m) => m.course),
  "cv-writing-job-application-skills": () =>
    import("@/lib/learn/courses/cv-writing").then((m) => m.course),
  "time-management-productivity": () =>
    import("@/lib/learn/courses/time-management").then((m) => m.course),
  "introduction-to-electronics": () =>
    import("@/lib/learn/courses/electronics-intro").then((m) => m.course),
  "using-a-digital-multimeter": () =>
    import("@/lib/learn/courses/multimeter").then((m) => m.course),
  "breadboard-basic-circuit-building": () =>
    import("@/lib/learn/courses/breadboard").then((m) => m.course),
  "basic-electronics-soldering": () =>
    import("@/lib/learn/courses/soldering").then((m) => m.course),
  "electronic-components-identification-testing": () =>
    import("@/lib/learn/courses/components").then((m) => m.course),
  "basic-electronics-troubleshooting": () =>
    import("@/lib/learn/courses/troubleshooting").then((m) => m.course),
  "arduino-for-beginners": () => import("@/lib/learn/courses/arduino").then((m) => m.course),
  "esp32-for-beginners": () => import("@/lib/learn/courses/esp32").then((m) => m.course),
  "sensors-actuators-basics": () => import("@/lib/learn/courses/sensors").then((m) => m.course),
  "introduction-to-iot": () => import("@/lib/learn/courses/iot").then((m) => m.course),
  "reading-electronic-circuit-diagrams": () =>
    import("@/lib/learn/courses/circuit-diagrams").then((m) => m.course),
  "proteus-for-beginners": () => import("@/lib/learn/courses/proteus").then((m) => m.course),
  "ltspice-for-beginners": () => import("@/lib/learn/courses/ltspice").then((m) => m.course),
  "introduction-to-pcb-design": () =>
    import("@/lib/learn/courses/pcb-design").then((m) => m.course),
  "solar-energy-fundamentals": () => import("@/lib/learn/courses/solar").then((m) => m.course),
  "batteries-charging-basics": () => import("@/lib/learn/courses/batteries").then((m) => m.course),
  "dc-power-supply-basics": () => import("@/lib/learn/courses/dc-power").then((m) => m.course),
  "basic-electrical-safety-wiring-awareness": () =>
    import("@/lib/learn/courses/electrical-safety").then((m) => m.course),
  "wifi-router-configuration": () =>
    import("@/lib/learn/courses/wifi-router").then((m) => m.course),
  "basic-lan-networking": () => import("@/lib/learn/courses/lan").then((m) => m.course),
  "computer-networking-fundamentals": () =>
    import("@/lib/learn/courses/networking").then((m) => m.course),
  "introduction-to-fiber-optics": () => import("@/lib/learn/courses/fiber").then((m) => m.course),
  // @new-courses
};

const RAW_LOADERS: Record<string, () => Promise<LearnCourse>> = {
  "microsoft-word-document-formatting": () =>
    Promise.all([
      import("@/lib/learn/courses/word"),
      import("@/lib/learn/extra/word"),
      import("@/lib/learn/exams/word"),
    ]).then(([a, b, c]) => ({ ...withExtra(a.wordCourse, b.extra), exam: c.exam })),
  "microsoft-excel-for-beginners": () =>
    Promise.all([
      import("@/lib/learn/courses/excel"),
      import("@/lib/learn/extra/excel"),
      import("@/lib/learn/exams/excel"),
    ]).then(([a, b, c]) => ({ ...withExtra(a.excelCourse, b.extra), exam: c.exam })),
  "powerpoint-presentation-skills": () =>
    Promise.all([
      import("@/lib/learn/courses/powerpoint"),
      import("@/lib/learn/extra/powerpoint"),
      import("@/lib/learn/exams/powerpoint"),
    ]).then(([a, b, c]) => ({ ...withExtra(a.powerpointCourse, b.extra), exam: c.exam })),
  "pdf-digital-document-management": () =>
    Promise.all([
      import("@/lib/learn/courses/pdf"),
      import("@/lib/learn/extra/pdf"),
      import("@/lib/learn/exams/pdf"),
    ]).then(([a, b, c]) => ({ ...withExtra(a.pdfCourse, b.extra), exam: c.exam })),
  "google-workspace-essentials": () =>
    Promise.all([
      import("@/lib/learn/courses/google"),
      import("@/lib/learn/extra/google"),
      import("@/lib/learn/exams/google"),
    ]).then(([a, b, c]) => ({ ...withExtra(a.googleCourse, b.extra), exam: c.exam })),
  "canva-for-beginners": () =>
    Promise.all([
      import("@/lib/learn/courses/canva"),
      import("@/lib/learn/extra/canva"),
      import("@/lib/learn/exams/canva"),
    ]).then(([a, b, c]) => ({ ...withExtra(a.canvaCourse, b.extra), exam: c.exam })),
  "graphic-design-fundamentals": () =>
    Promise.all([
      import("@/lib/learn/courses/graphic-design"),
      import("@/lib/learn/extra/graphic-design"),
      import("@/lib/learn/exams/graphic-design"),
    ]).then(([a, b, c]) => ({ ...withExtra(a.graphicDesignCourse, b.extra), exam: c.exam })),
  "video-editing-with-capcut": () =>
    Promise.all([
      import("@/lib/learn/courses/video-editing"),
      import("@/lib/learn/extra/video-editing"),
      import("@/lib/learn/exams/video-editing"),
    ]).then(([a, b, c]) => ({ ...withExtra(a.videoEditingCourse, b.extra), exam: c.exam })),
  "smartphone-photography": () =>
    Promise.all([
      import("@/lib/learn/courses/photography"),
      import("@/lib/learn/extra/photography"),
      import("@/lib/learn/exams/photography"),
    ]).then(([a, b, c]) => ({ ...withExtra(a.photographyCourse, b.extra), exam: c.exam })),
  ...Object.fromEntries(
    Object.entries(NEW_COURSES).map(([slug, load]) => [slug, withMore(slug, load)]),
  ),
};

/** Every loader, with labs filled in for notes-only lessons of older courses. */
const LOADERS: Record<string, () => Promise<LearnCourse>> = Object.fromEntries(
  Object.entries(RAW_LOADERS).map(([slug, load]) => [slug, () => load().then(withLabs)]),
);

export const LEARN_LOADER_SLUGS = Object.keys(LOADERS);

export const loadLearnCourse = async (slug: string | null | undefined) =>
  slug && LOADERS[slug] ? LOADERS[slug]() : undefined;

export const loadAllLearnCourses = () => Promise.all(LEARN_LOADER_SLUGS.map((s) => LOADERS[s]!()));

/** Client-side hook for places (like course cards) that only need a course summary. */
export function useLearnCourse(slug: string | null | undefined) {
  const [course, setCourse] = useState<LearnCourse | undefined>();
  useEffect(() => {
    let live = true;
    setCourse(undefined);
    void loadLearnCourse(slug).then((c) => live && setCourse(c));
    return () => {
      live = false;
    };
  }, [slug]);
  return course;
}

export { hasLearn } from "@/lib/learn/slugs";
export const allLessons = (c: LearnCourse): Lesson[] => c.chapters.flatMap((ch) => ch.lessons);
export const labCount = (c: LearnCourse) => allLessons(c).filter((x) => x.lab).length;
