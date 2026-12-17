/**
 * Generated practice question bank: every course gets 200+ distinct,
 * auto-checked questions built from computed (numeric) templates, key terms
 * and short scenarios. Deterministic per course, so the same course always
 * yields the same bank and the same keys, which lets us track what a learner
 * has already seen.
 */
import { factGens, finish, fixedGens, hash, Rng, type BankQuestion, type Gen } from "./core";
import { FACTS, SCENARIOS } from "./facts";
import * as N from "./numeric";

export type { BankQuestion } from "./core";

export const BANK_TARGET = 220;

type Plan = { facts?: string[]; scenarios?: string[]; gens: Gen[] };

const ELEC = [N.ohmI, N.ohmV, N.ohmR, N.powerVI, N.powerIR, N.series, N.parallel, N.divider];
const PY = [N.pyArith, N.pyString, N.pyList];
const SHEETS = [N.sheetFormula, N.sheetIf, N.sheetColumn, N.sheetRef];
const NET = [
  N.subnetHosts,
  N.subnetMask,
  N.subnetNetwork,
  N.prefixForHosts,
  N.decToBin,
  N.binToDec,
];

const PLANS: Record<string, Plan> = {
  // electronics in practice
  "introduction-to-electronics": {
    facts: ["electronics-basics"],
    gens: [...ELEC, N.unitConvert, N.ledResistor, N.colourToValue, N.currentFromPower],
  },
  "using-a-digital-multimeter": {
    facts: ["multimeter", "electronics-basics"],
    gens: [
      N.meterRange,
      N.ohmI,
      N.ohmV,
      N.ohmR,
      N.series,
      N.parallel,
      N.unitConvert,
      N.colourToValue,
      N.divider,
    ],
  },
  "breadboard-basic-circuit-building": {
    facts: ["breadboard"],
    gens: [
      N.series,
      N.parallel,
      N.ledResistor,
      N.divider,
      N.ohmI,
      N.ohmV,
      N.colourToValue,
      N.valueToColour,
      N.powerIR,
    ],
  },
  "basic-electronics-soldering": {
    facts: ["soldering", "components"],
    gens: [
      N.tempConvert,
      N.ohmI,
      N.powerVI,
      N.powerIR,
      N.colourToValue,
      N.capCode,
      N.unitConvert,
      N.series,
      N.regulatorHeat,
    ],
  },
  "electronic-components-identification-testing": {
    facts: ["components"],
    gens: [
      N.colourToValue,
      N.valueToColour,
      N.capCode,
      N.unitConvert,
      N.ledResistor,
      N.rcTime,
      N.ohmR,
      N.meterRange,
    ],
  },
  "basic-electronics-troubleshooting": {
    facts: ["troubleshooting"],
    gens: [...ELEC, N.ledResistor, N.meterRange, N.regulatorHeat],
  },
  // arduino & iot
  "arduino-for-beginners": {
    facts: ["arduino"],
    gens: [
      N.adcToVolts,
      N.voltsToAdc,
      N.pwmDuty,
      N.blinkFreq,
      N.millisMath,
      N.ledResistor,
      N.ultrasonic,
      N.servoPulse,
      N.ohmI,
    ],
  },
  "esp32-for-beginners": {
    facts: ["esp32", "arduino"],
    gens: [
      N.adcToVolts,
      N.pwmDuty,
      N.millisMath,
      N.iotData,
      N.blinkFreq,
      N.decToHex,
      N.ledResistor,
      N.downloadTime,
    ],
  },
  "sensors-actuators-basics": {
    facts: ["sensors"],
    gens: [
      N.ultrasonic,
      N.lm35,
      N.adcToVolts,
      N.voltsToAdc,
      N.servoPulse,
      N.pwmDuty,
      N.divider,
      N.currentFromPower,
    ],
  },
  "introduction-to-iot": {
    facts: ["iot", "sensors"],
    gens: [
      N.iotData,
      N.downloadTime,
      N.decToBin,
      N.decToHex,
      N.lm35,
      N.adcToVolts,
      N.batteryRuntime,
      N.millisMath,
    ],
  },
  // design & simulation
  "proteus-for-beginners": {
    facts: ["proteus", "schematics"],
    gens: [...ELEC, N.adcToVolts, N.blinkFreq, N.ledResistor],
  },
  "ltspice-for-beginners": {
    facts: ["ltspice"],
    gens: [
      N.spiceSuffix,
      N.rcTime,
      N.divider,
      N.series,
      N.parallel,
      N.ohmI,
      N.powerIR,
      N.unitConvert,
    ],
  },
  "introduction-to-pcb-design": {
    facts: ["pcb"],
    gens: [
      N.milToMm,
      N.inchCm,
      N.ohmI,
      N.powerIR,
      N.currentFromPower,
      N.colourToValue,
      N.capCode,
      N.unitConvert,
    ],
  },
  "reading-electronic-circuit-diagrams": {
    facts: ["schematics", "electronics-basics"],
    gens: [...ELEC, N.colourToValue, N.capCode],
  },
  // power & energy
  "dc-power-supply-basics": {
    facts: ["dc-power"],
    gens: [
      N.regulatorHeat,
      N.powerVI,
      N.ohmI,
      N.currentFromPower,
      N.rcTime,
      N.divider,
      N.unitConvert,
      N.fuseSize,
    ],
  },
  "solar-energy-fundamentals": {
    facts: ["solar", "batteries"],
    gens: [
      N.solarDaily,
      N.solarPanels,
      N.batteryBank,
      N.batteryRuntime,
      N.energyCost,
      N.currentFromPower,
      N.powerVI,
    ],
  },
  "batteries-charging-basics": {
    facts: ["batteries"],
    gens: [
      N.batteryRuntime,
      N.batteryPack,
      N.cRate,
      N.batteryBank,
      N.powerVI,
      N.currentFromPower,
      N.energyCost,
    ],
  },
  "basic-electrical-safety-wiring-awareness": {
    facts: ["safety"],
    gens: [N.fuseSize, N.currentFromPower, N.powerVI, N.energyCost, N.ohmI, N.ohmR],
  },
  // networking
  "wifi-router-configuration": {
    facts: ["wifi", "lan-networking"],
    gens: [
      N.wifiChannel,
      N.downloadTime,
      N.subnetHosts,
      N.subnetMask,
      N.subnetNetwork,
      N.passwordSpace,
      N.decToBin,
    ],
  },
  "basic-lan-networking": { facts: ["lan-networking"], gens: [...NET, N.downloadTime, N.decToHex] },
  "computer-networking-fundamentals": {
    facts: ["networking-fundamentals", "lan-networking"],
    gens: [...NET, N.downloadTime, N.decToHex],
  },
  "introduction-to-fiber-optics": {
    facts: ["fiber"],
    gens: [N.fiberLoss, N.downloadTime, N.subnetHosts, N.decToBin, N.unitConvert],
  },
  // computers & software
  "python-programming-for-beginners": { facts: ["python"], gens: [...PY, N.decToBin, N.binToDec] },
  "basic-computer-skills": {
    facts: ["computer-basics"],
    gens: [
      N.storageUnits,
      N.downloadTime,
      N.decToBin,
      N.binToDec,
      N.wordsToPages,
      N.endTime,
      N.sheetFormula,
    ],
  },
  "ai-tools-for-everyday-productivity": {
    facts: ["ai"],
    scenarios: ["ai"],
    gens: [N.tokenEstimate, N.timeSaved, N.wordsToPages, N.speakingTime, N.endTime, N.sheetFormula],
  },
  "internet-cybersecurity-awareness": {
    facts: ["cyber"],
    scenarios: ["cyber"],
    gens: [N.passwordSpace, N.downloadTime, N.storageUnits, N.decToBin, N.binToDec, N.dayCount],
  },
  // office
  "microsoft-excel-for-beginners": { facts: ["excel"], gens: [...SHEETS, N.profit, N.vat] },
  "microsoft-word-document-formatting": {
    facts: ["word"],
    gens: [N.wordsToPages, N.inchCm, N.speakingTime, N.endTime, N.dayCount, N.sheetFormula],
  },
  "powerpoint-presentation-skills": {
    facts: ["powerpoint"],
    scenarios: ["communication"],
    gens: [N.slideTiming, N.speakingTime, N.aspect, N.endTime, N.wordsToPages, N.printSize],
  },
  "google-workspace-essentials": {
    facts: ["google-workspace", "excel"],
    gens: [N.quotaLeft, ...SHEETS, N.endTime, N.dayCount],
  },
  "pdf-digital-document-management": {
    facts: ["pdf"],
    gens: [
      N.compression,
      N.storageUnits,
      N.wordsToPages,
      N.downloadTime,
      N.printSize,
      N.inchCm,
      N.dayCount,
    ],
  },
  // business
  "digital-marketing-basics": {
    facts: ["marketing"],
    gens: [N.ctr, N.conversion, N.cpc, N.roi, N.growth, N.engagement, N.vat],
  },
  "social-media-management": {
    facts: ["social-media", "marketing"],
    gens: [N.engagement, N.growth, N.ctr, N.aspect, N.endTime, N.dayCount, N.cpc],
  },
  "basic-bookkeeping-with-excel": {
    facts: ["bookkeeping", "excel"],
    gens: [N.profit, N.vat, N.accountingEq, ...SHEETS],
  },
  "introduction-to-freelancing": {
    facts: ["freelancing"],
    scenarios: ["freelancing"],
    gens: [N.freelanceFee, N.dayCount, N.profit, N.vat, N.endTime, N.growth],
  },
  // creative
  "canva-for-beginners": {
    facts: ["canva", "graphic-design"],
    gens: [N.aspect, N.printSize, N.hexColour, N.complementary, N.megapixels, N.inchCm],
  },
  "graphic-design-fundamentals": {
    facts: ["graphic-design"],
    gens: [N.hexColour, N.complementary, N.printSize, N.aspect, N.megapixels, N.decToHex],
  },
  "video-editing-with-capcut": {
    facts: ["video-editing"],
    gens: [N.frames, N.videoSize, N.speedChange, N.timelineSum, N.aspect, N.storageUnits],
  },
  "smartphone-photography": {
    facts: ["photography"],
    gens: [N.megapixels, N.shutterStops, N.aspect, N.storageUnits, N.printSize],
  },
  // personal & professional
  "effective-communication-skills": {
    facts: ["communication"],
    scenarios: ["communication"],
    gens: [N.speakingTime, N.slideTiming, N.endTime, N.wordsToPages, N.dayCount],
  },
  "cv-writing-job-application-skills": {
    facts: ["cv"],
    scenarios: ["cv"],
    gens: [N.experienceYears, N.dayCount, N.wordsToPages, N.endTime, N.speakingTime],
  },
  "time-management-productivity": {
    facts: ["time-management"],
    scenarios: ["time-management"],
    gens: [N.pomodoro, N.endTime, N.dayCount, N.timeSaved, N.speakingTime],
  },
};

