import {
  calcLab,
  chapter,
  deep,
  E,
  lesson,
  matchLab,
  orderLab,
  Q,
  TABLE,
  UL,
} from "@/lib/learn/en";
import type { LearnCourse } from "@/lib/learn/types";

type D = Parameters<typeof deep>[0];
type QQ = ReturnType<typeof Q>;
type LabT = Parameters<typeof lesson>[6];
type B = Parameters<typeof lesson>[4][number];
const L = (
  id: string,
  title: string,
  min: number,
  intro: string,
  key: B[],
  d: D,
  quiz: QQ[],
  lab: LabT,
) => lesson(id, title, min, intro, [...key, ...deep(d)], quiz, lab);

export const course: LearnCourse = {
  slug: "batteries-charging-basics",
  app: "batteries",
  title: E("Batteries & Charging Basics"),
  tagline: E(
    "Understand, choose, charge, test and maintain batteries: chemistries, capacity and energy, C-rates, lead-acid, Li-ion and LiFePO4, BMS, charging stages, solar charging, battery banks, safety, recycling and real projects, with a calculation lab in every lesson.",
  ),
  chapters: [
    chapter("Battery fundamentals", "beginner", [
      L(
        "bt-what",
        "How batteries work",
        8,
        "A battery stores energy chemically and releases it as DC electricity through reactions between electrodes and an electrolyte.",
        [
          TABLE(
            ["Part", "Role"],
            ["Anode (−)", "Releases electrons during discharge"],
            ["Cathode (+)", "Accepts electrons"],
            ["Electrolyte", "Moves ions between electrodes"],
            ["Separator", "Prevents internal short circuit"],
            ["Case/terminals", "Protection and connections"],
          ),
        ],
        {
          about: [
            "Primary batteries (alkaline) are single-use; secondary batteries (Li-ion, lead-acid, NiMH) are rechargeable.",
            "Cells are combined into batteries: a 12 V lead-acid battery has 6 cells of ~2.1 V; a 12.8 V LiFePO4 battery has 4 cells of 3.2 V.",
            "Battery behaviour depends on chemistry, temperature, age, charge state and current.",
          ],
          steps: [
            "Identify battery type.",
            "Read voltage and capacity labels.",
            "Count cells if visible.",
            "Note rechargeable or not.",
            "Check condition (swelling, leaks).",
          ],
          example:
            "A motorcycle battery, a phone battery and a solar battery all store energy, but each chemistry suits different jobs: starting power, compact energy, or deep cycling.",
          mistakes: [
            "Recharging primary batteries.",
            "Confusing cells with batteries.",
            "Ignoring condition signs.",
          ],
          practice: [
            "List batteries in your home and their types.",
            "Calculate cells in a 24 V lead-acid bank.",
            "Identify primary vs rechargeable.",
          ],
        },
        [
          Q(
            "Rechargeable batteries are called…",
            ["Secondary", "Primary", "Tertiary", "Disposable"],
            0,
            "Rechargeable.",
          ),
          Q(
            "A 12 V lead-acid battery has…",
            ["6 cells", "12 cells", "3 cells", "1 cell"],
            0,
            "~2 V each.",
          ),
          Q(
            "The separator prevents…",
            ["Internal short circuits", "Charging", "Cooling", "Labelling"],
            0,
            "Safety.",
          ),
        ],
        calcLab(
          "Cells and voltages.",
          [
            { label: "Lead-acid cells for 24 V nominal", answer: 12, tol: 0, unit: "cells" },
            { label: "LiFePO4 (3.2 V) cells for 12.8 V", answer: 4, tol: 0, unit: "cells" },
            { label: "Li-ion (3.7 V) 3 in series: nominal V", answer: 11.1, tol: 0, unit: "V" },
          ],
          "24/2; 12.8/3.2; 3 × 3.7.",
        ),
      ),
      L(
        "bt-capacity",
        "Voltage, capacity and energy",
        9,
        "Capacity (Ah) tells how much charge a battery holds; energy (Wh) combines capacity and voltage.",
        [
          UL(
            "Energy (Wh) = Voltage (V) × Capacity (Ah).",
            "mAh ÷ 1000 = Ah.",
            "Runtime (h) ≈ usable Wh ÷ load W.",
            "Capacity depends on discharge rate and temperature.",
            "Usable capacity is limited by depth of discharge.",
            "Compare batteries by Wh, not just Ah.",
          ),
        ],
        {
          about: [
            "A 20,000 mAh power bank at 3.7 V stores 74 Wh internally; at 5 V output with ~85% efficiency it gives ~12,500 mAh at 5 V.",
            "Comparing a 12 V 100 Ah (1,200 Wh) and 24 V 50 Ah (1,200 Wh): same energy.",
            "Lead-acid capacity is often rated at a 20-hour rate (C20); faster discharge gives less capacity.",
          ],
          steps: [
            "Read V and Ah.",
            "Calculate Wh.",
            "Apply DoD and efficiency.",
            "Divide by load.",
            "Compare options by Wh.",
          ],
          example:
            "A 12 V 100 Ah LiFePO4 (1,280 Wh, 90% usable) powers a 60 W fridge-average load for about 19 hours.",
          mistakes: [
            "Comparing Ah across different voltages.",
            "Ignoring DoD.",
            "Believing power bank mAh at 5 V.",
          ],
          practice: [
            "Calculate Wh for 3 batteries.",
            "Estimate runtime for a TV.",
            "Check your power bank's Wh.",
          ],
        },
        [
          Q("Energy formula?", ["V × Ah", "V + Ah", "Ah ÷ V", "W × V"], 0, "Wh."),
          Q(
            "12 V 100 Ah vs 24 V 50 Ah energy?",
            ["Same (1,200 Wh)", "12 V more", "24 V more", "Unknown"],
            0,
            "Equal.",
          ),
          Q("Compare batteries by…", ["Wh", "Colour", "Ah only", "Weight only"], 0, "Energy."),
        ],
        calcLab(
          "Capacity and runtime.",
          [
            { label: "Power bank 20,000 mAh at 3.7 V: Wh", answer: 74, tol: 0, unit: "Wh" },
            { label: "12.8 V 100 Ah LiFePO4: Wh", answer: 1280, tol: 0, unit: "Wh" },
            { label: "Runtime for 60 W with 90% usable (h)", answer: 19.2, tol: 0, unit: "h" },
          ],
          "20 × 3.7; 12.8 × 100; 1280 × 0.9 / 60.",
        ),
      ),
      L(
        "bt-crate",
        "C-rate, power and internal resistance",
        9,
        "C-rate expresses charge or discharge current relative to capacity.",
        [
          UL(
            "1C = current that discharges capacity in 1 hour (100 Ah → 100 A).",
            "0.5C = 50 A for 100 Ah; 0.2C = 20 A.",
            "High C-rates cause heat and voltage sag.",
            "Internal resistance (mΩ) increases with age and cold.",
            "Voltage sag = current × internal resistance.",
            "Power batteries (drones) vs energy batteries (solar).",
          ),
        ],
        {
          about: [
            "Lead-acid prefers slow discharge (0.05–0.2C); LiFePO4 handles 0.5–1C continuously; power Li-ion cells handle 10C+.",
            "Charging C-rate: lead-acid ~0.1–0.2C; LiFePO4 typically up to 0.5C (check datasheet).",
            "Rising internal resistance is a key sign of ageing; measure with battery testers.",
          ],
          steps: [
            "Find capacity.",
            "Calculate C-rate for load.",
            "Check datasheet limits.",
            "Estimate sag.",
            "Choose battery type.",
          ],
          example:
            "A 1,500 W inverter on a 12 V 100 Ah lead-acid battery draws ~140 A (1.4C), causing large voltage sag and short life. A 24 V LiFePO4 bank handles it better.",
          mistakes: [
            "High C-rates on lead-acid.",
            "Ignoring internal resistance.",
            "Fast-charging beyond spec.",
          ],
          practice: [
            "Calculate C-rates for 3 loads.",
            "Estimate voltage sag.",
            "Read C-rate limits in a datasheet.",
          ],
        },
        [
          Q("1C for a 50 Ah battery?", ["50 A", "5 A", "500 A", "0.5 A"], 0, "Capacity in 1 h."),
          Q(
            "Internal resistance rises with…",
            ["Age and cold", "Colour", "New batteries", "Nothing"],
            0,
            "Ageing.",
          ),
          Q(
            "Lead-acid prefers…",
            ["Slow discharge rates", "10C bursts", "Short circuits", "No charging"],
            0,
            "Chemistry.",
          ),
        ],
        calcLab(
          "C-rate and sag.",
          [
            { label: "1,500 W at 12 V: current (A)", answer: 125, tol: 0, unit: "A" },
            { label: "C-rate on 100 Ah battery", answer: 1.25, tol: 0, unit: "C" },
            { label: "Sag with 20 mΩ internal resistance (V)", answer: 2.5, tol: 0, unit: "V" },
          ],
          "1500/12; 125/100; 125 × 0.02.",
        ),
      ),
      L(
        "bt-chemistries",
        "Battery chemistries compared",
        10,
        "Each chemistry has strengths, weaknesses and suitable uses.",
        [
          TABLE(
            ["Chemistry", "Cell V", "Energy density", "Cycle life", "Uses"],
            ["Lead-acid (flooded/AGM/gel)", "2.0", "Low", "300–1,500", "Cars, UPS, solar (budget)"],
            ["NiMH", "1.2", "Medium", "500–1,000", "AA rechargeables, toys"],
            [
              "Li-ion (NMC/NCA)",
              "3.6–3.7",
              "High",
              "500–1,500",
              "Phones, laptops, EVs, power banks",
            ],
            ["LiFePO4 (LFP)", "3.2", "Medium–high", "3,000–6,000+", "Solar, e-bikes, backup"],
            ["Alkaline", "1.5", "Medium", "Single use", "Remotes, clocks"],
          ),
        ],
        {
          about: [
            "LiFePO4 is safer (thermally stable), longer-lasting and increasingly popular for solar and backup systems.",
            "NMC Li-ion has higher energy density (lighter) but more fire risk if abused.",
            "Lead-acid is cheap upfront and recyclable but heavy and has short cycle life when deeply discharged.",
          ],
          steps: [
            "Define requirements (weight, cost, cycles, safety).",
            "Compare chemistries.",
            "Check temperature conditions.",
            "Calculate lifetime cost.",
            "Choose.",
          ],
          example:
            "An e-bike maker in Arusha switches from lead-acid to LiFePO4: the bike is 12 kg lighter and batteries last 5 years instead of 18 months.",
          mistakes: [
            "Choosing by upfront cost only.",
            "Using NMC where safety is critical without good BMS.",
            "Ignoring temperature.",
          ],
          practice: [
            "Compare 3 chemistries for a solar system.",
            "Calculate cost per cycle.",
            "Find LiFePO4 cell voltage limits.",
          ],
        },
        [
          Q(
            "Safest common lithium chemistry for solar?",
            ["LiFePO4", "NMC", "LiPo pouch", "Lithium metal"],
            0,
            "Thermal stability.",
          ),
          Q("LiFePO4 nominal cell voltage?", ["3.2 V", "3.7 V", "2.0 V", "1.2 V"], 0, "LFP."),
          Q(
            "Highest energy density?",
            ["Li-ion NMC/NCA", "Lead-acid", "NiMH", "Alkaline"],
            0,
            "Lightweight.",
          ),
        ],
        calcLab(
          "Cost per cycle.",
          [
            {
              label: "Lead-acid TSh 600,000, 500 cycles: per cycle",
              answer: 1200,
              tol: 0,
              unit: "TSh",
            },
            {
              label: "LiFePO4 TSh 1,800,000, 4,000 cycles: per cycle",
              answer: 450,
              tol: 0,
              unit: "TSh",
            },
            {
              label: "Ratio lead-acid/LiFePO4 cost per cycle",
              answer: 2.667,
              tol: 0.003,
              unit: "×",
            },
          ],
          "600k/500; 1.8M/4000; 1200/450.",
        ),
      ),
      L(
        "bt-lead-acid",
        "Lead-acid batteries in detail",
        9,
        "Lead-acid batteries remain common in cars, UPS and budget solar systems.",
        [
          TABLE(
            ["Type", "Maintenance", "Notes"],
            ["Flooded (wet)", "Top up distilled water", "Cheapest, needs ventilation"],
            ["AGM (sealed)", "Maintenance-free", "Good for UPS/solar, sensitive to overcharge"],
            ["Gel", "Maintenance-free", "Tolerates deep discharge better, slow charging"],
            ["Starting (SLI)", "Varies", "High burst current, poor deep cycling"],
            ["Deep cycle", "Varies", "Thicker plates for solar/backup"],
          ),
        ],
        {
          about: [
            "State of charge by resting voltage (12 V battery): 12.7 V ≈ 100%, 12.4 V ≈ 75%, 12.2 V ≈ 50%, 12.0 V ≈ 25%, 11.8 V ≈ 0% (approx.).",
            "Sulphation from leaving batteries discharged permanently reduces capacity. Recharge promptly.",
            "Heat halves life roughly every 8–10 °C above 25 °C; keep batteries in shaded, ventilated places.",
          ],
          steps: [
            "Identify type.",
            "Measure resting voltage.",
            "Check water (flooded).",
            "Clean terminals.",
            "Charge correctly.",
          ],
          example:
            "A UPS battery left discharged after a long outage loses half its capacity within a month due to sulphation.",
          mistakes: [
            "Leaving discharged.",
            "Using tap water.",
            "Installing in hot enclosed spaces.",
          ],
          practice: [
            "Estimate SoC from voltage.",
            "Check water levels safely.",
            "Clean corroded terminals.",
          ],
        },
        [
          Q("Resting 12.4 V lead-acid ≈", ["75% charged", "100%", "25%", "0%"], 0, "SoC table."),
          Q(
            "Flooded batteries are topped up with…",
            ["Distilled water", "Tap water", "Acid only", "Oil"],
            0,
            "Pure water.",
          ),
          Q(
            "Sulphation is caused by…",
            ["Leaving batteries discharged", "Full charge", "Cold storage", "Cleaning"],
            0,
            "Neglect.",
          ),
        ],
        calcLab(
          "Lead-acid SoC (linear approx. 11.8 V = 0%, 12.7 V = 100%).",
          [
            { label: "SoC at 12.25 V (%)", answer: 50, tol: 0, unit: "%" },
            { label: "Usable Ah from 200 Ah at 50% DoD", answer: 100, tol: 0, unit: "Ah" },
            {
              label: "Life at 35 °C if life halves per 10 °C above 25 °C (from 5 years)",
              answer: 2.5,
              tol: 0,
              unit: "years",
            },
          ],
          "(12.25 − 11.8)/0.9; 200 × 0.5; 5/2.",
        ),
      ),
      L(
        "bt-lithium",
        "Lithium-ion and LiFePO4 batteries",
        10,
        "Lithium batteries power modern devices and solar systems but need protection.",
        [
          TABLE(
            ["Parameter", "Li-ion (NMC)", "LiFePO4"],
            ["Nominal cell V", "3.6–3.7 V", "3.2 V"],
            ["Full charge", "4.2 V", "3.6–3.65 V"],
            ["Cut-off", "~2.5–3.0 V", "~2.5 V"],
            ["Storage", "~40–60% at cool temp", "~50%"],
            ["Charging below 0 °C", "Not allowed", "Not allowed"],
          ),
        ],
        {
          about: [
            "Lithium batteries must never be overcharged, over-discharged, shorted or punctured. A BMS (battery management system) protects them.",
            "LiFePO4 has a flat voltage curve: voltage changes little between 20–80% SoC, so voltage alone is a poor SoC indicator; use coulomb counting (shunt monitors).",
            "Swollen lithium batteries are dangerous: stop using, store safely in a non-flammable place and dispose properly.",
          ],
          steps: [
            "Identify chemistry.",
            "Check voltage limits.",
            "Ensure BMS.",
            "Use correct charger.",
            "Store at partial charge.",
          ],
          example:
            "A solar shop owner replaces 2 lead-acid batteries with one 12.8 V 200 Ah LiFePO4. The battery monitor shows real SoC using a shunt, and capacity is nearly double usable energy.",
          mistakes: [
            "Using lead-acid chargers on lithium without correct profile.",
            "No BMS.",
            "Judging LiFePO4 SoC by voltage alone.",
          ],
          practice: [
            "Compare voltage limits.",
            "Find BMS specs for a pack.",
            "Plan storage of spare lithium cells.",
          ],
        },
        [
          Q("Li-ion full charge voltage?", ["4.2 V", "3.2 V", "2.5 V", "5 V"], 0, "Max."),
          Q(
            "LiFePO4 SoC by voltage is…",
            ["Difficult (flat curve)", "Very accurate", "Impossible to measure", "Linear"],
            0,
            "Use coulomb counting.",
          ),
          Q(
            "Charging lithium below 0 °C…",
            ["Is not allowed", "Is best", "Is faster", "Is required"],
            0,
            "Lithium plating.",
          ),
        ],
        calcLab(
          "Lithium pack voltages.",
          [
            { label: "4S LiFePO4 full charge (3.65 V/cell)", answer: 14.6, tol: 0, unit: "V" },
            { label: "3S Li-ion full charge", answer: 12.6, tol: 0, unit: "V" },
            { label: "16S LiFePO4 nominal (48 V class)", answer: 51.2, tol: 0, unit: "V" },
          ],
          "4 × 3.65; 3 × 4.2; 16 × 3.2.",
        ),
      ),
      L(
        "bt-small",
        "Small batteries: AA, coin cells and 18650s",
        8,
        "Small batteries power remotes, clocks, sensors and many projects.",
        [
          TABLE(
            ["Battery", "Voltage", "Notes"],
            ["AA/AAA alkaline", "1.5 V", "Single use; good for low drain"],
            ["AA NiMH (Eneloop)", "1.2 V", "Rechargeable, low self-discharge"],
            ["CR2032 coin cell", "3 V", "RTC, small sensors; low current"],
            ["18650 Li-ion", "3.6–3.7 V", "2,000–3,500 mAh; protected/unprotected"],
            ["9 V alkaline", "9 V", "Low capacity (~500 mAh)"],
          ),
        ],
        {
          about: [
            "Fake 18650 cells claiming 9,900 mAh are common; real cells max out around 3,500 mAh. Buy from trusted sellers.",
            "Coin cells can't supply high currents (Wi-Fi bursts) and must be kept away from children (swallowing hazard).",
            "NiMH 1.2 V cells work in most 1.5 V devices; low self-discharge types hold charge for months.",
          ],
          steps: [
            "Choose type for device current.",
            "Check genuine capacity.",
            "Use correct charger.",
            "Store safely.",
            "Recycle used cells.",
          ],
          example:
            "A student's ESP32 project fails on a CR2032 because Wi-Fi bursts exceed the cell's capability; switching to an 18650 fixes it.",
          mistakes: [
            "Trusting fake capacity labels.",
            "Coin cells for high-current devices.",
            "Mixing old and new cells.",
          ],
          practice: [
            "Calculate runtime of a sensor on AA cells.",
            "Identify protected vs unprotected 18650s.",
            "Compare NiMH vs alkaline costs.",
          ],
        },
        [
          Q(
            "Realistic max 18650 capacity?",
            ["~3,500 mAh", "9,900 mAh", "20,000 mAh", "500 mAh"],
            0,
            "Fakes common.",
          ),
          Q("CR2032 voltage?", ["3 V", "1.5 V", "9 V", "12 V"], 0, "Coin cell."),
          Q(
            "Coin cells are unsuitable for…",
            ["High-current Wi-Fi bursts", "RTC backup", "Watches", "Small sensors"],
            0,
            "Low current.",
          ),
        ],
        calcLab(
          "Small battery runtime.",
          [
            { label: "2 × AA (2,500 mAh) at 25 mA: hours", answer: 100, tol: 0, unit: "h" },
            { label: "CR2032 220 mAh at 0.01 mA average: hours", answer: 22000, tol: 0, unit: "h" },
            { label: "That in years (÷ 8,760)", answer: 2.511, tol: 0.003, unit: "years" },
          ],
          "2500/25 (series keeps mAh); 220/0.01; /8760.",
        ),
      ),
      L(
        "bt-supercaps",
        "Supercapacitors",
        7,
        "Supercapacitors store less energy than batteries but charge and discharge extremely fast with very long life.",
        [
          TABLE(
            ["", "Supercapacitor", "Li-ion battery"],
            ["Energy density", "Low", "High"],
            ["Power density", "Very high", "Medium"],
            ["Cycle life", "100,000–1,000,000", "500–6,000"],
            ["Charge time", "Seconds", "Hours"],
            ["Voltage", "~2.7 V per cell, drops linearly", "Fairly flat"],
          ),
        ],
        {
          about: [
            "Energy: E = ½ C V². A 100 F, 2.7 V supercap stores about 365 J (≈0.1 Wh), tiny compared to an 18650 (~10 Wh).",
            "Uses: RTC backup, buffering power bursts (radios), regenerative braking, solar-powered sensors with many daily cycles.",
            "Series supercaps need balancing; their voltage falls as they discharge, so a boost converter may be needed.",
          ],
          steps: [
            "Calculate energy needed.",
            "Calculate capacitance.",
            "Plan voltage range.",
            "Add balancing/protection.",
            "Test charge/discharge.",
          ],
          example:
            "A LoRa sensor uses a 10 F supercap charged by a tiny solar cell to transmit every 15 minutes without batteries that degrade.",
          mistakes: [
            "Expecting battery-like energy.",
            "Ignoring voltage drop.",
            "No balancing in series.",
          ],
          practice: [
            "Calculate energy of a 10 F, 5 V supercap.",
            "Compare with a coin cell.",
            "Design a supercap backup for an RTC.",
          ],
        },
        [
          Q(
            "Supercapacitors excel at…",
            [
              "High power and many cycles",
              "High energy density",
              "Long-term storage",
              "Low cost per Wh",
            ],
            0,
            "Power.",
          ),
          Q("Energy formula for capacitors?", ["½ C V²", "C × V", "V/C", "C²V"], 0, "Energy."),
          Q(
            "Supercap voltage during discharge…",
            ["Drops linearly", "Stays flat", "Increases", "Is zero"],
            0,
            "Capacitor behaviour.",
          ),
        ],
        calcLab(
          "Supercapacitor energy.",
          [
            { label: "100 F at 2.7 V: energy (J)", answer: 364.5, tol: 0.001, unit: "J" },
            { label: "In Wh (÷ 3600)", answer: 0.1013, tol: 0.003, unit: "Wh" },
            { label: "10 F at 5 V: energy (J)", answer: 125, tol: 0, unit: "J" },
          ],
          "0.5 × 100 × 2.7²; /3600; 0.5 × 10 × 25.",
        ),
      ),
    ]),
    chapter("Charging and management", "intermediate", [
      L(
        "bt-charging-stages",
        "Charging stages: bulk, absorption, float",
        10,
        "Correct charging maximises battery life. Most chargers use stages.",
        [
          TABLE(
            ["Stage", "What happens", "Lead-acid 12 V example"],
            ["Bulk (CC)", "Max current until voltage target", "Up to ~14.4 V"],
            ["Absorption (CV)", "Hold voltage, current tapers", "14.4 V for 1–3 h"],
            ["Float", "Lower maintenance voltage", "13.5–13.8 V"],
            [
              "Equalisation (flooded only)",
              "Controlled overcharge to balance cells",
              "~15 V occasionally",
            ],
          ),
        ],
        {
          about: [
            "Lithium uses CC/CV: constant current to the target voltage, then constant voltage until current drops; usually no float needed (or a low float).",
            "Temperature compensation: lead-acid charging voltage should decrease in hot conditions (about −3 to −5 mV/°C/cell).",
            "Wrong settings cause undercharging (sulphation) or overcharging (gassing, drying, swelling).",
          ],
          steps: [
            "Identify battery chemistry.",
            "Find charging voltages from datasheet.",
            "Configure charger/controller.",
            "Enable temperature compensation if available.",
            "Monitor first cycles.",
          ],
          example:
            'A solar controller left on "flooded" settings overcharges AGM batteries, causing swelling. Switching to AGM settings (14.4 V absorption, 13.6 V float) solves it.',
          mistakes: [
            "Wrong battery type setting.",
            "No temperature compensation in hot climates.",
            "Equalising sealed batteries.",
          ],
          practice: [
            "Find charging voltages for AGM and LiFePO4.",
            "Configure a controller.",
            "Explain CC/CV.",
          ],
        },
        [
          Q(
            "Absorption stage holds…",
            ["Constant voltage while current tapers", "Constant current", "Zero voltage", "Random"],
            0,
            "CV.",
          ),
          Q(
            "Equalisation is for…",
            ["Flooded lead-acid only", "Lithium", "AGM always", "Alkaline"],
            0,
            "Balancing.",
          ),
          Q(
            "In hot climates lead-acid charge voltage should…",
            ["Decrease slightly", "Increase", "Stay fixed always", "Be doubled"],
            0,
            "Compensation.",
          ),
        ],
        calcLab(
          "Charging calculations.",
          [
            { label: "100 Ah lead-acid at 0.1C: bulk current (A)", answer: 10, tol: 0, unit: "A" },
            {
              label: "Bulk time to replace 50 Ah at 10 A, 85% efficiency (h)",
              answer: 5.882,
              tol: 0.003,
              unit: "h",
            },
            {
              label: "Temp compensation at 35 °C: −4 mV/°C/cell × 6 cells × 10 °C (V)",
              answer: -0.24,
              tol: 0.001,
              unit: "V",
            },
          ],
          "0.1 × 100; 50/(10 × 0.85); −0.004 × 6 × 10.",
        ),
      ),
      L(
        "bt-chargers",
        "Chargers and charge controllers",
        9,
        "The right charger matches battery chemistry, voltage and size.",
        [
          UL(
            "Lead-acid chargers with multi-stage profiles.",
            "Lithium chargers (CC/CV with correct voltage).",
            "TP4056 modules for single Li-ion cells (with protection).",
            "Smart chargers with battery type selection.",
            "Solar charge controllers (PWM/MPPT) with chemistry settings.",
            "DC-DC chargers for vehicles.",
          ),
        ],
        {
          about: [
            "Charger current: typically 10–20% of Ah for lead-acid; up to 50% for LiFePO4 (check datasheet).",
            "TP4056 charges at up to 1 A (set by resistor); versions with DW01 protection prevent over-discharge and short circuits.",
            "Never charge lithium with chargers lacking proper voltage cut-off.",
          ],
          steps: [
            "Match chemistry.",
            "Match voltage.",
            "Choose current.",
            "Check safety features.",
            "Monitor charging.",
          ],
          example:
            "A drone pilot uses a balance charger for LiPo packs, keeping each cell within 0.01 V; pack life doubles compared with unbalanced charging.",
          mistakes: [
            "Car chargers for lithium.",
            "Excessive charging current.",
            "Unattended charging of damaged packs.",
          ],
          practice: [
            "Choose chargers for 3 batteries.",
            "Set a smart charger profile.",
            "Wire a TP4056 module.",
          ],
        },
        [
          Q(
            "TP4056 charges…",
            ["Single Li-ion cells", "12 V lead-acid", "48 V packs", "AA alkaline"],
            0,
            "1S lithium.",
          ),
          Q(
            "Lead-acid charging current typically…",
            ["10–20% of Ah", "200% of Ah", "1%", "Unlimited"],
            0,
            "Gentle.",
          ),
          Q(
            "Balance chargers keep…",
            ["Each cell at equal voltage", "Batteries cold", "Panels clean", "Nothing"],
            0,
            "Cell balance.",
          ),
        ],
        matchLab(
          "Match battery to charger.",
          ["TP4056 module", "Multi-stage lead-acid charger", "LiFePO4 smart charger"],
          [
            ["Single 18650 cell", "TP4056 module"],
            ["12 V AGM UPS battery", "Multi-stage lead-acid charger"],
            ["12.8 V LFP solar battery", "LiFePO4 smart charger"],
            ["Li-ion cell in a DIY torch", "TP4056 module"],
            ["Car battery maintenance", "Multi-stage lead-acid charger"],
            ["LFP e-bike pack (12.8 V version)", "LiFePO4 smart charger"],
          ],
          "Chemistry and voltage must match.",
        ),
      ),
      L(
        "bt-bms",
        "Battery management systems (BMS)",
        9,
        "A BMS protects lithium packs and keeps cells balanced.",
        [
          UL(
            "Over-voltage protection (charging).",
            "Under-voltage protection (discharging).",
            "Over-current and short-circuit protection.",
            "Temperature protection.",
            "Cell balancing (passive or active).",
            "Communication (Bluetooth, CAN, RS485) in smart BMS.",
          ),
        ],
        {
          about: [
            "BMS current rating must exceed maximum load and charge current (e.g. 100 A BMS for a 1,200 W inverter on 12 V).",
            "Passive balancing bleeds energy from high cells during charging; active balancing moves energy between cells.",
            "Smart BMS with Bluetooth apps show cell voltages, temperature and cycles, which helps diagnose weak cells.",
          ],
          steps: [
            "Determine pack configuration.",
            "Choose BMS for cell count and current.",
            "Wire balance leads in correct order.",
            "Test protection.",
            "Monitor cells.",
          ],
          example:
            "A DIY 4S LiFePO4 pack's BMS app shows one cell rising to 3.65 V early; balancing over a few cycles evens the cells and increases usable capacity.",
          mistakes: [
            "Undersized BMS.",
            "Wrong balance lead order (damage).",
            "No temperature sensor.",
          ],
          practice: [
            "Choose a BMS for 12.8 V 200 Ah.",
            "Read cell voltages in an app.",
            "Plan balance wiring order.",
          ],
        },
        [
          Q(
            "BMS protects against…",
            ["Over/under-voltage, over-current, temperature", "Rain only", "Theft", "Sunlight"],
            0,
            "Protection.",
          ),
          Q(
            "Passive balancing…",
            ["Bleeds energy from high cells", "Adds energy from panels", "Swaps cells", "Nothing"],
            0,
            "Resistive.",
          ),
          Q(
            "BMS current rating must exceed…",
            ["Max load and charge current", "Battery Wh", "Panel watts", "Nothing"],
            0,
            "Sizing.",
          ),
        ],
        calcLab(
          "BMS sizing.",
          [
            {
              label: "1,200 W inverter at 12.8 V, 90% eff: battery current (A)",
              answer: 104.2,
              tol: 0.003,
              unit: "A",
            },
            { label: "With 1.25 margin: BMS rating (A)", answer: 130.2, tol: 0.003, unit: "A" },
            { label: "Cells for a 24 V LFP pack (8S): count", answer: 8, tol: 0, unit: "cells" },
          ],
          "1200/(12.8 × 0.9); × 1.25; 25.6/3.2.",
        ),
      ),
      L(
        "bt-solar-charging",
        "Solar charging of batteries",
        9,
        "Solar systems must deliver enough energy and the right charging profile.",
        [
          UL(
            "Controller settings matched to chemistry.",
            "Array sized to recharge battery daily plus loads.",
            "Recharge after cloudy days needs extra margin.",
            "Low-voltage disconnect (LVD) protects battery from deep discharge.",
            "Temperature sensor for lead-acid compensation.",
            "Monitor SoC with shunt monitors.",
          ),
        ],
        {
          about: [
            "Lead-acid batteries need full charge regularly (absorption time); chronic undercharging in solar systems causes sulphation.",
            "LVD settings: lead-acid ~11.5–11.8 V (12 V system) to avoid damage; lithium BMS has its own cut-off.",
            "Shunt-based monitors (e.g. Victron SmartShunt-type) give accurate SoC for all chemistries.",
          ],
          steps: [
            "Configure controller.",
            "Set LVD.",
            "Size array for recovery.",
            "Install monitor.",
            "Review weekly SoC.",
          ],
          example:
            "A clinic system kept batteries at 70% SoC for months due to an undersized array; adding 2 panels allows full daily charge and battery life improves.",
          mistakes: ["Undersized arrays (chronic undercharge).", "LVD too low.", "No monitoring."],
          practice: [
            "Calculate daily charge requirement.",
            "Set LVD for a 24 V lead-acid system.",
            "Plan monitor installation.",
          ],
        },
        [
          Q(
            "Chronic undercharging of lead-acid causes…",
            ["Sulphation and capacity loss", "Better life", "More capacity", "Nothing"],
            0,
            "Damage.",
          ),
          Q(
            "LVD protects batteries from…",
            ["Deep discharge", "Overcharge", "Sunlight", "Theft"],
            0,
            "Load disconnect.",
          ),
          Q(
            "Accurate SoC for all chemistries uses…",
            ["Shunt-based monitors", "Voltage only", "Weight", "Colour"],
            0,
            "Coulomb counting.",
          ),
        ],
        calcLab(
          "Recharge requirement (battery efficiency 85%).",
          [
            {
              label: "Daily use 1,000 Wh: energy to replace (Wh)",
              answer: 1176,
              tol: 0.003,
              unit: "Wh",
            },
            {
              label: "Array W at 5 PSH with 0.8 controller/system factor",
              answer: 294.1,
              tol: 0.003,
              unit: "W",
            },
            { label: "LVD for 24 V lead-acid (2 × 11.6 V) (V)", answer: 23.2, tol: 0, unit: "V" },
          ],
          "1000/0.85; 1176/(5 × 0.8); 2 × 11.6.",
        ),
      ),
      L(
        "bt-banks",
        "Building battery banks",
        9,
        "Batteries are combined into banks to reach required voltage and capacity.",
        [
          UL(
            "Series for voltage; parallel for capacity.",
            "Use identical batteries (same model, age, SoC).",
            "Equal cable lengths for parallel strings (diagonal connection).",
            "Busbars for clean connections.",
            "Fuse each string (when multiple parallel strings).",
            "Lithium packs often scale with communicating BMS.",
          ),
        ],
        {
          about: [
            "Diagonal wiring (positive from first battery, negative from last) balances current in parallel banks.",
            "Avoid too many parallel strings of lead-acid (max 3–4) because imbalances grow.",
            "Higher voltage banks (24/48 V) reduce current and cable sizes for larger systems.",
          ],
          steps: [
            "Design configuration.",
            "Buy matched batteries.",
            "Charge each to full before connecting.",
            "Wire with busbars and fuses.",
            "Verify voltages.",
          ],
          example:
            "A 48 V bank built from 4 × 12 V 200 Ah batteries in series supplies a 5 kW inverter at ~104 A instead of 416 A on 12 V.",
          mistakes: ["Mixing old and new batteries.", "Unequal cable lengths.", "No string fuses."],
          practice: [
            "Draw a 2S2P wiring diagram.",
            "Calculate bank voltage and Ah.",
            "Plan diagonal connections.",
          ],
        },
        [
          Q(
            "Diagonal wiring helps…",
            ["Balance current in parallel banks", "Increase voltage", "Decorate", "Nothing"],
            0,
            "Balance.",
          ),
          Q(
            "Before connecting new batteries…",
            ["Charge each fully", "Discharge each", "Mix ages", "Nothing"],
            0,
            "Match SoC.",
          ),
          Q(
            "Max lead-acid parallel strings recommended?",
            ["About 3–4", "20", "100", "Unlimited"],
            0,
            "Imbalance.",
          ),
        ],
        calcLab(
          "Bank design.",
          [
            { label: "4 × 12 V 200 Ah in series: voltage (V)", answer: 48, tol: 0, unit: "V" },
            { label: "Energy (kWh)", answer: 9.6, tol: 0, unit: "kWh" },
            { label: "5 kW inverter current at 48 V (A)", answer: 104.2, tol: 0.003, unit: "A" },
          ],
          "4 × 12; 48 × 200/1000; 5000/48.",
        ),
      ),
      L(
        "bt-ups",
        "UPS and backup power",
        8,
        "Uninterruptible power supplies and inverter backups keep equipment running during outages.",
        [
          UL(
            "Offline/standby UPS: switches to battery on outage.",
            "Line-interactive UPS: regulates voltage, common for offices.",
            "Online (double conversion) UPS: best protection for critical loads.",
            "Runtime depends on battery Wh and load.",
            "Batteries typically 12 V 7–9 Ah in small UPS units.",
            "Replace UPS batteries every 2–4 years.",
          ),
        ],
        {
          about: [
            "Frequent outages in some areas wear UPS batteries quickly; external larger batteries or inverter-chargers suit longer outages.",
            "UPS runtime estimates: usable Wh ÷ load W (consider inverter efficiency ~85%).",
            "For routers and small DC devices, DC UPS (12 V) units are efficient and cheap.",
          ],
          steps: [
            "List critical loads.",
            "Calculate W.",
            "Choose UPS type.",
            "Calculate runtime.",
            "Plan battery replacement.",
          ],
          example:
            "An office uses a DC mini-UPS for its router and ONT (15 W), giving 6 hours of internet during outages from a small 12 V lithium battery.",
          mistakes: [
            "Putting printers/heaters on UPS.",
            "Ignoring battery ageing.",
            "Undersized UPS for long outages.",
          ],
          practice: [
            "Calculate UPS runtime for a PC.",
            "Design a DC UPS for a router.",
            "Check UPS battery age.",
          ],
        },
        [
          Q(
            "Best protection for critical servers?",
            ["Online double-conversion UPS", "Offline UPS", "No UPS", "Generator only"],
            0,
            "Continuous.",
          ),
          Q(
            "Don't put on a small UPS…",
            ["Laser printers and heaters", "Router", "PC", "Monitor"],
            0,
            "High loads.",
          ),
          Q(
            "Small UPS batteries need replacement every…",
            ["2–4 years", "20 years", "1 month", "Never"],
            0,
            "Ageing.",
          ),
        ],
        calcLab(
          "UPS runtime (85% inverter efficiency).",
          [
            { label: "12 V 9 Ah battery energy (Wh)", answer: 108, tol: 0, unit: "Wh" },
            {
              label: "Runtime for 120 W PC using 80% of capacity (min)",
              answer: 36.72,
              tol: 0.003,
              unit: "min",
            },
            {
              label: "DC router 15 W from 12.8 V 20 Ah LFP (90% usable) (h)",
              answer: 15.36,
              tol: 0.003,
              unit: "h",
            },
          ],
          "12 × 9; 108 × 0.8 × 0.85/120 × 60; 256 × 0.9/15.",
        ),
      ),
      L(
        "bt-vehicles",
        "Vehicle and motorcycle batteries",
        8,
        "Starting batteries for cars, bodabodas and bajajis need different care from deep-cycle batteries.",
        [
          UL(
            "Starting batteries deliver high current briefly (CCA rating).",
            "Alternator charges at ~13.8–14.4 V while running.",
            "Check charging voltage with engine running.",
            "Parasitic drains (alarms, trackers) flatten batteries.",
            "Jump-starting safely: correct order.",
            "Electric motorcycles use lithium packs.",
          ),
        ],
        {
          about: [
            "Resting 12.6 V and 13.8–14.4 V running indicate healthy battery and charging system.",
            "GPS trackers and alarms draw small currents continuously; estimate how long a parked vehicle can sit.",
            "Electric motorbikes and bajajis are growing in East Africa, using LiFePO4/NMC packs with BMS and battery swapping.",
          ],
          steps: [
            "Measure resting voltage.",
            "Measure running voltage.",
            "Check parasitic drain.",
            "Clean terminals.",
            "Replace weak batteries.",
          ],
          example:
            "A boda boda battery keeps dying; the running voltage is only 12.4 V, revealing a faulty regulator/rectifier, not a bad battery.",
          mistakes: [
            "Replacing batteries when charging system is faulty.",
            "Wrong jump-start order.",
            "Ignoring parasitic loads.",
          ],
          practice: [
            "Measure a vehicle's resting and running voltage.",
            "Calculate parasitic drain time.",
            "Learn jump-start order.",
          ],
        },
        [
          Q(
            "Healthy running charging voltage?",
            ["13.8–14.4 V", "12.0 V", "16 V", "9 V"],
            0,
            "Alternator.",
          ),
          Q(
            "Running voltage 12.4 V suggests…",
            ["Charging system fault", "Healthy", "Overcharge", "Nothing"],
            0,
            "Not charging.",
          ),
          Q(
            "CCA rating measures…",
            ["Cold cranking amps", "Capacity", "Colour", "Cost"],
            0,
            "Starting power.",
          ),
        ],
        calcLab(
          "Parasitic drain.",
          [
            { label: "Tracker 25 mA: Ah per day", answer: 0.6, tol: 0, unit: "Ah" },
            { label: "Days to use 50% of a 45 Ah battery", answer: 37.5, tol: 0, unit: "days" },
            {
              label: "Days for a 7 Ah motorcycle battery to 50%",
              answer: 5.833,
              tol: 0.003,
              unit: "days",
            },
          ],
          "0.025 × 24; 22.5/0.6; 3.5/0.6.",
        ),
      ),
      L(
        "bt-power-banks",
        "Power banks and USB charging",
        8,
        "Power banks and USB chargers are everyday battery products with confusing ratings.",
        [
          UL(
            "Capacity labels are at 3.7 V cell voltage.",
            "Output conversion to 5 V loses ~15–20%.",
            "Fast charging protocols: USB-PD, QC raise voltage (9/12/20 V).",
            "Cable quality affects charging speed.",
            "Watt-hour limits for flights (usually <100 Wh carry-on).",
            "Beware fake capacity power banks.",
          ),
        ],
        {
          about: [
            "Real output capacity at 5 V: mAh × 3.7 ÷ 5 × efficiency. A 10,000 mAh bank gives ~6,000–6,300 mAh at 5 V.",
            "Phone battery 4,000 mAh at 3.85 V ≈ 15.4 Wh: a 10,000 mAh bank (37 Wh × 0.85 ≈ 31 Wh) charges it about twice.",
            "Weight is a quick fake test: real 20,000 mAh banks weigh around 350–450 g.",
          ],
          steps: [
            "Read capacity and output.",
            "Convert to Wh.",
            "Apply efficiency.",
            "Compare with device battery Wh.",
            "Choose good cables/chargers.",
          ],
          example:
            'A "50,000 mAh" bank weighing 180 g charges a phone only once; testing shows ~6,000 mAh real capacity.',
          mistakes: [
            "Expecting full mAh at 5 V.",
            "Cheap cables slowing charging.",
            "Buying fakes.",
          ],
          practice: [
            "Calculate phone charges per bank.",
            "Test a power bank with a USB meter.",
            "Compare fast charging protocols.",
          ],
        },
        [
          Q(
            "Power bank mAh is rated at…",
            ["Cell voltage ~3.7 V", "5 V output", "12 V", "230 V"],
            0,
            "Internal.",
          ),
          Q(
            "USB-PD fast charging can use…",
            ["Higher voltages like 9/20 V", "Only 5 V", "AC", "Nothing"],
            0,
            "Negotiated.",
          ),
          Q(
            "Airline carry-on limit usually…",
            ["<100 Wh", "<10 Wh", ">500 Wh", "No limit"],
            0,
            "Regulations.",
          ),
        ],
        calcLab(
          "Power bank reality check.",
          [
            { label: "10,000 mAh at 3.7 V: Wh", answer: 37, tol: 0, unit: "Wh" },
            { label: "Usable at 85% efficiency (Wh)", answer: 31.45, tol: 0.003, unit: "Wh" },
            {
              label: "Phone charges for 15.4 Wh battery",
              answer: 2.042,
              tol: 0.003,
              unit: "charges",
            },
          ],
          "10 × 3.7; × 0.85; 31.45/15.4.",
        ),
      ),
    ]),
    chapter("Testing, safety and projects", "advanced", [
      L(
        "bt-testing",
        "Testing battery health",
        9,
        "Testing reveals capacity loss, high resistance and failing cells.",
        [
          UL(
            "Resting voltage (after several hours).",
            "Load test: voltage under known load.",
            "Internal resistance tester.",
            "Capacity test: discharge at known current to cut-off and measure Ah.",
            "Cell-level voltages (lithium packs via BMS app).",
            "Visual: swelling, leaks, corrosion, heat.",
          ),
        ],
        {
          about: [
            "Capacity test: fully charge, discharge at C/10 or C/20, measure time to cut-off: Ah = current × hours.",
            "State of health (SoH) = measured capacity ÷ rated capacity × 100%. Below ~70–80% often means replacement.",
            "Electronic load testers and USB testers make capacity tests easy for small batteries.",
          ],
          steps: [
            "Charge fully.",
            "Rest and measure voltage.",
            "Load test.",
            "Capacity test.",
            "Calculate SoH.",
          ],
          example:
            "A 100 Ah lead-acid battery delivers 5 A for 11 hours to cut-off: 55 Ah, SoH 55%. The customer replaces it.",
          mistakes: [
            "Testing right after charging (surface charge).",
            "No load test.",
            "Assuming label capacity.",
          ],
          practice: [
            "Do a capacity test on an 18650.",
            "Calculate SoH.",
            "Measure internal resistance.",
          ],
        },
        [
          Q(
            "SoH formula?",
            [
              "Measured ÷ rated capacity × 100%",
              "Voltage × current",
              "Weight ÷ size",
              "Price ÷ age",
            ],
            0,
            "Health.",
          ),
          Q(
            "Capacity test measures…",
            ["Ah delivered until cut-off", "Colour", "Weight", "Resting voltage only"],
            0,
            "Discharge.",
          ),
          Q(
            "Surface charge can make voltage…",
            ["Appear higher right after charging", "Lower", "Zero", "Negative"],
            0,
            "Rest first.",
          ),
        ],
        calcLab(
          "Capacity testing.",
          [
            { label: "5 A for 11 h: capacity (Ah)", answer: 55, tol: 0, unit: "Ah" },
            { label: "SoH of 100 Ah battery (%)", answer: 55, tol: 0, unit: "%" },
            { label: "18650: 0.5 A for 5.2 h (mAh)", answer: 2600, tol: 0, unit: "mAh" },
          ],
          "5 × 11; 55/100; 500 × 5.2.",
        ),
      ),
      L(
        "bt-safety",
        "Battery safety",
        10,
        "Batteries store large energy; misuse can cause fires, burns, explosions and chemical injuries.",
        [
          UL(
            "Never short-circuit terminals; insulate tools.",
            "Fuse near the battery positive.",
            "Ventilate lead-acid charging (hydrogen).",
            "Lithium: avoid puncture, crush, overcharge, heat.",
            "Swollen lithium = stop use and isolate.",
            "Use PPE: gloves, eye protection; acid spill kits for lead-acid.",
          ),
        ],
        {
          about: [
            "Lithium thermal runaway produces intense heat and toxic gases; water may not stop it. Keep packs on non-flammable surfaces while charging and don't charge unattended overnight in living areas if damaged/cheap.",
            "Lead-acid acid burns: rinse with plenty of water; baking soda neutralises spills.",
            "Remove metal jewellery when working on batteries; a ring across terminals can cause severe burns.",
          ],
          steps: [
            "Wear PPE.",
            "Insulate tools.",
            "Fuse circuits.",
            "Ventilate/charge safely.",
            "Store and dispose properly.",
          ],
          example:
            "A technician removes his metal watch before working on a 48 V battery bank after a colleague suffered burns when a watch strap shorted terminals.",
          mistakes: ["Metal jewellery.", "No fuse.", "Charging swollen lithium packs."],
          practice: [
            "Write a battery safety checklist.",
            "Prepare a spill kit list.",
            "Plan safe charging area.",
          ],
        },
        [
          Q(
            "Swollen lithium battery?",
            [
              "Stop use, isolate safely, dispose properly",
              "Charge it",
              "Press it flat",
              "Puncture it",
            ],
            0,
            "Danger.",
          ),
          Q(
            "Before working on batteries remove…",
            ["Metal jewellery", "Shoes", "Glasses", "Nothing"],
            0,
            "Short circuit risk.",
          ),
          Q(
            "Lead-acid acid spills neutralise with…",
            ["Baking soda and water", "Oil", "Sugar", "Petrol"],
            0,
            "Base.",
          ),
        ],
        orderLab(
          "Order the safe battery replacement steps.",
          [
            "Wear gloves and eye protection",
            "Switch off loads and chargers",
            "Disconnect the negative terminal first",
            "Disconnect the positive terminal",
            "Install new battery: positive first, then negative",
            "Verify voltage and tighten terminals",
          ],
          "Negative off first, on last.",
        ),
      ),
      L(
        "bt-storage",
        "Storage, temperature and lifespan",
        8,
        "How batteries are stored and operated strongly affects their life.",
        [
          UL(
            "Store lead-acid fully charged; recharge every few months.",
            "Store lithium at ~40–60% SoC.",
            "Keep cool and dry (avoid >35 °C).",
            "Avoid deep discharges for lead-acid.",
            "Avoid constant 100% for lithium when not needed.",
            "Calendar ageing happens even without use.",
          ),
        ],
        {
          about: [
            "Heat is the main enemy: battery rooms/enclosures should be shaded and ventilated. Each 10 °C rise can halve life.",
            "Lithium self-discharges slowly (~2–3%/month); lead-acid self-discharges faster (~3–5%/month for AGM, more for flooded).",
            'Many devices offer "battery care" modes to limit charge to 80% for longer lithium life.',
          ],
          steps: [
            "Set storage SoC.",
            "Choose cool location.",
            "Check periodically.",
            "Recharge as needed.",
            "Record dates.",
          ],
          example:
            "A shop storing spare lead-acid batteries uncharged for 6 months finds them sulphated and unusable. Monthly top-up charging would have saved them.",
          mistakes: [
            "Storing lead-acid discharged.",
            "Storing lithium full in heat.",
            "Ignoring calendar ageing.",
          ],
          practice: [
            "Plan storage for spare batteries.",
            "Enable battery care on a laptop.",
            "Measure enclosure temperature.",
          ],
        },
        [
          Q("Store lithium at…", ["~40–60% SoC", "100%", "0%", "Frozen"], 0, "Longevity."),
          Q(
            "Store lead-acid…",
            ["Fully charged and topped up periodically", "Empty", "Upside down", "Wet outside"],
            0,
            "Avoid sulphation.",
          ),
          Q("Main enemy of battery life?", ["Heat", "Light", "Sound", "Colour"], 0, "Temperature."),
        ],
        calcLab(
          "Self-discharge over storage.",
          [
            { label: "AGM 4%/month for 6 months (linear): % lost", answer: 24, tol: 0, unit: "%" },
            { label: "Lithium 2%/month for 6 months: % lost", answer: 12, tol: 0, unit: "%" },
            {
              label: "Battery life at 45 °C if 8 years at 25 °C (halves per 10 °C)",
              answer: 2,
              tol: 0,
              unit: "years",
            },
          ],
          "4 × 6; 2 × 6; 8/2/2.",
        ),
      ),
      L(
        "bt-recycling",
        "Disposal and recycling",
        7,
        "Batteries contain toxic and valuable materials. Proper disposal protects health and the environment.",
        [
          UL(
            "Lead-acid batteries are highly recyclable (lead recovery).",
            "Never dump batteries in rivers, pits or burn them.",
            "Use licensed collectors/recyclers.",
            "Lithium batteries: tape terminals and take to collection points.",
            "Second-life use: old EV/laptop cells for less demanding uses (with care).",
            "Follow NEMC environmental regulations.",
          ),
        ],
        {
          about: [
            "Informal lead recycling causes lead poisoning, especially in children. Choose licensed recyclers.",
            "Lithium cell reuse from laptop packs is popular for DIY power banks but requires testing, BMS and care.",
            "Manufacturers and distributors increasingly offer take-back programmes.",
          ],
          steps: [
            "Identify battery type.",
            "Insulate terminals.",
            "Store safely before disposal.",
            "Find licensed recycler.",
            "Document disposal.",
          ],
          example:
            "A solar company collects old lead-acid batteries from customers and sends them to a licensed recycler, receiving payment for the lead.",
          mistakes: [
            "Dumping or burning batteries.",
            "Informal unsafe recycling.",
            "Untested second-life cells.",
          ],
          practice: [
            "Find a recycler near you.",
            "Tape terminals of used lithium cells.",
            "Test salvaged cells' capacity.",
          ],
        },
        [
          Q(
            "Informal lead recycling causes…",
            ["Lead poisoning", "Better health", "Nothing", "More capacity"],
            0,
            "Toxic.",
          ),
          Q(
            "Before disposing lithium cells…",
            ["Tape the terminals", "Puncture them", "Burn them", "Wet them"],
            0,
            "Prevent shorts.",
          ),
          Q(
            "Tanzania environmental regulator?",
            ["NEMC", "TRA", "TCRA", "FIFA"],
            0,
            "Environment.",
          ),
        ],
        matchLab(
          "Correct or wrong disposal?",
          ["Correct", "Wrong"],
          [
            ["Taking lead-acid batteries to a licensed recycler", "Correct"],
            ["Burning old batteries", "Wrong"],
            ["Taping lithium terminals before collection", "Correct"],
            ["Dumping batteries in a pit latrine", "Wrong"],
            ["Returning batteries to a take-back programme", "Correct"],
            ["Breaking batteries open to sell lead informally", "Wrong"],
          ],
          "Protect health and environment.",
        ),
      ),
      L(
        "bt-monitor-project",
        "Project: battery monitor with ESP32",
        9,
        "Build a monitor that measures voltage, current and SoC and shows them on a phone.",
        [
          UL(
            "ESP32 + INA226 (voltage/current) or shunt + amplifier.",
            "Voltage divider for higher voltages.",
            "Coulomb counting for SoC.",
            "OLED display and web dashboard.",
            "Alerts for low SoC and high temperature.",
            "Data logging for health trends.",
          ),
        ],
        {
          about: [
            "Coulomb counting: SoC changes by (current × time) ÷ capacity. Reset to 100% when charger reaches full (end of absorption).",
            "Shunt placement on the negative side of the battery measures all charge and discharge current.",
            "Combine with temperature sensor (DS18B20) for safety alerts.",
          ],
          steps: [
            "Wire INA226 with shunt.",
            "Read V and I.",
            "Integrate Ah.",
            "Display SoC.",
            "Send to dashboard.",
          ],
          example:
            "A student's monitor reveals her home's battery hits 20% SoC every morning; she reduces night loads and battery life improves.",
          mistakes: [
            "Shunt in wrong place.",
            "No SoC resets (drift).",
            "No temperature monitoring.",
          ],
          practice: ["Build the monitor.", "Implement coulomb counting.", "Add a low SoC alert."],
        },
        [
          Q(
            "Coulomb counting tracks…",
            ["Charge in and out over time", "Voltage only", "Temperature only", "Colour"],
            0,
            "Ah integration.",
          ),
          Q(
            "Shunt is usually placed on…",
            ["Battery negative", "Panel positive only", "Inverter output", "Nowhere"],
            0,
            "All current.",
          ),
          Q(
            "SoC drift is corrected by…",
            ["Resetting at full charge", "Ignoring", "Adding offsets randomly", "Nothing"],
            0,
            "Synchronisation.",
          ),
        ],
        calcLab(
          "Coulomb counting (100 Ah battery, start 100%).",
          [
            { label: "Discharge 5 A for 4 h: Ah used", answer: 20, tol: 0, unit: "Ah" },
            { label: "SoC after that (%)", answer: 80, tol: 0, unit: "%" },
            {
              label: "Then charge 10 A for 1.5 h at 95% efficiency: SoC (%)",
              answer: 94.25,
              tol: 0.003,
              unit: "%",
            },
          ],
          "5 × 4; 100 − 20; 80 + 15 × 0.95.",
        ),
      ),
      L(
        "bt-ebike",
        "E-mobility batteries",
        8,
        "Electric motorcycles, bajajis and e-bikes are growing in East Africa. Batteries are their core.",
        [
          UL(
            "Typical voltages: 48 V, 60 V, 72 V.",
            "Capacity 20–50 Ah for motorcycles.",
            "Range = usable Wh ÷ Wh/km.",
            "Battery swapping stations reduce downtime.",
            "BMS with communication for fleet management.",
            "Safety: waterproofing, vibration, thermal management.",
          ),
        ],
        {
          about: [
            "Energy consumption for electric motorcycles is roughly 30–50 Wh/km depending on load, speed and terrain.",
            "Swapping models let riders exchange depleted batteries in minutes, paying per swap via mobile money.",
            "Heat and vibration on rough roads demand robust packs and good BMS.",
          ],
          steps: [
            "Estimate daily distance.",
            "Calculate energy need.",
            "Choose pack size.",
            "Plan charging/swapping.",
            "Monitor fleet health.",
          ],
          example:
            "A boda boda rider covering 120 km/day needs about 4.8 kWh at 40 Wh/km; with two 72 V 35 Ah packs (2.5 kWh each) he swaps once per day.",
          mistakes: [
            "Underestimating Wh/km with passengers/hills.",
            "Cheap packs without BMS.",
            "Poor waterproofing.",
          ],
          practice: [
            "Calculate range for a pack.",
            "Plan daily swaps.",
            "Compare fuel vs electricity costs.",
          ],
        },
        [
          Q("Range formula?", ["Usable Wh ÷ Wh/km", "Ah × km", "V ÷ km", "Wh × km"], 0, "Energy."),
          Q(
            "Battery swapping reduces…",
            ["Downtime for riders", "Battery capacity", "Safety", "Range"],
            0,
            "Business model.",
          ),
          Q(
            "Typical e-motorcycle consumption?",
            ["30–50 Wh/km", "1 Wh/km", "500 Wh/km", "5 kWh/km"],
            0,
            "Estimate.",
          ),
        ],
        calcLab(
          "E-motorcycle range.",
          [
            { label: "72 V 35 Ah pack energy (Wh)", answer: 2520, tol: 0, unit: "Wh" },
            { label: "Range at 40 Wh/km using 90% (km)", answer: 56.7, tol: 0, unit: "km" },
            { label: "Packs needed for 120 km/day (round up)", answer: 3, tol: 0, unit: "packs" },
          ],
          "72 × 35; 2520 × 0.9/40; ceil(120/56.7).",
        ),
      ),
      L(
        "bt-diy-pack",
        "Building a DIY lithium pack safely",
        9,
        "DIY packs can save money but require careful design and assembly.",
        [
          UL(
            "Use new, matched cells from reputable sources (or tested second-life cells).",
            "Match cell capacity and internal resistance.",
            "Spot welding nickel strips (not soldering cell ends).",
            "BMS with correct cell count and current rating.",
            "Fish paper insulation, heat shrink, robust enclosure.",
            "Fuse and proper connectors (XT60/Anderson).",
          ),
        ],
        {
          about: [
            "Parallel groups should have equal total capacity so series groups stay balanced.",
            "Nickel strip current capacity is limited; use enough strips or copper busbars for high currents.",
            "Test the finished pack: voltage per group, BMS cut-offs, a controlled charge and discharge cycle.",
          ],
          steps: [
            "Design S and P configuration.",
            "Test and match cells.",
            "Assemble with spot welding.",
            "Wire BMS balance leads in order.",
            "Insulate, enclose, test.",
          ],
          example:
            "A student builds a 4S4P 18650 pack (14.8 V, ~12 Ah) for a solar lamp with matched cells and a 20 A BMS; tests show balanced groups within 0.01 V.",
          mistakes: [
            "Soldering directly onto cells for long times.",
            "Unmatched cells.",
            "No fuse or insulation.",
          ],
          practice: [
            "Design a 3S2P pack.",
            "Match cells by capacity.",
            "Write a pack test procedure.",
          ],
        },
        [
          Q(
            "Preferred cell joining method?",
            ["Spot welding nickel strips", "Long soldering on cell ends", "Tape only", "Glue"],
            0,
            "Heat control.",
          ),
          Q(
            "Parallel groups should…",
            [
              "Have equal total capacity",
              "Be random",
              "Use different chemistries",
              "Be unfused always",
            ],
            0,
            "Balance.",
          ),
          Q(
            "4S4P pack of 3.7 V 3 Ah cells gives…",
            ["14.8 V, 12 Ah", "3.7 V, 48 Ah", "59.2 V, 3 Ah", "14.8 V, 3 Ah"],
            0,
            "Series/parallel.",
          ),
        ],
        calcLab(
          "DIY pack design (cells 3.7 V, 3,000 mAh).",
          [
            { label: "4S4P voltage (V)", answer: 14.8, tol: 0, unit: "V" },
            { label: "4S4P capacity (Ah)", answer: 12, tol: 0, unit: "Ah" },
            { label: "Energy (Wh)", answer: 177.6, tol: 0, unit: "Wh" },
          ],
          "4 × 3.7; 4 × 3; 14.8 × 12.",
        ),
      ),
      L(
        "bt-large-storage",
        "Large-scale energy storage",
        7,
        "Big battery systems stabilise grids, store solar energy and power mini-grids.",
        [
          UL(
            "Mini-grid storage for villages (tens to hundreds of kWh).",
            "Commercial storage to cut peak demand and provide backup.",
            "Utility-scale batteries for grid stability.",
            "Containerised LiFePO4 systems with EMS.",
            "Fire safety and thermal management are critical.",
            "Battery energy storage complements solar and wind.",
          ),
        ],
        {
          about: [
            "Mini-grids in rural Tanzania combine solar arrays, battery banks and diesel backup to serve communities and businesses.",
            "Energy management systems (EMS) decide when to charge/discharge based on solar, demand and tariffs.",
            "Large systems need professional design: fire suppression, ventilation, monitoring and certified components.",
          ],
          steps: [
            "Assess demand profile.",
            "Size storage in kWh and kW.",
            "Choose chemistry and containers.",
            "Plan EMS and safety.",
            "Plan maintenance.",
          ],
          example:
            "A village mini-grid with 60 kWp solar and 200 kWh LiFePO4 storage supplies 400 households and several mills, with diesel used only in long cloudy periods.",
          mistakes: ["Sizing only kWh, ignoring kW.", "Inadequate fire safety.", "No EMS."],
          practice: [
            "Estimate storage for a small mini-grid.",
            "List safety systems for containers.",
            "Explain kW vs kWh.",
          ],
        },
        [
          Q(
            "kWh vs kW?",
            ["Energy vs power", "Same thing", "Voltage vs current", "Cost vs price"],
            0,
            "Different.",
          ),
          Q(
            "EMS decides…",
            ["When to charge/discharge", "Panel colour", "Cable size", "Nothing"],
            0,
            "Control.",
          ),
          Q(
            "Large battery containers require…",
            ["Fire safety and thermal management", "Nothing special", "Wet floors", "Open flames"],
            0,
            "Safety.",
          ),
        ],
        calcLab(
          "Mini-grid storage.",
          [
            { label: "400 households × 400 Wh/night (kWh)", answer: 160, tol: 0, unit: "kWh" },
            { label: "Battery kWh at 80% DoD", answer: 200, tol: 0, unit: "kWh" },
            { label: "Peak 40 kW for 0.5 h: energy (kWh)", answer: 20, tol: 0, unit: "kWh" },
          ],
          "400 × 0.4; 160/0.8; 40 × 0.5.",
        ),
      ),
      L(
        "bt-capstone",
        "Capstone: battery system design",
        10,
        "Design a complete battery solution: chemistry, size, charging, protection, monitoring and economics.",
        [
          UL(
            "Define application (solar home, UPS, e-bike, IoT node).",
            "Calculate energy and power needs.",
            "Choose chemistry with justification.",
            "Size capacity with DoD and autonomy.",
            "Choose charger/controller and BMS.",
            "Protection, monitoring, safety and cost analysis.",
          ),
        ],
        {
          about: [
            "Justify choices with numbers: cycles per year, lifetime, cost per kWh delivered, weight, safety.",
            "Include safety plan: fusing, ventilation, temperature, emergency procedures.",
            "A clear design report is valuable for clients and job interviews.",
          ],
          steps: [
            "Define requirements.",
            "Calculate sizing.",
            "Select components.",
            "Plan safety and monitoring.",
            "Write report.",
          ],
          example:
            "A student designs a 5 kWh LiFePO4 backup for a clinic, showing lower 10-year cost than lead-acid and a complete safety plan.",
          mistakes: ["No justification.", "Ignoring safety.", "No lifetime cost."],
          practice: [
            "Choose an application.",
            "Complete sizing and selection.",
            "Write the report.",
          ],
        },
        [
          Q(
            "Chemistry choice should be justified by…",
            ["Lifetime cost, cycles, safety, weight", "Colour", "Brand only", "Nothing"],
            0,
            "Engineering.",
          ),
          Q(
            "A battery design must include…",
            ["Protection and safety plan", "Only capacity", "Only price", "Nothing"],
            0,
            "Complete.",
          ),
          Q(
            "Cost per kWh delivered considers…",
            ["Price and total cycles × usable energy", "Only price", "Weight", "Voltage"],
            0,
            "Lifetime.",
          ),
        ],
        calcLab(
          "Cost per kWh delivered over life.",
          [
            {
              label: "LiFePO4 5 kWh, 90% DoD, 4,000 cycles: total kWh delivered",
              answer: 18000,
              tol: 0,
              unit: "kWh",
            },
            { label: "Price TSh 9,000,000: cost per kWh (TSh)", answer: 500, tol: 0, unit: "TSh" },
            {
              label: "Lead-acid 10 kWh, 50% DoD, 800 cycles, TSh 6,000,000: cost per kWh (TSh)",
              answer: 1500,
              tol: 0,
              unit: "TSh",
            },
          ],
          "5 × 0.9 × 4000; 9M/18,000; 6M/(10 × 0.5 × 800).",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "12 V 100 Ah and 24 V 50 Ah batteries store…",
      ["The same energy (1,200 Wh)", "Different energy", "No energy", "Only Ah matters"],
      0,
      "Wh.",
    ),
    Q("1C current for a 200 Ah battery?", ["200 A", "20 A", "2 A", "2,000 A"], 0, "C-rate."),
    Q(
      "Safest lithium chemistry for home solar?",
      ["LiFePO4", "NMC pouch", "Lithium metal", "LiPo drone packs"],
      0,
      "Thermal stability.",
    ),
    Q(
      "Resting 12.2 V lead-acid battery is about…",
      ["50% charged", "100%", "0%", "Overcharged"],
      0,
      "SoC.",
    ),
    Q(
      "AGM batteries swelling on a solar system set to 'flooded' profile →",
      ["Overcharging; set correct AGM profile", "Normal", "Undercharging", "Panel fault"],
      0,
      "Settings.",
    ),
    Q(
      "Lithium packs require…",
      ["A BMS", "No protection", "Equalisation", "Water top-ups"],
      0,
      "Protection.",
    ),
    Q(
      "Before connecting new batteries in a bank…",
      [
        "Use identical batteries charged equally",
        "Mix old and new",
        "Discharge them",
        "Use different brands",
      ],
      0,
      "Balance.",
    ),
    Q(
      "Capacity test: 5 A for 11 h on a 100 Ah battery shows SoH…",
      ["55%", "100%", "11%", "5%"],
      0,
      "55/100.",
    ),
    Q(
      "Swollen phone battery should be…",
      ["Removed from use and disposed safely", "Charged overnight", "Pressed flat", "Punctured"],
      0,
      "Fire risk.",
    ),
    Q(
      "Disconnect order when removing a battery?",
      ["Negative first", "Positive first", "Both together", "Doesn't matter"],
      0,
      "Avoid shorts.",
    ),
    Q(
      "10,000 mAh power bank charges a 15.4 Wh phone about…",
      ["2 times", "10 times", "0.5 times", "5 times"],
      0,
      "Wh & efficiency.",
    ),
    Q(
      "Store spare lithium batteries at…",
      ["~40–60% SoC in a cool place", "100% in heat", "0%", "In water"],
      0,
      "Longevity.",
    ),
  ],
};
