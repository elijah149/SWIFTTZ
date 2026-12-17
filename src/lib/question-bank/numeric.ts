/**
 * Parametric question generators. Every answer is computed, so each new set
 * of numbers is a new question with a guaranteed-correct answer.
 */
import {
  e12,
  grp,
  intOpts,
  num,
  numeric,
  si,
  type Draft,
  type Gen,
  type L,
  type Rng,
} from "./core";

const d = (q: L, o: { a: L | string; wrong: (L | string)[] }, ex: L): Draft => ({
  q,
  a: o.a,
  wrong: o.wrong,
  ex,
});

/* ---------------------------------------------------------------- electricity */

export const ohmI: Gen = (r) => {
  const V = r.pick([3, 3.3, 5, 6, 9, 12, 15, 18, 24, 48]);
  const R = e12(r, 1, 4);
  const I = V / R;
  return d(
    [
      `Resistor ya ${si(R, "Ω")} imeunganishwa kwenye ${num(V)} V. Mkondo (current) ni kiasi gani?`,
      `A resistor of ${si(R, "Ω")} is connected to ${num(V)} V. What current flows?`,
    ],
    numeric(I, [V * R, R / V, I * 1000], (n) => si(n, "A")),
    [
      `I = V ÷ R = ${num(V)} ÷ ${si(R, "Ω")} = ${si(I, "A")}.`,
      `I = V ÷ R = ${num(V)} ÷ ${si(R, "Ω")} = ${si(I, "A")}.`,
    ],
  );
};

export const ohmV: Gen = (r) => {
  const I = r.pick([2, 5, 10, 15, 20, 25, 30, 50, 100, 150, 200, 250, 500]) / 1000;
  const R = e12(r, 1, 3);
  const V = I * R;
  if (V > 60 || V < 0.05) return null;
  return d(
    [
      `Mkondo wa ${si(I, "A")} unapita kwenye resistor ya ${si(R, "Ω")}. Voltage juu yake ni ngapi?`,
      `${si(I, "A")} flows through a resistor of ${si(R, "Ω")}. What is the voltage across it?`,
    ],
    numeric(V, [R / I, I / R, V * 1000], (n) => si(n, "V")),
    [
      `V = I × R = ${si(I, "A")} × ${si(R, "Ω")} = ${si(V, "V")}.`,
      `V = I × R = ${si(I, "A")} × ${si(R, "Ω")} = ${si(V, "V")}.`,
    ],
  );
};

export const ohmR: Gen = (r) => {
  const V = r.pick([3.3, 5, 9, 12, 24, 230]);
  const I = r.pick([1, 2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 200]) / 1000;
  const R = V / I;
  return d(
    [
      `Kifaa kinachukua ${si(I, "A")} kikiwa kwenye ${num(V)} V. Upinzani (resistance) wake ni upi?`,
      `A device draws ${si(I, "A")} from ${num(V)} V. What is its resistance?`,
    ],
    numeric(R, [V * I, I / V, R / 1000], (n) => si(n, "Ω")),
    [
      `R = V ÷ I = ${num(V)} ÷ ${si(I, "A")} = ${si(R, "Ω")}.`,
      `R = V ÷ I = ${num(V)} ÷ ${si(I, "A")} = ${si(R, "Ω")}.`,
    ],
  );
};

export const powerVI: Gen = (r) => {
  const V = r.pick([5, 12, 24, 48, 110, 230]);
  const I = r.pick([0.1, 0.25, 0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]);
  const P = V * I;
  return d(
    [
      `Kifaa kinatumia ${num(I)} A kwenye ${V} V. Nguvu (power) yake ni ngapi?`,
      `A device draws ${num(I)} A at ${V} V. How much power does it use?`,
    ],
    numeric(P, [V / I, I / V, P * 2], (n) => si(n, "W")),
    [
      `P = V × I = ${V} × ${num(I)} = ${si(P, "W")}.`,
      `P = V × I = ${V} × ${num(I)} = ${si(P, "W")}.`,
    ],
  );
};

export const powerIR: Gen = (r) => {
  const I = r.pick([10, 20, 50, 100, 200, 300, 500]) / 1000;
  const R = e12(r, 1, 3);
  const P = I * I * R;
  if (P > 50) return null;
  return d(
    [
      `Mkondo wa ${si(I, "A")} unapita kwenye resistor ya ${si(R, "Ω")}. Resistor inapoteza nguvu kiasi gani kama joto?`,
      `${si(I, "A")} flows through a resistor of ${si(R, "Ω")}. How much power does it dissipate?`,
    ],
    numeric(P, [I * R, (I * I) / R, P * 1000], (n) => si(n, "W")),
    [
      `P = I² × R = ${si(I, "A")}² × ${si(R, "Ω")} = ${si(P, "W")}.`,
      `P = I² × R = ${si(I, "A")}² × ${si(R, "Ω")} = ${si(P, "W")}.`,
    ],
  );
};

export const currentFromPower: Gen = (r) => {
  const P = r.pick([5, 9, 15, 40, 60, 100, 250, 500, 750, 1000, 1500, 2000, 2200, 3000]);
  const V = r.pick([12, 24, 230]);
  const I = P / V;
  return d(
    [
      `Kifaa cha ${grp(P)} W kinatumia ${V} V. Kinachukua mkondo kiasi gani?`,
      `A ${grp(P)} W appliance runs on ${V} V. How much current does it draw?`,
    ],
    numeric(I, [P * V, V / P, I * 10], (n) => si(n, "A")),
    [
      `I = P ÷ V = ${grp(P)} ÷ ${V} = ${si(I, "A")}.`,
      `I = P ÷ V = ${grp(P)} ÷ ${V} = ${si(I, "A")}.`,
    ],
  );
};

export const series: Gen = (r) => {
  const n = r.int(2, 4);
  const rs = Array.from({ length: n }, () => e12(r, 1, 3));
  const tot = rs.reduce((a, b) => a + b, 0);
  const par = 1 / rs.reduce((a, b) => a + 1 / b, 0);
  const list = rs.map((x) => si(x, "Ω")).join(" + ");
  return d(
    [
      `Resistor ${n} zimeunganishwa kwa mfululizo (series): ${list}. Upinzani wa jumla ni upi?`,
      `${n} resistors are in series: ${list}. What is the total resistance?`,
    ],
    numeric(tot, [par, Math.max(...rs), tot / n], (x) => si(x, "Ω")),
    [`Kwa series unajumlisha: ${si(tot, "Ω")}.`, `In series you add them: ${si(tot, "Ω")}.`],
  );
};

export const parallel: Gen = (r) => {
  const a = e12(r, 1, 3);
  const b = e12(r, 1, 3);
  const p = (a * b) / (a + b);
  return d(
    [
      `Resistor mbili, ${si(a, "Ω")} na ${si(b, "Ω")}, zimeunganishwa sambamba (parallel). Upinzani wa jumla ni upi?`,
      `Two resistors, ${si(a, "Ω")} and ${si(b, "Ω")}, are in parallel. What is the total resistance?`,
    ],
    numeric(p, [a + b, (a + b) / 2, Math.abs(a - b) || a * 2], (x) => si(x, "Ω")),
    [
      `R = (R1 × R2) ÷ (R1 + R2) = ${si(p, "Ω")}. Jumla ya parallel huwa ndogo kuliko resistor ndogo zaidi.`,
      `R = (R1 × R2) ÷ (R1 + R2) = ${si(p, "Ω")}. A parallel total is always below the smallest resistor.`,
    ],
  );
};

export const divider: Gen = (r) => {
  const Vin = r.pick([5, 9, 12, 15, 24]);
  const R1 = e12(r, 2, 4);
  const R2 = e12(r, 2, 4);
  const Vout = (Vin * R2) / (R1 + R2);
  return d(
    [
      `Voltage divider: Vin = ${Vin} V, R1 (juu) = ${si(R1, "Ω")}, R2 (chini) = ${si(R2, "Ω")}. Vout kwenye R2 ni ngapi?`,
      `Voltage divider: Vin = ${Vin} V, R1 (top) = ${si(R1, "Ω")}, R2 (bottom) = ${si(R2, "Ω")}. What is Vout across R2?`,
    ],
    numeric(Vout, [(Vin * R1) / (R1 + R2), Vin / 2, (Vin * R2) / R1], (x) => si(x, "V")),
    [
      `Vout = Vin × R2 ÷ (R1 + R2) = ${si(Vout, "V")}.`,
      `Vout = Vin × R2 ÷ (R1 + R2) = ${si(Vout, "V")}.`,
    ],
  );
};

export const ledResistor: Gen = (r) => {
  const Vs = r.pick([5, 9, 12, 3.3, 24]);
  const led = r.pick([
    { c: ["nyekundu", "red"], vf: 2 },
    { c: ["njano", "yellow"], vf: 2.1 },
    { c: ["kijani", "green"], vf: 2.2 },
    { c: ["bluu", "blue"], vf: 3 },
    { c: ["nyeupe", "white"], vf: 3.1 },
  ] as const);
  if (Vs <= led.vf + 0.2) return null;
  const I = r.pick([5, 10, 15, 20]) / 1000;
  const R = (Vs - led.vf) / I;
  return d(
    [
      `LED ya rangi ${led.c[0]} (Vf = ${led.vf} V) inawashwa kwa ${num(Vs)} V na mkondo wa ${si(I, "A")}. Resistor ya mfululizo inahitajika kuwa ngapi?`,
      `A ${led.c[1]} LED (Vf = ${led.vf} V) runs from ${num(Vs)} V at ${si(I, "A")}. What series resistor is needed?`,
    ],
    numeric(R, [Vs / I, led.vf / I, (Vs + led.vf) / I], (x) => si(x, "Ω")),
    [
      `R = (Vs − Vf) ÷ I = (${num(Vs)} − ${led.vf}) ÷ ${si(I, "A")} = ${si(R, "Ω")}.`,
      `R = (Vs − Vf) ÷ I = (${num(Vs)} − ${led.vf}) ÷ ${si(I, "A")} = ${si(R, "Ω")}.`,
    ],
  );
};

const BANDS: L[] = [
  ["Nyeusi", "Black"],
  ["Kahawia", "Brown"],
  ["Nyekundu", "Red"],
  ["Machungwa", "Orange"],
  ["Njano", "Yellow"],
  ["Kijani", "Green"],
  ["Bluu", "Blue"],
  ["Zambarau", "Violet"],
  ["Kijivu", "Grey"],
  ["Nyeupe", "White"],
];

export const colourToValue: Gen = (r) => {
  const a = r.int(1, 9);
  const b = r.int(0, 9);
  const m = r.int(0, 5);
  const v = (a * 10 + b) * 10 ** m;
  const names = (lang: 0 | 1) => [BANDS[a]![lang], BANDS[b]![lang], BANDS[m]![lang]].join(" – ");
  return d(
    [
      `Resistor ina mistari: ${names(0)} – Dhahabu. Thamani yake ni ipi?`,
      `A resistor has the bands ${names(1)} – Gold. What is its value?`,
    ],
    numeric(v, [v * 10, v / 10, (b * 10 + a) * 10 ** m], (x) => si(x, "Ω")),
    [
      `Tarakimu ${a}${b} × 10^${m} = ${si(v, "Ω")}, dhahabu = ±5%.`,
      `Digits ${a}${b} × 10^${m} = ${si(v, "Ω")}, gold = ±5%.`,
    ],
  );
};

export const valueToColour: Gen = (r) => {
  const a = r.int(1, 9);
  const b = r.int(0, 9);
  const m = r.int(0, 5);
  const v = (a * 10 + b) * 10 ** m;
  const bands = (x: number, y: number, z: number): L => [
    [BANDS[x]![0], BANDS[y]![0], BANDS[z]![0]].join(" – "),
    [BANDS[x]![1], BANDS[y]![1], BANDS[z]![1]].join(" – "),
  ];
  const wrong: L[] = [];
  if (m < 9) wrong.push(bands(a, b, m + 1));
  if (m > 0) wrong.push(bands(a, b, m - 1));
  if (a !== b) wrong.push(bands(b, a, m));
  wrong.push(bands(a, (b + 1) % 10, m));
  return {
    q: [
      `Resistor ya ${si(v, "Ω")} (±5%) ina mistari mitatu ya kwanza ipi?`,
      `Which first three bands mark a ${si(v, "Ω")} (±5%) resistor?`,
    ],
    a: bands(a, b, m),
    wrong,
    ex: [`${si(v, "Ω")} = ${a}${b} × 10^${m}.`, `${si(v, "Ω")} = ${a}${b} × 10^${m}.`],
  };
};

