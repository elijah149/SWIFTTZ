import { getPart } from "./parts";
import {
  emptyCircuit,
  pinPositions,
  simplify,
  uid,
  type Analysis,
  type Circuit,
  type PartInstance,
  type Pt,
} from "./model";

/**
 * Guided experiments. They double as engineering acceptance tests: each one has
 * expected results that src/test/circuit-lab.test.ts checks against the engine.
 */

export type Example = {
  id: string;
  title: string;
  level: "Mwanzo" | "Kati" | "Juu";
  summary: string;
  /** What the student should observe/measure. */
  goal: string;
  build: () => Circuit;
};

type Placed = PartInstance & { pin: (name: string) => Pt };
type Rot = 0 | 1 | 2 | 3;

function builder(name: string, analysis: Analysis) {
  const c = emptyCircuit(name);
  c.analysis = analysis;
  const counts: Record<string, number> = {};
  const place = (
    partId: string,
    x: number,
    y: number,
    rot: Rot = 0,
    params: PartInstance["params"] = {},
    ref?: string,
  ): Placed => {
    const def = getPart(partId);
    if (!def) throw new Error(`Unknown part ${partId}`);
    let r = ref;
    if (!r) {
      if (def.model === "GND") r = "GND";
      else if (def.model === "RAIL") r = "VCC";
      else {
        counts[def.ref] = (counts[def.ref] ?? 0) + 1;
        r = `${def.ref}${counts[def.ref]}`;
      }
    }
    const inst: PartInstance = {
      id: uid("p"),
      partId,
      ref: r,
      x,
      y,
      rot,
      params: { ...def.defaults, ...params },
    };
    c.parts.push(inst);
    const pins = pinPositions(inst, def);
    return Object.assign(inst, {
      pin: (n: string) => {
        const p = pins.find((q) => q.name === n);
        if (!p) throw new Error(`${partId} has no pin ${n}`);
        return { x: p.x, y: p.y };
      },
    });
  };
  /** Wire through the given points (each step must be horizontal or vertical). */
  const path = (...pts: (Pt | [number, number])[]) => {
    const points = pts.map((p) => (Array.isArray(p) ? { x: p[0], y: p[1] } : p));
    c.wires.push({ id: uid("w"), points: simplify(points) });
  };
  /** Ground symbol whose pin sits exactly at (x, y). */
  const ground = (x: number, y: number, up = false) =>
    up ? place("ground", x, y - 20, 2) : place("ground", x, y + 20);
  return { c, place, path, ground };
}

