/** Pure models behind the built-in simulators (kept separate so they can be unit-tested). */

/* ------------------------------------------------------------------ DC circuit */

export const R_STEPS = [
  0, 10, 22, 47, 68, 100, 150, 220, 330, 470, 680, 1000, 1500, 2200, 3300, 4700, 6800, 10000,
];
export const LED_VF = 2;
export const LED_MAX = 0.03; // 30 mA burns a standard 5 mm LED
export const R_MAX_W = 0.25; // 1/4 W resistors

export type CircuitMode = "series" | "parallel";
export type CircuitInput = {
  mode: CircuitMode;
  V: number;
  R1: number;
  R2: number;
  closed: boolean;
  ledOk: boolean;
};
export type CircuitState = {
  iTotal: number;
  iLed: number;
  iR1: number;
  iR2: number;
  vR1: number;
  vR2: number;
  vLed: number;
  pR1: number;
  pR2: number;
  burns: boolean; // the LED would burn with these settings
};

/** Ideal source, ideal wires, LED as a fixed 2 V drop once it conducts. */
export function solveCircuit({ mode, V, R1, R2, closed, ledOk }: CircuitInput): CircuitState {
  const zero: CircuitState = {
    iTotal: 0,
    iLed: 0,
    iR1: 0,
    iR2: 0,
    vR1: 0,
    vR2: 0,
    vLed: 0,
    pR1: 0,
    pR2: 0,
    burns: false,
  };
  if (!closed) return zero;
  if (mode === "series") {
    if (!ledOk || V <= LED_VF) return { ...zero, vLed: V };
    const R = R1 + R2;
    const I = R === 0 ? Infinity : (V - LED_VF) / R;
    if (I > LED_MAX) return { ...zero, burns: true, vLed: V };
    return {
      ...zero,
      iTotal: I,
      iLed: I,
      iR1: I,
      iR2: I,
      vR1: I * R1,
      vR2: I * R2,
      vLed: LED_VF,
      pR1: I * I * R1,
      pR2: I * I * R2,
    };
  }
  // parallel: branch A = R1 + LED, branch B = R2
  let iA = 0;
  let burns = false;
  let vLed = V;
  if (ledOk && V > LED_VF) {
    iA = R1 === 0 ? Infinity : (V - LED_VF) / R1;
    if (iA > LED_MAX) {
      burns = true;
      iA = 0;
    } else vLed = LED_VF;
  }
  const iB = R2 === 0 ? Infinity : V / R2;
  return {
    iTotal: iA + iB,
    iLed: iA,
    iR1: iA,
    iR2: iB,
    vR1: iA * R1,
    vR2: V,
    vLed: ledOk ? vLed : V,
    pR1: iA * iA * R1,
    pR2: R2 === 0 ? Infinity : (V * V) / R2,
    burns,
  };
}

/* ------------------------------------------------------------------ RC */

/** Capacitor voltage under a 0/5 V square wave, starting discharged. */
export function rcTrace(R: number, C: number, freq: number, periods = 3, steps = 900) {
  const tau = R * C;
  const T = 1 / freq;
  const total = T * periods;
  const dt = total / steps;
  const pts: { t: number; vin: number; vc: number }[] = [];
  let vc = 0;
  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const vin = t % T < T / 2 ? 5 : 0;
    pts.push({ t, vin, vc });
    // exact step for a constant input over dt
    vc = vin + (vc - vin) * Math.exp(-dt / tau);
  }
  return { tau, T, total, pts };
}

/* ------------------------------------------------------------------ logic */

export type Gate = "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR" | "XNOR";
export const GATES: Gate[] = ["AND", "OR", "NOT", "NAND", "NOR", "XOR", "XNOR"];

export function gate(g: Gate, a: boolean, b: boolean): boolean {
  switch (g) {
    case "AND":
      return a && b;
    case "OR":
      return a || b;
    case "NOT":
      return !a;
    case "NAND":
      return !(a && b);
    case "NOR":
      return !(a || b);
    case "XOR":
      return a !== b;
    case "XNOR":
      return a === b;
  }
}

/* ------------------------------------------------------------------ solar */

export type Load = { id: string; watts: number; from: number; to: number; duty?: number };
export type SolarInput = {
  panelW: number;
  sunHours: number;
  batteryAh: number;
  chemistry: "lead" | "lifepo4";
  startSoc: number; // 0..1
  loads: Load[];
};
export type SolarStep = { h: number; solar: number; load: number; soc: number; outage: boolean };

const STEP = 0.25; // hours

export function loadAt(loads: Load[], h: number) {
  let w = 0;
  for (const l of loads) {
    const on = l.from <= l.to ? h >= l.from && h < l.to : h >= l.from || h < l.to;
    if (on) w += l.watts * (l.duty ?? 1);
  }
  return w;
}

export function simulateSolar(inp: SolarInput) {
  const capWh = inp.batteryAh * 12;
  const floor = inp.chemistry === "lead" ? 0.5 : 0.1; // allowed depth of discharge
  const peak = (inp.panelW * inp.sunHours * 0.8) / (24 / Math.PI);
  let soc = inp.startSoc;
  const steps: SolarStep[] = [];
  let made = 0;
  let used = 0;
  let wasted = 0;
  let outageH = 0;
  let firstOutage: number | null = null;
  let minSoc = soc;
  for (let h = 0; h < 24; h += STEP) {
    const solar = h >= 6 && h <= 18 ? peak * Math.sin((Math.PI * (h - 6)) / 12) : 0;
    const demand = loadAt(inp.loads, h) / 0.9; // inverter losses
    let e = soc * capWh + (solar - demand) * STEP;
    let outage = false;
    if (e > capWh) {
      wasted += e - capWh;
      e = capWh;
    }
    if (e < floor * capWh) {
      // battery protection cuts the loads for this step
      outage = demand > 0;
      e = Math.min(capWh, soc * capWh + solar * STEP);
      if (outage) {
        outageH += STEP;
        firstOutage ??= h;
      }
    } else used += demand * STEP;
    made += solar * STEP;
    soc = e / capWh;
    minSoc = Math.min(minSoc, soc);
    steps.push({ h, solar, load: outage ? 0 : demand, soc, outage });
  }
  return { steps, made, used, wasted, outageH, firstOutage, minSoc, endSoc: soc, floor, peak };
}