export const capCode: Gen = (r) => {
  const a = r.int(1, 9);
  const b = r.pick([0, 0, 2, 5, 7]);
  const m = r.int(0, 5);
  const pf = (a * 10 + b) * 10 ** m;
  const code = `${a}${b}${m}`;
  return d(
    [
      `Capacitor ya kauri imeandikwa "${code}". Capacitance yake ni ipi?`,
      `A ceramic capacitor is marked "${code}". What is its capacitance?`,
    ],
    numeric(pf * 1e-12, [pf * 1e-9, pf * 1e-6, (a * 10 + b) * 1e-12], (x) => si(x, "F")),
    [
      `Tarakimu mbili za kwanza × 10^tarakimu ya tatu, kwa pF: ${a}${b} × 10^${m} pF = ${si(pf * 1e-12, "F")}.`,
      `First two digits × 10^third digit, in pF: ${a}${b} × 10^${m} pF = ${si(pf * 1e-12, "F")}.`,
    ],
  );
};

export const rcTime: Gen = (r) => {
  const R = e12(r, 2, 5);
  const C = r.pick([1, 2.2, 4.7, 10, 22, 47, 100, 220, 470]) * 10 ** r.pick([-9, -6]);
  const tau = R * C;
  return d(
    [
      `Saketi ya RC ina R = ${si(R, "Ω")} na C = ${si(C, "F")}. Time constant (τ) ni ipi?`,
      `An RC circuit has R = ${si(R, "Ω")} and C = ${si(C, "F")}. What is the time constant τ?`,
    ],
    numeric(tau, [R / C > 1e6 ? tau * 1000 : R / C, 5 * tau, tau / 1000], (x) => si(x, "s")),
    [
      `τ = R × C = ${si(tau, "s")}. Capacitor inajaa karibu kabisa baada ya 5τ.`,
      `τ = R × C = ${si(tau, "s")}. The capacitor is almost fully charged after 5τ.`,
    ],
  );
};

export const unitConvert: Gen = (r) => {
  const kind = r.pick([
    { u: "Ω", from: 1e3, to: 1, sw: "Ω", v: () => e12(r, 0, 2) },
    { u: "A", from: 1e-3, to: 1, sw: "A", v: () => r.int(5, 950) },
    { u: "F", from: 1e-6, to: 1e-9, sw: "nF", v: () => r.pick([0.1, 0.22, 0.47, 1, 2.2, 4.7, 10]) },
    { u: "V", from: 1e-3, to: 1, sw: "V", v: () => r.int(20, 3300) },
    { u: "Hz", from: 1e6, to: 1e3, sw: "kHz", v: () => r.pick([1, 2.4, 8, 16, 20, 433, 868]) },
  ] as const);
  const x = kind.v();
  const base = x * kind.from;
  const out = base / kind.to;
  const fromTxt = si(base, kind.u);
  const toUnit = kind.to === 1 ? kind.u : kind.sw;
  return d(
    [`${fromTxt} ni sawa na kiasi gani kwa ${toUnit}?`, `How much is ${fromTxt} in ${toUnit}?`],
    numeric(out, [out * 1000, out / 1000, out * 100], (n) => `${num(n, 4)} ${toUnit}`),
    [`${fromTxt} = ${num(out, 4)} ${toUnit}.`, `${fromTxt} = ${num(out, 4)} ${toUnit}.`],
  );
};

export const energyCost: Gen = (r) => {
  const P = r.pick([10, 18, 40, 60, 100, 150, 200, 500, 1000, 1500, 2000]);
  const h = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 24]);
  const days = r.pick([1, 7, 30]);
  const price = r.pick([292, 300, 350, 357, 400]);
  const kwh = (P * h * days) / 1000;
  const cost = kwh * price;
  return d(
    [
      `Kifaa cha ${P} W kinawashwa saa ${h} kwa siku kwa siku ${days}. Kama umeme ni TZS ${price} kwa kWh, gharama ni ngapi?`,
      `A ${P} W appliance runs ${h} hours a day for ${days} day(s). At TZS ${price} per kWh, what does it cost?`,
    ],
    numeric(cost, [cost * 1000, cost / days, (P * h * price) / 1000], (n) => `TZS ${grp(n)}`),
    [
      `Nishati = ${P} × ${h} × ${days} ÷ 1000 = ${num(kwh)} kWh; × ${price} = TZS ${grp(cost)}.`,
      `Energy = ${P} × ${h} × ${days} ÷ 1000 = ${num(kwh)} kWh; × ${price} = TZS ${grp(cost)}.`,
    ],
  );
};

/* ---------------------------------------------------------------- power & batteries */

export const batteryRuntime: Gen = (r) => {
  const Ah = r.pick([1.2, 2, 2.6, 3, 5, 7, 9, 12, 18, 20, 50, 100, 150, 200]);
  const I = r.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 2.5, 4, 5, 10]);
  const h = Ah / I;
  return d(
    [
      `Betri ya ${num(Ah)} Ah inaendesha mzigo wa ${num(I)} A. Kwa makadirio itadumu saa ngapi?`,
      `A ${num(Ah)} Ah battery powers a ${num(I)} A load. Roughly how many hours will it last?`,
    ],
    numeric(h, [Ah * I, I / Ah, h * 2], (n) => `${num(n)} h`),
    [
      `Muda ≈ Ah ÷ A = ${num(Ah)} ÷ ${num(I)} = ${num(h)} h (kabla ya kutoa hasara za ufanisi).`,
      `Time ≈ Ah ÷ A = ${num(Ah)} ÷ ${num(I)} = ${num(h)} h (before efficiency losses).`,
    ],
  );
};

export const batteryPack: Gen = (r) => {
  const cell = r.pick([
    { n: "18650", v: 3.7, ah: r.pick([2, 2.5, 3, 3.5]) },
    { n: "LiFePO4", v: 3.2, ah: r.pick([6, 50, 100]) },
    { n: "AA NiMH", v: 1.2, ah: r.pick([1.9, 2.4]) },
    { n: "lead-acid 12 V", v: 12, ah: r.pick([7, 100, 200]) },
  ]);
  const s = r.int(1, 4);
  const p = r.int(1, 4);
  if (s * p === 1) return null;
  const V = cell.v * s;
  const Ah = cell.ah * p;
  const ask = r.pick(["v", "ah"] as const);
  const intro: L = [
    `Betri ${s * p} za ${cell.n} (${cell.v} V, ${num(cell.ah)} Ah kila moja) zimepangwa ${s}S${p}P (${s} series, ${p} parallel).`,
    `${s * p} ${cell.n} cells (${cell.v} V, ${num(cell.ah)} Ah each) are wired ${s}S${p}P (${s} in series, ${p} in parallel).`,
  ];
  if (ask === "v")
    return d(
      [`${intro[0]} Voltage ya pakiti ni ngapi?`, `${intro[1]} What is the pack voltage?`],
      numeric(V, [cell.v * p, cell.v * s * p, cell.v], (n) => `${num(n)} V`),
      [
        `Series inaongeza voltage: ${s} × ${cell.v} = ${num(V)} V.`,
        `Series adds voltage: ${s} × ${cell.v} = ${num(V)} V.`,
      ],
    );
  return d(
    [
      `${intro[0]} Uwezo (capacity) wa pakiti ni Ah ngapi?`,
      `${intro[1]} What is the pack capacity in Ah?`,
    ],
    numeric(Ah, [cell.ah * s, cell.ah * s * p, cell.ah], (n) => `${num(n)} Ah`),
    [
      `Parallel inaongeza Ah: ${p} × ${num(cell.ah)} = ${num(Ah)} Ah.`,
      `Parallel adds Ah: ${p} × ${num(cell.ah)} = ${num(Ah)} Ah.`,
    ],
  );
};

export const cRate: Gen = (r) => {
  const Ah = r.pick([2, 2.5, 3, 5, 7, 10, 20, 50, 100]);
  const C = r.pick([0.1, 0.2, 0.25, 0.5, 1, 2]);
  const I = Ah * C;
  return d(
    [
      `Betri ya ${num(Ah)} Ah inachajiwa kwa ${C}C. Mkondo wa kuchaji ni ngapi?`,
      `A ${num(Ah)} Ah battery is charged at ${C}C. What is the charging current?`,
    ],
    numeric(I, [Ah / C, Ah, C], (n) => `${num(n)} A`),
    [
      `I = C-rate × Ah = ${C} × ${num(Ah)} = ${num(I)} A.`,
      `I = C-rate × Ah = ${C} × ${num(Ah)} = ${num(I)} A.`,
    ],
  );
};

export const solarDaily: Gen = (r) => {
  const W = r.pick([50, 100, 150, 200, 250, 300, 330, 400, 450, 550]);
  const n = r.int(1, 6);
  const sun = r.pick([4, 4.5, 5, 5.5, 6]);
  const eff = r.pick([0.7, 0.75, 0.8]);
  const wh = W * n * sun * eff;
  return d(
    [
      `Paneli ${n} za ${W} W, saa za jua kamili ${sun} kwa siku, ufanisi wa mfumo ${eff * 100}%. Zinazalisha Wh ngapi kwa siku?`,
      `${n} panel(s) of ${W} W, ${sun} peak sun hours a day, ${eff * 100}% system efficiency. How many Wh per day?`,
    ],
    numeric(wh, [W * n * sun, W * n * 24 * eff, W * sun * eff], (x) => `${grp(x)} Wh`),
    [
      `Wh = W × idadi × saa × ufanisi = ${grp(wh)} Wh.`,
      `Wh = W × count × hours × efficiency = ${grp(wh)} Wh.`,
    ],
  );
};

export const solarPanels: Gen = (r) => {
  const need = r.pick([600, 800, 1000, 1200, 1500, 2000, 2400, 3000, 4000, 5000]);
  const W = r.pick([100, 150, 200, 250, 300, 400]);
  const sun = r.pick([4, 5, 6]);
  const panels = Math.ceil(need / (W * sun * 0.8));
  return d(
    [
      `Nyumba inahitaji ${grp(need)} Wh kwa siku. Paneli ni ${W} W, saa za jua ${sun}, ufanisi 80%. Paneli ngapi zinahitajika angalau?`,
      `A home needs ${grp(need)} Wh a day. Panels are ${W} W, ${sun} sun hours, 80% efficiency. How many panels are needed at least?`,
    ],
    intOpts(panels, [Math.ceil(need / (W * sun)), Math.ceil(need / W), panels + 1]),
    [
      `${grp(need)} ÷ (${W} × ${sun} × 0.8) = ${num(need / (W * sun * 0.8))} → panels ${panels} (zungusha juu).`,
      `${grp(need)} ÷ (${W} × ${sun} × 0.8) = ${num(need / (W * sun * 0.8))} → ${panels} panels (round up).`,
    ],
  );
};

export const batteryBank: Gen = (r) => {
  const wh = r.pick([500, 800, 1000, 1200, 1500, 2000, 2400, 3000]);
  const V = r.pick([12, 24, 48]);
  const dod = r.pick([0.5, 0.8]);
  const Ah = wh / (V * dod);
  return d(
    [
      `Unahitaji kuhifadhi ${grp(wh)} Wh kwenye benki ya ${V} V. Kina cha kutoa (DoD) kinachoruhusiwa ni ${dod * 100}%. Benki iwe Ah ngapi?`,
      `You need to store ${grp(wh)} Wh in a ${V} V bank with ${dod * 100}% allowed depth of discharge. How many Ah?`,
    ],
    numeric(Ah, [wh / V, (wh * dod) / V, wh / (12 * dod)], (n) => `${num(n)} Ah`),
    [
      `Ah = Wh ÷ (V × DoD) = ${grp(wh)} ÷ (${V} × ${dod}) = ${num(Ah)} Ah.`,
      `Ah = Wh ÷ (V × DoD) = ${grp(wh)} ÷ (${V} × ${dod}) = ${num(Ah)} Ah.`,
    ],
  );
};

export const regulatorHeat: Gen = (r) => {
  const Vin = r.pick([7, 9, 12, 15, 18, 24]);
  const Vout = r.pick([3.3, 5]);
  const I = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1]);
  const P = (Vin - Vout) * I;
  return d(
    [
      `Regulator ya linear (mf. 78xx) inapokea ${Vin} V na kutoa ${Vout} V kwa ${num(I)} A. Inapoteza joto kiasi gani?`,
      `A linear regulator (e.g. 78xx) takes ${Vin} V and outputs ${Vout} V at ${num(I)} A. How much heat does it waste?`,
    ],
    numeric(P, [Vin * I, Vout * I, (Vin + Vout) * I], (n) => si(n, "W")),
    [
      `P = (Vin − Vout) × I = (${Vin} − ${Vout}) × ${num(I)} = ${si(P, "W")}.`,
      `P = (Vin − Vout) × I = (${Vin} − ${Vout}) × ${num(I)} = ${si(P, "W")}.`,
    ],
  );
};

