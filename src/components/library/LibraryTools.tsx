import { useMemo, useState, type ReactNode } from "react";
import {
  BatteryCharging,
  Binary,
  Calculator,
  CircuitBoard,
  Lightbulb,
  Network,
  Sigma,
  SplitSquareVertical,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  BAND_COLOURS,
  batteryBackup,
  convertBase,
  evaluate,
  ledResistor,
  nextE12,
  rcTime,
  resistorValue,
  solveOhm,
  subnet,
  voltageDivider,
  withPrefix,
  type BandColour,
  type ToolId,
} from "@/lib/library-tools";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/ui/nice-select";

export const TOOL_META: Record<ToolId, { title: string; text: string; icon: LucideIcon }> = {
  calculator: {
    title: "Kikokotoo cha kisayansi",
    text: "Hesabu, sin/cos/tan, mizizi, log na asilimia.",
    icon: Calculator,
  },
  ohm: {
    title: "Sheria ya Ohm na nguvu",
    text: "Weka thamani mbili kati ya V, I, R, P upate nyingine.",
    icon: Sigma,
  },
  resistor: {
    title: "Rangi za resistor",
    text: "Chagua rangi za mistari upate thamani ya resistor.",
    icon: CircuitBoard,
  },
  divider: {
    title: "Voltage divider",
    text: "Voltage ya kutoka kwenye resistor mbili.",
    icon: SplitSquareVertical,
  },
  led: { title: "Resistor ya LED", text: "Resistor sahihi ya kulinda LED yako.", icon: Lightbulb },
  rc: { title: "RC time constant", text: "τ, muda wa kujaa na frequency ya cut-off.", icon: Timer },
  battery: {
    title: "Muda wa betri",
    text: "Betri itadumu saa ngapi kwa mzigo fulani.",
    icon: BatteryCharging,
  },
  subnet: {
    title: "Kikokotoo cha subnet",
    text: "Network, broadcast, mask na idadi ya hosts.",
    icon: Network,
  },
  bases: {
    title: "Binary / Hex / Decimal",
    text: "Badilisha namba kati ya mifumo ya namba.",
    icon: Binary,
  },
};

const field =
  "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm tabular-nums transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

function num(v: string): number | undefined {
  if (v.trim() === "") return undefined;
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) ? n : undefined;
}

function Input({
  label,
  value,
  onChange,
  unit,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  unit?: string;
  placeholder?: string;
}) {
  return (
    <label className="grid gap-1 text-xs font-medium text-muted-foreground">
      {label}
      <span className="relative">
        <input
          className={cn(field, unit && "pr-12")}
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
        {unit && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
            {unit}
          </span>
        )}
      </span>
    </label>
  );
}

