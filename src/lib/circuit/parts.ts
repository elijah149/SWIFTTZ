/**
 * SWIFT CIRCUIT LAB — component library.
 *
 * Every part has: a unique id, name, category, schematic symbol ("kind"), pin
 * definitions, editable parameters and a simulation model. Parts whose model is
 * "none" are drawn and counted in the BOM but do not take part in the analog
 * simulation (their pins are high-impedance) — the UI says so.
 */
import { LED_COLORS, buildCatalog } from "./catalog";
import { buildCatalogXL } from "./catalog-xl";

export type SymbolKind =
  | "res"
  | "cap"
  | "capPol"
  | "ind"
  | "diode"
  | "led"
  | "zener"
  | "schottky"
  | "photodiode"
  | "tvs"
  | "fuse"
  | "lamp"
  | "battery"
  | "cell"
  | "vdc"
  | "vac"
  | "vpulse"
  | "isrc"
  | "solar"
  | "switch"
  | "button"
  | "spdt"
  | "meterV"
  | "meterA"
  | "buzzer"
  | "speaker"
  | "motor"
  | "ntc"
  | "ldr"
  | "varistor"
  | "crystal"
  | "pot"
  | "gnd"
  | "rail"
  | "probe"
  | "npn"
  | "pnp"
  | "nmos"
  | "pmos"
  | "opamp"
  | "gate2"
  | "gate1"
  | "xfmr"
  | "bridge"
  | "reg"
  | "ic";

export type ModelType =
  | "R"
  | "C"
  | "L"
  | "V"
  | "VAC"
  | "VPULSE"
  | "I"
  | "D"
  | "SW"
  | "SPDT"
  | "POT"
  | "NPN"
  | "PNP"
  | "NMOS"
  | "PMOS"
  | "OPAMP"
  | "GATE"
  | "METER_V"
  | "METER_A"
  | "LAMP"
  | "RL"
  | "BRIDGE"
  | "REG"
  | "XFMR"
  | "NTC"
  | "LDR"
  | "SOLAR"
  | "MCU"
  | "GND"
  | "RAIL"
  | "PROBE"
  | "none";

export type ParamDef = {
  key: string;
  label: string;
  unit?: string;
  type: "number" | "select" | "bool";
  options?: { value: string; label: string }[];
  min?: number;
  max?: number;
  /** For sliders shown during simulation (pot position, light level, temperature). */
  live?: boolean;
};

export type PinDef = { name: string; x: number; y: number };

export type PartDef = {
  id: string;
  name: string;
  category: CategoryId;
  kind: SymbolKind;
  model: ModelType;
  ref: string;
  pins: PinDef[];
  params: ParamDef[];
  defaults: Record<string, number | string | boolean>;
  description: string;
  /** English description (catalogue parts); falls back to the i18n dictionary. */
  en?: string;
  package?: string;
  keywords?: string;
  /** Text shown on the symbol (value or part number). */
  label?: (p: Record<string, number | string | boolean>) => string;
  /** IC box size, for kind "ic". */
  box?: { w: number; h: number; title: string };
};

export type CategoryId =
  | "power"
  | "resistors"
  | "capacitors"
  | "magnetics"
  | "diodes"
  | "leds"
  | "bjt"
  | "mosfet"
  | "opamps"
  | "regulators"
  | "timers"
  | "gates"
  | "logic-ic"
  | "mcu"
  | "sensors"
  | "displays"
  | "actuators"
  | "drivers"
  | "comms"
  | "switches"
  | "connectors"
  | "instruments";

export const CATEGORIES: { id: CategoryId; name: string; en: string }[] = [
  { id: "power", name: "Vyanzo vya nguvu", en: "Power sources" },
  { id: "instruments", name: "Vifaa vya kupima", en: "Instruments" },
  { id: "resistors", name: "Resistors", en: "Resistors" },
  { id: "capacitors", name: "Capacitors", en: "Capacitors" },
  { id: "magnetics", name: "Inductors na transformer", en: "Inductors & magnetics" },
  { id: "diodes", name: "Diodes", en: "Diodes" },
  { id: "leds", name: "LED na taa", en: "LEDs & lamps" },
  { id: "bjt", name: "Transistors (BJT)", en: "Transistors (BJT)" },
  { id: "mosfet", name: "MOSFETs", en: "MOSFETs" },
  { id: "opamps", name: "Op-amps na comparators", en: "Op-amps & comparators" },
  { id: "regulators", name: "Voltage regulators", en: "Voltage regulators" },
  { id: "gates", name: "Logic gates", en: "Logic gates" },
  { id: "logic-ic", name: "Logic ICs", en: "Logic ICs" },
  { id: "timers", name: "Timers na oscillators", en: "Timers & oscillators" },
  { id: "mcu", name: "Microcontrollers na bodi", en: "Microcontrollers & boards" },
  { id: "sensors", name: "Sensors", en: "Sensors" },
  { id: "displays", name: "Displays", en: "Displays" },
  { id: "actuators", name: "Motors na actuators", en: "Motors & actuators" },
  { id: "drivers", name: "Drivers na interface ICs", en: "Drivers & interface ICs" },
  { id: "comms", name: "Moduli za mawasiliano", en: "Communication modules" },
  { id: "switches", name: "Swichi na input", en: "Switches & input" },
  { id: "connectors", name: "Connectors", en: "Connectors" },
];

/* ----------------------------- pin layouts ----------------------------- */

const TWO: PinDef[] = [
  { name: "1", x: -40, y: 0 },
  { name: "2", x: 40, y: 0 },
];
const POLAR = (a: string, b: string): PinDef[] => [
  { name: a, x: -40, y: 0 },
  { name: b, x: 40, y: 0 },
];
const BJT: PinDef[] = [
  { name: "B", x: -40, y: 0 },
  { name: "C", x: 20, y: -40 },
  { name: "E", x: 20, y: 40 },
];
const FET: PinDef[] = [
  { name: "G", x: -40, y: 0 },
  { name: "D", x: 20, y: -40 },
  { name: "S", x: 20, y: 40 },
];
const OPAMP: PinDef[] = [
  { name: "IN-", x: -50, y: -20 },
  { name: "IN+", x: -50, y: 20 },
  { name: "OUT", x: 60, y: 0 },
  { name: "V+", x: 0, y: -40 },
  { name: "V-", x: 0, y: 40 },
];
const GATE2: PinDef[] = [
  { name: "A", x: -50, y: -20 },
  { name: "B", x: -50, y: 20 },
  { name: "Y", x: 60, y: 0 },
];
const GATE1: PinDef[] = [
  { name: "A", x: -50, y: 0 },
  { name: "Y", x: 60, y: 0 },
];

/**
 * Pins for an IC/module box: left names top→bottom, then right names top→bottom.
 * Pins sit 20 px outside the box on a 20 px pitch.
 */
function boxPins(left: string[], right: string[], w = 100) {
  w = Math.ceil(w / 20) * 20; // keeps pins on the 10 px grid
  const rows = Math.max(left.length, right.length, 2);
  const h = rows * 20 + 20;
  const top = -((rows - 1) * 20) / 2;
  const snap = (v: number) => Math.round(v / 10) * 10;
  const pins: PinDef[] = [
    ...left.map((name, i) => ({ name, x: -(w / 2 + 20), y: snap(top + i * 20) })),
    ...right.map((name, i) => ({ name, x: w / 2 + 20, y: snap(top + i * 20) })),
  ];
  return { pins, box: { w, h } };
}

/* ------------------------------ param sets ----------------------------- */

const P = {
  r: { key: "r", label: "Upinzani", unit: "Ω", type: "number", min: 1e-3 } as ParamDef,
  c: { key: "c", label: "Capacitance", unit: "F", type: "number", min: 1e-15 } as ParamDef,
  l: { key: "l", label: "Inductance", unit: "H", type: "number", min: 1e-12 } as ParamDef,
  v: { key: "v", label: "Voltage", unit: "V", type: "number" } as ParamDef,
  i: { key: "i", label: "Current", unit: "A", type: "number" } as ParamDef,
  amp: { key: "amp", label: "Amplitude (peak)", unit: "V", type: "number" } as ParamDef,
  freq: { key: "freq", label: "Frequency", unit: "Hz", type: "number", min: 1e-3 } as ParamDef,
  offset: { key: "offset", label: "Offset", unit: "V", type: "number" } as ParamDef,
  duty: {
    key: "duty",
    label: "Duty cycle",
    unit: "%",
    type: "number",
    min: 1,
    max: 99,
  } as ParamDef,
  vf: {
    key: "vf",
    label: "Forward voltage @10mA",
    unit: "V",
    type: "number",
    min: 0.1,
  } as ParamDef,
  bv: { key: "bv", label: "Zener voltage", unit: "V", type: "number", min: 0.5 } as ParamDef,
  closed: { key: "closed", label: "Imefungwa (ON)", type: "bool", live: true } as ParamDef,
  pos: {
    key: "pos",
    label: "Wiper position",
    unit: "%",
    type: "number",
    min: 0,
    max: 100,
    live: true,
  } as ParamDef,
  beta: { key: "beta", label: "Gain (hFE/β)", type: "number", min: 1 } as ParamDef,
  vth: { key: "vth", label: "Threshold Vth", unit: "V", type: "number" } as ParamDef,
  k: { key: "k", label: "Transconductance K", unit: "A/V²", type: "number", min: 1e-6 } as ParamDef,
  gain: { key: "gain", label: "Open-loop gain", type: "number", min: 10 } as ParamDef,
  vout: { key: "vout", label: "Output voltage", unit: "V", type: "number", min: 0.5 } as ParamDef,
  drop: { key: "drop", label: "Dropout", unit: "V", type: "number", min: 0 } as ParamDef,
  ratio: { key: "ratio", label: "Turns ratio (Np:Ns)", type: "number", min: 0.01 } as ParamDef,
  temp: {
    key: "temp",
    label: "Joto",
    unit: "°C",
    type: "number",
    min: -40,
    max: 150,
    live: true,
  } as ParamDef,
  lux: {
    key: "lux",
    label: "Mwanga",
    unit: "lux",
    type: "number",
    min: 0,
    max: 100000,
    live: true,
  } as ParamDef,
  sun: {
    key: "sun",
    label: "Jua",
    unit: "%",
    type: "number",
    min: 0,
    max: 100,
    live: true,
  } as ParamDef,
  posA: { key: "pos", label: "Position A", type: "bool", live: true } as ParamDef,
  color: {
    key: "color",
    label: "Rangi ya LED",
    type: "select",
    options: LED_COLORS.map((c) => ({ value: c.hex, label: c.name })),
  } as ParamDef,
  power: { key: "power", label: "Rated power", unit: "W", type: "number", min: 0.01 } as ParamDef,
  ic: { key: "ic", label: "Initial voltage", unit: "V", type: "number" } as ParamDef,
  blink: {
    key: "blink",
    label: "Blink interval",
    unit: "s",
    type: "number",
    min: 0.01,
  } as ParamDef,
  fn: {
    key: "fn",
    label: "Program",
    type: "select",
    options: [
      { value: "blink", label: "Blink LED (D13)" },
      { value: "high", label: "D13 HIGH" },
      { value: "off", label: "Off (pins LOW)" },
    ],
  } as ParamDef,
};

