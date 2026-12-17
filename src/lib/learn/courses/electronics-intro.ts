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
const L = (
  id: string,
  title: string,
  min: number,
  intro: string,
  key: Parameters<typeof lesson>[4][number],
  d: D,
  quiz: QQ[],
  lab: LabT,
) => lesson(id, title, min, intro, [key, ...deep(d)], quiz, lab);

export const course: LearnCourse = {
  slug: "introduction-to-electronics",
  app: "electronics",
  title: E("Introduction to Electronics"),
  tagline: E(
    "Understand how electronics works: voltage, current, resistance, Ohm's law, power, series and parallel circuits, components, AC and DC, semiconductors, sensors and simple systems, with a calculation or practical lab in every lesson.",
  ),
  chapters: [
    chapter("Electrical fundamentals", "beginner", [
      L(
        "ei-what",
        "What electronics is",
        8,
        "Electronics controls the flow of electricity to process information, sense the world and drive devices: phones, chargers, solar controllers, Arduino projects and more.",
        TABLE(
          ["Area", "Examples"],
          ["Power electronics", "Chargers, inverters, solar charge controllers"],
          ["Digital electronics", "Microcontrollers, computers, logic"],
          ["Analog electronics", "Amplifiers, sensors, audio"],
          ["Communication", "Radios, Wi-Fi, mobile networks"],
          ["Embedded systems", "Arduino, ESP32 projects, smart devices"],
        ),
        {
          about: [
            "Electrical engineering often deals with large power (grids, motors); electronics usually deals with smaller voltages and currents to control, sense and compute. They overlap a lot.",
            "Every electronic system has the same building blocks: a power source, components that control current, a load that does work, and connections (wires, PCB tracks).",
            "Learning path: fundamentals (this course) → multimeter and breadboard skills → components → soldering → troubleshooting → microcontrollers and IoT.",
          ],
          steps: [
            "List 10 electronic devices around you.",
            "Identify the power source of each.",
            "Guess what each device senses or controls.",
            "Open a broken (unplugged) device safely to look inside.",
            "Note the components you recognise.",
          ],
          example:
            "A phone charger converts 230 V AC from the wall into 5 V DC. Inside are a transformer or switching circuit, diodes, capacitors and a small controller chip.",
          mistakes: [
            "Opening devices while plugged in.",
            "Thinking electronics is only for experts.",
            "Skipping fundamentals and jumping to complex projects.",
          ],
          practice: [
            "List 10 devices and their power sources.",
            "Find a broken device and identify 5 components.",
            "Write one project you'd like to build after this course.",
          ],
        },
        [
          Q(
            "A phone charger mainly…",
            [
              "Converts AC mains to low-voltage DC",
              "Generates electricity",
              "Stores data",
              "Amplifies sound",
            ],
            0,
            "Power conversion.",
          ),
          Q(
            "Which is an embedded system?",
            ["An ESP32 weather station", "A wooden chair", "A paper notebook", "A bicycle bell"],
            0,
            "Microcontroller-based.",
          ),
          Q(
            "Every circuit needs…",
            ["A source, a load and a complete path", "Only a battery", "Only wires", "A computer"],
            0,
            "Basic circuit.",
          ),
        ],
        matchLab(
          "Match each device to its area of electronics.",
          ["Power electronics", "Digital", "Communication"],
          [
            ["Solar charge controller", "Power electronics"],
            ["Microcontroller", "Digital"],
            ["Wi-Fi router", "Communication"],
            ["Inverter", "Power electronics"],
            ["Logic gate IC", "Digital"],
            ["FM radio", "Communication"],
          ],
          "Power conversion, logic, signals over distance.",
        ),
      ),
      L(
        "ei-charge",
        "Charge, current and voltage",
        10,
        "Current is the flow of electric charge. Voltage is the push that makes charge flow. Together they describe what happens in every circuit.",
        TABLE(
          ["Quantity", "Symbol", "Unit", "Measured with"],
          ["Charge", "Q", "coulomb (C)", "—"],
          ["Current", "I", "ampere (A)", "Ammeter (in series)"],
          ["Voltage", "V", "volt (V)", "Voltmeter (in parallel)"],
          ["Resistance", "R", "ohm (Ω)", "Ohmmeter (power off)"],
        ),
        {
          about: [
            "Water analogy: voltage is like water pressure, current is like the flow rate, and resistance is like a narrow pipe. More pressure or a wider pipe means more flow.",
            "Current: 1 ampere = 1 coulomb per second. Common values: an LED ~10–20 mA, a phone charging ~1–3 A, a kettle ~8–10 A.",
            'Voltage is always measured between two points. "5 V" means 5 V relative to ground (0 V). Common values: AA cell 1.5 V, USB 5 V, car battery 12 V, Tanzania mains 230 V AC.',
          ],
          steps: [
            "Write the units of V, I and R.",
            "Convert mA to A (÷ 1000).",
            "List voltages of devices you own.",
            "Draw the water analogy.",
            "Identify where current flows in a torch.",
          ],
          example:
            "A torch with 2 AA batteries (3 V) lights an LED drawing 20 mA (0.02 A). In 1 hour, charge moved = 0.02 A × 3600 s = 72 C.",
          mistakes: [
            "Mixing up voltage and current.",
            "Forgetting to convert mA to A.",
            'Thinking voltage "flows" (current flows; voltage pushes).',
          ],
          practice: [
            "Convert 250 mA, 1.5 A and 20 mA.",
            "Find the voltage rating of 5 devices.",
            "Calculate charge for 0.5 A over 10 minutes.",
          ],
        },
        [
          Q("Unit of current?", ["Ampere", "Volt", "Ohm", "Watt"], 0, "A."),
          Q(
            "Voltage is measured…",
            ["Across two points (in parallel)", "In series only", "With a ruler", "In amperes"],
            0,
            "Potential difference.",
          ),
          Q("20 mA equals…", ["0.02 A", "20 A", "2 A", "0.2 A"], 0, "÷ 1000."),
        ],
        calcLab(
          "Unit conversions and charge (Q = I × t).",
          [
            { label: "Convert 350 mA to amperes", answer: 0.35, tol: 0.001, unit: "A" },
            { label: "Convert 2.2 kΩ to ohms", answer: 2200, tol: 0, unit: "Ω" },
            {
              label: "Charge moved by 0.5 A for 10 minutes (coulombs)",
              answer: 300,
              tol: 0,
              unit: "C",
            },
          ],
          "350 ÷ 1000; 2.2 × 1000; 0.5 × 600.",
        ),
      ),
      L(
        "ei-resistance",
        "Resistance and Ohm's law",
        10,
        "Resistance opposes current. Ohm's law links voltage, current and resistance: V = I × R.",
        TABLE(
          ["Find", "Formula", "Example"],
          ["Voltage", "V = I × R", "0.02 A × 150 Ω = 3 V"],
          ["Current", "I = V ÷ R", "5 V ÷ 1000 Ω = 5 mA"],
          ["Resistance", "R = V ÷ I", "12 V ÷ 0.5 A = 24 Ω"],
        ),
        {
          about: [
            "Resistance depends on material, length, thickness and temperature. Copper wires have very low resistance; resistors are made to have specific values.",
            "Ohm's law triangle: cover the quantity you want. V on top; I and R at the bottom. It's the most used formula in electronics.",
            "Units must match: volts, amperes, ohms. Convert mA and kΩ first, or use the shortcut V = mA × kΩ.",
          ],
          steps: [
            "Write the known values with units.",
            "Convert to base units.",
            "Choose the right form of Ohm's law.",
            "Calculate.",
            "Check the answer makes sense.",
          ],
          example:
            "An LED needs about 20 mA from a 5 V Arduino pin, with 2 V across the LED. The resistor drops 3 V, so R = 3 V ÷ 0.02 A = 150 Ω. Use the next standard value, 150 Ω or 220 Ω.",
          mistakes: [
            "Using mA as A without converting.",
            "Forgetting the LED's own voltage drop.",
            "Rounding to a smaller resistor (more current).",
          ],
          practice: [
            "Calculate current through 1 kΩ at 9 V.",
            "Find the resistor for a 12 V LED circuit.",
            "Explain Ohm's law to a friend.",
          ],
        },
        [
          Q("Ohm's law?", ["V = I × R", "P = V ÷ I", "R = V × I", "I = R ÷ V"], 0, "Fundamental."),
          Q("9 V across 1 kΩ gives…", ["9 mA", "9 A", "0.9 mA", "90 mA"], 0, "9 ÷ 1000."),
          Q(
            "If resistance doubles with the same voltage, current…",
            ["Halves", "Doubles", "Stays the same", "Becomes zero"],
            0,
            "Inverse.",
          ),
        ],
        calcLab(
          "Ohm's law practice.",
          [
            { label: "Current through 470 Ω at 5 V (mA)", answer: 10.64, tol: 0.003, unit: "mA" },
            {
              label: "Voltage across 220 Ω carrying 15 mA (V)",
              answer: 3.3,
              tol: 0.001,
              unit: "V",
            },
            {
              label: "LED resistor: 12 V supply, LED 2 V, 20 mA (Ω)",
              answer: 500,
              tol: 0,
              unit: "Ω",
            },
          ],
          "5 ÷ 470 × 1000; 0.015 × 220; (12 − 2) ÷ 0.02.",
        ),
      ),
      L(
        "ei-power",
        "Power and energy",
        9,
        "Power is how fast energy is used or delivered. It decides heat, battery life and component ratings.",
        TABLE(
          ["Formula", "Use"],
          ["P = V × I", "General power"],
          ["P = I² × R", "Heat in a resistor (known current)"],
          ["P = V² ÷ R", "Heat in a resistor (known voltage)"],
          ["E = P × t", "Energy (Wh = W × hours)"],
        ),
        {
          about: [
            "Components have power ratings: common resistors are ¼ W or ½ W. If calculated power exceeds the rating, the resistor overheats; choose at least double the calculated value.",
            "Energy in Wh or kWh is what you pay for (TANESCO units are kWh) and what batteries store. A 100 W bulb for 10 hours uses 1 kWh.",
            "Battery capacity: Wh = V × Ah. A 12 V 100 Ah battery stores about 1,200 Wh (less usable depending on depth of discharge).",
          ],
          steps: [
            "Identify V and I (or R).",
            "Choose the right power formula.",
            "Calculate power.",
            "Compare with ratings.",
            "Calculate energy for the running time.",
          ],
          example:
            "A resistor carries 50 mA with 10 V across it: P = 10 × 0.05 = 0.5 W. A ¼ W resistor would overheat; use a 1 W resistor.",
          mistakes: [
            "Ignoring power ratings.",
            "Confusing W and Wh.",
            "Forgetting that heat increases with I².",
          ],
          practice: [
            "Calculate a fridge's daily kWh.",
            "Check if a ¼ W resistor is safe in a circuit.",
            "Find Wh of your power bank.",
          ],
        },
        [
          Q("Power formula?", ["P = V × I", "P = V ÷ I", "P = I ÷ R", "P = R × t"], 0, "Watts."),
          Q(
            "A 100 W bulb for 10 hours uses…",
            ["1 kWh", "10 kWh", "100 kWh", "0.1 kWh"],
            0,
            "100 × 10 = 1000 Wh.",
          ),
          Q(
            "If calculated power is 0.4 W, choose a resistor rated…",
            ["1 W (≥ 2× margin)", "¼ W", "⅛ W", "0.1 W"],
            0,
            "Safety margin.",
          ),
        ],
        calcLab(
          "Power and energy.",
          [
            { label: "Power of a 12 V device drawing 2.5 A (W)", answer: 30, tol: 0, unit: "W" },
            { label: "Energy used by it in 8 hours (Wh)", answer: 240, tol: 0, unit: "Wh" },
            {
              label: "Power in a 100 Ω resistor with 5 V across it (W)",
              answer: 0.25,
              tol: 0.001,
              unit: "W",
            },
          ],
          "12 × 2.5; 30 × 8; 5² ÷ 100.",
        ),
      ),
      L(
        "ei-circuits",
        "Circuits, schematics and symbols",
        9,
        "A circuit is a closed path for current. Schematics use standard symbols to show how components connect.",
        TABLE(
          ["Symbol name", "Component"],
          ["Two parallel lines (long/short)", "Cell/battery"],
          ["Zigzag or rectangle", "Resistor"],
          ["Triangle with bar", "Diode"],
          ["Triangle with bar + arrows out", "LED"],
          ["Two parallel plates", "Capacitor"],
          ["Broken line with lever", "Switch"],
          ["Three lines decreasing", "Ground"],
        ),
        {
          about: [
            "Open circuit: a break in the path, no current. Closed circuit: complete path, current flows. Short circuit: a very low-resistance path that bypasses the load, causing high current, heat and damage.",
            "Conventional current flows from + to −. Electrons actually move the other way, but all circuit analysis uses conventional current.",
            "Schematics show connections, not physical layout. Dots mark wire junctions; crossing lines without a dot are not connected.",
          ],
          steps: [
            "Learn 10 basic symbols.",
            "Draw a battery, switch, resistor and LED circuit.",
            "Trace current from + to −.",
            "Identify open and closed states.",
            "Spot possible short circuits.",
          ],
          example:
            "A torch schematic: battery → switch → resistor → LED → back to battery. Pressing the switch closes the circuit and the LED lights.",
          mistakes: [
            "Confusing schematic with physical layout.",
            "Shorting battery terminals.",
            "Missing junction dots.",
          ],
          practice: [
            "Draw a torch schematic.",
            "Identify symbols in a simple circuit diagram.",
            "Explain open vs short circuit.",
          ],
        },
        [
          Q(
            "A short circuit is…",
            [
              "A low-resistance path causing high current",
              "An open switch",
              "A long wire",
              "A safe circuit",
            ],
            0,
            "Dangerous.",
          ),
          Q(
            "Crossing wires without a dot are…",
            ["Not connected", "Connected", "Shorted", "Grounded"],
            0,
            "Schematic convention.",
          ),
          Q(
            "Conventional current flows…",
            ["From + to −", "From − to +", "Nowhere", "Only in AC"],
            0,
            "Convention.",
          ),
        ],
        orderLab(
          "Order the components along the current path in a torch (from battery +).",
          [
            "Battery positive terminal",
            "Switch",
            "Current-limiting resistor",
            "LED anode",
            "LED cathode",
            "Battery negative terminal",
          ],
          "Follow conventional current around the loop.",
        ),
      ),
      L(
        "ei-series-parallel",
        "Series and parallel circuits",
        10,
        "Components can connect in series (one path) or parallel (multiple paths). Each arrangement behaves differently.",
        TABLE(
          ["", "Series", "Parallel"],
          ["Current", "Same through all", "Splits between branches"],
          ["Voltage", "Splits across components", "Same across all branches"],
          ["Total resistance", "R = R1 + R2 + …", "1/R = 1/R1 + 1/R2 + …"],
          ["If one fails (open)", "All stop", "Others keep working"],
        ),
        {
          about: [
            "Two equal resistors in parallel give half the resistance: 1 kΩ ∥ 1 kΩ = 500 Ω. For two resistors: R = (R1 × R2) ÷ (R1 + R2).",
            "House wiring uses parallel connections so each appliance gets full voltage and works independently.",
            "Voltage dividers use series resistors: Vout = Vin × R2 ÷ (R1 + R2). They're used to read sensors and scale voltages for microcontrollers.",
          ],
          steps: [
            "Identify series and parallel groups.",
            "Combine series resistors by adding.",
            "Combine parallel resistors with the formula.",
            "Find total current with Ohm's law.",
            "Find individual voltages/currents.",
          ],
          example:
            "A 12 V solar sensor signal must be read by a 3.3 V ESP32 input. A divider with R1 = 27 kΩ and R2 = 10 kΩ gives 12 × 10 ÷ 37 ≈ 3.24 V.",
          mistakes: [
            "Adding parallel resistors directly.",
            "Assuming current splits equally with unequal resistors.",
            "Connecting 12 V straight to a 3.3 V input.",
          ],
          practice: [
            "Calculate 3 series and 3 parallel combinations.",
            "Design a 5 V to 3.3 V divider.",
            "Explain why homes use parallel wiring.",
          ],
        },
        [
          Q(
            "Total of 100 Ω and 220 Ω in series?",
            ["320 Ω", "68.75 Ω", "120 Ω", "22,000 Ω"],
            0,
            "Add.",
          ),
          Q("Two 1 kΩ in parallel?", ["500 Ω", "2 kΩ", "1 kΩ", "0 Ω"], 0, "Half."),
          Q(
            "Homes use parallel wiring because…",
            [
              "Each appliance gets full voltage and works independently",
              "It's cheaper always",
              "Current is the same everywhere",
              "It uses less copper",
            ],
            0,
            "Independence.",
          ),
        ],
        calcLab(
          "Series, parallel and dividers.",
          [
            { label: "Series: 1 kΩ + 2.2 kΩ + 330 Ω (Ω)", answer: 3530, tol: 0, unit: "Ω" },
            { label: "Parallel: 1 kΩ ∥ 4 kΩ (Ω)", answer: 800, tol: 0, unit: "Ω" },
            {
              label: "Divider: Vin 5 V, R1 10 kΩ, R2 20 kΩ → Vout (V)",
              answer: 3.333,
              tol: 0.002,
              unit: "V",
            },
          ],
          "Add; (1000×4000)/(5000); 5 × 20/30.",
        ),
      ),
      L(
        "ei-acdc",
        "AC and DC",
        9,
        "DC (direct current) flows in one direction; AC (alternating current) changes direction many times per second.",
        TABLE(
          ["", "DC", "AC"],
          ["Direction", "One way", "Alternates"],
          ["Sources", "Batteries, solar panels, USB", "Mains, generators"],
          ["Tanzania mains", "—", "230 V, 50 Hz"],
          ["Used by", "Electronics, chargers, LEDs", "Motors, lighting, transmission"],
        ),
        {
          about: [
            "Most electronics run on DC internally. Power supplies (adapters, chargers) convert AC to DC using a transformer or switching converter, a rectifier and filter capacitors.",
            "Solar panels produce DC; inverters convert it to AC for household appliances. Charge controllers manage DC charging of batteries.",
            "230 V AC mains is dangerous. Beginners should work with low-voltage DC (under 24 V) and leave mains work to qualified electricians.",
          ],
          steps: [
            "Identify AC and DC devices at home.",
            "Read adapter labels: input and output.",
            "Note voltages and currents.",
            "Identify inverters and chargers.",
            "Practise only on low-voltage DC.",
          ],
          example:
            "A laptop adapter label: Input 100–240 V AC 50/60 Hz, Output 19.5 V DC 3.33 A. It converts mains AC to DC, giving 65 W.",
          mistakes: [
            "Working on mains as a beginner.",
            "Connecting AC to DC-only devices.",
            "Ignoring adapter output ratings.",
          ],
          practice: [
            "Read 3 adapter labels.",
            "Calculate output power for each.",
            "List DC and AC devices in your home.",
          ],
        },
        [
          Q(
            "Tanzania mains supply?",
            ["230 V AC, 50 Hz", "110 V DC", "12 V AC", "5 V DC"],
            0,
            "Standard.",
          ),
          Q("Solar panels produce…", ["DC", "AC", "Both always", "Neither"], 0, "Direct current."),
          Q(
            "Device that converts DC to AC?",
            ["Inverter", "Rectifier", "Resistor", "Fuse"],
            0,
            "Inverter.",
          ),
        ],
        calcLab(
          "Adapter labels.",
          [
            { label: "Output 19.5 V, 3.33 A: power (W)", answer: 64.94, tol: 0.002, unit: "W" },
            { label: "Phone charger 5 V, 2 A: power (W)", answer: 10, tol: 0, unit: "W" },
            { label: "Fast charger 9 V, 2 A: power (W)", answer: 18, tol: 0, unit: "W" },
          ],
          "P = V × I for each.",
        ),
      ),
      L(
        "ei-wires",
        "Wires, connectors and fuses",
        8,
        "Wires carry current; connectors join parts; fuses protect against overcurrent. Choosing them correctly prevents heat, voltage drop and fires.",
        TABLE(
          ["Item", "Key point"],
          ["Solid core wire", "Breadboards, fixed wiring"],
          ["Stranded wire", "Flexible; moving parts, battery leads"],
          ["Wire gauge (AWG/mm²)", "Thicker wire = more current, less voltage drop"],
          ["Dupont jumpers", "Prototyping"],
          ["Screw terminals / JST / XT60", "Secure power connections"],
          ["Fuse / polyfuse", "Breaks circuit on overcurrent"],
        ),
        {
          about: [
            "Voltage drop: V = I × R of the wire. Long, thin wires at high current lose voltage and heat up. In 12 V solar systems, use thick cables and short runs.",
            "Fuse rating: slightly above normal operating current (e.g. 1.25–1.5×) but below the wire's safe current. Place it close to the battery positive terminal.",
            "Colour conventions: red for +, black for − (DC). Consistent colours prevent mistakes.",
          ],
          steps: [
            "Estimate maximum current.",
            "Choose wire size.",
            "Choose connectors rated above the current.",
            "Select a fuse rating.",
            "Label and colour-code wires.",
          ],
          example:
            "A 12 V, 10 A solar fridge circuit uses 2.5 mm² cable, a 15 A fuse near the battery and XT60 connectors. The cables stay cool and voltage drop is small.",
          mistakes: [
            "Thin jumper wires for high current.",
            "No fuse near the battery.",
            "Mixing colour conventions.",
          ],
          practice: [
            "Calculate voltage drop for a cable.",
            "Choose a fuse for a 3 A load.",
            "Colour-code a project's wiring.",
          ],
        },
        [
          Q(
            "Thicker wire means…",
            [
              "More current capacity and less voltage drop",
              "More resistance",
              "Less safety",
              "Higher voltage",
            ],
            0,
            "Lower resistance.",
          ),
          Q(
            "Fuse should be placed…",
            [
              "Near the battery positive",
              "At the load only",
              "On ground only",
              "Anywhere randomly",
            ],
            0,
            "Protect the wire.",
          ),
          Q("Fuse for a 4 A normal load?", ["5 A", "1 A", "40 A", "No fuse"], 0, "~1.25×."),
        ],
        calcLab(
          "Wire and fuse calculations.",
          [
            {
              label: "Voltage drop: 10 A through 0.05 Ω of cable (V)",
              answer: 0.5,
              tol: 0,
              unit: "V",
            },
            { label: "Power lost in that cable (W)", answer: 5, tol: 0, unit: "W" },
            { label: "Fuse for 8 A load at 1.25× (A)", answer: 10, tol: 0, unit: "A" },
          ],
          "10 × 0.05; 10² × 0.05; 8 × 1.25.",
        ),
      ),
      L(
        "ei-batteries",
        "Batteries and cells",
        9,
        "Batteries store chemical energy and deliver DC power. Choosing and handling them correctly is essential for portable and solar projects.",
        TABLE(
          ["Type", "Nominal V", "Notes"],
          ["Alkaline AA", "1.5 V", "Disposable"],
          ["NiMH AA", "1.2 V", "Rechargeable"],
          ["Li-ion 18650", "3.7 V", "High energy; needs protection"],
          ["LiFePO4", "3.2 V/cell", "Safer, long life; solar"],
          ["Lead-acid", "12 V (6 cells)", "Heavy, cheap; solar/backup"],
        ),
        {
          about: [
            "Capacity is in mAh or Ah; energy in Wh = V × Ah. Series connection adds voltage; parallel adds capacity (same voltage).",
            "Depth of discharge: lead-acid lasts longer if discharged only ~50%; LiFePO4 handles 80–90%. This affects how big a battery you need.",
            "Li-ion safety: never short, puncture or overcharge. Use protection boards (BMS) and correct chargers. Store at partial charge in cool places.",
          ],
          steps: [
            "Choose battery chemistry.",
            "Calculate needed Wh.",
            "Decide series/parallel configuration.",
            "Add BMS/charger and fuse.",
            "Monitor voltage and temperature.",
          ],
          example:
            "A solar camera needs 2.4 Wh per day. Two 18650 cells in parallel (3.7 V, 5.2 Ah ≈ 19 Wh) with a BMS give several days of backup.",
          mistakes: [
            "Mixing old and new cells.",
            "Li-ion without protection.",
            "Deep-discharging lead-acid batteries.",
          ],
          practice: [
            "Calculate Wh for 3 batteries.",
            "Design a 2S2P pack (voltage and capacity).",
            "Read a battery label fully.",
          ],
        },
        [
          Q(
            "Series connection of cells adds…",
            ["Voltage", "Capacity only", "Nothing", "Resistance only"],
            0,
            "Same capacity.",
          ),
          Q(
            "Parallel connection adds…",
            ["Capacity (Ah)", "Voltage", "Danger only", "Frequency"],
            0,
            "Same voltage.",
          ),
          Q(
            "Li-ion packs need…",
            ["A BMS/protection board", "No protection", "AC charging", "Water cooling always"],
            0,
            "Safety.",
          ),
        ],
        calcLab(
          "Battery pack design (18650: 3.7 V, 2.6 Ah).",
          [
            { label: "2 in series: voltage (V)", answer: 7.4, tol: 0, unit: "V" },
            { label: "2 in parallel: capacity (Ah)", answer: 5.2, tol: 0, unit: "Ah" },
            { label: "2S2P pack energy (Wh)", answer: 38.48, tol: 0.002, unit: "Wh" },
          ],
          "3.7 × 2; 2.6 × 2; 7.4 × 5.2.",
        ),
      ),
      L(
        "ei-safety",
        "Electrical safety basics",
        9,
        "Electricity can injure, burn or kill. Safe habits protect you and your equipment.",
        UL(
          "Work on low-voltage DC as a beginner.",
          "Disconnect power before changing circuits.",
          "Never touch mains wiring; use qualified electricians.",
          "Use fuses and correct wire sizes.",
          "Beware of charged capacitors in power supplies.",
          "Protect eyes when soldering or cutting leads; ventilate fumes.",
        ),
        {
          about: [
            "Current through the body is what harms. Even small currents across the chest can be dangerous; mains voltage can drive such currents easily. Low-voltage DC (5–12 V) is generally safe to touch but can still cause burns from short circuits.",
            "Batteries can deliver huge currents when shorted: lithium batteries can catch fire; car batteries can melt tools. Insulate terminals and use fuses.",
            "Large capacitors in power supplies and TVs can hold dangerous charge after unplugging. Don't open them unless trained.",
          ],
          steps: [
            "Check voltage before touching.",
            "Disconnect power before changes.",
            "Insulate battery terminals.",
            "Add a fuse to battery circuits.",
            "Keep a tidy, dry workspace.",
          ],
          example:
            "A student shorts a 12 V lead-acid battery with a screwdriver; it sparks and welds. Using insulated tools and an inline fuse prevents this.",
          mistakes: [
            "Working on live circuits.",
            "No fuses on battery projects.",
            "Wet hands or floors.",
          ],
          practice: [
            "Write your workspace safety rules.",
            "Add a fuse to a battery project plan.",
            "Identify dangerous devices at home.",
          ],
        },
        [
          Q(
            "What harms the body?",
            [
              "Current flowing through it",
              "Only voltage on paper",
              "Colour of wires",
              "Resistor size",
            ],
            0,
            "Current.",
          ),
          Q(
            "Shorted lithium battery can…",
            ["Overheat or catch fire", "Charge faster safely", "Do nothing", "Become AC"],
            0,
            "Danger.",
          ),
          Q(
            "Beginners should avoid…",
            ["Mains (230 V AC) wiring", "5 V USB projects", "Breadboards", "AA batteries"],
            0,
            "Safety.",
          ),
        ],
        matchLab(
          "Safe practice or hazard?",
          ["Safe practice", "Hazard"],
          [
            ["Inline fuse on a 12 V battery circuit", "Safe practice"],
            ["Touching mains wires to test them", "Hazard"],
            ["Disconnecting power before rewiring", "Safe practice"],
            ["Opening a TV power supply right after unplugging", "Hazard"],
            ["Safety glasses when cutting leads", "Safe practice"],
            ["Working barefoot on a wet floor", "Hazard"],
          ],
          "Protect against shock, fire and injury.",
        ),
      ),
    ]),
    chapter("Components", "intermediate", [
      L(
        "ei-resistors",
        "Resistors",
        9,
        "Resistors limit current, divide voltages and set operating points. They're the most common component.",
        TABLE(
          ["Type", "Use"],
          ["Fixed (carbon/metal film)", "General use"],
          ["Potentiometer", "Adjustable: volume, brightness"],
          ["LDR", "Resistance changes with light"],
          ["Thermistor (NTC)", "Resistance falls as temperature rises"],
          ["SMD resistors", "Tiny surface-mount versions on PCBs"],
        ),
        {
          about: [
            "Colour code: 4-band resistors have two digits, a multiplier and a tolerance. Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9. Gold tolerance ±5%.",
            "Example: Yellow–Violet–Red–Gold = 47 × 100 = 4.7 kΩ ±5%. Brown–Black–Orange = 10 × 1000 = 10 kΩ.",
            "Standard values (E12 series): 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 multiplied by powers of 10. Choose the nearest standard value.",
          ],
          steps: [
            "Hold the resistor with tolerance band (gold/silver) on the right.",
            "Read the first two colours as digits.",
            "Read the multiplier.",
            "Calculate the value.",
            "Confirm with a multimeter.",
          ],
          example:
            "A kit contains a resistor with bands Red–Red–Brown–Gold: 22 × 10 = 220 Ω ±5%, perfect for an LED on 5 V.",
          mistakes: [
            "Reading bands from the wrong end.",
            "Confusing red and orange in poor light.",
            "Using a resistor with too low power rating.",
          ],
          practice: [
            "Decode 10 resistors from a kit.",
            "Measure them with a multimeter.",
            "Find the nearest E12 value for 500 Ω.",
          ],
        },
        [
          Q("Brown–Black–Orange =", ["10 kΩ", "1 kΩ", "100 Ω", "100 kΩ"], 0, "10 × 1000."),
          Q("Yellow–Violet–Red =", ["4.7 kΩ", "47 Ω", "470 Ω", "47 kΩ"], 0, "47 × 100."),
          Q(
            "An LDR's resistance changes with…",
            ["Light", "Sound", "Humidity only", "Magnetism"],
            0,
            "Light-dependent resistor.",
          ),
        ],
        calcLab(
          "Resistor colour codes (enter value in ohms).",
          [
            { label: "Red–Red–Brown", answer: 220, tol: 0, unit: "Ω" },
            { label: "Orange–Orange–Red", answer: 3300, tol: 0, unit: "Ω" },
            { label: "Green–Blue–Yellow", answer: 560000, tol: 0, unit: "Ω" },
          ],
          "Digits then multiplier: 22×10; 33×100; 56×10,000.",
        ),
      ),
      L(
        "ei-capacitors",
        "Capacitors",
        9,
        "Capacitors store electric charge and release it quickly. They smooth power, filter noise and set timing.",
        TABLE(
          ["Type", "Typical values", "Notes"],
          ["Ceramic", "pF–µF", "Non-polarised; decoupling, filters"],
          ["Electrolytic", "1 µF–10,000 µF", "Polarised (+/−); power smoothing"],
          ["Film", "nF–µF", "Stable; audio, AC"],
          ["Supercapacitor", "0.1–100 F", "Energy backup"],
        ),
        {
          about: [
            "Capacitance unit is the farad (F); practical values use µF, nF and pF. Ceramic code 104 = 10 × 10⁴ pF = 100 nF = 0.1 µF.",
            "Electrolytics are polarised: the stripe marks the negative lead; the longer lead is positive. Reversed or over-voltage electrolytics can bulge or burst. Choose a voltage rating above the circuit voltage (e.g. 25 V cap on 12 V).",
            "Time constant τ = R × C sets charging speed: after about 5τ a capacitor is essentially fully charged. Used in timers like the 555.",
          ],
          steps: [
            "Identify capacitor type.",
            "Read value and voltage rating.",
            "Check polarity for electrolytics.",
            "Place decoupling caps near ICs.",
            "Discharge large caps safely before handling.",
          ],
          example:
            "An Arduino project resets randomly when a motor starts. Adding a 470 µF electrolytic across the supply and 100 nF ceramic near the board smooths the voltage dips.",
          mistakes: [
            "Reversing electrolytic polarity.",
            "Voltage rating too low.",
            "Forgetting decoupling capacitors.",
          ],
          practice: [
            "Decode 3 ceramic capacitor codes.",
            "Identify polarity on electrolytics.",
            "Calculate τ for 10 kΩ and 100 µF.",
          ],
        },
        [
          Q("Ceramic code 104 means…", ["100 nF", "104 pF", "10 µF", "1 nF"], 0, "10 × 10⁴ pF."),
          Q(
            "Electrolytic stripe marks…",
            ["Negative lead", "Positive lead", "Value", "Brand"],
            0,
            "Polarity.",
          ),
          Q(
            "Voltage rating for a cap on a 12 V rail?",
            ["25 V", "6.3 V", "10 V", "3.3 V"],
            0,
            "Margin.",
          ),
        ],
        calcLab(
          "Capacitor calculations.",
          [
            { label: "Code 103 in nF", answer: 10, tol: 0, unit: "nF" },
            { label: "Time constant τ = 10 kΩ × 100 µF (seconds)", answer: 1, tol: 0, unit: "s" },
            {
              label: "Time to ~full charge (5τ) for that circuit (s)",
              answer: 5,
              tol: 0,
              unit: "s",
            },
          ],
          "10 × 10³ pF = 10 nF; 10,000 × 0.0001; 5 × 1.",
        ),
      ),
      L(
        "ei-diodes",
        "Diodes and LEDs",
        10,
        "Diodes let current flow in one direction. LEDs are diodes that emit light.",
        TABLE(
          ["Type", "Forward drop", "Use"],
          ["Silicon (1N4007)", "~0.7 V", "Rectifiers, reverse protection"],
          ["Schottky (1N5819)", "~0.3 V", "Low-loss, solar, switching"],
          ["Zener", "Breakdown e.g. 5.1 V", "Voltage reference"],
          ["Red LED", "~1.8–2.2 V", "Indicators"],
          ["Blue/white LED", "~3.0–3.3 V", "Lighting"],
        ),
        {
          about: [
            "Anode (+) to cathode (−). The cathode is marked by a band on diodes; on LEDs the shorter leg and flat edge mark the cathode.",
            "LEDs always need current limiting (a resistor or constant-current driver). Without it, current rises until the LED burns out.",
            "Diodes protect circuits: a series diode prevents damage from reversed battery connections; a flyback diode across relay coils absorbs voltage spikes.",
          ],
          steps: [
            "Identify anode and cathode.",
            "Check forward voltage of the LED colour.",
            "Calculate series resistor.",
            "Build and test.",
            "Add a protection diode to a battery input.",
          ],
          example:
            "A white LED (3.2 V, 20 mA) on 5 V: R = (5 − 3.2) ÷ 0.02 = 90 Ω → use 100 Ω. The LED glows brightly and stays cool.",
          mistakes: [
            "No resistor with LEDs.",
            "Reversed polarity.",
            "Forgetting flyback diodes on relays/motors.",
          ],
          practice: [
            "Calculate resistors for red and blue LEDs on 5 V.",
            "Identify diode bands on 3 components.",
            "Add a reverse-polarity diode to a design.",
          ],
        },
        [
          Q("Silicon diode forward drop?", ["~0.7 V", "~5 V", "~0 V", "~12 V"], 0, "Typical."),
          Q(
            "LED cathode is marked by…",
            ["Shorter leg and flat edge", "Longer leg", "Colour of light", "Bright side"],
            0,
            "Polarity.",
          ),
          Q(
            "Flyback diode protects against…",
            ["Voltage spikes from coils", "Light", "Heat from the sun", "Low battery"],
            0,
            "Inductive kick.",
          ),
        ],
        calcLab(
          "LED resistor calculations (R = (Vs − Vf) ÷ I).",
          [
            { label: "Red LED Vf 2 V, 20 mA, 5 V supply (Ω)", answer: 150, tol: 0, unit: "Ω" },
            { label: "Blue LED Vf 3.2 V, 15 mA, 5 V supply (Ω)", answer: 120, tol: 0, unit: "Ω" },
            { label: "Red LED Vf 2 V, 10 mA, 12 V supply (Ω)", answer: 1000, tol: 0, unit: "Ω" },
          ],
          "(5−2)/0.02; (5−3.2)/0.015; (12−2)/0.01.",
        ),
      ),
      L(
        "ei-transistors",
        "Transistors as switches",
        10,
        "Transistors let a small signal control a larger current. They're the basis of amplifiers, switches and all digital chips.",
        TABLE(
          ["Type", "Terminals", "Typical use"],
          ["NPN BJT (2N2222, BC547)", "Base, Collector, Emitter", "Switch small loads, amplify"],
          ["PNP BJT (2N2907)", "Base, Collector, Emitter", "High-side switching"],
          ["N-channel MOSFET (IRLZ44N)", "Gate, Drain, Source", "Switch motors, LED strips"],
          ["P-channel MOSFET", "Gate, Drain, Source", "High-side power switching"],
        ),
        {
          about: [
            "Low-side NPN switch: load between +V and collector, emitter to ground, base resistor from the microcontroller pin. A small base current (a few mA) controls a larger collector current.",
            "Base resistor: Rb ≈ (Vpin − 0.7) ÷ Ib, with Ib about 1/10 of the load current for saturation. For a 100 mA load from a 5 V pin: Ib = 10 mA → Rb ≈ 430 Ω (use 470 Ω).",
            "Logic-level MOSFETs switch high currents with very little gate current. Use them for motors and LED strips; add a gate resistor (~100 Ω) and a pull-down (~10 kΩ).",
          ],
          steps: [
            "Choose transistor for the load current.",
            "Connect load on the high side, transistor low side.",
            "Calculate base resistor.",
            "Add flyback diode for inductive loads.",
            "Test with the microcontroller.",
          ],
          example:
            "An Arduino pin (max ~20 mA) can't drive a 12 V, 300 mA fan. A logic-level MOSFET switches it easily, with a flyback diode across the fan.",
          mistakes: [
            "Driving motors directly from MCU pins.",
            "No base resistor.",
            "Non-logic-level MOSFET with 3.3 V gate.",
          ],
          practice: [
            "Calculate a base resistor for a 200 mA load.",
            "Draw a low-side NPN switch.",
            "Identify pins from a transistor datasheet.",
          ],
        },
        [
          Q(
            "NPN BJT terminals?",
            [
              "Base, collector, emitter",
              "Gate, drain, source",
              "Anode, cathode",
              "Positive, negative",
            ],
            0,
            "BJT.",
          ),
          Q(
            "Why use a transistor with an Arduino?",
            [
              "Pins can't supply large currents",
              "To make code faster",
              "To reduce voltage",
              "For decoration",
            ],
            0,
            "Current amplification.",
          ),
          Q(
            "For a 12 V motor from a 3.3 V ESP32 use…",
            [
              "A logic-level MOSFET",
              "Direct pin connection",
              "A resistor only",
              "A capacitor only",
            ],
            0,
            "Low-voltage gate.",
          ),
        ],
        calcLab(
          "Base resistor design (Vbe = 0.7 V, Ib = load ÷ 10).",
          [
            { label: "Load 100 mA: base current (mA)", answer: 10, tol: 0, unit: "mA" },
            { label: "Rb from a 5 V pin (Ω)", answer: 430, tol: 0, unit: "Ω" },
            { label: "Rb from a 3.3 V pin for a 50 mA load (Ω)", answer: 520, tol: 0, unit: "Ω" },
          ],
          "100 ÷ 10; (5 − 0.7) ÷ 0.01; (3.3 − 0.7) ÷ 0.005.",
        ),
      ),
      L(
        "ei-ics",
        "Integrated circuits (ICs)",
        8,
        "ICs pack many transistors into one chip: timers, regulators, op-amps, logic and microcontrollers.",
        TABLE(
          ["IC", "Function"],
          ["555", "Timer/oscillator"],
          ["7805 / AMS1117", "Voltage regulators (5 V / 3.3 V)"],
          ["LM358", "Dual op-amp"],
          ["74HC595", "Shift register (more outputs)"],
          ["L298N / DRV8833", "Motor drivers"],
          ["ATmega328P / ESP32", "Microcontrollers"],
        ),
        {
          about: [
            "Pin 1 is marked by a dot or notch. Pins are numbered anticlockwise from pin 1 when viewed from the top (DIP packages).",
            'Datasheets are essential: pinout, supply voltage, maximum ratings, typical circuits. Search "[part] datasheet" and use the manufacturer\'s PDF.',
            "Packages: DIP (through-hole, breadboard-friendly), SOIC/QFN (surface-mount). Breakout boards make SMD chips easy to prototype.",
          ],
          steps: [
            "Identify the IC by its marking.",
            "Download the datasheet.",
            "Find pin 1 and the pinout.",
            "Check supply voltage and max ratings.",
            "Build the typical application circuit.",
          ],
          example:
            "A 7805 regulator turns 12 V into 5 V for sensors. The datasheet shows input/ground/output pins and recommends 0.33 µF and 0.1 µF capacitors.",
          mistakes: [
            "Inserting ICs backwards.",
            "Ignoring maximum ratings.",
            "No decoupling capacitors.",
          ],
          practice: [
            "Find pin 1 on 3 ICs.",
            "Download and read the 555 datasheet.",
            "List the ICs on a development board.",
          ],
        },
        [
          Q(
            "Pin 1 is marked by…",
            ["A dot or notch", "The largest pin", "The label colour", "Nothing"],
            0,
            "Orientation.",
          ),
          Q(
            "7805 provides…",
            ["5 V regulated output", "12 V AC", "Timing pulses", "Amplified audio"],
            0,
            "Regulator.",
          ),
          Q(
            "Where to find pinouts and limits?",
            ["Datasheet", "Packaging colour", "Price tag", "Social media"],
            0,
            "Reference.",
          ),
        ],
        matchLab(
          "Match the IC to its job.",
          ["Timer", "Voltage regulator", "Motor driver"],
          [
            ["NE555", "Timer"],
            ["AMS1117-3.3", "Voltage regulator"],
            ["L298N", "Motor driver"],
            ["LM7805", "Voltage regulator"],
            ["DRV8833", "Motor driver"],
            ["TLC555 (CMOS 555)", "Timer"],
          ],
          "Timing, steady voltage, motor control.",
        ),
      ),
      L(
        "ei-inductors",
        "Inductors, transformers and relays",
        9,
        "Coils of wire store energy in magnetic fields. They're used in power supplies, filters, transformers and relays.",
        TABLE(
          ["Component", "What it does"],
          ["Inductor", "Resists changes in current; filters, DC-DC converters"],
          ["Transformer", "Steps AC voltage up or down"],
          ["Relay", "Electromagnet switches a separate circuit"],
          ["Buzzer/speaker coil", "Converts current to sound"],
        ),
        {
          about: [
            "Inductors oppose sudden changes in current. When switched off, they produce a voltage spike, which is why relays and motors need flyback diodes.",
            "Transformers work only with AC. Turns ratio sets the voltage: a 230:12 transformer gives about 12 V from mains. Then rectifiers and capacitors make DC.",
            "Relays isolate control and load: a 5 V coil can switch a 230 V lamp. For mains loads, use proper relay modules, enclosures and qualified help.",
          ],
          steps: [
            "Identify coils on boards.",
            "Read relay ratings (coil voltage, contact rating).",
            "Add a flyback diode across the coil.",
            "Drive the coil with a transistor.",
            "Test switching a low-voltage load first.",
          ],
          example:
            "An ESP32 controls a water pump through a relay module. The module includes a transistor, flyback diode and indicator LED, so the 3.3 V pin safely triggers the coil.",
          mistakes: [
            "No flyback diode.",
            "Exceeding relay contact ratings.",
            "Working with mains loads without safety knowledge.",
          ],
          practice: [
            "Read a relay's markings.",
            "Draw a transistor-driven relay circuit.",
            "Calculate a transformer output from turns ratio.",
          ],
        },
        [
          Q(
            "Transformers work with…",
            ["AC only", "DC only", "Both equally", "Neither"],
            0,
            "Changing magnetic field.",
          ),
          Q(
            "A relay lets a small signal…",
            [
              "Switch a separate larger circuit",
              "Store charge",
              "Emit light",
              "Measure temperature",
            ],
            0,
            "Electromechanical switch.",
          ),
          Q(
            "Relay coil needs…",
            ["A flyback diode", "No protection", "A capacitor only", "A fuse only"],
            0,
            "Spike protection.",
          ),
        ],
        calcLab(
          "Transformer turns ratio (Vout = Vin × Ns/Np).",
          [
            { label: "230 V in, Np 1150, Ns 60: Vout (V)", answer: 12, tol: 0, unit: "V" },
            {
              label: "Turns ratio Np:Ns for 230 V → 23 V (enter Np/Ns)",
              answer: 10,
              tol: 0,
              unit: ":1",
            },
            {
              label: "Relay contact rating 10 A at 230 V: max load power (W)",
              answer: 2300,
              tol: 0,
              unit: "W",
            },
          ],
          "230 × 60/1150; 230/23; 10 × 230.",
        ),
      ),
      L(
        "ei-semiconductors",
        "Semiconductors explained simply",
        8,
        "Semiconductors like silicon can be made to conduct or block current. They're the foundation of diodes, transistors, solar cells and chips.",
        UL(
          "Conductors (copper): conduct easily.",
          "Insulators (plastic): block current.",
          "Semiconductors (silicon): controllable conduction.",
          "Doping creates N-type (extra electrons) and P-type (holes).",
          "A PN junction forms a diode.",
          "Solar cells are large PN junctions that generate current from light.",
        ),
        {
          about: [
            "Pure silicon conducts poorly. Adding tiny amounts of other elements (doping) creates N-type or P-type material with more charge carriers.",
            "At a PN junction, a depletion region forms. Forward bias (P to +) shrinks it and current flows; reverse bias widens it and blocks current.",
            'Solar cells: light knocks electrons free near the junction, creating current. A typical silicon cell gives about 0.5–0.6 V; panels connect many in series (36 cells ≈ 18 V open circuit for a "12 V" panel).',
          ],
          steps: [
            "Compare conductors, insulators and semiconductors.",
            "Draw a PN junction.",
            "Explain forward and reverse bias.",
            "Relate it to diodes and LEDs.",
            "Calculate panel voltage from cells.",
          ],
          example:
            "A small solar panel with 36 cells at ~0.5 V each gives ~18 V open-circuit, enough to charge a 12 V battery through a charge controller.",
          mistakes: [
            'Thinking semiconductors are "half conductors" always.',
            "Confusing forward and reverse bias.",
            "Expecting one solar cell to give 12 V.",
          ],
          practice: [
            "Explain doping in your own words.",
            "Calculate voltage of 60 cells.",
            "Identify semiconductor devices on a board.",
          ],
        },
        [
          Q(
            "Doping silicon creates…",
            ["N-type and P-type material", "Copper", "Plastic", "Glass"],
            0,
            "Charge carriers.",
          ),
          Q(
            "Forward-biased PN junction…",
            ["Conducts", "Blocks", "Explodes", "Stores data"],
            0,
            "Diode on.",
          ),
          Q(
            "One silicon solar cell gives about…",
            ["0.5–0.6 V", "12 V", "230 V", "5 V"],
            0,
            "Cells in series.",
          ),
        ],
        calcLab(
          "Solar cell maths (0.5 V per cell).",
          [
            { label: "Open-circuit voltage of 36 cells (V)", answer: 18, tol: 0, unit: "V" },
            { label: "Voltage of 72 cells (V)", answer: 36, tol: 0, unit: "V" },
            {
              label: "Cells needed for 24 V nominal (~36 V open circuit)",
              answer: 72,
              tol: 0,
              unit: "cells",
            },
          ],
          "36 × 0.5; 72 × 0.5; 36 ÷ 0.5.",
        ),
      ),
    ]),
    chapter("Building systems", "advanced", [
      L(
        "ei-power-supplies",
        "Power supplies and regulation",
        9,
        "Every circuit needs stable power at the right voltage. Regulators and converters provide it.",
        TABLE(
          ["Type", "Pros", "Cons"],
          ["Linear regulator (7805, AMS1117)", "Simple, low noise", "Wastes power as heat"],
          ["Buck converter (step-down)", "Efficient (~85–95%)", "More complex, some noise"],
          ["Boost converter (step-up)", "Raise voltage (3.7 V → 5 V)", "Efficiency varies"],
          ["USB power banks/adapters", "Convenient 5 V", "Current limits"],
        ),
        {
          about: [
            "Linear regulator heat: P = (Vin − Vout) × I. From 12 V to 5 V at 0.5 A wastes 3.5 W, which needs a heatsink. A buck converter would waste much less.",
            "Dropout voltage: linear regulators need input above output by a margin (about 2 V for 7805, ~1.1 V for AMS1117).",
            "Common grounds: all parts of a system must share ground for signals to make sense.",
          ],
          steps: [
            "List voltages and currents needed.",
            "Choose linear or switching regulation.",
            "Calculate heat for linear regulators.",
            "Add input/output capacitors.",
            "Connect grounds together.",
          ],
          example:
            "A solar IoT node runs from a 12 V battery. A buck converter supplies 5 V at 85% efficiency; an AMS1117 then gives 3.3 V for the ESP32.",
          mistakes: [
            "Big voltage drops on linear regulators without heatsinks.",
            "Separate grounds.",
            "Underrated supply current.",
          ],
          practice: [
            "Calculate regulator heat for 3 cases.",
            "Choose a supply for an ESP32 project.",
            "Draw a power tree for a project.",
          ],
        },
        [
          Q(
            "Linear regulator waste power formula?",
            ["(Vin − Vout) × I", "Vin × Vout", "I ÷ V", "Vout × I only"],
            0,
            "Heat.",
          ),
          Q(
            "Most efficient way from 12 V to 5 V at 2 A?",
            ["Buck converter", "7805 without heatsink", "Resistor divider", "Zener diode alone"],
            0,
            "Switching.",
          ),
          Q(
            "All system parts must share…",
            ["Ground", "The same colour wires", "The same current", "Nothing"],
            0,
            "Reference.",
          ),
        ],
        calcLab(
          "Regulator calculations.",
          [
            { label: "7805: 12 V in, 5 V out, 0.5 A → heat (W)", answer: 3.5, tol: 0, unit: "W" },
            {
              label: "Buck at 90%: 5 V 2 A output → input power (W)",
              answer: 11.11,
              tol: 0.002,
              unit: "W",
            },
            {
              label: "Input current of that buck from 12 V (A)",
              answer: 0.926,
              tol: 0.003,
              unit: "A",
            },
          ],
          "(12−5)×0.5; 10 ÷ 0.9; 11.11 ÷ 12.",
        ),
      ),
      L(
        "ei-sensors",
        "Sensors and inputs",
        9,
        "Sensors convert physical quantities (temperature, light, motion) into electrical signals that circuits can read.",
        TABLE(
          ["Sensor", "Measures", "Output"],
          ["DHT22", "Temperature, humidity", "Digital"],
          ["LDR", "Light", "Analog (resistance)"],
          ["PIR (HC-SR501)", "Motion (people)", "Digital"],
          ["HC-SR04", "Distance (ultrasonic)", "Pulse timing"],
          ["Soil moisture probe", "Soil water", "Analog"],
          ["ACS712 / CT clamp", "Current", "Analog"],
        ),
        {
          about: [
            "Analog sensors give a varying voltage read by an ADC (Arduino 10-bit: 0–1023; ESP32 12-bit: 0–4095). Digital sensors send data via protocols (one-wire, I²C, SPI) or simple high/low signals.",
            "Voltage dividers turn resistive sensors (LDR, thermistor) into readable voltages. Pick the fixed resistor near the sensor's mid-range resistance.",
            "Calibration: compare readings with a reference and adjust. Cheap sensors vary; calibration improves accuracy.",
          ],
          steps: [
            "Choose the sensor for your quantity.",
            "Check supply voltage and output type.",
            "Wire per datasheet.",
            "Read raw values.",
            "Convert and calibrate.",
          ],
          example:
            "A soil moisture probe gives ADC 3200 when dry and 1400 when wet on an ESP32. Mapping these to 0–100% gives a useful moisture percentage for a watering alert.",
          mistakes: [
            "5 V sensor output into 3.3 V pins.",
            "No calibration.",
            "Long unshielded sensor wires causing noise.",
          ],
          practice: [
            "Read an LDR with a voltage divider.",
            "Convert ADC values to voltage.",
            "Calibrate a sensor against a reference.",
          ],
        },
        [
          Q("ESP32 ADC range (12-bit)?", ["0–4095", "0–1023", "0–255", "0–100"], 0, "12 bits."),
          Q(
            "PIR sensors detect…",
            ["Motion of warm bodies", "Humidity", "Sound", "Current"],
            0,
            "Passive infrared.",
          ),
          Q(
            "Why calibrate?",
            ["Improve accuracy", "Increase voltage", "Reduce cost", "Change colour"],
            0,
            "Correct errors.",
          ),
        ],
        calcLab(
          "ADC conversions.",
          [
            {
              label: "Arduino 10-bit, 5 V ref, reading 512 → voltage (V)",
              answer: 2.5,
              tol: 0.003,
              unit: "V",
            },
            {
              label: "ESP32 12-bit, 3.3 V ref, reading 2048 → voltage (V)",
              answer: 1.65,
              tol: 0.003,
              unit: "V",
            },
            {
              label: "Soil: dry 3200, wet 1400, reading 2300 → moisture %",
              answer: 50,
              tol: 0,
              unit: "%",
            },
          ],
          "512/1023×5; 2048/4095×3.3; (3200−2300)/(3200−1400)×100.",
        ),
      ),
      L(
        "ei-outputs",
        "Actuators and outputs",
        8,
        "Outputs make circuits act: lights, sound, movement and displays.",
        TABLE(
          ["Output", "Driven by", "Notes"],
          ["LED", "Resistor from pin", "Use PWM for dimming"],
          ["Buzzer", "Pin or transistor", "Active vs passive"],
          ["DC motor", "Transistor/MOSFET or driver IC", "Flyback diode"],
          ["Servo", "PWM signal", "Separate 5 V supply for big servos"],
          ["Relay", "Transistor/module", "Switch high power"],
          ["LCD/OLED", "I²C/SPI", "Show data"],
        ),
        {
          about: [
            "PWM (pulse-width modulation) switches a pin on and off quickly. The duty cycle sets average power: 25% duty → about quarter brightness or speed.",
            "Motors and servos draw large currents and create electrical noise. Use separate supplies or capacitors, and share ground with the controller.",
            'Displays like 16×2 LCDs (with I²C backpack) and 0.96" OLEDs show readings without a computer.',
          ],
          steps: [
            "Choose the output device.",
            "Check its current and voltage.",
            "Choose a driver if needed.",
            "Add protection (diodes, capacitors).",
            "Control it with PWM or digital signals.",
          ],
          example:
            "A solar fan controller uses PWM through a MOSFET: 30% duty at 28 °C, 100% at 35 °C, read from a DHT22 sensor.",
          mistakes: [
            "Powering servos from the microcontroller 5 V pin.",
            "No driver for motors.",
            "Ignoring noise and voltage dips.",
          ],
          practice: [
            "Dim an LED with PWM.",
            "Drive a motor with a MOSFET.",
            "Display a sensor value on an OLED.",
          ],
        },
        [
          Q(
            "PWM controls…",
            [
              "Average power via duty cycle",
              "Frequency of mains",
              "Resistance",
              "Battery chemistry",
            ],
            0,
            "Duty cycle.",
          ),
          Q(
            "Big servos should be powered from…",
            [
              "A separate 5 V supply with shared ground",
              "The MCU's 3.3 V pin",
              "A coin cell",
              "Mains directly",
            ],
            0,
            "Current needs.",
          ),
          Q(
            "16×2 LCD with I²C backpack uses how many signal wires?",
            ["2 (SDA, SCL)", "16", "8", "1"],
            0,
            "I²C.",
          ),
        ],
        calcLab(
          "PWM and duty cycle (8-bit PWM: 0–255).",
          [
            { label: "Duty cycle for value 64 (%)", answer: 25.1, tol: 0.003, unit: "%" },
            {
              label: "Average voltage at 50% duty from a 12 V supply (V)",
              answer: 6,
              tol: 0,
              unit: "V",
            },
            { label: "PWM value for 75% duty", answer: 191, tol: 0.003, unit: "" },
          ],
          "64/255×100; 12 × 0.5; 0.75 × 255.",
        ),
      ),
      L(
        "ei-digital",
        "Digital electronics and logic",
        9,
        "Digital circuits use two states (HIGH/LOW, 1/0) to represent information and make decisions.",
        TABLE(
          ["Gate", "Output is 1 when…"],
          ["AND", "All inputs are 1"],
          ["OR", "Any input is 1"],
          ["NOT", "Input is 0"],
          ["NAND", "Not all inputs are 1"],
          ["XOR", "Inputs differ"],
        ),
        {
          about: [
            "Logic levels: for 5 V systems, HIGH is near 5 V; for 3.3 V systems (ESP32), HIGH is near 3.3 V. Mixing levels can damage pins; use level shifters.",
            "Binary numbers: each bit doubles. 8 bits (a byte) represent 0–255. Microcontroller registers, ADC readings and colours use binary.",
            'Pull-up and pull-down resistors give inputs a defined state when buttons are not pressed, preventing random "floating" readings.',
          ],
          steps: [
            "Write truth tables for basic gates.",
            "Convert numbers between decimal and binary.",
            "Wire a button with a pull-up resistor.",
            "Check logic levels before connecting devices.",
            "Use level shifters when needed.",
          ],
          example:
            "A door alarm: AND gate output goes HIGH only when the system is armed AND the door switch is open, triggering the buzzer.",
          mistakes: [
            "Floating inputs.",
            "Connecting 5 V outputs to 3.3 V inputs.",
            "Confusing AND and OR logic.",
          ],
          practice: [
            "Complete truth tables for AND, OR, XOR.",
            "Convert 13, 200 and 255 to binary.",
            "Wire a button with INPUT_PULLUP.",
          ],
        },
        [
          Q(
            "AND gate output is 1 when…",
            ["All inputs are 1", "Any input is 1", "No input is 1", "Inputs differ"],
            0,
            "Truth table.",
          ),
          Q("8 bits represent…", ["0–255", "0–8", "0–1023", "0–100"], 0, "2⁸ = 256 values."),
          Q(
            "A floating input…",
            ["Gives random readings", "Is always 0", "Is always 1", "Is safe"],
            0,
            "Use pull resistors.",
          ),
        ],
        calcLab(
          "Binary and logic.",
          [
            { label: "Binary 1101 in decimal", answer: 13, tol: 0, unit: "" },
            { label: "Binary 11111111 in decimal", answer: 255, tol: 0, unit: "" },
            {
              label: "Number of values a 10-bit ADC can represent",
              answer: 1024,
              tol: 0,
              unit: "",
            },
          ],
          "8+4+0+1; 2⁸−1; 2¹⁰.",
        ),
      ),
      L(
        "ei-microcontrollers",
        "Microcontrollers: the brain of projects",
        8,
        "A microcontroller is a small computer on a chip that reads inputs, runs your program and controls outputs.",
        TABLE(
          ["Board", "Voltage", "Strengths"],
          ["Arduino Uno (ATmega328P)", "5 V", "Simple, huge community"],
          ["Arduino Nano", "5 V", "Small, breadboard-friendly"],
          ["ESP32", "3.3 V", "Wi-Fi, Bluetooth, fast, many pins"],
          ["ESP8266", "3.3 V", "Low-cost Wi-Fi"],
          ["Raspberry Pi Pico", "3.3 V", "Low cost, MicroPython"],
        ),
        {
          about: [
            "Microcontrollers have digital I/O pins, analog inputs (ADC), PWM outputs and communication interfaces (UART, I²C, SPI).",
            "Programming: Arduino IDE (C++), PlatformIO, or MicroPython (Thonny). Code runs in a loop: read inputs → decide → set outputs.",
            "Pin limits: each pin supplies only a small current (~20 mA on Uno, ~12–40 mA on ESP32). Use transistors or drivers for bigger loads.",
          ],
          steps: [
            "Choose a board for your project.",
            "Install the IDE and drivers.",
            "Upload the Blink example.",
            "Read a button and control an LED.",
            "Read a sensor and print values.",
          ],
          example:
            'A student builds a smart dustbin for Kariakoo: an ESP32 reads an ultrasonic sensor and sends a "bin full" alert over Wi-Fi when the distance drops below 10 cm.',
          mistakes: [
            "Driving loads directly from pins.",
            "5 V signals into ESP32 pins.",
            "No common ground with sensors.",
          ],
          practice: [
            "Upload Blink to a board.",
            "Compare Uno and ESP32 for a Wi-Fi project.",
            "Plan inputs and outputs for a project.",
          ],
        },
        [
          Q(
            "Which board has built-in Wi-Fi?",
            ["ESP32", "Arduino Uno", "ATtiny85", "555"],
            0,
            "Wi-Fi + Bluetooth.",
          ),
          Q("ESP32 logic level?", ["3.3 V", "5 V", "12 V", "230 V"], 0, "Careful with 5 V."),
          Q(
            "Microcontroller program pattern?",
            [
              "Read inputs → decide → set outputs (loop)",
              "Run once and stop always",
              "Only print text",
              "Random",
            ],
            0,
            "Control loop.",
          ),
        ],
        matchLab(
          "Input or output?",
          ["Input", "Output"],
          [
            ["Push button", "Input"],
            ["LED", "Output"],
            ["Temperature sensor", "Input"],
            ["Buzzer", "Output"],
            ["Ultrasonic distance sensor", "Input"],
            ["Servo motor", "Output"],
          ],
          "Inputs sense; outputs act.",
        ),
      ),
      L(
        "ei-signals",
        "Signals, frequency and oscilloscopes",
        8,
        "Signals change over time. Understanding frequency, period and amplitude helps with audio, PWM, communication and troubleshooting.",
        UL(
          "Amplitude: signal size (V).",
          "Period (T): time for one cycle.",
          "Frequency f = 1 ÷ T (Hz).",
          "Duty cycle: % of time HIGH.",
          "Oscilloscopes display voltage vs time.",
          "Noise: unwanted variations.",
        ),
        {
          about: [
            "Mains is 50 Hz in Tanzania: period 20 ms. Arduino PWM is about 490 Hz or 980 Hz; ESP32 PWM is configurable.",
            "Oscilloscopes reveal problems multimeters can't: ripple on power supplies, noisy signals, PWM shapes and communication bursts. Low-cost USB and handheld scopes are available.",
            "Filters remove noise: RC low-pass filters (cutoff f = 1 ÷ (2πRC)) smooth signals; decoupling capacitors reduce supply noise.",
          ],
          steps: [
            "Identify the signal type.",
            "Measure or calculate frequency and period.",
            "Check amplitude.",
            "Look for noise.",
            "Apply filtering if needed.",
          ],
          example:
            "An ESP32 ADC reading jumps randomly. A scope shows ripple from a cheap adapter. Adding a 100 nF capacitor and averaging readings stabilises it.",
          mistakes: [
            "Assuming a multimeter shows signal shape.",
            "Ignoring supply noise.",
            "Wrong time scale on the scope.",
          ],
          practice: [
            "Calculate periods for 50 Hz and 1 kHz.",
            "Compute an RC filter cutoff.",
            "Watch a scope tutorial video.",
          ],
        },
        [
          Q(
            "Frequency formula?",
            ["f = 1 ÷ T", "f = T × V", "f = V ÷ I", "f = R × C"],
            0,
            "Inverse of period.",
          ),
          Q("Period of 50 Hz mains?", ["20 ms", "50 ms", "5 ms", "1 s"], 0, "1/50."),
          Q(
            "Tool to see signal shapes?",
            ["Oscilloscope", "Ruler", "Thermometer", "Ohmmeter"],
            0,
            "Voltage vs time.",
          ),
        ],
        calcLab(
          "Signal calculations.",
          [
            { label: "Period of 1 kHz (ms)", answer: 1, tol: 0, unit: "ms" },
            { label: "Frequency with period 2.04 ms (Hz)", answer: 490.2, tol: 0.003, unit: "Hz" },
            {
              label: "RC cutoff: R = 10 kΩ, C = 100 nF (Hz)",
              answer: 159.15,
              tol: 0.003,
              unit: "Hz",
            },
          ],
          "1/1000; 1/0.00204; 1/(2π × 10,000 × 0.0000001).",
        ),
      ),
      L(
        "ei-solar-system",
        "Mini project: a solar-powered light",
        10,
        "Combine everything into a small system: a solar panel charges a battery, and an LED lights at night.",
        UL(
          "Solar panel (6 V, 2 W) → charge controller (TP4056 for Li-ion with protection).",
          "18650 Li-ion battery (3.7 V).",
          "LDR + transistor to switch the LED at dark.",
          "LED with resistor or driver.",
          "Switch and fuse.",
          "Enclosure and wiring.",
        ),
        {
          about: [
            "Energy budget: an LED drawing 60 mA at 3.7 V uses ~0.22 W. For 6 hours: ~1.33 Wh. A 2,600 mAh 18650 holds ~9.6 Wh, enough for several nights.",
            "Charging: a 2 W panel in 5 peak sun hours gives ~10 Wh before losses; real-world maybe 6–7 Wh, enough to recharge daily use.",
            "Night switching: an LDR in a voltage divider turns a transistor on when light falls; or use a microcontroller for timing and dimming.",
          ],
          steps: [
            "Calculate the daily energy need.",
            "Choose panel and battery sizes.",
            "Build the charging circuit.",
            "Build the LDR night switch.",
            "Test day and night operation.",
          ],
          example:
            "A student builds 10 solar study lamps for a village school. Each runs 5 hours per night on a single 18650 cell and recharges on the school roof during the day.",
          mistakes: [
            "Li-ion without protection circuit.",
            "Undersized panel.",
            "No fuse or poor insulation.",
          ],
          practice: [
            "Do the energy budget for your lamp.",
            "Build the LDR switch on a breadboard.",
            "Measure battery voltage morning and evening.",
          ],
        },
        [
          Q(
            "Li-ion cells must be charged with…",
            [
              "A proper charger/protection module (e.g. TP4056)",
              "A bare solar panel directly",
              "Mains AC",
              "A resistor only",
            ],
            0,
            "Safety.",
          ),
          Q(
            "Energy of a 3.7 V, 2.6 Ah cell?",
            ["~9.6 Wh", "~2.6 Wh", "~37 Wh", "~0.96 Wh"],
            0,
            "3.7 × 2.6.",
          ),
          Q(
            "What switches the LED on at night?",
            ["LDR with a transistor", "A capacitor alone", "A fuse", "A diode alone"],
            0,
            "Light sensing.",
          ),
        ],
        calcLab(
          "Solar lamp energy budget.",
          [
            { label: "LED power at 3.7 V, 60 mA (W)", answer: 0.222, tol: 0.003, unit: "W" },
            { label: "Energy for 6 hours (Wh)", answer: 1.332, tol: 0.003, unit: "Wh" },
            {
              label: "Nights from a 9.6 Wh battery (whole number)",
              answer: 7,
              tol: 0,
              unit: "nights",
            },
          ],
          "3.7 × 0.06; × 6; floor(9.6 ÷ 1.332).",
        ),
      ),
      L(
        "ei-pcb-intro",
        "From breadboard to PCB and product",
        8,
        "Prototypes start on breadboards, then move to perfboard or custom PCBs for reliable, compact products.",
        UL(
          "Breadboard: quick, no soldering, temporary.",
          "Perfboard/stripboard: soldered, semi-permanent.",
          "Custom PCB: designed in KiCad/EasyEDA, manufactured.",
          "Enclosure: protection and safety.",
          "Testing and documentation.",
          "Small-scale production.",
        ),
        {
          about: [
            "PCB design flow: schematic → footprint assignment → layout → design rule check → Gerber files → manufacturing (e.g. JLCPCB, PCBWay) → assembly.",
            "Custom PCBs are now affordable even for students: five small boards can cost a few dollars plus shipping.",
            "Productising requires enclosures, connectors, safety, labelling and user instructions, not just a working circuit.",
          ],
          steps: [
            "Prove the circuit on a breadboard.",
            "Draw a clean schematic.",
            "Choose perfboard or PCB.",
            "Design and order the PCB.",
            "Assemble, test and enclose.",
          ],
          example:
            "A team's soil moisture alarm works on a breadboard but wires come loose in the field. A simple EasyEDA PCB in a waterproof box makes it reliable for farmers.",
          mistakes: [
            "Field-deploying breadboard prototypes.",
            "No enclosure.",
            "Skipping design rule checks.",
          ],
          practice: [
            "Transfer a breadboard circuit to perfboard.",
            "Install KiCad or EasyEDA.",
            "Draw your project's schematic.",
          ],
        },
        [
          Q(
            "Breadboards are best for…",
            [
              "Temporary prototyping",
              "Final products in the field",
              "High-current power",
              "Mains wiring",
            ],
            0,
            "Quick testing.",
          ),
          Q(
            "Files sent to PCB manufacturers?",
            ["Gerber files", "MP3 files", "Excel files", "JPEG photos"],
            0,
            "Manufacturing data.",
          ),
          Q(
            "Free PCB design tools?",
            ["KiCad, EasyEDA", "Photoshop", "Excel", "PowerPoint"],
            0,
            "EDA software.",
          ),
        ],
        orderLab(
          "Order the steps from idea to product.",
          [
            "Prove the circuit on a breadboard",
            "Draw a clean schematic",
            "Design the PCB layout",
            "Run design rule check and export Gerbers",
            "Manufacture and assemble the PCB",
            "Test, enclose and document",
          ],
          "Prototype → design → build → finish.",
        ),
      ),
      L(
        "ei-next",
        "Next steps in electronics",
        7,
        "You've learned the fundamentals. Now build skills with tools, practice and projects.",
        UL(
          "Multimeter skills (measure V, I, R, continuity).",
          "Breadboard prototyping.",
          "Soldering and PCB assembly.",
          "Component identification and testing.",
          "Troubleshooting methods.",
          "Microcontrollers, IoT and PCB design.",
        ),
        {
          about: [
            "Hands-on practice is essential: buy a starter kit (breadboard, resistors, LEDs, capacitors, transistors, jumper wires, multimeter, Arduino/ESP32).",
            "Document projects: schematic, photos, code and lessons learned. This becomes your portfolio for jobs and freelancing.",
            "SwiftTech Academy path: Multimeter → Breadboard → Components → Soldering → Troubleshooting → Arduino/ESP32 → IoT → PCB design.",
          ],
          steps: [
            "Get a basic kit.",
            "Do one small project per week.",
            "Document each project.",
            "Take the next SwiftTech course.",
            "Join a maker community.",
          ],
          example:
            "A student completes 12 mini-projects in 3 months (LED flasher, night light, temperature logger, alarm) and uses them to win a paid internship at an electronics repair shop.",
          mistakes: [
            "Only reading without building.",
            "Buying expensive tools first.",
            "Not documenting projects.",
          ],
          practice: [
            "List 5 projects to build.",
            "Order or assemble a starter kit.",
            "Start a project notebook.",
          ],
        },
        [
          Q(
            "Best way to learn electronics?",
            [
              "Build and document projects",
              "Only watch videos",
              "Only read theory",
              "Buy expensive tools first",
            ],
            0,
            "Hands-on.",
          ),
          Q(
            "Essential first tool?",
            ["Multimeter", "Oscilloscope 1 GHz", "3D printer", "CNC machine"],
            0,
            "Measure.",
          ),
          Q(
            "Project documentation helps…",
            ["Portfolio and learning", "Nothing", "Only teachers", "Hide mistakes"],
            0,
            "Evidence.",
          ),
        ],
        orderLab(
          "Order the SwiftTech electronics learning path.",
          [
            "Introduction to Electronics",
            "Using a Digital Multimeter",
            "Breadboard & Basic Circuit Building",
            "Electronic Components Identification & Testing",
            "Basic Electronics Soldering",
            "Basic Electronics Troubleshooting",
          ],
          "Fundamentals → tools → building → fixing.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "An LED (Vf 2 V, 20 mA) on a 9 V battery needs a resistor of…",
      ["350 Ω (use 390 Ω)", "100 Ω", "9 Ω", "4.5 kΩ"],
      0,
      "(9 − 2) ÷ 0.02.",
    ),
    Q("Two 10 kΩ resistors in parallel equal…", ["5 kΩ", "20 kΩ", "10 kΩ", "0 Ω"], 0, "Half."),
    Q(
      "A 7805 drops 12 V to 5 V at 1 A. Heat dissipated?",
      ["7 W", "5 W", "12 W", "1 W"],
      0,
      "(12 − 5) × 1.",
    ),
    Q(
      "Why use a transistor to drive a motor from an Arduino?",
      [
        "Pins can only supply small currents",
        "To change AC to DC",
        "To store energy",
        "To measure speed",
      ],
      0,
      "Current.",
    ),
    Q(
      "Electrolytic capacitor installed backwards may…",
      ["Bulge or burst", "Work better", "Become a resistor", "Become AC"],
      0,
      "Polarity.",
    ),
    Q(
      "A 12 V sensor signal to an ESP32 input requires…",
      [
        "A voltage divider or level shifting to ≤3.3 V",
        "Direct connection",
        "A bigger resistor in parallel",
        "Nothing",
      ],
      0,
      "Protect pins.",
    ),
    Q("Resistor bands Brown–Black–Red mean…", ["1 kΩ", "10 kΩ", "100 Ω", "102 Ω"], 0, "10 × 100."),
    Q(
      "Relay coils need a flyback diode because…",
      [
        "Coils create voltage spikes when switched off",
        "They need more light",
        "They store data",
        "They are AC only",
      ],
      0,
      "Inductive kick.",
    ),
    Q(
      "An ESP32 12-bit ADC reads 2048 at 3.3 V reference. Voltage?",
      ["~1.65 V", "~2.5 V", "~3.3 V", "~0.5 V"],
      0,
      "Half scale.",
    ),
    Q(
      "Energy used by a 60 W device for 5 hours?",
      ["300 Wh", "12 Wh", "65 Wh", "3 kWh"],
      0,
      "60 × 5.",
    ),
    Q(
      "Most efficient way to get 5 V at 2 A from 24 V?",
      ["Buck converter", "Linear regulator", "Resistor divider", "Zener alone"],
      0,
      "Switching.",
    ),
    Q(
      "Beginners should practise on…",
      ["Low-voltage DC circuits", "Mains wiring", "TV power supplies", "Microwave ovens"],
      0,
      "Safety.",
    ),
  ],
};
