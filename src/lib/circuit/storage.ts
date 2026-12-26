import type { Circuit } from "./model";

/** Projects are kept in this browser (localStorage); export/import JSON moves them between devices. */
export type SavedProject = { id: string; name: string; updated: number; circuit: Circuit };

const LIST = "swift-circuit-lab:projects";
const AUTO = "swift-circuit-lab:autosave";

function read<T>(k: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(k);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(k: string, v: unknown) {
  try {
    window.localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}

export const listProjects = () =>
  read<SavedProject[]>(LIST, []).sort((a, b) => b.updated - a.updated);

export function saveProject(id: string, circuit: Circuit) {
  const list = listProjects().filter((p) => p.id !== id);
  list.unshift({ id, name: circuit.name, updated: Date.now(), circuit });
  return write(LIST, list.slice(0, 50));
}

export function deleteProject(id: string) {
  write(
    LIST,
    listProjects().filter((p) => p.id !== id),
  );
}

export const loadAutosave = () => read<{ id: string; circuit: Circuit } | null>(AUTO, null);
export const autosave = (id: string, circuit: Circuit) => write(AUTO, { id, circuit });

/** Validate an imported file enough that the editor will not crash on it. */
export function parseCircuit(text: string): Circuit | null {
  try {
    const c = JSON.parse(text) as Partial<Circuit>;
    if (c.format !== "swift-circuit" || !Array.isArray(c.parts) || !Array.isArray(c.wires))
      return null;
    return {
      format: "swift-circuit",
      version: 1,
      name: typeof c.name === "string" ? c.name : "Saketi",
      parts: c.parts.filter(
        (p) => p && typeof p.partId === "string" && Number.isFinite(p.x) && Number.isFinite(p.y),
      ),
      wires: c.wires.filter((w) => w && Array.isArray(w.points) && w.points.length >= 2),
      analysis:
        c.analysis && (c.analysis.type === "op" || c.analysis.type === "tran")
          ? c.analysis
          : { type: "op" },
    };
  } catch {
    return null;
  }
}