const FUSES = [1, 2, 3, 5, 7.5, 10, 13, 15, 20, 25, 30, 32, 40];
export const fuseSize: Gen = (r) => {
  const P = r.pick([60, 100, 200, 300, 500, 750, 1000, 1200, 1500, 2000, 2500, 3000, 5000]);
  const V = r.pick([12, 230]);
  const I = P / V;
  const fuse = FUSES.find((f) => f >= I * 1.25);
  if (!fuse) return null;
  const below = FUSES.filter((f) => f < fuse).slice(-2);
  const above = FUSES.filter((f) => f > fuse).slice(0, 2);
  return d(
    [
      `Kifaa cha ${grp(P)} W kinatumia ${V} V. Ukiacha nafasi ya 25%, fuse ipi inafaa (kutoka 1, 2, 3, 5, 7.5, 10, 13, 15, 20, 25, 30, 32, 40 A)?`,
      `A ${grp(P)} W load runs on ${V} V. Allowing 25% headroom, which fuse fits (from 1, 2, 3, 5, 7.5, 10, 13, 15, 20, 25, 30, 32, 40 A)?`,
    ],
    { a: `${fuse} A`, wrong: [...below, ...above].map((f) => `${f} A`) },
    [
      `I = ${grp(P)} ÷ ${V} = ${num(I)} A; × 1.25 = ${num(I * 1.25)} A → fuse ya ${fuse} A.`,
      `I = ${grp(P)} ÷ ${V} = ${num(I)} A; × 1.25 = ${num(I * 1.25)} A → ${fuse} A fuse.`,
    ],
  );
};

export const tempConvert: Gen = (r) => {
  const toF = r.next() < 0.5;
  const c = r.pick([0, 20, 25, 37, 60, 100, 150, 183, 217, 250, 300, 320, 350, 370, 400]);
  const f = (c * 9) / 5 + 32;
  return toF
    ? d(
        [`${c} °C ni sawa na °F ngapi?`, `What is ${c} °C in °F?`],
        numeric(f, [c * 1.8, (c - 32) * (5 / 9), c + 32], (n) => `${num(n, 4)} °F`),
        [`°F = °C × 9/5 + 32 = ${num(f, 4)} °F.`, `°F = °C × 9/5 + 32 = ${num(f, 4)} °F.`],
      )
    : d(
        [`${num(f, 4)} °F ni sawa na °C ngapi?`, `What is ${num(f, 4)} °F in °C?`],
        numeric(
          c || 0.0001,
          [f - 32, f / 1.8, (f * 9) / 5 + 32],
          (n) => `${n < 0.01 ? "0" : num(n, 4)} °C`,
        ),
        [`°C = (°F − 32) × 5/9 = ${c} °C.`, `°C = (°F − 32) × 5/9 = ${c} °C.`],
      );
};

const RANGES = [0.2, 2, 20, 200, 600];
export const meterRange: Gen = (r) => {
  const v = r.pick([0.05, 0.15, 0.7, 1.5, 3.3, 5, 9, 12, 13.8, 18, 24, 48, 110, 150, 230, 400]);
  const best = RANGES.find((x) => x > v)!;
  const lbl = (x: number) => (x < 1 ? `${x * 1000} mV` : `${x} V`);
  return d(
    [
      `Unatarajia kupima takriban ${num(v)} V DC. Kwenye multimeter ya mikono (manual range), uchague range ipi?`,
      `You expect about ${num(v)} V DC. On a manual-range multimeter, which range should you choose?`,
    ],
    { a: lbl(best), wrong: RANGES.filter((x) => x !== best).map(lbl) },
    [
      `Chagua range ndogo zaidi iliyo juu ya thamani unayotarajia: ${lbl(best)}. Ukiwa huna uhakika, anza na range kubwa.`,
      `Pick the smallest range above the expected value: ${lbl(best)}. If unsure, start high.`,
    ],
  );
};

/* ---------------------------------------------------------------- microcontrollers */

export const adcToVolts: Gen = (r) => {
  const esp = r.next() < 0.4;
  const max = esp ? 4095 : 1023;
  const ref = esp ? 3.3 : 5;
  const raw = r.int(20, max - 5);
  const v = (raw * ref) / max;
  const board = esp ? "ESP32 (ADC ya bit 12, 3.3 V)" : "Arduino UNO (ADC ya bit 10, 5 V)";
  const boardEn = esp ? "an ESP32 (12-bit ADC, 3.3 V)" : "an Arduino UNO (10-bit ADC, 5 V)";
  return d(
    [
      `Kwenye ${board}, analogRead() inarudisha ${raw}. Voltage kwenye pin ni takriban ngapi?`,
      `On ${boardEn}, analogRead() returns ${raw}. Roughly what voltage is on the pin?`,
    ],
    numeric(
      v,
      [(raw * (esp ? 5 : 3.3)) / max, raw / 100, (raw * ref) / (esp ? 1023 : 4095)],
      (n) => `${n.toFixed(2)} V`,
    ),
    [
      `V = thamani × ${ref} ÷ ${max} = ${v.toFixed(2)} V.`,
      `V = reading × ${ref} ÷ ${max} = ${v.toFixed(2)} V.`,
    ],
  );
};

export const voltsToAdc: Gen = (r) => {
  const v = r.pick([0.5, 1, 1.2, 1.5, 2, 2.5, 3, 3.3, 3.5, 4, 4.5]);
  const raw = Math.round((v / 5) * 1023);
  return d(
    [
      `Arduino UNO (5 V, bit 10): pin ya A0 ina ${v} V. analogRead(A0) itarudisha takriban namba gani?`,
      `Arduino UNO (5 V, 10-bit): pin A0 sees ${v} V. Roughly what will analogRead(A0) return?`,
    ],
    intOpts(raw, [
      Math.round((v / 3.3) * 1023),
      Math.round((v / 5) * 255),
      Math.round((v / 5) * 4095),
    ]),
    [`${v} ÷ 5 × 1023 ≈ ${raw}.`, `${v} ÷ 5 × 1023 ≈ ${raw}.`],
  );
};

export const pwmDuty: Gen = (r) => {
  const val = r.int(10, 250);
  const pct = (val / 255) * 100;
  const v = (val / 255) * 5;
  const askV = r.next() < 0.5;
  return askV
    ? d(
        [
          `analogWrite(9, ${val}) kwenye Arduino UNO ya 5 V. Wastani wa voltage kwenye pin ni takriban ngapi?`,
          `analogWrite(9, ${val}) on a 5 V Arduino UNO. Roughly what is the average pin voltage?`,
        ],
        numeric(v, [(val / 1023) * 5, (val / 255) * 3.3, val / 50], (n) => `${n.toFixed(2)} V`),
        [
          `${val} ÷ 255 × 5 = ${v.toFixed(2)} V (wastani wa PWM).`,
          `${val} ÷ 255 × 5 = ${v.toFixed(2)} V (PWM average).`,
        ],
      )
    : d(
        [
          `analogWrite(pin, ${val}) inatoa PWM yenye duty cycle ya takriban asilimia ngapi?`,
          `analogWrite(pin, ${val}) gives roughly what PWM duty cycle?`,
        ],
        numeric(pct, [(val / 1023) * 100, val / 2, 100 - pct], (n) => `${Math.round(n)}%`),
        [`${val} ÷ 255 × 100 ≈ ${Math.round(pct)}%.`, `${val} ÷ 255 × 100 ≈ ${Math.round(pct)}%.`],
      );
};

export const ultrasonic: Gen = (r) => {
  const us = r.int(3, 230) * 10;
  const cm = us / 58;
  return d(
    [
      `HC-SR04: pulseIn(echo) imerudisha ${us} µs. Kitu kiko umbali wa takriban sm ngapi?`,
      `HC-SR04: pulseIn(echo) returned ${us} µs. Roughly how far is the object in cm?`,
    ],
    numeric(cm, [us / 29, us * 0.034, us / 100], (n) => `${num(n)} cm`),
    [
      `umbali = µs ÷ 58 = ${num(cm)} cm (sauti inaenda na kurudi).`,
      `distance = µs ÷ 58 = ${num(cm)} cm (sound travels there and back).`,
    ],
  );
};

export const lm35: Gen = (r) => {
  const c = r.int(15, 95) + r.pick([0, 0.5]);
  const mv = c * 10;
  return d(
    [
      `Sensa ya LM35 inatoa ${num(mv, 4)} mV. Joto ni nyuzi ngapi?`,
      `An LM35 sensor outputs ${num(mv, 4)} mV. What is the temperature?`,
    ],
    numeric(c, [mv / 100, mv, c * 1.8 + 32], (n) => `${num(n, 4)} °C`),
    [
      `LM35 inatoa 10 mV kwa kila °C: ${num(mv, 4)} ÷ 10 = ${num(c, 4)} °C.`,
      `LM35 gives 10 mV per °C: ${num(mv, 4)} ÷ 10 = ${num(c, 4)} °C.`,
    ],
  );
};

export const blinkFreq: Gen = (r) => {
  const on = r.pick([50, 100, 125, 200, 250, 300, 400, 500, 750, 1000]);
  const off = r.pick([50, 100, 125, 200, 250, 500, 1000]);
  const hz = 1000 / (on + off);
  return d(
    [
      `loop() ina digitalWrite(LED, HIGH); delay(${on}); digitalWrite(LED, LOW); delay(${off});. LED inawaka mara ngapi kwa sekunde?`,
      `loop() runs digitalWrite(LED, HIGH); delay(${on}); digitalWrite(LED, LOW); delay(${off});. How many blinks per second?`,
    ],
    numeric(hz, [1000 / on, (on + off) / 1000, 2000 / (on + off)], (n) => `${num(n)} Hz`),
    [
      `Mzunguko mmoja = ${on + off} ms → ${num(hz)} kwa sekunde.`,
      `One cycle = ${on + off} ms → ${num(hz)} per second.`,
    ],
  );
};

export const servoPulse: Gen = (r) => {
  const ang = r.pick([0, 30, 45, 60, 90, 120, 135, 150, 180]);
  const us = 1000 + (ang / 180) * 1000;
  return d(
    [
      `Servo ya kawaida inapokea pulse ya 1000 µs kwa 0° na 2000 µs kwa 180°. Pulse ya ${ang}° ni µs ngapi?`,
      `A hobby servo takes a 1000 µs pulse for 0° and 2000 µs for 180°. What pulse gives ${ang}°?`,
    ],
    intOpts(us, [us + 100, us - 100, (ang / 180) * 1000], (n) => `${Math.round(n)} µs`),
    [
      `1000 + ${ang}/180 × 1000 = ${Math.round(us)} µs.`,
      `1000 + ${ang}/180 × 1000 = ${Math.round(us)} µs.`,
    ],
  );
};

export const iotData: Gen = (r) => {
  const bytes = r.pick([20, 32, 50, 64, 100, 128, 200, 256, 512]);
  const perMin = r.pick([1, 2, 4, 6, 10, 12, 30, 60]);
  const day = bytes * perMin * 60 * 24;
  return d(
    [
      `Kifaa cha IoT kinatuma ujumbe wa byte ${bytes} mara ${perMin} kwa dakika. Kinatuma KB ngapi kwa siku (1 KB = 1024 B)?`,
      `An IoT node sends a ${bytes}-byte message ${perMin} time(s) a minute. How many KB per day (1 KB = 1024 B)?`,
    ],
    numeric(
      day / 1024,
      [(bytes * perMin * 60) / 1024, (day / 1024) * 8, day / 1e6],
      (n) => `${num(n, 4)} KB`,
    ),
    [
      `${bytes} × ${perMin} × 60 × 24 = ${grp(day)} B ÷ 1024 = ${num(day / 1024, 4)} KB.`,
      `${bytes} × ${perMin} × 60 × 24 = ${grp(day)} B ÷ 1024 = ${num(day / 1024, 4)} KB.`,
    ],
  );
};

export const millisMath: Gen = (r) => {
  const minutes = r.pick([1, 2, 5, 10, 15, 30, 45, 60, 90, 120]);
  const ms = minutes * 60 * 1000;
  return d(
    [
      `Unataka kitendo kirudiwe kila dakika ${minutes} ukitumia millis(). Muda huo ni ms ngapi?`,
      `You want an action every ${minutes} minute(s) using millis(). How many ms is that?`,
    ],
    intOpts(ms, [minutes * 1000, minutes * 60, ms * 10]),
    [`${minutes} × 60 × 1000 = ${grp(ms)} ms.`, `${minutes} × 60 × 1000 = ${grp(ms)} ms.`],
  );
};