function Result({ items }: { items: { label: string; value: string; strong?: boolean }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-2 rounded-2xl bg-primary/5 p-3 ring-1 ring-primary/20">
      {items.map((it) => (
        <div key={it.label} className="min-w-0">
          <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{it.label}</dt>
          <dd
            className={cn(
              "truncate tabular-nums",
              it.strong ? "font-display text-lg font-bold text-primary" : "font-semibold",
            )}
          >
            {it.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ToolCard({ id, children }: { id: ToolId; children: ReactNode }) {
  const { t } = useI18n();
  const meta = TOOL_META[id];
  return (
    <section
      id={`tool-${id}`}
      className="card-lift relative flex h-full scroll-mt-40 flex-col rounded-3xl border border-border bg-card p-5 shadow-card"
    >
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary to-[#0f5b4a] text-primary-foreground shadow-md">
          <meta.icon className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <h3 className="font-display font-semibold">{t(meta.title)}</h3>
          <p className="text-xs text-muted-foreground">{t(meta.text)}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3">{children}</div>
    </section>
  );
}

function ScientificCalculator() {
  const { t } = useI18n();
  const [expr, setExpr] = useState("");
  const [deg, setDeg] = useState(true);
  const [history, setHistory] = useState<{ e: string; r: string }[]>([]);
  const preview = useMemo(() => {
    if (!expr.trim()) return "";
    try {
      return String(Number(evaluate(expr, deg).toPrecision(12)));
    } catch {
      return "";
    }
  }, [expr, deg]);
  const keys = [
    "7",
    "8",
    "9",
    "÷",
    "sin(",
    "4",
    "5",
    "6",
    "×",
    "cos(",
    "1",
    "2",
    "3",
    "−",
    "tan(",
    "0",
    ".",
    "^",
    "+",
    "sqrt(",
    "(",
    ")",
    "π",
    "%",
    "log(",
  ];
  function equals() {
    try {
      const r = String(Number(evaluate(expr, deg).toPrecision(12)));
      setHistory((h) => [{ e: expr, r }, ...h].slice(0, 4));
      setExpr(r);
    } catch {
      setHistory((h) => [{ e: expr, r: t("Kosa") }, ...h].slice(0, 4));
    }
  }
  return (
    <>
      <div className="rounded-2xl bg-ink p-3 text-ink-foreground">
        <input
          aria-label={t("Hesabu")}
          className="w-full bg-transparent text-right font-mono text-lg outline-none placeholder:text-ink-foreground/40"
          value={expr}
          placeholder="2 + 3 × 4"
          onChange={(e) => setExpr(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && equals()}
        />
        <p className="h-6 text-right font-mono text-sm text-primary">{preview && `= ${preview}`}</p>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setExpr((x) => x + k)}
            className="h-10 rounded-lg bg-secondary text-sm font-medium transition-colors hover:bg-primary/15 active:scale-95"
          >
            {k.length > 1 ? k.replace("(", "") : k}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setExpr("")}
          className="h-10 rounded-lg bg-destructive/10 text-sm font-semibold text-destructive"
        >
          C
        </button>
        <button
          type="button"
          onClick={() => setExpr((x) => x.slice(0, -1))}
          className="h-10 rounded-lg bg-secondary text-sm"
        >
          ⌫
        </button>
        <button
          type="button"
          onClick={() => setDeg((d) => !d)}
          className="h-10 rounded-lg bg-secondary text-xs font-semibold"
        >
          {deg ? "DEG" : "RAD"}
        </button>
        <button
          type="button"
          onClick={equals}
          className="col-span-2 h-10 rounded-lg bg-primary text-base font-bold text-primary-foreground"
        >
          =
        </button>
      </div>
      {history.length > 0 && (
        <ul className="space-y-0.5 text-right font-mono text-xs text-muted-foreground">
          {history.map((h, i) => (
            <li key={i}>
              {h.e} = <span className="text-foreground">{h.r}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function OhmTool() {
  const { t } = useI18n();
  const [v, setV] = useState("12");
  const [i, setI] = useState("");
  const [r, setR] = useState("220");
  const [p, setP] = useState("");
  const res = solveOhm({ v: num(v), i: num(i), r: num(r), p: num(p) });
  const filled = [v, i, r, p].filter((x) => x.trim() !== "").length;
  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        <Input label={t("Voltage (V)")} value={v} onChange={setV} unit="V" />
        <Input label={t("Mkondo (I)")} value={i} onChange={setI} unit="A" />
        <Input label={t("Upinzani (R)")} value={r} onChange={setR} unit="Ω" />
        <Input label={t("Nguvu (P)")} value={p} onChange={setP} unit="W" />
      </div>
      {filled > 2 && (
        <p className="text-xs text-amber-600">{t("Jaza thamani mbili tu; acha nyingine wazi.")}</p>
      )}
      {res ? (
        <Result
          items={[
            { label: "V", value: withPrefix(res.v, "V"), strong: true },
            { label: "I", value: withPrefix(res.i, "A"), strong: true },
            { label: "R", value: withPrefix(res.r, "Ω") },
            { label: "P", value: withPrefix(res.p, "W") },
          ]}
        />
      ) : (
        <p className="text-sm text-muted-foreground">{t("Weka thamani mbili kuona jibu.")}</p>
      )}
    </>
  );
}

function BandPicker({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: BandColour;
  onChange: (b: BandColour) => void;
  options: readonly BandColour[];
}) {
  const { language } = useI18n();
  return (
    <label className="grid gap-1 text-xs font-medium text-muted-foreground">
      {label}
      <NiceSelect
        className={field}
        value={value.key}
        onChange={(e) => onChange(options.find((o) => o.key === e.target.value)!)}
      >
        {options.map((o) => (
          <option key={o.key} value={o.key} data-swatch={o.hex}>
            {language === "en" ? o.en : o.sw}
          </option>
        ))}
      </NiceSelect>
    </label>
  );
}

function ResistorTool() {
  const { t } = useI18n();
  const digits = BAND_COLOURS.filter((b) => "digit" in b);
  const mults = BAND_COLOURS;
  const tols = BAND_COLOURS.filter((b) => "tol" in b);
  const find = (k: string) => BAND_COLOURS.find((b) => b.key === k)!;
  const [five, setFive] = useState(false);
  const [b1, setB1] = useState<BandColour>(find("brown"));
  const [b2, setB2] = useState<BandColour>(find("black"));
  const [b3, setB3] = useState<BandColour>(find("black"));
  const [m, setM] = useState<BandColour>(find("red"));
  const [tol, setTol] = useState<BandColour>(find("gold"));
  const res = resistorValue(five ? [b1, b2, b3] : [b1, b2], m, tol);
  const bands = five ? [b1, b2, b3, m, tol] : [b1, b2, m, tol];
  return (
    <>
      <div className="flex items-center justify-center py-2" aria-hidden>
        <span className="h-1 w-8 bg-zinc-400" />
        <span className="relative flex h-10 w-40 items-center justify-around rounded-full bg-[#e8d4a8] px-4 shadow-inner">
          {bands.map((b, i) => (
            <span
              key={i}
              className={cn("h-10 w-2.5 rounded-sm", i === bands.length - 1 && "ml-3")}
              style={{ background: b.hex, boxShadow: "inset 0 0 0 1px rgba(0,0,0,.15)" }}
            />
          ))}
        </span>
        <span className="h-1 w-8 bg-zinc-400" />
      </div>
      <div className="flex gap-2 text-xs">
        {[false, true].map((f) => (
          <button
            key={String(f)}
            type="button"
            onClick={() => setFive(f)}
            className={cn(
              "rounded-full border px-3 py-1",
              five === f ? "border-primary bg-primary text-primary-foreground" : "border-border",
            )}
          >
            {f ? t("Mistari 5") : t("Mistari 4")}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <BandPicker label={t("Mstari 1")} value={b1} onChange={setB1} options={digits} />
        <BandPicker label={t("Mstari 2")} value={b2} onChange={setB2} options={digits} />
        {five && <BandPicker label={t("Mstari 3")} value={b3} onChange={setB3} options={digits} />}
        <BandPicker label={t("Kizidishi")} value={m} onChange={setM} options={mults} />
        <BandPicker label={t("Usahihi")} value={tol} onChange={setTol} options={tols} />
      </div>
      {res && (
        <Result
          items={[
            { label: t("Thamani"), value: withPrefix(res.ohms, "Ω"), strong: true },
            { label: t("Usahihi"), value: res.tolerance !== null ? `± ${res.tolerance}%` : "—" },
          ]}
        />
      )}
    </>
  );
}

function DividerTool() {
  const { t } = useI18n();
  const [vin, setVin] = useState("12");
  const [r1, setR1] = useState("10000");
  const [r2, setR2] = useState("4700");
  const a = num(vin),
    b = num(r1),
    c = num(r2);
  const out =
    a !== undefined && b !== undefined && c !== undefined && b + c > 0
      ? voltageDivider(a, b, c)
      : undefined;
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        <Input label="Vin" value={vin} onChange={setVin} unit="V" />
        <Input label="R1" value={r1} onChange={setR1} unit="Ω" />
        <Input label="R2" value={r2} onChange={setR2} unit="Ω" />
      </div>
      {out !== undefined && (
        <Result
          items={[
            { label: "Vout", value: withPrefix(out, "V"), strong: true },
            { label: t("Mkondo"), value: withPrefix(a! / (b! + c!), "A") },
          ]}
        />
      )}
      <p className="text-xs text-muted-foreground">Vout = Vin × R2 ÷ (R1 + R2)</p>
    </>
  );
}

function LedTool() {
  const { t } = useI18n();
  const [vs, setVs] = useState("5");
  const [vf, setVf] = useState("2");
  const [ma, setMa] = useState("20");
  const a = num(vs),
    b = num(vf),
    c = num(ma);
  const ok = a !== undefined && b !== undefined && c !== undefined && a > b && c > 0;
  const res = ok ? ledResistor(a!, b!, c!) : null;
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        <Input label={t("Supply")} value={vs} onChange={setVs} unit="V" />
        <Input label={t("LED (Vf)")} value={vf} onChange={setVf} unit="V" />
        <Input label={t("Mkondo")} value={ma} onChange={setMa} unit="mA" />
      </div>
      <p className="text-xs text-muted-foreground">
        {t("Vf ya kawaida: nyekundu ~2 V, kijani/bluu/nyeupe ~3 V.")}
      </p>
      {res ? (
        <Result
          items={[
            { label: t("Resistor"), value: withPrefix(res.r, "Ω") },
            { label: t("Tumia (E12)"), value: withPrefix(nextE12(res.r), "Ω"), strong: true },
            { label: t("Nguvu ya resistor"), value: withPrefix(res.power, "W") },
          ]}
        />
      ) : (
        <p className="text-sm text-amber-600">{t("Supply lazima iwe kubwa kuliko Vf ya LED.")}</p>
      )}
    </>
  );
}

function RcTool() {
  const { t } = useI18n();
  const [r, setR] = useState("10000");
  const [c, setC] = useState("100");
  const [unit, setUnit] = useState<"uF" | "nF">("uF");
  const a = num(r),
    b = num(c);
  const res = a && b ? rcTime(a, b * (unit === "uF" ? 1e-6 : 1e-9)) : null;
  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        <Input label="R" value={r} onChange={setR} unit="Ω" />
        <div className="grid grid-cols-[1fr_auto] items-end gap-1">
          <Input label="C" value={c} onChange={setC} />
          <NiceSelect
            aria-label={t("Kipimo")}
            className={cn(field, "w-20")}
            value={unit}
            onChange={(e) => setUnit(e.target.value as "uF" | "nF")}
          >
            <option value="uF">µF</option>
            <option value="nF">nF</option>
          </NiceSelect>
        </div>
      </div>
      {res && (
        <Result
          items={[
            { label: "τ = RC", value: withPrefix(res.tau, "s"), strong: true },
            { label: t("Kujaa ~99% (5τ)"), value: withPrefix(res.full, "s") },
            { label: t("Cut-off"), value: withPrefix(res.cutoffHz, "Hz") },
          ]}
        />
      )}
    </>
  );
}

function BatteryTool() {
  const { t } = useI18n();
  const [ah, setAh] = useState("100");
  const [v, setV] = useState("12");
  const [w, setW] = useState("60");
  const [dod, setDod] = useState("50");
  const [eff, setEff] = useState("90");
  const vals = [ah, v, w, dod, eff].map(num);
  const ok = vals.every((x) => x !== undefined && x > 0);
  const res = ok ? batteryBackup(vals[0]!, vals[1]!, vals[2]!, vals[3]!, vals[4]!) : null;
  return (
    <>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <Input label={t("Uwezo")} value={ah} onChange={setAh} unit="Ah" />
        <Input label={t("Voltage")} value={v} onChange={setV} unit="V" />
        <Input label={t("Mzigo")} value={w} onChange={setW} unit="W" />
        <Input label={t("DoD")} value={dod} onChange={setDod} unit="%" />
        <Input label={t("Ufanisi wa inverter")} value={eff} onChange={setEff} unit="%" />
      </div>
      <p className="text-xs text-muted-foreground">
        {t("DoD: betri ya lead-acid ~50%, lithium ~80–90%.")}
      </p>
      {res && (
        <Result
          items={[
            {
              label: t("Muda"),
              value: `${Number(res.hours.toFixed(1))} ${t("saa")}`,
              strong: true,
            },
            { label: t("Nishati inayotumika"), value: withPrefix(res.usableWh, "Wh") },
          ]}
        />
      )}
    </>
  );
}

function SubnetTool() {
  const { t } = useI18n();
  const [ip, setIp] = useState("192.168.1.10");
  const [prefix, setPrefix] = useState("24");
  const res = subnet(ip, Number(prefix));
  return (
    <>
      <div className="grid grid-cols-[1fr_6rem] gap-2">
        <Input label={t("Anwani ya IP")} value={ip} onChange={setIp} />
        <label className="grid gap-1 text-xs font-medium text-muted-foreground">
          CIDR
          <NiceSelect className={field} value={prefix} onChange={(e) => setPrefix(e.target.value)}>
            {Array.from({ length: 25 }, (_, i) => i + 8).map((p) => (
              <option key={p} value={p}>
                /{p}
              </option>
            ))}
          </NiceSelect>
        </label>
      </div>
      {res ? (
        <Result
          items={[
            { label: "Network", value: res.network, strong: true },
            { label: "Mask", value: res.mask },
            { label: "Broadcast", value: res.broadcast },
            { label: t("Hosts"), value: res.hosts.toLocaleString() },
            { label: t("Ya kwanza"), value: res.firstHost },
            { label: t("Ya mwisho"), value: res.lastHost },
          ]}
        />
      ) : (
        <p className="text-sm text-amber-600">{t("Anwani ya IP si sahihi.")}</p>
      )}
    </>
  );
}

function BasesTool() {
  const { t } = useI18n();
  const [value, setValue] = useState("255");
  const [from, setFrom] = useState<2 | 8 | 10 | 16>(10);
  const res = convertBase(value, from);
  return (
    <>
      <div className="grid grid-cols-[1fr_7rem] gap-2">
        <Input label={t("Namba")} value={value} onChange={setValue} />
        <label className="grid gap-1 text-xs font-medium text-muted-foreground">
          {t("Kutoka")}
          <NiceSelect
            className={field}
            value={from}
            onChange={(e) => setFrom(Number(e.target.value) as 2 | 8 | 10 | 16)}
          >
            <option value={2}>Binary</option>
            <option value={8}>Octal</option>
            <option value={10}>Decimal</option>
            <option value={16}>Hex</option>
          </NiceSelect>
        </label>
      </div>
      {res ? (
        <Result
          items={[
            { label: "Decimal", value: res.dec, strong: true },
            { label: "Hex", value: `0x${res.hex}`, strong: true },
            { label: "Binary", value: res.bin },
            { label: "Octal", value: res.oct },
          ]}
        />
      ) : (
        <p className="text-sm text-amber-600">{t("Namba hiyo si sahihi kwa mfumo uliochagua.")}</p>
      )}
    </>
  );
}

const TOOL_BODY: Record<ToolId, () => ReactNode> = {
  calculator: () => <ScientificCalculator />,
  ohm: () => <OhmTool />,
  resistor: () => <ResistorTool />,
  divider: () => <DividerTool />,
  led: () => <LedTool />,
  rc: () => <RcTool />,
  battery: () => <BatteryTool />,
  subnet: () => <SubnetTool />,
  bases: () => <BasesTool />,
};

export function ToolGrid({ tools }: { tools: ToolId[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {tools.map((id) => (
        <li key={id}>
          <ToolCard id={id}>{TOOL_BODY[id]()}</ToolCard>
        </li>
      ))}
    </ul>
  );
}
