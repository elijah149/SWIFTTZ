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
  slug: "using-a-digital-multimeter",
  app: "multimeter",
  title: E("Using a Digital Multimeter"),
  tagline: E(
    "Measure safely and accurately: DC and AC voltage, current, resistance, continuity, diodes, capacitance, frequency and temperature; test batteries, components, cables, solar panels and circuits, with a practical lab in every lesson.",
  ),
  chapters: [
    chapter("Getting started", "beginner", [
      L(
        "mm-intro",
        "What a multimeter does",
        7,
        "A digital multimeter (DMM) measures voltage, current and resistance, plus extra functions like continuity and diode test. It's the most important tool in electronics.",
        TABLE(
          ["Function", "Symbol", "Use"],
          ["DC voltage", "V⎓ or VDC", "Batteries, power supplies, circuits"],
          ["AC voltage", "V~ or VAC", "Mains, transformer outputs"],
          ["Resistance", "Ω", "Resistors, sensors, wires"],
          ["Continuity", "Speaker/beep symbol", "Broken wires, fuses, shorts"],
          ["Diode test", "Diode symbol", "Diodes, LEDs, transistor junctions"],
          ["Current", "A, mA, µA", "Load current, battery drain"],
        ),
        {
          about: [
            "Common models in Tanzanian markets: DT-830 series (cheap, basic), UNI-T UT33/UT61, ANENG, and Fluke (professional). Even a cheap meter is useful if used correctly.",
            "Auto-ranging meters choose the range automatically; manual-ranging meters need you to select a range higher than the expected value.",
            "Key specs: CAT safety rating (CAT II/III for mains), accuracy, True RMS (for non-sine AC), resolution (counts, e.g. 2000 or 6000 counts).",
          ],
          steps: [
            "Identify your meter model.",
            "Read the dial symbols.",
            "Identify the jacks: COM, VΩ, mA, 10A.",
            "Check battery and fuses.",
            "Read the manual's safety section.",
          ],
          example:
            "A student buys a DT-830B for about TSh 15,000 and uses it to find a broken wire in her project in 2 minutes instead of rewiring everything.",
          mistakes: [
            "Not reading the manual.",
            "Using cheap meters on mains without CAT rating.",
            "Ignoring fuse and battery condition.",
          ],
          practice: [
            "List every symbol on your meter's dial.",
            "Find its CAT rating.",
            "Compare auto- and manual-ranging.",
          ],
        },
        [
          Q(
            "V⎓ means…",
            ["DC voltage", "AC voltage", "Resistance", "Current"],
            0,
            "Straight line symbol.",
          ),
          Q(
            "Auto-ranging meters…",
            [
              "Choose the range automatically",
              "Have no ranges",
              "Only measure AC",
              "Need no probes",
            ],
            0,
            "Convenient.",
          ),
          Q(
            "For mains work, check the meter's…",
            ["CAT safety rating", "Colour", "Weight", "Price only"],
            0,
            "Overvoltage protection.",
          ),
        ],
        matchLab(
          "Match the measurement to the function.",
          ["DC voltage", "AC voltage", "Continuity"],
          [
            ["Checking a 9 V battery", "DC voltage"],
            ["Wall socket (qualified person)", "AC voltage"],
            ["Is this USB cable broken inside?", "Continuity"],
            ["Solar panel output", "DC voltage"],
            ["Transformer secondary 12 V AC", "AC voltage"],
            ["Is the fuse blown?", "Continuity"],
          ],
          "DC sources, AC sources, open/closed paths.",
        ),
      ),
      L(
        "mm-parts",
        "Parts, jacks and probes",
        8,
        "Plugging probes into the right jacks is critical for correct and safe measurements.",
        TABLE(
          ["Jack", "Probe", "Use"],
          ["COM", "Black", "Common/reference for all measurements"],
          ["VΩmA (or VΩ)", "Red", "Voltage, resistance, continuity, diode, small current"],
          ["mA/µA", "Red", "Small currents (fused, e.g. 200 mA)"],
          ["10A / 20A", "Red", "Large currents (often unfused or high-energy fuse, time-limited)"],
        ),
        {
          about: [
            "The black lead always goes to COM. The red lead moves depending on the measurement. Leaving the red lead in a current jack and measuring voltage creates a short circuit through the meter.",
            "Probe care: check insulation for cracks, use finger guards, and replace damaged leads. Alligator clips help hands-free measuring.",
            "The 10 A jack often has a time limit (e.g. max 10 seconds at 10 A, then 15 minutes off). Read the label.",
          ],
          steps: [
            "Put black lead in COM.",
            "Choose the function on the dial.",
            "Move red lead to the correct jack.",
            "Inspect probe insulation.",
            "Return red lead to VΩ after current tests.",
          ],
          example:
            "A technician measures current in the 10A jack, forgets to move the red lead, then touches a 12 V battery in voltage mode: sparks and a blown fuse. Returning the lead to VΩ every time prevents it.",
          mistakes: [
            "Red lead left in current jack.",
            "Damaged probe insulation.",
            "Exceeding the 10 A time limit.",
          ],
          practice: [
            "Label your meter's jacks.",
            "Practise switching leads for V and A.",
            "Check your probes for damage.",
          ],
        },
        [
          Q("Black lead goes to…", ["COM", "10A", "mA", "VΩ"], 0, "Always COM."),
          Q(
            "Measuring voltage with red lead in 10A jack causes…",
            ["A short circuit through the meter", "Better accuracy", "Nothing", "Auto-ranging"],
            0,
            "Danger.",
          ),
          Q(
            "After current measurements…",
            ["Return red lead to VΩ", "Leave it", "Remove the battery", "Throw away probes"],
            0,
            "Habit.",
          ),
        ],
        matchLab(
          "Which jack does the red lead use?",
          ["VΩ jack", "mA jack", "10A jack"],
          [
            ["Measuring a 9 V battery voltage", "VΩ jack"],
            ["Measuring a 20 mA LED current", "mA jack"],
            ["Measuring a 3 A motor current", "10A jack"],
            ["Checking a resistor", "VΩ jack"],
            ["Measuring an Arduino board's 45 mA", "mA jack"],
            ["Measuring a 6 A load briefly", "10A jack"],
          ],
          "Voltage/resistance → VΩ; small current → mA; large current → 10A.",
        ),
      ),
      L(
        "mm-safety",
        "Multimeter safety",
        9,
        "Multimeters are safe when used correctly. Wrong settings or damaged equipment can cause shocks, burns or meter damage.",
        UL(
          "Check function, range and jacks before touching probes to a circuit.",
          "Use meters with CAT ratings suitable for the circuit.",
          "Hold probes behind finger guards.",
          "Never measure resistance or continuity on live circuits.",
          "Don't measure current across a voltage source.",
          "Leave mains measurements to trained people.",
        ),
        {
          about: [
            "CAT ratings: CAT II for appliance outlets, CAT III for distribution panels, CAT IV for service entrance. Many cheap meters claim ratings they don't meet; buy reputable brands for mains work.",
            "Resistance mode injects a small current; applying external voltage can damage the meter. Always power off and discharge capacitors first.",
            "One-hand rule for higher voltages: keep one hand away to avoid current across your chest.",
          ],
          steps: [
            "Inspect meter and leads.",
            "Set function and range.",
            "Plug leads correctly.",
            "Connect black first, then red.",
            "Remove red first, then black.",
          ],
          example:
            "A student tries to measure resistance on a powered Arduino board and gets nonsense readings; the meter's fuse blows. Powering off first gives correct readings.",
          mistakes: [
            "Resistance on live circuits.",
            "Damaged leads.",
            "Cheap meters on mains distribution boards.",
          ],
          practice: [
            "Write a pre-measurement checklist.",
            "Inspect your leads.",
            "Practise connect/disconnect order.",
          ],
        },
        [
          Q(
            "Resistance should be measured…",
            ["With power off", "On live circuits", "Only on mains", "With current flowing"],
            0,
            "Unpowered.",
          ),
          Q(
            "Connect order?",
            ["Black first, then red", "Red first always", "Both together", "Doesn't matter ever"],
            0,
            "Reference first.",
          ),
          Q(
            "CAT III suits…",
            ["Distribution panels", "Toys only", "Batteries only", "Nothing"],
            0,
            "Higher energy.",
          ),
        ],
        orderLab(
          "Order a safe measurement routine.",
          [
            "Inspect meter, probes and insulation",
            "Select the function and range",
            "Plug leads into the correct jacks",
            "Connect black probe, then red probe",
            "Read and record the value",
            "Remove red probe, then black",
          ],
          "Check → set → connect → read → disconnect.",
        ),
      ),
      L(
        "mm-reading",
        "Reading the display: ranges, units and resolution",
        9,
        "Understanding the display avoids misreadings: decimal points, prefixes, OL and negative signs all matter.",
        TABLE(
          ["Display", "Meaning"],
          ["OL or 1 (left)", "Over limit: value too high for range, or open circuit"],
          ["-5.02", "Negative: probes reversed (DC)"],
          ["mV, V", "Millivolts (÷1000), volts"],
          ["kΩ, MΩ", "Thousand ohms, million ohms"],
          ["AUTO", "Auto-ranging active"],
          ["HOLD", "Reading frozen"],
        ),
        {
          about: [
            "Manual range: choose the next range above the expected value. For a 9 V battery on a DT-830, choose 20 V, not 2 V (shows 1/OL) or 200 V (less resolution).",
            "Resolution: on the 20 V range you might see 9.12 V; on 200 V, only 9.1 V. Lower suitable range = more digits.",
            "Accuracy spec: e.g. ±(0.5% + 2 digits). On a 5.00 V reading, the true value may differ by about ±0.045 V. Good enough for most work.",
          ],
          steps: [
            "Estimate the expected value.",
            "Select a range just above it.",
            "Read value and unit carefully.",
            "Note negative signs.",
            "Use HOLD when probing awkward spots.",
          ],
          example:
            'A reading of "1.48" on the 2000m range is 1.48 V (1,480 mV), a healthy AA battery. On the 20 V range it shows 1.48 too, but with fewer digits on 200 V.',
          mistakes: ["Ignoring units (mV vs V).", "Wrong range giving OL.", "Misreading kΩ as Ω."],
          practice: [
            "Measure one battery on 3 ranges.",
            "Convert 4.7 kΩ and 1.2 MΩ to ohms.",
            "Find your meter's accuracy spec.",
          ],
        },
        [
          Q('"OL" means…', ["Over limit/open", "Low battery", "Zero", "OK"], 0, "Out of range."),
          Q(
            "Negative DC reading means…",
            ["Probes reversed", "Meter broken", "AC present", "Short circuit"],
            0,
            "Polarity.",
          ),
          Q(
            "Best manual range for a 9 V battery?",
            ["20 V", "2 V", "200 V", "1000 V"],
            0,
            "Just above.",
          ),
        ],
        calcLab(
          "Unit conversions from the display.",
          [
            { label: "Display 1480 on mV range → volts", answer: 1.48, tol: 0.001, unit: "V" },
            { label: "Display 4.70 on kΩ → ohms", answer: 4700, tol: 0, unit: "Ω" },
            {
              label: "Accuracy ±(0.5% + 2 digits) on 5.00 V (last digit 0.01 V): max error (V)",
              answer: 0.045,
              tol: 0.003,
              unit: "V",
            },
          ],
          "÷1000; ×1000; 5 × 0.005 + 0.02.",
        ),
      ),
      L(
        "mm-dc-voltage",
        "Measuring DC voltage",
        10,
        "DC voltage measurements show whether power is reaching parts of a circuit and whether batteries and supplies are healthy.",
        UL(
          "Dial to V⎓ (DC volts).",
          "Black probe to ground/negative, red to the point being tested.",
          "Measure in parallel (across) the component or supply.",
          "Circuit stays powered.",
          "Choose range above expected voltage.",
          "Record readings at key points.",
        ),
        {
          about: [
            'Voltage is always between two points. Measuring "at a pin" means between that pin and ground (0 V reference).',
            "Voltage drop across a component shows how much voltage it uses. In a series LED circuit on 5 V: LED ~2 V, resistor ~3 V.",
            "Loaded vs unloaded: a weak battery may show normal voltage with no load but drop sharply when powering something. Test under load when possible.",
          ],
          steps: [
            "Set to DC volts.",
            "Black to ground.",
            "Red to test point.",
            "Read voltage.",
            "Compare with expected values.",
          ],
          example:
            "An ESP32 keeps rebooting. Measuring the 3.3 V pin while Wi-Fi starts shows dips to 2.9 V. A better regulator and capacitor fix it.",
          mistakes: [
            "Measuring in series.",
            "Not using ground as reference.",
            "Testing batteries only without load.",
          ],
          practice: [
            "Measure 3 battery voltages.",
            "Measure voltages across an LED and its resistor.",
            "Measure a USB port's voltage.",
          ],
        },
        [
          Q(
            "Voltage is measured…",
            ["In parallel across points", "In series", "With power off", "Through the 10A jack"],
            0,
            "Across.",
          ),
          Q(
            "Red probe at 3.3 V pin, black at…",
            ["Ground", "5 V", "Another 3.3 V", "Air"],
            0,
            "Reference.",
          ),
          Q(
            "Battery shows 12.6 V unloaded but drops to 10 V under load. It is…",
            ["Weak", "Perfect", "Overcharged", "AC"],
            0,
            "Load test.",
          ),
        ],
        calcLab(
          "DC voltage analysis.",
          [
            {
              label: "5 V supply, LED drop 2.1 V: resistor drop (V)",
              answer: 2.9,
              tol: 0.001,
              unit: "V",
            },
            {
              label: "Resistor 150 Ω with that drop: current (mA)",
              answer: 19.33,
              tol: 0.003,
              unit: "mA",
            },
            {
              label: "Battery 12.6 V no load, 11.8 V at 5 A: internal resistance (Ω)",
              answer: 0.16,
              tol: 0.003,
              unit: "Ω",
            },
          ],
          "5 − 2.1; 2.9 ÷ 150; (12.6 − 11.8) ÷ 5.",
        ),
      ),
      L(
        "mm-ac-voltage",
        "Measuring AC voltage (safely)",
        8,
        "AC voltage measurements check transformer outputs, generator outputs and mains supply. Mains work requires training and proper equipment.",
        UL(
          "Dial to V~ (AC volts).",
          "Polarity doesn't matter for AC.",
          "Use CAT-rated meter and probes for mains.",
          "Beginners: practise on low-voltage AC (transformer secondary).",
          "True RMS meters read non-sine waveforms correctly.",
          "Never measure mains alone or with wet hands.",
        ),
        {
          about: [
            "Tanzania mains: 230 V nominal, 50 Hz. Readings of 210–250 V are common depending on location and load.",
            "Average-responding meters can misread distorted AC (inverters, dimmers). True RMS meters measure the real heating value.",
            "Low-voltage AC practice: a 230:12 V transformer secondary (with proper insulation) lets you practise AC measurement safely.",
          ],
          steps: [
            "Confirm meter CAT rating.",
            "Set to AC volts and correct range.",
            "Insert probes carefully.",
            "Read and record.",
            "Remove probes and switch the meter off.",
          ],
          example:
            "A modified-sine inverter reads 190 V on a cheap meter but 228 V on a True RMS meter. The cheap meter's reading was misleading.",
          mistakes: ["Using DC mode for AC.", "Cheap meters on mains.", "Touching probe tips."],
          practice: [
            "Measure a low-voltage transformer output.",
            "Find whether your meter is True RMS.",
            "Explain RMS in your own words.",
          ],
        },
        [
          Q(
            "Tanzania mains nominal voltage?",
            ["230 V AC", "110 V AC", "12 V DC", "400 V DC"],
            0,
            "Standard.",
          ),
          Q(
            "True RMS meters…",
            [
              "Measure non-sine AC correctly",
              "Only measure DC",
              "Are less accurate",
              "Don't exist",
            ],
            0,
            "Real heating value.",
          ),
          Q(
            "Polarity for AC voltage measurement…",
            [
              "Doesn't matter",
              "Must be red to neutral",
              "Must be black to live",
              "Reverses the reading",
            ],
            0,
            "Alternating.",
          ),
        ],
        calcLab(
          "AC relationships (sine wave).",
          [
            {
              label: "Peak voltage of 230 V RMS (V) (× 1.414)",
              answer: 325.2,
              tol: 0.003,
              unit: "V",
            },
            { label: "Period of 50 Hz (ms)", answer: 20, tol: 0, unit: "ms" },
            {
              label: "RMS of a 17 V peak sine (V) (÷ 1.414)",
              answer: 12.02,
              tol: 0.003,
              unit: "V",
            },
          ],
          "230 × 1.414; 1000 ÷ 50; 17 ÷ 1.414.",
        ),
      ),
      L(
        "mm-resistance",
        "Measuring resistance",
        9,
        "Resistance mode checks resistor values, sensor readings, wires and heating elements.",
        UL(
          "Power off and disconnect the circuit.",
          "Dial to Ω.",
          "Touch probes together: note lead resistance (~0.1–0.5 Ω).",
          "Measure across the component.",
          "Remove the component from circuit for accurate readings.",
          "Don't touch both probe tips with fingers (your body adds resistance).",
        ),
        {
          about: [
            "In-circuit measurements are affected by parallel paths: other components can make readings lower than the resistor's true value. Lift one leg for accuracy.",
            "Tolerance: a 1 kΩ ±5% resistor can read 950–1050 Ω and still be good.",
            "Sensors: measure an LDR in light and dark, or a thermistor at room temperature and when warmed by your fingers, to check they respond.",
          ],
          steps: [
            "Power off.",
            "Select Ω range.",
            "Zero/check lead resistance.",
            "Measure the component.",
            "Compare with expected value and tolerance.",
          ],
          example:
            "A heater element measures 26.5 Ω. At 230 V it would draw 230 ÷ 26.5 ≈ 8.7 A (about 2 kW), matching its label: the element is fine.",
          mistakes: [
            "Measuring on powered circuits.",
            "Holding probe tips with both hands.",
            "Forgetting tolerance.",
          ],
          practice: [
            "Measure 5 resistors and compare with colour codes.",
            "Test an LDR in light and dark.",
            "Measure your probe lead resistance.",
          ],
        },
        [
          Q(
            "Before measuring resistance…",
            ["Turn power off", "Turn power on", "Use the 10A jack", "Use AC mode"],
            0,
            "Safety and accuracy.",
          ),
          Q(
            "A 1 kΩ ±5% resistor reading 1,040 Ω is…",
            ["Within tolerance", "Faulty", "Shorted", "Open"],
            0,
            "950–1050.",
          ),
          Q(
            "In-circuit readings may be lower because…",
            ["Parallel paths", "Meter is broken", "Gravity", "AC mains"],
            0,
            "Other components.",
          ),
        ],
        calcLab(
          "Resistance checks.",
          [
            { label: "1 kΩ ±5%: minimum acceptable (Ω)", answer: 950, tol: 0, unit: "Ω" },
            {
              label: "Measured 10.3 Ω with 0.3 Ω lead resistance: true value (Ω)",
              answer: 10,
              tol: 0,
              unit: "Ω",
            },
            { label: "Heater 26.5 Ω on 230 V: power (W)", answer: 1996.2, tol: 0.003, unit: "W" },
          ],
          "1000 × 0.95; 10.3 − 0.3; 230² ÷ 26.5.",
        ),
      ),
      L(
        "mm-continuity",
        "Continuity testing",
        8,
        "Continuity mode beeps when there's a low-resistance path. It's the fastest way to find broken wires, check fuses and detect shorts.",
        UL(
          "Power off the circuit.",
          "Dial to continuity (beep symbol).",
          "Touch probes together: it should beep.",
          "Beep = connected; no beep = open.",
          "Check cables end to end.",
          "Check for unwanted shorts between power and ground.",
        ),
        {
          about: [
            "Continuity typically beeps below about 30–50 Ω. A beep doesn't guarantee a perfect connection; for high-current paths, also check resistance and voltage drop under load.",
            "Short check: before powering a new board, test between VCC and GND. A beep usually means a solder bridge or wrong component.",
            "Large capacitors may beep briefly as they charge from the meter; wait and see if it stops.",
          ],
          steps: [
            "Power off.",
            "Set continuity mode.",
            "Test the probes together.",
            "Probe the path.",
            "Interpret beep vs silence.",
          ],
          example:
            "A breadboard project doesn't work. Continuity tests reveal one jumper wire is broken inside. Replacing it fixes the circuit in minutes.",
          mistakes: [
            "Testing on live circuits.",
            "Assuming a beep means a high-current-capable connection.",
            "Forgetting to test VCC–GND before powering.",
          ],
          practice: [
            "Test 10 jumper wires.",
            "Check a fuse.",
            "Test VCC to GND on a board before powering.",
          ],
        },
        [
          Q(
            "A beep in continuity mode means…",
            ["Low-resistance path (connected)", "High voltage", "Open circuit", "AC present"],
            0,
            "Connected.",
          ),
          Q(
            "Before powering a new PCB test…",
            ["VCC to GND for shorts", "Nothing", "Only colours", "Battery colour"],
            0,
            "Prevent damage.",
          ),
          Q(
            "A blown fuse shows…",
            ["No beep (open)", "Continuous beep", "230 V", "Negative ohms"],
            0,
            "Broken path.",
          ),
        ],
        matchLab(
          "Interpret the continuity result.",
          ["Good", "Problem"],
          [
            ["USB cable end-to-end: beep on each wire", "Good"],
            ["Fuse: no beep", "Problem"],
            ["VCC to GND on new board: beep", "Problem"],
            ["Switch pressed: beep; released: silent", "Good"],
            ["Jumper wire: no beep", "Problem"],
            ["Two separate tracks: silent", "Good"],
          ],
          "Connected where expected, open where expected.",
        ),
      ),
    ]),
    chapter("Measuring components and current", "intermediate", [
      L(
        "mm-current",
        "Measuring DC current",
        10,
        "Current measurements show how much a circuit consumes. The meter must be placed in series, so the circuit current flows through it.",
        UL(
          "Power off and break the circuit.",
          "Move red lead to mA or 10A jack.",
          "Dial to A⎓ or mA⎓.",
          "Insert meter in series.",
          "Power on and read.",
          "Power off, remove meter, return red lead to VΩ.",
        ),
        {
          about: [
            "Start with the 10 A range if unsure, then move to mA for small currents. The mA input is fused (e.g. 200 mA or 400 mA); exceeding it blows the fuse.",
            "Never connect the meter in current mode directly across a battery or supply: it's nearly a short circuit.",
            "Alternative: measure voltage across a known resistor and use I = V ÷ R. This avoids breaking the circuit.",
          ],
          steps: [
            "Estimate current.",
            "Choose jack and range.",
            "Break the circuit and insert meter in series.",
            "Power on and read.",
            "Restore circuit and lead position.",
          ],
          example:
            "A battery-powered sensor drains batteries in 2 days. Measuring current shows 45 mA in sleep mode due to a power LED. Removing the LED reduces it to 0.2 mA.",
          mistakes: [
            "Meter in parallel in current mode.",
            "Using mA jack for large currents.",
            "Forgetting to move the red lead back.",
          ],
          practice: [
            "Measure LED circuit current.",
            "Measure an Arduino board's current.",
            "Use the shunt-resistor method.",
          ],
        },
        [
          Q(
            "Current is measured…",
            ["In series", "In parallel", "With power off only", "Across a battery"],
            0,
            "Through the meter.",
          ),
          Q(
            "If unsure of current size, start with…",
            ["10A range", "µA range", "Ω range", "AC range"],
            0,
            "Avoid blowing fuse.",
          ),
          Q(
            "Current mode across a battery causes…",
            ["A short circuit", "Accurate voltage", "Nothing", "Faster charging"],
            0,
            "Low resistance.",
          ),
        ],
        calcLab(
          "Current measurements and battery life.",
          [
            {
              label: "Voltage across 10 Ω shunt is 0.25 V: current (mA)",
              answer: 25,
              tol: 0,
              unit: "mA",
            },
            { label: "2,000 mAh battery at 45 mA: hours", answer: 44.44, tol: 0.003, unit: "h" },
            { label: "Same battery at 0.2 mA: days", answer: 416.67, tol: 0.003, unit: "days" },
          ],
          "0.25 ÷ 10; 2000 ÷ 45; 2000 ÷ 0.2 ÷ 24.",
        ),
      ),
      L(
        "mm-diode",
        "Diode test mode",
        9,
        "Diode mode shows the forward voltage of a PN junction. It tests diodes, LEDs and transistor junctions.",
        UL(
          "Power off.",
          "Dial to diode symbol.",
          "Red on anode, black on cathode: shows forward voltage (e.g. 0.5–0.7 V silicon).",
          "Reverse probes: shows OL (blocking).",
          "Both directions OL: open diode.",
          "Both directions ~0: shorted diode.",
        ),
        {
          about: [
            "Typical readings: silicon ~0.5–0.7 V, Schottky ~0.15–0.35 V, LEDs 1.6–3 V (many meters can light small LEDs dimly).",
            "Transistor test: an NPN BJT behaves like two diodes from base to collector and base to emitter (base is the anode). This helps find pins and check if it's damaged.",
            "In-circuit readings can be misleading because of parallel components; remove the part if results are unclear.",
          ],
          steps: [
            "Set diode mode.",
            "Probe anode (red) and cathode (black).",
            "Record forward voltage.",
            "Reverse probes.",
            "Interpret result.",
          ],
          example:
            "A solar charge controller's blocking diode reads 0.00 V both ways: shorted. Replacing it stops the battery draining into the panel at night.",
          mistakes: [
            "Testing powered circuits.",
            "Misreading OL as faulty when probes are reversed.",
            "Not removing parts when in-circuit readings are odd.",
          ],
          practice: [
            "Test 3 diodes in both directions.",
            "Find base of an NPN transistor.",
            "Light an LED with diode mode.",
          ],
        },
        [
          Q(
            "Good silicon diode forward reading?",
            ["~0.6 V", "0.00 V", "OL both ways", "12 V"],
            0,
            "PN junction.",
          ),
          Q(
            "OL in both directions means…",
            ["Open diode", "Good diode", "Shorted diode", "Schottky"],
            0,
            "No conduction.",
          ),
          Q(
            "NPN transistor base acts like…",
            ["Anode of two diodes", "Cathode", "Resistor", "Capacitor"],
            0,
            "B→C and B→E.",
          ),
        ],
        matchLab(
          "Diagnose the diode from its readings (forward / reverse).",
          ["Good", "Open", "Shorted"],
          [
            ["0.62 V / OL", "Good"],
            ["OL / OL", "Open"],
            ["0.00 V / 0.00 V", "Shorted"],
            ["0.28 V / OL (Schottky)", "Good"],
            ["0.01 V / 0.02 V", "Shorted"],
            ["OL / OL on a new diode leg pair", "Open"],
          ],
          "One-way conduction is healthy.",
        ),
      ),
      L(
        "mm-capacitance",
        "Measuring capacitance",
        8,
        "Many meters measure capacitance (F, µF, nF). It helps check capacitors that have dried out or lost value.",
        UL(
          "Power off and discharge the capacitor first.",
          "Remove from circuit if possible.",
          "Dial to capacitance (−||−).",
          "Observe polarity for electrolytics (red to +).",
          "Wait for large values to settle.",
          "Compare with marked value and tolerance (±20% common).",
        ),
        {
          about: [
            "Discharging: large capacitors can store dangerous energy. Use a resistor (e.g. 1 kΩ, 2 W) across terminals, then confirm with DC voltage mode.",
            "Capacitance meters don't detect high ESR (equivalent series resistance), a common electrolytic failure. ESR meters or component testers do.",
            "Signs of bad electrolytics: bulging top, leaking, swollen base, or measuring far below rated capacitance.",
          ],
          steps: [
            "Discharge the capacitor.",
            "Remove it if possible.",
            "Set capacitance mode.",
            "Measure with correct polarity.",
            "Compare to tolerance.",
          ],
          example:
            "A TV power supply has 3 bulging 1000 µF capacitors measuring 320 µF. Replacing them restores the TV.",
          mistakes: [
            "Measuring charged capacitors.",
            "Ignoring bulging caps that measure OK.",
            "Expecting exact values.",
          ],
          practice: [
            "Measure 3 capacitors.",
            "Calculate tolerance limits.",
            "Practise discharging safely.",
          ],
        },
        [
          Q(
            "Before measuring capacitance…",
            ["Discharge the capacitor", "Charge it fully", "Apply mains", "Heat it"],
            0,
            "Safety.",
          ),
          Q(
            "A 100 µF ±20% cap reading 75 µF is…",
            ["Out of tolerance (low)", "Perfect", "High", "Shorted"],
            0,
            "Min 80 µF.",
          ),
          Q(
            "Common electrolytic failure not shown by capacitance mode?",
            ["High ESR", "Colour change", "Weight change", "Size"],
            0,
            "ESR meter needed.",
          ),
        ],
        calcLab(
          "Capacitor tolerance (±20%).",
          [
            { label: "Minimum value for 470 µF", answer: 376, tol: 0, unit: "µF" },
            { label: "Maximum value for 470 µF", answer: 564, tol: 0, unit: "µF" },
            {
              label: "Measured 320 µF on a 1000 µF cap: % of rated",
              answer: 32,
              tol: 0,
              unit: "%",
            },
          ],
          "470 × 0.8; 470 × 1.2; 320 ÷ 1000 × 100.",
        ),
      ),
      L(
        "mm-frequency",
        "Frequency, duty cycle and temperature",
        8,
        "Many meters also measure frequency (Hz), duty cycle (%) and temperature (with a thermocouple).",
        UL(
          "Hz mode: signal frequency (e.g. 50 Hz mains, PWM).",
          "% mode: duty cycle of PWM.",
          "Temperature: K-type thermocouple probe (°C).",
          "hFE socket: transistor gain (basic).",
          "NCV: non-contact voltage detection (indicator only).",
          "Use HOLD/MAX/MIN where available.",
        ),
        {
          about: [
            "PWM checks: an Arduino analogWrite(127) should show ~50% duty and ~490 Hz. Wrong values point to code or wiring problems.",
            "Temperature: check heatsinks, motors and battery packs. Rising temperature reveals overloads before failures.",
            "NCV detectors indicate AC presence but are not proof of safety. Always confirm with proper methods before touching wires.",
          ],
          steps: [
            "Select Hz or % mode.",
            "Probe the signal and ground.",
            "Read and compare with expected.",
            "Attach thermocouple for temperature.",
            "Record results.",
          ],
          example:
            "A solar inverter's heatsink reads 78 °C at noon. Cleaning dust from its fan drops it to 55 °C, preventing shutdowns.",
          mistakes: [
            "Trusting NCV alone.",
            "No ground reference for frequency.",
            "Expecting meter to show waveform shape.",
          ],
          practice: [
            "Measure PWM duty cycle from a microcontroller.",
            "Measure a heatsink temperature.",
            "Check mains frequency (trained supervision).",
          ],
        },
        [
          Q("analogWrite(127) duty cycle?", ["~50%", "~100%", "~10%", "0%"], 0, "127/255."),
          Q(
            "NCV detectors are…",
            [
              "Indicators only, not proof of safety",
              "Perfectly reliable",
              "For DC only",
              "Resistance testers",
            ],
            0,
            "Confirm properly.",
          ),
          Q(
            "Thermocouple type commonly with DMMs?",
            ["K-type", "Z-type", "USB-type", "Q-type"],
            0,
            "Standard.",
          ),
        ],
        calcLab(
          "PWM and temperature.",
          [
            { label: "Duty cycle of analogWrite(191) (%)", answer: 74.9, tol: 0.003, unit: "%" },
            {
              label: "Average voltage at that duty from 5 V (V)",
              answer: 3.745,
              tol: 0.003,
              unit: "V",
            },
            {
              label: "Heatsink cooled from 78 °C to 55 °C: drop (°C)",
              answer: 23,
              tol: 0,
              unit: "°C",
            },
          ],
          "191/255 × 100; 5 × 0.749; 78 − 55.",
        ),
      ),
      L(
        "mm-components",
        "Testing common components",
        10,
        "Combining modes lets you test most components quickly.",
        TABLE(
          ["Component", "Mode", "Good result"],
          ["Resistor", "Ω", "Within tolerance"],
          ["Diode/LED", "Diode", "Forward Vf, reverse OL"],
          ["Capacitor", "Capacitance", "Within ±20%"],
          ["Fuse", "Continuity", "Beep"],
          ["Switch/button", "Continuity", "Beep when pressed only"],
          ["Speaker/coil", "Ω", "Low resistance (e.g. 8 Ω)"],
          ["Potentiometer", "Ω", "Changes smoothly when turned"],
        ),
        {
          about: [
            "Potentiometer test: measure ends (total value), then wiper to one end while turning. Jumps or OL indicate dirty or broken tracks.",
            "Relay test: coil resistance (e.g. 70 Ω for 5 V), then apply coil voltage and check contacts with continuity.",
            "Transistors: diode mode on junctions; MOSFETs need special methods (component testers make this easier).",
          ],
          steps: [
            "Identify the component.",
            "Choose the right mode.",
            "Measure out of circuit if possible.",
            "Compare with expected values.",
            "Label good and bad parts.",
          ],
          example:
            "A repair technician tests a dead amplifier: the fuse beeps, resistors are fine, but one diode is shorted. Replacing the diode restores the amplifier.",
          mistakes: [
            "Testing parts in circuit and misjudging.",
            "Using wrong mode.",
            "Not recording results.",
          ],
          practice: [
            "Test 10 components from a kit.",
            "Test a potentiometer through its full range.",
            "Test a relay coil and contacts.",
          ],
        },
        [
          Q(
            "Test a fuse with…",
            ["Continuity", "AC voltage", "Capacitance", "Frequency"],
            0,
            "Open or closed.",
          ),
          Q(
            "A potentiometer reading jumps while turning. It's…",
            ["Dirty or damaged", "Perfect", "Over-voltage", "A capacitor"],
            0,
            "Track issue.",
          ),
          Q(
            "Relay coil check?",
            ["Resistance of the coil", "Frequency", "Temperature only", "AC current"],
            0,
            "Coil continuity.",
          ),
        ],
        matchLab(
          "Choose the mode for each test.",
          ["Ω (resistance)", "Diode", "Continuity"],
          [
            ["Checking a 220 Ω resistor", "Ω (resistance)"],
            ["Checking an LED", "Diode"],
            ["Checking a push button", "Continuity"],
            ["Checking a speaker coil (8 Ω)", "Ω (resistance)"],
            ["Checking a 1N4007", "Diode"],
            ["Checking a fuse", "Continuity"],
          ],
          "Value → Ω; junction → diode; open/closed → continuity.",
        ),
      ),
      L(
        "mm-batteries",
        "Testing batteries",
        9,
        "Battery voltage indicates state of charge; load tests reveal health.",
        TABLE(
          ["Battery", "Full", "Empty (approx.)"],
          ["AA alkaline", "1.5–1.6 V", "~1.0 V"],
          ["NiMH AA", "1.35–1.4 V", "~1.0 V"],
          ["Li-ion 18650", "4.2 V", "~3.0 V"],
          ["12 V lead-acid (rested)", "12.7 V", "~11.8 V (50%)"],
          ["12.8 V LiFePO4", "13.4–13.6 V", "~12.0 V"],
        ),
        {
          about: [
            "Lead-acid resting voltage (after a few hours without charge/load) gives approximate state of charge: 12.7 V ≈ 100%, 12.4 V ≈ 75%, 12.2 V ≈ 50%, 12.0 V ≈ 25%.",
            "Load test: measure voltage while drawing a known current. Large drops indicate high internal resistance (aged battery).",
            "Li-ion below ~2.5 V may be damaged; don't charge with ordinary chargers if deeply discharged without proper recovery features.",
          ],
          steps: [
            "Rest the battery.",
            "Measure open-circuit voltage.",
            "Apply a known load.",
            "Measure loaded voltage.",
            "Estimate condition.",
          ],
          example:
            "A solar system's 12 V battery reads 12.6 V in the morning but drops to 11.2 V when the fridge starts. Its internal resistance is high; it needs replacement.",
          mistakes: [
            "Measuring right after charging (surface charge).",
            "Only no-load tests.",
            "Ignoring temperature effects.",
          ],
          practice: [
            "Measure 5 batteries of different types.",
            "Do a simple load test with a bulb.",
            "Estimate a lead-acid battery's charge.",
          ],
        },
        [
          Q("Fully charged Li-ion cell?", ["4.2 V", "3.0 V", "1.5 V", "12 V"], 0, "Max charge."),
          Q(
            "Rested 12 V lead-acid at 12.2 V is about…",
            ["50% charged", "100%", "0%", "Overcharged"],
            0,
            "SoC table.",
          ),
          Q(
            "Load tests reveal…",
            ["Internal resistance/health", "Colour", "Brand", "Nothing"],
            0,
            "Voltage sag.",
          ),
        ],
        calcLab(
          "Battery testing.",
          [
            {
              label: "No-load 12.6 V, loaded 11.6 V at 10 A: internal resistance (Ω)",
              answer: 0.1,
              tol: 0,
              unit: "Ω",
            },
            { label: "Power lost inside the battery at 10 A (W)", answer: 10, tol: 0, unit: "W" },
            {
              label: "Li-ion at 3.7 V in range 3.0–4.2 V: approximate % (linear)",
              answer: 58.33,
              tol: 0.003,
              unit: "%",
            },
          ],
          "(12.6−11.6)/10; 10² × 0.1; (3.7−3.0)/(1.2) × 100.",
        ),
      ),
      L(
        "mm-cables",
        "Testing cables, connectors and switches",
        8,
        "Many faults are simple broken cables or bad connections. Continuity and resistance tests find them fast.",
        UL(
          "Continuity end-to-end for each conductor.",
          "Check for shorts between conductors.",
          "Flex the cable while testing (intermittent faults).",
          "Check connector pins and solder joints.",
          "Measure voltage drop under load for power cables.",
          "Test switches in both positions.",
        ),
        {
          about: [
            "USB cables often break near the plug. Flexing while testing continuity reveals intermittent breaks.",
            "Voltage drop test: measure voltage at both ends of a power cable under load. A big difference indicates thin or damaged wire or bad connections.",
            "Extension cords and power strips: inspect visually; leave mains testing to qualified people.",
          ],
          steps: [
            "Identify pins/conductors.",
            "Test continuity of each.",
            "Test for shorts between them.",
            "Flex and retest.",
            "Measure voltage drop under load.",
          ],
          example:
            "A phone charges slowly. The cable's power wire measures 1.2 Ω (should be ~0.2 Ω). At 2 A it drops 2.4 V. A new cable restores fast charging.",
          mistakes: [
            "Not flexing cables.",
            "Ignoring connector corrosion.",
            "Assuming new cables are good.",
          ],
          practice: [
            "Test 3 USB cables.",
            "Measure voltage drop in a power lead.",
            "Test a switch in both positions.",
          ],
        },
        [
          Q(
            "Intermittent cable faults are found by…",
            [
              "Flexing while testing continuity",
              "Looking only",
              "Using AC mode",
              "Weighing the cable",
            ],
            0,
            "Movement.",
          ),
          Q(
            "Big voltage drop in a power cable means…",
            ["High resistance (thin/damaged)", "Perfect cable", "AC current", "Low current"],
            0,
            "Losses.",
          ),
          Q(
            "A switch should show…",
            ["Continuity in ON, open in OFF", "Always beep", "Never beep", "OL in ON"],
            0,
            "Correct operation.",
          ),
        ],
        calcLab(
          "Cable voltage drop.",
          [
            { label: "Cable 1.2 Ω at 2 A: voltage drop (V)", answer: 2.4, tol: 0, unit: "V" },
            { label: "Voltage left at phone from 5 V (V)", answer: 2.6, tol: 0, unit: "V" },
            { label: "Good cable 0.2 Ω at 2 A: drop (V)", answer: 0.4, tol: 0, unit: "V" },
          ],
          "1.2 × 2; 5 − 2.4; 0.2 × 2.",
        ),
      ),
      L(
        "mm-solar",
        "Testing solar panels and charge systems",
        9,
        "Multimeters help check solar panels, charge controllers and batteries in solar home systems.",
        TABLE(
          ["Test", "How", "Typical (12 V panel)"],
          ["Open-circuit voltage Voc", "DC V across panel, disconnected", "~18–22 V in sun"],
          [
            "Short-circuit current Isc",
            "10A range briefly across panel (within meter limits)",
            "Near rated Isc",
          ],
          ["Charging voltage", "At battery terminals while charging", "13.8–14.4 V (lead-acid)"],
          ["Load voltage", "At load terminals", "Above ~11.5 V"],
        ),
        {
          about: [
            "Voc and Isc are on the panel label. Compare measured values in strong sun: much lower Voc may mean damaged cells or wiring; low Isc may mean shading or dirt.",
            "Only measure Isc on small panels within your meter's current rating and time limit. For larger panels, use a clamp meter.",
            "Charge controller check: panel voltage in, battery voltage, and load output. Compare with the controller's display and settings.",
          ],
          steps: [
            "Read the panel label.",
            "Measure Voc in sunlight.",
            "Measure Isc if safe.",
            "Measure battery voltage while charging.",
            "Check load output voltage.",
          ],
          example:
            "A rural shop's solar system stops charging. Voc reads 0 V at the controller but 21 V at the panel: a broken cable joint on the roof. Repairing it restores charging.",
          mistakes: [
            "Measuring Isc on large panels with small meters.",
            "Testing in cloudy conditions and blaming the panel.",
            "Ignoring cable joints.",
          ],
          practice: [
            "Measure Voc of a small panel.",
            "Check a charge controller's input and output.",
            "Record readings morning, noon and evening.",
          ],
        },
        [
          Q(
            "Voc is measured…",
            [
              "Across panel terminals with no load",
              "In series with a load",
              "With power off",
              "In AC mode",
            ],
            0,
            "Open circuit.",
          ),
          Q(
            "Typical 12 V panel Voc in sun?",
            ["~18–22 V", "~5 V", "~230 V", "~1 V"],
            0,
            "36 cells.",
          ),
          Q(
            "Panel 21 V but 0 V at controller means…",
            ["Cable or connection fault between them", "Bad battery", "Bad sunlight", "AC needed"],
            0,
            "Isolate.",
          ),
        ],
        calcLab(
          "Solar measurements.",
          [
            { label: "Panel Vmp 18 V, Imp 5.5 A: power (W)", answer: 99, tol: 0, unit: "W" },
            {
              label: "Measured 17.5 V and 4.4 A at noon: power (W)",
              answer: 77,
              tol: 0,
              unit: "W",
            },
            { label: "That is what % of rated?", answer: 77.78, tol: 0.003, unit: "%" },
          ],
          "18 × 5.5; 17.5 × 4.4; 77 ÷ 99 × 100.",
        ),
      ),
    ]),
    chapter("Troubleshooting with a multimeter", "advanced", [
      L(
        "mm-method",
        "A systematic measurement method",
        9,
        "Measuring randomly wastes time. A method finds faults faster.",
        UL(
          "Understand what the circuit should do.",
          "Check power first.",
          "Follow the signal/power path step by step.",
          "Compare measured vs expected values.",
          "Halve the problem (split the circuit).",
          "Record every measurement.",
        ),
        {
          about: [
            "Power first: most faults are missing or wrong power. Check supply, fuses, switches, regulators and ground connections before anything else.",
            "Half-split method: measure in the middle of the path. If OK there, the fault is after; if not, it's before. Repeat.",
            "Known-good comparison: measure the same points on a working unit for reference values.",
          ],
          steps: [
            "State the symptom.",
            "Check supply and ground.",
            "Follow the path from source to load.",
            "Use half-splitting.",
            "Fix and verify.",
          ],
          example:
            "A 5 V LED strip doesn't light. Supply 5 V OK, after switch 0 V. The switch is faulty: found in 2 measurements.",
          mistakes: ["Starting with complex parts.", "Not checking ground.", "No notes."],
          practice: [
            "Write expected voltages for a simple circuit.",
            "Practise half-splitting on a 6-stage chain.",
            "Keep a measurement log.",
          ],
        },
        [
          Q(
            "Check first…",
            ["Power and ground", "Microcontroller code", "Colours", "Datasheets of every part"],
            0,
            "Most faults.",
          ),
          Q(
            "Half-split method…",
            [
              "Measures the middle to halve the search",
              "Measures randomly",
              "Replaces half the parts",
              "Splits the board physically",
            ],
            0,
            "Efficient.",
          ),
          Q(
            "Known-good comparison uses…",
            ["A working unit's readings", "Guesswork", "The price", "Internet comments"],
            0,
            "Reference.",
          ),
        ],
        orderLab(
          "Order the troubleshooting method.",
          [
            "Describe the symptom clearly",
            "Check supply voltage and fuses",
            "Check ground connections",
            "Follow the path, measuring at each stage",
            "Identify where readings stop matching expectations",
            "Fix, then re-measure to verify",
          ],
          "Symptom → power → path → locate → fix → verify.",
        ),
      ),
      L(
        "mm-voltage-map",
        "Voltage mapping a circuit",
        9,
        "Measuring voltages at key points and comparing to expectations quickly reveals faults.",
        UL(
          "Mark test points on the schematic.",
          "Write expected voltages.",
          "Measure each point relative to ground.",
          "Highlight differences.",
          "Investigate where readings change unexpectedly.",
          "Keep a table of results.",
        ),
        {
          about: [
            "In a series chain, voltage drops add up to the supply. If a resistor drops all the voltage, it's likely open; if it drops 0 V, it may be shorted or no current flows.",
            "Microcontroller pins: check VCC, GND, reset pin, crystal/oscillator presence and I/O pins against expected logic levels.",
            "Regulators: input voltage, output voltage and ground pin. Correct input but wrong output suggests a faulty regulator or overload.",
          ],
          steps: [
            "Mark points on the schematic.",
            "Calculate expected voltages.",
            "Measure and record.",
            "Compare.",
            "Investigate the first mismatch.",
          ],
          example:
            "In an LED chain on 12 V, the resistor shows 12 V across it and the LED 0 V: the circuit is open (no current). The LED is open or reversed.",
          mistakes: [
            "Measuring without expected values.",
            "Measuring between wrong points.",
            "Not recording.",
          ],
          practice: [
            "Voltage-map a breadboard circuit.",
            "Map an Arduino board's power pins.",
            "Identify an open component from a map.",
          ],
        },
        [
          Q(
            "Resistor drops full supply voltage, LED 0 V: likely…",
            ["Open circuit (no current)", "Perfect operation", "Short in resistor", "AC present"],
            0,
            "No current.",
          ),
          Q(
            "Regulator input OK, output 0 V means…",
            ["Faulty regulator or shorted load", "Battery perfect", "Nothing wrong", "Need AC"],
            0,
            "Investigate output.",
          ),
          Q(
            "Voltage mapping requires…",
            ["Expected values to compare", "Random readings", "Only AC", "No schematic"],
            0,
            "Reference.",
          ),
        ],
        calcLab(
          "Expected voltages in a divider chain: 12 V supply, R1 = 2 kΩ, R2 = 1 kΩ, R3 = 3 kΩ in series.",
          [
            { label: "Current (mA)", answer: 2, tol: 0, unit: "mA" },
            { label: "Voltage across R3 (V)", answer: 6, tol: 0, unit: "V" },
            {
              label: "Voltage at node between R1 and R2 (relative to ground) (V)",
              answer: 8,
              tol: 0,
              unit: "V",
            },
          ],
          "12/6k; 2 mA × 3k; (R2+R3) × 2 mA = 8 V.",
        ),
      ),
      L(
        "mm-shorts",
        "Finding short circuits",
        9,
        "Shorts cause blown fuses, hot components and dead boards. A multimeter helps locate them.",
        UL(
          "Power off.",
          "Measure resistance between VCC and GND.",
          "Very low (< 5 Ω) suggests a short.",
          "Inspect for solder bridges and debris.",
          "Disconnect sections to isolate.",
          "Feel for heat carefully when briefly powered with current limit (advanced).",
        ),
        {
          about: [
            "Some low resistance is normal on boards with many ICs (tens of ohms). Compare with a known-good board.",
            "Common short causes: solder bridges, reversed capacitors/ICs, damaged MOSFETs/diodes, metal debris, pinched wires.",
            "Isolation: remove modules, cut jumper links or lift components until the short disappears.",
          ],
          steps: [
            "Measure VCC–GND resistance.",
            "Inspect visually with magnification.",
            "Remove modules one by one.",
            "Retest each time.",
            "Replace the faulty part.",
          ],
          example:
            "A new PCB reads 0.3 Ω between 5 V and GND. A magnifier reveals a solder bridge on the regulator pins. Removing it brings resistance to 2 kΩ and the board works.",
          mistakes: [
            "Powering a shorted board repeatedly.",
            "No visual inspection.",
            "Not isolating sections.",
          ],
          practice: [
            "Measure VCC–GND on several boards.",
            "Inspect a PCB with a magnifier.",
            "Create and find a deliberate short on a breadboard.",
          ],
        },
        [
          Q(
            "Resistance VCC–GND of 0.3 Ω suggests…",
            ["A short circuit", "A healthy board", "Open circuit", "AC supply"],
            0,
            "Too low.",
          ),
          Q(
            "Common short cause on new PCBs?",
            ["Solder bridges", "Good soldering", "Paint colour", "Labels"],
            0,
            "Bridging.",
          ),
          Q(
            "To locate a short…",
            [
              "Isolate sections and retest",
              "Power it repeatedly",
              "Ignore it",
              "Add a bigger fuse",
            ],
            0,
            "Isolation.",
          ),
        ],
        orderLab(
          "Order the steps to find a short on a board.",
          [
            "Power off and disconnect",
            "Measure VCC to GND resistance",
            "Inspect visually for bridges and debris",
            "Remove modules or sections one at a time",
            "Retest after each removal",
            "Replace or repair the faulty part",
          ],
          "Measure → inspect → isolate → fix.",
        ),
      ),
      L(
        "mm-opens",
        "Finding open circuits and bad connections",
        8,
        "Open circuits stop current flow: broken wires, cracked solder joints, burnt resistors, blown fuses.",
        UL(
          "Voltage present before a point but missing after it → open there.",
          "Continuity test with power off.",
          "Check solder joints, connectors and tracks.",
          "Flex/tap gently to find intermittent faults.",
          "Burnt resistors may read OL.",
          "Inspect PCB tracks for cracks.",
        ),
        {
          about: [
            "Cold solder joints look dull or cracked and cause intermittent faults, especially after heating/cooling cycles.",
            "Corrosion in humid or coastal environments (like Dar es Salaam) causes high-resistance connections; clean with isopropyl alcohol.",
            "Tracking voltage along a path (live) finds where voltage disappears; continuity (dead) confirms the break.",
          ],
          steps: [
            "Trace voltage along the path.",
            "Find where it disappears.",
            "Power off and test continuity there.",
            "Inspect joints and connectors.",
            "Repair and retest.",
          ],
          example:
            "A radio works only when tapped. Continuity testing while flexing reveals a cracked joint on the power jack. Re-soldering fixes it.",
          mistakes: [
            "Ignoring intermittent symptoms.",
            "Not cleaning corroded contacts.",
            "Skipping visual inspection.",
          ],
          practice: [
            "Find a broken wire in a bundle.",
            "Inspect solder joints for cracks.",
            "Clean a corroded connector.",
          ],
        },
        [
          Q(
            "Voltage present at A but not at B (just after) indicates…",
            ["An open between A and B", "A short", "Perfect", "AC"],
            0,
            "Break location.",
          ),
          Q(
            "Cold solder joints cause…",
            ["Intermittent faults", "Better conduction", "Higher voltage", "Nothing"],
            0,
            "Cracks.",
          ),
          Q(
            "Clean corroded contacts with…",
            ["Isopropyl alcohol", "Water and soap", "Petrol", "Salt"],
            0,
            "Safe cleaner.",
          ),
        ],
        matchLab(
          "Short or open?",
          ["Short circuit", "Open circuit"],
          [
            ["Fuse blows immediately when powered", "Short circuit"],
            ["LED doesn't light, resistor drops full voltage", "Open circuit"],
            ["VCC–GND reads 0.2 Ω", "Short circuit"],
            ["Wire shows no continuity end to end", "Open circuit"],
            ["Regulator gets very hot instantly", "Short circuit"],
            ["Device works only when cable is bent", "Open circuit"],
          ],
          "Too much current vs no current.",
        ),
      ),
      L(
        "mm-power-supplies",
        "Testing power supplies and adapters",
        9,
        "Power supply faults are common. Measure outputs, ripple indicators and behaviour under load.",
        UL(
          "Check adapter output voltage with no load.",
          "Check under load (with device or resistor).",
          "Compare with label ratings.",
          "Check polarity of barrel connectors.",
          "Measure regulator outputs on boards.",
          "Look for heat, smell or noise.",
        ),
        {
          about: [
            "Unregulated adapters may read higher with no load (e.g. 12 V adapter shows 16 V). Under load, it drops to near rating.",
            "Barrel plugs: centre-positive is common, but check the symbol on the label. Reversed polarity can damage devices.",
            "AC ripple on DC outputs: measure in AC voltage mode across the DC output (through the meter's DC block if present); a large AC reading suggests failing capacitors.",
          ],
          steps: [
            "Read the adapter label.",
            "Measure no-load voltage.",
            "Measure loaded voltage.",
            "Check polarity.",
            "Check for ripple and heat.",
          ],
          example:
            "A router reboots randomly. Its 12 V adapter reads 12.1 V with no load but 9.5 V when loaded and shows 1.2 V AC ripple. Replacing the adapter solves it.",
          mistakes: ["Testing only without load.", "Wrong polarity adapters.", "Ignoring ripple."],
          practice: [
            "Test 3 adapters with and without load.",
            "Check barrel polarity symbols.",
            "Measure AC ripple on a DC supply.",
          ],
        },
        [
          Q(
            "Unregulated adapter reads high with no load because…",
            ["It's designed to drop under load", "It's broken", "It's AC", "Meter error"],
            0,
            "Unregulated.",
          ),
          Q(
            "Barrel connector polarity is shown by…",
            ["The symbol on the label", "Plug colour", "Cable length", "Brand"],
            0,
            "Centre +/−.",
          ),
          Q(
            "High AC ripple on a DC output suggests…",
            ["Failing filter capacitors", "Perfect supply", "Too much load only", "Battery"],
            0,
            "Smoothing failure.",
          ),
        ],
        calcLab(
          "Adapter testing with a load resistor.",
          [
            {
              label: "12 V into a 24 Ω load resistor: current (A)",
              answer: 0.5,
              tol: 0,
              unit: "A",
            },
            { label: "Power in the resistor (W)", answer: 6, tol: 0, unit: "W" },
            {
              label: "Measured 9.5 V under load vs 12 V: drop (%)",
              answer: 20.83,
              tol: 0.003,
              unit: "%",
            },
          ],
          "12/24; 12 × 0.5; (12 − 9.5)/12 × 100.",
        ),
      ),
      L(
        "mm-microcontroller",
        "Debugging microcontroller projects",
        9,
        "Many Arduino/ESP32 issues are electrical. A multimeter separates hardware from code problems.",
        UL(
          "Check board supply (5 V / 3.3 V pins).",
          "Check GND shared between all modules.",
          "Check sensor supply and signal voltages.",
          "Check output pins (HIGH ≈ VCC, LOW ≈ 0 V).",
          "Measure current draw.",
          "Check pull-up/pull-down resistors.",
        ),
        {
          about: [
            "Write a simple test sketch: set a pin HIGH and measure it. If the pin reads 0 V, the problem may be code, pin damage or wrong pin numbering.",
            "I²C sensors need pull-ups (often on modules): SDA and SCL should idle near VCC. If they read 0 V, check wiring or shorts.",
            "Brownouts: if voltage dips when motors/Wi-Fi start, the board resets. Measure with MIN/MAX mode or watch closely.",
          ],
          steps: [
            "Measure VCC and GND at the board.",
            "Measure each module's power.",
            "Run a test sketch and measure pins.",
            "Check communication lines idle levels.",
            "Measure current and look for dips.",
          ],
          example:
            "An OLED stays blank. SDA reads 0 V: the module's SDA and GND are swapped. Correcting wiring brings SDA to 3.3 V and the display works.",
          mistakes: [
            "Assuming code is the problem.",
            "Missing common ground.",
            "Not checking idle levels of I²C.",
          ],
          practice: [
            "Measure HIGH/LOW on a pin with a test sketch.",
            "Measure I²C idle voltages.",
            "Measure board current with Wi-Fi on and off.",
          ],
        },
        [
          Q(
            "I²C lines idle at…",
            ["Near VCC (pull-ups)", "0 V", "Negative voltage", "AC"],
            0,
            "Pulled up.",
          ),
          Q(
            "Pin set HIGH reads 0 V. Possible causes?",
            [
              "Wrong pin number, code, or damaged pin",
              "Perfect operation",
              "Meter on AC is right",
              "Nothing",
            ],
            0,
            "Investigate.",
          ),
          Q(
            "Modules must share…",
            [
              "Ground with the microcontroller",
              "The same colour",
              "Separate grounds",
              "No connection",
            ],
            0,
            "Common reference.",
          ),
        ],
        matchLab(
          "Hardware or code issue? (based on measurements)",
          ["Likely hardware", "Likely code"],
          [
            ["Sensor VCC reads 0 V", "Likely hardware"],
            ["Pin measures 3.3 V but LED code expects another pin", "Likely code"],
            ["GND not connected between modules", "Likely hardware"],
            ["Pin correctly HIGH/LOW but logic in program inverted", "Likely code"],
            ["SDA reads 0 V due to swapped wires", "Likely hardware"],
            ["All voltages correct, wrong I²C address in sketch", "Likely code"],
          ],
          "Measure first; correct voltages point to software.",
        ),
      ),
      L(
        "mm-household",
        "Practical household and shop checks",
        8,
        "Multimeters solve everyday problems: chargers, remotes, bulbs, extension cords (visually), batteries and small appliances (unplugged).",
        UL(
          "Remote control: check battery voltages.",
          "Phone charger: output voltage and cable.",
          "Bulbs (incandescent): filament continuity.",
          "Appliance cords (unplugged): continuity and shorts.",
          "Fuses in plugs/devices: continuity.",
          "Leave mains wiring repairs to electricians.",
        ),
        {
          about: [
            "For appliances, test only when unplugged: cord continuity, fuse, switch and heating element resistance.",
            "LED bulbs contain drivers; continuity tests are limited. Replacement or specialised repair is usually needed.",
            "Shop use: test batteries and components before selling, and show customers measurements for trust.",
          ],
          steps: [
            "Unplug the appliance.",
            "Check fuses and cord continuity.",
            "Check switch operation.",
            "Measure heating element resistance.",
            "Decide repair or replace.",
          ],
          example:
            "An electric kettle won't heat. Unplugged, its cord and switch test fine, but the element reads OL: open. A new element restores it.",
          mistakes: [
            "Testing plugged-in appliances.",
            "Opening sealed mains devices without skills.",
            "Ignoring earth/ground safety.",
          ],
          practice: [
            "Test a TV remote's batteries.",
            "Check a phone charger's output.",
            "Test an unplugged appliance cord.",
          ],
        },
        [
          Q(
            "Kettle element reads OL. It is…",
            ["Open (broken)", "Good", "Shorted", "AC"],
            0,
            "No path.",
          ),
          Q(
            "Appliance testing must be done…",
            ["Unplugged", "Plugged in", "In the rain", "With wet hands"],
            0,
            "Safety.",
          ),
          Q(
            "Remote not working first check?",
            ["Battery voltage", "Screen", "Wi-Fi", "Firmware"],
            0,
            "Simple first.",
          ),
        ],
        calcLab(
          "Appliance element checks (P = V² ÷ R at 230 V).",
          [
            {
              label: "Kettle 2,000 W: expected element resistance (Ω)",
              answer: 26.45,
              tol: 0.003,
              unit: "Ω",
            },
            {
              label: "Iron 1,200 W: expected resistance (Ω)",
              answer: 44.08,
              tol: 0.003,
              unit: "Ω",
            },
            { label: "Element measures 52.9 Ω: its power (W)", answer: 1000, tol: 0, unit: "W" },
          ],
          "230²/2000; 230²/1200; 230²/52.9.",
        ),
      ),
      L(
        "mm-care",
        "Meter care, calibration and choosing a meter",
        7,
        "Look after your meter and choose the right one for your work.",
        UL(
          "Replace the battery when the low-battery symbol appears (readings become unreliable).",
          "Check and replace fuses with the correct type.",
          "Store dry; avoid drops and heat.",
          "Verify accuracy against known references.",
          "Upgrade to True RMS, CAT III for electrical work.",
          "Consider clamp meters for high currents.",
        ),
        {
          about: [
            "Low battery can cause wrong readings without obvious signs. Replace it promptly.",
            "Fuse replacement: use the exact rating and type (fast-acting, high breaking capacity). Wrong fuses compromise safety.",
            "Choosing: students can start with a reliable auto-ranging meter; electricians need CAT III/IV True RMS meters; solar technicians benefit from DC clamp meters.",
          ],
          steps: [
            "Check battery status.",
            "Test fuses with another meter.",
            "Verify readings with a known resistor/battery.",
            "Clean probes.",
            "Plan upgrades as your work grows.",
          ],
          example:
            "A technician's meter shows 10.2 V on a fresh 12.6 V battery. The meter's battery is low. After replacing it, readings are accurate again.",
          mistakes: [
            "Ignoring low-battery symbol.",
            "Replacing fuses with wire.",
            "Using a basic meter for high-energy mains work.",
          ],
          practice: [
            "Check your meter's fuse rating.",
            "Verify accuracy with a known resistor.",
            "Write a shopping list for your next meter.",
          ],
        },
        [
          Q(
            "Low meter battery can cause…",
            ["Wrong readings", "Better accuracy", "Nothing", "Faster beeps only"],
            0,
            "Unreliable.",
          ),
          Q(
            "Replacing a meter fuse requires…",
            ["Exact rating and type", "Any wire", "Any fuse", "Aluminium foil"],
            0,
            "Safety.",
          ),
          Q(
            "For measuring 50 A in solar cables use…",
            ["A DC clamp meter", "The 10A jack", "Resistance mode", "Continuity"],
            0,
            "Clamp.",
          ),
        ],
        matchLab(
          "Match the user to a suitable meter.",
          ["Basic auto-ranging DMM", "CAT III True RMS DMM", "DC clamp meter"],
          [
            ["Student learning breadboard circuits", "Basic auto-ranging DMM"],
            ["Electrician testing distribution boards", "CAT III True RMS DMM"],
            ["Solar installer measuring 40 A battery cables", "DC clamp meter"],
            ["Hobbyist with Arduino projects", "Basic auto-ranging DMM"],
            ["Technician measuring inverter AC output", "CAT III True RMS DMM"],
            ["Checking battery bank current without breaking cables", "DC clamp meter"],
          ],
          "Match safety, accuracy and current capability.",
        ),
      ),
      L(
        "mm-practical",
        "Practical assessment: full circuit check",
        10,
        "Apply all multimeter skills to check a complete small project.",
        UL(
          "Visual inspection.",
          "Continuity and short checks (power off).",
          "Supply voltage checks (power on).",
          "Voltage map key points.",
          "Measure current draw.",
          "Test inputs and outputs.",
        ),
        {
          about: [
            "Professional habit: record readings in a test sheet with expected and measured values, pass/fail and notes.",
            "Test order matters: dead tests (continuity, resistance, shorts) before live tests (voltage, current).",
            "Document final results and include them with the project or repair report.",
          ],
          steps: [
            "Inspect.",
            "Dead tests.",
            "Power on with care.",
            "Live measurements.",
            "Record and conclude.",
          ],
          example:
            "A student tests a solar night-light: no shorts, battery 3.9 V, charging 4.1 V in sun, LED current 58 mA at night. Everything matches the design; she records the results in her report.",
          mistakes: [
            "Live tests before short checks.",
            "No records.",
            "Skipping visual inspection.",
          ],
          practice: [
            "Create a test sheet template.",
            "Test a complete project.",
            "Write a short test report.",
          ],
        },
        [
          Q(
            "Dead tests come…",
            ["Before live tests", "After live tests", "Never", "Only on mains"],
            0,
            "Safety.",
          ),
          Q(
            "A test sheet records…",
            ["Expected, measured, pass/fail, notes", "Only prices", "Only names", "Nothing"],
            0,
            "Documentation.",
          ),
          Q(
            "First step of a full check?",
            ["Visual inspection", "Powering on", "Current measurement", "AC test"],
            0,
            "Look first.",
          ),
        ],
        orderLab(
          "Order a complete project test.",
          [
            "Visual inspection of wiring and joints",
            "Continuity checks on key connections",
            "VCC to GND short check",
            "Power on and measure supply voltages",
            "Measure voltages and current at key points",
            "Record results and conclusions",
          ],
          "Inspect → dead tests → live tests → record.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "To measure current through an LED you connect the meter…",
      [
        "In series, red lead in mA jack",
        "In parallel across the LED",
        "Across the battery in 10A mode",
        "In resistance mode",
      ],
      0,
      "Series.",
    ),
    Q(
      "You measured current, then switch to voltage mode on a battery without moving the red lead. Risk?",
      ["Short circuit and blown fuse", "Accurate reading", "Nothing", "AC reading"],
      0,
      "Jack mistake.",
    ),
    Q(
      "Resistance readings must be taken…",
      ["With power off", "With power on", "On mains", "In series"],
      0,
      "Unpowered.",
    ),
    Q(
      "Diode reads 0.00 V both directions. It is…",
      ["Shorted", "Open", "Good", "A Schottky"],
      0,
      "Conducts both ways.",
    ),
    Q(
      "Meter displays OL on the 2 V range while measuring a 9 V battery.",
      ["Select a higher range (20 V)", "Battery is dead", "Meter broken", "Use AC"],
      0,
      "Over limit.",
    ),
    Q(
      "Before powering a new PCB, test…",
      ["VCC to GND for shorts", "Nothing", "Only the colour", "AC frequency"],
      0,
      "Prevent damage.",
    ),
    Q(
      "Rested 12 V lead-acid battery at 12.2 V is roughly…",
      ["50% charged", "100%", "0%", "Overcharged"],
      0,
      "SoC.",
    ),
    Q(
      "A 12 V panel shows 20 V at its terminals but 0 V at the charge controller.",
      [
        "Fault in the cable/connections between",
        "Panel broken",
        "Battery broken",
        "Sunlight too strong",
      ],
      0,
      "Isolate.",
    ),
    Q(
      "Voltage across a 10 Ω shunt is 0.5 V. Current?",
      ["50 mA", "5 A", "0.5 A", "5 mA"],
      0,
      "I = V/R.",
    ),
    Q(
      "An I²C SDA line reads 0 V at idle.",
      ["Wiring/short problem; should idle near VCC", "Normal", "Code only", "AC noise"],
      0,
      "Pull-ups.",
    ),
    Q(
      "For a distorted inverter AC output use a…",
      ["True RMS meter", "Average-responding meter", "Continuity mode", "Diode mode"],
      0,
      "Accuracy.",
    ),
    Q(
      "Testing an appliance's heating element should be done…",
      [
        "Unplugged, in resistance mode",
        "Plugged in, in current mode",
        "With wet hands",
        "In AC voltage mode only",
      ],
      0,
      "Safety.",
    ),
  ],
};