/* ------------------------------- builders ------------------------------ */

type Extra = Partial<Pick<PartDef, "package" | "keywords" | "label">>;
const parts: PartDef[] = [];
const add = (p: PartDef) => {
  parts.push(p);
};

function two(
  id: string,
  name: string,
  category: CategoryId,
  kind: SymbolKind,
  model: ModelType,
  ref: string,
  defaults: PartDef["defaults"],
  params: ParamDef[],
  description: string,
  extra: Extra & { pins?: PinDef[] } = {},
) {
  add({
    id,
    name,
    category,
    kind,
    model,
    ref,
    pins: extra.pins ?? TWO,
    params,
    defaults,
    description,
    ...extra,
  });
}

/** Visual/BOM-only IC or module box. */
function box(
  id: string,
  name: string,
  category: CategoryId,
  ref: string,
  left: string[],
  right: string[],
  description: string,
  extra: Extra & {
    w?: number;
    title?: string;
    model?: ModelType;
    defaults?: PartDef["defaults"];
    params?: ParamDef[];
  } = {},
) {
  const { pins, box: b } = boxPins(left, right, extra.w ?? 100);
  add({
    id,
    name,
    category,
    kind: "ic",
    model: extra.model ?? "none",
    ref,
    pins,
    params: extra.params ?? [],
    defaults: extra.defaults ?? {},
    description,
    box: { ...b, title: extra.title ?? name },
    ...extra,
  });
}

const fmt = (unit: string) => (p: Record<string, number | string | boolean>) => {
  const key = Object.keys(p)[0];
  const v = key ? p[key] : undefined;
  return typeof v === "number" ? `${shortSI(v)}${unit}` : "";
};
function shortSI(v: number) {
  const abs = Math.abs(v);
  const t: [number, string][] = [
    [1e9, "G"],
    [1e6, "M"],
    [1e3, "k"],
    [1, ""],
    [1e-3, "m"],
    [1e-6, "µ"],
    [1e-9, "n"],
    [1e-12, "p"],
  ];
  if (v === 0) return "0";
  const [s, pfx] = t.find(([x]) => abs >= x * 0.9995) ?? t[t.length - 1]!;
  return `${Number((v / s).toPrecision(3))}${pfx}`;
}

/* ================================ POWER ================================ */

const battery = (id: string, name: string, v: number, desc: string, kind: SymbolKind = "battery") =>
  two(id, name, "power", kind, "V", "BT", { v }, [P.v], desc, {
    pins: POLAR("+", "-"),
    label: (p) => `${p["v"]}V`,
    keywords: "battery betri cell",
  });
battery("battery-9v", "Betri 9V (PP3)", 9, "Betri ya 9V kwa miradi midogo na vifaa vya kupima.");
battery("battery-aa", "Betri AA 1.5V", 1.5, "Seli moja ya AA ya alkaline.", "cell");
battery("battery-aaa", "Betri AAA 1.5V", 1.5, "Seli ndogo ya AAA.", "cell");
battery("battery-2aa", "Kishikio cha 2×AA (3V)", 3, "Betri mbili za AA mfululizo.");
battery("battery-4aa", "Kishikio cha 4×AA (6V)", 6, "Betri nne za AA mfululizo.");
battery(
  "coin-cr2032",
  "Coin cell CR2032 3V",
  3,
  "Betri ya sarafu kwa RTC na vifaa vidogo.",
  "cell",
);
battery(
  "li-ion-18650",
  "Li-ion 18650 3.7V",
  3.7,
  "Seli ya lithium inayochajiwa, maarufu kwenye magari ya roboti.",
  "cell",
);
battery("lipo-2s", "LiPo 2S 7.4V", 7.4, "Betri ya LiPo ya seli mbili kwa drones na roboti.");
battery("lead-acid-12v", "Betri ya 12V (lead-acid)", 12, "Betri ya 12V ya mifumo ya jua na UPS.");
two(
  "dc-source",
  "DC Power Supply",
  "power",
  "vdc",
  "V",
  "V",
  { v: 5 },
  [P.v],
  "Chanzo cha DC kinachoweza kubadilishwa voltage.",
  {
    pins: POLAR("+", "-"),
    label: (p) => `${p["v"]}V`,
    keywords: "supply bench psu dc",
  },
);
two(
  "usb-5v",
  "USB 5V supply",
  "power",
  "vdc",
  "V",
  "V",
  { v: 5 },
  [P.v],
  "Chanzo cha 5V kutoka USB au charger ya simu.",
  {
    pins: POLAR("+", "-"),
    label: () => "USB 5V",
  },
);
two(
  "ac-source",
  "AC Source (sine)",
  "power",
  "vac",
  "VAC",
  "V",
  { amp: 12, freq: 50, offset: 0 },
  [P.amp, P.freq, P.offset],
  "Chanzo cha AC cha sine; tumia Transient analysis kuona waveform.",
  {
    pins: POLAR("L", "N"),
    label: (p) => `${p["amp"]}Vp ${p["freq"]}Hz`,
    keywords: "ac sine mains transformer",
  },
);
two(
  "pulse-source",
  "Pulse / Square generator",
  "power",
  "vpulse",
  "VPULSE",
  "V",
  { amp: 5, freq: 1, duty: 50, offset: 0 },
  [P.amp, P.freq, P.duty, P.offset],
  "Wimbi la mraba (square) kati ya 0 na amplitude.",
  {
    pins: POLAR("+", "-"),
    label: (p) => `${p["amp"]}V ${shortSI(Number(p["freq"]))}Hz`,
    keywords: "clock square pwm pulse",
  },
);
two(
  "current-source",
  "Current Source",
  "power",
  "isrc",
  "I",
  "I",
  { i: 0.01 },
  [P.i],
  "Chanzo cha current cha DC (mshale unaonyesha mwelekeo).",
  {
    label: (p) => `${shortSI(Number(p["i"]))}A`,
  },
);
two(
  "solar-6v",
  "Solar panel 6V 1W",
  "power",
  "solar",
  "SOLAR",
  "PV",
  { v: 6, i: 0.17, sun: 100 },
  [P.v, P.i, P.sun],
  "Paneli ndogo ya jua; badilisha kiwango cha jua wakati wa simulation.",
  {
    pins: POLAR("+", "-"),
    label: () => "6V 1W",
    keywords: "solar pv jua",
  },
);
two(
  "solar-12v",
  "Solar panel 18V 20W",
  "power",
  "solar",
  "SOLAR",
  "PV",
  { v: 18, i: 1.1, sun: 100 },
  [P.v, P.i, P.sun],
  "Paneli ya 20W ya kuchaji betri ya 12V.",
  {
    pins: POLAR("+", "-"),
    label: () => "18V 20W",
  },
);
add({
  id: "ground",
  name: "Ground (0V)",
  category: "power",
  kind: "gnd",
  model: "GND",
  ref: "GND",
  pins: [{ name: "GND", x: 0, y: -20 }],
  params: [],
  defaults: {},
  description: "Rejea ya 0V. Kila saketi inahitaji ground moja angalau.",
  keywords: "gnd earth 0v",
});
for (const v of [5, 3.3, 12]) {
  add({
    id: `rail-${String(v).replace(".", "v")}`,
    name: `Rail ya ${v}V (VCC)`,
    category: "power",
    kind: "rail",
    model: "RAIL",
    ref: "VCC",
    pins: [{ name: "VCC", x: 0, y: 20 }],
    params: [P.v],
    defaults: { v },
    description: `Lebo ya chanzo cha ${v}V ukilinganisha na ground (inaokoa kuchora betri kila mahali).`,
    label: (p) => `${p["v"]}V`,
    keywords: "vcc vdd rail supply",
  });
}

/* ============================== INSTRUMENTS ============================ */

two(
  "voltmeter",
  "Voltmeter",
  "instruments",
  "meterV",
  "METER_V",
  "VM",
  {},
  [],
  "Hupima voltage kati ya pini zake mbili (upinzani mkubwa sana).",
  { pins: POLAR("+", "-"), keywords: "volt meter dmm multimeter" },
);
two(
  "ammeter",
  "Ammeter",
  "instruments",
  "meterA",
  "METER_A",
  "AM",
  {},
  [],
  "Hupima current inayopita ndani yake. Iunganishe mfululizo (series).",
  { pins: POLAR("+", "-"), keywords: "amp meter current dmm" },
);
add({
  id: "scope-probe",
  name: "Oscilloscope probe",
  category: "instruments",
  kind: "probe",
  model: "PROBE",
  ref: "PR",
  pins: [{ name: "TIP", x: 0, y: 20 }],
  params: [],
  defaults: {},
  description: "Weka kwenye node; voltage yake inaonyeshwa kwenye Oscilloscope.",
  keywords: "scope probe waveform",
});
two(
  "function-generator",
  "Function generator",
  "instruments",
  "vac",
  "VAC",
  "FG",
  { amp: 1, freq: 1000, offset: 0 },
  [P.amp, P.freq, P.offset],
  "Jenereta ya sine ya maabara kwa kupima amplifiers na filters.",
  {
    pins: POLAR("OUT", "COM"),
    label: (p) => `${p["amp"]}Vp ${shortSI(Number(p["freq"]))}Hz`,
  },
);
two(
  "clock-generator",
  "Logic clock (5V)",
  "instruments",
  "vpulse",
  "VPULSE",
  "CLK",
  { amp: 5, freq: 2, duty: 50, offset: 0 },
  [P.amp, P.freq, P.duty],
  "Clock ya digital kwa kupima gates na counters.",
  { pins: POLAR("CLK", "GND"), label: (p) => `CLK ${shortSI(Number(p["freq"]))}Hz` },
);

/* =============================== RESISTORS ============================= */

const resistor = (id: string, name: string, r: number, desc: string, pkg: string) =>
  two(id, name, "resistors", "res", "R", "R", { r }, [P.r], desc, {
    package: pkg,
    label: fmt("Ω"),
    keywords: "resistor ohm upinzani",
  });
