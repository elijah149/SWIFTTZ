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
  writeLab,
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
  slug: "basic-electronics-troubleshooting",
  app: "troubleshooting",
  title: E("Basic Electronics Troubleshooting"),
  tagline: E(
    "Find and fix faults like a professional technician: systematic methods, safety, power supplies, chargers, batteries, audio, LEDs, motors, microcontroller and IoT projects, solar systems and repair documentation, with a diagnostic lab in every lesson.",
  ),
  chapters: [
    chapter("Troubleshooting method", "beginner", [
      L(
        "ts-mindset",
        "The troubleshooting mindset",
        8,
        "Troubleshooting is logical detective work: gather clues, form hypotheses, test them and fix the real cause.",
        UL(
          "Stay calm and curious.",
          "Understand how it should work.",
          "Observe symptoms carefully.",
          "Start with simple, likely causes.",
          "Test one hypothesis at a time.",
          "Verify the fix and record what you learned.",
        ),
        {
          about: [
            "Most faults have simple causes: no power, bad connection, blown fuse, wrong setting, damaged cable. Experienced technicians check these first.",
            'Hypothesis testing: "If the fuse is blown, there will be no continuity." Each measurement should confirm or eliminate a possibility.',
            'Avoid "shotgun repairs" (replacing parts randomly). They waste money and can introduce new faults.',
          ],
          steps: [
            "Ask what changed or happened.",
            "Reproduce the fault.",
            "List possible causes.",
            "Test the most likely, easiest first.",
            "Fix, verify and document.",
          ],
          example:
            'A customer\'s speaker is "dead". Instead of opening it, the technician checks the cable, power adapter and input selection. The adapter is faulty: fixed in 5 minutes.',
          mistakes: [
            "Opening devices before basic checks.",
            "Replacing parts randomly.",
            "Not verifying the fix.",
          ],
          practice: [
            "Write possible causes for 3 symptoms.",
            "Rank them by likelihood and ease.",
            "Practise asking customers good questions.",
          ],
        },
        [
          Q(
            "Most faults are caused by…",
            [
              "Simple issues like power and connections",
              "Always complex chips",
              "Bad luck",
              "Software only",
            ],
            0,
            "Check basics.",
          ),
          Q(
            "Shotgun repair means…",
            ["Replacing parts randomly", "Using a tool", "Systematic testing", "Documentation"],
            0,
            "Avoid it.",
          ),
          Q(
            "After fixing a fault…",
            [
              "Verify and document",
              "Leave immediately",
              "Close the case without testing",
              "Charge more",
            ],
            0,
            "Confirm.",
          ),
        ],
        orderLab(
          "Order the troubleshooting process.",
          [
            "Gather information about the symptom",
            "Reproduce the fault",
            "List possible causes",
            "Test the most likely causes first",
            "Repair the confirmed fault",
            "Verify operation and document",
          ],
          "Information → reproduce → hypothesise → test → fix → verify.",
        ),
      ),
      L(
        "ts-safety",
        "Safety in repair work",
        9,
        "Repair work exposes you to mains voltage, stored energy, heat and chemicals. Safety comes before speed.",
        UL(
          "Unplug before opening; wait for capacitors to discharge.",
          "Discharge large capacitors with a resistor; verify with a meter.",
          "Use an isolation transformer and current limiter (bulb tester) for mains devices.",
          "Never work on mains alone; avoid wet conditions.",
          "Avoid microwaves, CRTs and high-voltage devices without training.",
          "Protect eyes; ventilate solder fumes.",
        ),
        {
          about: [
            "Switch-mode power supplies keep ~325 V DC on the main capacitor after unplugging. Always measure before touching.",
            "A dim-bulb tester (incandescent bulb in series with mains) limits current when powering a repaired device for the first time; if there's a short, the bulb glows brightly instead of components exploding.",
            "Lithium batteries can catch fire if punctured or shorted. Remove or isolate them before repairing devices.",
          ],
          steps: [
            "Unplug and wait.",
            "Discharge and verify capacitors.",
            "Remove/isolate batteries.",
            "Use protective equipment.",
            "Power on cautiously with current limiting.",
          ],
          example:
            "A technician opens a TV power board without discharging the 330 µF 400 V capacitor and gets a painful shock. Using a discharge resistor and measuring first is now his routine.",
          mistakes: [
            "Touching power boards right after unplugging.",
            "Working on swollen lithium batteries.",
            "No current limiting on first power-up.",
          ],
          practice: [
            "Make a discharge tool (resistor + probes).",
            "Write your repair safety checklist.",
            "Learn how a dim-bulb tester works.",
          ],
        },
        [
          Q(
            "After unplugging an SMPS, the main capacitor may hold…",
            ["~325 V DC", "0 V always", "5 V", "1.5 V"],
            0,
            "Dangerous.",
          ),
          Q(
            "Dim-bulb tester is used to…",
            ["Limit current on first power-up", "Light the room", "Test LEDs", "Charge batteries"],
            0,
            "Protection.",
          ),
          Q(
            "Swollen lithium battery should be…",
            ["Removed carefully and isolated", "Punctured", "Charged", "Heated"],
            0,
            "Fire risk.",
          ),
        ],
        orderLab(
          "Order the safe opening of a mains device.",
          [
            "Unplug the device",
            "Wait a few minutes",
            "Open the case carefully",
            "Locate the large capacitor",
            "Discharge it through a resistor",
            "Measure to confirm it is below 5 V",
          ],
          "Disconnect → wait → open → discharge → verify.",
        ),
      ),
      L(
        "ts-info",
        "Gathering information and symptoms",
        8,
        "The customer's description and your own observations are the first and cheapest clues.",
        UL(
          "What exactly happens (or doesn't)?",
          "When did it start? After what event (drop, water, surge)?",
          "Does it happen always or sometimes?",
          "Any smells, sounds, lights, heat?",
          "Has anyone tried to repair it?",
          "Check model number and known common faults.",
        ),
        {
          about: [
            "Events matter: lightning or power surges damage input stages; drops crack joints or crystals; water causes corrosion and shorts.",
            "Intermittent faults often relate to heat, vibration or loose connections. Ask when they happen (after warming up? when moved?).",
            "Online repair forums and service manuals often list common faults for popular models; use them as hints, not certainties.",
          ],
          steps: [
            "Interview the user.",
            "Observe the device in operation.",
            "Note smells, sounds, lights.",
            "Check history and model faults.",
            "Write a symptom summary.",
          ],
          example:
            "A router fails after a storm. The owner mentions a power surge. The technician checks the adapter and input protection first: the adapter is dead.",
          mistakes: [
            "Not asking about recent events.",
            "Ignoring intermittent patterns.",
            "Trusting forums blindly.",
          ],
          practice: [
            "Write 8 questions to ask customers.",
            "Write a symptom summary for a device.",
            "Find a service manual for a common device.",
          ],
        },
        [
          Q(
            "Device stopped after a lightning storm. Check first…",
            ["Power input and protection", "Display only", "Software", "Paint"],
            0,
            "Surge damage.",
          ),
          Q(
            "Fault appears after the device warms up suggests…",
            ["Heat-related fault (joint, component)", "Software update", "Wrong colour", "Nothing"],
            0,
            "Thermal.",
          ),
          Q(
            "Online common faults are…",
            ["Hints to verify", "Guaranteed answers", "Useless", "Illegal"],
            0,
            "Verify.",
          ),
        ],
        writeLab(
          "Write a symptom summary (40–100 words) for this case: a phone charger stopped working yesterday after a power cut; the phone shows no charging; the charger was dropped last week.",
          [
            { type: "minWords", n: 40, label: "At least 40 words" },
            { type: "maxWords", n: 100, label: "No more than 100 words" },
            {
              type: "any",
              words: ["power cut", "surge", "outage"],
              label: "Mentions the power event",
            },
            { type: "any", words: ["dropped", "drop"], label: "Mentions the drop" },
            {
              type: "any",
              words: ["no charging", "not charging", "doesn't charge", "dead"],
              label: "Describes the symptom",
            },
            {
              type: "any",
              words: ["check", "test", "suspect", "possible"],
              label: "Lists likely checks",
            },
          ],
          "Symptom → history → possible causes → first checks.",
          {
            rows: 5,
            example:
              "Symptom: phone shows no charging with this charger; started yesterday. History: a power cut happened yesterday and the charger was dropped last week. Possible causes: surge damage to input fuse/rectifier, cracked solder joint from the drop, or a damaged cable. First checks: test with another cable, measure output voltage, then inspect fuse and joints.",
          },
        ),
      ),
      L(
        "ts-power-first",
        "Check power first",
        9,
        "Power problems cause most failures. Verify every stage from source to the circuit.",
        UL(
          "Is the device plugged in/switched on?",
          "Socket or battery working?",
          "Adapter output correct?",
          "Cable and connector OK?",
          "Fuse intact?",
          "Internal regulators giving correct voltages?",
        ),
        {
          about: [
            "Power chain: source → cable → connector → fuse → switch → protection → regulators → loads. A break anywhere stops the device.",
            "Measure under load when possible; weak supplies can show correct voltage without load but collapse when used.",
            "Battery devices: check battery voltage, contacts (corrosion) and charging circuits.",
          ],
          steps: [
            "Check the source.",
            "Measure adapter output.",
            "Check cable/connector continuity.",
            "Check fuse.",
            "Measure internal rails.",
          ],
          example:
            "A Bluetooth speaker won't turn on. The battery reads 2.1 V (deeply discharged) and the charging port has a broken pin. Fixing the port and recharging restores it.",
          mistakes: ["Assuming the socket works.", "Skipping fuses.", "Testing without load only."],
          practice: [
            "Draw the power chain of a device.",
            "Measure each point.",
            "Test an adapter under load.",
          ],
        },
        [
          Q(
            "Why check power first?",
            [
              "Most failures are power-related",
              "It's the hardest",
              "It's optional",
              "Customers like it",
            ],
            0,
            "Probability.",
          ),
          Q(
            "Weak supply shows correct voltage only…",
            ["Without load", "Under load", "On AC", "When cold"],
            0,
            "Sag under load.",
          ),
          Q(
            "Corroded battery contacts cause…",
            ["No or intermittent power", "More power", "Wi-Fi faults", "Nothing"],
            0,
            "Bad connection.",
          ),
        ],
        orderLab(
          "Order the power-chain checks for a dead device.",
          [
            "Check the wall socket or battery",
            "Measure adapter output",
            "Check cable and connector continuity",
            "Check the fuse",
            "Check the power switch",
            "Measure internal regulator outputs",
          ],
          "Source to circuit.",
        ),
      ),
      L(
        "ts-visual",
        "Visual and sensory inspection",
        8,
        "Your eyes, nose and ears find many faults before you measure anything.",
        UL(
          "Burnt or discoloured parts and PCB areas.",
          "Bulging or leaking capacitors.",
          "Cracked joints, especially on connectors and heavy parts.",
          "Corrosion or water marks.",
          "Missing or loose screws, broken wires.",
          "Smells (burnt), sounds (whine, clicking).",
        ),
        {
          about: [
            "Use bright light and magnification. Tilt the board to see cracks around joints (ring cracks).",
            "Burnt parts are often victims, not causes. A burnt resistor may have failed because a transistor shorted. Check related parts.",
            "Water damage leaves white/green corrosion; clean with isopropyl alcohol and inspect under the chips.",
          ],
          steps: [
            "Inspect the outside.",
            "Open safely.",
            "Inspect board both sides with light and magnifier.",
            "Note all suspicious areas.",
            "Photograph before touching.",
          ],
          example:
            "An amplifier makes a crackling sound. Inspection shows ring cracks on the heavy output transistor joints. Reflowing them stops the crackle.",
          mistakes: [
            "Skipping visual inspection.",
            "Replacing burnt parts without finding the cause.",
            "Not photographing before disassembly.",
          ],
          practice: [
            "Inspect 2 old boards and list issues.",
            "Photograph a board for reference.",
            "Identify ring cracks on heavy parts.",
          ],
        },
        [
          Q(
            "Ring cracks often appear on…",
            [
              "Heavy part and connector joints",
              "Tiny SMD resistors only",
              "Plastic cases",
              "Screws",
            ],
            0,
            "Stress points.",
          ),
          Q(
            "A burnt resistor might be…",
            ["A victim of another failure", "Always the only fault", "Normal", "Decorative"],
            0,
            "Find cause.",
          ),
          Q(
            "White/green deposits suggest…",
            ["Water corrosion", "New board", "Good soldering", "Flux only"],
            0,
            "Moisture.",
          ),
        ],
        matchLab(
          "What does the clue suggest?",
          ["Overheating/short", "Water damage", "Mechanical stress"],
          [
            ["Brown burnt area around a resistor", "Overheating/short"],
            ["Green corrosion near USB port", "Water damage"],
            ["Cracked joint on a power jack", "Mechanical stress"],
            ["Melted plastic connector", "Overheating/short"],
            ["White residue under a chip", "Water damage"],
            ["Broken wire at strain point", "Mechanical stress"],
          ],
          "Read the evidence.",
        ),
      ),
      L(
        "ts-half-split",
        "Signal tracing and the half-split method",
        9,
        "Follow the path of power or signal through stages, and split the problem in half to find the fault quickly.",
        UL(
          "Draw the stages: input → processing → output.",
          "Measure at the middle stage.",
          "If OK there, fault is after; if not, before.",
          "Repeat on the faulty half.",
          "Signal injection: feed a known signal and listen/observe.",
          "Compare with a known-good unit.",
        ),
        {
          about: [
            "In a 16-stage path, half-splitting finds the fault in at most 4 measurements (2⁴ = 16) instead of up to 16 sequential checks.",
            "Audio example: input → preamp → volume → power amp → speaker. Touching the input with a finger produces hum if later stages work.",
            "Digital systems: check signals on the scope or with logic probes at intermediate points.",
          ],
          steps: [
            "Draw block diagram.",
            "Choose the midpoint.",
            "Measure/inject.",
            "Narrow the half.",
            "Repeat until the stage is found.",
          ],
          example:
            "A radio receives no audio. Injecting a tone at the volume control produces sound at the speaker, so the fault is before it. Next test at the detector stage isolates a dead IF transistor.",
          mistakes: [
            "Checking stages randomly.",
            "No block diagram.",
            "Ignoring known-good comparisons.",
          ],
          practice: [
            "Draw a block diagram of a device.",
            "Practise half-splitting on a 6-stage circuit.",
            "Calculate maximum steps for 32 stages.",
          ],
        },
        [
          Q(
            "Half-splitting 16 stages needs at most…",
            ["4 measurements", "16", "8", "1"],
            0,
            "log₂16.",
          ),
          Q(
            "Signal OK at the midpoint means the fault is…",
            ["After the midpoint", "Before it", "Everywhere", "Nowhere"],
            0,
            "Narrow down.",
          ),
          Q(
            "Signal injection means…",
            [
              "Feeding a known signal into a stage",
              "Adding software",
              "Injecting glue",
              "Using AC mains",
            ],
            0,
            "Test stages.",
          ),
        ],
        calcLab(
          "Half-split efficiency (steps = log₂ stages, rounded up).",
          [
            { label: "Max steps for 8 stages", answer: 3, tol: 0, unit: "steps" },
            { label: "Max steps for 32 stages", answer: 5, tol: 0, unit: "steps" },
            { label: "Sequential worst case for 32 stages", answer: 32, tol: 0, unit: "steps" },
          ],
          "2³ = 8; 2⁵ = 32; check every stage.",
        ),
      ),
      L(
        "ts-known-good",
        "Known-good comparison and substitution",
        8,
        "Comparing with a working unit, or substituting a known-good part, quickly confirms or eliminates suspects.",
        UL(
          "Compare voltages and signals with a working identical device.",
          "Swap cables, adapters and batteries first (easy substitutions).",
          "Swap modules (sensor, display) in projects.",
          "Substitute one part at a time.",
          "Record what changed.",
          "Return borrowed good parts if not faulty.",
        ),
        {
          about: [
            "Substitution is fast for external parts (cables, adapters, batteries) but should be targeted inside devices: replace only parts with evidence of failure.",
            "Known-good reference readings: measure a working board at key test points and keep the readings for future repairs of the same model.",
            'In schools and shops, keep a "golden" set of cables, adapters and modules that are known to work.',
          ],
          steps: [
            "Identify swappable parts.",
            "Swap the easiest first.",
            "Compare readings with a good unit.",
            "Change one thing at a time.",
            "Record results.",
          ],
          example:
            "A projector won't turn on. Swapping the power cable with a known-good one fixes it immediately; the original cable had a broken conductor.",
          mistakes: [
            "Swapping many parts at once.",
            'Using an untested "spare".',
            "No reference readings.",
          ],
          practice: [
            "Build a golden set of cables and adapters.",
            "Record reference voltages on a working board.",
            "Practise one-at-a-time substitution.",
          ],
        },
        [
          Q(
            "Easiest substitutions first?",
            ["Cables, adapters, batteries", "Main processor", "PCB", "Case"],
            0,
            "Quick wins.",
          ),
          Q(
            "Reference readings come from…",
            ["A known-good unit", "Guessing", "The box", "Advertising"],
            0,
            "Comparison.",
          ),
          Q(
            "Substitute parts…",
            ["One at a time", "All together", "Randomly", "Never"],
            0,
            "Isolate cause.",
          ),
        ],
        orderLab(
          "Order a substitution test for a dead projector.",
          [
            "Swap the power cable with a known-good one",
            "Try a different wall socket",
            "Swap the input cable/source",
            "Compare with a working projector's settings",
            "Open and test internal power supply only if needed",
            "Record what fixed it",
          ],
          "External and easy first.",
        ),
      ),
      L(
        "ts-documentation",
        "Documenting repairs",
        7,
        "Good records save time on future repairs and build trust with customers.",
        UL(
          "Device, model, serial, customer complaint.",
          "Symptoms found and tests done (with readings).",
          "Faulty parts and causes.",
          "Parts replaced (values, sources, costs).",
          "Final tests and results.",
          "Warranty and advice given.",
        ),
        {
          about: [
            "A repair log (paper or spreadsheet) becomes your knowledge base. Recurring faults on certain models appear quickly.",
            "Photos before and after help reassembly and show customers what was done.",
            "Clear invoices with parts and labour build professionalism for repair businesses.",
          ],
          steps: [
            "Create a job card.",
            "Record tests and readings.",
            "Photograph key steps.",
            "Record parts and costs.",
            "Give customer a summary.",
          ],
          example:
            "A repair shop notices from its log that one charger model always fails with the same capacitor. They stock that capacitor and repair those chargers in 10 minutes.",
          mistakes: ["No records.", "Missing readings.", "Unclear invoices."],
          practice: [
            "Design a job card template.",
            "Log your next repair.",
            "Write a customer repair summary.",
          ],
        },
        [
          Q(
            "Why keep repair logs?",
            [
              "Spot recurring faults and save time",
              "Waste paper",
              "Required by law only",
              "No reason",
            ],
            0,
            "Knowledge base.",
          ),
          Q(
            "Photos before disassembly help…",
            ["Reassembly and explanation", "Nothing", "Only social media", "Speed up soldering"],
            0,
            "Reference.",
          ),
          Q(
            "A job card should include…",
            ["Complaint, tests, parts, results", "Only price", "Only name", "Only date"],
            0,
            "Complete.",
          ),
        ],
        writeLab(
          "Write a short repair report (50–110 words) for a fixed phone charger: complaint, tests, fault found, part replaced, final test.",
          [
            { type: "minWords", n: 50, label: "At least 50 words" },
            { type: "maxWords", n: 110, label: "No more than 110 words" },
            {
              type: "any",
              words: ["complaint", "customer reported", "symptom"],
              label: "States the complaint",
            },
            {
              type: "any",
              words: ["measured", "tested", "reading", "continuity"],
              label: "Describes tests",
            },
            { type: "any", words: ["replaced", "fitted", "installed"], label: "Part replaced" },
            {
              type: "any",
              words: ["5.0", "5 v", "5v", "final test", "works"],
              label: "Final test result",
            },
          ],
          "Complaint → tests → fault → repair → final test.",
          {
            rows: 6,
            example:
              "Complaint: charger not charging after a power cut. Tests: no output; fuse F1 tested open (no continuity); bridge rectifier diodes tested good; main capacitor OK; no shorts found on the primary side. Fault: fuse blown by surge. Repair: replaced F1 with a T1A 250 V fuse and added a heat-shrink cover. Final test: output measured 5.1 V no load and 4.9 V at 1 A load; phone charges normally.",
          },
        ),
      ),
    ]),
    chapter("Common faults and repairs", "intermediate", [
      L(
        "ts-adapters",
        "Power adapters and chargers",
        10,
        "Chargers and adapters are among the most commonly repaired items.",
        TABLE(
          ["Symptom", "Likely causes"],
          [
            "Completely dead",
            "Blown fuse, open input resistor, failed controller IC, broken cable",
          ],
          ["Output low/unstable", "Dried output capacitors, failing feedback (optocoupler/TL431)"],
          ["Whining noise", "Capacitors, overload"],
          ["Works only when cable is bent", "Broken cable conductor near plug"],
          ["Fuse blows instantly", "Shorted bridge rectifier, MOSFET or capacitor"],
        ),
        {
          about: [
            "Typical SMPS structure: fuse → bridge rectifier → bulk capacitor (~325 V DC) → switching IC/MOSFET → transformer → output diode → output capacitors → feedback (TL431 + optocoupler).",
            "Many cheap chargers fail due to output capacitors or broken cables. Always test the cable first.",
            "Safety: these are mains devices. Work only with training, discharge capacitors, and test with isolation/current limiting.",
          ],
          steps: [
            "Test the cable.",
            "Measure output with/without load.",
            "Open safely and inspect.",
            "Check fuse, bridge, capacitors.",
            "Replace faulty parts and test with current limiting.",
          ],
          example:
            "A laptop adapter outputs 19 V that drops to 12 V under load. Output capacitors have high ESR; replacing them restores full output.",
          mistakes: [
            "Opening without discharge.",
            "Replacing fuse without finding the short.",
            "Ignoring the cable.",
          ],
          practice: [
            "Test 3 chargers with load.",
            "Identify SMPS stages on a board (unplugged).",
            "Replace a charger cable.",
          ],
        },
        [
          Q(
            "Charger works only when cable is bent →",
            ["Broken cable conductor", "Bad IC", "Wrong colour", "Software"],
            0,
            "Mechanical.",
          ),
          Q(
            "Fuse blows instantly suggests…",
            [
              "Shorted bridge, MOSFET or capacitor",
              "Good charger",
              "Low voltage",
              "Cable issue only",
            ],
            0,
            "Short.",
          ),
          Q(
            "Low/unstable output often caused by…",
            ["Dried output capacitors", "Too much paint", "Long screws", "LED colour"],
            0,
            "ESR.",
          ),
        ],
        matchLab(
          "Match the symptom to the likely cause.",
          ["Cable fault", "Output capacitors", "Primary short"],
          [
            ["Charges only at a certain cable angle", "Cable fault"],
            ["Output 5 V drops to 3.8 V under load", "Output capacitors"],
            ["Fuse black and blown", "Primary short"],
            ["Phone says 'slow charging' with this cable only", "Cable fault"],
            ["Whining and ripple on output", "Output capacitors"],
            ["Bridge rectifier reads 0 V in diode test", "Primary short"],
          ],
          "Location of the fault.",
        ),
      ),
      L(
        "ts-batteries",
        "Battery and charging problems",
        9,
        "Many portable devices fail because of batteries, charging ports or charging circuits.",
        UL(
          "Measure battery voltage (rested).",
          "Check charging port pins and cleanliness.",
          "Measure charging current (USB meter).",
          "Check protection board (BMS) cut-off.",
          "Look for swelling or heat.",
          "Replace batteries with correct chemistry and capacity.",
        ),
        {
          about: [
            'Li-ion protection boards disconnect the cell when it\'s over-discharged (< ~2.5 V). Some chargers can "wake" the battery with low current; if the cell is damaged, replace it.',
            "USB testers (inline meters) show voltage and current while charging: a quick diagnostic for cables, ports and chargers.",
            'Charging ports collect lint; cleaning with a non-metallic pick often fixes "not charging" phones.',
          ],
          steps: [
            "Check port and cable.",
            "Measure battery voltage.",
            "Measure charging current.",
            "Inspect battery condition.",
            "Replace or repair.",
          ],
          example:
            "A phone charges very slowly. The USB tester shows 0.3 A. Cleaning lint from the port raises charging current to 1.8 A.",
          mistakes: [
            "Charging swollen batteries.",
            "Using wrong replacement chemistry.",
            "Ignoring dirty ports.",
          ],
          practice: [
            "Use a USB tester on 3 phones.",
            "Measure a Li-ion cell's resting voltage.",
            "Clean a charging port safely.",
          ],
        },
        [
          Q(
            "Slow charging with good charger and cable → check…",
            ["Charging port for lint/damage", "Screen", "Speaker", "Wi-Fi"],
            0,
            "Common fix.",
          ),
          Q(
            "Li-ion protection cuts off at about…",
            ["2.5 V", "4.2 V", "12 V", "0 V"],
            0,
            "Over-discharge.",
          ),
          Q(
            "Swollen battery should be…",
            ["Replaced, not charged", "Charged faster", "Pressed flat", "Ignored"],
            0,
            "Safety.",
          ),
        ],
        calcLab(
          "Charging diagnostics with a USB tester.",
          [
            { label: "5.1 V × 0.3 A charging power (W)", answer: 1.53, tol: 0.003, unit: "W" },
            { label: "After cleaning: 5.0 V × 1.8 A (W)", answer: 9, tol: 0, unit: "W" },
            {
              label: "Time to charge 4,000 mAh at 1.8 A ignoring losses (h)",
              answer: 2.22,
              tol: 0.003,
              unit: "h",
            },
          ],
          "5.1 × 0.3; 5 × 1.8; 4 ÷ 1.8.",
        ),
      ),
      L(
        "ts-leds",
        "LED lights and drivers",
        8,
        "LED bulbs, torches and strips fail in predictable ways: individual LEDs, drivers or connections.",
        UL(
          "LED bulb: series string of LEDs + driver.",
          "One dead LED in series kills the whole string.",
          "Test LEDs with diode mode (may need higher voltage tester for COB).",
          "Driver: check output voltage/current.",
          "LED strips: check cuts, solder joints, connectors.",
          "Heat is the main enemy of LEDs.",
        ),
        {
          about: [
            "LED bulbs often fail because one LED burns (dark spot visible). Bridging or replacing it can revive the bulb, though the driver may then overdrive others.",
            "LED strips (12 V) are in groups of 3 LEDs with a resistor; a dead section points to a broken joint or LED in that group.",
            "Torches: corroded battery contacts and switches cause most failures.",
          ],
          steps: [
            "Check power and connections.",
            "Inspect for dark spots.",
            "Test LEDs individually.",
            "Check driver output.",
            "Repair or replace.",
          ],
          example:
            "A 12 V LED strip has a dark section of 3 LEDs. Inspection reveals a cracked solder joint at a cut point; reflowing restores the section.",
          mistakes: [
            "Replacing drivers when an LED is open.",
            "Ignoring heat dissipation.",
            "Wrong polarity on strips.",
          ],
          practice: [
            "Test LEDs in a broken bulb.",
            "Find a dead group on a strip.",
            "Clean torch contacts.",
          ],
        },
        [
          Q(
            "One dead LED in a series string causes…",
            [
              "The whole string to go dark",
              "Only that LED to go dark",
              "Brighter light",
              "Nothing",
            ],
            0,
            "Series.",
          ),
          Q("Main enemy of LED lifespan?", ["Heat", "Light", "Wind", "Colour"], 0, "Thermal."),
          Q(
            "Dead section of a 12 V strip suggests…",
            ["Fault in that group/joint", "Bad power supply always", "Wrong app", "Too long strip"],
            0,
            "Group of 3.",
          ),
        ],
        orderLab(
          "Order LED strip troubleshooting.",
          [
            "Check power supply output",
            "Check the connector and polarity",
            "Find where the dark section starts",
            "Inspect joints at that point",
            "Test LEDs in the dark group",
            "Repair and retest",
          ],
          "Power → connection → locate → inspect → test → fix.",
        ),
      ),
      L(
        "ts-audio",
        "Audio devices: speakers, amplifiers and headphones",
        9,
        "Audio faults are easy to hear and often easy to trace.",
        TABLE(
          ["Symptom", "Likely cause"],
          ["No sound", "Power, mute, input selection, speaker wire, amp IC"],
          ["Distorted sound", "Damaged speaker cone, low supply voltage, clipping"],
          ["Hum", "Ground loop, filter capacitors"],
          ["Crackle when touching knobs", "Dirty potentiometers"],
          ["One channel dead", "Cable, connector, channel amp"],
          ["Bluetooth connects, no sound", "Amp stage or speaker"],
        ),
        {
          about: [
            "Speaker test: measure DC resistance (~6–7 Ω for 8 Ω speakers). OL means an open voice coil. Briefly touching a 1.5 V cell makes a click if it's OK.",
            "Swap channels to isolate: if the fault moves with the cable, the cable is faulty.",
            "Amplifier ICs (TPA3116, PAM8403) fail from overheating or shorts; check supply and output pins.",
          ],
          steps: [
            "Check source and settings.",
            "Swap cables/channels.",
            "Test speakers.",
            "Check amplifier supply.",
            "Trace signal through stages.",
          ],
          example:
            "A car radio has sound on the left only. Swapping speaker wires moves the silence: the right speaker coil reads OL. A new speaker fixes it.",
          mistakes: [
            "Assuming the amplifier is faulty first.",
            "Not swapping channels.",
            "Testing speakers with high voltage.",
          ],
          practice: [
            "Test 3 speakers' resistance.",
            "Swap channels to isolate a fault.",
            "Clean a scratchy pot.",
          ],
        },
        [
          Q(
            "Speaker reads OL. It has…",
            ["An open voice coil", "Perfect coil", "Too much bass", "AC"],
            0,
            "Broken.",
          ),
          Q(
            "Fault moves when swapping cables means…",
            ["The cable is faulty", "Amplifier is faulty", "Speaker is faulty", "Nothing"],
            0,
            "Isolation.",
          ),
          Q(
            "Crackling when turning volume →",
            ["Dirty potentiometer", "Bad Wi-Fi", "Wrong song", "Battery full"],
            0,
            "Contact noise.",
          ),
        ],
        matchLab(
          "Match symptom to first check.",
          ["Speaker", "Cable/connector", "Potentiometer"],
          [
            ["Speaker reads OL", "Speaker"],
            ["Sound cuts when jack is moved", "Cable/connector"],
            ["Crackle when adjusting volume", "Potentiometer"],
            ["Torn speaker cone", "Speaker"],
            ["One earbud silent, fixed by wiggling the plug", "Cable/connector"],
            ["Volume jumps suddenly", "Potentiometer"],
          ],
          "Where the symptom points.",
        ),
      ),
      L(
        "ts-motors",
        "Motors, fans and pumps",
        9,
        "Motor-driven devices fail mechanically or electrically. Check both.",
        UL(
          "Does it hum but not turn? (capacitor, jam, bearing)",
          "No sound? (power, switch, open winding)",
          "Spin by hand: free or stiff?",
          "Measure winding resistance.",
          "Check start capacitors on AC motors (trained).",
          "Check drivers/transistors in DC systems.",
        ),
        {
          about: [
            "DC fans in electronics: check supply voltage and dust; seized bearings cause overheating of the device.",
            "Small AC fans and pumps with start capacitors (e.g. 1.5 µF): a failed capacitor causes humming without rotation. Mains work needs qualification.",
            "Solar water pumps: check panel voltage, controller output and pump current; dirt in the pump inlet causes overload.",
          ],
          steps: [
            "Observe symptom (hum, silent, slow).",
            "Check power.",
            "Spin by hand.",
            "Measure windings.",
            "Check driver/capacitor.",
          ],
          example:
            "A solar DC pump runs slowly. Panel voltage is fine, but the pump draws high current; its inlet filter is clogged. Cleaning it restores flow.",
          mistakes: [
            "Ignoring mechanical causes.",
            "Replacing motors when the driver is faulty.",
            "Working on mains motor capacitors untrained.",
          ],
          practice: [
            "Test a DC motor's winding.",
            "Clean a PC fan and check bearing.",
            "Measure a pump's current.",
          ],
        },
        [
          Q(
            "AC fan hums but doesn't start →",
            ["Start capacitor or jam", "Perfect", "Too much power", "Wi-Fi"],
            0,
            "Common.",
          ),
          Q(
            "Stiff motor when turned by hand suggests…",
            ["Mechanical bearing/jam problem", "Software", "Low voltage only", "Nothing"],
            0,
            "Mechanical.",
          ),
          Q(
            "Pump draws high current and runs slowly →",
            ["Blockage/overload", "Battery full", "Too much sun", "Good"],
            0,
            "Load.",
          ),
        ],
        calcLab(
          "Motor diagnostics (Ohm's law).",
          [
            { label: "12 V DC motor winding 4 Ω: stall current (A)", answer: 3, tol: 0, unit: "A" },
            {
              label: "Pump normally 2 A at 12 V; now 3.5 A: increase (%)",
              answer: 75,
              tol: 0,
              unit: "%",
            },
            { label: "Power at 3.5 A, 12 V (W)", answer: 42, tol: 0, unit: "W" },
          ],
          "12/4; (3.5−2)/2; 12 × 3.5.",
        ),
      ),
      L(
        "ts-displays",
        "Displays and screens",
        8,
        "Display faults range from settings and cables to backlights and panels.",
        TABLE(
          ["Symptom", "Likely cause"],
          ["No image, backlight on", "Input/source, cable, mainboard"],
          ["Image very dark (visible with torch)", "Backlight LED/driver fault"],
          ["Lines or colour bars", "Panel or flex cable fault"],
          ["LCD module shows blocks only", "Contrast setting, initialisation/code"],
          ["OLED garbled", "Wrong driver/library (SSD1306 vs SH1106)"],
          ["Flicker", "Loose connector, power ripple"],
        ),
        {
          about: [
            "Torch test: shine a torch on a dark TV/laptop screen. If you see a faint image, the backlight has failed while the panel works.",
            "TV backlight LED strips commonly fail; one dead LED in a series string kills the whole strip.",
            "Flex cables are fragile; reseating them (power off) fixes many line and flicker faults.",
          ],
          steps: [
            "Check settings and source.",
            "Do the torch test.",
            "Reseat cables.",
            "Test backlight LEDs/driver.",
            "Decide panel replacement if needed.",
          ],
          example:
            "A TV has sound but no picture. A torch reveals a faint image: backlight failure. Replacing two LED strips restores the picture at a fraction of a new TV's cost.",
          mistakes: [
            "Replacing mainboards for backlight faults.",
            "Damaging flex cables.",
            "Ignoring settings.",
          ],
          practice: [
            "Do a torch test on a laptop.",
            "Reseat a display connector (power off).",
            "Fix a blank I²C LCD by adjusting contrast.",
          ],
        },
        [
          Q(
            "Faint image visible with a torch means…",
            ["Backlight failure", "Panel failure", "No signal", "Software"],
            0,
            "Panel works.",
          ),
          Q(
            "Lines on screen often caused by…",
            ["Panel or flex cable", "Wi-Fi", "Remote batteries", "Volume"],
            0,
            "Display path.",
          ),
          Q(
            "Garbled OLED in a project →",
            [
              "Check driver/library (SSD1306 vs SH1106)",
              "Replace ESP32",
              "Use AC",
              "Increase brightness",
            ],
            0,
            "Controller mismatch.",
          ),
        ],
        matchLab(
          "Match symptom to cause.",
          ["Backlight", "Cable/connector", "Settings/code"],
          [
            ["Dark screen, faint image with torch", "Backlight"],
            ["Flicker when the lid moves", "Cable/connector"],
            ["16×2 LCD shows only blocks", "Settings/code"],
            ["TV sound OK, screen dark", "Backlight"],
            ["Vertical lines after a drop", "Cable/connector"],
            ["OLED shows random pixels", "Settings/code"],
          ],
          "Light source, physical link, configuration.",
        ),
      ),
      L(
        "ts-appliances",
        "Small appliances (unplugged testing)",
        8,
        "Kettles, irons, blenders and fans have simple circuits that can be tested safely when unplugged.",
        UL(
          "Always unplug before testing.",
          "Cord continuity (each conductor) and no shorts.",
          "Switch continuity in each position.",
          "Thermal fuse/thermostat continuity.",
          "Heating element resistance.",
          "Motor winding resistance and brushes.",
        ),
        {
          about: [
            "Thermal fuses (one-time) protect heating appliances from overheating; they open permanently and must be replaced with the same temperature rating.",
            "Element check: expected resistance R = V² ÷ P. A 2,000 W kettle at 230 V ≈ 26 Ω. OL means open; very low means shorted.",
            "Earth (ground) continuity is vital for metal-bodied appliances. If unsure, leave mains appliance repairs to qualified electricians.",
          ],
          steps: [
            "Unplug.",
            "Test cord.",
            "Test switch and thermal fuse.",
            "Measure element or motor.",
            "Replace faulty parts with correct ratings.",
          ],
          example:
            "An iron doesn't heat. Unplugged tests show the cord and element are fine but the thermal fuse is open. A new 216 °C thermal fuse fixes it.",
          mistakes: [
            "Testing while plugged in.",
            "Bypassing thermal fuses.",
            "Wrong-rated replacements.",
          ],
          practice: [
            "Test an unplugged kettle cord and element.",
            "Identify a thermal fuse rating.",
            "Calculate expected element resistance.",
          ],
        },
        [
          Q(
            "Thermal fuse that opened should be…",
            ["Replaced with same rating", "Bypassed", "Ignored", "Glued"],
            0,
            "Safety.",
          ),
          Q(
            "Expected resistance of a 1,000 W element at 230 V?",
            ["~53 Ω", "~5 Ω", "~530 Ω", "~0.5 Ω"],
            0,
            "230²/1000.",
          ),
          Q(
            "Appliances must be tested…",
            ["Unplugged", "Plugged in", "While heating", "Wet"],
            0,
            "Safety.",
          ),
        ],
        calcLab(
          "Appliance element checks at 230 V (R = V² ÷ P).",
          [
            { label: "Iron 1,200 W: expected R (Ω)", answer: 44.08, tol: 0.003, unit: "Ω" },
            { label: "Kettle 2,200 W: expected R (Ω)", answer: 24.05, tol: 0.003, unit: "Ω" },
            { label: "Measured 105.8 Ω: power rating (W)", answer: 500, tol: 0, unit: "W" },
          ],
          "230²/1200; 230²/2200; 230²/105.8.",
        ),
      ),
      L(
        "ts-intermittent",
        "Intermittent faults",
        9,
        "Faults that come and go are the hardest. Recreating the conditions is the key.",
        UL(
          "Note when it happens: heat, vibration, humidity, time.",
          "Tap/flex test with a plastic tool.",
          "Freeze spray / hot air to test thermal sensitivity.",
          "Monitor voltages over time (MIN/MAX).",
          "Check connectors, joints, cables.",
          "Run the device for long periods (burn-in).",
        ),
        {
          about: [
            "Most intermittent faults are mechanical: cracked joints, loose connectors, damaged cables or failing switches.",
            "Thermal testing: gently heat or cool areas; if the fault appears/disappears, the component in that area is suspect.",
            "Logging: microcontroller projects can log supply voltage and resets to reveal brownouts.",
          ],
          steps: [
            "Record fault conditions.",
            "Recreate them.",
            "Tap/flex/heat/cool areas.",
            "Narrow to a region.",
            "Repair and burn-in test.",
          ],
          example:
            "A router reboots every afternoon. Heating near the regulator with a hair dryer triggers a reboot. A dried capacitor next to it is replaced; the reboots stop.",
          mistakes: [
            "Returning devices without reproducing the fault.",
            "Aggressive tapping damaging parts.",
            "No long test after repair.",
          ],
          practice: [
            "Do a tap test on an old board.",
            "Use a hair dryer to test thermal sensitivity safely.",
            "Log voltage over an hour.",
          ],
        },
        [
          Q(
            "Most intermittent faults are…",
            ["Mechanical (joints, connectors)", "Software only", "Weather only", "Imaginary"],
            0,
            "Physical.",
          ),
          Q(
            "Fault appears when heated → suspect…",
            ["Component in that area", "Power cable only", "Case colour", "Nothing"],
            0,
            "Thermal.",
          ),
          Q(
            "After fixing intermittent faults…",
            ["Run a long burn-in test", "Return immediately", "Skip testing", "Paint it"],
            0,
            "Confirm.",
          ),
        ],
        orderLab(
          "Order intermittent fault diagnosis.",
          [
            "Record when and how the fault appears",
            "Recreate the conditions",
            "Tap and flex areas gently",
            "Apply gentle heat/cold to suspect areas",
            "Repair the identified joint or part",
            "Run a long burn-in test",
          ],
          "Observe → recreate → localise → fix → confirm.",
        ),
      ),
      L(
        "ts-water",
        "Water and corrosion damage",
        8,
        "Water damage is common for phones and outdoor devices. Fast, proper action improves recovery.",
        UL(
          "Disconnect power and remove batteries immediately.",
          "Don't switch on to test.",
          "Open and dry; avoid rice myths for real cleaning.",
          "Clean corrosion with isopropyl alcohol (and ultrasonic cleaner if available).",
          "Inspect under chips and connectors.",
          "Replace corroded parts; test carefully.",
        ),
        {
          about: [
            "Water itself conducts poorly; dissolved minerals cause shorts and electrolytic corrosion while powered. Removing power quickly limits damage.",
            "Rice absorbs little moisture inside devices; opening and cleaning with alcohol is far more effective.",
            "Coastal humidity causes slow corrosion; conformal coating and sealed enclosures help outdoor electronics.",
          ],
          steps: [
            "Power off and remove battery.",
            "Open the device.",
            "Rinse/clean with isopropyl alcohol.",
            "Dry thoroughly.",
            "Inspect, repair, test.",
          ],
          example:
            "A phone dropped in water is switched off immediately. The technician cleans the board with isopropyl alcohol; only the charging port needs replacement.",
          mistakes: [
            'Turning on to "check" while wet.',
            "Relying only on rice.",
            "Ignoring hidden corrosion under chips.",
          ],
          practice: [
            "Write a water-damage first-aid card.",
            "Clean a corroded board.",
            "Inspect under connectors with magnification.",
          ],
        },
        [
          Q(
            "First action after a phone falls in water?",
            [
              "Power off and disconnect battery",
              "Turn on to test",
              "Charge it",
              "Shake it while on",
            ],
            0,
            "Prevent shorts.",
          ),
          Q(
            "Best cleaner for water damage?",
            ["Isopropyl alcohol", "Tap water", "Salt", "Cooking oil"],
            0,
            "Displaces water.",
          ),
          Q(
            "Rice is…",
            ["Not an effective cleaning method", "The best method", "Required", "Conductive"],
            0,
            "Myth.",
          ),
        ],
        orderLab(
          "Order water-damage first aid.",
          [
            "Switch off immediately",
            "Remove battery/disconnect power",
            "Open the device",
            "Clean with isopropyl alcohol",
            "Dry thoroughly",
            "Inspect and test carefully",
          ],
          "Power off → open → clean → dry → test.",
        ),
      ),
    ]),
    chapter("Systems and projects", "advanced", [
      L(
        "ts-microcontroller",
        "Troubleshooting Arduino and ESP32 projects",
        10,
        "Project problems come from wiring, power, code or components. Separate them systematically.",
        TABLE(
          ["Symptom", "Check"],
          ["Won't upload", "USB cable (data), driver (CH340/CP2102), port, boot button (ESP32)"],
          ["Resets randomly", "Power supply, brownout, motors/Wi-Fi current"],
          ["Sensor reads nonsense", "Wiring, voltage level, library, pull-ups"],
          ["Wi-Fi fails", "SSID/password, 2.4 GHz, antenna, power"],
          ["Output doesn't work", "Pin number, pinMode, driver transistor, load power"],
        ),
        {
          about: [
            "Use known-good tests: run Blink, then an I²C scanner, then sensor examples. Add parts one at a time.",
            "Serial debugging: print values and states; print reset reasons on ESP32 (esp_reset_reason()).",
            'Many "code" problems are actually power problems: Wi-Fi bursts and motors cause voltage dips.',
          ],
          steps: [
            "Test the board alone.",
            "Add modules one by one.",
            "Measure power rails.",
            "Use serial debugging.",
            "Isolate hardware vs software.",
          ],
          example:
            "An ESP32 project fails to upload. Swapping to a data-capable USB cable and holding BOOT during upload solves it.",
          mistakes: [
            "Charge-only USB cables.",
            "Changing many things at once.",
            "Ignoring power issues.",
          ],
          practice: [
            "Create a project test checklist.",
            "Run I²C scanner on your modules.",
            "Print ESP32 reset reasons.",
          ],
        },
        [
          Q(
            "ESP32 won't upload. Try…",
            ["Data USB cable and holding BOOT", "Bigger LED", "AC power", "New code font"],
            0,
            "Common fixes.",
          ),
          Q(
            "Random resets with motors running suggest…",
            ["Power dips (brownout)", "Bad Wi-Fi password", "Wrong comments", "Too many LEDs off"],
            0,
            "Power.",
          ),
          Q(
            "Debug sensors by…",
            [
              "Testing them alone with example code",
              "Adding more sensors",
              "Ignoring wiring",
              "Changing everything",
            ],
            0,
            "Isolation.",
          ),
        ],
        matchLab(
          "Hardware, power or code problem?",
          ["Wiring/hardware", "Power", "Code/config"],
          [
            ["SDA and SCL swapped", "Wiring/hardware"],
            ["Board resets when pump starts", "Power"],
            ["Wrong Wi-Fi password", "Code/config"],
            ["Sensor VCC wire loose", "Wiring/hardware"],
            ["Voltage drops to 2.8 V on 3.3 V rail during Wi-Fi", "Power"],
            ["Wrong pin number in sketch", "Code/config"],
          ],
          "Classify to fix faster.",
        ),
      ),
      L(
        "ts-iot",
        "Troubleshooting IoT and connectivity",
        9,
        "IoT devices add networks and cloud services to the troubleshooting chain.",
        UL(
          "Device power and sensor readings.",
          "Wi-Fi signal (RSSI), router band (2.4 GHz).",
          "Internet access and DNS.",
          "MQTT/HTTP server availability and credentials.",
          "Time sync (NTP) for certificates.",
          "Logs on both device and server.",
        ),
        {
          about: [
            "RSSI values: −50 dBm excellent, −70 dBm fair, below −80 dBm poor. Move the device, add an external antenna or repeater.",
            "Chain thinking: sensor → MCU → Wi-Fi → router → internet → server → dashboard. Check each link.",
            "Secure connections fail if the device clock is wrong (certificates). Ensure NTP time sync.",
          ],
          steps: [
            "Check device serial logs.",
            "Check RSSI.",
            "Ping/test server.",
            "Check credentials and topics.",
            "Check dashboard/server logs.",
          ],
          example:
            "A farm sensor stops sending data. Serial logs show RSSI −88 dBm after a new metal roof. An external antenna moves RSSI to −67 dBm and data returns.",
          mistakes: ["Assuming the cloud is broken.", "No serial logs.", "Ignoring RSSI."],
          practice: [
            "Print RSSI on an ESP32.",
            "Map the IoT chain for a project.",
            "Test MQTT with a desktop client.",
          ],
        },
        [
          Q("RSSI −85 dBm is…", ["Poor signal", "Excellent", "Perfect", "Irrelevant"], 0, "Weak."),
          Q(
            "ESP32 Wi-Fi works on…",
            ["2.4 GHz", "5 GHz only", "60 GHz", "Bluetooth only"],
            0,
            "Band.",
          ),
          Q(
            "TLS connections fail if…",
            ["Device time is wrong", "LED is off", "Code has comments", "Battery is full"],
            0,
            "Certificates.",
          ),
        ],
        orderLab(
          "Order the IoT chain checks.",
          [
            "Sensor reading on serial monitor",
            "Microcontroller running and logging",
            "Wi-Fi connection and RSSI",
            "Internet access from the router",
            "Server/MQTT broker reachable with correct credentials",
            "Dashboard displaying data",
          ],
          "Follow data from sensor to screen.",
        ),
      ),
      L(
        "ts-solar",
        "Troubleshooting solar home systems",
        10,
        "Solar systems are common in Tanzania. Most faults are connections, batteries or controller settings.",
        TABLE(
          ["Symptom", "Checks"],
          ["Battery not charging", "Panel Voc in sun, cable joints, controller input, fuses"],
          [
            "Lights die early at night",
            "Battery capacity/age, load size, controller low-voltage cutoff",
          ],
          ["Controller shows error", "Battery type setting, overload, short on load"],
          ["Inverter beeps/shuts off", "Low battery voltage, overload, loose DC cables"],
          ["Hot cables/terminals", "Loose or undersized connections"],
        ),
        {
          about: [
            "Most common fault: loose or corroded connections. Tighten and clean terminals; check for heat with your hand (DC only) or a thermometer.",
            "Battery health: lead-acid batteries lose capacity with deep discharges and heat. Measure resting voltage and voltage under load.",
            "Controller settings must match battery type (lead-acid, gel, lithium). Wrong settings undercharge or damage batteries.",
          ],
          steps: [
            "Check panel output.",
            "Check cables and fuses.",
            "Check controller readings/settings.",
            "Test battery under load.",
            "Check loads and inverter.",
          ],
          example:
            "A clinic's lights die at 9 pm. The battery is 4 years old and drops from 12.6 V to 11.3 V under load. Replacing it and reducing an old fridge load fixes the problem.",
          mistakes: [
            "Blaming panels first.",
            "Wrong battery type settings.",
            "Ignoring loose connections.",
          ],
          practice: [
            "Audit a solar system's connections.",
            "Calculate daily energy use vs battery capacity.",
            "Check a controller's battery type setting.",
          ],
        },
        [
          Q(
            "Most common solar system fault?",
            ["Loose/corroded connections", "Sun too bright", "Panel colour", "Software"],
            0,
            "Connections.",
          ),
          Q(
            "Lights die early at night → check…",
            ["Battery health and load size", "Panel brand", "Roof colour", "Wi-Fi"],
            0,
            "Energy balance.",
          ),
          Q(
            "Controller battery type should…",
            ["Match the battery chemistry", "Be random", "Always be lithium", "Be off"],
            0,
            "Correct charging.",
          ),
        ],
        calcLab(
          "Solar energy balance.",
          [
            { label: "Loads: 4 LED bulbs × 7 W × 5 h: Wh/day", answer: 140, tol: 0, unit: "Wh" },
            { label: "Plus TV 40 W × 4 h: total Wh/day", answer: 300, tol: 0, unit: "Wh" },
            {
              label: "12 V battery Ah needed at 50% DoD for 1 day",
              answer: 50,
              tol: 0,
              unit: "Ah",
            },
          ],
          "4 × 7 × 5; 140 + 160; 300 ÷ 12 ÷ 0.5.",
        ),
      ),
      L(
        "ts-networking-gear",
        "Routers, switches and network devices",
        8,
        "Network devices fail from power, heat, surges and configuration problems.",
        UL(
          "Check power adapter (common failure).",
          "Check indicator lights.",
          "Reboot and observe startup.",
          "Check cables and ports (link lights).",
          "Factory reset as a last resort (record settings first).",
          "Surge protection for outdoor/long cables.",
        ),
        {
          about: [
            "Router adapters fail often (heat, surges). Test the adapter under load or swap with a known-good one of the same voltage and polarity.",
            "Port damage from lightning on long outdoor Ethernet runs is common; surge protectors and proper grounding reduce it.",
            "Overheating in closed cabinets causes random reboots; improve ventilation.",
          ],
          steps: [
            "Check adapter.",
            "Observe lights.",
            "Test cables/ports.",
            "Check temperature and ventilation.",
            "Reset/reconfigure if needed.",
          ],
          example:
            "An office router reboots several times daily. Its 12 V adapter outputs 12 V without load but 9 V with load. A new adapter ends the reboots.",
          mistakes: [
            "Factory resetting without saving settings.",
            "Wrong polarity replacement adapters.",
            "No surge protection on outdoor links.",
          ],
          practice: [
            "Test a router adapter.",
            "Check link lights on a switch.",
            "Back up router settings.",
          ],
        },
        [
          Q(
            "Random router reboots often caused by…",
            [
              "Failing adapter or overheating",
              "Too many websites",
              "Wrong wallpaper",
              "Strong password",
            ],
            0,
            "Power/heat.",
          ),
          Q(
            "Before factory reset…",
            ["Record/back up settings", "Unplug everything forever", "Paint it", "Nothing"],
            0,
            "Recovery.",
          ),
          Q(
            "Long outdoor Ethernet runs need…",
            ["Surge protection", "Thinner cables", "No grounding", "AC power"],
            0,
            "Lightning.",
          ),
        ],
        matchLab(
          "Match symptom to likely cause.",
          ["Power adapter", "Cable/port", "Overheating"],
          [
            ["Reboots when many devices connect", "Power adapter"],
            ["No link light on port 3 only", "Cable/port"],
            ["Reboots in hot afternoons inside a closed cabinet", "Overheating"],
            ["Adapter voltage drops under load", "Power adapter"],
            ["Connection drops when cable is moved", "Cable/port"],
            ["Case too hot to touch", "Overheating"],
          ],
          "Power, physical link or heat.",
        ),
      ),
      L(
        "ts-components-fail",
        "How components fail",
        8,
        "Knowing typical failure modes speeds diagnosis.",
        TABLE(
          ["Component", "Typical failure"],
          ["Electrolytic capacitor", "Dry out (high ESR), bulge, leak"],
          ["Resistor", "Open (burnt), drift high"],
          ["Diode/rectifier", "Short (surge) or open"],
          ["MOSFET/transistor", "Short drain–source/collector–emitter"],
          ["Fuse", "Open"],
          ["IC", "Shorted supply pins, dead outputs"],
          ["Connector/joint", "Cracks, corrosion"],
          ["Relay", "Burnt contacts, open coil"],
        ),
        {
          about: [
            "Failures cascade: a shorted MOSFET can blow the fuse and burn a gate resistor. Replace all damaged parts, not just the obvious one.",
            "Heat accelerates failures: electrolytic capacitor life roughly halves for every 10 °C increase in temperature.",
            "Surges typically damage input stages (MOVs, fuses, bridge rectifiers, regulators).",
          ],
          steps: [
            "Think about the failure mode.",
            "Check parts likely affected together.",
            "Test related components.",
            "Replace all faulty ones.",
            "Find the root cause (heat, surge, overload).",
          ],
          example:
            "A solar controller's MOSFET shorted; its gate resistor burnt and the driver IC was damaged too. Replacing only the MOSFET caused another failure; replacing all three fixed it.",
          mistakes: [
            "Replacing only the obvious part.",
            "Ignoring root causes.",
            "Not checking heat issues.",
          ],
          practice: [
            "List failure modes for 5 parts.",
            "Analyse a cascade failure.",
            "Calculate capacitor life vs temperature.",
          ],
        },
        [
          Q(
            "Shorted MOSFETs often also damage…",
            ["Gate resistors and driver ICs", "Nothing else", "The case paint", "LED colours"],
            0,
            "Cascade.",
          ),
          Q(
            "Capacitor life roughly halves for every…",
            ["10 °C increase", "1 °C", "100 °C", "Day"],
            0,
            "Heat.",
          ),
          Q(
            "Surges usually damage…",
            ["Input stages", "Output LEDs only", "Software", "Screws"],
            0,
            "Front end.",
          ),
        ],
        calcLab(
          "Capacitor life (life halves every 10 °C above rating temp).",
          [
            {
              label: "Rated 2,000 h at 105 °C. Life at 95 °C (h)",
              answer: 4000,
              tol: 0,
              unit: "h",
            },
            { label: "Life at 75 °C (h)", answer: 16000, tol: 0, unit: "h" },
            {
              label: "Years at 75 °C running 24/7 (≈ 8,760 h/year)",
              answer: 1.83,
              tol: 0.003,
              unit: "years",
            },
          ],
          "2000 × 2; 2000 × 2³; 16000 ÷ 8760.",
        ),
      ),
      L(
        "ts-tools",
        "Advanced troubleshooting tools",
        8,
        "Beyond the multimeter, some tools make faults much easier to find.",
        TABLE(
          ["Tool", "Use"],
          ["Bench power supply with current limit", "Safe power-up, find shorts by current"],
          ["Oscilloscope", "See signals, ripple, PWM, communication"],
          ["Thermal camera / thermometer", "Find hot (shorted) parts"],
          ["Logic analyser", "Decode I²C, SPI, UART"],
          ["Component tester / ESR meter", "Check parts quickly"],
          ["USB power meter", "Measure charging voltage/current"],
        ),
        {
          about: [
            "Short-finding with current: set supply to low voltage (1 V) and limited current (1 A) across a shorted rail; the shorted part heats up and can be found by touch (carefully), thermal camera or isopropyl evaporation.",
            "Cheap logic analysers (8 channels, under TSh 30,000) with free software (PulseView) decode microcontroller communication.",
            "Start with affordable tools; invest as your repair work grows.",
          ],
          steps: [
            "Choose the right tool for the symptom.",
            "Learn its safe use.",
            "Practise on known circuits.",
            "Apply to faults.",
            "Record findings.",
          ],
          example:
            "A board's 3.3 V rail is shorted. Injecting 1 V at 1 A makes one ceramic capacitor warm up within seconds; replacing it clears the short.",
          mistakes: [
            "Injecting high voltage into shorted rails.",
            "Expensive tools before basics.",
            "Not learning tool limits.",
          ],
          practice: [
            "Learn current-limit settings on a bench supply.",
            "Decode UART with a logic analyser.",
            "Use a USB meter on a phone.",
          ],
        },
        [
          Q(
            "Finding a shorted capacitor on a rail can use…",
            [
              "Low-voltage current injection and heat detection",
              "Higher mains voltage",
              "Painting the board",
              "Ignoring it",
            ],
            0,
            "Heat finds it.",
          ),
          Q(
            "Logic analysers decode…",
            ["I²C, SPI, UART signals", "Mains AC", "Battery chemistry", "Images"],
            0,
            "Digital buses.",
          ),
          Q(
            "Oscilloscopes show…",
            ["Signals over time", "Only resistance", "Only temperature", "Prices"],
            0,
            "Waveforms.",
          ),
        ],
        matchLab(
          "Pick the best tool.",
          ["Oscilloscope", "Thermal detection", "Logic analyser"],
          [
            ["Check ripple on a power supply", "Oscilloscope"],
            ["Find which part heats on a shorted rail", "Thermal detection"],
            ["Decode I²C between ESP32 and sensor", "Logic analyser"],
            ["See PWM waveform shape", "Oscilloscope"],
            ["Find an overheating regulator", "Thermal detection"],
            ["Check UART messages from a GPS", "Logic analyser"],
          ],
          "Analog shapes, heat, digital data.",
        ),
      ),
      L(
        "ts-business",
        "Running a small repair service",
        8,
        "Troubleshooting skills can become a business: phone accessories, chargers, speakers, solar systems and IoT devices.",
        UL(
          "Clear diagnosis fee and pricing.",
          "Job cards and customer communication.",
          "Warranty (e.g. 30 days) on repairs.",
          "Stock common parts.",
          "Safety and insurance considerations.",
          "Honest advice: repair vs replace.",
        ),
        {
          about: [
            "Pricing: parts + labour + overheads. Explain costs before repair and get customer approval.",
            "Trust: show replaced parts, explain the fault simply and give a written warranty.",
            "Marketing: WhatsApp Business catalogue, Google Maps listing, referrals from satisfied customers.",
          ],
          steps: [
            "Define services and prices.",
            "Create job cards.",
            "Stock common parts.",
            "Set warranty terms.",
            "Promote and gather reviews.",
          ],
          example:
            "A graduate starts a solar repair service in Mbagala with a TSh 15,000 inspection fee and 60-day warranty. Referrals grow the business to 40 jobs a month.",
          mistakes: [
            "Unclear pricing.",
            "No warranty terms.",
            "Repairing without customer approval.",
          ],
          practice: [
            "Write a price list.",
            "Create a job card template.",
            "Calculate a repair price.",
          ],
        },
        [
          Q(
            "Before repairing, you should…",
            [
              "Explain cost and get approval",
              "Start immediately",
              "Hide the price",
              "Charge double",
            ],
            0,
            "Trust.",
          ),
          Q(
            "A warranty shows…",
            ["Confidence and builds trust", "Weakness", "Nothing", "Illegal activity"],
            0,
            "Professionalism.",
          ),
          Q(
            "Repair vs replace advice should be…",
            ["Honest", "Always repair", "Always replace", "Random"],
            0,
            "Customer interest.",
          ),
        ],
        calcLab(
          "Repair pricing.",
          [
            {
              label: "Parts 6,000 + labour 1 h at 10,000 + overhead 15%: total (TSh)",
              answer: 18400,
              tol: 0,
              unit: "TSh",
            },
            {
              label: "40 jobs/month at that price: revenue (TSh)",
              answer: 736000,
              tol: 0,
              unit: "TSh",
            },
            {
              label: "Profit if parts and overheads total 400,000 (TSh)",
              answer: 336000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "(6,000 + 10,000) × 1.15; × 40; − 400,000.",
        ),
      ),
      L(
        "ts-capstone",
        "Capstone: full repair case study",
        10,
        "Apply the full method to a real or simulated faulty device and produce a professional repair report.",
        UL(
          "Choose a faulty device (charger, speaker, solar lamp, project board).",
          "Gather information and reproduce.",
          "Safety preparation.",
          "Systematic testing with recorded readings.",
          "Repair and verify.",
          "Write a report with lessons learned.",
        ),
        {
          about: [
            "The report is your proof of skill: problem, method, evidence, fix and result. Use it in your portfolio.",
            "Reflect on what took longest and how to speed it up next time.",
            "If the device can't be repaired economically, document why and recommend replacement.",
          ],
          steps: [
            "Select the device.",
            "Follow the method.",
            "Record everything.",
            "Repair and verify.",
            "Write and share the report.",
          ],
          example:
            "A student repairs a solar lantern: the battery was fine, but a cracked joint on the switch and a dead LED driver transistor were found. Her report with photos earns her an internship interview.",
          mistakes: ["Skipping steps.", "Missing readings.", "No reflection."],
          practice: [
            "Complete a full repair.",
            "Write the report.",
            "Share it with a mentor for feedback.",
          ],
        },
        [
          Q(
            "A repair report should include…",
            ["Problem, method, evidence, fix, result", "Only the bill", "Only photos", "Nothing"],
            0,
            "Complete.",
          ),
          Q(
            "If a repair isn't economical…",
            ["Document and recommend replacement", "Hide it", "Charge anyway", "Ignore"],
            0,
            "Honesty.",
          ),
          Q(
            "Reflection helps…",
            ["Improve speed and accuracy next time", "Nothing", "Increase faults", "Waste time"],
            0,
            "Learning.",
          ),
        ],
        orderLab(
          "Order the capstone repair workflow.",
          [
            "Gather information and reproduce the fault",
            "Prepare safely",
            "Inspect visually",
            "Measure systematically and record readings",
            "Repair and verify operation",
            "Write the report with lessons learned",
          ],
          "Full method.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "A device is dead. First check?",
      [
        "Power source, adapter and fuse",
        "Replace the main IC",
        "Reflash firmware",
        "Buy a new device",
      ],
      0,
      "Power first.",
    ),
    Q(
      "Before working inside a mains device…",
      [
        "Unplug, wait, discharge and verify capacitors",
        "Keep it plugged in",
        "Use wet hands",
        "Skip measuring",
      ],
      0,
      "Safety.",
    ),
    Q(
      "Fuse blew in a charger. Next step?",
      [
        "Find the short (bridge, MOSFET, capacitor)",
        "Fit bigger fuse",
        "Bypass with wire",
        "Return to customer",
      ],
      0,
      "Root cause.",
    ),
    Q(
      "Signal OK at the middle stage of 8 stages. Fault is…",
      ["After the middle", "Before the middle", "At the input", "Nowhere"],
      0,
      "Half-split.",
    ),
    Q(
      "Speaker reads OL on resistance mode.",
      ["Open voice coil, replace speaker", "Normal", "Amplifier fault", "Cable fault"],
      0,
      "Broken coil.",
    ),
    Q(
      "Phone charges slowly with good charger and cable.",
      ["Clean/check the charging port", "Replace the screen", "Update apps", "Change wallpaper"],
      0,
      "Lint.",
    ),
    Q(
      "ESP32 resets when the pump starts.",
      [
        "Power dips; separate supply/capacitors",
        "Wrong Wi-Fi password",
        "Too many comments",
        "Bad LED",
      ],
      0,
      "Brownout.",
    ),
    Q(
      "Solar lights die early at night after 4 years.",
      [
        "Test battery under load; likely aged",
        "Paint the panel",
        "Replace LEDs first",
        "Change controller colour",
      ],
      0,
      "Battery capacity.",
    ),
    Q(
      "Phone fell in water. First action?",
      [
        "Power off and disconnect battery",
        "Charge it",
        "Turn it on to test",
        "Put in sun while on",
      ],
      0,
      "Prevent shorts.",
    ),
    Q(
      "Fault appears only when the device warms up.",
      [
        "Heat-test areas to find the faulty part/joint",
        "Ignore",
        "Replace case",
        "Change software",
      ],
      0,
      "Thermal intermittent.",
    ),
    Q(
      "Shorted 3.3 V rail; how to find the part?",
      [
        "Inject low voltage with current limit and find the hot part",
        "Apply 12 V",
        "Replace random parts",
        "Ignore",
      ],
      0,
      "Current injection.",
    ),
    Q(
      "Professional repair documentation includes…",
      ["Complaint, tests, readings, parts, final test", "Only price", "Nothing", "Only photos"],
      0,
      "Job card.",
    ),
  ],
};