/** Plans for courses added later, chosen by their category. */
const BY_CATEGORY: Record<string, Plan> = {
  "electronics-practical": PLANS["introduction-to-electronics"]!,
  "arduino-iot": PLANS["arduino-for-beginners"]!,
  "design-simulation": PLANS["reading-electronic-circuit-diagrams"]!,
  "power-energy": PLANS["solar-energy-fundamentals"]!,
  "networking-telecom": PLANS["computer-networking-fundamentals"]!,
  "technology-computer": PLANS["basic-computer-skills"]!,
  "digital-office": PLANS["microsoft-excel-for-beginners"]!,
  "business-online": PLANS["digital-marketing-basics"]!,
  "creative-design": PLANS["graphic-design-fundamentals"]!,
  "personal-professional": PLANS["time-management-productivity"]!,
};

export function hasBank(slug: string, category?: string | null) {
  return Boolean(PLANS[slug] ?? (category ? BY_CATEGORY[category] : undefined));
}

const cache = new Map<string, BankQuestion[]>();

export function buildBank(
  slug: string,
  category?: string | null,
  target = BANK_TARGET,
): BankQuestion[] {
  const cacheKey = `${slug}|${target}`;
  const hit = cache.get(cacheKey);
  if (hit) return hit;
  const plan = PLANS[slug] ?? (category ? BY_CATEGORY[category] : undefined);
  if (!plan) return [];
  const gens: Gen[] = [
    ...(plan.facts ?? []).flatMap((k) => factGens(FACTS[k] ?? [])),
    ...(plan.scenarios ?? []).flatMap((k) => fixedGens(SCENARIOS[k] ?? [])),
  ];
  const fixedCount = gens.length;
  gens.push(...plan.gens);
  const r = new Rng(hash(slug));
  const out: BankQuestion[] = [];
  const seen = new Set<string>();
  // fixed questions once each, then cycle through the computed templates
  for (let i = 0; out.length < target && i < fixedCount + 8000; i++) {
    const g =
      i < fixedCount
        ? gens[i]!
        : gens[fixedCount + ((i - fixedCount) % (gens.length - fixedCount))]!;
    const draft = g(r);
    if (!draft || seen.has(draft.q[0])) continue;
    const q = finish(draft, `g:${slug}:${hash(draft.q[0]).toString(36)}`, r);
    if (!q) continue;
    seen.add(draft.q[0]);
    out.push(q);
  }
  cache.set(cacheKey, out);
  return out;
}

export const PLANNED_COURSES = Object.keys(PLANS);