resistor(
  "resistor",
  "Resistor 1/4W",
  1000,
  "Resistor ya kawaida ya carbon film, 1/4W, 5%.",
  "Axial 1/4W",
);
resistor(
  "resistor-metal",
  "Resistor metal film 1%",
  10000,
  "Resistor sahihi zaidi (1%) kwa vipimo na filters.",
  "Axial 1/4W",
);
resistor(
  "resistor-half-w",
  "Resistor 1/2W",
  220,
  "Inahimili nguvu zaidi kuliko 1/4W.",
  "Axial 1/2W",
);
resistor("resistor-1w", "Resistor 1W", 100, "Kwa current kubwa kiasi.", "Axial 1W");
resistor(
  "resistor-5w",
  "Resistor wirewound 5W",
  10,
  "Resistor ya nguvu ya ceramic kwa mizigo mikubwa.",
  "Cement 5W",
);
resistor(
  "resistor-smd",
  "Resistor SMD 0805",
  4700,
  "Resistor ndogo ya surface-mount kwa PCB.",
  "SMD 0805",
);
resistor(
  "shunt",
  "Current shunt 0.1Ω",
  0.1,
  "Resistor ndogo ya kupima current kwa voltage drop.",
  "2512 / axial",
);
for (const [id, name, r] of [
  ["pot-10k", "Potentiometer 10k", 10000],
  ["pot-100k", "Potentiometer 100k", 100000],
  ["trimpot-1k", "Trimmer pot 1k", 1000],
  ["rheostat-100", "Rheostat 100Ω", 100],
] as const) {
  add({
    id,
    name,
    category: "resistors",
    kind: "pot",
    model: "POT",
    ref: "RV",
    pins: [
      { name: "A", x: -40, y: 0 },
      { name: "B", x: 40, y: 0 },
      { name: "W", x: 0, y: -30 },
    ],
    params: [P.r, P.pos],
    defaults: { r, pos: 50 },
    description:
      "Resistor inayobadilika: wiper (W) husogea kati ya A na B. Badilisha position wakati simulation inaendelea.",
    label: (p) => `${shortSI(Number(p["r"]))}Ω`,
    keywords: "pot potentiometer variable knob",
  });
}
two(
  "ntc-10k",
  "Thermistor NTC 10k",
  "resistors",
  "ntc",
  "NTC",
  "TH",
  { r: 10000, temp: 25 },
  [P.r, P.temp],
  "Upinzani hupungua joto likipanda (B=3950).",
  { label: () => "NTC 10k", keywords: "thermistor temperature joto" },
);
two(
  "ptc-polyfuse",
  "PTC resettable fuse 500mA",
  "resistors",
  "fuse",
  "R",
  "F",
  { r: 0.5 },
  [P.r],
  "Fuse inayojirudisha; inaonyeshwa kama upinzani mdogo.",
  { label: () => "PTC 0.5A" },
);
two(
  "ldr",
  "LDR (photoresistor)",
  "resistors",
  "ldr",
  "LDR",
  "LDR",
  { lux: 300 },
  [P.lux],
  "Upinzani hupungua mwanga ukiongezeka (~1MΩ gizani, ~1kΩ mwangani).",
  { label: () => "LDR", keywords: "light sensor mwanga" },
);
two(
  "varistor",
  "Varistor (MOV) 275V",
  "resistors",
  "varistor",
  "none",
  "RV",
  {},
  [],
  "Hulinda dhidi ya spikes za voltage za mains.",
  { label: () => "MOV" },
);
two(
  "fuse-1a",
  "Fuse 1A",
  "resistors",
  "fuse",
  "R",
  "F",
  { r: 0.05 },
  [P.r],
  "Fuse ya kioo ya 1A.",
  { label: () => "1A" },
);
two(
  "fuse-5a",
  "Fuse 5A",
  "resistors",
  "fuse",
  "R",
  "F",
  { r: 0.01 },
  [P.r],
  "Fuse ya 5A kwa mizigo mikubwa.",
  { label: () => "5A" },
);
box(
  "resistor-network",
  "Resistor network 8×10k",
  "resistors",
  "RN",
  ["COM", "1", "2", "3", "4"],
  ["5", "6", "7", "8"],
  "Resistors 8 zenye common pin moja (SIP-9).",
  { w: 80 },
);

/* ============================== CAPACITORS ============================= */

const cap = (id: string, name: string, c: number, desc: string, pkg: string, polar = false) =>
  two(id, name, "capacitors", polar ? "capPol" : "cap", "C", "C", { c, ic: 0 }, [P.c, P.ic], desc, {
    package: pkg,
    label: fmt("F"),
    pins: polar ? POLAR("+", "-") : TWO,
    keywords: "capacitor cap",
  });
cap(
  "cap-ceramic-100n",
  "Ceramic 100nF",
  100e-9,
  "Decoupling capacitor ya kawaida (104).",
  "Disc 5mm",
);
cap("cap-ceramic-10n", "Ceramic 10nF", 10e-9, "Kwa filters na timing (103).", "Disc 5mm");
cap("cap-ceramic-22p", "Ceramic 22pF", 22e-12, "Kwa crystal oscillators.", "Disc");
cap("cap-film-1u", "Film capacitor 1µF", 1e-6, "Imara na sahihi kwa audio na filters.", "Box film");
cap(
  "cap-elec-10u",
  "Electrolytic 10µF",
  10e-6,
  "Electrolytic ndogo; angalia polarity.",
  "Radial 5mm",
  true,
);
cap(
  "cap-elec-100u",
  "Electrolytic 100µF",
  100e-6,
  "Kwa filtering ya power supply.",
  "Radial 6mm",
  true,
);
cap(
  "cap-elec-470u",
  "Electrolytic 470µF",
  470e-6,
  "Smoothing baada ya rectifier.",
  "Radial 10mm",
  true,
);
cap(
  "cap-elec-1000u",
  "Electrolytic 1000µF",
  1000e-6,
  "Filter kubwa ya power supply.",
  "Radial 10mm",
  true,
);
cap(
  "cap-tantalum-10u",
  "Tantalum 10µF",
  10e-6,
  "Ndogo, ESR ndogo; polarity muhimu.",
  "Tantalum bead",
  true,
);
cap("supercap-1f", "Supercapacitor 1F 5.5V", 1, "Huhifadhi nishati kwa backup.", "Coin 5.5V", true);
two(
  "cap-variable",
  "Variable capacitor 10–365pF",
  "capacitors",
  "cap",
  "C",
  "VC",
  { c: 200e-12, ic: 0 },
  [P.c],
  "Kwa tuning ya redio.",
  { label: fmt("F") },
);

/* =============================== MAGNETICS ============================= */

const ind = (id: string, name: string, l: number, desc: string) =>
  two(id, name, "magnetics", "ind", "L", "L", { l }, [P.l], desc, {
    label: fmt("H"),
    keywords: "inductor coil choke",
  });
ind("inductor-10u", "Inductor 10µH", 10e-6, "Kwa DC-DC converters.");
ind("inductor-100u", "Inductor 100µH", 100e-6, "Kwa filters za LC.");
ind("inductor-1m", "Inductor 1mH", 1e-3, "Choke ya kawaida.");
ind("inductor-10m", "Inductor 10mH", 10e-3, "Kwa filters za audio.");
ind("ferrite-bead", "Ferrite bead", 1e-6, "Huzuia noise ya high-frequency.");
for (const [id, name, ratio, desc] of [
  ["xfmr-230-12", "Transformer 230V→12V", 230 / 12, "Transformer ya step-down ya power supply."],
  ["xfmr-230-9", "Transformer 230V→9V", 230 / 9, "Kwa supply za 9V."],
  ["xfmr-1-1", "Isolation transformer 1:1", 1, "Hutenganisha saketi bila kubadilisha voltage."],
  ["xfmr-step-up", "Step-up 1:10", 0.1, "Huongeza voltage mara 10 (kwa mafunzo)."],
] as const) {
  add({
    id,
    name,
    category: "magnetics",
    kind: "xfmr",
    model: "XFMR",
    ref: "T",
    pins: [
      { name: "P1", x: -50, y: -30 },
      { name: "P2", x: -50, y: 30 },
      { name: "S1", x: 50, y: -30 },
      { name: "S2", x: 50, y: 30 },
    ],
    params: [P.ratio],
    defaults: { ratio },
    description: desc + " (Model bora: Vs = Vp ÷ ratio.)",
    label: (p) => `${Number(Number(p["ratio"]).toPrecision(3))}:1`,
    keywords: "transformer xfmr",
  });
}
box(
  "relay-5v",
  "Relay 5V (SRD-05VDC)",
  "magnetics",
  "K",
  ["COIL+", "COIL-"],
  ["COM", "NO", "NC"],
  "Relay ya coil ya 5V, contacts 10A 250VAC.",
);
box(
  "relay-12v",
  "Relay 12V",
  "magnetics",
  "K",
  ["COIL+", "COIL-"],
  ["COM", "NO", "NC"],
  "Relay ya coil ya 12V.",
);
two(
  "reed-switch",
  "Reed switch",
  "magnetics",
  "switch",
  "SW",
  "S",
  { closed: false },
  [P.closed],
  "Hufunga sumaku ikikaribia.",
  { label: () => "Reed" },
);
box(
  "common-mode-choke",
  "Common-mode choke",
  "magnetics",
  "L",
  ["1", "2"],
  ["3", "4"],
  "Huzuia noise kwenye nyaya za power.",
  { w: 80 },
);

/* ================================ DIODES =============================== */

const diode = (
  id: string,
  name: string,
  kind: SymbolKind,
  defaults: PartDef["defaults"],
  desc: string,
  pkg: string,
  params: ParamDef[] = [P.vf],
) =>
  two(id, name, "diodes", kind, "D", "D", defaults, params, desc, {
    pins: POLAR("A", "K"),
    package: pkg,
    label: () => name.split(" ")[0]!,
    keywords: "diode rectifier",
  });
diode(
  "1n4148",
  "1N4148 signal diode",
  "diode",
  { vf: 0.65 },
  "Diode ya haraka kwa signals ndogo.",
  "DO-35",
);
diode("1n4001", "1N4001 rectifier", "diode", { vf: 0.75 }, "Rectifier ya 1A 50V.", "DO-41");
diode(
  "1n4007",
  "1N4007 rectifier",
  "diode",
  { vf: 0.75 },
  "Rectifier ya 1A 1000V — maarufu zaidi.",
  "DO-41",
);
diode(
  "1n5819",
  "1N5819 Schottky",
  "schottky",
  { vf: 0.35 },
  "Schottky ya 1A, voltage drop ndogo.",
  "DO-41",
);
diode(
  "1n5822",
  "1N5822 Schottky 3A",
  "schottky",
  { vf: 0.4 },
  "Schottky ya 3A kwa DC-DC.",
  "DO-201",
);
for (const bv of [3.3, 5.1, 9.1, 12]) {
  diode(
    `zener-${String(bv).replace(".", "v")}`,
    `Zener ${bv}V (1N47xx)`,
    "zener",
    { vf: 0.7, bv },
    `Zener ya ${bv}V 1W ya kuweka voltage thabiti.`,
    "DO-41",
    [P.vf, P.bv],
  );
}
diode(
  "photodiode",
  "Photodiode BPW34",
  "photodiode",
  { vf: 0.6 },
  "Hutoa current ikipata mwanga.",
  "DIP-2",
);
diode(
  "tvs-smbj5",
  "TVS SMBJ5.0A",
  "tvs",
  { vf: 0.7, bv: 6.4 },
  "Hulinda dhidi ya surges za haraka.",
  "SMB",
  [P.vf, P.bv],
);
for (const [id, name] of [
  ["bridge-db107", "Bridge rectifier DB107"],
  ["bridge-kbp307", "Bridge rectifier KBP307 3A"],
] as const) {
  add({
    id,
    name,
    category: "diodes",
    kind: "bridge",
    model: "BRIDGE",
    ref: "BR",
    pins: [
      { name: "~1", x: -50, y: 0 },
      { name: "~2", x: 50, y: 0 },
      { name: "+", x: 0, y: -50 },
      { name: "-", x: 0, y: 50 },
    ],
    params: [P.vf],
    defaults: { vf: 0.75 },
    description: "Diodes nne ndani ya kifurushi kimoja: hubadilisha AC kuwa DC (full-wave).",
    keywords: "bridge rectifier ac dc",
  });
}

/* ================================= LEDS ================================ */