/* ---------------------------------------------------------------- numbers, networks */

export const decToBin: Gen = (r) => {
  const n = r.int(5, 255);
  return d(
    [`Namba ${n} (desimali) kwa binary ni ipi?`, `What is decimal ${n} in binary?`],
    {
      a: n.toString(2),
      wrong: [
        (n + 1).toString(2),
        (n ^ 1 ? n ^ 2 : n + 2).toString(2),
        (n >> 1 || 3).toString(2),
        (n ^ 8).toString(2),
      ],
    },
    [`${n} = ${n.toString(2)} kwa binary.`, `${n} = ${n.toString(2)} in binary.`],
  );
};

export const binToDec: Gen = (r) => {
  const n = r.int(5, 255);
  const b = n.toString(2);
  return d(
    [`Binary ${b} ni namba gani kwa desimali?`, `What is binary ${b} in decimal?`],
    intOpts(n, [parseInt(b.split("").reverse().join(""), 2), n * 2, n - 1]),
    [`Jumlisha thamani za nafasi zenye 1: ${n}.`, `Add the place values that hold a 1: ${n}.`],
  );
};

export const decToHex: Gen = (r) => {
  const n = r.int(16, 4095);
  const h = n.toString(16).toUpperCase();
  return d(
    [`Namba ${n} kwa hexadecimal ni ipi?`, `What is ${n} in hexadecimal?`],
    {
      a: `0x${h}`,
      wrong: [
        (n + 1).toString(16),
        (n + 16).toString(16),
        (n - 16).toString(16),
        n.toString(8),
      ].map((x) => `0x${x.toUpperCase()}`),
    },
    [`${n} = 0x${h}.`, `${n} = 0x${h}.`],
  );
};

const cidrMask = (p: number) =>
  [24, 16, 8, 0].map((sh) => ((0xffffffff << (32 - p)) >>> sh) & 255).join(".");

export const subnetHosts: Gen = (r) => {
  const p = r.int(16, 30);
  const hosts = 2 ** (32 - p) - 2;
  return d(
    [
      `Subnet ya /${p} ina hosts ngapi zinazotumika?`,
      `How many usable hosts does a /${p} subnet have?`,
    ],
    intOpts(hosts, [hosts + 2, 2 ** (32 - p - 1), 2 ** (32 - p + 1) - 2]),
    [
      `2^(32 − ${p}) − 2 = ${grp(hosts)} (toa network na broadcast).`,
      `2^(32 − ${p}) − 2 = ${grp(hosts)} (minus network and broadcast).`,
    ],
  );
};

export const subnetMask: Gen = (r) => {
  const p = r.int(8, 30);
  return d(
    [`Subnet mask ya /${p} ni ipi?`, `What is the subnet mask for /${p}?`],
    {
      a: cidrMask(p),
      wrong: [
        cidrMask(p + 1),
        cidrMask(p - 1),
        cidrMask(Math.min(30, p + 2)),
        cidrMask(Math.max(8, p - 2)),
      ],
    },
    [`/${p} = bit ${p} za 1 → ${cidrMask(p)}.`, `/${p} = ${p} one-bits → ${cidrMask(p)}.`],
  );
};

const ipStr = (n: number) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join(".");

export const subnetNetwork: Gen = (r) => {
  const p = r.int(20, 29);
  const ip =
    ((r.pick([192, 172, 10]) << 24) |
      (r.int(0, 255) << 16) |
      (r.int(0, 255) << 8) |
      r.int(1, 254)) >>>
    0;
  const mask = (0xffffffff << (32 - p)) >>> 0;
  const net = (ip & mask) >>> 0;
  const bc = (net | (~mask >>> 0)) >>> 0;
  const ask = r.pick(["net", "bc"] as const);
  const ans = ask === "net" ? net : bc;
  const other = ask === "net" ? bc : net;
  const size = 2 ** (32 - p);
  return d(
    ask === "net"
      ? [
          `Anwani ${ipStr(ip)}/${p} iko kwenye network ipi?`,
          `Which network does ${ipStr(ip)}/${p} belong to?`,
        ]
      : [
          `Anwani ya broadcast ya ${ipStr(ip)}/${p} ni ipi?`,
          `What is the broadcast address of ${ipStr(ip)}/${p}?`,
        ],
    {
      a: ipStr(ans),
      wrong: [ipStr(other), ipStr((ans + size) >>> 0), ipStr((ans - size) >>> 0), ipStr(ip)],
    },
    [
      `Ukubwa wa block ni ${size}: network ${ipStr(net)}, broadcast ${ipStr(bc)}.`,
      `Block size is ${size}: network ${ipStr(net)}, broadcast ${ipStr(bc)}.`,
    ],
  );
};

export const prefixForHosts: Gen = (r) => {
  const need = r.int(3, 2000);
  let p = 30;
  while (2 ** (32 - p) - 2 < need) p--;
  return d(
    [
      `Unahitaji subnet yenye angalau hosts ${grp(need)}. Prefix ndogo kabisa (subnet ndogo zaidi) inayotosha ni ipi?`,
      `You need a subnet with at least ${grp(need)} hosts. What is the smallest subnet (longest prefix) that fits?`,
    ],
    { a: `/${p}`, wrong: [`/${p + 1}`, `/${p - 1}`, `/${p + 2}`, `/${p - 2}`] },
    [
      `/${p} inatoa hosts ${grp(2 ** (32 - p) - 2)}; /${p + 1} inatoa ${grp(2 ** (31 - p) - 2)} tu.`,
      `/${p} gives ${grp(2 ** (32 - p) - 2)} hosts; /${p + 1} gives only ${grp(2 ** (31 - p) - 2)}.`,
    ],
  );
};

export const downloadTime: Gen = (r) => {
  const mb = r.pick([5, 20, 50, 100, 250, 500, 700, 1000, 2000, 4000]);
  const mbps = r.pick([1, 2, 4, 5, 8, 10, 20, 25, 50, 100]);
  const s = (mb * 8) / mbps;
  const fmt = (x: number) => (x >= 120 ? `${num(x / 60)} min` : `${num(x)} s`);
  return d(
    [
      `Faili la ${grp(mb)} MB linapakuliwa kwa kasi ya ${mbps} Mbps. Litachukua muda gani (bila hasara)?`,
      `A ${grp(mb)} MB file downloads at ${mbps} Mbps. How long will it take (ignoring overhead)?`,
    ],
    numeric(s, [mb / mbps, (mb * mbps) / 8, s * 8], fmt),
    [
      `MB × 8 = megabit; ${grp(mb)} × 8 ÷ ${mbps} = ${fmt(s)}.`,
      `MB × 8 = megabits; ${grp(mb)} × 8 ÷ ${mbps} = ${fmt(s)}.`,
    ],
  );
};

export const fiberLoss: Gen = (r) => {
  const km = r.pick([1, 2, 3, 5, 8, 10, 12, 15, 20, 25, 40]);
  const att = r.pick([0.2, 0.25, 0.35, 0.4]);
  const con = r.int(2, 6);
  const spl = r.int(0, 8);
  const loss = km * att + con * 0.5 + spl * 0.1;
  return d(
    [
      `Kiungo cha fiber: km ${km} (${att} dB/km), connectors ${con} (0.5 dB kila moja), splices ${spl} (0.1 dB kila moja). Jumla ya hasara ni ngapi?`,
      `Fiber link: ${km} km (${att} dB/km), ${con} connectors (0.5 dB each), ${spl} splices (0.1 dB each). What is the total loss?`,
    ],
    numeric(loss, [km * att, km * att + con * 0.5, loss + 1], (n) => `${n.toFixed(2)} dB`),
    [
      `${km} × ${att} + ${con} × 0.5 + ${spl} × 0.1 = ${loss.toFixed(2)} dB.`,
      `${km} × ${att} + ${con} × 0.5 + ${spl} × 0.1 = ${loss.toFixed(2)} dB.`,
    ],
  );
};

export const wifiChannel: Gen = (r) => {
  const ch = r.int(1, 13);
  const f = 2407 + ch * 5;
  return d(
    [
      `Kwenye Wi-Fi ya 2.4 GHz, channel ${ch} iko kwenye frequency ya kati ipi?`,
      `On 2.4 GHz Wi-Fi, what is the centre frequency of channel ${ch}?`,
    ],
    intOpts(f, [f + 5, f - 5, f + 25], (n) => `${n} MHz`),
    [
      `2407 + 5 × ${ch} = ${f} MHz. Channels 1, 6 na 11 hazipishani.`,
      `2407 + 5 × ${ch} = ${f} MHz. Channels 1, 6 and 11 do not overlap.`,
    ],
  );
};

export const storageUnits: Gen = (r) => {
  const gb = r.pick([1, 2, 4, 8, 16, 32, 64, 128, 256]);
  const per = r.pick([2, 3, 4, 5, 8, 10, 25, 50]);
  const what = r.pick([
    ["picha", "photos"],
    ["nyimbo", "songs"],
    ["nyaraka za PDF", "PDF documents"],
  ] as const);
  const count = Math.floor((gb * 1024) / per);
  return d(
    [
      `Flash ya ${gb} GB (1 GB = 1024 MB) inaweza kubeba ${what[0]} ngapi, kila moja ikiwa ${per} MB?`,
      `How many ${what[1]} of ${per} MB each fit on a ${gb} GB drive (1 GB = 1024 MB)?`,
    ],
    intOpts(count, [Math.floor((gb * 1000) / per), Math.floor(gb / per), count * 2]),
    [`${gb} × 1024 ÷ ${per} = ${grp(count)}.`, `${gb} × 1024 ÷ ${per} = ${grp(count)}.`],
  );
};

export const passwordSpace: Gen = (r) => {
  const sets = [
    { n: 10, sw: "tarakimu tu (0–9)", en: "digits only (0–9)" },
    { n: 26, sw: "herufi ndogo tu", en: "lowercase letters only" },
    { n: 52, sw: "herufi ndogo na kubwa", en: "lower and upper case letters" },
    { n: 62, sw: "herufi na tarakimu", en: "letters and digits" },
  ];
  const s = r.pick(sets);
  const len = r.int(4, 12);
  const combos = s.n ** len;
  const exp = (x: number) => `≈ 10^${Math.round(Math.log10(x))}`;
  return d(
    [
      `Nenosiri lenye herufi ${len}, likitumia ${s.sw}, lina mchanganyiko unaowezekana kiasi gani?`,
      `A ${len}-character password using ${s.en} has roughly how many possible combinations?`,
    ],
    {
      a: exp(combos),
      wrong: [exp(s.n * len), exp(combos * 1e3), exp(combos / 1e3), exp(len ** s.n)].filter(
        (x) => x !== exp(combos),
      ),
    },
    [
      `${s.n}^${len} ${exp(combos)}. Kuongeza urefu kunaongeza usalama kwa haraka zaidi.`,
      `${s.n}^${len} ${exp(combos)}. Adding length grows this fastest.`,
    ],
  );
};

/* ---------------------------------------------------------------- python */

export const pyArith: Gen = (r) => {
  const a = r.int(2, 40);
  const b = r.int(2, 12);
  const c = r.int(2, 9);
  const form = r.pick(["a+b*c", "(a+b)*c", "a//b", "a%b", "a-b*c", "a**2//b", "b**c%a"] as const);
  const val =
    form === "a+b*c"
      ? a + b * c
      : form === "(a+b)*c"
        ? (a + b) * c
        : form === "a//b"
          ? Math.floor(a / b)
          : form === "a%b"
            ? a % b
            : form === "a-b*c"
              ? a - b * c
              : form === "a**2//b"
                ? Math.floor((a * a) / b)
                : b ** c % a;
  const code = form
    .replace("a", String(a))
    .replace("b", String(b))
    .replace("c", String(c))
    .replace("a", String(a));
  const wrongs =
    form === "a+b*c"
      ? [(a + b) * c]
      : form === "a//b"
        ? [Number((a / b).toFixed(2))]
        : form === "a%b"
          ? [Math.floor(a / b)]
          : form === "a-b*c"
            ? [(a - b) * c]
            : [];
  return d(
    [`Python itachapisha nini? print(${code})`, `What does Python print? print(${code})`],
    intOptsSigned(val, wrongs),
    [
      `Matokeo ni ${val}. Kumbuka: * kabla ya +, // ni mgawanyo wa namba nzima, % ni baki.`,
      `The result is ${val}. Remember: * before +, // is floor division, % is the remainder.`,
    ],
  );
};

