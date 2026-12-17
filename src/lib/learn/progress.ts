import { useCallback, useEffect, useState } from "react";

/** Per-browser progress for the interactive notes: which lessons, labs and quick checks are done. */
export type ExamRecord = { best: number; attempts: number; passedAt?: string; name?: string };
type Store = { lessons: string[]; labs: string[]; last?: string; exam?: ExamRecord };

const key = (course: string) => `swift-learn:${course}`;

function read(course: string): Store {
  try {
    const raw = localStorage.getItem(key(course));
    if (raw) {
      const v = JSON.parse(raw) as Partial<Store>;
      return {
        lessons: Array.isArray(v.lessons) ? v.lessons : [],
        labs: Array.isArray(v.labs) ? v.labs : [],
        ...(v.last ? { last: v.last } : {}),
        ...(v.exam && typeof v.exam.best === "number" ? { exam: v.exam } : {}),
      };
    }
  } catch {
    /* storage blocked */
  }
  return { lessons: [], labs: [] };
}

export function useLearnProgress(course: string) {
  const [s, setS] = useState<Store>({ lessons: [], labs: [] });
  useEffect(() => setS(read(course)), [course]);
  const save = useCallback(
    (fn: (s: Store) => Store) =>
      setS((cur) => {
        const next = fn(cur);
        try {
          localStorage.setItem(key(course), JSON.stringify(next));
        } catch {
          /* ignore */
        }
        return next;
      }),
    [course],
  );
  return {
    done: s.lessons,
    labs: s.labs,
    last: s.last,
    markLesson: (id: string, on = true) =>
      save((x) => ({
        ...x,
        lessons: on ? [...new Set([...x.lessons, id])] : x.lessons.filter((y) => y !== id),
      })),
    markLab: (id: string) => save((x) => ({ ...x, labs: [...new Set([...x.labs, id])] })),
    exam: s.exam,
    /** Record a final-exam attempt (percentage 0–100). */
    recordExam: (pct: number, passed: boolean, name?: string) =>
      save((x) => {
        const prev = x.exam ?? { best: 0, attempts: 0 };
        return {
          ...x,
          exam: {
            best: Math.max(prev.best, pct),
            attempts: prev.attempts + 1,
            ...(passed || prev.passedAt
              ? { passedAt: prev.passedAt ?? new Date().toLocaleDateString("en-CA") }
              : {}),
            ...((name ?? prev.name) ? { name: name ?? prev.name } : {}),
          },
        };
      }),
    setLast: (id: string) => save((x) => (x.last === id ? x : { ...x, last: id })),
    reset: () => save((x) => ({ lessons: [], labs: [], ...(x.exam ? { exam: x.exam } : {}) })),
  };
}

/** Read-only summary for cards and course pages. */
export function readLearnSummary(course: string) {
  if (typeof window === "undefined") return { lessons: 0, last: undefined as string | undefined };
  const s = read(course);
  return { lessons: s.lessons.length, last: s.last };
}