const led = (id: string, name: string, vf: number, color: string, desc: string) =>
  two(id, name, "leds", "led", "D", "D", { vf, color }, [P.vf, P.color], desc, {
    pins: POLAR("A", "K"),
    package: "5mm",
    label: (p) =>
      LED_COLORS.find((c) => c.hex === p["color"])?.name.split(" ")[0] ?? name.replace("LED ", ""),
    keywords: `led light taa ${color}`,
  });
led("led-red", "LED Red", 1.9, "#ef4444", "LED nyekundu 5mm, ~20mA kiwango cha juu.");
led("led-green", "LED Green", 2.1, "#22c55e", "LED ya kijani 5mm.");
led("led-blue", "LED Blue", 3.0, "#3b82f6", "LED ya bluu 5mm.");
led("led-yellow", "LED Yellow", 2.0, "#eab308", "LED ya njano 5mm.");
led("led-orange", "LED Orange", 2.0, "#f97316", "LED ya machungwa 5mm.");
led("led-white", "LED White", 3.1, "#f8fafc", "LED nyeupe yenye mwanga mkali.");
led("led-ir", "LED Infrared 940nm", 1.3, "#7f1d1d", "IR LED kwa remote na sensor za vizuizi.");
led("led-uv", "LED UV 395nm", 3.3, "#a855f7", "LED ya ultraviolet.");
led("led-power-1w", "Power LED 1W", 3.2, "#fef9c3", "LED yenye nguvu ya 1W (inahitaji heatsink).");
box(
  "led-rgb",
  "LED RGB common cathode",
  "leds",
  "D",
  ["R", "G", "B"],
  ["K"],
  "LED tatu ndani ya moja; changanya rangi kwa PWM.",
  { w: 60 },
);
box(
  "led-bar-10",
  "LED bar graph 10",
  "leds",
  "D",
  ["A1", "A2", "A3", "A4", "A5"],
  ["K1", "K2", "K3", "K4", "K5"],
  "LEDs 10 kwenye mstari kwa kuonyesha kiwango.",
  { w: 80 },
);
two(
  "lamp-12v",
  "Lamp 12V 5W",
  "leds",
  "lamp",
  "LAMP",
  "LP",
  { v: 12, power: 5 },
  [P.v, P.power],
  "Taa ya filament; inang'aa kulingana na nguvu inayopata.",
  { label: () => "12V 5W", keywords: "bulb lamp taa" },
);
two(
  "lamp-6v",
  "Lamp 6V 0.5W",
  "leds",
  "lamp",
  "LAMP",
  "LP",
  { v: 6, power: 0.5 },
  [P.v, P.power],
  "Taa ndogo ya 6V.",
  { label: () => "6V" },
);
box(
  "laser-module",
  "Laser diode module 5V",
  "leds",
  "LS",
  ["VCC", "GND"],
  ["S"],
  "Moduli ya laser nyekundu (usielekeze machoni).",
  { w: 70 },
);

/* ================================== BJT ================================ */

const bjt = (id: string, polarity: "npn" | "pnp", beta: number, desc: string, pkg: string) =>
  add({
    id,
    name: id.toUpperCase().replace("-", " "),
    category: "bjt",
    kind: polarity,
    model: polarity === "npn" ? "NPN" : "PNP",
    ref: "Q",
    pins: BJT,
    params: [P.beta],
    defaults: { beta },
    description: desc,
    package: pkg,
    label: () => id.toUpperCase(),
    keywords: `transistor bjt ${polarity}`,
  });
bjt("bc547", "npn", 300, "NPN ya kawaida ya madhumuni yote (100mA, 45V).", "TO-92");
bjt("bc548", "npn", 300, "NPN ya signals ndogo.", "TO-92");
bjt("bc549", "npn", 400, "NPN yenye noise ndogo kwa audio.", "TO-92");
bjt("bc557", "pnp", 300, "PNP mwenzi wa BC547.", "TO-92");
bjt("bc558", "pnp", 300, "PNP ya signals ndogo.", "TO-92");
bjt("2n2222", "npn", 200, "NPN ya 800mA kwa kuwasha relays na LEDs.", "TO-92");
bjt("2n3904", "npn", 200, "NPN maarufu ya switching.", "TO-92");
bjt("2n3906", "pnp", 200, "PNP mwenzi wa 2N3904.", "TO-92");
bjt("2n5551", "npn", 150, "NPN ya voltage kubwa (160V).", "TO-92");
bjt("s8050", "npn", 200, "NPN ya 500mA.", "TO-92");
bjt("s8550", "pnp", 200, "PNP ya 500mA.", "TO-92");
bjt("bd139", "npn", 100, "NPN ya nguvu ya kati (1.5A).", "TO-126");
bjt("bd140", "pnp", 100, "PNP ya nguvu ya kati.", "TO-126");
bjt("tip31c", "npn", 50, "NPN ya nguvu ya 3A.", "TO-220");
bjt("tip32c", "pnp", 50, "PNP ya nguvu ya 3A.", "TO-220");
bjt("tip120", "npn", 1000, "Darlington NPN ya 5A kwa motors.", "TO-220");
bjt("tip122", "npn", 1000, "Darlington NPN ya 5A 100V.", "TO-220");

/* ================================ MOSFET =============================== */

const fet = (
  id: string,
  polarity: "nmos" | "pmos",
  vth: number,
  k: number,
  desc: string,
  pkg: string,
) =>
  add({
    id,
    name: id.toUpperCase(),
    category: "mosfet",
    kind: polarity,
    model: polarity === "nmos" ? "NMOS" : "PMOS",
    ref: "Q",
    pins: FET,
    params: [P.vth, P.k],
    defaults: { vth, k },
    description: desc,
    package: pkg,
    label: () => id.toUpperCase(),
    keywords: `mosfet fet ${polarity === "nmos" ? "n-channel" : "p-channel"}`,
  });
fet("2n7000", "nmos", 2.1, 0.1, "N-channel ndogo ya 200mA kwa logic.", "TO-92");
fet("bs170", "nmos", 2.1, 0.1, "N-channel ya 500mA.", "TO-92");
fet("irf540n", "nmos", 3.0, 10, "N-channel ya 33A 100V kwa motors.", "TO-220");
fet("irfz44n", "nmos", 3.0, 15, "N-channel ya 49A 55V.", "TO-220");
fet("irlz44n", "nmos", 1.5, 15, "Logic-level N-channel: inawaka kwa 5V moja kwa moja.", "TO-220");
fet("irf3205", "nmos", 3.0, 25, "N-channel ya 110A kwa inverters.", "TO-220");
fet("irf520", "nmos", 3.0, 5, "N-channel ya 9A.", "TO-220");
fet("ao3400", "nmos", 1.0, 5, "N-channel ndogo SMD ya 5.8A.", "SOT-23");
fet("irf9540", "pmos", -3.0, 8, "P-channel ya 23A.", "TO-220");
fet("ao3401", "pmos", -0.9, 5, "P-channel ndogo SMD.", "SOT-23");

/* ================================ OP-AMPS ============================== */

const opamp = (id: string, name: string, gain: number, desc: string, pkg: string) =>
  add({
    id,
    name,
    category: "opamps",
    kind: "opamp",
    model: "OPAMP",
    ref: "U",
    pins: OPAMP,
    params: [P.gain],
    defaults: { gain },
    description: desc + " Model: gain kubwa, output haivuki supply rails.",
    package: pkg,
    label: () => name.split(" ")[0]!,
    keywords: "opamp amplifier comparator",
  });
opamp("lm358", "LM358 dual op-amp", 1e5, "Op-amp ya bei nafuu, single supply.", "DIP-8");
opamp("lm324", "LM324 quad op-amp", 1e5, "Op-amps nne ndani ya chip moja.", "DIP-14");
opamp("lm741", "LM741 op-amp", 2e5, "Op-amp ya kihistoria ya mafunzo.", "DIP-8");
opamp("tl071", "TL071 JFET op-amp", 2e5, "Noise ndogo, input ya JFET.", "DIP-8");
opamp("tl072", "TL072 dual JFET", 2e5, "Maarufu kwa audio.", "DIP-8");
opamp("tl082", "TL082 dual JFET", 2e5, "Op-amp ya haraka.", "DIP-8");
opamp("ne5532", "NE5532 audio op-amp", 1e5, "Ubora wa juu kwa audio.", "DIP-8");
opamp("opa2134", "OPA2134 audio op-amp", 1e6, "Hi-fi op-amp.", "DIP-8");
opamp("mcp6002", "MCP6002 rail-to-rail", 1e5, "Rail-to-rail kwa 3.3V/5V.", "DIP-8");
opamp("lm393", "LM393 comparator", 2e5, "Comparator ya kulinganisha voltage mbili.", "DIP-8");
opamp("lm339", "LM339 quad comparator", 2e5, "Comparators nne.", "DIP-14");

/* ============================== REGULATORS ============================= */

const reg = (id: string, name: string, vout: number, drop: number, desc: string, pkg: string) =>
  add({
    id,
    name,
    category: "regulators",
    kind: "reg",
    model: "REG",
    ref: "U",
    pins: [
      { name: "IN", x: -60, y: 0 },
      { name: "GND", x: 0, y: 40 },
      { name: "OUT", x: 60, y: 0 },
    ],
    params: [P.vout, P.drop],
    defaults: { vout, drop },
    description: desc,
    package: pkg,
    label: () => name.split(" ")[0]!,
    keywords: "regulator ldo supply",
  });
reg("7805", "7805 regulator 5V", 5, 2, "Regulator ya 5V 1.5A; input inahitaji ≥7V.", "TO-220");
reg("7809", "7809 regulator 9V", 9, 2, "Regulator ya 9V.", "TO-220");
reg("7812", "7812 regulator 12V", 12, 2, "Regulator ya 12V.", "TO-220");
reg(
  "lm317",
  "LM317 adjustable",
  3.3,
  1.5,
  "Regulator inayobadilishwa (1.25–37V); weka Vout unayotaka.",
  "TO-220",
);
reg("ams1117-3v3", "AMS1117-3.3 LDO", 3.3, 1.1, "LDO ya 3.3V kwa ESP32 na sensors.", "SOT-223");
reg("ams1117-5v", "AMS1117-5.0 LDO", 5, 1.1, "LDO ya 5V.", "SOT-223");
reg(
  "lm2596",
  "LM2596 buck module",
  5,
  1.5,
  "Buck converter ya 3A (model: output thabiti).",
  "Module",
);
reg("xl4015", "XL4015 buck 5A", 12, 1.5, "Buck ya 5A.", "Module");
box(
  "mt3608",
  "MT3608 boost module",
  "regulators",
  "U",
  ["VIN+", "VIN-"],
  ["VOUT+", "VOUT-"],
  "Boost converter ya kuongeza voltage hadi 28V.",
  { w: 80 },
);
box(
  "tp4056",
  "TP4056 Li-ion charger",
  "regulators",
  "U",
  ["IN+", "IN-"],
  ["B+", "B-", "OUT+", "OUT-"],
  "Hudhibiti kuchaji betri ya 18650 kwa usalama.",
);
box(
  "7905",
  "7905 regulator -5V",
  "regulators",
  "U",
  ["GND", "IN"],
  ["OUT"],
  "Regulator ya voltage hasi.",
  { w: 70 },
);

