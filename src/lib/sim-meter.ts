/**
 * Digital multimeter model: a 3½-digit meter with a rotary dial, three input
 * jacks and a bench of things to measure. It reproduces the real behaviour
 * learners need to see: ranges and "OL", AC vs DC, polarity, series vs parallel
 * connection, continuity beeps, diode test and the classic blown-fuse mistakes.
 */

export type Fn = "off" | "dcv" | "acv" | "dca" | "ohm" | "cont" | "diode" | "cap";
export type Jack = "v" | "ma" | "a10";
export type Hook = "across" | "series";

export type Setting = {
  id: string;
  fn: Fn;
  /** Full-scale value in base units (V, A or Ω). */
  max: number;
  label: string;
  unit: string;
  /** Multiply the base value by this to get the display unit. */
  scale: number;
  decimals: number;
};

export const DIAL: Setting[] = [
  { id: "off", fn: "off", max: 0, label: "OFF", unit: "", scale: 1, decimals: 0 },
  { id: "dcv-200m", fn: "dcv", max: 0.2, label: "200m", unit: "mV", scale: 1000, decimals: 1 },
  { id: "dcv-2", fn: "dcv", max: 2, label: "2", unit: "V", scale: 1, decimals: 3 },
  { id: "dcv-20", fn: "dcv", max: 20, label: "20", unit: "V", scale: 1, decimals: 2 },
  { id: "dcv-200", fn: "dcv", max: 200, label: "200", unit: "V", scale: 1, decimals: 1 },
  { id: "dcv-600", fn: "dcv", max: 600, label: "600", unit: "V", scale: 1, decimals: 0 },
  { id: "acv-200", fn: "acv", max: 200, label: "200", unit: "V~", scale: 1, decimals: 1 },
  { id: "acv-600", fn: "acv", max: 600, label: "600", unit: "V~", scale: 1, decimals: 0 },
  { id: "dca-20m", fn: "dca", max: 0.02, label: "20m", unit: "mA", scale: 1000, decimals: 2 },
  { id: "dca-200m", fn: "dca", max: 0.2, label: "200m", unit: "mA", scale: 1000, decimals: 1 },
  { id: "dca-10", fn: "dca", max: 10, label: "10A", unit: "A", scale: 1, decimals: 2 },
  { id: "ohm-200", fn: "ohm", max: 200, label: "200", unit: "Ω", scale: 1, decimals: 1 },
  { id: "ohm-2k", fn: "ohm", max: 2000, label: "2k", unit: "kΩ", scale: 0.001, decimals: 3 },
  { id: "ohm-20k", fn: "ohm", max: 20000, label: "20k", unit: "kΩ", scale: 0.001, decimals: 2 },
  { id: "ohm-200k", fn: "ohm", max: 200000, label: "200k", unit: "kΩ", scale: 0.001, decimals: 1 },
  { id: "ohm-2M", fn: "ohm", max: 2e6, label: "2M", unit: "MΩ", scale: 1e-6, decimals: 3 },
  { id: "cont", fn: "cont", max: 2000, label: "•)))", unit: "Ω", scale: 1, decimals: 0 },
  { id: "diode", fn: "diode", max: 2, label: "→|", unit: "V", scale: 1, decimals: 3 },
  { id: "cap-200n", fn: "cap", max: 200e-9, label: "200n", unit: "nF", scale: 1e9, decimals: 1 },
  { id: "cap-2u", fn: "cap", max: 2e-6, label: "2µ", unit: "µF", scale: 1e6, decimals: 3 },
  { id: "cap-200u", fn: "cap", max: 200e-6, label: "200µ", unit: "µF", scale: 1e6, decimals: 1 },
];
export const setting = (id: string) => DIAL.find((d) => d.id === id) ?? DIAL[0]!;

export type TargetKind = "dc" | "ac" | "res" | "diode" | "circuit" | "cap";
export type TargetGroup = "power" | "parts" | "sensors" | "circuits";
/** A value that follows a slider: light on an LDR, temperature on a thermistor, sun on a panel. */
export type Vary = "light" | "temp" | "sun";
export type Target = {
  id: string;
  name: readonly [string, string];
  kind: TargetKind;
  group: TargetGroup;
  vary?: Vary;
  /** Volts for sources, ohms for parts (Infinity = open), Vf for diodes. */
  value: number;
  /** Series circuit: supply voltage and current when the meter is not in the way. */
  supply?: number;
  current?: number;
  detail: readonly [string, string];
};