export const EXAMPLES: Example[] = [
  {
    id: "led-series",
    title: "LED na resistor (series)",
    level: "Mwanzo",
    summary: "Betri ya 9V, resistor ya 470Ω na LED nyekundu.",
    goal: "Pima current ya LED (~15 mA) na voltage yake (~1.9 V). Badilisha resistor uone mwanga ukibadilika.",
    build: () => {
      const { c, place, path, ground } = builder("LED Series Circuit", { type: "op" });
      place("battery-9v", 100, 200, 1);
      place("resistor", 220, 100, 0, { r: 470 });
      place("ammeter", 360, 100);
      place("led-red", 480, 200, 1);
      place("voltmeter", 600, 200, 1);
      path([100, 160], [100, 100], [180, 100]);
      path([260, 100], [320, 100]);
      path([400, 100], [480, 100], [480, 160]);
      path([480, 240], [480, 320], [100, 320], [100, 240]);
      path([480, 130], [600, 130], [600, 160]);
      path([600, 240], [600, 320], [480, 320]);
      ground(100, 320);
      return c;
    },
  },
  {
    id: "voltage-divider",
    title: "Voltage divider",
    level: "Mwanzo",
    summary: "12V kugawanywa na resistors mbili za 10k.",
    goal: "Voltmeter ionyeshe 6 V. Badilisha R2 uone Vout = Vin·R2/(R1+R2).",
    build: () => {
      const { c, place, path, ground } = builder("Voltage Divider", { type: "op" });
      place("dc-source", 100, 200, 1, { v: 12 });
      place("resistor", 260, 140, 1, { r: 10000 });
      place("resistor", 260, 260, 1, { r: 10000 });
      place("voltmeter", 400, 240, 1);
      path([100, 160], [100, 100], [260, 100]);
      path([260, 180], [260, 220]);
      path([260, 300], [260, 340], [100, 340], [100, 240]);
      path([260, 200], [400, 200]);
      path([400, 280], [400, 340], [260, 340]);
      ground(100, 340);
      return c;
    },
  },
  {
    id: "rc-charging",
    title: "Kuchaji capacitor (RC)",
    level: "Mwanzo",
    summary: "5V kupitia 10kΩ kwenda 100µF: τ = RC = 1 s.",
    goal: "Kwenye Oscilloscope, voltage ya capacitor ifike 63% (3.16 V) baada ya sekunde 1.",
    build: () => {
      const { c, place, path, ground } = builder("RC Charging", {
        type: "tran",
        stop: 5,
        step: 0.005,
      });
      place("dc-source", 100, 200, 1, { v: 5 });
      place("resistor", 220, 100, 0, { r: 10000 });
      place("cap-elec-100u", 360, 200, 1, { c: 100e-6, ic: 0 });
      place("scope-probe", 420, 60, 0, {}, "VC");
      path([100, 160], [100, 100], [180, 100]);
      path([260, 100], [360, 100], [360, 160]);
      path([420, 80], [420, 100], [360, 100]);
      path([360, 240], [360, 320], [100, 320], [100, 240]);
      ground(100, 320);
      return c;
    },
  },
  {
    id: "bridge-rectifier",
    title: "Bridge rectifier na filter",
    level: "Kati",
    summary: "AC ya 12 Vp 50 Hz → bridge → 470µF → 1kΩ.",
    goal: "Ona AC ikigeuka DC ~10.5 V yenye ripple ndogo (<0.5 V).",
    build: () => {
      const { c, place, path, ground } = builder("Bridge Rectifier", {
        type: "tran",
        stop: 0.1,
        step: 0.0001,
      });
      place("ac-source", 100, 200, 1, { amp: 12, freq: 50 });
      place("bridge-db107", 260, 200);
      place("cap-elec-470u", 420, 200, 1);
      place("resistor", 520, 200, 1, { r: 1000 });
      place("scope-probe", 470, 80, 0, {}, "VDC");
      path([100, 160], [100, 120], [180, 120], [180, 200], [210, 200]);
      path([100, 240], [100, 340], [340, 340], [340, 200], [310, 200]);
      path([260, 150], [260, 110], [520, 110], [520, 160]);
      path([420, 110], [420, 160]);
      path([470, 100], [470, 110]);
      path([260, 250], [260, 290], [520, 290], [520, 240]);
      path([420, 240], [420, 290]);
      ground(420, 290);
      return c;
    },
  },
  {
    id: "transistor-switch",
    title: "Transistor kama swichi",
    level: "Kati",
    summary: "BC547 inawasha LED; kitufe kinapeleka current kwenye base.",
    goal: "Kitufe kikiwa ON: Ic ≈ 20 mA, transistor inasaturate na LED inawaka. Kizime uone LED ikizima.",
    build: () => {
      const { c, place, path, ground } = builder("Transistor Switch", { type: "op" });
      place("battery-9v", 100, 200, 1);
      place("push-button", 220, 100, 0, { closed: true });
      place("resistor", 320, 200, 0, { r: 10000 });
      place("bc547", 420, 200);
      place("led-green", 440, 20, 1);
      place("resistor", 440, 120, 1, { r: 330 });
      path([100, 160], [100, -20], [440, -20]);
      path([100, 100], [180, 100]);
      path([260, 100], [280, 100], [280, 200]);
      path([360, 200], [380, 200]);
      path([440, 60], [440, 80]);
      path([440, 240], [440, 320], [100, 320], [100, 240]);
      ground(100, 320);
      return c;
    },
  },
  {
    id: "opamp-amplifier",
    title: "Op-amp non-inverting amplifier",
    level: "Kati",
    summary: "LM358 yenye gain 1 + 100k/10k = 11, supply ±12V.",
    goal: "Input 0.5 V → output ≈ 5.5 V. Badilisha Rf ubadilishe gain.",
    build: () => {
      const { c, place, path, ground } = builder("Non-inverting Amplifier", { type: "op" });
      place("lm358", 300, 200);
      place("dc-source", 160, 300, 1, { v: 0.5 }, "VIN");
      place("resistor", 220, 100, 1, { r: 10000 }, "RG");
      place("resistor", 300, 80, 0, { r: 100000 }, "RF");
      place("rail-12", 300, 140);
      place("dc-source", 300, 300, 3, { v: 12 }, "VEE");
      place("voltmeter", 460, 280, 1);
      path([160, 260], [160, 220], [250, 220]);
      path([250, 180], [220, 180], [220, 140]);
      ground(220, 60, true);
      path([260, 80], [240, 80], [240, 180]);
      path([340, 80], [390, 80], [390, 200], [360, 200]);
      path([300, 240], [300, 260]);
      path([300, 340], [300, 380]);
      path([160, 340], [160, 380], [460, 380]);
      path([390, 200], [460, 200], [460, 240]);
      path([460, 320], [460, 380]);
      ground(160, 380);
      return c;
    },
  },
  {
    id: "zener-regulator",
    title: "Zener voltage regulator",
    level: "Mwanzo",
    summary: "12V → 1kΩ → zener ya 5.1V.",
    goal: "Voltage ya zener ibaki ~5.1 V hata ukibadilisha chanzo kati ya 8 V na 15 V.",
    build: () => {
      const { c, place, path, ground } = builder("Zener Regulator", { type: "op" });
      place("dc-source", 100, 200, 1, { v: 12 });
      place("resistor", 220, 100, 0, { r: 1000 });
      place("zener-5v1", 360, 200, 3);
      place("voltmeter", 480, 200, 1);
      path([100, 160], [100, 100], [180, 100]);
      path([260, 100], [360, 100], [360, 160]);
      path([360, 130], [480, 130], [480, 160]);
      path([360, 240], [360, 320]);
      path([100, 240], [100, 320], [480, 320], [480, 240]);
      ground(100, 320);
      return c;
    },
  },
  {
    id: "regulator-7805",
    title: "7805: 9V kwenda 5V",
    level: "Mwanzo",
    summary: "Regulator ya 7805 inalisha mzigo wa 220Ω.",
    goal: "Output ibaki 5.0 V; jaribu kupunguza betri chini ya 7 V uone dropout.",
    build: () => {
      const { c, place, path, ground } = builder("7805 Regulator", { type: "op" });
      place("battery-9v", 100, 200, 1);
      place("7805", 260, 100);
      place("resistor", 400, 200, 1, { r: 220 }, "RL");
      place("voltmeter", 520, 200, 1);
      path([100, 160], [100, 100], [200, 100]);
      path([320, 100], [400, 100], [400, 160]);
      path([400, 130], [520, 130], [520, 160]);
      path([260, 140], [260, 320]);
      path([100, 240], [100, 320], [520, 320], [520, 240]);
      path([400, 240], [400, 320]);
      ground(100, 320);
      return c;
    },
  },
  {
    id: "rc-lowpass",
    title: "RC low-pass filter",
    level: "Kati",
    summary: "Sine ya 1 kHz kupitia 1.6kΩ / 100nF (fc ≈ 1 kHz).",
    goal: "Kwenye Oscilloscope, output iwe ~70% ya input na ichelewe (phase lag).",
    build: () => {
      const { c, place, path, ground } = builder("RC Low-pass Filter", {
        type: "tran",
        stop: 0.005,
        step: 0.000005,
      });
      place("function-generator", 100, 200, 1, { amp: 1, freq: 1000 });
      place("resistor", 220, 100, 0, { r: 1600 });
      place("cap-ceramic-100n", 360, 200, 1);
      place("scope-probe", 140, 60, 0, {}, "IN");
      place("scope-probe", 420, 60, 0, {}, "OUT");
      path([100, 160], [100, 100], [180, 100]);
      path([140, 80], [140, 100]);
      path([260, 100], [360, 100], [360, 160]);
      path([420, 80], [420, 100], [360, 100]);
      path([360, 240], [360, 320], [100, 320], [100, 240]);
      ground(100, 320);
      return c;
    },
  },
  {
    id: "arduino-blink",
    title: "Arduino UNO: Blink LED",
    level: "Mwanzo",
    summary: "D13 → 220Ω → LED → GND, programu ya Blink (sekunde 0.5).",
    goal: "Endesha Transient: LED iwake na kuzima kila sekunde 0.5; ona D13 kwenye Oscilloscope.",
    build: () => {
      const { c, place, path, ground } = builder("Arduino Blink", {
        type: "tran",
        stop: 3,
        step: 0.01,
      });
      const a = place("arduino-uno", 200, 240);
      const d13 = a.pin("D13");
      const gnd = a.pin("GND2");
      place("resistor", d13.x + 80, d13.y, 0, { r: 220 });
      const led = place("led-red", d13.x + 200, d13.y + 60, 1);
      place("scope-probe", d13.x + 20, d13.y - 40, 0, {}, "D13");
      path(d13, [d13.x + 40, d13.y]);
      path([d13.x + 20, d13.y - 20], [d13.x + 20, d13.y]);
      path([d13.x + 120, d13.y], [d13.x + 200, d13.y], led.pin("A"));
      path(led.pin("K"), [led.pin("K").x, gnd.y], gnd);
      ground(gnd.x + 60, gnd.y);
      return c;
    },
  },
  {
    id: "logic-and",
    title: "AND gate na swichi mbili",
    level: "Mwanzo",
    summary: "LED inawaka tu swichi zote mbili zikiwa ON.",
    goal: "Badilisha swichi A na B kisha endesha tena; tengeneza truth table.",
    build: () => {
      const { c, place, path, ground } = builder("AND Gate Logic", { type: "op" });
      place("rail-5", 140, 60);
      place("rail-5", 140, 260);
      place("toggle-switch", 220, 100, 0, { closed: true }, "SA");
      place("toggle-switch", 220, 300, 0, { closed: true }, "SB");
      place("resistor", 300, 150, 1, { r: 10000 });
      place("resistor", 300, 350, 1, { r: 10000 });
      place("gate-and", 400, 200);
      place("resistor", 540, 200, 0, { r: 330 });
      place("led-yellow", 620, 260, 1);
      path([140, 80], [140, 100], [180, 100]);
      path([140, 280], [140, 300], [180, 300]);
      path([260, 100], [320, 100], [320, 180], [350, 180]);
      path([300, 100], [300, 110]);
      ground(300, 190);
      path([260, 300], [330, 300], [330, 220], [350, 220]);
      path([300, 300], [300, 310]);
      ground(300, 390);
      path([460, 200], [500, 200]);
      path([580, 200], [620, 200], [620, 220]);
      ground(620, 300);
      return c;
    },
  },
  {
    id: "mosfet-motor",
    title: "MOSFET inaendesha motor",
    level: "Kati",
    summary: "IRLZ44N inawasha motor ya 6V kutoka signal ya 5V, na flyback diode.",
    goal: "Ona current ya motor (~0.75 A) na kwa nini diode ya flyback inahitajika.",
    build: () => {
      const { c, place, path, ground } = builder("MOSFET Motor Driver", { type: "op" });
      place("dc-source", 100, 200, 1, { v: 6 });
      place("dc-motor", 360, 100, 1);
      place("1n4007", 460, 100, 3);
      place("irlz44n", 340, 220);
      place("rail-5", 200, 160);
      place("resistor", 260, 220, 0, { r: 100 }, "RG");
      path([100, 160], [100, 20], [460, 20]);
      path([360, 20], [360, 60]);
      path([460, 20], [460, 60]);
      path([360, 140], [360, 180]);
      path([460, 140], [460, 160], [360, 160]);
      path([200, 180], [200, 220], [220, 220]);
      path([360, 260], [360, 320], [100, 320], [100, 240]);
      ground(100, 320);
      return c;
    },
  },
];

/** A fresh circuit with a 9V battery already connected to Ground. */
export function starterCircuit(name = "New circuit") {
  const { c, place, path, ground } = builder(name, { type: "op" });
  place("battery-9v", 100, 200, 1);
  path([100, 240], [100, 300]);
  ground(100, 300);
  return c;
}

export function exampleById(id: string) {
  return EXAMPLES.find((e) => e.id === id) ?? null;
}