/* ================================ TIMERS =============================== */

box(
  "ne555",
  "NE555 timer",
  "timers",
  "U",
  ["GND", "TRIG", "OUT", "RESET"],
  ["VCC", "DIS", "THR", "CV"],
  "Timer maarufu duniani: astable, monostable, PWM.",
);
box(
  "ne556",
  "NE556 dual timer",
  "timers",
  "U",
  ["DIS1", "THR1", "CV1", "RST1", "OUT1", "TRG1", "GND"],
  ["VCC", "DIS2", "THR2", "CV2", "RST2", "OUT2", "TRG2"],
  "Timers mbili za 555 ndani ya chip moja.",
);
two(
  "crystal-16m",
  "Crystal 16MHz",
  "timers",
  "crystal",
  "none",
  "Y",
  {},
  [],
  "Crystal ya clock ya ATmega328P.",
  { label: () => "16MHz" },
);
two(
  "crystal-32k",
  "Crystal 32.768kHz",
  "timers",
  "crystal",
  "none",
  "Y",
  {},
  [],
  "Crystal ya saa (RTC).",
  { label: () => "32.768k" },
);
box(
  "ds3231",
  "DS3231 RTC module",
  "timers",
  "U",
  ["VCC", "GND"],
  ["SDA", "SCL", "SQW"],
  "Saa sahihi ya real-time (I2C).",
  { w: 80 },
);

/* ============================== LOGIC GATES ============================ */

for (const [fn, name, desc] of [
  ["and", "AND gate", "Output HIGH ikiwa A na B ni HIGH."],
  ["or", "OR gate", "Output HIGH ikiwa A au B ni HIGH."],
  ["nand", "NAND gate", "Kinyume cha AND — gate ya ulimwengu wote."],
  ["nor", "NOR gate", "Kinyume cha OR."],
  ["xor", "XOR gate", "HIGH ikiwa input moja tu ni HIGH."],
  ["xnor", "XNOR gate", "HIGH ikiwa input zinafanana."],
] as const) {
  add({
    id: `gate-${fn}`,
    name,
    category: "gates",
    kind: "gate2",
    model: "GATE",
    ref: "U",
    pins: GATE2,
    params: [],
    defaults: { fn },
    description: desc + " (5V logic, behavioral.)",
    label: () => fn.toUpperCase(),
    keywords: `logic gate ${fn} digital`,
  });
}
for (const [fn, name, desc] of [
  ["not", "NOT gate (inverter)", "Hugeuza HIGH kuwa LOW na kinyume."],
  ["buf", "Buffer", "Hurudia input kwa nguvu zaidi."],
  ["schmitt", "Schmitt NOT", "Inverter yenye hysteresis, husafisha signal yenye noise."],
] as const) {
  add({
    id: `gate-${fn}`,
    name,
    category: "gates",
    kind: "gate1",
    model: "GATE",
    ref: "U",
    pins: GATE1,
    params: [],
    defaults: { fn },
    description: desc + " (5V logic, behavioral.)",
    label: () => fn.toUpperCase(),
    keywords: `logic gate ${fn} digital`,
  });
}

/* =============================== LOGIC ICs ============================= */

const dip14 = (n: string[]) => ({ left: n.slice(0, 7), right: n.slice(7) });
const logicIc = (id: string, name: string, desc: string, pins: string[]) => {
  const half = Math.ceil(pins.length / 2);
  box(id, name, "logic-ic", "U", pins.slice(0, half), pins.slice(half), desc, {
    package: `DIP-${pins.length}`,
    keywords: "logic ic 74hc cmos ttl",
  });
};
const gates14 = [
  "1A",
  "1B",
  "1Y",
  "2A",
  "2B",
  "2Y",
  "GND",
  "3Y",
  "3A",
  "3B",
  "4Y",
  "4A",
  "4B",
  "VCC",
];
logicIc("74hc00", "74HC00 quad NAND", "NAND gates nne za 2-input.", gates14);
logicIc("74hc02", "74HC02 quad NOR", "NOR gates nne.", gates14);
logicIc("74hc04", "74HC04 hex inverter", "Inverters sita.", [
  "1A",
  "1Y",
  "2A",
  "2Y",
  "3A",
  "3Y",
  "GND",
  "4Y",
  "4A",
  "5Y",
  "5A",
  "6Y",
  "6A",
  "VCC",
]);
logicIc("74hc08", "74HC08 quad AND", "AND gates nne.", gates14);
logicIc("74hc14", "74HC14 Schmitt inverter", "Inverters sita zenye Schmitt trigger.", [
  "1A",
  "1Y",
  "2A",
  "2Y",
  "3A",
  "3Y",
  "GND",
  "4Y",
  "4A",
  "5Y",
  "5A",
  "6Y",
  "6A",
  "VCC",
]);
logicIc("74hc32", "74HC32 quad OR", "OR gates nne.", gates14);
logicIc("74hc86", "74HC86 quad XOR", "XOR gates nne.", gates14);
logicIc("74hc74", "74HC74 dual D flip-flop", "Flip-flops mbili za aina D.", [
  "1CLR",
  "1D",
  "1CLK",
  "1PRE",
  "1Q",
  "1Q̅",
  "GND",
  "2Q̅",
  "2Q",
  "2PRE",
  "2CLK",
  "2D",
  "2CLR",
  "VCC",
]);
logicIc("74hc138", "74HC138 3-to-8 decoder", "Decoder ya mistari 3 kwenda 8.", [
  "A",
  "B",
  "C",
  "G2A",
  "G2B",
  "G1",
  "Y7",
  "GND",
  "Y6",
  "Y5",
  "Y4",
  "Y3",
  "Y2",
  "Y1",
  "Y0",
  "VCC",
]);
logicIc("74hc595", "74HC595 shift register", "Huongeza outputs 8 kwa pini 3 za Arduino.", [
  "QB",
  "QC",
  "QD",
  "QE",
  "QF",
  "QG",
  "QH",
  "GND",
  "QH'",
  "SRCLR",
  "SRCLK",
  "RCLK",
  "OE",
  "SER",
  "QA",
  "VCC",
]);
logicIc("74hc165", "74HC165 PISO shift register", "Husoma inputs 8 kwa pini 3.", [
  "SH/LD",
  "CLK",
  "E",
  "F",
  "G",
  "H",
  "QH̅",
  "GND",
  "QH",
  "SER",
  "A",
  "B",
  "C",
  "D",
  "CLK INH",
  "VCC",
]);
logicIc("74hc193", "74HC193 up/down counter", "Counter ya bit 4 ya juu/chini.", [
  "B",
  "QB",
  "QA",
  "DOWN",
  "UP",
  "QC",
  "QD",
  "GND",
  "D",
  "C",
  "LOAD",
  "CO",
  "BO",
  "CLR",
  "A",
  "VCC",
]);
logicIc("74ls47", "74LS47 BCD to 7-segment", "Huendesha display ya 7-seg (common anode).", [
  "B",
  "C",
  "LT",
  "BI/RBO",
  "RBI",
  "D",
  "A",
  "GND",
  "e",
  "d",
  "c",
  "b",
  "a",
  "g",
  "f",
  "VCC",
]);
logicIc("cd4011", "CD4011 quad NAND (CMOS)", "NAND za CMOS, 3–15V.", gates14);
logicIc("cd4013", "CD4013 dual D flip-flop", "Flip-flops za CMOS.", [
  "Q1",
  "Q̅1",
  "CLK1",
  "RST1",
  "D1",
  "SET1",
  "VSS",
  "SET2",
  "D2",
  "RST2",
  "CLK2",
  "Q̅2",
  "Q2",
  "VDD",
]);
logicIc("cd4017", "CD4017 decade counter", "Counter ya 10 kwa LED chasers.", [
  "Q5",
  "Q1",
  "Q0",
  "Q2",
  "Q6",
  "Q7",
  "Q3",
  "VSS",
  "Q8",
  "Q4",
  "Q9",
  "CO",
  "EN",
  "CLK",
  "RST",
  "VDD",
]);
logicIc("cd4026", "CD4026 counter + 7-seg driver", "Huhesabu na kuendesha 7-segment.", [
  "CLK",
  "INH",
  "DEI",
  "DEO",
  "CO",
  "f",
  "g",
  "VSS",
  "d",
  "a",
  "e",
  "b",
  "c",
  "UCS",
  "RST",
  "VDD",
]);
logicIc("cd4051", "CD4051 8-ch analog mux", "Huchagua channel 1 kati ya 8.", [
  "CH4",
  "CH6",
  "COM",
  "CH7",
  "CH5",
  "INH",
  "VEE",
  "VSS",
  "C",
  "B",
  "A",
  "CH3",
  "CH0",
  "CH1",
  "CH2",
  "VDD",
]);
logicIc("cd4511", "CD4511 BCD to 7-seg", "Driver ya 7-segment ya common cathode.", [
  "B",
  "C",
  "LT",
  "BL",
  "LE",
  "D",
  "A",
  "VSS",
  "e",
  "d",
  "c",
  "b",
  "a",
  "g",
  "f",
  "VDD",
]);
logicIc("cd4060", "CD4060 oscillator counter", "Oscillator + counter ya stages 14.", [
  "Q12",
  "Q13",
  "Q14",
  "Q6",
  "Q5",
  "Q7",
  "Q4",
  "VSS",
  "Φ0",
  "Φ0̅",
  "Φ1",
  "RST",
  "Q9",
  "Q8",
  "Q10",
  "VDD",
]);
void dip14;

/* =========================== MICROCONTROLLERS ========================== */

