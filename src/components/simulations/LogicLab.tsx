import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { gate, GATES, type Gate } from "@/lib/sim-models";
import { cn } from "@/lib/utils";
import type { BuiltinProps, Goal } from "./types";

export { LOGIC_GOALS } from "./goals";

const DESC: Record<Gate, [string, string]> = {
  AND: ["Inatoa 1 pale tu pembejeo ZOTE ni 1.", "Outputs 1 only when ALL inputs are 1."],
  OR: ["Inatoa 1 ikiwa angalau pembejeo moja ni 1.", "Outputs 1 when at least one input is 1."],
  NOT: ["Inageuza pembejeo: 0 → 1, 1 → 0.", "Inverts the input: 0 → 1, 1 → 0."],
  NAND: [
    "Kinyume cha AND. Inaweza kujenga mlango mwingine wowote.",
    "The opposite of AND. It can build any other gate.",
  ],
  NOR: ["Kinyume cha OR.", "The opposite of OR."],
  XOR: ["Inatoa 1 pembejeo zikiwa TOFAUTI.", "Outputs 1 when the inputs DIFFER."],
  XNOR: ["Inatoa 1 pembejeo zikiwa SAWA.", "Outputs 1 when the inputs are EQUAL."],
};

export function LogicLab({ onGoal }: BuiltinProps) {
  const { t, language } = useI18n();
  const en = language === "en";
  const [mode, setMode] = useState<"gate" | "adder">("gate");
  const [g, setG] = useState<Gate>("AND");
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const [tried, setTried] = useState<Record<string, Set<number>>>({});
  const [opened, setOpened] = useState<Set<Gate>>(new Set(["AND"]));
  const out = gate(g, a, b);
  const row = (a ? 2 : 0) + (b ? 1 : 0);
  const sum = a !== b;
  const carry = a && b;

  useEffect(() => {
    if (mode !== "gate") return;
    setTried((prev) => {
      const s = new Set(prev[g] ?? []);
      s.add(g === "NOT" ? (a ? 1 : 0) : row);
      return { ...prev, [g]: s };
    });
  }, [g, a, b, row, mode]);
  useEffect(() => {
    if ((tried["AND"]?.size ?? 0) >= 4) onGoal("and-all");
    if (opened.size === GATES.length) onGoal("all-gates");
    if (mode === "gate" && g === "XOR" && out) onGoal("xor-diff");
    if (mode === "adder" && carry) onGoal("half-adder");
  }, [tried, opened, g, out, mode, carry, onGoal]);

  const pick = (x: Gate) => {
    setG(x);
    setOpened((o) => new Set(o).add(x));
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section className="self-start overflow-hidden rounded-3xl border border-border bg-card shadow-card">
        <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3">
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1 text-sm font-semibold">
            {(["gate", "adder"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={cn(
                  "rounded-lg px-3 py-1.5",
                  mode === m ? "bg-card shadow-sm" : "text-muted-foreground",
                )}
              >
                {m === "gate" ? t("Milango") : "Half adder"}
              </button>
            ))}
          </div>
          {mode === "gate" && (
            <div className="no-scrollbar flex gap-1 overflow-x-auto">
              {GATES.map((x) => (
                <button
                  key={x}
                  type="button"
                  onClick={() => pick(x)}
                  className={cn(
                    "shrink-0 rounded-lg px-3 py-1.5 font-mono text-sm font-bold ring-1",
                    g === x
                      ? "bg-ink text-ink-foreground ring-ink"
                      : "ring-border hover:ring-primary",
                  )}
                >
                  {x}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="relative bg-[radial-gradient(circle,rgba(120,120,120,0.12)_1px,transparent_1px)] p-4 [background-size:18px_18px]">
          <svg
            viewBox="0 0 640 300"
            className="block h-auto w-full"
            role="img"
            aria-label={t("Mchoro wa mlango wa logic")}
          >
            <InputSwitch
              x={70}
              y={mode === "adder" ? 100 : g === "NOT" ? 150 : 100}
              label="A"
              on={a}
              onClick={() => setA((v) => !v)}
            />
            {(mode === "adder" || g !== "NOT") && (
              <InputSwitch x={70} y={200} label="B" on={b} onClick={() => setB((v) => !v)} />
            )}
            {mode === "gate" ? (
              <>
                <WireL d={g === "NOT" ? "M110 150 H250" : "M110 100 H200 V130 H250"} on={a} />
                {g !== "NOT" && <WireL d="M110 200 H200 V170 H250" on={b} />}
                <WireL d="M330 150 H500" on={out} />
                <GateShape x={250} y={150} g={g} />
                <OutputLed x={530} y={150} on={out} label="Q" />
              </>
            ) : (
              <>
                <WireL d="M110 100 H180 V80 H250" on={a} />
                <WireL d="M180 100 V210 H250" on={a} />
                <WireL d="M110 200 H160 V110 H250" on={b} />
                <WireL d="M160 200 V240 H250" on={b} />
                <WireL d="M300 95 H500" on={sum} />
                <WireL d="M300 225 H500" on={carry} />
                <GateShape x={250} y={95} g="XOR" small />
                <GateShape x={250} y={225} g="AND" small />
                <OutputLed x={530} y={95} on={sum} label="S" />
                <OutputLed x={530} y={225} on={carry} label="C" />
              </>
            )}
          </svg>
          {mode === "adder" && (
            <p className="absolute bottom-4 left-4 rounded-xl bg-ink px-4 py-2 font-mono text-sm text-ink-foreground">
              {a ? 1 : 0} + {b ? 1 : 0} = {carry ? 1 : 0}
              {sum ? 1 : 0}
              <span className="ml-2 opacity-60">({(a ? 1 : 0) + (b ? 1 : 0)})</span>
            </p>
          )}
        </div>
        <p className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
          {mode === "gate"
            ? DESC[g][en ? 1 : 0]
            : t(
                "Half adder inajumlisha bit mbili: XOR inatoa jumla (S) na AND inatoa kubeba (C).",
              )}{" "}
          {t("Bonyeza swichi A na B kubadilisha pembejeo.")}
        </p>
      </section>
      <aside className="rounded-2xl border border-border bg-card p-4 shadow-card">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {t("Jedwali la ukweli")} · {mode === "gate" ? g : "Half adder"}
        </p>
        <table className="w-full text-center font-mono text-sm">
          <thead className="text-xs text-muted-foreground">
            <tr>
              <th className="py-2">A</th>
              {(mode === "adder" || g !== "NOT") && <th>B</th>}
              {mode === "gate" ? (
                <th>Q</th>
              ) : (
                <>
                  <th>S</th>
                  <th>C</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {(mode === "gate" && g === "NOT" ? [0, 1] : [0, 1, 2, 3]).map((r) => {
              const ra = mode === "gate" && g === "NOT" ? r === 1 : r >= 2;
              const rb = r % 2 === 1;
              const current = mode === "gate" && g === "NOT" ? ra === a : ra === a && rb === b;
              const seen = mode === "gate" && tried[g]?.has(r);
              return (
                <tr
                  key={r}
                  className={cn("border-t border-border", current && "bg-primary/10 font-bold")}
                >
                  <td className="py-2">{ra ? 1 : 0}</td>
                  {(mode === "adder" || g !== "NOT") && <td>{rb ? 1 : 0}</td>}
                  {mode === "gate" ? (
                    <td className={gate(g, ra, rb) ? "text-emerald-600 dark:text-emerald-400" : ""}>
                      {gate(g, ra, rb) ? 1 : 0}
                      {seen && <span className="ml-1 text-[10px] text-primary">✓</span>}
                    </td>
                  ) : (
                    <>
                      <td>{ra !== rb ? 1 : 0}</td>
                      <td>{ra && rb ? 1 : 0}</td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
        {mode === "gate" && (
          <p className="mt-3 text-xs text-muted-foreground">
            ✓ = {t("mchanganyiko uliojaribu")} ({tried[g]?.size ?? 0}/{g === "NOT" ? 2 : 4})
          </p>
        )}
      </aside>
    </div>
  );
}

function InputSwitch({
  x,
  y,
  label,
  on,
  onClick,
}: {
  x: number;
  y: number;
  label: string;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <g
      className="cursor-pointer"
      onClick={onClick}
      role="button"
      aria-label={`${label} ${on ? 1 : 0}`}
    >
      <rect
        x={x - 44}
        y={y - 22}
        width={84}
        height={44}
        rx={22}
        fill={on ? "#16a34a" : "#64748b"}
      />
      <circle cx={on ? x + 18 : x - 22} cy={y} r={17} fill="white" />
      <text x={x - 70} y={y + 5} className="fill-foreground text-[16px] font-bold">
        {label}
      </text>
      <text x={on ? x - 30 : x + 6} y={y + 5} className="fill-white text-[14px] font-bold">
        {on ? 1 : 0}
      </text>
    </g>
  );
}

function WireL({ d, on }: { d: string; on: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={on ? "#22c55e" : "#94a3b8"}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  );
}

function OutputLed({ x, y, on, label }: { x: number; y: number; on: boolean; label: string }) {
  return (
    <g>
      {on && (
        <circle
          cx={x}
          cy={y}
          r={30}
          fill="#22c55e"
          opacity={0.25}
          style={{ filter: "blur(6px)" }}
        />
      )}
      <circle
        cx={x}
        cy={y}
        r={18}
        fill={on ? "#22c55e" : "#334155"}
        stroke={on ? "#15803d" : "#1e293b"}
        strokeWidth={3}
      />
      <text x={x + 28} y={y + 5} className="fill-foreground text-[15px] font-bold">
        {label} = {on ? 1 : 0}
      </text>
    </g>
  );
}

function GateShape({ x, y, g, small }: { x: number; y: number; g: Gate; small?: boolean }) {
  const s = small ? 0.75 : 1;
  const base = g.replace(/^N(?=AND|OR)/, "").replace("XNOR", "XOR") as "AND" | "OR" | "XOR" | "NOT";
  const bubble = g === "NAND" || g === "NOR" || g === "XNOR" || g === "NOT";
  const body =
    base === "AND"
      ? "M0 -45 H60 A45 45 0 0 1 60 45 H0 Z"
      : base === "NOT"
        ? "M0 -40 L80 0 L0 40 Z"
        : "M0 -45 Q40 -45 105 0 Q40 45 0 45 Q22 0 0 -45 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {base === "XOR" && (
        <path
          d="M-12 -45 Q10 0 -12 45"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          className="text-foreground"
        />
      )}
      <path d={body} className="fill-card text-foreground" stroke="currentColor" strokeWidth={3} />
      {bubble && (
        <circle
          cx={base === "NOT" ? 88 : base === "AND" ? 113 : 113}
          cy={0}
          r={8}
          className="fill-card text-foreground"
          stroke="currentColor"
          strokeWidth={3}
        />
      )}
      <text
        x={base === "NOT" ? 14 : 22}
        y={6}
        className="fill-foreground font-mono text-[16px] font-bold"
      >
        {g}
      </text>
    </g>
  );
}