export const TARGETS: Target[] = [
  {
    id: "bat9",
    group: "power",
    name: ["Betri ya 9 V", "9 V battery"],
    kind: "dc",
    value: 9.42,
    detail: ["Betri mpya ya PP3. Chanzo cha DC.", "A fresh PP3 battery. A DC source."],
  },
  {
    id: "aa",
    group: "power",
    name: ["Betri ya AA (1.5 V)", "AA battery (1.5 V)"],
    kind: "dc",
    value: 1.287,
    detail: [
      "Betri iliyotumika kidogo. Iko chini ya 1.3 V?",
      "A partly used cell. Is it below 1.3 V?",
    ],
  },
  {
    id: "adapter",
    group: "power",
    name: ["Adapta ya 12 V ya router", "12 V router adapter"],
    kind: "dc",
    value: 12.31,
    detail: [
      "Toleo la DC la adapta. Pin ya katikati ni +.",
      "The adapter's DC output. Centre pin is +.",
    ],
  },
  {
    id: "mains",
    group: "power",
    name: ["Soketi ya ukutani (TANESCO)", "Wall socket (mains)"],
    kind: "ac",
    value: 231,
    detail: [
      "230 V AC — HATARI. Tumia safu ya V~ 600 na jack ya VΩ tu.",
      "230 V AC — DANGER. Use the V~ 600 range and the VΩ jack only.",
    ],
  },
  {
    id: "r220",
    group: "parts",
    name: ["Resistor: nyekundu-nyekundu-kahawia-dhahabu", "Resistor: red-red-brown-gold"],
    kind: "res",
    value: 218.6,
    detail: ["Rangi zinaonyesha 220 Ω ±5%.", "The bands say 220 Ω ±5%."],
  },
  {
    id: "r4k7",
    group: "parts",
    name: ["Resistor: njano-zambarau-nyekundu-dhahabu", "Resistor: yellow-violet-red-gold"],
    kind: "res",
    value: 4683,
    detail: ["Rangi zinaonyesha 4.7 kΩ ±5%.", "The bands say 4.7 kΩ ±5%."],
  },
  {
    id: "r100k",
    group: "parts",
    name: ["Resistor: kahawia-nyeusi-njano-dhahabu", "Resistor: brown-black-yellow-gold"],
    kind: "res",
    value: 99200,
    detail: ["Rangi zinaonyesha 100 kΩ ±5%.", "The bands say 100 kΩ ±5%."],
  },
  {
    id: "wire",
    group: "parts",
    name: ["Waya wa jumper", "Jumper wire"],
    kind: "res",
    value: 0.3,
    detail: ["Je, waya huu umekatika ndani?", "Is this wire broken inside?"],
  },
  {
    id: "fuse",
    group: "parts",
    name: ["Fuse ya glasi 2 A", "2 A glass fuse"],
    kind: "res",
    value: Infinity,
    detail: [
      "Fuse kutoka kwenye adapta iliyokufa. Bado nzima?",
      "A fuse from a dead adapter. Is it still good?",
    ],
  },
  {
    id: "led",
    group: "parts",
    name: ["LED nyekundu (anode kwa probe nyekundu)", "Red LED (anode to red probe)"],
    kind: "diode",
    value: 1.82,
    detail: [
      "Jaribio la diode linapima voltage ya mbele (Vf).",
      "The diode test reads the forward voltage (Vf).",
    ],
  },
  {
    id: "circuit",
    group: "circuits",
    name: [
      "Saketi: betri 9 V + resistor 470 Ω + LED",
      "Circuit: 9 V battery + 470 Ω resistor + LED",
    ],
    kind: "circuit",
    value: 7.1,
    supply: 9.0,
    current: 0.0151,
    detail: [
      "Kupima mkondo, fungua saketi na uweke meter katika series. Kupima voltage ya resistor, weka probes pande zake (across).",
      "For current, break the circuit and put the meter in series. For the resistor's voltage, put the probes across it.",
    ],
  },
];
TARGETS.push(
  {
    id: "usb",
    group: "power",
    name: ["Chaja ya simu (USB 5 V)", "Phone charger (USB 5 V)"],
    kind: "dc",
    value: 5.08,
    detail: [
      "USB inatoa 5 V (4.75–5.25 V ni sawa). Chini ya 4.75 V simu itachaji polepole.",
      "USB gives 5 V (4.75–5.25 V is fine). Below 4.75 V a phone charges slowly.",
    ],
  },
  {
    id: "li18650",
    group: "power",
    name: ["Betri ya Li-ion 18650", "Li-ion 18650 cell"],
    kind: "dc",
    value: 3.91,
    detail: [
      "Imejaa ≈ 4.2 V, nusu ≈ 3.7 V, tupu ≈ 3.0 V. Usiishushe chini ya 2.5 V.",
      "Full ≈ 4.2 V, half ≈ 3.7 V, empty ≈ 3.0 V. Never let it fall below 2.5 V.",
    ],
  },
  {
    id: "car",
    group: "power",
    name: ["Betri ya gari 12 V", "12 V car battery"],
    kind: "dc",
    value: 12.21,
    detail: [
      "Imejaa ≈ 12.6 V, nusu ≈ 12.2 V, chini ya 12.0 V inahitaji kuchajiwa.",
      "Full ≈ 12.6 V, half ≈ 12.2 V, below 12.0 V it needs charging.",
    ],
  },
  {
    id: "solar",
    group: "power",
    vary: "sun",
    name: ["Paneli ya sola 18 V (bila mzigo)", "18 V solar panel (no load)"],
    kind: "dc",
    value: 21.4,
    detail: [
      "Voltage ya paneli (Voc) inategemea mwanga. Badilisha jua kwa kitelezi.",
      "The panel's open-circuit voltage depends on the light. Change the sun with the slider.",
    ],
  },
  {
    id: "cap104",
    group: "parts",
    name: ["Capacitor ya ceramic '104'", "Ceramic capacitor '104'"],
    kind: "cap",
    value: 98.6e-9,
    detail: [
      "Msimbo 104 = 10 × 10⁴ pF = 100 nF. Tumia safu ya capacitance (F).",
      "Code 104 = 10 × 10⁴ pF = 100 nF. Use the capacitance (F) range.",
    ],
  },
  {
    id: "cap100u",
    group: "parts",
    name: ["Electrolytic 100 µF 25 V", "Electrolytic 100 µF 25 V"],
    kind: "cap",
    value: 96.4e-6,
    detail: [
      "Ina polarity: mguu mrefu ni +. Itoe chaji (discharge) kabla ya kupima.",
      "It is polarised: the long leg is +. Discharge it before measuring.",
    ],
  },
  {
    id: "capbad",
    group: "parts",
    name: ["Electrolytic 470 µF iliyovimba", "Swollen 470 µF electrolytic"],
    kind: "cap",
    value: 61.3e-6,
    detail: [
      "Imetoka kwenye power supply iliyoharibika. Kichwa chake kimevimba — je, bado ni nzima?",
      "From a failed power supply. Its top is bulging — is it still good?",
    ],
  },
  {
    id: "d4007",
    group: "parts",
    name: ["Diode 1N4007 (mstari kwa probe nyeusi)", "1N4007 diode (band to black probe)"],
    kind: "diode",
    value: 0.562,
    detail: [
      "Diode ya silicon: Vf ≈ 0.5–0.7 V upande mmoja, OL upande mwingine.",
      "A silicon diode: Vf ≈ 0.5–0.7 V one way, OL the other way.",
    ],
  },
  {
    id: "bc547",
    group: "parts",
    name: ["Transistor BC547: base → emitter", "BC547 transistor: base → emitter"],
    kind: "diode",
    value: 0.684,
    detail: [
      "Transistor ya NPN ni kama diode mbili. Base→emitter na base→collector zote ≈ 0.6–0.7 V.",
      "An NPN transistor acts like two diodes. Base→emitter and base→collector both read ≈ 0.6–0.7 V.",
    ],
  },
  {
    id: "ldr",
    group: "sensors",
    vary: "light",
    name: ["LDR (sensa ya mwanga)", "LDR (light sensor)"],
    kind: "res",
    value: 10000,
    detail: [
      "Resistance inashuka mwanga ukiongezeka: giza ≈ 200 kΩ, jua ≈ 300 Ω.",
      "Resistance falls as light rises: dark ≈ 200 kΩ, sunlight ≈ 300 Ω.",
    ],
  },
  {
    id: "ntc",
    group: "sensors",
    vary: "temp",
    name: ["Thermistor NTC 10 kΩ", "NTC 10 kΩ thermistor"],
    kind: "res",
    value: 10000,
    detail: [
      "10 kΩ kwa 25 °C. Joto likipanda, resistance inashuka (NTC).",
      "10 kΩ at 25 °C. As it gets hotter, the resistance falls (NTC).",
    ],
  },
);