const UNO_L = ["IOREF", "RESET", "3V3", "5V", "GND", "VIN", "A0", "A1", "A2", "A3", "A4", "A5"];
const UNO_R = [
  "D13",
  "D12",
  "D11~",
  "D10~",
  "D9~",
  "D8",
  "D7",
  "D6~",
  "D5~",
  "D4",
  "D3~",
  "D2",
  "GND2",
];
box(
  "arduino-uno",
  "Arduino UNO R3",
  "mcu",
  "A",
  UNO_L,
  UNO_R,
  "Bodi maarufu ya ATmega328P. Model ya sasa: 5V/3V3 outputs na programu ya Blink kwenye D13 (AVR8js inakuja).",
  {
    w: 140,
    model: "MCU",
    params: [P.fn, P.blink],
    defaults: { fn: "blink", blink: 0.5, vcc: 5 },
    keywords: "arduino uno atmega328p",
  },
);
box(
  "arduino-nano",
  "Arduino Nano",
  "mcu",
  "A",
  ["D13", "3V3", "REF", "A0", "A1", "A2", "A3", "A4", "A5", "A6", "A7", "5V", "RST", "GND", "VIN"],
  [
    "D12",
    "D11",
    "D10",
    "D9",
    "D8",
    "D7",
    "D6",
    "D5",
    "D4",
    "D3",
    "D2",
    "GND2",
    "RST2",
    "RX0",
    "TX1",
  ],
  "Arduino ndogo kwa breadboard (model ya Blink kwenye D13).",
  {
    w: 120,
    model: "MCU",
    params: [P.fn, P.blink],
    defaults: { fn: "blink", blink: 0.5, vcc: 5 },
    keywords: "arduino nano",
  },
);
box(
  "arduino-mega",
  "Arduino Mega 2560",
  "mcu",
  "A",
  ["5V", "3V3", "GND", "VIN", "A0", "A1", "A2", "A3", "A4", "A5", "A6", "A7"],
  ["D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10", "D11", "D12", "D13"],
  "Bodi kubwa yenye pini 54 za digital.",
  { w: 130 },
);
box(
  "esp32-devkit",
  "ESP32 DevKit V1",
  "mcu",
  "U",
  [
    "EN",
    "VP",
    "VN",
    "D34",
    "D35",
    "D32",
    "D33",
    "D25",
    "D26",
    "D27",
    "D14",
    "D12",
    "D13",
    "GND",
    "VIN",
  ],
  [
    "D23",
    "D22",
    "TX0",
    "RX0",
    "D21",
    "D19",
    "D18",
    "D5",
    "TX2",
    "RX2",
    "D4",
    "D2",
    "D15",
    "GND2",
    "3V3",
  ],
  "Wi-Fi + Bluetooth, dual-core 240MHz (model ya Blink kwenye D2, 3.3V).",
  {
    w: 120,
    model: "MCU",
    params: [P.fn, P.blink],
    defaults: { fn: "blink", blink: 0.5, vcc: 3.3, pin: "D2" },
    keywords: "esp32 wifi bluetooth iot",
  },
);
box(
  "esp8266-nodemcu",
  "ESP8266 NodeMCU",
  "mcu",
  "U",
  ["A0", "RSV", "SD3", "SD2", "SD1", "CMD", "SD0", "CLK", "GND", "3V3", "EN", "RST", "GND2", "VIN"],
  [
    "D0",
    "D1",
    "D2",
    "D3",
    "D4",
    "3V3b",
    "GND3",
    "D5",
    "D6",
    "D7",
    "D8",
    "RX",
    "TX",
    "GND4",
    "3V3c",
  ],
  "Wi-Fi ya bei nafuu kwa IoT.",
  { w: 120 },
);
box(
  "esp32-cam",
  "ESP32-CAM",
  "mcu",
  "U",
  ["5V", "GND", "IO12", "IO13", "IO15", "IO14", "IO2", "IO4"],
  ["3V3", "IO16", "IO0", "GND2", "VCC", "U0R", "U0T", "GND3"],
  "ESP32 yenye kamera ya OV2640.",
  { w: 100 },
);
box(
  "rpi-pico",
  "Raspberry Pi Pico",
  "mcu",
  "U",
  ["GP0", "GP1", "GND", "GP2", "GP3", "GP4", "GP5", "GND2", "GP6", "GP7"],
  ["VBUS", "VSYS", "GND3", "3V3_EN", "3V3", "ADC_REF", "GP28", "GND4", "GP27", "GP26"],
  "RP2040 dual-core, MicroPython na C.",
  { w: 110 },
);
box(
  "stm32-bluepill",
  "STM32F103 Blue Pill",
  "mcu",
  "U",
  ["B12", "B13", "B14", "B15", "A8", "A9", "A10", "A11", "A12", "A15"],
  ["G", "3V3", "R", "B11", "B10", "B1", "B0", "A7", "A6", "A5"],
  "ARM Cortex-M3 72MHz.",
  { w: 110 },
);
box(
  "atmega328p",
  "ATmega328P",
  "mcu",
  "U",
  [
    "RESET",
    "PD0",
    "PD1",
    "PD2",
    "PD3",
    "PD4",
    "VCC",
    "GND",
    "XTAL1",
    "XTAL2",
    "PD5",
    "PD6",
    "PD7",
    "PB0",
  ],
  [
    "PC5",
    "PC4",
    "PC3",
    "PC2",
    "PC1",
    "PC0",
    "GND2",
    "AREF",
    "AVCC",
    "PB5",
    "PB4",
    "PB3",
    "PB2",
    "PB1",
  ],
  "Chip ya Arduino UNO peke yake (DIP-28).",
  { package: "DIP-28", w: 110 },
);
box(
  "attiny85",
  "ATtiny85",
  "mcu",
  "U",
  ["PB5", "PB3", "PB4", "GND"],
  ["VCC", "PB2", "PB1", "PB0"],
  "MCU ndogo ya pini 8.",
  { package: "DIP-8", w: 80 },
);
box(
  "pic16f877a",
  "PIC16F877A",
  "mcu",
  "U",
  [
    "MCLR",
    "RA0",
    "RA1",
    "RA2",
    "RA3",
    "RA4",
    "RA5",
    "RE0",
    "RE1",
    "RE2",
    "VDD",
    "VSS",
    "OSC1",
    "OSC2",
  ],
  [
    "RB7",
    "RB6",
    "RB5",
    "RB4",
    "RB3",
    "RB2",
    "RB1",
    "RB0",
    "VDD2",
    "VSS2",
    "RD7",
    "RD6",
    "RD5",
    "RD4",
  ],
  "MCU ya Microchip ya pini 40.",
  { package: "DIP-40", w: 110 },
);
box(
  "raspberry-pi-4",
  "Raspberry Pi 4 (GPIO)",
  "mcu",
  "U",
  ["3V3", "GPIO2", "GPIO3", "GPIO4", "GND", "GPIO17", "GPIO27", "GPIO22"],
  ["5V", "5V2", "GND2", "GPIO14", "GPIO15", "GPIO18", "GND3", "GPIO23"],
  "Kompyuta ndogo; GPIO za 3.3V.",
  { w: 110 },
);

/* ================================ SENSORS ============================== */

const sensor = (
  id: string,
  name: string,
  left: string[],
  right: string[],
  desc: string,
  keywords = "",
  w = 80,
) => box(id, name, "sensors", "U", left, right, desc, { w, keywords: `sensor ${keywords}` });
sensor(
  "lm35",
  "LM35 temperature",
  ["VCC", "GND"],
  ["OUT"],
  "Hutoa 10mV kwa kila °C.",
  "joto temperature",
);
sensor(
  "dht11",
  "DHT11 temp & humidity",
  ["VCC", "GND"],
  ["DATA"],
  "Joto na unyevu wa hewa (digital).",
  "joto humidity unyevu",
);
sensor(
  "dht22",
  "DHT22 temp & humidity",
  ["VCC", "GND"],
  ["DATA"],
  "Sahihi zaidi kuliko DHT11.",
  "joto humidity",
);
sensor(
  "ds18b20",
  "DS18B20 1-Wire temp",
  ["VCC", "GND"],
  ["DQ"],
  "Sensor ya joto isiyopitisha maji.",
  "joto waterproof",
);
sensor(
  "hc-sr04",
  "HC-SR04 ultrasonic",
  ["VCC", "GND"],
  ["TRIG", "ECHO"],
  "Hupima umbali 2–400 cm kwa sauti.",
  "distance umbali ultrasonic",
);
sensor(
  "pir-hc-sr501",
  "PIR motion HC-SR501",
  ["VCC", "GND"],
  ["OUT"],
  "Hugundua mwendo wa binadamu.",
  "motion pir",
);
sensor(
  "ldr-module",
  "LDR light module",
  ["VCC", "GND"],
  ["DO", "AO"],
  "Moduli ya mwanga yenye comparator.",
  "light mwanga",
);
sensor(
  "ir-obstacle",
  "IR obstacle sensor",
  ["VCC", "GND"],
  ["OUT"],
  "Hugundua kizuizi kwa IR.",
  "ir obstacle",
);
sensor(
  "tcrt5000",
  "TCRT5000 line sensor",
  ["VCC", "GND"],
  ["DO", "AO"],
  "Kwa roboti zinazofuata mstari.",
  "line follower",
);
sensor(
  "soil-moisture",
  "Soil moisture (capacitive)",
  ["VCC", "GND"],
  ["AOUT"],
  "Hupima maji kwenye udongo.",
  "soil udongo irrigation",
);
sensor("rain-sensor", "Rain sensor", ["VCC", "GND"], ["DO", "AO"], "Hugundua mvua.", "rain mvua");
sensor(
  "water-level",
  "Water level sensor",
  ["+", "-"],
  ["S"],
  "Hupima kina cha maji.",
  "water maji",
);
sensor(
  "mq-2",
  "MQ-2 gas/smoke",
  ["VCC", "GND"],
  ["DO", "AO"],
  "LPG, moshi na gesi zinazowaka.",
  "gas moshi",
);
sensor("mq-3", "MQ-3 alcohol", ["VCC", "GND"], ["DO", "AO"], "Hugundua pombe.", "gas alcohol");
sensor("mq-7", "MQ-7 carbon monoxide", ["VCC", "GND"], ["DO", "AO"], "Hugundua CO.", "gas co");
sensor(
  "mq-135",
  "MQ-135 air quality",
  ["VCC", "GND"],
  ["DO", "AO"],
  "Ubora wa hewa (NH3, CO2).",
  "gas air",
);
sensor(
  "bmp280",
  "BMP280 pressure",
  ["VCC", "GND"],
  ["SCL", "SDA"],
  "Shinikizo la hewa na urefu (I2C).",
  "pressure altitude",
);
sensor(
  "bme280",
  "BME280 env sensor",
  ["VCC", "GND"],
  ["SCL", "SDA"],
  "Joto, unyevu na shinikizo.",
  "pressure humidity",
);
sensor(
  "mpu6050",
  "MPU6050 accel + gyro",
  ["VCC", "GND", "INT"],
  ["SCL", "SDA", "AD0"],
  "Accelerometer + gyroscope za mihimili 6.",
  "imu gyro accelerometer",
);
sensor(
  "adxl345",
  "ADXL345 accelerometer",
  ["VCC", "GND"],
  ["SCL", "SDA", "INT1"],
  "Accelerometer ya mihimili 3.",
  "accelerometer",
);
sensor(
  "hmc5883l",
  "HMC5883L compass",
  ["VCC", "GND"],
  ["SCL", "SDA"],
  "Dira ya digital.",
  "compass magnetometer",
);
sensor(
  "acs712",
  "ACS712 current sensor",
  ["IP+", "IP-"],
  ["VCC", "OUT", "GND"],
  "Hupima current hadi 30A kwa hall effect.",
  "current",
);
sensor(
  "ina219",
  "INA219 power monitor",
  ["VIN+", "VIN-"],
  ["VCC", "GND", "SCL", "SDA"],
  "Voltage, current na nguvu (I2C).",
  "current power",
);
sensor(
  "voltage-sensor",
  "Voltage sensor 0–25V",
  ["VCC", "GND"],
  ["S", "+", "-"],
  "Divider ya kupima voltage kwa ADC.",
  "voltage",
);
sensor(
  "flame-sensor",
  "Flame sensor",
  ["VCC", "GND"],
  ["DO", "AO"],
  "Hugundua moto kwa IR.",
  "fire moto",
);
sensor(
  "sound-ky038",
  "Sound sensor KY-038",
  ["VCC", "GND"],
  ["DO", "AO"],
  "Hugundua sauti.",
  "sound mic",
);
sensor(
  "hall-a3144",
  "Hall sensor A3144",
  ["VCC", "GND"],
  ["OUT"],
  "Hugundua sumaku.",
  "hall magnet",
);
two(
  "flex-sensor",
  'Flex sensor 2.2"',
  "sensors",
  "res",
  "R",
  "FLX",
  { r: 25000 },
  [{ ...P.r, live: true }],
  "Upinzani huongezeka ukipinda (~25k–100k).",
  { label: () => "FLEX" },
);
two(
  "fsr-402",
  "Force sensor FSR402",
  "sensors",
  "res",
  "R",
  "FSR",
  { r: 10000 },
  [{ ...P.r, live: true }],
  "Upinzani hupungua ukibonyeza.",
  { label: () => "FSR" },
);
sensor(
  "hx711",
  "HX711 load cell amp",
  ["E+", "E-", "A-", "A+"],
  ["VCC", "GND", "DT", "SCK"],
  "Amplifier ya load cell ya kupima uzito.",
  "weight uzito",
);
sensor(
  "max30102",
  "MAX30102 pulse oximeter",
  ["VIN", "GND"],
  ["SCL", "SDA", "INT"],
  "Mapigo ya moyo na SpO2.",
  "heart pulse",
);
sensor(
  "gps-neo6m",
  "GPS NEO-6M",
  ["VCC", "GND"],
  ["TX", "RX"],
  "Mahali (latitude/longitude) kwa satellite.",
  "gps location",
);
sensor(
  "rfid-rc522",
  "RFID RC522",
  ["SDA", "SCK", "MOSI", "MISO"],
  ["IRQ", "GND", "RST", "3V3"],
  "Husoma kadi za RFID 13.56MHz.",
  "rfid card",
);
sensor(
  "fingerprint-r307",
  "Fingerprint R307",
  ["VCC", "GND"],
  ["TX", "RX"],
  "Hutambua alama za vidole.",
  "fingerprint",
);
sensor(
  "color-tcs3200",
  "Color sensor TCS3200",
  ["S0", "S1", "OE", "GND"],
  ["VCC", "OUT", "S2", "S3"],
  "Hutambua rangi.",
  "color rangi",
);

