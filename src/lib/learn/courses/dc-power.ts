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
  slug: "dc-power-supply-basics",
  app: "dc-power",
  title: E("DC Power Supply Basics"),
  tagline: E(
    "Understand, design, build, test and repair DC power supplies: transformers, rectifiers, filtering, linear regulators, buck and boost converters, SMPS adapters, protection, bench supplies, USB power and real repair work, with a calculation or practical lab in every lesson.",
  ),
  chapters: [
    chapter("DC power fundamentals", "beginner", [
      L(
        "dc-why",
        "Why electronics need DC power",
        8,
        "Almost all electronic circuits run on steady DC voltage, while the grid supplies AC. A power supply converts and conditions the energy.",
        [
          TABLE(
            ["Source", "Type", "Typical voltage"],
            ["TANESCO mains", "AC 50 Hz", "230 V"],
            ["Phone charger output", "DC", "5 V (USB), 9–20 V (fast charge)"],
            ["Laptop adapter", "DC", "19–20 V"],
            ["Arduino/ESP32 logic", "DC", "5 V / 3.3 V"],
            ["Car/solar system", "DC", "12/24 V"],
          ),
        ],
        {
          about: [
            "AC voltage changes direction 50 times per second in Tanzania (50 Hz). Transistors, ICs and microcontrollers need a constant polarity and steady level, so mains must be converted.",
            "A complete power supply usually has stages: step-down (transformer or switching), rectification (AC→pulsating DC), filtering (smoothing), regulation (fixed voltage) and protection.",
            "Power supplies are rated by output voltage, maximum current, power (W), ripple, efficiency and protection features. Choosing correctly prevents damage and overheating.",
          ],
          steps: [
            "Identify the device's required voltage and current.",
            "Check polarity requirements (centre-positive etc.).",
            "Identify the source available (mains, battery, solar).",
            "Choose a supply type.",
            "Verify ratings with some margin.",
          ],
          example:
            "A router labelled 12 V ⎓ 1 A needs a 12 V DC adapter rated at least 1 A. Using a 12 V 2 A adapter is fine (the device draws only what it needs), but a 19 V laptop adapter would damage it.",
          mistakes: [
            "Matching only the plug shape, not voltage.",
            'Thinking a higher current rating will "push" more current.',
            "Ignoring polarity.",
          ],
          practice: [
            "Read labels of 5 adapters at home and write V, A, W.",
            "Identify which devices use the same voltage.",
            "Draw the stages of a power supply.",
          ],
        },
        [
          Q("Tanzania mains frequency?", ["50 Hz", "60 Hz", "100 Hz", "0 Hz"], 0, "50 Hz."),
          Q(
            "A 12 V 1 A device on a 12 V 2 A adapter…",
            ["Works safely; it draws what it needs", "Burns", "Gets 2 A forced", "Won't power on"],
            0,
            "Current is drawn, not pushed.",
          ),
          Q(
            "Regulation stage provides…",
            ["A steady fixed output voltage", "AC output", "Higher ripple", "Noise"],
            0,
            "Regulator.",
          ),
        ],
        matchLab(
          "Match each device to its usual DC supply.",
          ["5 V USB", "12 V adapter", "19–20 V adapter"],
          [
            ["Smartphone", "5 V USB"],
            ["Wi-Fi router", "12 V adapter"],
            ["Laptop", "19–20 V adapter"],
            ["Arduino Uno via USB", "5 V USB"],
            ["CCTV camera", "12 V adapter"],
            ["Large laptop gaming charger", "19–20 V adapter"],
          ],
          "Read the label on the device.",
        ),
      ),
      L(
        "dc-ohm-power",
        "Voltage, current, power and load",
        9,
        "Power supply design rests on Ohm's law and power formulas.",
        [
          UL(
            "V = I × R; I = V ÷ R.",
            "P = V × I = I²R = V²/R.",
            "Load current is set by the load, not the supply.",
            "Supply must provide at least the load current.",
            "Power lost as heat = voltage drop × current.",
            "Add 20–30% margin when choosing ratings.",
          ),
        ],
        {
          about: [
            "A load (LED strip, motor, board) draws current according to its resistance or electronics. The supply's job is to hold voltage steady up to its current rating.",
            "If a load needs more current than the supply can give, voltage drops (sag), the supply overheats, or protection trips.",
            "Total load is the sum of currents of devices on the same voltage rail; always sum before choosing a supply.",
          ],
          steps: [
            "List each load's V and I (or W).",
            "Convert W to A: I = P/V.",
            "Sum currents per rail.",
            "Add margin.",
            "Choose supply rating.",
          ],
          example:
            "Four 12 V CCTV cameras at 0.5 A plus a 12 V DVR at 1.5 A need 3.5 A; with 30% margin choose a 12 V 5 A supply.",
          mistakes: [
            "Forgetting startup (inrush) currents of motors.",
            "No margin.",
            "Mixing W and A.",
          ],
          practice: [
            "Calculate current for a 24 W 12 V LED strip.",
            "Sum loads for a small project.",
            "Choose a supply rating.",
          ],
        },
        [
          Q("Current of 24 W at 12 V?", ["2 A", "0.5 A", "288 A", "12 A"], 0, "P/V."),
          Q("Recommended margin?", ["20–30%", "0%", "500%", "1%"], 0, "Headroom."),
          Q(
            "Load current is set by…",
            ["The load", "The supply rating", "Cable colour", "Plug shape"],
            0,
            "Drawn.",
          ),
        ],
        calcLab(
          "CCTV supply sizing.",
          [
            { label: "4 cameras × 0.5 A + DVR 1.5 A (A)", answer: 3.5, tol: 0, unit: "A" },
            { label: "With 30% margin (A)", answer: 4.55, tol: 0, unit: "A" },
            { label: "Power at 12 V with margin (W)", answer: 54.6, tol: 0, unit: "W" },
          ],
          "Sum; × 1.3; × 12.",
        ),
      ),
      L(
        "dc-ac-basics",
        "AC waveforms: peak, RMS and frequency",
        9,
        "To design rectifiers you must understand AC voltage values.",
        [
          UL(
            "RMS value is the 'effective' value (230 V mains is RMS).",
            "Peak = RMS × √2 (≈1.414).",
            "Peak-to-peak = 2 × peak.",
            "Period = 1 ÷ frequency (20 ms at 50 Hz).",
            "Transformer secondary ratings are RMS.",
            "Rectified peak minus diode drops sets DC level.",
          ),
        ],
        {
          about: [
            "230 V RMS mains has a peak of about 325 V. That's why mains capacitors in SMPS are rated 400 V.",
            "A 12 V RMS transformer secondary peaks around 17 V; after a bridge rectifier (≈1.4 V drop) and filtering, the DC is about 15.6 V unloaded.",
            "Multimeters on AC mode show RMS; oscilloscopes show the waveform and peak values.",
          ],
          steps: [
            "Read RMS rating.",
            "Multiply by 1.414 for peak.",
            "Subtract diode drops.",
            "Account for ripple.",
            "Check capacitor voltage ratings.",
          ],
          example:
            "A student expects 12 V DC from a 12 V transformer, but measures 16 V on the capacitor: the peak effect explains it.",
          mistakes: [
            "Confusing RMS with peak.",
            "Under-rated capacitors.",
            "Forgetting diode drops.",
          ],
          practice: [
            "Calculate peaks for 6, 9, 12, 24 V RMS.",
            "Find mains peak.",
            "Measure AC with a multimeter (safely on low-voltage secondary).",
          ],
        },
        [
          Q("Peak of 230 V RMS?", ["≈325 V", "230 V", "460 V", "163 V"], 0, "× 1.414."),
          Q("Period at 50 Hz?", ["20 ms", "50 ms", "2 ms", "1 s"], 0, "1/50."),
          Q(
            "Multimeter AC reading shows…",
            ["RMS", "Peak", "Peak-to-peak", "Frequency only"],
            0,
            "Effective.",
          ),
        ],
        calcLab(
          "Peak calculations.",
          [
            { label: "Peak of 12 V RMS (V)", answer: 16.97, tol: 0.003, unit: "V" },
            { label: "After bridge (−1.4 V) (V)", answer: 15.57, tol: 0.003, unit: "V" },
            { label: "Peak of 230 V RMS mains (V)", answer: 325.3, tol: 0.003, unit: "V" },
          ],
          "× 1.414; − 1.4; 230 × 1.414.",
        ),
      ),
      L(
        "dc-transformer",
        "Transformers",
        9,
        "Transformers step AC voltage up or down and isolate circuits from mains.",
        [
          UL(
            "Voltage ratio = turns ratio: Vs/Vp = Ns/Np.",
            "Power in ≈ power out (minus losses).",
            "Rated in VA (volt-amperes).",
            "Centre-tapped secondaries give two half-voltages.",
            "Isolation protects users from mains.",
            "Iron-core transformers are heavy at 50 Hz.",
          ),
        ],
        {
          about: [
            "A 230:12 V transformer has a turns ratio of about 19:1. Its current ratio is the inverse: secondary current is about 19× primary current.",
            "VA rating must cover secondary voltage × current; for rectified-capacitor loads, choose about 1.5–1.8× the DC power because of peaky charging currents.",
            "Transformers hum and heat if overloaded; a thermal fuse inside may open permanently.",
          ],
          steps: [
            "Choose secondary voltage.",
            "Calculate VA needed.",
            "Check primary rating (230 V).",
            "Identify windings with a multimeter (resistance).",
            "Insulate primary connections.",
          ],
          example: "A 12 V 2 A DC supply needs a transformer of about 12 V × 2 A × 1.6 ≈ 40 VA.",
          mistakes: [
            "Undersized VA.",
            "Exposed mains terminals.",
            "Mixing up primary and secondary.",
          ],
          practice: [
            "Calculate turns ratio for 230:9 V.",
            "Measure winding resistances.",
            "Choose VA for a 5 V 3 A supply.",
          ],
        },
        [
          Q("Transformer power rating unit?", ["VA", "Ah", "Ω", "Hz"], 0, "Apparent power."),
          Q(
            "Higher-resistance winding usually is…",
            ["The primary (mains side)", "The secondary", "Same", "None"],
            0,
            "More turns.",
          ),
          Q(
            "Transformers provide…",
            ["Voltage change and isolation", "DC output", "Regulation", "Frequency doubling"],
            0,
            "Isolation.",
          ),
        ],
        calcLab(
          "Transformer calculations.",
          [
            { label: "Turns ratio 230:12 (Np/Ns)", answer: 19.17, tol: 0.003, unit: ":1" },
            { label: "VA for 12 V 2 A DC with factor 1.6", answer: 38.4, tol: 0, unit: "VA" },
            { label: "Primary current at 38.4 VA (A)", answer: 0.167, tol: 0.003, unit: "A" },
          ],
          "230/12; 12 × 2 × 1.6; 38.4/230.",
        ),
      ),
      L(
        "dc-diodes",
        "Diodes and rectification",
        9,
        "Diodes let current flow one way, turning AC into pulsating DC.",
        [
          TABLE(
            ["Rectifier", "Diodes", "Output", "Notes"],
            ["Half-wave", "1", "One half-cycle (50 Hz ripple)", "Simple, poor"],
            ["Full-wave centre-tap", "2", "Both halves (100 Hz)", "Needs CT transformer"],
            ["Bridge", "4", "Both halves (100 Hz)", "Most common, 2 diode drops"],
            ["Schottky bridge", "4", "Lower drop (~0.3–0.5 V each)", "Efficient at low V"],
          ),
        ],
        {
          about: [
            "Silicon diodes drop about 0.7 V when conducting; in a bridge, two conduct at a time, so ~1.4 V is lost.",
            "Diode ratings: average forward current (e.g. 1N4007 = 1 A) and peak reverse voltage (1N4007 = 1000 V). Use 3 A types (1N5408) or bridge modules (KBPC) for more current.",
            "Full-wave rectification gives 100 Hz ripple in Tanzania, which is easier to smooth than 50 Hz.",
          ],
          steps: [
            "Choose rectifier type.",
            "Check current rating with margin.",
            "Check reverse voltage rating.",
            "Orient diodes correctly (band = cathode).",
            "Test with a multimeter diode mode.",
          ],
          example:
            "A bridge from four 1N4007 diodes supplies a 0.8 A load; a technician upgrades to 1N5408 for a 2 A load to avoid overheating.",
          mistakes: [
            "Reversed diodes.",
            "Undersized current rating.",
            "Forgetting heatsinking for big bridges.",
          ],
          practice: [
            "Build a bridge on a breadboard (low-voltage AC).",
            "Test diodes with diode mode.",
            "Calculate output after drops.",
          ],
        },
        [
          Q(
            "Bridge rectifier diode drop total?",
            ["≈1.4 V", "0.7 V", "0 V", "5 V"],
            0,
            "Two diodes.",
          ),
          Q(
            "Full-wave ripple frequency in Tanzania?",
            ["100 Hz", "50 Hz", "25 Hz", "60 Hz"],
            0,
            "2 × 50.",
          ),
          Q("Diode band marks…", ["Cathode", "Anode", "Gate", "Nothing"], 0, "Polarity."),
        ],
        matchLab(
          "Match rectifier to description.",
          ["Half-wave", "Centre-tap full-wave", "Bridge"],
          [
            ["One diode", "Half-wave"],
            ["Two diodes and a centre-tapped transformer", "Centre-tap full-wave"],
            ["Four diodes, most common", "Bridge"],
            ["50 Hz ripple", "Half-wave"],
            ["Two half-windings conduct alternately", "Centre-tap full-wave"],
            ["KBPC module", "Bridge"],
          ],
          "Count diodes.",
        ),
      ),
      L(
        "dc-filter",
        "Filter capacitors and ripple",
        10,
        "Capacitors smooth pulsating DC by storing charge between peaks.",
        [
          UL(
            "Ripple (Vpp) ≈ I ÷ (f × C), f = 100 Hz for full-wave.",
            "Bigger C → less ripple.",
            "Capacitor voltage rating ≥ 1.5 × peak voltage.",
            "Electrolytic polarity matters.",
            "Low-ESR capacitors for switching supplies.",
            "Bleeder resistors discharge big capacitors.",
          ),
        ],
        {
          about: [
            "Rule of thumb: about 1,000–2,000 µF per amp for linear supplies; calculate for your ripple target.",
            "Ripple reduces the minimum voltage the regulator sees; regulator dropout must stay above ripple troughs.",
            "Electrolytics age faster when hot; bulging tops show failure, common in old supplies and TVs.",
          ],
          steps: [
            "Choose ripple target.",
            "Calculate C.",
            "Pick voltage rating.",
            "Mount with correct polarity.",
            "Measure ripple (scope or AC mV).",
          ],
          example:
            "A 1 A load with 2,200 µF gives ripple ≈ 1/(100 × 0.0022) ≈ 4.5 V; using 4,700 µF reduces it to ~2.1 V.",
          mistakes: ["Reversed electrolytic (can explode).", "Low voltage rating.", "Too small C."],
          practice: [
            "Calculate C for 1 V ripple at 0.5 A.",
            "Identify bulging capacitors.",
            "Measure ripple with AC mV setting.",
          ],
        },
        [
          Q(
            "Ripple formula (full-wave)?",
            ["I/(f × C), f = 100 Hz", "I × C", "C/I", "f × C × I"],
            0,
            "Approximation.",
          ),
          Q(
            "Capacitor voltage rating should be…",
            ["≥1.5 × peak", "Equal to RMS", "Lower than peak", "Any"],
            0,
            "Margin.",
          ),
          Q(
            "Bulging capacitor top means…",
            ["Failed capacitor", "Healthy", "Bigger capacitance", "Normal"],
            0,
            "Replace.",
          ),
        ],
        calcLab(
          "Ripple calculations (f = 100 Hz).",
          [
            { label: "Ripple: 1 A, 2,200 µF (V)", answer: 4.545, tol: 0.003, unit: "V" },
            { label: "Ripple: 1 A, 4,700 µF (V)", answer: 2.128, tol: 0.003, unit: "V" },
            { label: "C for 1 V ripple at 0.5 A (µF)", answer: 5000, tol: 0, unit: "µF" },
          ],
          "1/(100 × C); 0.5/(100 × 1).",
        ),
      ),
      L(
        "dc-labels",
        "Reading adapter labels and symbols",
        8,
        "Power adapter labels tell you everything needed to match and use them safely.",
        [
          TABLE(
            ["Symbol/text", "Meaning"],
            ["⎓ or DC", "Direct current output"],
            ["~ or AC", "Alternating current"],
            ["Centre-positive symbol (+ dot −)", "Inner pin positive"],
            ["Square in square", "Class II double insulated"],
            ["Input 100–240 V ~ 50/60 Hz", "Universal mains input"],
            ["Efficiency level VI", "Energy efficiency standard"],
          ),
        ],
        {
          about: [
            "Output rating like 12 V ⎓ 2 A means 12 V DC up to 2 A (24 W). Some labels give W instead; calculate A = W/V.",
            "Polarity symbols show whether the centre pin is positive (most common) or negative (some guitar pedals and old devices).",
            "Universal input (100–240 V) adapters work worldwide; old 230 V-only adapters may fail on unstable supplies.",
          ],
          steps: [
            "Read output V and A.",
            "Check polarity symbol.",
            "Check input range.",
            "Check safety marks.",
            "Compare with device label.",
          ],
          example:
            "A guitar pedal needs 9 V centre-negative; a technician checks the symbol before using a 9 V adapter to avoid damage.",
          mistakes: [
            "Ignoring polarity symbols.",
            "Confusing AC and DC outputs.",
            "Using adapters with fake ratings.",
          ],
          practice: [
            "Photograph and decode 3 adapter labels.",
            "Identify polarity symbols.",
            "Calculate W from V and A.",
          ],
        },
        [
          Q("⎓ means…", ["DC", "AC", "Earth", "Fuse"], 0, "Direct current."),
          Q(
            "Most adapters are…",
            ["Centre-positive", "Centre-negative", "AC only", "Unmarked"],
            0,
            "Common.",
          ),
          Q(
            "100–240 V input means…",
            ["Universal mains input", "Output range", "Battery range", "Nothing"],
            0,
            "Worldwide.",
          ),
        ],
        matchLab(
          "Match label text to meaning.",
          ["Output", "Input", "Safety"],
          [
            ["12 V ⎓ 2 A", "Output"],
            ["100–240 V ~ 50/60 Hz 0.8 A", "Input"],
            ["Square-in-square symbol", "Safety"],
            ["5 V ⎓ 3 A / 9 V ⎓ 2 A", "Output"],
            ["230 V ~ 50 Hz", "Input"],
            ["Fuse rating T1A", "Safety"],
          ],
          "Output is DC side; input is mains side.",
        ),
      ),
    ]),
    chapter("Regulation", "intermediate", [
      L(
        "dc-zener",
        "Zener diode regulators",
        8,
        "A Zener diode holds a fixed voltage in reverse breakdown, giving simple low-current regulation.",
        [
          UL(
            "Series resistor limits current.",
            "R = (Vin − Vz) ÷ (Iload + Iz).",
            "Zener power P = Vz × Iz(max).",
            "Good for references and tiny loads.",
            "Wasteful for big loads.",
            "Common values: 3.3, 5.1, 9.1, 12 V.",
          ),
        ],
        {
          about: [
            "Zener regulators are simple but inefficient: excess current always flows through the Zener when the load is light.",
            "Choose Iz around 5–10 mA for stability; worst case (no load) the Zener carries all current.",
            "Zeners are often used to protect inputs (clamping) and to create reference voltages.",
          ],
          steps: [
            "Choose Vz.",
            "Decide load and Zener current.",
            "Calculate R.",
            "Check resistor and Zener power.",
            "Test.",
          ],
          example:
            "From 12 V to 5.1 V for a 10 mA sensor with 10 mA Zener current: R = (12 − 5.1)/0.02 = 345 Ω (use 330 Ω).",
          mistakes: [
            "No series resistor.",
            "Undersized Zener power.",
            "Using for high-current loads.",
          ],
          practice: [
            "Calculate R for 9 V → 3.3 V, 5 mA.",
            "Check Zener power at no load.",
            "Build and measure.",
          ],
        },
        [
          Q(
            "Zener regulators suit…",
            ["Small currents and references", "10 A loads", "Motors", "Inverters"],
            0,
            "Low power.",
          ),
          Q(
            "Series resistor formula?",
            ["(Vin − Vz)/(IL + Iz)", "Vin × Iz", "Vz/IL", "Vin + Vz"],
            0,
            "Ohm's law.",
          ),
          Q(
            "Zeners operate in…",
            ["Reverse breakdown", "Forward only", "Open circuit", "AC only"],
            0,
            "Breakdown.",
          ),
        ],
        calcLab(
          "Zener design: 12 V in, 5.1 V out, 10 mA load, 10 mA Zener current.",
          [
            { label: "Series resistor R (Ω)", answer: 345, tol: 0, unit: "Ω" },
            { label: "Resistor power (W)", answer: 0.138, tol: 0, unit: "W" },
            { label: "Zener power at no load (W)", answer: 0.102, tol: 0, unit: "W" },
          ],
          "6.9/0.02; 6.9 × 0.02; 5.1 × 0.02.",
        ),
      ),
      L(
        "dc-linear",
        "Linear regulators: 78xx and LM317",
        10,
        "Linear regulators give clean, stable outputs by dropping excess voltage as heat.",
        [
          TABLE(
            ["Regulator", "Output", "Dropout", "Max current"],
            ["7805", "5 V fixed", "~2 V", "1–1.5 A"],
            ["7812", "12 V fixed", "~2 V", "1–1.5 A"],
            ["LM317", "1.25–37 V adjustable", "~1.5–2 V", "1.5 A"],
            ["AMS1117-3.3", "3.3 V", "~1.1 V", "0.8–1 A"],
            ["LDOs (MCP1700 etc.)", "Fixed", "0.1–0.3 V", "Low"],
          ),
        ],
        {
          about: [
            "Heat P = (Vin − Vout) × I. A 7805 from 12 V at 0.5 A wastes 3.5 W: it needs a heatsink.",
            "LM317: Vout = 1.25 × (1 + R2/R1); typical R1 = 240 Ω.",
            "Input and output capacitors (e.g. 0.33 µF in, 0.1 µF out; more for LDOs per datasheet) ensure stability.",
          ],
          steps: [
            "Choose regulator.",
            "Ensure Vin ≥ Vout + dropout (at ripple trough).",
            "Calculate heat.",
            "Add capacitors.",
            "Heatsink if needed.",
          ],
          example:
            "An Arduino's onboard regulator gets very hot on 12 V with servos attached; the fix is a buck converter for 5 V.",
          mistakes: ["Ignoring heat.", "Vin too low (dropout).", "Missing capacitors."],
          practice: [
            "Calculate LM317 resistors for 9 V.",
            "Calculate heat for 7805 cases.",
            "Build a 5 V supply.",
          ],
        },
        [
          Q(
            "Linear regulator heat?",
            ["(Vin − Vout) × I", "Vout × I only", "Vin/I", "Zero"],
            0,
            "Dropped voltage.",
          ),
          Q(
            "LM317 output formula?",
            ["1.25 × (1 + R2/R1)", "R1 + R2", "5 V fixed", "Vin − 2"],
            0,
            "Reference 1.25 V.",
          ),
          Q(
            "LDO means…",
            ["Low dropout", "Long distance output", "Low DC ohm", "Linear diode output"],
            0,
            "Small headroom.",
          ),
        ],
        calcLab(
          "Linear regulator design.",
          [
            { label: "7805 heat from 12 V at 0.5 A (W)", answer: 3.5, tol: 0, unit: "W" },
            { label: "LM317 R2 for 9 V with R1 = 240 Ω (Ω)", answer: 1488, tol: 0, unit: "Ω" },
            { label: "Efficiency of 7805 from 12 V (%)", answer: 41.67, tol: 0.003, unit: "%" },
          ],
          "7 × 0.5; 240 × (9/1.25 − 1); 5/12.",
        ),
      ),
      L(
        "dc-heatsink",
        "Heat and heatsinks",
        8,
        "Components fail when hot. Thermal calculations decide whether a heatsink is needed.",
        [
          UL(
            "Temperature rise = Power × thermal resistance (°C/W).",
            "TO-220 without heatsink ≈ 50–65 °C/W.",
            "Junction max typically 125–150 °C.",
            "Ambient in Dar can be 35 °C+.",
            "Thermal paste and insulating pads.",
            "Airflow lowers thermal resistance.",
          ),
        ],
        {
          about: [
            "Total path: junction→case→heatsink→air. Sum thermal resistances: Tj = Ta + P × (θjc + θcs + θsa).",
            "A TO-220 alone dissipating 2 W rises ~120 °C above ambient: too hot. With a 10 °C/W heatsink it rises ~25 °C.",
            "Insulating pads (mica/silicone) prevent shorts when tabs are at a voltage.",
          ],
          steps: [
            "Calculate power.",
            "Find θ values.",
            "Calculate Tj.",
            "Choose heatsink.",
            "Check temperature in operation.",
          ],
          example:
            "A 7812 dissipating 3 W in a hot workshop at 35 °C needs a heatsink of about 8 °C/W to keep the junction below ~85–90 °C.",
          mistakes: [
            "No paste.",
            "No insulation on live tabs.",
            "Designing for 25 °C ambient in tropical climates.",
          ],
          practice: [
            "Calculate Tj with and without heatsink.",
            "Choose a heatsink rating.",
            "Measure heatsink temperature.",
          ],
        },
        [
          Q(
            "Temperature rise formula?",
            ["P × θ", "P/θ", "θ − P", "V × I × R"],
            0,
            "Thermal Ohm's law.",
          ),
          Q(
            "Insulating pads prevent…",
            ["Electrical shorts via tab", "Heat flow completely", "Noise", "Ripple"],
            0,
            "Isolation.",
          ),
          Q(
            "Design ambient in Tanzania should be…",
            ["35 °C or more", "0 °C", "10 °C", "−20 °C"],
            0,
            "Tropical.",
          ),
        ],
        calcLab(
          "Thermal design (ambient 35 °C).",
          [
            { label: "Rise with 2 W at 60 °C/W (°C)", answer: 120, tol: 0, unit: "°C" },
            { label: "Junction temperature (°C)", answer: 155, tol: 0, unit: "°C" },
            { label: "With 3 + 0.5 + 10 °C/W path: Tj (°C)", answer: 62, tol: 0, unit: "°C" },
          ],
          "2 × 60; 35 + 120; 35 + 2 × 13.5.",
        ),
      ),
      L(
        "dc-buck",
        "Buck (step-down) converters",
        10,
        "Switching buck converters reduce voltage efficiently by switching rapidly and storing energy in an inductor.",
        [
          UL(
            "Efficiency typically 85–95%.",
            "Duty cycle D ≈ Vout ÷ Vin.",
            "Modules: LM2596, MP1584, XL4015.",
            "Output current can exceed input current.",
            "Need inductor, diode/sync FET, capacitors.",
            "Produce switching noise; layout matters.",
          ),
        ],
        {
          about: [
            "Power in ≈ power out ÷ efficiency. From 24 V to 5 V at 3 A (15 W) at 90%: input ≈ 16.7 W, ≈ 0.69 A, much less than the output current.",
            "Adjustable modules use a trimmer pot; always set the voltage with no load attached before connecting devices.",
            "Fake/overrated modules are common; LM2596 boards are realistically ~2 A continuous without extra cooling.",
          ],
          steps: [
            "Check Vin range and Iout.",
            "Set output with multimeter (no load).",
            "Connect load.",
            "Check temperature.",
            "Add filtering if noise matters.",
          ],
          example:
            "A solar 12 V system powers phones via a buck module set to 5.1 V; efficiency is ~88% compared with ~42% for a 7805.",
          mistakes: [
            "Connecting load before setting voltage.",
            "Exceeding real current rating.",
            "Reversed input polarity.",
          ],
          practice: ["Set an LM2596 to 5 V.", "Calculate input current.", "Measure efficiency."],
        },
        [
          Q("Buck duty cycle ≈", ["Vout/Vin", "Vin/Vout", "1 − Vout", "Vin × Vout"], 0, "Ideal."),
          Q(
            "Set an adjustable buck module…",
            ["Before connecting the load", "After connecting", "Never", "With load shorted"],
            0,
            "Safety.",
          ),
          Q("Typical buck efficiency?", ["85–95%", "40%", "10%", "100% exactly"], 0, "Switching."),
        ],
        calcLab(
          "Buck converter: 24 V → 5 V at 3 A, 90% efficient.",
          [
            { label: "Output power (W)", answer: 15, tol: 0, unit: "W" },
            { label: "Input power (W)", answer: 16.67, tol: 0.003, unit: "W" },
            { label: "Input current (A)", answer: 0.694, tol: 0.003, unit: "A" },
          ],
          "5 × 3; 15/0.9; 16.67/24.",
        ),
      ),
      L(
        "dc-boost",
        "Boost and buck-boost converters",
        9,
        "Boost converters raise voltage; buck-boost and SEPIC converters handle inputs above or below the output.",
        [
          UL(
            "Boost: Vout > Vin (e.g. 3.7 V Li-ion → 5 V).",
            "Input current > output current.",
            "MT3608, XL6009 modules.",
            "Buck-boost for wide-ranging batteries.",
            "Boost can't go below Vin (no off-switch by itself).",
            "Efficiency 80–92%.",
          ),
        ],
        {
          about: [
            "Power bank circuits boost a 3.7 V cell to 5 V. At 2 A output (10 W) and 90% efficiency, the cell supplies ~3 A.",
            "Boost converters pass input to output through the diode when off, so a separate switch is needed to cut the load.",
            "Ideal duty cycle: D = 1 − Vin/Vout.",
          ],
          steps: [
            "Check input range.",
            "Calculate input current.",
            "Choose module rating.",
            "Set output.",
            "Test under load.",
          ],
          example:
            "A 12 V LED strip on a 2S Li-ion pack (7.4 V) uses an XL6009 boost module to give steady brightness as the battery drains.",
          mistakes: [
            "Underestimating input current.",
            "Expecting boost to turn off load.",
            "Overloading small MT3608 modules.",
          ],
          practice: [
            "Calculate input current for a power bank.",
            "Set an MT3608 to 9 V.",
            "Explain buck-boost use cases.",
          ],
        },
        [
          Q(
            "Boost converter input current is…",
            ["Higher than output current", "Lower", "Equal always", "Zero"],
            0,
            "Power balance.",
          ),
          Q(
            "Boost ideal duty cycle?",
            ["1 − Vin/Vout", "Vout/Vin", "Vin/Vout", "0.5 always"],
            0,
            "Formula.",
          ),
          Q(
            "Buck-boost is for…",
            ["Inputs above or below output", "Only high inputs", "AC", "Nothing"],
            0,
            "Wide range.",
          ),
        ],
        calcLab(
          "Boost: 3.7 V → 5 V at 2 A, 90% efficiency.",
          [
            { label: "Output power (W)", answer: 10, tol: 0, unit: "W" },
            { label: "Input current (A)", answer: 3.003, tol: 0.003, unit: "A" },
            { label: "Ideal duty cycle (decimal)", answer: 0.26, tol: 0, unit: "" },
          ],
          "5 × 2; 10/(0.9 × 3.7); 1 − 3.7/5.",
        ),
      ),
      L(
        "dc-smps",
        "Switch-mode power supplies (SMPS)",
        10,
        "Modern chargers, laptop adapters and LED drivers are SMPS: they rectify mains directly and switch at high frequency.",
        [
          UL(
            "Mains → bridge → 400 V capacitor (~325 V DC).",
            "High-frequency switching (tens–hundreds of kHz).",
            "Small ferrite transformer for isolation.",
            "Optocoupler feedback regulates output.",
            "Output rectifier and filter.",
            "Light, efficient, but hazardous primary side.",
          ),
        ],
        {
          about: [
            "The primary side carries ~325 V DC that can remain in the capacitor after unplugging. Discharge it safely before touching.",
            "Common failures: bulging output capacitors, failed switching MOSFET, open fuse, dry joints, damaged startup resistor.",
            'SMPS units are also sold as enclosed "LED drivers" (12 V/24 V 5–30 A) used for CCTV and LED lighting.',
          ],
          steps: [
            "Identify primary/secondary sides.",
            "Unplug and discharge.",
            "Visual inspection.",
            "Test fuse, bridge, MOSFET.",
            "Replace faulty parts, test with a series bulb.",
          ],
          example:
            "A repair technician finds a TV power board with bulging 1,000 µF 25 V output capacitors; replacing them restores operation.",
          mistakes: [
            "Touching primary side while powered.",
            "Not discharging capacitor.",
            "Replacing fuse without finding the fault.",
          ],
          practice: [
            "Identify sections on a dead SMPS board.",
            "Find the optocoupler.",
            "Practise safe discharge.",
          ],
        },
        [
          Q(
            "SMPS primary capacitor voltage?",
            ["~325 V DC", "12 V", "5 V", "0 V"],
            0,
            "Rectified mains.",
          ),
          Q(
            "Isolation in SMPS is provided by…",
            ["Ferrite transformer and optocoupler", "Fuse", "Bridge", "LED"],
            0,
            "Isolation barrier.",
          ),
          Q(
            "Common SMPS failure?",
            ["Bulging output capacitors", "Plastic colour", "Label", "Cable length"],
            0,
            "Ageing.",
          ),
        ],
        orderLab(
          "Order the energy path in an SMPS adapter.",
          [
            "Mains input and fuse",
            "EMI filter",
            "Bridge rectifier",
            "400 V bulk capacitor",
            "Switching MOSFET and ferrite transformer",
            "Output rectifier and filter capacitors",
          ],
          "Mains to DC to high frequency to output.",
        ),
      ),
      L(
        "dc-compare",
        "Choosing linear vs switching",
        8,
        "Each regulation method has strengths; choosing correctly balances efficiency, noise and cost.",
        [
          TABLE(
            ["Factor", "Linear", "Switching"],
            ["Efficiency", "Low when Vin ≫ Vout", "High (85–95%)"],
            ["Noise", "Very low", "Switching ripple/EMI"],
            ["Heat", "High", "Low"],
            ["Complexity", "Simple", "More complex"],
            ["Best for", "Audio, sensors, small drops", "Battery, high current, big drops"],
          ),
        ],
        {
          about: [
            "A hybrid approach is common: a buck converter drops 12 V to 5.5 V efficiently, then an LDO makes a clean 5 V or 3.3 V.",
            "For battery systems, efficiency directly extends runtime.",
            "For sensitive analog measurement (ADC references, audio), linear regulation is preferred.",
          ],
          steps: [
            "Calculate voltage drop and current.",
            "Calculate linear heat.",
            "Consider noise sensitivity.",
            "Choose method.",
            "Consider hybrid.",
          ],
          example:
            "An ESP32 weather station on 12 V solar battery uses a buck to 5 V then an AMS1117-3.3 for low noise, saving ~60% energy compared with a pure linear chain.",
          mistakes: [
            "Linear from 24 V at high current.",
            "Switching supply for precision audio without filtering.",
            "Ignoring battery runtime.",
          ],
          practice: [
            "Compare losses for 12 → 5 V at 1 A both ways.",
            "Design a hybrid supply.",
            "List noise-sensitive circuits.",
          ],
        },
        [
          Q("Best for low-noise audio?", ["Linear", "Switching", "None", "Half-wave"], 0, "Quiet."),
          Q(
            "Best for battery efficiency?",
            ["Switching", "Linear", "Zener", "Resistor divider"],
            0,
            "Efficient.",
          ),
          Q(
            "Hybrid approach?",
            ["Buck then LDO", "Two Zeners", "Resistors only", "Transformer only"],
            0,
            "Combine.",
          ),
        ],
        calcLab(
          "12 V → 5 V at 1 A.",
          [
            { label: "Linear loss (W)", answer: 7, tol: 0, unit: "W" },
            { label: "Buck loss at 90% (W)", answer: 0.556, tol: 0.003, unit: "W" },
            { label: "Linear input power (W)", answer: 12, tol: 0, unit: "W" },
          ],
          "(12 − 5) × 1; 5/0.9 − 5; 12 × 1.",
        ),
      ),
    ]),
    chapter("Protection, testing and practice", "advanced", [
      L(
        "dc-cc-drivers",
        "Constant-current LED drivers",
        9,
        "LEDs need controlled current, not just voltage. Constant-current (CC) drivers keep current fixed as voltage varies.",
        [
          UL(
            "LED brightness depends on current.",
            "Small LEDs: series resistor.",
            "Power LEDs: CC drivers (350 mA, 700 mA, 1 A…).",
            "Driver output voltage range must cover LED string Vf total.",
            "Dimming via PWM or analog input.",
            "Mains LED bulbs contain small CC drivers.",
          ),
        ],
        {
          about: [
            "LED forward voltage drops as temperature rises; with a fixed voltage, current would rise and cause thermal runaway. CC drivers prevent this.",
            "A string of 10 × 3 W LEDs (Vf ≈ 3.2 V at 700 mA) needs a driver covering ~32 V at 700 mA.",
            "Series resistor for small LEDs: R = (Vsupply − Vf) ÷ I.",
          ],
          steps: [
            "Find LED Vf and current.",
            "Calculate string voltage.",
            "Choose driver range.",
            "Add heatsinking.",
            "Test current with meter.",
          ],
          example:
            "A street light repair replaces a failed 700 mA driver with a matching one; LED string voltage of 33 V is within the new driver's 24–40 V range.",
          mistakes: [
            "Driving power LEDs from voltage supplies without limiting.",
            "Driver voltage range too low.",
            "No heatsink.",
          ],
          practice: [
            "Calculate a series resistor for a red LED on 5 V.",
            "Choose a driver for a 6-LED string.",
            "Measure LED current.",
          ],
        },
        [
          Q(
            "Power LEDs should be driven by…",
            [
              "Constant-current drivers",
              "Unlimited voltage",
              "AC directly",
              "Batteries without resistors",
            ],
            0,
            "Current control.",
          ),
          Q(
            "LED Vf with temperature…",
            ["Decreases", "Increases", "Stays fixed", "Doubles"],
            0,
            "Runaway risk.",
          ),
          Q("Series resistor formula?", ["(Vs − Vf)/I", "Vs × I", "Vf/I", "I/Vs"], 0, "Ohm's law."),
        ],
        calcLab(
          "LED driving.",
          [
            {
              label: "Resistor for red LED (Vf 2 V, 20 mA) on 5 V (Ω)",
              answer: 150,
              tol: 0,
              unit: "Ω",
            },
            { label: "10 × 3.2 V LEDs: string voltage (V)", answer: 32, tol: 0, unit: "V" },
            { label: "Power at 700 mA (W)", answer: 22.4, tol: 0, unit: "W" },
          ],
          "3/0.02; 10 × 3.2; 32 × 0.7.",
        ),
      ),
      L(
        "dc-protection",
        "Protection: fuses, polarity and surges",
        9,
        "Protection prevents fires and damage when faults happen.",
        [
          UL(
            "Fuses (fast/slow) and PTC resettable fuses.",
            "Reverse polarity: series diode or P-MOSFET.",
            "Over-voltage: TVS diodes, crowbar circuits.",
            "Surge protection on mains: MOVs.",
            "Current limiting and foldback in supplies.",
            "Thermal shutdown in regulators.",
          ),
        ],
        {
          about: [
            "A series diode for reverse polarity loses ~0.7 V (or ~0.3 V Schottky); a P-MOSFET loses almost nothing.",
            "Fuse rating ~1.25–1.5 × normal current; slow-blow for loads with inrush (motors, capacitors).",
            "Lightning and grid surges in Tanzania damage many adapters; MOVs and surge protectors help.",
          ],
          steps: [
            "Identify fault risks.",
            "Choose fuse type and rating.",
            "Add reverse polarity protection.",
            "Add TVS/MOV.",
            "Test protection.",
          ],
          example:
            "A solar tracker board survives a reversed battery connection because of a P-MOSFET reverse polarity circuit.",
          mistakes: [
            "Oversized fuses.",
            "No reverse protection on battery inputs.",
            "No surge protection.",
          ],
          practice: [
            "Choose a fuse for 2 A load.",
            "Draw a P-MOSFET reverse protection circuit.",
            "List surge protection options.",
          ],
        },
        [
          Q(
            "Fuse rating typically…",
            ["1.25–1.5 × normal current", "10 × current", "Lower than current", "Any"],
            0,
            "Protection.",
          ),
          Q(
            "Low-loss reverse polarity protection?",
            ["P-MOSFET", "Series resistor", "Big capacitor", "LED"],
            0,
            "Low drop.",
          ),
          Q("MOVs protect against…", ["Surges", "Low voltage", "Ripple", "Heat"], 0, "Clamping."),
        ],
        matchLab(
          "Match protection to threat.",
          ["Fuse", "Reverse polarity MOSFET", "TVS/MOV"],
          [
            ["Short circuit in load", "Fuse"],
            ["Battery connected backwards", "Reverse polarity MOSFET"],
            ["Lightning surge on mains", "TVS/MOV"],
            ["Overcurrent from a jammed motor", "Fuse"],
            ["User swaps adapter polarity", "Reverse polarity MOSFET"],
            ["Voltage spike from inductive load", "TVS/MOV"],
          ],
          "Different faults, different protection.",
        ),
      ),
      L(
        "dc-bench",
        "Bench power supplies",
        9,
        "A variable bench supply with current limiting is the most important tool for safe electronics work.",
        [
          UL(
            "Adjustable voltage (0–30 V typical).",
            "Adjustable current limit (CC mode).",
            "CV/CC indicator.",
            "Output enable button.",
            "Display of V and A.",
            "Series/parallel channels on multi-output units.",
          ),
        ],
        {
          about: [
            "Current limiting protects new circuits: set a low limit (e.g. 100 mA); if the circuit has a short, the supply switches to CC and voltage drops instead of burning parts.",
            "CV mode: voltage held, current set by load. CC mode: current held at limit, voltage falls.",
            "A DIY bench supply can be built from a laptop adapter and a DC-DC module with CV/CC (e.g. XL4015 or DPS5005).",
          ],
          steps: [
            "Set voltage with output off.",
            "Set current limit.",
            "Enable output.",
            "Watch for CC mode.",
            "Increase limit carefully.",
          ],
          example:
            "A student powers a new Arduino shield at 5 V with 150 mA limit; the supply enters CC at 150 mA immediately, revealing a solder bridge.",
          mistakes: [
            "Setting limits too high.",
            "Changing voltage with load attached.",
            "Ignoring CC indicator.",
          ],
          practice: [
            "Set CV and CC on a supply.",
            "Test an LED with current limit.",
            "Build a DIY bench supply.",
          ],
        },
        [
          Q(
            "CC mode means…",
            ["Current limit reached; voltage drops", "Voltage constant", "Off", "AC"],
            0,
            "Limiting.",
          ),
          Q(
            "Safe first power-up current limit?",
            ["Low, e.g. 100 mA", "Max", "None", "10 A"],
            0,
            "Protection.",
          ),
          Q(
            "DIY bench supply module example?",
            ["DPS5005/XL4015", "7805 only", "Zener", "Fuse"],
            0,
            "CV/CC module.",
          ),
        ],
        calcLab(
          "Bench supply limits.",
          [
            {
              label: "LED with 20 mA limit at 12 V: max power (W)",
              answer: 0.24,
              tol: 0,
              unit: "W",
            },
            {
              label: "Short circuit at 150 mA limit, 0.5 Ω: voltage (V)",
              answer: 0.075,
              tol: 0,
              unit: "V",
            },
            { label: "Max power of 30 V 5 A supply (W)", answer: 150, tol: 0, unit: "W" },
          ],
          "12 × 0.02; 0.15 × 0.5; 30 × 5.",
        ),
      ),
      L(
        "dc-usb",
        "USB power and fast charging",
        9,
        "USB is the world's most common DC power standard.",
        [
          TABLE(
            ["Standard", "Voltage", "Current/power"],
            ["USB 2.0", "5 V", "0.5 A"],
            ["USB 3.0", "5 V", "0.9 A"],
            ["USB BC 1.2 charger", "5 V", "1.5 A"],
            ["QC 3.0", "3.6–12 V", "~18 W"],
            ["USB-C PD", "5/9/15/20 V (up to 48 V EPR)", "Up to 100–240 W"],
          ),
        ],
        {
          about: [
            "USB-PD chargers negotiate voltage with the device; a phone may request 9 V, a laptop 20 V.",
            "Cables matter: USB-C cables above 3 A (60 W) require an e-marker chip for 5 A.",
            "PD trigger boards let projects request 12 V or 20 V from USB-C chargers, useful for soldering irons and portable gear.",
          ],
          steps: [
            "Check device requirements.",
            "Choose charger with matching protocol.",
            "Use rated cable.",
            "Measure with a USB meter.",
            "Use PD triggers for projects.",
          ],
          example:
            "A TS100 soldering iron powered by a 65 W USB-C PD charger and a 20 V trigger cable becomes a portable workshop tool.",
          mistakes: [
            "Cheap cables limiting current.",
            "Expecting fast charge without protocol support.",
            "Drawing >0.5 A from old USB ports.",
          ],
          practice: [
            "Measure charging with a USB meter.",
            "Identify charger PD profiles from label.",
            "Use a PD trigger board.",
          ],
        },
        [
          Q("USB-C PD 20 V at 3.25 A gives…", ["65 W", "20 W", "100 W", "6.5 W"], 0, "V × A."),
          Q(
            "5 A USB-C cables need…",
            ["E-marker chip", "Thicker plug only", "Nothing", "Ferrite"],
            0,
            "Rating.",
          ),
          Q("USB 2.0 standard port current?", ["0.5 A", "3 A", "5 A", "0.05 A"], 0, "Spec."),
        ],
        calcLab(
          "USB power.",
          [
            { label: "PD 20 V × 3.25 A (W)", answer: 65, tol: 0, unit: "W" },
            { label: "Phone at 9 V × 2 A (W)", answer: 18, tol: 0, unit: "W" },
            {
              label: "Time to charge 15.4 Wh at 18 W with 80% eff (min)",
              answer: 64.17,
              tol: 0.003,
              unit: "min",
            },
          ],
          "20 × 3.25; 9 × 2; 15.4/(18 × 0.8) × 60.",
        ),
      ),
      L(
        "dc-wiring",
        "DC wiring, voltage drop and connectors",
        9,
        "Low-voltage DC suffers big losses in thin or long cables.",
        [
          UL(
            "Voltage drop = I × R (both conductors).",
            "Copper R = 0.0172 × L ÷ A (Ω, L in m, A in mm²).",
            "Keep drop below 3–5%.",
            "Connectors: barrel jacks (5.5/2.1, 5.5/2.5), XT60, Anderson, screw terminals.",
            "Polarity colours: red +, black −.",
            "Use ferrules and proper crimping.",
          ),
        ],
        {
          about: [
            "A 12 V 5 A LED string 10 m away using 0.75 mm² cable: loop 20 m → R = 0.0172 × 20/0.75 ≈ 0.459 Ω → drop ≈ 2.3 V (19%): too much.",
            "Barrel jacks look alike but 2.1 vs 2.5 mm pins cause loose connections; check polarity symbol on devices.",
            "For long runs use higher voltage (24 V) or thicker cable.",
          ],
          steps: [
            "Measure length.",
            "Calculate loop resistance.",
            "Calculate drop and %.",
            "Choose cable size.",
            "Use proper connectors.",
          ],
          example:
            "CCTV installers send 24 V AC or use 12 V supplies near cameras rather than long thin 12 V runs to avoid low-voltage resets at night when IR LEDs turn on.",
          mistakes: [
            "Thin cables for long runs.",
            "Wrong barrel size.",
            "Twisted wires without connectors.",
          ],
          practice: [
            "Calculate drops for 3 cable sizes.",
            "Identify barrel jack sizes.",
            "Crimp a connector.",
          ],
        },
        [
          Q(
            "Copper resistance formula uses…",
            ["0.0172 × L/A", "L × A", "A/L", "V/I"],
            0,
            "Resistivity.",
          ),
          Q("Acceptable DC drop?", ["3–5%", "20%", "50%", "0% only"], 0, "Design rule."),
          Q(
            "Common barrel jack sizes?",
            ["5.5/2.1 and 5.5/2.5 mm", "10/5 mm", "1/1 mm", "Only one size"],
            0,
            "Two common.",
          ),
        ],
        calcLab(
          "Voltage drop: 12 V 5 A, 10 m run, 0.75 mm² cable.",
          [
            { label: "Loop resistance (Ω)", answer: 0.4587, tol: 0.003, unit: "Ω" },
            { label: "Voltage drop (V)", answer: 2.293, tol: 0.003, unit: "V" },
            { label: "Drop with 2.5 mm² (V)", answer: 0.688, tol: 0.003, unit: "V" },
          ],
          "0.0172 × 20/0.75; × 5; 0.0172 × 20/2.5 × 5.",
        ),
      ),
      L(
        "dc-measure",
        "Measuring and testing power supplies",
        9,
        "Testing confirms voltage, ripple, regulation and protection.",
        [
          UL(
            "No-load voltage.",
            "Full-load voltage (load regulation).",
            "Ripple (scope or AC mV).",
            "Efficiency (input vs output power).",
            "Current limit/short-circuit test.",
            "Temperature after 30 minutes.",
          ),
        ],
        {
          about: [
            "Load regulation % = (V_noload − V_fullload) ÷ V_fullload × 100. Good supplies are below 1–2%.",
            "Use power resistors or electronic loads to test; resistors must be rated for the power.",
            "Many cheap adapters drop voltage heavily under load or have big ripple, causing resets in routers and cameras.",
          ],
          steps: [
            "Measure no-load V.",
            "Apply rated load.",
            "Measure V and ripple.",
            "Calculate regulation.",
            "Check temperature.",
          ],
          example:
            'A "12 V 2 A" adapter measures 12.3 V unloaded and 10.9 V at 2 A: 12.8% regulation; it causes camera reboots and is replaced.',
          mistakes: [
            "Testing only without load.",
            "Underrated load resistors.",
            "Ignoring ripple.",
          ],
          practice: [
            "Test an adapter with a load resistor.",
            "Calculate regulation.",
            "Measure ripple.",
          ],
        },
        [
          Q(
            "Load regulation compares…",
            ["No-load vs full-load voltage", "Price vs size", "AC vs DC", "Input vs fuse"],
            0,
            "Stability.",
          ),
          Q(
            "Load resistor for 12 V 2 A?",
            ["6 Ω, ≥24 W rated", "6 Ω, 0.25 W", "100 Ω", "1 Ω"],
            0,
            "R and power.",
          ),
          Q(
            "Good supplies have regulation…",
            ["Below 1–2%", "Above 20%", "Exactly 50%", "Unknown"],
            0,
            "Tight.",
          ),
        ],
        calcLab(
          "Adapter test.",
          [
            { label: "Load resistor for 12 V 2 A (Ω)", answer: 6, tol: 0, unit: "Ω" },
            { label: "Resistor power (W)", answer: 24, tol: 0, unit: "W" },
            { label: "Regulation: 12.3 V → 10.9 V (%)", answer: 12.84, tol: 0.003, unit: "%" },
          ],
          "12/2; 12 × 2; (12.3 − 10.9)/10.9.",
        ),
      ),
      L(
        "dc-repair",
        "Troubleshooting and repairing adapters",
        10,
        "Many power supply faults can be repaired cheaply with a systematic approach.",
        [
          UL(
            "Check output voltage first.",
            "Inspect: burnt parts, bulging caps, cracked joints.",
            "Test fuse continuity.",
            "Test bridge diodes and MOSFET.",
            "Check output diode and capacitors.",
            "Use a series bulb for first power-up.",
          ),
        ],
        {
          about: [
            "Symptom guide: no output & fuse blown → shorted MOSFET/bridge; no output & fuse OK → startup resistor/controller; low or pulsing output → output capacitors or feedback.",
            "Cables often fail at strain points near the plug: test continuity while flexing.",
            "A series incandescent bulb limits current during first power-up after repair, preventing explosions if a short remains.",
          ],
          steps: [
            "Unplug and discharge.",
            "Visual inspection.",
            "Test components out of circuit if unsure.",
            "Replace with correct ratings.",
            "Power up with bulb limiter and test.",
          ],
          example:
            "A laptop charger works only when the cable is bent; replacing the DC cable section restores it for TSh 5,000 instead of buying a new charger.",
          mistakes: [
            "Working live on primary side.",
            "Wrong replacement ratings.",
            "Skipping bulb limiter.",
          ],
          practice: [
            "Repair a broken adapter cable.",
            "Replace output capacitors.",
            "Build a bulb limiter (with supervision).",
          ],
        },
        [
          Q(
            "Blown fuse in SMPS often means…",
            ["Shorted MOSFET or bridge", "Bad cable", "Low load", "Nothing"],
            0,
            "Root cause.",
          ),
          Q(
            "Pulsing/low output suggests…",
            ["Output capacitors or feedback issue", "Fuse blown", "Too much power", "Nothing"],
            0,
            "Secondary.",
          ),
          Q(
            "Series bulb limiter is used for…",
            [
              "Safe first power-up after repair",
              "Lighting the room",
              "Measuring ripple",
              "Charging",
            ],
            0,
            "Current limit.",
          ),
        ],
        orderLab(
          "Order the adapter repair process.",
          [
            "Unplug and discharge the bulk capacitor",
            "Measure output and note symptoms",
            "Visually inspect for damage",
            "Test fuse, bridge, MOSFET and capacitors",
            "Replace faulty parts with correct ratings",
            "Power up through a bulb limiter and test under load",
          ],
          "Safety first, then diagnose, repair, verify.",
        ),
      ),
      L(
        "dc-design-project",
        "Project: build a 5 V/3.3 V dual supply",
        9,
        "Design a breadboard-friendly supply from a 12 V adapter giving 5 V (2 A) and 3.3 V (0.5 A).",
        [
          UL(
            "Input: 12 V adapter with fuse and reverse protection.",
            "Stage 1: buck converter to 5 V.",
            "Stage 2: LDO 5 V → 3.3 V.",
            "Capacitors on each rail.",
            "LED indicators with resistors.",
            "Test load regulation and ripple.",
          ),
        ],
        {
          about: [
            "LDO from 5 V to 3.3 V at 0.5 A dissipates 0.85 W; an AMS1117 in SOT-223 needs copper area or a small heatsink.",
            "Total input current from 12 V considering 90% buck efficiency is modest, so a 12 V 2 A adapter is ample.",
            "LED indicator resistor: (5 − 2)/0.005 = 600 Ω (use 680 Ω) for a dim, efficient indicator.",
          ],
          steps: [
            "Draw schematic.",
            "Calculate losses and currents.",
            "Choose parts.",
            "Build and test each stage.",
            "Document results.",
          ],
          example:
            "A student builds the dual supply for her ESP32 and sensor projects; it replaces three separate USB adapters.",
          mistakes: ["No protection on input.", "Overloading LDO thermally.", "No decoupling."],
          practice: ["Draw the schematic.", "Calculate input current.", "Build and test."],
        },
        [
          Q("LDO loss 5 → 3.3 V at 0.5 A?", ["0.85 W", "1.65 W", "2.5 W", "0 W"], 0, "1.7 × 0.5."),
          Q(
            "Stage 1 for efficiency?",
            ["Buck converter", "Zener", "Resistor", "7805 from 12 V"],
            0,
            "Big drop.",
          ),
          Q(
            "Indicator LED resistor at 5 V, 5 mA (Vf 2 V)?",
            ["600 Ω", "60 Ω", "6 kΩ", "6 Ω"],
            0,
            "3/0.005.",
          ),
        ],
        calcLab(
          "Dual supply calculations.",
          [
            {
              label: "5 V rail total power incl. LDO input 0.5 A (W) (2 A + 0.5 A)",
              answer: 12.5,
              tol: 0,
              unit: "W",
            },
            { label: "Input power from 12 V at 90% (W)", answer: 13.89, tol: 0.003, unit: "W" },
            { label: "Input current (A)", answer: 1.157, tol: 0.003, unit: "A" },
          ],
          "5 × 2.5; 12.5/0.9; 13.89/12.",
        ),
      ),
      L(
        "dc-solar-dc",
        "DC power from batteries and solar",
        8,
        "Many off-grid projects run directly from 12/24 V DC systems without inverters.",
        [
          UL(
            "DC-DC converters for 5 V USB and 3.3 V logic.",
            "Low-voltage disconnect protects batteries.",
            "Wide-input converters (8–36 V) handle charging voltages up to 14.6 V.",
            "Avoid inverter losses for DC loads.",
            "Car-grade converters handle spikes.",
            "Fuse every branch.",
          ),
        ],
        {
          about: [
            "Battery voltage varies: a 12 V lead-acid ranges ~11–14.4 V, so converters must accept the full range.",
            "Running a 10 W router from 12 V DC via a converter (~90%) is more efficient than using an inverter (~85%) plus adapter (~85%).",
            "Quiescent current of converters matters for systems running 24/7.",
          ],
          steps: [
            "List DC loads.",
            "Choose converters with wide input.",
            "Add fuses.",
            "Add LVD.",
            "Measure efficiency and standby current.",
          ],
          example:
            "A rural shop powers phones, a router and LED lights all on 12 V DC, cutting energy use by about 25% compared with an inverter setup.",
          mistakes: [
            "Converters with narrow input ranges.",
            "No fuses.",
            "Ignoring standby consumption.",
          ],
          practice: [
            "Calculate DC vs inverter efficiency.",
            "Choose a wide-input converter.",
            "Design a DC distribution board.",
          ],
        },
        [
          Q(
            "Why prefer DC-DC for DC loads?",
            ["Avoids double conversion losses", "Looks better", "Cheaper cables", "No reason"],
            0,
            "Efficiency.",
          ),
          Q(
            "12 V lead-acid voltage range?",
            ["~11–14.4 V", "Exactly 12 V", "5–6 V", "20–30 V"],
            0,
            "Varies.",
          ),
          Q(
            "Every DC branch needs…",
            ["A fuse", "An inverter", "A transformer", "Nothing"],
            0,
            "Protection.",
          ),
        ],
        calcLab(
          "Router 10 W: DC-DC vs inverter + adapter.",
          [
            { label: "Battery power via DC-DC at 90% (W)", answer: 11.11, tol: 0.003, unit: "W" },
            {
              label: "Battery power via inverter 85% × adapter 85% (W)",
              answer: 13.84,
              tol: 0.003,
              unit: "W",
            },
            { label: "Daily saving over 24 h (Wh)", answer: 65.52, tol: 0.01, unit: "Wh" },
          ],
          "10/0.9; 10/0.7225; (13.84 − 11.11) × 24.",
        ),
      ),
      L(
        "dc-noise",
        "Noise, decoupling and grounding",
        9,
        "Clean power is essential for microcontrollers, radios and analog circuits.",
        [
          UL(
            "Decoupling: 100 nF ceramic near every IC power pin.",
            "Bulk capacitors (10–470 µF) for load steps.",
            "LC or ferrite filters for switching noise.",
            "Star grounding for mixed analog/digital.",
            "Short, wide power traces.",
            "Separate motor and logic supplies where possible.",
          ),
        ],
        {
          about: [
            "Motors and relays inject noise and voltage dips that reset microcontrollers; separate supplies and flyback diodes help.",
            "ESP32 Wi-Fi bursts draw ~400–500 mA peaks; a 470 µF bulk capacitor near the module prevents brownouts.",
            "LC filter cutoff f = 1/(2π√(LC)); choose well below switching frequency.",
          ],
          steps: [
            "Add decoupling caps.",
            "Add bulk capacitance.",
            "Filter switching noise.",
            "Plan grounds.",
            "Test with scope.",
          ],
          example:
            "An ESP32 project resets whenever a relay clicks; adding a flyback diode, 470 µF capacitor and separate relay supply fixes it.",
          mistakes: [
            "No decoupling.",
            "Shared thin ground for motors and logic.",
            "No flyback diodes.",
          ],
          practice: [
            "Add decoupling to a board.",
            "Calculate LC filter cutoff.",
            "Fix a brownout issue.",
          ],
        },
        [
          Q(
            "Typical decoupling capacitor?",
            ["100 nF ceramic", "1 F", "1 pF", "No capacitor"],
            0,
            "Standard.",
          ),
          Q(
            "ESP32 brownouts fixed by…",
            [
              "Bulk capacitor near module and good supply",
              "Longer wires",
              "Removing ground",
              "Smaller supply",
            ],
            0,
            "Peaks.",
          ),
          Q("LC filter cutoff formula?", ["1/(2π√(LC))", "L × C", "2πLC", "L/C"], 0, "Resonance."),
        ],
        calcLab(
          "LC filter: L = 10 µH, C = 100 µF.",
          [
            {
              label: "L × C (in nano-units: 10 µH × 100 µF = ? × 10⁻⁹)",
              answer: 1,
              tol: 0,
              unit: "×10⁻⁹ s²",
            },
            { label: "Cutoff frequency (Hz)", answer: 5033, tol: 0.003, unit: "Hz" },
            { label: "Ratio to 150 kHz switching (×)", answer: 29.8, tol: 0.003, unit: "×" },
          ],
          "10e-6 × 100e-6 = 1e-9; f = 1/(2π × √1e-9); 150,000/5033.",
        ),
      ),
      L(
        "dc-safety",
        "Power supply safety",
        9,
        "Mains-connected supplies can kill. Safety rules are non-negotiable.",
        [
          UL(
            "Work on low-voltage sides when possible.",
            "Unplug and discharge capacitors before touching.",
            "Use isolation transformers for live mains work.",
            "One hand rule near high voltage.",
            "Proper enclosures, strain relief and earthing.",
            "Never bypass fuses.",
          ),
        ],
        {
          about: [
            "Current through the chest above ~30 mA can cause fibrillation. Mains and charged 400 V capacitors are lethal.",
            "Bleeder resistors and discharge tools (resistor with insulated leads) make capacitors safe; measure to confirm.",
            "Class II (double insulated) adapters have the square-in-square symbol; metal enclosures must be earthed.",
          ],
          steps: [
            "Plan work.",
            "Isolate and discharge.",
            "Measure to confirm safe.",
            "Use PPE and insulated tools.",
            "Enclose and test before handing back.",
          ],
          example:
            "A technician measures 310 V on a capacitor 5 minutes after unplugging an SMPS; he discharges it with a 2.2 kΩ 5 W resistor before working.",
          mistakes: [
            "Assuming unplugged = safe.",
            "Bypassing fuses with wire.",
            "Open-frame supplies without enclosures.",
          ],
          practice: [
            "Make a capacitor discharge tool.",
            "Identify Class II symbols.",
            "Write a safety checklist.",
          ],
        },
        [
          Q(
            "After unplugging an SMPS, the bulk capacitor…",
            ["May still hold lethal voltage", "Is always safe", "Is AC", "Is 5 V"],
            0,
            "Discharge.",
          ),
          Q(
            "Square-in-square symbol means…",
            ["Double insulated (Class II)", "Earthed", "Waterproof", "Recyclable"],
            0,
            "Insulation.",
          ),
          Q(
            "Bypassing a fuse with wire is…",
            ["Dangerous and forbidden", "Fine", "Better", "Required"],
            0,
            "Fire risk.",
          ),
        ],
        calcLab(
          "Capacitor discharge with 2.2 kΩ resistor.",
          [
            { label: "Initial current at 310 V (A)", answer: 0.1409, tol: 0.003, unit: "A" },
            { label: "Initial power (W)", answer: 43.68, tol: 0.003, unit: "W" },
            { label: "Time constant with 100 µF (s)", answer: 0.22, tol: 0, unit: "s" },
          ],
          "310/2200; 310²/2200; 2200 × 100e-6.",
        ),
      ),
      L(
        "dc-capstone",
        "Capstone: power supply design report",
        10,
        "Design and document a power supply for a real application.",
        [
          UL(
            "Requirements (loads, voltages, currents).",
            "Architecture (linear, buck, boost, hybrid).",
            "Calculations: ratings, heat, ripple, efficiency.",
            "Protection plan.",
            "Bill of materials and cost.",
            "Test plan and results.",
          ),
        ],
        {
          about: [
            "A professional report includes a block diagram, schematic, calculations, component choices with justification and test results.",
            "Test plan covers no-load/full-load voltages, ripple, temperature, short-circuit behaviour and reverse polarity.",
            "Good documentation helps repairs, approvals and client trust.",
          ],
          steps: [
            "Gather requirements.",
            "Design architecture.",
            "Calculate.",
            "Build and test.",
            "Write the report.",
          ],
          example:
            "A team designs a 12 V → 5 V/3.3 V supply for a school IoT kit, documenting 89% efficiency and safe short-circuit behaviour.",
          mistakes: ["No test results.", "No justification.", "Ignoring protection."],
          practice: ["Pick an application.", "Complete the design.", "Write the report."],
        },
        [
          Q(
            "Report must include…",
            ["Calculations, protection and test results", "Only photos", "Only price", "Nothing"],
            0,
            "Complete.",
          ),
          Q(
            "Test plan includes…",
            ["Short-circuit and reverse polarity tests", "Only colour", "Nothing", "Weight"],
            0,
            "Robustness.",
          ),
          Q(
            "Documentation helps…",
            ["Repairs and client trust", "Nothing", "Increase ripple", "Remove fuses"],
            0,
            "Value.",
          ),
        ],
        calcLab(
          "Report numbers: input 12 V 1.2 A; outputs 5 V 1.6 A and 3.3 V 0.4 A.",
          [
            { label: "Input power (W)", answer: 14.4, tol: 0, unit: "W" },
            { label: "Output power (W)", answer: 9.32, tol: 0, unit: "W" },
            { label: "Overall efficiency (%)", answer: 64.72, tol: 0.003, unit: "%" },
          ],
          "12 × 1.2; 8 + 1.32; 9.32/14.4.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "A 12 V 1 A router on a 12 V 3 A adapter…",
      ["Works safely", "Burns", "Gets 3 A forced", "Won't work"],
      0,
      "Current is drawn.",
    ),
    Q("Peak of 12 V RMS?", ["≈17 V", "12 V", "24 V", "8.5 V"], 0, "× 1.414."),
    Q("Bridge rectifier loses about…", ["1.4 V", "0 V", "5 V", "0.1 V"], 0, "Two diodes."),
    Q("Ripple at 1 A with 4,700 µF (100 Hz)?", ["≈2.1 V", "≈21 V", "≈0.2 V", "0 V"], 0, "I/(fC)."),
    Q(
      "7805 from 12 V at 0.5 A dissipates…",
      ["3.5 W", "2.5 W", "6 W", "0.5 W"],
      0,
      "(12 − 5) × 0.5.",
    ),
    Q("LM317 Vout formula?", ["1.25 × (1 + R2/R1)", "R1/R2", "5 V", "Vin − 1.25"], 0, "Reference."),
    Q(
      "Buck converter efficiency is typically…",
      ["85–95%", "20–40%", "100%", "5%"],
      0,
      "Switching.",
    ),
    Q(
      "Boost converter input current vs output current?",
      ["Higher", "Lower", "Equal", "Zero"],
      0,
      "Power balance.",
    ),
    Q(
      "SMPS bulk capacitor after unplugging…",
      ["May still be lethal; discharge it", "Is always safe", "Is 5 V", "Is empty"],
      0,
      "Safety.",
    ),
    Q(
      "CC mode on a bench supply indicates…",
      ["Current limit reached", "Constant voltage", "Off", "AC output"],
      0,
      "Limit.",
    ),
    Q(
      "Voltage drop on long thin 12 V cables is solved by…",
      ["Thicker cable or higher voltage", "Thinner cable", "Longer cable", "Nothing"],
      0,
      "Ohm's law.",
    ),
    Q(
      "ESP32 brownouts during Wi-Fi are fixed by…",
      ["Adequate supply and bulk capacitor", "Removing ground", "Higher resistance", "Unplugging"],
      0,
      "Peak current.",
    ),
  ],
};