/** Slider range and label for targets that follow a slider. */
export const VARY: Record<Vary, { min: number; max: number; start: number; unit: string }> = {
  light: { min: 0, max: 100, start: 40, unit: "%" },
  temp: { min: 0, max: 100, start: 25, unit: "°C" },
  sun: { min: 0, max: 100, start: 80, unit: "%" },
};

/** The value of a target for a slider position (ignored by fixed targets). */
export function valueOf(t: Target, knob: number): number {
  if (t.vary === "light") {
    // Log-linear: 200 kΩ in the dark to 300 Ω in full sun.
    const k = Math.min(100, Math.max(0, knob)) / 100;
    return 300 * Math.pow(200000 / 300, 1 - k);
  }
  if (t.vary === "temp") {
    const T = 273.15 + Math.min(100, Math.max(0, knob));
    return 10000 * Math.exp(3950 * (1 / T - 1 / 298.15));
  }
  if (t.vary === "sun") {
    const k = Math.min(100, Math.max(0, knob));
    return k <= 0 ? 0 : t.value * (1 - Math.exp(-k / 9));
  }
  return t.value;
}

export const target = (id: string) => TARGETS.find((t) => t.id === id) ?? TARGETS[0]!;

export type MeterInput = {
  dial: string;
  jack: Jack;
  target: string;
  hook: Hook;
  /** Probes swapped: red on the negative side. */
  reversed: boolean;
  fuseOk: boolean;
  /** Slider position for targets that vary (light, temperature, sun). */
  knob?: number;
};
export type MeterEvent = "fuse" | "short" | "live-ohm" | "danger" | null;
export type MeterReading = {
  display: string;
  unit: string;
  value: number | null;
  beep: boolean;
  ledOn: boolean;
  event: MeterEvent;
  /** Short explanation for the learner, Swahili then English. */
  note: readonly [string, string];
};