/* ================================ DISPLAYS ============================= */

const display = (id: string, name: string, left: string[], right: string[], desc: string, w = 90) =>
  box(id, name, "displays", "DS", left, right, desc, { w, keywords: "display screen" });
display(
  "7seg-cc",
  "7-segment common cathode",
  ["e", "d", "COM", "c", "dp"],
  ["g", "f", "COM2", "a", "b"],
  "Display ya tarakimu moja.",
  80,
);
display(
  "7seg-ca",
  "7-segment common anode",
  ["e", "d", "COM", "c", "dp"],
  ["g", "f", "COM2", "a", "b"],
  "Display ya tarakimu moja (anode ya pamoja).",
  80,
);
display(
  "7seg-4digit",
  "4-digit 7-segment",
  ["e", "d", "dp", "c", "g", "D4"],
  ["D1", "a", "f", "D2", "D3", "b"],
  "Tarakimu nne kwa saa na counters.",
);
display(
  "lcd-16x2",
  "LCD 16×2 (HD44780)",
  ["VSS", "VDD", "V0", "RS", "RW", "E", "D0", "D1"],
  ["D2", "D3", "D4", "D5", "D6", "D7", "A", "K"],
  "Display ya herufi 32.",
  110,
);
display(
  "lcd-16x2-i2c",
  "LCD 16×2 I2C",
  ["GND", "VCC"],
  ["SDA", "SCL"],
  "LCD yenye moduli ya I2C (pini 4 tu).",
);
display("lcd-20x4", "LCD 20×4 I2C", ["GND", "VCC"], ["SDA", "SCL"], "Display ya herufi 80.");
display(
  "oled-ssd1306",
  'OLED 0.96" SSD1306',
  ["GND", "VCC"],
  ["SCL", "SDA"],
  "OLED ndogo ya 128×64 (I2C).",
);
display(
  "tft-st7735",
  'TFT 1.8" ST7735',
  ["VCC", "GND", "CS", "RESET"],
  ["A0", "SDA", "SCK", "LED"],
  "Skrini ya rangi 128×160 (SPI).",
);
display(
  "max7219-matrix",
  "MAX7219 LED matrix 8×8",
  ["VCC", "GND", "DIN"],
  ["CS", "CLK", "DOUT"],
  "Matrix ya LED 64.",
);
display(
  "nokia-5110",
  "Nokia 5110 LCD",
  ["RST", "CE", "DC", "DIN"],
  ["CLK", "VCC", "BL", "GND"],
  "LCD ya 84×48.",
);
display(
  "epaper-2in9",
  'E-paper 2.9"',
  ["VCC", "GND", "DIN", "CLK"],
  ["CS", "DC", "RST", "BUSY"],
  "Skrini isiyotumia nguvu ikiwa imesimama.",
);

/* =============================== ACTUATORS ============================= */

two(
  "dc-motor",
  "DC motor 6V",
  "actuators",
  "motor",
  "RL",
  "M",
  { r: 8, l: 2e-3 },
  [P.r, P.l],
  "Motor ya DC; model: upinzani wa coil + inductance.",
  { pins: POLAR("+", "-"), label: () => "M", keywords: "motor dc" },
);
two(
  "gear-motor",
  "Gear motor TT 3–6V",
  "actuators",
  "motor",
  "RL",
  "M",
  { r: 10, l: 3e-3 },
  [P.r, P.l],
  "Motor yenye gia ya magari ya roboti.",
  { pins: POLAR("+", "-"), label: () => "TT" },
);
two(
  "vibration-motor",
  "Vibration motor",
  "actuators",
  "motor",
  "RL",
  "M",
  { r: 30, l: 1e-3 },
  [P.r, P.l],
  "Motor ndogo ya kutetemesha.",
  { pins: POLAR("+", "-"), label: () => "VIB" },
);
two(
  "water-pump-5v",
  "Water pump 5V",
  "actuators",
  "motor",
  "RL",
  "M",
  { r: 25, l: 2e-3 },
  [P.r, P.l],
  "Pampu ndogo ya maji ya umwagiliaji.",
  { pins: POLAR("+", "-"), label: () => "PUMP", keywords: "pump pampu irrigation" },
);
two(
  "fan-12v",
  "DC fan 12V",
  "actuators",
  "motor",
  "RL",
  "M",
  { r: 80, l: 5e-3 },
  [P.r, P.l],
  "Feni ya kupoza.",
  { pins: POLAR("+", "-"), label: () => "FAN" },
);
two(
  "solenoid-12v",
  "Solenoid 12V",
  "actuators",
  "ind",
  "RL",
  "SOL",
  { r: 24, l: 50e-3 },
  [P.r, P.l],
  "Solenoid ya kufunga/kufungua (kama valvu).",
  { label: () => "SOL", keywords: "solenoid valve" },
);
two(
  "solenoid-valve",
  "Solenoid valve 12V",
  "actuators",
  "ind",
  "RL",
  "SOL",
  { r: 30, l: 80e-3 },
  [P.r, P.l],
  "Valvu ya maji ya umwagiliaji janja.",
  { label: () => "VALVE", keywords: "valve irrigation maji" },
);
two(
  "buzzer-active",
  "Buzzer active 5V",
  "actuators",
  "buzzer",
  "R",
  "BZ",
  { r: 200 },
  [P.r],
  "Hulia ikipata 5V (oscillator ndani).",
  { pins: POLAR("+", "-"), label: () => "BZ" },
);
two(
  "buzzer-passive",
  "Buzzer passive",
  "actuators",
  "buzzer",
  "R",
  "BZ",
  { r: 16 },
  [P.r],
  "Inahitaji signal ya tone (PWM).",
  { pins: POLAR("+", "-"), label: () => "BZ" },
);
two(
  "speaker-8",
  "Speaker 8Ω 0.5W",
  "actuators",
  "speaker",
  "R",
  "LS",
  { r: 8 },
  [P.r],
  "Spika ndogo; model: 8Ω.",
  { label: () => "8Ω" },
);
box(
  "servo-sg90",
  "Servo SG90",
  "actuators",
  "M",
  ["GND", "VCC"],
  ["SIG"],
  "Servo ndogo ya 180° (PWM 50Hz).",
  { w: 70, keywords: "servo motor" },
);
box(
  "servo-mg996r",
  "Servo MG996R",
  "actuators",
  "M",
  ["GND", "VCC"],
  ["SIG"],
  "Servo yenye nguvu, gia za chuma.",
  { w: 70, keywords: "servo motor" },
);
box(
  "stepper-28byj",
  "Stepper 28BYJ-48",
  "actuators",
  "M",
  ["BLUE", "PINK"],
  ["YELLOW", "ORANGE", "RED"],
  "Stepper ya 5V (tumia ULN2003).",
  { w: 80, keywords: "stepper motor" },
);
box(
  "stepper-nema17",
  "Stepper NEMA17",
  "actuators",
  "M",
  ["A+", "A-"],
  ["B+", "B-"],
  "Stepper ya 3D printers na CNC.",
  { w: 70, keywords: "stepper motor cnc" },
);

/* ================================ DRIVERS ============================== */

const driver = (id: string, name: string, left: string[], right: string[], desc: string, w = 100) =>
  box(id, name, "drivers", "U", left, right, desc, { w, keywords: "driver interface" });
driver(
  "l298n",
  "L298N motor driver",
  ["IN1", "IN2", "IN3", "IN4", "ENA", "ENB"],
  ["OUT1", "OUT2", "OUT3", "OUT4", "12V", "GND", "5V"],
  "Huendesha motors 2 za DC hadi 2A.",
);
driver(
  "l293d",
  "L293D motor driver",
  ["EN1", "IN1", "OUT1", "GND", "GND2", "OUT2", "IN2", "VS"],
  ["VCC", "IN4", "OUT4", "GND3", "GND4", "OUT3", "IN3", "EN2"],
  "H-bridge mbili za 600mA.",
);
driver(
  "tb6612fng",
  "TB6612FNG driver",
  ["PWMA", "AIN1", "AIN2", "STBY", "BIN1", "BIN2", "PWMB", "GND"],
  ["VM", "VCC", "AO1", "AO2", "BO2", "BO1", "GND2"],
  "Driver ya MOSFET yenye ufanisi.",
);
driver(
  "uln2003",
  "ULN2003 Darlington array",
  ["IN1", "IN2", "IN3", "IN4", "IN5", "IN6", "IN7", "GND"],
  ["COM", "OUT7", "OUT6", "OUT5", "OUT4", "OUT3", "OUT2", "OUT1"],
  "Darlingtons 7 kwa relays na steppers.",
);
driver(
  "a4988",
  "A4988 stepper driver",
  ["EN", "MS1", "MS2", "MS3", "RST", "SLP", "STEP", "DIR"],
  ["VMOT", "GND", "2B", "2A", "1A", "1B", "VDD", "GND2"],
  "Microstepping driver ya NEMA17.",
);
driver(
  "drv8825",
  "DRV8825 stepper driver",
  ["EN", "M0", "M1", "M2", "RST", "SLP", "STEP", "DIR"],
  ["VMOT", "GND", "B2", "B1", "A1", "A2", "FLT", "GND2"],
  "Driver ya stepper ya 2.5A.",
);
driver(
  "pc817",
  "PC817 optocoupler",
  ["A", "K"],
  ["C", "E"],
  "Hutenganisha saketi mbili kwa mwanga.",
  70,
);
driver(
  "4n35",
  "4N35 optocoupler",
  ["A", "K", "NC"],
  ["B", "C", "E"],
  "Optocoupler yenye phototransistor.",
  70,
);
driver(
  "moc3021",
  "MOC3021 triac driver",
  ["A", "K", "NC"],
  ["MT1", "NC2", "MT2"],
  "Huendesha triac za AC.",
  70,
);
driver(
  "max232",
  "MAX232 RS-232",
  ["C1+", "V+", "C1-", "C2+", "C2-", "V-", "T2OUT", "R2IN"],
  ["VCC", "GND", "T1OUT", "R1IN", "R1OUT", "T1IN", "T2IN", "R2OUT"],
  "Hubadilisha TTL ↔ RS-232.",
);
driver(
  "ch340g",
  "CH340G USB-serial",
  ["GND", "TXD", "RXD", "V3", "UD+", "UD-", "XI", "XO"],
  ["VCC", "R232", "RTS", "DTR", "DCD", "RI", "DSR", "CTS"],
  "USB kwenda UART (kama kwenye Nano).",
);
driver(
  "txs0108e",
  "TXS0108E level shifter",
  ["VA", "A1", "A2", "A3", "A4", "OE"],
  ["VB", "B1", "B2", "B3", "B4", "GND"],
  "Hubadilisha 3.3V ↔ 5V.",
);
driver(
  "irf520-module",
  "IRF520 MOSFET module",
  ["SIG", "VCC", "GND"],
  ["V+", "V-", "VIN", "GND2"],
  "Moduli ya kuwasha mizigo ya DC kwa Arduino.",
);
driver(
  "relay-module-1ch",
  "Relay module 1-channel",
  ["VCC", "GND", "IN"],
  ["COM", "NO", "NC"],
  "Relay yenye transistor na LED ya kuonyesha.",
);

