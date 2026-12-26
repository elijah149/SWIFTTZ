import { getPart, isSimulated } from "./parts";
import { formatSI } from "./units";
import type { Circuit } from "./model";

export type BomRow = {
  partId: string;
  name: string;
  value: string;
  package: string;
  refs: string[];
  qty: number;
  simulated: boolean;
};

const VALUE_KEYS: [string, string][] = [
  ["r", "Ω"],
  ["c", "F"],
  ["l", "H"],
  ["v", "V"],
];

/** Bill of materials grouped by part type and value; ground, rails and probes are left out. */
export function buildBom(circuit: Circuit): BomRow[] {
  const rows = new Map<string, BomRow>();
  for (const inst of circuit.parts) {
    const def = getPart(inst.partId);
    if (!def || def.model === "GND" || def.model === "RAIL" || def.model === "PROBE") continue;
    const kv = VALUE_KEYS.find(
      ([k]) => def.params.some((p) => p.key === k) && typeof inst.params[k] === "number",
    );
    const value = kv
      ? formatSI(Number(inst.params[kv[0]]), kv[1])
      : def.label
        ? def.label({ ...def.defaults, ...inst.params })
        : "";
    const k = `${def.id}|${value}`;
    const row = rows.get(k) ?? {
      partId: def.id,
      name: def.name,
      value,
      package: def.package ?? "",
      refs: [],
      qty: 0,
      simulated: isSimulated(def),
    };
    row.refs.push(inst.ref);
    row.qty += 1;
    rows.set(k, row);
  }
  return [...rows.values()]
    .map((r) => ({
      ...r,
      refs: r.refs.sort((a, b) => a.localeCompare(b, undefined, { numeric: true })),
    }))
    .sort((a, b) => a.refs[0]!.localeCompare(b.refs[0]!, undefined, { numeric: true }));
}

export function bomCsv(rows: BomRow[]) {
  const esc = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const lines = [["Qty", "Refs", "Part", "Value", "Package"].join(",")];
  for (const r of rows)
    lines.push([String(r.qty), r.refs.join(" "), r.name, r.value, r.package].map(esc).join(","));
  return lines.join("\n");
}
