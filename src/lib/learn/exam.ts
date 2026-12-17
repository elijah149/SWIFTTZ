import type { L, LearnCourse, QuickCheck } from "@/lib/learn/types";

export const EXAM_QUESTIONS = 40;
export const EXAM_MINUTES = 60;
export const EXAM_PASS = 70;

export type ExamQ = { q: L; options: L[]; answer: number; why: L; chapter: number };

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j]!, r[i]!];
  }
  return r;
}

/** Builds a balanced exam: questions from every chapter plus scenario questions, options shuffled. */
export function buildExam(course: LearnCourse, n = EXAM_QUESTIONS): ExamQ[] {
  const pools = course.chapters.map((ch, ci) =>
    shuffle(ch.lessons.flatMap((l) => l.quiz.map((q) => ({ ...q, chapter: ci })))),
  );
  const scenario = shuffle((course.exam ?? []).map((q) => ({ ...q, chapter: -1 })));
  const picked: (QuickCheck & { chapter: number })[] = scenario.slice(0, Math.round(n * 0.3));
  const seen = new Set(picked.map((q) => q.q[1]));
  let k = 0;
  while (picked.length < n && pools.some((p) => p.length)) {
    const p = pools[k % pools.length]!;
    const q = p.pop();
    if (q && !seen.has(q.q[1])) {
      seen.add(q.q[1]);
      picked.push(q);
    }
    k++;
  }
  return shuffle(picked).map((q) => {
    const order = shuffle(q.options.map((_, i) => i));
    return {
      q: q.q,
      options: order.map((i) => q.options[i]!),
      answer: order.indexOf(q.answer),
      why: q.why,
      chapter: q.chapter,
    };
  });
}