function intOptsSigned(v: number, mistakes: number[]) {
  const a = String(v);
  const seen = new Set([a]);
  const wrong: string[] = [];
  for (const m of [...mistakes, v + 1, v - 1, v + 2, v * 2 || 3, v - 3, v + 10])
    if (wrong.length < 3 && !seen.has(String(m))) {
      seen.add(String(m));
      wrong.push(String(m));
    }
  return { a, wrong };
}

const WORDS = [
  "arduino",
  "swift",
  "python",
  "dar es salaam",
  "kilimanjaro",
  "sensor",
  "tanzania",
  "robot",
  "mtandao",
  "kompyuta",
  "zanzibar",
  "esp32",
];
export const pyString: Gen = (r) => {
  const w = r.pick(WORDS);
  const kind = r.pick(["len", "upper", "slice", "index", "count"] as const);
  if (kind === "len")
    return d(
      [`Python: print(len("${w}")) itaonyesha nini?`, `Python: what does print(len("${w}")) show?`],
      intOptsSigned(w.length, [w.replace(/ /g, "").length]),
      [
        `Herufi zote, pamoja na nafasi: ${w.length}.`,
        `Every character, spaces included: ${w.length}.`,
      ],
    );
  if (kind === "upper")
    return d(
      [
        `Python: print("${w}".upper()) itaonyesha nini?`,
        `Python: what does print("${w}".upper()) show?`,
      ],
      {
        a: w.toUpperCase(),
        wrong: [w, w[0]!.toUpperCase() + w.slice(1), w.toUpperCase().split("").reverse().join("")],
      },
      [
        `.upper() inageuza herufi zote kuwa kubwa.`,
        `.upper() converts every letter to upper case.`,
      ],
    );
  if (kind === "slice") {
    const i = r.int(0, Math.max(0, w.length - 3));
    const j = r.int(i + 1, w.length);
    const out = w.slice(i, j);
    return d(
      [
        `Python: print("${w}"[${i}:${j}]) itaonyesha nini?`,
        `Python: what does print("${w}"[${i}:${j}]) show?`,
      ],
      {
        a: `'${out}'`.replace(/'/g, ""),
        wrong: [w.slice(i, j + 1), w.slice(i + 1, j + 1), w.slice(Math.max(0, i - 1), j)].filter(
          (x) => x !== out,
        ),
      },
      [
        `Slice [${i}:${j}] inachukua index ${i} hadi ${j - 1}: "${out}".`,
        `Slice [${i}:${j}] takes index ${i} up to ${j - 1}: "${out}".`,
      ],
    );
  }
  if (kind === "index") {
    const i = r.int(0, w.length - 1);
    if (w[i] === " ") return null;
    return d(
      [
        `Python: print("${w}"[${i}]) itaonyesha nini?`,
        `Python: what does print("${w}"[${i}]) show?`,
      ],
      {
        a: w[i]!,
        wrong: [
          w[i + 1] ?? w[0]!,
          w[i - 1] ?? w[w.length - 1]!,
          w[w.length - 1 - i]!,
          "IndexError",
        ],
      },
      [
        `Index inaanzia 0, kwa hiyo [${i}] ni "${w[i]}".`,
        `Indexing starts at 0, so [${i}] is "${w[i]}".`,
      ],
    );
  }
  const ch = r.pick(w.replace(/ /g, "").split(""));
  const cnt = w.split(ch).length - 1;
  return d(
    [
      `Python: print("${w}".count("${ch}")) itaonyesha nini?`,
      `Python: what does print("${w}".count("${ch}")) show?`,
    ],
    intOptsSigned(cnt, [w.indexOf(ch)]),
    [`Herufi "${ch}" inajitokeza mara ${cnt}.`, `The letter "${ch}" appears ${cnt} time(s).`],
  );
};

export const pyList: Gen = (r) => {
  const n = r.int(4, 6);
  const xs = Array.from({ length: n }, () => r.int(1, 30));
  const lst = `[${xs.join(", ")}]`;
  const kind = r.pick(["sum", "max", "len", "neg", "range", "loop"] as const);
  if (kind === "sum") {
    const s = xs.reduce((a, b) => a + b, 0);
    return d(
      [`Python: print(sum(${lst}))?`, `Python: print(sum(${lst}))?`],
      intOptsSigned(s, [s - xs[0]!]),
      [`Jumla = ${s}.`, `Sum = ${s}.`],
    );
  }
  if (kind === "max") {
    const m = Math.max(...xs);
    return d(
      [`Python: print(max(${lst}))?`, `Python: print(max(${lst}))?`],
      intOptsSigned(m, [Math.min(...xs), xs[xs.length - 1]!]),
      [`Kubwa zaidi ni ${m}.`, `The largest is ${m}.`],
    );
  }
  if (kind === "len")
    return d(
      [
        `Python: x = ${lst}; x.append(${r.int(1, 9)}); print(len(x))?`,
        `Python: x = ${lst}; x.append(${r.int(1, 9)}); print(len(x))?`,
      ],
      intOptsSigned(n + 1, [n]),
      [`Ilikuwa na ${n}, append inaongeza 1 → ${n + 1}.`, `It had ${n}; append adds 1 → ${n + 1}.`],
    );
  if (kind === "neg") {
    const k = r.int(1, n);
    const v = xs[n - k]!;
    return d(
      [`Python: x = ${lst}; print(x[-${k}])?`, `Python: x = ${lst}; print(x[-${k}])?`],
      intOptsSigned(v, [xs[k - 1]!, xs[n - k - 1] ?? xs[0]!]),
      [
        `Index hasi inahesabu kutoka mwisho: x[-${k}] = ${v}.`,
        `Negative indexes count from the end: x[-${k}] = ${v}.`,
      ],
    );
  }
  if (kind === "range") {
    const a = r.int(0, 5);
    const b = a + r.int(3, 12);
    const st = r.pick([1, 2, 3]);
    let c = 0;
    for (let i = a; i < b; i += st) c++;
    return d(
      [
        `Python: print(len(list(range(${a}, ${b}, ${st}))))?`,
        `Python: print(len(list(range(${a}, ${b}, ${st}))))?`,
      ],
      intOptsSigned(c, [Math.floor((b - a) / st) + 1, b - a]),
      [
        `range inaishia kabla ya ${b}; inatoa namba ${c}.`,
        `range stops before ${b}; it yields ${c} numbers.`,
      ],
    );
  }
  const t = r.int(5, 20);
  const c = xs.filter((x) => x > t).length;
  return d(
    [
      `Python: c = 0\nfor v in ${lst}:\n    if v > ${t}: c += 1\nprint(c)  — itachapisha nini?`,
      `Python: c = 0\nfor v in ${lst}:\n    if v > ${t}: c += 1\nprint(c)  — what is printed?`,
    ],
    intOptsSigned(c, [xs.filter((x) => x >= t).length, n - c]),
    [`Namba kubwa kuliko ${t}: ${c}.`, `Values greater than ${t}: ${c}.`],
  );
};

/* ---------------------------------------------------------------- spreadsheets & office */

const COLS = ["A", "B", "C", "D"];
export const sheetFormula: Gen = (r) => {
  const n = r.int(3, 6);
  const xs = Array.from({ length: n }, () => r.int(1, 99));
  const col = r.pick(COLS);
  const cells = xs.map((v, i) => `${col}${i + 1}=${v}`).join(", ");
  const rng = `${col}1:${col}${n}`;
  const fn = r.pick(["SUM", "AVERAGE", "MAX", "MIN", "COUNTIF", "ROUND"] as const);
  const sum = xs.reduce((a, b) => a + b, 0);
  if (fn === "SUM")
    return d(
      [
        `Seli: ${cells}. =SUM(${rng}) inatoa nini?`,
        `Cells: ${cells}. What does =SUM(${rng}) return?`,
      ],
      intOpts(sum, [sum - xs[n - 1]!, Math.round(sum / n)]),
      [`Jumla = ${sum}.`, `Total = ${sum}.`],
    );
  if (fn === "AVERAGE") {
    const av = sum / n;
    return d(
      [
        `Seli: ${cells}. =AVERAGE(${rng}) inatoa nini?`,
        `Cells: ${cells}. What does =AVERAGE(${rng}) return?`,
      ],
      numeric(av, [sum, sum / (n - 1), Math.max(...xs) / 2], (x) => num(x, 4)),
      [`${sum} ÷ ${n} = ${num(av, 4)}.`, `${sum} ÷ ${n} = ${num(av, 4)}.`],
    );
  }
  if (fn === "MAX" || fn === "MIN") {
    const v = fn === "MAX" ? Math.max(...xs) : Math.min(...xs);
    const o = fn === "MAX" ? Math.min(...xs) : Math.max(...xs);
    return d(
      [
        `Seli: ${cells}. =${fn}(${rng}) inatoa nini?`,
        `Cells: ${cells}. What does =${fn}(${rng}) return?`,
      ],
      intOpts(v, [o, xs[0]!, sum]),
      [`${fn} = ${v}.`, `${fn} = ${v}.`],
    );
  }
  if (fn === "COUNTIF") {
    const t = r.int(20, 80);
    const c = xs.filter((x) => x > t).length;
    return d(
      [
        `Seli: ${cells}. =COUNTIF(${rng},">${t}") inatoa nini?`,
        `Cells: ${cells}. What does =COUNTIF(${rng},">${t}") return?`,
      ],
      intOpts(c, [n - c, xs.filter((x) => x >= t).length, n]),
      [`Seli zenye thamani zaidi ya ${t}: ${c}.`, `Cells above ${t}: ${c}.`],
    );
  }
  const v = r.int(1000, 99999) / 100 + r.pick([0.004, 0.006, 0.0049]);
  const dp = r.pick([0, 1, 2]);
  const ans = Math.round(v * 10 ** dp) / 10 ** dp;
  return d(
    [
      `=ROUND(${v.toFixed(4)}, ${dp}) inatoa nini?`,
      `What does =ROUND(${v.toFixed(4)}, ${dp}) return?`,
    ],
    {
      a: ans.toFixed(dp),
      wrong: [
        (Math.floor(v * 10 ** dp) / 10 ** dp).toFixed(dp),
        v.toFixed(dp + 1),
        (ans + 10 ** -dp).toFixed(dp),
        Math.round(v).toFixed(0),
      ],
    },
    [
      `Inazungusha hadi nafasi ${dp} za desimali: ${ans.toFixed(dp)}.`,
      `Rounds to ${dp} decimal place(s): ${ans.toFixed(dp)}.`,
    ],
  );
};

export const sheetIf: Gen = (r) => {
  const v = r.int(10, 99);
  const t = r.pick([40, 45, 50, 60, 70]);
  const pass = v >= t;
  return d(
    [
      `B2 = ${v}. =IF(B2>=${t},"Amefaulu","Amefeli") inatoa nini?`,
      `B2 = ${v}. What does =IF(B2>=${t},"Pass","Fail") return?`,
    ],
    {
      a: (pass ? ["Amefaulu", "Pass"] : ["Amefeli", "Fail"]) as L,
      wrong: [(pass ? ["Amefeli", "Fail"] : ["Amefaulu", "Pass"]) as L, "TRUE", "#VALUE!", "FALSE"],
    },
    [
      `${v} ${pass ? "≥" : "<"} ${t}, kwa hiyo ${pass ? "Amefaulu" : "Amefeli"}.`,
      `${v} ${pass ? "≥" : "<"} ${t}, so ${pass ? "Pass" : "Fail"}.`,
    ],
  );
};

export const sheetColumn: Gen = (r) => {
  const n = r.int(1, 120);
  const name = (x: number) => {
    let s = "";
    let k = x;
    while (k > 0) {
      const m = (k - 1) % 26;
      s = String.fromCharCode(65 + m) + s;
      k = Math.floor((k - 1) / 26);
    }
    return s;
  };
  return d(
    [
      `Kwenye Excel/Sheets, safu (column) ya ${n} inaitwa herufi gani?`,
      `In Excel/Sheets, what letter(s) name column number ${n}?`,
    ],
    { a: name(n), wrong: [name(n + 1), name(n - 1 || 2), name(n + 26), name(Math.max(1, n - 26))] },
    [
      `A–Z ni 1–26, kisha AA = 27, AB = 28 …: ${n} = ${name(n)}.`,
      `A–Z are 1–26, then AA = 27, AB = 28 …: ${n} = ${name(n)}.`,
    ],
  );
};

export const sheetRef: Gen = (r) => {
  const c = r.pick(["A", "B", "C", "D"]);
  const row = r.int(1, 9);
  const dr = r.int(1, 5);
  const dc = r.int(1, 3);
  const kind = r.pick(["rel", "abs", "mixc", "mixr"] as const);
  const nc = String.fromCharCode(c.charCodeAt(0) + dc);
  const f =
    kind === "rel"
      ? `${c}${row}`
      : kind === "abs"
        ? `$${c}$${row}`
        : kind === "mixc"
          ? `$${c}${row}`
          : `${c}$${row}`;
  const ans =
    kind === "rel"
      ? `${nc}${row + dr}`
      : kind === "abs"
        ? `$${c}$${row}`
        : kind === "mixc"
          ? `$${c}${row + dr}`
          : `${nc}$${row}`;
  return d(
    [
      `Seli ina formula =${f}. Ukiinakili safu ${dc} kulia na mistari ${dr} chini, formula inakuwa ipi?`,
      `A cell holds =${f}. Copied ${dc} column(s) right and ${dr} row(s) down, what does it become?`,
    ],
    {
      a: `=${ans}`,
      wrong: [
        `=${f}`,
        `=${nc}${row + dr}`,
        `=${c}${row + dr}`,
        `=${nc}${row}`,
        `=$${nc}$${row + dr}`,
      ],
    },
    [
      `$ inafunga safu au mstari usibadilike: =${ans}.`,
      `$ locks the column or row in place: =${ans}.`,
    ],
  );
};

/* ---------------------------------------------------------------- business & marketing */

export const ctr: Gen = (r) => {
  const imp = r.pick([1000, 2500, 5000, 8000, 10000, 20000, 50000, 120000]);
  const clicks = Math.round(imp * r.pick([0.005, 0.01, 0.012, 0.02, 0.025, 0.03, 0.04, 0.05]));
  const v = (clicks / imp) * 100;
  return d(
    [
      `Tangazo lilionekana mara ${grp(imp)} na kubofywa mara ${grp(clicks)}. Click-through rate (CTR) ni ngapi?`,
      `An ad had ${grp(imp)} impressions and ${grp(clicks)} clicks. What is the CTR?`,
    ],
    numeric(v, [imp / clicks, v * 10, v / 10], (x) => `${num(x)}%`),
    [
      `CTR = mibofyo ÷ maonyesho × 100 = ${num(v)}%.`,
      `CTR = clicks ÷ impressions × 100 = ${num(v)}%.`,
    ],
  );
};

export const conversion: Gen = (r) => {
  const visits = r.pick([200, 400, 500, 800, 1000, 1500, 2000, 5000]);
  const buys = Math.max(1, Math.round(visits * r.pick([0.01, 0.02, 0.025, 0.03, 0.05, 0.08])));
  const v = (buys / visits) * 100;
  return d(
    [
      `Duka la mtandaoni lilipata wageni ${grp(visits)}, na ${buys} walinunua. Conversion rate ni ngapi?`,
      `An online shop had ${grp(visits)} visitors and ${buys} bought. What is the conversion rate?`,
    ],
    numeric(v, [visits / buys, v * 10, 100 - v], (x) => `${num(x)}%`),
    [
      `${buys} ÷ ${grp(visits)} × 100 = ${num(v)}%.`,
      `${buys} ÷ ${grp(visits)} × 100 = ${num(v)}%.`,
    ],
  );
};

export const cpc: Gen = (r) => {
  const spend = r.pick([20000, 50000, 75000, 100000, 150000, 250000, 400000]);
  const clicks = r.pick([80, 100, 125, 200, 250, 400, 500, 800, 1000]);
  const v = spend / clicks;
  return d(
    [
      `Ulitumia TZS ${grp(spend)} kwenye matangazo na kupata mibofyo ${clicks}. Gharama kwa kila mbofyo (CPC) ni ngapi?`,
      `You spent TZS ${grp(spend)} on ads and got ${clicks} clicks. What is the cost per click (CPC)?`,
    ],
    numeric(v, [clicks / spend, spend / 1000, v * 10], (x) => `TZS ${grp(x)}`),
    [
      `CPC = ${grp(spend)} ÷ ${clicks} = TZS ${grp(v)}.`,
      `CPC = ${grp(spend)} ÷ ${clicks} = TZS ${grp(v)}.`,
    ],
  );
};

export const roi: Gen = (r) => {
  const cost = r.pick([100000, 200000, 250000, 500000, 800000, 1000000]);
  const ret = Math.round(cost * r.pick([0.8, 1.2, 1.5, 1.75, 2, 2.5, 3]));
  const v = ((ret - cost) / cost) * 100;
  return d(
    [
      `Kampeni iligharimu TZS ${grp(cost)} na kuleta mauzo ya faida ya TZS ${grp(ret)}. ROI ni ngapi?`,
      `A campaign cost TZS ${grp(cost)} and brought in TZS ${grp(ret)}. What is the ROI?`,
    ],
    numeric(
      v === 0 ? 0.0001 : Math.abs(v),
      [(ret / cost) * 100, ((ret - cost) / ret) * 100, Math.abs(v) * 2],
      (x) => `${v < 0 ? "−" : ""}${num(x)}%`,
    ),
    [
      `ROI = (mapato − gharama) ÷ gharama × 100 = ${num(v)}%.`,
      `ROI = (return − cost) ÷ cost × 100 = ${num(v)}%.`,
    ],
  );
};

export const engagement: Gen = (r) => {
  const followers = r.pick([500, 1200, 2500, 4000, 8000, 10000, 25000, 50000]);
  const likes = Math.round(followers * r.pick([0.02, 0.03, 0.05, 0.08]));
  const comments = Math.round(likes * r.pick([0.05, 0.1, 0.2]));
  const shares = Math.round(likes * r.pick([0.02, 0.05, 0.1]));
  const v = ((likes + comments + shares) / followers) * 100;
  return d(
    [
      `Post ilipata likes ${grp(likes)}, comments ${grp(comments)} na shares ${grp(shares)}. Akaunti ina followers ${grp(followers)}. Engagement rate ni ngapi?`,
      `A post got ${grp(likes)} likes, ${grp(comments)} comments and ${grp(shares)} shares. The account has ${grp(followers)} followers. What is the engagement rate?`,
    ],
    numeric(
      v,
      [(likes / followers) * 100, v * 10, followers / (likes + comments + shares)],
      (x) => `${num(x)}%`,
    ),
    [
      `(likes + comments + shares) ÷ followers × 100 = ${num(v)}%.`,
      `(likes + comments + shares) ÷ followers × 100 = ${num(v)}%.`,
    ],
  );
};

export const growth: Gen = (r) => {
  const a = r.pick([400, 800, 1000, 1500, 2000, 3200, 5000, 12000]);
  const b = Math.round(a * r.pick([1.05, 1.1, 1.15, 1.2, 1.25, 1.4, 1.5, 2]));
  const v = ((b - a) / a) * 100;
  return d(
    [
      `Followers walikuwa ${grp(a)} mwezi uliopita na sasa ni ${grp(b)}. Ukuaji ni asilimia ngapi?`,
      `Followers went from ${grp(a)} last month to ${grp(b)} now. What is the growth rate?`,
    ],
    numeric(v, [((b - a) / b) * 100, (b / a) * 100, v / 10], (x) => `${num(x)}%`),
    [
      `(${grp(b)} − ${grp(a)}) ÷ ${grp(a)} × 100 = ${num(v)}%.`,
      `(${grp(b)} − ${grp(a)}) ÷ ${grp(a)} × 100 = ${num(v)}%.`,
    ],
  );
};

export const profit: Gen = (r) => {
  const sales = r.pick([450000, 800000, 1200000, 2500000, 3600000, 5000000]);
  const costs = Math.round(sales * r.pick([0.4, 0.55, 0.6, 0.7, 0.85, 1.1]));
  const p = sales - costs;
  const margin = (p / sales) * 100;
  const askMargin = r.next() < 0.5;
  return askMargin
    ? d(
        [
          `Mauzo ni TZS ${grp(sales)} na gharama ni TZS ${grp(costs)}. Faida (profit margin) ni asilimia ngapi ya mauzo?`,
          `Sales are TZS ${grp(sales)} and costs TZS ${grp(costs)}. What is the profit margin as a share of sales?`,
        ],
        numeric(
          Math.abs(margin),
          [Math.abs(p / costs) * 100, (costs / sales) * 100, Math.abs(margin) * 2],
          (x) => `${margin < 0 ? "−" : ""}${num(x)}%`,
        ),
        [
          `(${grp(sales)} − ${grp(costs)}) ÷ ${grp(sales)} × 100 = ${num(margin)}%.`,
          `(${grp(sales)} − ${grp(costs)}) ÷ ${grp(sales)} × 100 = ${num(margin)}%.`,
        ],
      )
    : d(
        [
          `Mauzo ni TZS ${grp(sales)} na gharama ni TZS ${grp(costs)}. ${p < 0 ? "Hasara" : "Faida"} ni kiasi gani?`,
          `Sales are TZS ${grp(sales)} and costs TZS ${grp(costs)}. What is the ${p < 0 ? "loss" : "profit"}?`,
        ],
        numeric(Math.abs(p), [sales + costs, costs, sales], (x) => `TZS ${grp(x)}`),
        [
          `${grp(sales)} − ${grp(costs)} = ${grp(p)}.`,
          `${grp(sales)} − ${grp(costs)} = ${grp(p)}.`,
        ],
      );
};

export const vat: Gen = (r) => {
  const net = r.pick([10000, 25000, 50000, 85000, 120000, 250000, 400000, 1000000]);
  const incl = r.next() < 0.5;
  if (!incl) {
    const v = net * 0.18;
    return d(
      [
        `Bei kabla ya VAT ni TZS ${grp(net)}. VAT ni 18%. Kiasi cha VAT ni ngapi?`,
        `The price before VAT is TZS ${grp(net)}. VAT is 18%. How much is the VAT?`,
      ],
      numeric(v, [net * 1.18, net / 1.18, net * 0.018], (x) => `TZS ${grp(x)}`),
      [`${grp(net)} × 0.18 = TZS ${grp(v)}.`, `${grp(net)} × 0.18 = TZS ${grp(v)}.`],
    );
  }
  const gross = net * 1.18;
  return d(
    [
      `Bei pamoja na VAT ya 18% ni TZS ${grp(gross)}. Bei kabla ya VAT ilikuwa ngapi?`,
      `A price including 18% VAT is TZS ${grp(gross)}. What was it before VAT?`,
    ],
    numeric(net, [gross * 0.82, gross - gross * 0.18 * 1.18, gross * 0.18], (x) => `TZS ${grp(x)}`),
    [
      `Gawanya kwa 1.18: ${grp(gross)} ÷ 1.18 = TZS ${grp(net)}.`,
      `Divide by 1.18: ${grp(gross)} ÷ 1.18 = TZS ${grp(net)}.`,
    ],
  );
};

export const accountingEq: Gen = (r) => {
  const L = r.pick([200000, 500000, 750000, 1200000, 3000000]);
  const E = r.pick([300000, 800000, 1000000, 2500000, 4000000]);
  const A = L + E;
  const ask = r.pick(["A", "L", "E"] as const);
  const val = ask === "A" ? A : ask === "L" ? L : E;
  const q: L =
    ask === "A"
      ? [
          `Madeni (liabilities) ni TZS ${grp(L)} na mtaji (equity) ni TZS ${grp(E)}. Mali (assets) ni ngapi?`,
          `Liabilities are TZS ${grp(L)} and equity TZS ${grp(E)}. What are the assets?`,
        ]
      : ask === "L"
        ? [
            `Mali ni TZS ${grp(A)} na mtaji ni TZS ${grp(E)}. Madeni ni ngapi?`,
            `Assets are TZS ${grp(A)} and equity TZS ${grp(E)}. What are the liabilities?`,
          ]
        : [
            `Mali ni TZS ${grp(A)} na madeni ni TZS ${grp(L)}. Mtaji ni ngapi?`,
            `Assets are TZS ${grp(A)} and liabilities TZS ${grp(L)}. What is the equity?`,
          ];
  return d(
    q,
    numeric(
      val,
      [A + (ask === "A" ? 0 : val), Math.abs(L - E) || A * 2, A * 2],
      (x) => `TZS ${grp(x)}`,
    ),
    [`Mali = Madeni + Mtaji.`, `Assets = Liabilities + Equity.`],
  );
};

export const freelanceFee: Gen = (r) => {
  const rate = r.pick([5, 8, 10, 12, 15, 20, 25, 30]);
  const hours = r.pick([5, 8, 10, 12, 20, 25, 40]);
  const fee = r.pick([10, 20]);
  const net = rate * hours * (1 - fee / 100);
  return d(
    [
      `Unatoza $${rate} kwa saa na umefanya kazi saa ${hours}. Jukwaa linakata ${fee}%. Unapokea kiasi gani?`,
      `You charge $${rate} an hour and worked ${hours} hours. The platform takes ${fee}%. How much do you receive?`,
    ],
    numeric(
      net,
      [rate * hours, rate * hours * (fee / 100), rate * hours - fee],
      (x) => `$${num(x, 5)}`,
    ),
    [
      `${rate} × ${hours} = $${rate * hours}; toa ${fee}% → $${num(net, 5)}.`,
      `${rate} × ${hours} = $${rate * hours}; minus ${fee}% → $${num(net, 5)}.`,
    ],
  );
};

export const dayCount: Gen = (r) => {
  const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const sw = [
    "Januari",
    "Februari",
    "Machi",
    "Aprili",
    "Mei",
    "Juni",
    "Julai",
    "Agosti",
    "Septemba",
    "Oktoba",
    "Novemba",
    "Desemba",
  ];
  const en = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const m = r.int(0, 10);
  const d1 = r.int(1, days[m]!);
  const add = r.int(3, 40);
  let dd = d1 + add;
  let mm = m;
  while (dd > days[mm]!) {
    dd -= days[mm]!;
    mm = (mm + 1) % 12;
  }
  const ctx = r.pick([
    ["Mteja anataka kazi ikabidhiwe", "A client wants the work delivered"],
    ["Tangazo la kazi linafungwa", "A job advert closes"],
    ["Mradi unatakiwa kuisha", "A project must finish"],
  ] as const);
  return d(
    [
      `${ctx[0]} siku ${add} baada ya ${d1} ${sw[m]} (mwaka usio leap). Ni tarehe gani?`,
      `${ctx[1]} ${add} days after ${en[m]} ${d1} (not a leap year). What date is that?`,
    ],
    {
      a: [`${dd} ${sw[mm]}`, `${en[mm]} ${dd}`] as L,
      wrong: [1, -1, 2].map((k) => {
        let x = dd + k;
        let y = mm;
        if (x < 1) {
          y = (y + 11) % 12;
          x += days[y]!;
        } else if (x > days[y]!) {
          x -= days[y]!;
          y = (y + 1) % 12;
        }
        return [`${x} ${sw[y]}`, `${en[y]} ${x}`] as L;
      }),
    },
    [
      `Hesabu siku moja moja ukivuka mwisho wa mwezi: ${dd} ${sw[mm]}.`,
      `Count forward across the month end: ${en[mm]} ${dd}.`,
    ],
  );
};

/* ---------------------------------------------------------------- media & design */

export const aspect: Gen = (r) => {
  const ratio = r.pick([
    [16, 9],
    [4, 3],
    [1, 1],
    [4, 5],
    [9, 16],
    [3, 2],
    [21, 9],
  ] as const);
  const w = ratio[0] * r.pick([40, 60, 80, 120, 160, 240]);
  const h = (w / ratio[0]) * ratio[1];
  return d(
    [
      `Picha au video ya uwiano ${ratio[0]}:${ratio[1]} ina upana wa px ${w}. Urefu (height) ni px ngapi?`,
      `An image or video at ${ratio[0]}:${ratio[1]} is ${w} px wide. How tall is it?`,
    ],
    intOpts(h, [(w / ratio[1]) * ratio[0], w, h * 2], (n) => `${Math.round(n)} px`),
    [`${w} ÷ ${ratio[0]} × ${ratio[1]} = ${h} px.`, `${w} ÷ ${ratio[0]} × ${ratio[1]} = ${h} px.`],
  );
};

export const megapixels: Gen = (r) => {
  const w = r.pick([1280, 1920, 2560, 3000, 3840, 4000, 4032, 6000, 8000]);
  const h = Math.round(w / r.pick([4 / 3, 3 / 2, 16 / 9]) / 2) * 2;
  const mp = (w * h) / 1e6;
  return d(
    [
      `Picha ina pikseli ${w} × ${h}. Ni megapixel ngapi?`,
      `A photo is ${w} × ${h} pixels. How many megapixels is it?`,
    ],
    numeric(mp, [(w + h) / 1000, mp * 10, (w * h) / 1024 / 1024 / 10], (x) => `${num(x)} MP`),
    [
      `${w} × ${h} = ${grp(w * h)} ≈ ${num(mp)} MP.`,
      `${w} × ${h} = ${grp(w * h)} ≈ ${num(mp)} MP.`,
    ],
  );
};

export const printSize: Gen = (r) => {
  const px = r.pick([600, 900, 1200, 1500, 1800, 2400, 2480, 3000, 3508, 3600]);
  const dpi = r.pick([150, 300]);
  const inch = px / dpi;
  const cm = inch * 2.54;
  return d(
    [
      `Picha ina upana wa px ${px}. Ukichapisha kwa ${dpi} DPI, itakuwa na upana wa sm ngapi?`,
      `An image is ${px} px wide. Printed at ${dpi} DPI, how wide will it be in cm?`,
    ],
    numeric(cm, [inch, (px / 72) * 2.54, cm * 2], (x) => `${num(x)} cm`),
    [
      `${px} ÷ ${dpi} = ${num(inch)} inch × 2.54 = ${num(cm)} cm.`,
      `${px} ÷ ${dpi} = ${num(inch)} in × 2.54 = ${num(cm)} cm.`,
    ],
  );
};

export const hexColour: Gen = (r) => {
  const c = [r.int(0, 255), r.int(0, 255), r.int(0, 255)];
  const hex = `#${c
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
  const ch = r.int(0, 2);
  const names: L[] = [
    ["nyekundu (R)", "red (R)"],
    ["kijani (G)", "green (G)"],
    ["bluu (B)", "blue (B)"],
  ];
  const v = c[ch]!;
  return d(
    [
      `Rangi ${hex}: thamani ya ${names[ch]![0]} kwa desimali ni ipi?`,
      `For the colour ${hex}, what is the ${names[ch]![1]} value in decimal?`,
    ],
    intOpts(v, [
      c[(ch + 1) % 3]!,
      255 - v,
      parseInt(
        hex
          .slice(1 + ch * 2, 3 + ch * 2)
          .split("")
          .reverse()
          .join(""),
        16,
      ),
    ]),
    [
      `Jozi ya ${ch + 1} ya hex (${hex.slice(1 + ch * 2, 3 + ch * 2)}) = ${v}.`,
      `Hex pair ${ch + 1} (${hex.slice(1 + ch * 2, 3 + ch * 2)}) = ${v}.`,
    ],
  );
};

const WHEEL: L[] = [
  ["Nyekundu", "Red"],
  ["Nyekundu-machungwa", "Red-orange"],
  ["Machungwa", "Orange"],
  ["Njano-machungwa", "Yellow-orange"],
  ["Njano", "Yellow"],
  ["Njano-kijani", "Yellow-green"],
  ["Kijani", "Green"],
  ["Bluu-kijani", "Blue-green"],
  ["Bluu", "Blue"],
  ["Bluu-zambarau", "Blue-violet"],
  ["Zambarau", "Violet"],
  ["Nyekundu-zambarau", "Red-violet"],
];
export const complementary: Gen = (r) => {
  const i = r.int(0, 11);
  const kind = r.pick(["comp", "analog"] as const);
  if (kind === "comp")
    return {
      q: [
        `Kwenye gurudumu la rangi la sehemu 12 (RYB), rangi inayokamilishana (complementary) na ${WHEEL[i]![0]} ni ipi?`,
        `On a 12-part (RYB) colour wheel, what is the complementary colour of ${WHEEL[i]![1]}?`,
      ],
      a: WHEEL[(i + 6) % 12]!,
      wrong: [WHEEL[(i + 5) % 12]!, WHEEL[(i + 7) % 12]!, WHEEL[(i + 3) % 12]!],
      ex: [
        `Complementary iko upande wa pili wa gurudumu (sehemu 6 mbali).`,
        `The complement sits directly opposite (6 steps away).`,
      ],
    };
  return {
    q: [
      `Ni ipi kati ya hizi ni jirani (analogous) wa ${WHEEL[i]![0]} kwenye gurudumu la rangi la sehemu 12?`,
      `Which of these is analogous (a neighbour) to ${WHEEL[i]![1]} on a 12-part colour wheel?`,
    ],
    a: WHEEL[(i + 1) % 12]!,
    wrong: [WHEEL[(i + 6) % 12]!, WHEEL[(i + 4) % 12]!, WHEEL[(i + 8) % 12]!],
    ex: [
      `Rangi za analogous zimekaa kando kwa kando kwenye gurudumu.`,
      `Analogous colours sit next to each other on the wheel.`,
    ],
  };
};

export const frames: Gen = (r) => {
  const fps = r.pick([24, 25, 30, 50, 60]);
  const s = r.pick([3, 5, 8, 10, 12, 15, 20, 30, 45, 60, 90]);
  return d(
    [
      `Klipu ya sekunde ${s} kwa ${fps} fps ina fremu (frames) ngapi?`,
      `How many frames are in a ${s}-second clip at ${fps} fps?`,
    ],
    intOpts(fps * s, [fps + s, Math.round((s / fps) * 100), fps * s * 2]),
    [`${fps} × ${s} = ${fps * s}.`, `${fps} × ${s} = ${fps * s}.`],
  );
};

export const videoSize: Gen = (r) => {
  const mbps = r.pick([2, 4, 5, 8, 10, 12, 16, 20, 35, 50]);
  const s = r.pick([30, 60, 90, 120, 180, 300, 600]);
  const mb = (mbps * s) / 8;
  return d(
    [
      `Video ya dakika ${num(s / 60)} ime-export kwa bitrate ya ${mbps} Mbps. Faili litakuwa takriban MB ngapi?`,
      `A ${num(s / 60)}-minute video is exported at ${mbps} Mbps. Roughly how big is the file in MB?`,
    ],
    numeric(mb, [mbps * s, mb / 8, mb * 60], (x) => `${grp(x)} MB`),
    [`${mbps} × ${s} s ÷ 8 = ${grp(mb)} MB.`, `${mbps} × ${s} s ÷ 8 = ${grp(mb)} MB.`],
  );
};

export const speedChange: Gen = (r) => {
  const s = r.pick([10, 12, 15, 20, 24, 30, 40, 45, 60, 90]);
  const k = r.pick([0.25, 0.5, 1.5, 2, 3, 4]);
  const out = s / k;
  return d(
    [
      `Klipu ya sekunde ${s} inawekwa kasi ya ${k}x kwenye CapCut. Itadumu sekunde ngapi?`,
      `A ${s}-second clip is set to ${k}x speed in CapCut. How long will it last?`,
    ],
    numeric(out, [s * k, s + k, s - k], (x) => `${num(x)} s`),
    [`Muda = ${s} ÷ ${k} = ${num(out)} s.`, `Length = ${s} ÷ ${k} = ${num(out)} s.`],
  );
};

export const timelineSum: Gen = (r) => {
  const n = r.int(3, 5);
  const clips = Array.from({ length: n }, () => r.int(3, 45));
  const trans = r.pick([0, 0.5, 1]);
  const total = clips.reduce((a, b) => a + b, 0) - trans * (n - 1);
  return d(
    [
      `Klipu ${n} za sekunde ${clips.join(", ")} zinaunganishwa, kila mpito (transition) ukipishanisha klipu kwa sekunde ${trans}. Video ni sekunde ngapi?`,
      `${n} clips of ${clips.join(", ")} seconds are joined, each transition overlapping by ${trans} s. How long is the video?`,
    ],
    numeric(
      total,
      [total + trans * (n - 1), total + trans * n, total - trans],
      (x) => `${num(x)} s`,
    ),
    [
      `Jumla ${clips.reduce((a, b) => a + b, 0)} − ${trans} × ${n - 1} = ${num(total)} s.`,
      `Sum ${clips.reduce((a, b) => a + b, 0)} − ${trans} × ${n - 1} = ${num(total)} s.`,
    ],
  );
};

export const shutterStops: Gen = (r) => {
  const speeds = [1000, 500, 250, 125, 60, 30, 15, 8, 4, 2];
  const i = r.int(1, speeds.length - 3);
  const k = r.int(1, 2);
  const brighter = r.next() < 0.5;
  const j = brighter ? i + k : i - k;
  if (j < 0 || j >= speeds.length) return null;
  return d(
    [
      `Kamera iko 1/${speeds[i]} s. Unataka picha ${brighter ? "ing'ae zaidi" : "iwe nyeusi zaidi"} kwa stop ${k}. Shutter speed iwe ipi?`,
      `The camera is at 1/${speeds[i]} s. You want the photo ${k} stop(s) ${brighter ? "brighter" : "darker"}. Which shutter speed?`,
    ],
    {
      a: `1/${speeds[j]} s`,
      wrong: speeds.filter((_, x) => x !== j && Math.abs(x - i) <= 3).map((v) => `1/${v} s`),
    },
    [
      `Kila stop inazidisha au kupunguza mwanga mara mbili: 1/${speeds[j]} s.`,
      `Each stop doubles or halves the light: 1/${speeds[j]} s.`,
    ],
  );
};

export const milToMm: Gen = (r) => {
  const toMm = r.next() < 0.5;
  const mil = r.pick([6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 62, 100]);
  const mm = mil * 0.0254;
  return toMm
    ? d(
        [`Track ya PCB ya ${mil} mil ni mm ngapi?`, `How many mm is a ${mil} mil PCB track?`],
        numeric(mm, [mil * 0.254, mil / 25.4 / 10, mil * 2.54], (x) => `${num(x)} mm`),
        [`1 mil = 0.0254 mm → ${num(mm)} mm.`, `1 mil = 0.0254 mm → ${num(mm)} mm.`],
      )
    : d(
        [`Track ya ${num(mm)} mm ni mil ngapi?`, `How many mil is a ${num(mm)} mm track?`],
        numeric(mil, [mm * 25.4, mil * 10, mil / 10], (x) => `${num(x)} mil`),
        [`mm ÷ 0.0254 = ${mil} mil.`, `mm ÷ 0.0254 = ${mil} mil.`],
      );
};

export const spiceSuffix: Gen = (r) => {
  const items = [
    { s: "k", f: 1e3 },
    { s: "meg", f: 1e6 },
    { s: "m", f: 1e-3 },
    { s: "u", f: 1e-6 },
    { s: "n", f: 1e-9 },
    { s: "p", f: 1e-12 },
  ];
  const it = r.pick(items);
  const n = r.pick([1, 2.2, 4.7, 10, 22, 47, 100, 330]);
  const unit = r.pick(["Ω", "F", "H"]);
  const v = n * it.f;
  return d(
    [
      `Kwenye LTspice/SPICE, thamani "${n}${it.s}" ni sawa na ipi?`,
      `In LTspice/SPICE, what does the value "${n}${it.s}" equal?`,
    ],
    numeric(
      v,
      it.s === "m"
        ? [n * 1e6, n * 1e-6]
        : it.s === "meg"
          ? [n * 1e-3, n * 1e3]
          : [v * 1000, v / 1000],
      (x) => si(x, unit),
    ),
    [
      `"${it.s}" = ×${it.f}. Kumbuka "m" ni milli, mega ni "meg".`,
      `"${it.s}" = ×${it.f}. Note "m" means milli; mega is "meg".`,
    ],
  );
};

/* ---------------------------------------------------------------- time & productivity */

export const pomodoro: Gen = (r) => {
  const hours = r.pick([1, 1.5, 2, 2.5, 3, 4]);
  const work = r.pick([25, 30, 45, 50]);
  const brk = work === 25 ? 5 : work === 50 ? 10 : r.pick([5, 10, 15]);
  const cycles = Math.floor((hours * 60 + brk) / (work + brk));
  return d(
    [
      `Ukitumia vipindi vya dakika ${work} vya kazi na mapumziko ya dakika ${brk}, unaweza kukamilisha vipindi vingapi kamili ndani ya saa ${num(hours)}?`,
      `Using ${work}-minute work blocks with ${brk}-minute breaks, how many full blocks fit in ${num(hours)} hours?`,
    ],
    intOpts(cycles, [Math.floor((hours * 60) / work), Math.floor((hours * 60) / (work + brk)) + 1]),
    [
      `Kila mzunguko ni dakika ${work + brk}; vipindi ${cycles}.`,
      `Each cycle is ${work + brk} minutes; ${cycles} blocks.`,
    ],
  );
};

export const endTime: Gen = (r) => {
  const startH = r.int(7, 15);
  const startM = r.pick([0, 15, 30, 45]);
  const n = r.int(3, 5);
  const tasks = Array.from({ length: n }, () => r.pick([15, 20, 25, 30, 40, 45, 60, 90]));
  const tot = tasks.reduce((a, b) => a + b, 0);
  const fmt = (m: number) =>
    `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const start = startH * 60 + startM;
  return d(
    [
      `Unaanza saa ${fmt(start)} na una kazi za dakika ${tasks.join(", ")} bila mapumziko. Utamaliza saa ngapi?`,
      `You start at ${fmt(start)} with tasks of ${tasks.join(", ")} minutes and no breaks. When do you finish?`,
    ],
    {
      a: fmt(start + tot),
      wrong: [
        fmt(start + tot + 15),
        fmt(start + tot - 15),
        fmt(start + tot + 60),
        fmt(start + Math.round(tot / 2)),
      ],
    },
    [
      `Jumla ni dakika ${tot}: ${fmt(start)} + ${tot} = ${fmt(start + tot)}.`,
      `Total ${tot} minutes: ${fmt(start)} + ${tot} = ${fmt(start + tot)}.`,
    ],
  );
};

export const speakingTime: Gen = (r) => {
  const words = r.pick([300, 450, 600, 750, 900, 1200, 1500, 2000]);
  const wpm = r.pick([120, 130, 150]);
  const m = words / wpm;
  return d(
    [
      `Hotuba ina maneno ${grp(words)}. Ukiongea kwa kasi ya maneno ${wpm} kwa dakika, itachukua dakika ngapi?`,
      `A speech has ${grp(words)} words. Speaking at ${wpm} words a minute, how many minutes will it take?`,
    ],
    numeric(m, [(wpm / words) * 100, words / 60, m * 2], (x) => `${num(x)} min`),
    [`${grp(words)} ÷ ${wpm} = ${num(m)} dakika.`, `${grp(words)} ÷ ${wpm} = ${num(m)} minutes.`],
  );
};

export const slideTiming: Gen = (r) => {
  const min = r.pick([5, 10, 12, 15, 20, 30]);
  const slides = r.pick([6, 8, 10, 12, 15, 20, 24]);
  const per = (min * 60) / slides;
  return d(
    [
      `Una dakika ${min} za kuwasilisha slaidi ${slides}. Kwa wastani, kila slaidi ipate sekunde ngapi?`,
      `You have ${min} minutes for ${slides} slides. On average, how many seconds per slide?`,
    ],
    numeric(per, [min / slides, (slides / min) * 60, per * 2], (x) => `${num(x)} s`),
    [`${min} × 60 ÷ ${slides} = ${num(per)} s.`, `${min} × 60 ÷ ${slides} = ${num(per)} s.`],
  );
};

export const wordsToPages: Gen = (r) => {
  const words = r.pick([800, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 6000]);
  const per = r.pick([250, 300, 500]);
  const p = Math.ceil(words / per);
  return d(
    [
      `Ripoti ina maneno ${grp(words)}. Kama ukurasa mmoja unabeba maneno ${per}, itakuwa kurasa ngapi?`,
      `A report has ${grp(words)} words. At ${per} words a page, how many pages is it?`,
    ],
    intOpts(p, [Math.floor(words / 1000), Math.ceil(words / (per * 2)), p + 2]),
    [
      `${grp(words)} ÷ ${per} = ${num(words / per)} → kurasa ${p}.`,
      `${grp(words)} ÷ ${per} = ${num(words / per)} → ${p} pages.`,
    ],
  );
};

export const inchCm: Gen = (r) => {
  const inch = r.pick([0.5, 0.75, 1, 1.25, 1.5, 2, 8.27, 11.69, 8.5, 11]);
  const cm = inch * 2.54;
  return d(
    [`Margin au ukubwa wa ${inch} inch ni sm ngapi?`, `How many cm is ${inch} inch(es)?`],
    numeric(cm, [inch / 2.54, inch * 25.4, cm * 2], (x) => `${num(x)} cm`),
    [`1 inch = 2.54 cm → ${num(cm)} cm.`, `1 inch = 2.54 cm → ${num(cm)} cm.`],
  );
};

export const compression: Gen = (r) => {
  const before = r.pick([2, 4.5, 6, 8, 12, 15, 25, 40]);
  const pct = r.pick([30, 40, 50, 60, 70, 75, 80]);
  const after = before * (1 - pct / 100);
  return d(
    [
      `PDF la ${num(before)} MB limebanwa (compressed) kwa ${pct}%. Ukubwa mpya ni ngapi?`,
      `A ${num(before)} MB PDF is compressed by ${pct}%. What is the new size?`,
    ],
    numeric(after, [before * (pct / 100), before / pct, before - pct / 10], (x) => `${num(x)} MB`),
    [
      `${num(before)} × (1 − ${pct / 100}) = ${num(after)} MB.`,
      `${num(before)} × (1 − ${pct / 100}) = ${num(after)} MB.`,
    ],
  );
};

export const quotaLeft: Gen = (r) => {
  const total = r.pick([15, 30, 100, 200]);
  const used = [r.pick([1.2, 2.5, 4, 6.8]), r.pick([0.5, 1.5, 3.2]), r.pick([0.3, 0.8, 2.1])];
  const left = total - used.reduce((a, b) => a + b, 0);
  return d(
    [
      `Hifadhi ni GB ${total}. Drive inatumia ${used[0]} GB, Gmail ${used[1]} GB, Photos ${used[2]} GB. Imebaki GB ngapi?`,
      `Storage is ${total} GB. Drive uses ${used[0]} GB, Gmail ${used[1]} GB, Photos ${used[2]} GB. How much is left?`,
    ],
    numeric(
      left,
      [total - used[0]!, left + used[2]!, used.reduce((a, b) => a + b, 0)],
      (x) => `${num(x)} GB`,
    ),
    [
      `${total} − (${used.join(" + ")}) = ${num(left)} GB.`,
      `${total} − (${used.join(" + ")}) = ${num(left)} GB.`,
    ],
  );
};

export const tokenEstimate: Gen = (r) => {
  const words = r.pick([150, 300, 450, 600, 750, 1200, 1500, 3000]);
  const t = Math.round(words / 0.75);
  return d(
    [
      `Chukulia token 1 ≈ maneno 0.75 ya Kiingereza. Maandishi ya maneno ${grp(words)} ni takriban token ngapi?`,
      `Assume 1 token ≈ 0.75 English words. Roughly how many tokens is a ${grp(words)}-word text?`,
    ],
    intOpts(t, [Math.round(words * 0.75), words, t * 2]),
    [`${grp(words)} ÷ 0.75 ≈ ${grp(t)} tokens.`, `${grp(words)} ÷ 0.75 ≈ ${grp(t)} tokens.`],
  );
};

export const timeSaved: Gen = (r) => {
  const before = r.pick([30, 40, 45, 60, 90, 120]);
  const after = Math.round(before * r.pick([0.25, 0.3, 0.4, 0.5, 0.6]));
  const perWeek = r.pick([3, 5, 10]);
  const saved = ((before - after) * perWeek) / 60;
  return d(
    [
      `Kazi ilikuwa inachukua dakika ${before}; kwa zana ya AI sasa ni dakika ${after}. Ukiifanya mara ${perWeek} kwa wiki, unaokoa saa ngapi kwa wiki?`,
      `A task took ${before} minutes; with an AI tool it takes ${after}. Done ${perWeek} times a week, how many hours do you save weekly?`,
    ],
    numeric(
      saved,
      [(before - after) * perWeek, (before * perWeek) / 60, (after * perWeek) / 60],
      (x) => `${num(x)} h`,
    ),
    [
      `(${before} − ${after}) × ${perWeek} = ${(before - after) * perWeek} min = ${num(saved)} h.`,
      `(${before} − ${after}) × ${perWeek} = ${(before - after) * perWeek} min = ${num(saved)} h.`,
    ],
  );
};

export const experienceYears: Gen = (r) => {
  const n = r.int(2, 3);
  let y = r.int(2012, 2017);
  const jobs: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const len = r.int(1, 4);
    jobs.push([y, y + len]);
    y += len + r.int(0, 1);
  }
  const tot = jobs.reduce((a, [s, e]) => a + (e - s), 0);
  const list = jobs.map(([s, e]) => `${s}–${e}`).join(", ");
  return d(
    [
      `CV inaonyesha kazi za ${list}. Uzoefu wa jumla ni miaka mingapi?`,
      `A CV lists jobs from ${list}. How many years of experience in total?`,
    ],
    intOpts(tot, [jobs[jobs.length - 1]![1] - jobs[0]![0], tot + n]),
    [`Jumlisha kila kipindi: miaka ${tot}.`, `Add each period: ${tot} years.`],
  );
};
