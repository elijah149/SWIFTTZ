/** Per-learner simulation progress, favourites and history, kept in this browser. */
import { useCallback, useEffect, useState } from "react";

export type SimProgress = { goals: string[]; steps: number[]; notes: string; updatedAt: number };

const pKey = (id: string) => `swift-sim-progress:${id}`;
const FAVS = "swift-sim-favourites";
const RECENT = "swift-sim-recent";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

const empty = (): SimProgress => ({ goals: [], steps: [], notes: "", updatedAt: 0 });

export function readProgress(id: string): SimProgress {
  return { ...empty(), ...read<Partial<SimProgress>>(pKey(id), {}) };
}

export function useSimProgress(id: string) {
  const [p, setP] = useState<SimProgress>(empty);
  useEffect(() => setP(readProgress(id)), [id]);
  const update = useCallback(
    (fn: (cur: SimProgress) => SimProgress) =>
      setP((cur) => {
        const next = { ...fn(cur), updatedAt: Date.now() };
        write(pKey(id), next);
        return next;
      }),
    [id],
  );
  const reachGoal = useCallback(
    (goal: string) =>
      update((c) => (c.goals.includes(goal) ? c : { ...c, goals: [...c.goals, goal] })),
    [update],
  );
  const toggleStep = useCallback(
    (i: number) =>
      update((c) => ({
        ...c,
        steps: c.steps.includes(i) ? c.steps.filter((x) => x !== i) : [...c.steps, i],
      })),
    [update],
  );
  const setNotes = useCallback((notes: string) => update((c) => ({ ...c, notes })), [update]);
  const reset = useCallback(() => update(() => empty()), [update]);
  return { progress: p, reachGoal, toggleStep, setNotes, reset };
}

export function useFavourites() {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => setFavs(read<string[]>(FAVS, [])), []);
  const toggle = useCallback((id: string) => {
    setFavs((cur) => {
      const next = cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur];
      write(FAVS, next);
      return next;
    });
  }, []);
  return { favs, toggle };
}

export function pushRecent(id: string) {
  const cur = read<string[]>(RECENT, []).filter((x) => x !== id);
  write(RECENT, [id, ...cur].slice(0, 8));
}

export function useRecent() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => setIds(read<string[]>(RECENT, [])), []);
  return ids;
}