/* ================================= COMMS =============================== */

const comm = (id: string, name: string, left: string[], right: string[], desc: string, w = 90) =>
  box(id, name, "comms", "U", left, right, desc, { w, keywords: "wireless communication module" });
comm(
  "hc-05",
  "HC-05 Bluetooth",
  ["EN", "VCC", "GND"],
  ["TXD", "RXD", "STATE"],
  "Bluetooth classic ya master/slave.",
);
comm("hc-06", "HC-06 Bluetooth", ["VCC", "GND"], ["TXD", "RXD"], "Bluetooth slave rahisi.");
comm(
  "nrf24l01",
  "nRF24L01 2.4GHz",
  ["GND", "CE", "SCK", "MISO"],
  ["VCC", "CSN", "MOSI", "IRQ"],
  "Redio ya 2.4GHz kati ya bodi mbili.",
);
comm(
  "sim800l",
  "SIM800L GSM",
  ["NET", "VCC", "RST", "RXD"],
  ["TXD", "GND", "RING", "DTR"],
  "SMS, simu na GPRS.",
);
comm(
  "sim900",
  "SIM900 GSM shield",
  ["5V", "GND"],
  ["TX", "RX", "PWRKEY"],
  "GSM shield ya Arduino.",
);
comm(
  "lora-sx1278",
  "LoRa SX1278 433MHz",
  ["GND", "3V3", "RST", "DIO0"],
  ["NSS", "MOSI", "MISO", "SCK"],
  "Mawasiliano ya mbali (km kadhaa) kwa nguvu ndogo.",
);
comm(
  "esp-01",
  "ESP-01 Wi-Fi",
  ["GND", "GPIO2", "GPIO0", "RX"],
  ["TX", "CH_PD", "RST", "VCC"],
  "Moduli ndogo ya Wi-Fi.",
);
comm(
  "max485",
  "MAX485 RS-485",
  ["RO", "RE", "DE", "DI"],
  ["VCC", "B", "A", "GND"],
  "Mawasiliano ya viwandani kwa umbali mrefu.",
);
comm(
  "mcp2515",
  "MCP2515 CAN bus",
  ["VCC", "GND", "CS", "SO"],
  ["SI", "SCK", "INT", "CANH", "CANL"],
  "CAN bus ya magari.",
);
comm(
  "w5100",
  "W5100 Ethernet",
  ["5V", "GND", "SCK", "MISO"],
  ["MOSI", "SS", "RST", "RJ45"],
  "Ethernet kwa Arduino.",
);
comm(
  "ir-receiver",
  "IR receiver VS1838B",
  ["OUT", "GND"],
  ["VCC"],
  "Hupokea signals za remote za IR.",
  70,
);

/* =============================== SWITCHES ============================== */

two(
  "push-button",
  "Push button (momentary)",
  "switches",
  "button",
  "SW",
  "S",
  { closed: false },
  [P.closed],
  "Imefungwa ukiibonyeza tu. Bofya wakati wa simulation kuibonyeza.",
  { label: () => "BTN", keywords: "button switch push" },
);
two(
  "tactile-switch",
  "Tactile switch 6mm",
  "switches",
  "button",
  "SW",
  "S",
  { closed: false },
  [P.closed],
  "Kitufe kidogo cha PCB.",
  { label: () => "TACT" },
);
two(
  "toggle-switch",
  "Toggle switch SPST",
  "switches",
  "switch",
  "SW",
  "S",
  { closed: true },
  [P.closed],
  "Swichi ya ON/OFF.",
  { label: () => "SPST", keywords: "switch toggle on off" },
);
two(
  "slide-switch",
  "Slide switch",
  "switches",
  "switch",
  "SW",
  "S",
  { closed: true },
  [P.closed],
  "Swichi ya kusukuma.",
  { label: () => "SLIDE" },
);
two(
  "limit-switch",
  "Limit switch",
  "switches",
  "switch",
  "SW",
  "S",
  { closed: false },
  [P.closed],
  "Hufunga kitu kikiigusa (CNC, milango).",
  { label: () => "LIMIT" },
);
add({
  id: "spdt-switch",
  name: "SPDT switch",
  category: "switches",
  kind: "spdt",
  model: "SPDT",
  ref: "S",
  pins: [
    { name: "COM", x: -40, y: 0 },
    { name: "A", x: 40, y: -20 },
    { name: "B", x: 40, y: 20 },
  ],
  params: [{ key: "pos", label: "Position A", type: "bool", live: true }],
  defaults: { pos: true },
  description: "COM huunganishwa na A au B.",
  label: () => "SPDT",
  keywords: "switch spdt changeover",
});
box(
  "dpdt-switch",
  "DPDT switch",
  "switches",
  "S",
  ["A1", "COM1", "B1"],
  ["A2", "COM2", "B2"],
  "Swichi ya nguzo mbili (kubadilisha mwelekeo wa motor).",
  { w: 70 },
);
box(
  "dip-switch-4",
  "DIP switch 4-way",
  "switches",
  "S",
  ["1", "2", "3", "4"],
  ["8", "7", "6", "5"],
  "Swichi nne ndogo za kuweka mipangilio.",
  { w: 70 },
);
box(
  "rotary-encoder",
  "Rotary encoder KY-040",
  "switches",
  "S",
  ["GND", "+"],
  ["SW", "DT", "CLK"],
  "Kisu cha kuzunguka bila kikomo.",
  { w: 80 },
);
box(
  "keypad-4x4",
  "Keypad 4×4",
  "switches",
  "S",
  ["R1", "R2", "R3", "R4"],
  ["C1", "C2", "C3", "C4"],
  "Vitufe 16 (0–9, A–D, *, #).",
  { w: 80 },
);
box(
  "joystick",
  "Joystick module",
  "switches",
  "S",
  ["GND", "+5V"],
  ["VRx", "VRy", "SW"],
  "Joystick ya mihimili 2 + kitufe.",
  { w: 80 },
);

/* =============================== CONNECTORS ============================ */

const conn = (id: string, name: string, pins: string[], desc: string) =>
  box(id, name, "connectors", "J", [], pins, desc, {
    w: 50,
    keywords: "connector header terminal",
  });
conn("header-2", "Pin header 2-pin", ["1", "2"], "Header ya pini 2 (2.54mm).");
conn("header-3", "Pin header 3-pin", ["1", "2", "3"], "Header ya pini 3.");
conn("header-4", "Pin header 4-pin", ["1", "2", "3", "4"], "Header ya pini 4 (I2C, UART).");
conn("terminal-2", "Screw terminal 2-pin", ["1", "2"], "Terminal ya skrubu ya 5mm.");
conn("terminal-3", "Screw terminal 3-pin", ["1", "2", "3"], "Terminal ya skrubu ya pini 3.");
conn("barrel-jack", "DC barrel jack", ["+", "-", "SW"], "Soketi ya adapter ya 5.5×2.1mm.");
conn("usb-b", "USB-B connector", ["VBUS", "D-", "D+", "GND"], "Kiunganishi cha USB-B.");
conn("usb-c", "USB-C breakout", ["VBUS", "CC1", "CC2", "GND"], "USB-C ya kupokea 5V.");
conn("jst-ph2", "JST-PH 2-pin", ["+", "-"], "Kiunganishi cha betri za LiPo ndogo.");
conn("test-point", "Test point", ["TP"], "Sehemu ya kupima kwa probe.");

/* -------------------------- extended catalogue -------------------------- */

const seenIds = new Set(parts.map((p) => p.id));
buildCatalog({
  add: (p) => {
    seenIds.add(p.id);
    add(p);
  },
  has: (id) => seenIds.has(id),
  P,
  boxPins,
});
buildCatalogXL({
  add: (p) => {
    seenIds.add(p.id);
    add(p);
  },
  has: (id) => seenIds.has(id),
  P,
  boxPins,
});

/* ------------------------------ exports -------------------------------- */

export const PARTS: readonly PartDef[] = parts;
const BY_ID = new Map(parts.map((p) => [p.id, p]));
const HAY = new Map(
  parts.map((p) => [
    p.id,
    `${p.name} ${p.id} ${p.keywords ?? ""} ${p.description} ${p.en ?? ""} ${p.package ?? ""}`.toLowerCase(),
  ]),
);

export function getPart(id: string): PartDef | undefined {
  return BY_ID.get(id);
}

/** True when the analog engine simulates this part. */
export function isSimulated(part: PartDef) {
  return part.model !== "none";
}

export function partLabel(part: PartDef, params: Record<string, number | string | boolean>) {
  return part.label ? part.label(params) : "";
}

export function searchParts(query: string): PartDef[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...parts];
  const words = q.split(/\s+/);
  const scored: { p: PartDef; s: number }[] = [];
  for (const p of parts) {
    const hay = HAY.get(p.id)!;
    if (!words.every((w) => hay.includes(w))) continue;
    // exact id / name hits first, then name prefix, then everything else
    const name = p.name.toLowerCase();
    const s =
      p.id === q || name === q
        ? 0
        : name.startsWith(q) || p.id.startsWith(q)
          ? 1
          : name.includes(q)
            ? 2
            : 3;
    scored.push({ p, s });
  }
  return scored.sort((a, b) => a.s - b.s).map((x) => x.p);
}

/** English or Swahili description for the current UI language. */
export function partDescription(p: PartDef, language: string) {
  return language === "en" && p.en ? p.en : p.description;
}