const OK: readonly [string, string] = ["", ""];

export function format(s: Setting, base: number) {
  const v = base * s.scale;
  const full = s.max * s.scale;
  if (Math.abs(v) > full * 0.9995 || !Number.isFinite(v)) return "OL";
  return v.toFixed(s.decimals);
}

/** What the meter shows for one setup. */
export function readMeter(inp: MeterInput): MeterReading {
  const s = setting(inp.dial);
  const t0 = target(inp.target);
  const t = { ...t0, value: valueOf(t0, inp.knob ?? (t0.vary ? VARY[t0.vary].start : 0)) };
  const sign = inp.reversed ? -1 : 1;
  const live = t.kind === "dc" || t.kind === "ac" || t.kind === "circuit";
  const circuitLed = t.kind === "circuit";
  const base: MeterReading = {
    display: "",
    unit: s.unit,
    value: null,
    beep: false,
    ledOn: circuitLed,
    event: null,
    note: OK,
  };
  if (s.fn === "off")
    return {
      ...base,
      display: "",
      unit: "",
      note: ["Meter imezimwa. Geuza swichi.", "The meter is off. Turn the dial."],
    };

  const currentJack = inp.jack !== "v";
  const sourceVolts =
    t.kind === "dc" ? t.value : t.kind === "ac" ? t.value : t.kind === "circuit" ? t.value : 0;

  // Probes in a current jack placed across a voltage source = a dead short through the meter.
  if (currentJack && live && (inp.hook === "across" || t.kind !== "circuit")) {
    if (t.kind === "ac")
      return {
        ...base,
        display: "",
        event: "danger",
        ledOn: false,
        note: [
          "HATARI! Probe kwenye jack ya mkondo zikiwekwa kwenye soketi zinasababisha short — mlipuko na moto. Usifanye hivi kwenye umeme halisi.",
          "DANGER! Probes in a current jack across a mains socket make a dead short — arc flash and fire. Never do this on real mains.",
        ],
      };
    if (inp.jack === "ma" && inp.fuseOk)
      return {
        ...base,
        display: "0.0",
        value: 0,
        event: "fuse",
        ledOn: false,
        note: [
          "Fuse ya mA imeungua! Ammeter ina resistance karibu sifuri, ukiiweka across chanzo unaunda short.",
          "The mA fuse blew! An ammeter is almost 0 Ω, so across a source it is a short circuit.",
        ],
      };
    if (inp.jack === "a10")
      return {
        ...base,
        display: s.fn === "dca" ? format(s, (sourceVolts / 0.05) * sign) : "0.00",
        event: "short",
        ledOn: false,
        note: [
          "Short kupitia jack ya 10 A: mkondo mkubwa sana, waya na betri zinapata joto. Ondoa probes haraka.",
          "Short through the 10 A jack: a huge current heats the leads and battery. Remove the probes now.",
        ],
      };
  }

  // Wrong jack for the function
  if (s.fn === "dca") {
    if (!currentJack)
      return {
        ...base,
        display: format(s, 0),
        value: 0,
        note: [
          "Probe nyekundu iko kwenye jack ya VΩ. Kupima mkondo, ihamishe kwenye mA au 10A.",
          "The red probe is in the VΩ jack. For current, move it to mA or 10A.",
        ],
      };
    if (inp.jack === "ma" && s.max > 0.2)
      return {
        ...base,
        display: format(s, 0),
        value: 0,
        note: ["Safu ya 10A inahitaji jack ya 10A.", "The 10A range needs the 10A jack."],
      };
    if (inp.jack === "a10" && s.max <= 0.2)
      return {
        ...base,
        display: format(s, 0),
        value: 0,
        note: ["Safu za mA zinatumia jack ya mA.", "The mA ranges use the mA jack."],
      };
  } else if (currentJack) {
    return {
      ...base,
      display: format(s, 0),
      value: 0,
      note: [
        "Kwa voltage, resistance na diode, probe nyekundu iwe kwenye jack ya VΩ.",
        "For voltage, resistance and diode tests, the red probe goes in the VΩ jack.",
      ],
    };
  }

  if (s.fn === "dca") {
    if (inp.jack === "ma" && !inp.fuseOk)
      return {
        ...base,
        display: format(s, 0),
        value: 0,
        ledOn: false,
        note: [
          "Fuse ya mA imeungua, meter haipitishi mkondo. Badilisha fuse.",
          "The mA fuse is blown so no current flows. Replace the fuse.",
        ],
      };
    if (t.kind !== "circuit")
      return {
        ...base,
        display: format(s, 0),
        value: 0,
        note: [
          "Hakuna mkondo unaopita: hiki si saketi iliyofungwa.",
          "No current flows: this is not a closed circuit.",
        ],
      };
    const i = t.current! * sign;
    if (inp.jack === "ma" && Math.abs(i) > 0.2 && inp.fuseOk)
      return {
        ...base,
        display: "0.0",
        event: "fuse",
        ledOn: false,
        note: ["Mkondo umezidi 200 mA — fuse imeungua.", "Over 200 mA — the fuse blew."],
      };
    const d = format(s, i);
    return {
      ...base,
      display: d,
      value: d === "OL" ? null : i,
      ledOn: true,
      note:
        d === "OL"
          ? [
              "Mkondo ni mkubwa kuliko safu hii. Chagua safu kubwa zaidi.",
              "The current is above this range. Pick a bigger range.",
            ]
          : [
              "Meter iko kwenye series: mkondo wote wa saketi unapita ndani yake.",
              "The meter is in series: the whole circuit current flows through it.",
            ],
    };
  }

  if (t.kind === "circuit" && inp.hook === "series" && (s.fn === "dcv" || s.fn === "acv")) {
    // Voltmeter in series: the huge meter resistance stops the current and it reads the supply.
    const v = s.fn === "dcv" ? (t.supply! - 1.4) * sign : 0;
    return {
      ...base,
      display: format(s, v),
      value: v,
      ledOn: false,
      note: [
        "Voltmeter katika series inazuia mkondo (resistance kubwa) — LED imezima na meter inaonyesha karibu voltage ya betri.",
        "A voltmeter in series blocks the current (very high resistance) — the LED goes out and it reads almost the battery voltage.",
      ],
    };
  }

  if (s.fn === "dcv") {
    if (t.kind === "ac")
      return {
        ...base,
        display: format(s, 0),
        value: 0,
        note: [
          "Hii ni AC. Safu ya V⎓ (DC) inaonyesha karibu 0. Tumia V~.",
          "This is AC. The V⎓ (DC) range shows about 0. Use V~.",
        ],
      };
    if (!live)
      return {
        ...base,
        display: format(s, 0),
        value: 0,
        note: [
          "Kipengele hiki hakina voltage. Kupima resistance tumia Ω.",
          "This part has no voltage. Use Ω for resistance.",
        ],
      };
    const v = t.value * sign;
    const d = format(s, v);
    return {
      ...base,
      display: d,
      value: d === "OL" ? null : v,
      note:
        d === "OL"
          ? [
              "OL = juu ya safu. Geuza kwenye safu kubwa zaidi.",
              "OL = over the range. Turn to a bigger range.",
            ]
          : inp.reversed
            ? [
                "Alama ya minus: probes zimegeuzwa. Probe nyekundu iko upande wa −.",
                "Minus sign: the probes are reversed. Red is on the − side.",
              ]
            : [
                "Safu nzuri ni ile ndogo kabisa isiyoonyesha OL — inatoa tarakimu nyingi.",
                "The best range is the smallest one that doesn't show OL — it gives the most digits.",
              ],
    };
  }

  if (s.fn === "acv") {
    if (t.kind !== "ac")
      return {
        ...base,
        display: format(s, live ? 0 : 0),
        value: 0,
        note: live
          ? ["Hii ni DC. Tumia V⎓ kupima DC.", "This is DC. Use V⎓ to measure DC."]
          : ["Hakuna voltage hapa.", "There is no voltage here."],
      };
    const d = format(s, t.value);
    return {
      ...base,
      display: d,
      value: d === "OL" ? null : t.value,
      note:
        d === "OL"
          ? [
              "231 V ni zaidi ya 200 — tumia safu ya 600.",
              "231 V is above 200 — use the 600 range.",
            ]
          : [
              "AC haina alama ya +/−: kugeuza probes hakubadilishi kitu.",
              "AC has no +/−: swapping probes changes nothing.",
            ],
    };
  }

  // Resistance, continuity and diode tests push a small current from the meter itself.
  if (live) {
    if (t.kind === "ac")
      return {
        ...base,
        display: "",
        event: "danger",
        note: [
          "HATARI! Usipime Ω, continuity au diode kwenye umeme ulio hai — unaweza kuharibu meter na kujiumiza.",
          "DANGER! Never use Ω, continuity or diode test on live mains — it can destroy the meter and hurt you.",
        ],
      };
    return {
      ...base,
      display: "Err",
      event: "live-ohm",
      note: [
        "Zima umeme kwanza! Resistance hupimwa tu bila umeme kwenye saketi.",
        "Switch the power off first! Resistance is only measured with the circuit unpowered.",
      ],
    };
  }

  if (s.fn === "cap") {
    if (t.kind !== "cap")
      return {
        ...base,
        display: format(s, 0),
        value: 0,
        note: [
          "Hiki si capacitor. Safu ya F inapima capacitance tu.",
          "This is not a capacitor. The F range only measures capacitance.",
        ],
      };
    const d = format(s, t.value);
    const bad = t.id === "capbad";
    return {
      ...base,
      display: d,
      value: d === "OL" ? null : t.value,
      note:
        d === "OL"
          ? [
              "OL = capacitor ni kubwa kuliko safu hii. Chagua safu kubwa zaidi.",
              "OL = the capacitor is bigger than this range. Pick a bigger range.",
            ]
          : bad
            ? [
                "Imeandikwa 470 µF lakini inasoma karibu 61 µF — imepoteza zaidi ya 80%. Ni MBOVU: ibadilishe.",
                "Marked 470 µF but reads about 61 µF — it lost over 80%. It is BAD: replace it.",
              ]
            : [
                "Electrolytic huwa ndani ya ±20% ya thamani iliyoandikwa; ceramic ±10–20%.",
                "Electrolytics are usually within ±20% of the marked value; ceramics ±10–20%.",
              ],
    };
  }

  if (s.fn === "ohm" && t.kind === "cap")
    return {
      ...base,
      display: "OL",
      note: [
        "Capacitor inachaji kutoka kwa meter: resistance inapanda hadi OL. Hiyo ni kawaida — kupima thamani yake tumia safu ya F.",
        "The capacitor charges from the meter, so the reading climbs to OL. That is normal — use the F range to measure it.",
      ],
    };

  if (s.fn === "ohm") {
    if (t.kind === "diode")
      return {
        ...base,
        display: inp.reversed ? "OL" : format(s, 1.2e6),
        value: null,
        note: [
          "Safu ya Ω haifai kwa diode — tumia jaribio la diode (→|).",
          "The Ω range is no good for diodes — use the diode test (→|).",
        ],
      };
    const d = format(s, t.value);
    return {
      ...base,
      display: d,
      value: d === "OL" ? null : t.value,
      note:
        d === "OL"
          ? Number.isFinite(t.value)
            ? [
                "OL = juu ya safu. Chagua safu kubwa zaidi.",
                "OL = above the range. Choose a bigger range.",
              ]
            : [
                "OL kwenye kila safu = njia imekatika (open circuit).",
                "OL on every range = an open circuit.",
              ]
          : /^-?0\.0+$/.test(d) && t.value > 0
            ? [
                "Safu hii ni kubwa mno: tarakimu zote ni sifuri. Shuka kwenye safu ndogo zaidi.",
                "This range is too big: every digit is zero. Turn down to a smaller range.",
              ]
            : t0.vary === "light"
              ? [
                  "Songa kitelezi cha mwanga: resistance ya LDR inashuka mwanga ukiongezeka.",
                  "Move the light slider: the LDR's resistance falls as the light rises.",
                ]
              : t0.vary === "temp"
                ? [
                    "Songa kitelezi cha joto: NTC ina 10 kΩ kwa 25 °C na inashuka joto likipanda.",
                    "Move the temperature slider: the NTC is 10 kΩ at 25 °C and falls as it heats up.",
                  ]
                : [
                    "Linganisha na rangi za resistor: iko ndani ya ±5%?",
                    "Compare with the colour bands: is it within ±5%?",
                  ],
    };
  }

  if (s.fn === "cont") {
    const r = t.kind === "diode" || t.kind === "cap" ? Infinity : t.value;
    const beep = r < 30;
    return {
      ...base,
      display: Number.isFinite(r) && r < 2000 ? r.toFixed(0) : "OL",
      value: Number.isFinite(r) ? r : null,
      beep,
      note: beep
        ? ["Beep! Njia imeunganika (continuity).", "Beep! The path is continuous."]
        : [
            "Hakuna beep — njia imekatika au resistance ni kubwa.",
            "No beep — the path is open or the resistance is high.",
          ],
    };
  }

  // diode test
  if (t.kind === "diode") {
    if (inp.reversed)
      return {
        ...base,
        display: "OL",
        note: [
          "Reverse bias: diode haipitishi — OL ni kawaida. Geuza probes.",
          "Reverse bias: the diode blocks — OL is normal. Swap the probes.",
        ],
      };
    return {
      ...base,
      display: format(s, t.value),
      value: t.value,
      ledOn: t.id === "led",
      note:
        t.id === "led"
          ? [
              "Vf ya LED nyekundu ni karibu 1.8 V. LED inawaka kidogo wakati wa jaribio.",
              "A red LED's Vf is about 1.8 V. It glows faintly during the test.",
            ]
          : t.id === "bc547"
            ? [
                "Junction ya base–emitter iko sawa (≈ 0.68 V). Kama ingesoma 0.000 kila upande, transistor ingekuwa short.",
                "The base–emitter junction is fine (≈ 0.68 V). Reading 0.000 both ways would mean a shorted transistor.",
              ]
            : [
                "Diode ya silicon nzima: ≈ 0.56 V upande huu na OL ukigeuza probes.",
                "A good silicon diode: ≈ 0.56 V this way and OL with the probes swapped.",
              ],
    };
  }
  const d = format(s, t.value);
  return {
    ...base,
    display: d,
    value: null,
    note: [
      "Jaribio la diode linaonyesha voltage, si resistance.",
      "The diode test shows a voltage, not a resistance.",
    ],
  };
}
