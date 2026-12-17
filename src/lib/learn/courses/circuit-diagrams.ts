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
  slug: "reading-electronic-circuit-diagrams",
  app: "schematics",
  title: E("Reading Electronic Circuit Diagrams"),
  tagline: E(
    "Read any schematic with confidence: symbols, nets, labels, designators, power rails, block diagrams, common circuit blocks, datasheet application circuits, wiring diagrams and PCB references, with a reading lab in every lesson.",
  ),
  chapters: [
    chapter("Schematic basics", "beginner", [
      L(
        "cd-types",
        "Types of electronic diagrams",
        8,
        "Different diagrams show different views of the same system. Knowing which one you're reading avoids confusion.",
        [
          TABLE(
            ["Diagram", "Shows", "Used for"],
            ["Block diagram", "Functional blocks and signal flow", "Overview, design discussions"],
            ["Schematic", "Components and electrical connections", "Design, troubleshooting"],
            [
              "Wiring diagram",
              "Physical wires between parts/terminals",
              "Installation (solar, panels, vehicles)",
            ],
            ["PCB layout", "Physical placement and copper tracks", "Manufacturing, repair"],
            ["Breadboard/Fritzing view", "Pictorial wiring", "Beginners, tutorials"],
            ["Single-line diagram", "Power systems simplified", "Electrical installations"],
          ),
        ],
        {
          about: [
            "A schematic shows how things connect electrically, not where they are physically. Two components drawn next to each other may be far apart on the board.",
            'Block diagrams answer "what does the system do?"; schematics answer "how exactly is it connected?".',
            "Professional documentation usually includes several diagram types for the same product.",
          ],
          steps: [
            "Identify the diagram type.",
            "Read title block and notes.",
            "Find inputs and outputs.",
            "Follow signal or power flow.",
            "Cross-reference with other diagrams.",
          ],
          example:
            "A solar installer uses a wiring diagram to connect panels, controller and battery; a repair technician uses the controller's schematic to find a faulty MOSFET.",
          mistakes: [
            "Treating schematics as physical layouts.",
            "Ignoring notes and title blocks.",
            "Using the wrong diagram for the task.",
          ],
          practice: [
            "Find one example of each diagram type online.",
            "Draw a block diagram of a phone charger.",
            "Compare a schematic and PCB of an Arduino Uno.",
          ],
        },
        [
          Q(
            "A schematic shows…",
            [
              "Electrical connections",
              "Exact physical positions",
              "Cable lengths",
              "Paint colours",
            ],
            0,
            "Logical view.",
          ),
          Q(
            "Installers connecting terminals use…",
            ["Wiring diagrams", "Block diagrams only", "Datasheet graphs", "PCB Gerbers"],
            0,
            "Physical wiring.",
          ),
          Q(
            "A block diagram shows…",
            [
              "Functional blocks and flow",
              "Every resistor value",
              "Copper tracks",
              "Solder joints",
            ],
            0,
            "Overview.",
          ),
        ],
        matchLab(
          "Which diagram type?",
          ["Block diagram", "Schematic", "Wiring diagram"],
          [
            ["Boxes labelled Power, MCU, Sensors, Radio with arrows", "Block diagram"],
            ["R1 10k connected to Q1 base", "Schematic"],
            ["Panel + to controller terminal 1 with 6 mm² cable", "Wiring diagram"],
            ["System overview for investors", "Block diagram"],
            ["Troubleshooting a regulator circuit", "Schematic"],
            ["Car alarm installation guide", "Wiring diagram"],
          ],
          "Overview, electrical detail, physical wiring.",
        ),
      ),
      L(
        "cd-symbols-passive",
        "Symbols: passive components",
        9,
        "Passive components are the most common symbols on schematics.",
        [
          TABLE(
            ["Symbol", "Component", "Notes"],
            ["Zigzag (ANSI) / rectangle (IEC)", "Resistor", "Value like 10k, 4R7"],
            [
              "Rectangle with arrow / zigzag with arrow",
              "Potentiometer / variable resistor",
              "Three terminals",
            ],
            ["Two parallel lines", "Capacitor (non-polarised)", "Value like 100n"],
            ["One curved/hollow plate + sign", "Polarised capacitor", "+ marks positive"],
            ["Series of loops", "Inductor", "Value in µH"],
            ["Two coils with lines", "Transformer", "Core lines indicate iron core"],
            ["Small rectangle in line", "Fuse", "Rating like 1A"],
          ),
        ],
        {
          about: [
            "Two standards: ANSI (US, zigzag resistors) and IEC (Europe/international, rectangles). You'll see both in Tanzania.",
            "Value notation uses the letter as decimal point: 4k7 = 4.7 kΩ, 2R2 = 2.2 Ω, 100n = 100 nF, 4u7 = 4.7 µF.",
            "Polarised capacitor symbols mark + or show a curved plate (negative). Orientation matters in assembly.",
          ],
          steps: [
            "Learn ANSI and IEC versions.",
            "Read values with letter notation.",
            "Identify polarised parts.",
            "Note ratings (voltage, power).",
            "Practise on real schematics.",
          ],
          example:
            'A student reads "C5 4u7 25V" and "R12 4k7" on a schematic and picks the correct parts from the kit: 4.7 µF 25 V capacitor and 4.7 kΩ resistor.',
          mistakes: [
            "Confusing 4k7 with 47 kΩ.",
            "Ignoring polarity on capacitors.",
            "Mixing µ and n prefixes.",
          ],
          practice: [
            "Decode 10 value notations.",
            "Draw ANSI and IEC resistor symbols.",
            "Find polarised capacitors on a schematic.",
          ],
        },
        [
          Q("4k7 means…", ["4.7 kΩ", "47 kΩ", "4.7 Ω", "470 Ω"], 0, "k as decimal point."),
          Q("100n is…", ["100 nF", "100 µF", "100 pF", "100 Ω"], 0, "Nano."),
          Q(
            "IEC resistor symbol is…",
            ["A rectangle", "A zigzag", "A circle", "A triangle"],
            0,
            "International.",
          ),
        ],
        calcLab(
          "Decode value notations.",
          [
            { label: "2R2 in ohms", answer: 2.2, tol: 0.001, unit: "Ω" },
            { label: "4u7 in µF", answer: 4.7, tol: 0.001, unit: "µF" },
            { label: "1M5 in ohms", answer: 1500000, tol: 0, unit: "Ω" },
          ],
          "R/u/M mark the decimal point and multiplier.",
        ),
      ),
      L(
        "cd-symbols-semi",
        "Symbols: semiconductors",
        9,
        "Diodes, transistors and ICs have distinctive symbols that show direction and type.",
        [
          TABLE(
            ["Symbol", "Component", "Clue"],
            ["Triangle + bar", "Diode", "Bar = cathode"],
            ["Triangle + bar + arrows out", "LED", "Arrows emit light"],
            ["Bar with bent ends", "Zener diode", "Voltage reference"],
            ["Arrow out of emitter", "NPN transistor", '"Not Pointing iN"'],
            ["Arrow into emitter", "PNP transistor", '"Pointing iN Proudly"'],
            ["Gate separated from channel", "MOSFET", "Arrow shows N/P type"],
            ["Rectangle with numbered pins", "IC", "Pin names inside"],
          ),
        ],
        {
          about: [
            "Current flows in the direction of the diode triangle (anode to cathode).",
            "MOSFET symbols: arrow pointing in = N-channel, arrow pointing out = P-channel; the body diode may be drawn.",
            "ICs are often split into parts (e.g. an op-amp IC with two op-amps drawn separately plus a power part). Designators like U1A, U1B show this.",
          ],
          steps: [
            "Identify diode direction.",
            "Find emitter arrows on BJTs.",
            "Identify MOSFET type.",
            "Read IC pin names.",
            "Check part numbers in labels.",
          ],
          example:
            "On a solar controller schematic, Q1 with an arrow into the channel is an N-channel MOSFET switching the battery negative.",
          mistakes: [
            "Reversing diode direction.",
            "Confusing NPN/PNP.",
            "Missing IC power pins shown elsewhere.",
          ],
          practice: [
            "Draw NPN, PNP and MOSFET symbols.",
            "Identify U1A/U1B parts on a schematic.",
            "Trace current direction through diodes.",
          ],
        },
        [
          Q(
            "NPN emitter arrow points…",
            ["Out", "In", "Up only", "Nowhere"],
            0,
            "Not Pointing iN.",
          ),
          Q("Diode bar marks the…", ["Cathode", "Anode", "Gate", "Base"], 0, "Direction."),
          Q(
            "U1A and U1B indicate…",
            ["Parts of the same IC", "Two different boards", "Fuses", "Wires"],
            0,
            "Multi-part IC.",
          ),
        ],
        matchLab(
          "Name the symbol.",
          ["Diode", "NPN transistor", "MOSFET"],
          [
            ["Triangle pointing at a bar", "Diode"],
            ["Base, collector, emitter with arrow out", "NPN transistor"],
            ["Gate, drain, source with insulated gate line", "MOSFET"],
            ["D3 1N4007", "Diode"],
            ["Q2 BC547", "NPN transistor"],
            ["Q5 IRLZ44N", "MOSFET"],
          ],
          "Shape and designator.",
        ),
      ),
      L(
        "cd-symbols-other",
        "Symbols: power, switches and connectors",
        8,
        "Power sources, grounds, switches and connectors define how the circuit is fed and used.",
        [
          TABLE(
            ["Symbol", "Meaning"],
            ["Long/short parallel lines", "Battery/cell (long = +)"],
            ["Circle with ~", "AC source"],
            ["Downward lines / triangle", "Ground (GND)"],
            ["Arrow up with label VCC/+5V", "Power rail"],
            ["Broken line with lever", "Switch (SPST/SPDT)"],
            ["Coil + switch", "Relay"],
            ["Rectangle with numbered pins", "Connector (J1, P1)"],
            ["Circle with M", "Motor"],
            ["Speaker cone shape", "Speaker"],
          ),
        ],
        {
          about: [
            "Ground symbols vary: signal ground, chassis ground and earth ground can be different. Some designs separate analog (AGND) and digital (DGND) grounds.",
            "Power symbols with the same name (e.g. +3V3) are connected even without drawn wires.",
            "Relay symbols show the coil and contacts, often separated; matching designators (K1) link them.",
          ],
          steps: [
            "Find power sources.",
            "Identify all power rail names.",
            "Identify ground types.",
            "Find switches and connectors.",
            "Note external connections.",
          ],
          example:
            "A schematic shows K1 coil near the MCU and K1 contacts near the pump connector. Matching K1 tells the technician they're the same relay.",
          mistakes: [
            "Assuming all grounds are identical.",
            "Missing power symbol connections.",
            "Not linking split relay symbols.",
          ],
          practice: [
            "Find all power rails in a schematic.",
            "Identify ground types.",
            "Match relay coil and contacts.",
          ],
        },
        [
          Q(
            "Two +3V3 power symbols are…",
            ["Connected", "Separate", "Shorted to ground", "Optional"],
            0,
            "Same net name.",
          ),
          Q(
            "Long line in a battery symbol is…",
            ["Positive", "Negative", "Ground always", "Fuse"],
            0,
            "Convention.",
          ),
          Q(
            "K1 coil and K1 contacts drawn apart are…",
            ["The same relay", "Two relays", "Errors", "Fuses"],
            0,
            "Designator link.",
          ),
        ],
        matchLab(
          "Match the symbol label to the meaning.",
          ["Power rail", "Ground", "Connector"],
          [
            ["+5V", "Power rail"],
            ["GND", "Ground"],
            ["J3", "Connector"],
            ["VCC", "Power rail"],
            ["AGND", "Ground"],
            ["P1 (header)", "Connector"],
          ],
          "Supply, reference, external connection.",
        ),
      ),
      L(
        "cd-nets",
        "Wires, nets, junctions and labels",
        9,
        "Connections in schematics are shown by wires, junction dots and net labels.",
        [
          UL(
            "A net is a set of points electrically connected.",
            "Junction dot = wires connected.",
            "Crossing without dot = not connected.",
            "Net labels with the same name are connected (e.g. SDA).",
            "Off-page connectors/hierarchical labels link sheets.",
            "Buses group related signals (D0–D7).",
          ),
        ],
        {
          about: [
            "Net labels reduce clutter: instead of drawing a long wire from the MCU to a sensor, both pins get the label SDA.",
            "Good practice avoids 4-way junctions (use two T-junctions) to prevent confusion between crossing and connection.",
            "In multi-sheet schematics, follow labels across pages to trace signals.",
          ],
          steps: [
            "Find junction dots.",
            "Identify net labels.",
            "Follow labels across the sheet.",
            "Check off-page connectors.",
            "List all pins on a net.",
          ],
          example:
            "A technician traces the RESET net: the MCU pin, a 10 kΩ pull-up, a button and the programming header all share the label RESET.",
          mistakes: [
            "Treating crossings as connections.",
            "Missing labels on other sheets.",
            "Misreading similar labels (SDA vs SDA1).",
          ],
          practice: [
            "Trace 3 nets on a schematic.",
            "Redraw a cluttered section using labels.",
            "Find bus notation.",
          ],
        },
        [
          Q(
            "Wires crossing without a dot are…",
            ["Not connected", "Connected", "Grounded", "Shorted"],
            0,
            "Convention.",
          ),
          Q(
            "Two net labels named SDA are…",
            ["Connected", "Separate", "Errors", "Power"],
            0,
            "Same net.",
          ),
          Q(
            "D[0..7] notation is a…",
            ["Bus", "Resistor", "Fuse", "Power rail"],
            0,
            "Grouped signals.",
          ),
        ],
        matchLab(
          "Connected or not?",
          ["Connected", "Not connected"],
          [
            ["Two wires meeting with a dot", "Connected"],
            ["Two wires crossing with no dot", "Not connected"],
            ["Pins both labelled SCL", "Connected"],
            ["Pins labelled SDA and SDA2", "Not connected"],
            ["Pins both connected to GND symbol", "Connected"],
            ["+5V and +3V3 symbols", "Not connected"],
          ],
          "Dots and identical names connect.",
        ),
      ),
      L(
        "cd-designators",
        "Reference designators and values",
        8,
        "Every component has a designator and value that link the schematic, PCB and parts list (BOM).",
        [
          TABLE(
            ["Prefix", "Component"],
            ["R", "Resistor"],
            ["C", "Capacitor"],
            ["L", "Inductor"],
            ["D", "Diode/LED"],
            ["Q", "Transistor"],
            ["U / IC", "Integrated circuit"],
            ["J / P / CN", "Connector"],
            ["SW / S", "Switch"],
            ["K", "Relay"],
            ["F", "Fuse"],
            ["Y / X", "Crystal"],
            ["TP", "Test point"],
            ["BT", "Battery"],
          ),
        ],
        {
          about: [
            "Designators are unique (R1, R2…) and appear on the PCB silkscreen, so you can find the physical part from the schematic.",
            "DNP/NC (Do Not Place/No Connect) marks optional parts that aren't fitted.",
            "Test points (TP) are deliberately placed probe spots for measurements.",
          ],
          steps: [
            "Read designator and value.",
            "Find it on the PCB silkscreen.",
            "Check BOM for part number.",
            "Note DNP parts.",
            "Use test points for measurements.",
          ],
          example:
            'A repair guide says "Measure 3.3 V at TP4". The technician finds TP4 on the silkscreen next to U3 and checks the regulator output in seconds.',
          mistakes: [
            "Fitting DNP parts.",
            "Confusing similar designators.",
            "Ignoring test points.",
          ],
          practice: [
            "Match 10 designators to PCB locations.",
            "Read a BOM.",
            "Find DNP parts on a schematic.",
          ],
        },
        [
          Q("Designator K is a…", ["Relay", "Capacitor", "Crystal", "Diode"], 0, "K = relay."),
          Q(
            "DNP means…",
            [
              "Do not place",
              "Double negative polarity",
              "Direct network port",
              "Diode not polarised",
            ],
            0,
            "Optional.",
          ),
          Q(
            "TP4 is a…",
            ["Test point", "Transistor", "Transformer", "Thermistor"],
            0,
            "Probe spot.",
          ),
        ],
        matchLab(
          "Match the designator to the component.",
          ["Crystal", "Fuse", "Switch", "Test point"],
          [
            ["Y1", "Crystal"],
            ["F1", "Fuse"],
            ["SW2", "Switch"],
            ["TP3", "Test point"],
            ["X2", "Crystal"],
            ["F2", "Fuse"],
            ["S1", "Switch"],
            ["TP10", "Test point"],
          ],
          "Prefixes identify part types.",
        ),
      ),
      L(
        "cd-reading-method",
        "A method for reading any schematic",
        9,
        "Large schematics become manageable with a systematic approach.",
        [
          UL(
            "Read title block, revision and notes.",
            "Find power input and follow it through regulators.",
            "Identify the main IC(s) and their datasheets.",
            "Divide into functional blocks.",
            "Trace key signals (inputs → processing → outputs).",
            "Annotate with expected voltages.",
          ),
        ],
        {
          about: [
            "Start broad, then zoom in: power → brain → I/O. Draw boxes around functional areas on a printout.",
            "Datasheets explain IC pin functions; many schematics copy the datasheet's typical application circuit.",
            "Annotating expected voltages on a printed schematic speeds troubleshooting later.",
          ],
          steps: [
            "Read the title block.",
            "Trace power.",
            "Identify main ICs.",
            "Block the circuit.",
            "Annotate and summarise.",
          ],
          example:
            "Given an unfamiliar ESP32 relay board schematic, a student marks blocks (USB power, 3.3 V LDO, ESP32, relay drivers, opto-isolation) and explains it in 10 minutes.",
          mistakes: [
            "Starting at random components.",
            "Ignoring datasheets.",
            "No notes or annotations.",
          ],
          practice: [
            "Block-diagram a schematic.",
            "Annotate expected voltages.",
            "Explain a schematic to a friend.",
          ],
        },
        [
          Q(
            "First area to trace in a schematic?",
            ["Power input and regulation", "Random resistor", "Logo", "Revision only"],
            0,
            "Foundation.",
          ),
          Q(
            "Main IC functions are explained in…",
            ["Datasheets", "Price lists", "Social media", "Nothing"],
            0,
            "Reference.",
          ),
          Q(
            "Annotating expected voltages helps…",
            ["Troubleshooting", "Nothing", "Colouring", "Printing"],
            0,
            "Reference values.",
          ),
        ],
        orderLab(
          "Order the schematic reading method.",
          [
            "Read title block, revision and notes",
            "Trace power input through regulators",
            "Identify main ICs and get datasheets",
            "Divide into functional blocks",
            "Trace signals from inputs to outputs",
            "Annotate expected voltages",
          ],
          "Context → power → brains → blocks → signals → notes.",
        ),
      ),
      L(
        "cd-units",
        "Units, prefixes and notation",
        7,
        "Schematics use compact notation for values, tolerances and ratings.",
        [
          TABLE(
            ["Prefix", "Symbol", "Multiplier"],
            ["pico", "p", "10⁻¹²"],
            ["nano", "n", "10⁻⁹"],
            ["micro", "µ or u", "10⁻⁶"],
            ["milli", "m", "10⁻³"],
            ["kilo", "k", "10³"],
            ["mega", "M", "10⁶"],
          ),
        ],
        {
          about: [
            "Watch case: m (milli) vs M (mega). 1 mΩ is a tiny shunt; 1 MΩ is huge.",
            "Ratings often follow values: 100u/25V, 0.1R 1W, 10k 1%.",
            'Notes like "All resistors 0603 1% unless stated" apply to the whole sheet.',
          ],
          steps: [
            "Identify the prefix.",
            "Convert to base units.",
            "Read ratings.",
            "Check sheet-wide notes.",
            "Double-check case (m vs M).",
          ],
          example:
            "A current shunt marked R005 (5 mΩ) is replaced with 5 Ω by mistake; the current sensing fails. Reading notation carefully avoids this.",
          mistakes: ["Confusing m and M.", "Ignoring default notes.", "Missing voltage ratings."],
          practice: [
            "Convert 15 values to base units.",
            "Read sheet notes on 2 schematics.",
            "Explain R005 and 0R.",
          ],
        },
        [
          Q("R005 means…", ["0.005 Ω (5 mΩ)", "5 Ω", "500 Ω", "5 kΩ"], 0, "Shunt."),
          Q("1 MΩ vs 1 mΩ differ by…", ["10⁹", "10³", "10⁶", "1"], 0, "Mega vs milli."),
          Q(
            '"100u/25V" is…',
            ["100 µF capacitor rated 25 V", "100 Ω 25 W", "100 V", "25 µF"],
            0,
            "Value/rating.",
          ),
        ],
        calcLab(
          "Prefix conversions.",
          [
            { label: "220n in µF", answer: 0.22, tol: 0.001, unit: "µF" },
            { label: "33p in nF", answer: 0.033, tol: 0.001, unit: "nF" },
            { label: "0R1 in mΩ", answer: 100, tol: 0, unit: "mΩ" },
          ],
          "÷1000; ÷1000; 0.1 Ω = 100 mΩ.",
        ),
      ),
    ]),
    chapter("Common circuit blocks", "intermediate", [
      L(
        "cd-power-blocks",
        "Power supply blocks",
        10,
        "Almost every schematic has a power section. Recognising common blocks speeds understanding.",
        [
          UL(
            "Input protection: fuse, reverse-polarity diode/MOSFET, TVS.",
            "Linear regulator: IN–GND–OUT with capacitors.",
            "Buck/boost converter: IC + inductor + diode/switch + capacitors.",
            "Battery charger (TP4056) and protection (DW01 + MOSFETs).",
            "Power path / OR-ing diodes.",
            "Decoupling capacitors near each IC.",
          ),
        ],
        {
          about: [
            "A buck converter is recognised by its inductor in series with the output and a feedback divider to the FB pin.",
            "Feedback divider sets output voltage: Vout = Vref × (1 + R1/R2), with Vref from the datasheet (e.g. 0.8 V).",
            "Decoupling caps (100 nF) appear near every IC power pin, often drawn together in a corner.",
          ],
          steps: [
            "Find input connector.",
            "Identify protection parts.",
            "Identify regulator type.",
            "Calculate output voltage from feedback.",
            "Find all rails generated.",
          ],
          example:
            "In an ESP32 board schematic: USB 5 V → Schottky diode → AMS1117 → 3.3 V rail with 10 µF and 100 nF caps; a TP4056 charges a Li-ion battery.",
          mistakes: [
            "Missing feedback divider meaning.",
            "Confusing input and output capacitors.",
            "Overlooking protection parts.",
          ],
          practice: [
            "Identify blocks in a power schematic.",
            "Calculate a buck output from its divider.",
            "List all rails in a board.",
          ],
        },
        [
          Q(
            "Buck converter clue?",
            ["Series inductor and feedback divider", "Only a resistor", "A crystal", "A speaker"],
            0,
            "Topology.",
          ),
          Q(
            "Decoupling capacitors are typically…",
            ["100 nF near IC power pins", "1 F", "In series with signals", "Absent"],
            0,
            "Local supply.",
          ),
          Q(
            "TVS diodes provide…",
            ["Surge protection", "Regulation", "Amplification", "Timing"],
            0,
            "Clamping.",
          ),
        ],
        calcLab(
          "Feedback divider (Vref = 0.8 V, Vout = Vref × (1 + R1/R2)).",
          [
            { label: "R1 = 31.6k, R2 = 10k → Vout (V)", answer: 3.328, tol: 0.003, unit: "V" },
            { label: "R1 = 52.3k, R2 = 10k → Vout (V)", answer: 4.984, tol: 0.003, unit: "V" },
            { label: "R1 for 12 V with R2 = 10k (kΩ)", answer: 140, tol: 0, unit: "kΩ" },
          ],
          "0.8 × (1+3.16); 0.8 × (1+5.23); (12/0.8 − 1) × 10.",
        ),
      ),
      L(
        "cd-mcu-blocks",
        "Microcontroller blocks",
        9,
        "MCU schematics share common building blocks.",
        [
          UL(
            "Power pins with decoupling.",
            "Clock: crystal + load capacitors (or internal).",
            "Reset circuit: pull-up resistor + capacitor/button.",
            "Programming/debug header (ICSP, SWD, UART).",
            "Boot/strapping resistors (ESP32 GPIO0).",
            "I/O to peripherals via labels.",
          ),
        ],
        {
          about: [
            "ESP32 boards show an auto-reset circuit: two transistors driven by USB-serial DTR/RTS lines toggling EN and GPIO0.",
            "Unused pins may be marked with NC (no connect) crosses.",
            "Peripherals connect via labelled nets; follow labels to sensors, displays and drivers.",
          ],
          steps: [
            "Find MCU symbol.",
            "Check power and decoupling.",
            "Find clock and reset.",
            "Find programming interface.",
            "Map I/O nets.",
          ],
          example:
            "Comparing Arduino Uno and Nano schematics, a student sees the same ATmega328P core blocks: 16 MHz crystal, reset with 10k pull-up and 100 nF DTR capacitor, ICSP header.",
          mistakes: [
            "Missing auto-reset circuit understanding.",
            "Ignoring strapping resistors.",
            "Overlooking NC markers.",
          ],
          practice: [
            "Mark MCU blocks on an Arduino schematic.",
            "Explain the ESP32 auto-reset circuit.",
            "List the I/O nets used.",
          ],
        },
        [
          Q(
            "Arduino reset circuit uses…",
            ["Pull-up resistor and capacitor from DTR", "Inductor", "Speaker", "Fuse only"],
            0,
            "Auto-reset.",
          ),
          Q(
            "NC on a pin means…",
            ["No connect", "Normally closed always", "New component", "Not checked"],
            0,
            "Unused.",
          ),
          Q(
            "Crystal load capacitors are typically…",
            ["~12–22 pF", "100 µF", "1 F", "10 mF"],
            0,
            "Small.",
          ),
        ],
        matchLab(
          "Which MCU block?",
          ["Clock", "Reset", "Programming"],
          [
            ["16 MHz crystal with two 22 pF caps", "Clock"],
            ["10k pull-up to RESET with button to GND", "Reset"],
            ["6-pin ICSP header", "Programming"],
            ["32.768 kHz crystal on RTC pins", "Clock"],
            ["EN pin RC delay circuit", "Reset"],
            ["SWD header with SWDIO/SWCLK", "Programming"],
          ],
          "Timing, startup, loading code.",
        ),
      ),
      L(
        "cd-drivers",
        "Driver and switching circuits",
        9,
        "Drivers let logic signals control higher-power loads.",
        [
          UL(
            "Low-side NPN/MOSFET switch with base/gate resistor.",
            "Gate pull-down resistor (10k).",
            "Flyback diode across inductive loads.",
            "Optocoupler isolation for noisy/high-voltage sides.",
            "H-bridge for motors.",
            "Relay driver with transistor + diode + LED.",
          ),
        ],
        {
          about: [
            "Recognise the pattern: MCU pin → resistor → transistor base/gate; load between supply and collector/drain; diode across load.",
            "Opto-isolated relay modules separate MCU ground from relay supply when a jumper (JD-VCC) is removed.",
            "High-side switches (P-MOSFET) appear when the load must be grounded permanently (e.g. automotive).",
          ],
          steps: [
            "Find control signal.",
            "Identify switch device.",
            "Identify load and supply.",
            "Check protection parts.",
            "Determine logic (active high/low).",
          ],
          example:
            "A pump driver schematic shows GPIO26 → 220 Ω → IRLZ44N gate, 10k gate pull-down, pump between +12V and drain, 1N5819 across the pump.",
          mistakes: [
            "Missing active-low logic.",
            "Overlooking flyback diodes.",
            "Confusing high-side and low-side switching.",
          ],
          practice: [
            "Identify drivers on a relay module schematic.",
            "Determine active level.",
            "Draw a low-side MOSFET driver.",
          ],
        },
        [
          Q(
            "Gate pull-down keeps the MOSFET…",
            ["Off when the MCU is resetting", "Always on", "Hot", "Disconnected"],
            0,
            "Defined state.",
          ),
          Q(
            "Diode across a pump protects against…",
            ["Inductive spikes", "Low voltage", "Water", "Noise only"],
            0,
            "Flyback.",
          ),
          Q(
            "Optocoupler purpose?",
            ["Electrical isolation", "Amplify audio", "Store charge", "Measure light levels"],
            0,
            "Isolation.",
          ),
        ],
        orderLab(
          "Trace the low-side MOSFET driver signal path.",
          [
            "MCU GPIO pin",
            "Gate resistor",
            "MOSFET gate (with pull-down to GND)",
            "MOSFET drain",
            "Load connected to +12 V",
            "Flyback diode across the load",
          ],
          "Control to load.",
        ),
      ),
      L(
        "cd-analog",
        "Analog blocks: dividers, filters and op-amps",
        9,
        "Analog sections condition sensor signals.",
        [
          TABLE(
            ["Block", "Recognise by", "Function"],
            ["Voltage divider", "Two resistors in series to GND", "Scale voltage"],
            ["RC low-pass", "Series R, C to GND", "Smooth/filter"],
            ["Non-inverting amp", "Input to +, feedback R network to −", "Gain = 1 + Rf/Rg"],
            ["Inverting amp", "Input via R to −, Rf feedback", "Gain = −Rf/Rin"],
            ["Comparator", "No feedback (or positive feedback)", "Threshold switch"],
            ["Buffer (follower)", "Output tied to −", "Isolation, gain 1"],
          ),
        ],
        {
          about: [
            "Op-amp gain formulas let you predict outputs and check designs. Non-inverting: 1 + Rf/Rg.",
            "Filter cutoff: f = 1 ÷ (2πRC).",
            "Battery monitoring dividers often have a capacitor across the lower resistor to stabilise ADC readings.",
          ],
          steps: [
            "Identify analog block type.",
            "Find component values.",
            "Calculate gain/cutoff/ratio.",
            "Predict output voltages.",
            "Check against ADC limits.",
          ],
          example:
            "A thermocouple-free temperature circuit amplifies a 10 mV/°C sensor by a non-inverting gain of 3 (Rf 20k, Rg 10k) to use more ADC range.",
          mistakes: [
            "Confusing inverting and non-inverting.",
            "Wrong cutoff formula.",
            "Ignoring ADC range.",
          ],
          practice: [
            "Calculate 3 gains.",
            "Compute filter cutoffs.",
            "Identify blocks on a sensor board schematic.",
          ],
        },
        [
          Q(
            "Non-inverting gain formula?",
            ["1 + Rf/Rg", "−Rf/Rin", "Rf × Rg", "R/C"],
            0,
            "Positive gain.",
          ),
          Q(
            "Output tied directly to − input is a…",
            ["Voltage follower (buffer)", "Comparator", "Filter", "Oscillator"],
            0,
            "Unity gain.",
          ),
          Q("RC cutoff formula?", ["1/(2πRC)", "RC", "2πRC", "R/C"], 0, "Low-pass."),
        ],
        calcLab(
          "Analog block calculations.",
          [
            { label: "Non-inverting gain, Rf 20k, Rg 10k", answer: 3, tol: 0, unit: "×" },
            { label: "Inverting gain, Rf 47k, Rin 10k", answer: -4.7, tol: 0.001, unit: "×" },
            { label: "Cutoff with R 1k, C 1 µF (Hz)", answer: 159.15, tol: 0.003, unit: "Hz" },
          ],
          "1 + 2; −47/10; 1/(2π × 1000 × 1e-6).",
        ),
      ),
      L(
        "cd-digital",
        "Digital and communication blocks",
        8,
        "Digital interfaces appear as labelled signal groups with pull-ups and level shifters.",
        [
          UL(
            "I²C: SDA/SCL with pull-up resistors (2.2–10k).",
            "SPI: MOSI, MISO, SCK, CS lines.",
            "UART: TX/RX crossing between devices.",
            "USB: D+/D−, often with ESD protection.",
            "Level shifters (MOSFET-based) between 3.3 V and 5 V.",
            "RS-485 transceivers for long cables.",
          ),
        ],
        {
          about: [
            "BSS138 MOSFET level shifters are common on I²C lines between 5 V and 3.3 V devices.",
            "Series resistors (22–33 Ω) on fast lines reduce ringing.",
            "Check TX/RX naming: some schematics label from the device's perspective, so TX connects to RX.",
          ],
          steps: [
            "Identify bus type.",
            "Find pull-ups.",
            "Check voltage domains.",
            "Find level shifting.",
            "Trace each signal to devices.",
          ],
          example:
            "A sensor board shows I²C with 4.7k pull-ups to 3.3 V and BSS138 shifters to a 5 V display, explaining why both work together.",
          mistakes: ["Missing pull-ups.", "TX/RX naming confusion.", "Ignoring voltage domains."],
          practice: [
            "Find I²C pull-ups on a schematic.",
            "Trace UART TX/RX.",
            "Identify a level shifter.",
          ],
        },
        [
          Q(
            "I²C requires…",
            ["Pull-up resistors", "No resistors", "Inductors", "Crystals"],
            0,
            "Open-drain.",
          ),
          Q(
            "BSS138 circuits are often…",
            ["Level shifters", "Regulators", "Fuses", "Amplifiers"],
            0,
            "3.3/5 V.",
          ),
          Q(
            "RS-485 is used for…",
            ["Long-distance differential communication", "Audio", "Charging", "Display"],
            0,
            "Industrial.",
          ),
        ],
        matchLab(
          "Match signals to the bus.",
          ["I²C", "SPI", "UART"],
          [
            ["SDA, SCL", "I²C"],
            ["MOSI, MISO, SCK, CS", "SPI"],
            ["TX, RX", "UART"],
            ["4.7k pull-ups on two lines", "I²C"],
            ["Chip select per device", "SPI"],
            ["Crossed transmit/receive lines", "UART"],
          ],
          "Signal names reveal the bus.",
        ),
      ),
      L(
        "cd-protection",
        "Protection and filtering parts",
        8,
        "Protection components keep circuits safe from surges, ESD, reverse polarity and noise.",
        [
          UL(
            "Fuses and PTCs on inputs.",
            "Reverse-polarity diode or P-MOSFET.",
            "TVS diodes on power and data lines.",
            "ESD arrays on USB and connectors.",
            "Ferrite beads and LC filters.",
            "MOVs on mains inputs.",
          ),
        ],
        {
          about: [
            "Protection parts usually sit right after connectors, before anything else.",
            "Ferrite beads (FB) look like inductors in schematics and filter high-frequency noise between power domains.",
            "If protection parts are missing in a field device, failures from surges are more likely.",
          ],
          steps: [
            "Check each connector.",
            "List protection parts.",
            "Understand their function.",
            "Check ratings.",
            "Note missing protection.",
          ],
          example:
            "A field sensor design review notes no TVS on the 12 V input. Adding an SMAJ15A prevents failures from inductive spikes on the pump line.",
          mistakes: [
            "Ignoring protection in design reviews.",
            "Wrong TVS voltage rating.",
            "Mistaking ferrite beads for inductors in function.",
          ],
          practice: [
            "Identify protection on a USB schematic.",
            "Choose a TVS rating for a 12 V input.",
            "Review a design for missing protection.",
          ],
        },
        [
          Q(
            "Protection parts are usually placed…",
            ["Near connectors/inputs", "Randomly", "At the MCU only", "Nowhere"],
            0,
            "First defence.",
          ),
          Q(
            "FB designator usually means…",
            ["Ferrite bead", "Fuse box", "Feedback", "Fan"],
            0,
            "Noise filter.",
          ),
          Q(
            "ESD arrays protect…",
            ["Data lines like USB", "Batteries", "Motors", "Speakers"],
            0,
            "Static.",
          ),
        ],
        matchLab(
          "Match protection to threat.",
          ["Fuse/PTC", "TVS/ESD", "Reverse-polarity protection"],
          [
            ["Short circuit draws huge current", "Fuse/PTC"],
            ["Static zap on USB connector", "TVS/ESD"],
            ["Battery connected backwards", "Reverse-polarity protection"],
            ["Overload on 5 V output", "Fuse/PTC"],
            ["Voltage spike from pump switching", "TVS/ESD"],
            ["Swapped DC adapter polarity", "Reverse-polarity protection"],
          ],
          "Overcurrent, spikes, wrong polarity.",
        ),
      ),
      L(
        "cd-datasheet-circuits",
        "Using datasheet application circuits",
        8,
        "Datasheets include typical application circuits that many schematics copy.",
        [
          UL(
            'Find the "Typical Application" section.',
            "Match pin names and component values.",
            "Note recommended capacitor types and placement.",
            "Check layout guidelines.",
            "Adapt values for your voltages.",
            "Compare with the schematic you're reading.",
          ),
        ],
        {
          about: [
            "When a schematic deviates from the datasheet's typical circuit, ask why: it might be a design choice or an error.",
            "Datasheets also show pin functions, timing diagrams and absolute limits that explain schematic choices.",
            "Reference designs from manufacturers (evaluation boards) include full schematics worth studying.",
          ],
          steps: [
            "Open the IC datasheet.",
            "Find typical application.",
            "Compare with schematic.",
            "Note differences.",
            "Check reasons/errors.",
          ],
          example:
            "A student's LM2596 circuit oscillates. Comparing with the datasheet shows the output capacitor is 10 µF instead of the recommended 220 µF.",
          mistakes: [
            "Ignoring recommended values.",
            "Skipping layout notes.",
            "Assuming all deviations are fine.",
          ],
          practice: [
            "Compare a regulator circuit with its datasheet.",
            "Find a manufacturer reference design.",
            "List deviations and reasons.",
          ],
        },
        [
          Q(
            "Typical application circuits come from…",
            ["IC datasheets", "Social media", "Price lists", "Packaging"],
            0,
            "Manufacturer.",
          ),
          Q(
            "Deviation from datasheet values should…",
            ["Be questioned and checked", "Always be ignored", "Be copied blindly", "Be deleted"],
            0,
            "Review.",
          ),
          Q(
            "Evaluation board schematics are…",
            ["Useful reference designs", "Useless", "Secret always", "Only for sales"],
            0,
            "Learning.",
          ),
        ],
        orderLab(
          "Order the datasheet comparison process.",
          [
            "Identify the IC on the schematic",
            "Download the datasheet",
            "Find the typical application circuit",
            "Compare pins and component values",
            "Check layout and capacitor recommendations",
            "Note and investigate differences",
          ],
          "Identify → reference → compare → investigate.",
        ),
      ),
      L(
        "cd-audio-rf",
        "Audio and RF sections",
        7,
        "Audio and radio sections have recognisable patterns.",
        [
          UL(
            "Audio: coupling capacitors, volume pots, amplifier ICs (PAM8403, TPA3116), speaker connectors.",
            "Microphone bias resistor and coupling capacitor.",
            "RF: antenna symbol, matching network (L/C, often marked DNP/0R options), shielding cans.",
            "Modules (ESP32, LoRa) often hide RF inside.",
            "Keep-out notes around antennas.",
            "50 Ω trace notes.",
          ),
        ],
        {
          about: [
            "Coupling capacitors block DC while passing audio signals between stages.",
            "Antenna matching networks are tuned during testing; schematics show placeholders with 0 Ω or DNP.",
            "Layout matters greatly for RF; schematic notes often specify impedance and clearance.",
          ],
          steps: [
            "Identify audio path.",
            "Find coupling capacitors.",
            "Find amplifier IC.",
            "Identify antenna and matching.",
            "Read RF layout notes.",
          ],
          example:
            "A Bluetooth speaker schematic shows the audio path: BT module → coupling caps → PAM8403 → speakers, and a separate antenna with π-matching network.",
          mistakes: [
            "Removing coupling capacitors.",
            "Ignoring RF notes.",
            "Shorting DNP placeholders incorrectly.",
          ],
          practice: [
            "Trace an audio path.",
            "Identify a π-matching network.",
            "Read antenna keep-out notes.",
          ],
        },
        [
          Q(
            "Coupling capacitors…",
            ["Block DC and pass AC signals", "Store power for hours", "Amplify", "Generate RF"],
            0,
            "Signal coupling.",
          ),
          Q(
            "π-matching networks are used for…",
            ["Antenna tuning", "Power regulation", "Audio volume", "Charging"],
            0,
            "RF.",
          ),
          Q(
            "Antenna keep-out notes mean…",
            ["No copper/parts near the antenna", "Keep children out", "Nothing", "Paint area"],
            0,
            "Performance.",
          ),
        ],
        matchLab(
          "Audio or RF section?",
          ["Audio", "RF"],
          [
            ["PAM8403 amplifier IC", "Audio"],
            ["Antenna with π-network", "RF"],
            ["Volume potentiometer", "Audio"],
            ["50 Ω trace note", "RF"],
            ["Speaker connector J4", "Audio"],
            ["Shielding can over a radio chip", "RF"],
          ],
          "Sound vs radio.",
        ),
      ),
    ]),
    chapter("Practice and applications", "advanced", [
      L(
        "cd-wiring",
        "Reading wiring diagrams and installations",
        9,
        "Wiring diagrams show physical connections for installations like solar systems, vehicles and control panels.",
        [
          UL(
            "Terminal numbers and labels.",
            "Wire colours and sizes (mm²/AWG).",
            "Fuses/breakers ratings and positions.",
            "Ground/earth connections.",
            "Cable runs and lengths.",
            "Device front panels and terminal blocks.",
          ),
        ],
        {
          about: [
            "Solar wiring diagram order: panels → combiner/fuses → charge controller (PV terminals) → battery (with fuse) → inverter/loads.",
            "Wire size depends on current and length; diagrams often specify it to limit voltage drop.",
            "Always follow the manufacturer's diagram and local electrical rules; mains sections require qualified electricians.",
          ],
          steps: [
            "Identify devices and terminals.",
            "Note wire sizes and colours.",
            "Find protection devices.",
            "Follow connection order.",
            "Check earthing.",
          ],
          example:
            "Following a wiring diagram, an installer connects the battery to the controller before the panels, as the manual specifies, preventing controller damage.",
          mistakes: ["Wrong connection order.", "Undersized cables.", "Missing fuses."],
          practice: [
            "Read a solar wiring diagram.",
            "List cable sizes and fuses.",
            "Draw a wiring diagram for a small system.",
          ],
        },
        [
          Q(
            "Many charge controllers require connecting first…",
            ["The battery", "The panels", "The loads", "Nothing"],
            0,
            "Manufacturer order.",
          ),
          Q(
            "Wire size depends on…",
            ["Current and length", "Colour", "Brand", "Weather only"],
            0,
            "Voltage drop.",
          ),
          Q(
            "Mains sections should be done by…",
            ["Qualified electricians", "Anyone", "Children", "Nobody"],
            0,
            "Safety.",
          ),
        ],
        orderLab(
          "Order a typical solar installation connection sequence (as many manuals specify).",
          [
            "Mount panels, controller and battery",
            "Connect battery to charge controller (with fuse)",
            "Connect solar panels to controller PV input",
            "Connect loads/inverter to the appropriate output",
            "Verify voltages and polarity",
            "Switch on and check controller display",
          ],
          "Battery first, then panels, then loads.",
        ),
      ),
      L(
        "cd-pcb-reference",
        "Relating schematics to PCBs",
        8,
        "Repair and assembly require moving between schematic and physical board.",
        [
          UL(
            "Silkscreen designators match schematic.",
            "Pin 1 markers match schematic pin numbers.",
            "Test points labelled on both.",
            "Assembly drawings show placement.",
            "Interactive BOM tools highlight parts.",
            "Board revisions must match schematic revisions.",
          ),
        ],
        {
          about: [
            "Interactive HTML BOMs (from KiCad plugins) highlight where each part sits, speeding assembly and repair.",
            "Revision mismatch: a v1.2 board with a v1.0 schematic may have different parts or connections.",
            "Use continuity to confirm unclear traces between schematic and PCB.",
          ],
          steps: [
            "Check board revision.",
            "Find parts by designator.",
            "Match pin 1 and orientation.",
            "Use test points.",
            "Confirm with continuity.",
          ],
          example:
            "A technician locates C47 using an interactive BOM in seconds instead of searching a dense board for 10 minutes.",
          mistakes: [
            "Using wrong revision schematics.",
            "Ignoring pin 1 orientation.",
            "Not confirming traces.",
          ],
          practice: [
            "Find 10 parts on a board from a schematic.",
            "Check board and schematic revisions.",
            "Use continuity to confirm a net.",
          ],
        },
        [
          Q(
            "Silkscreen designators link to…",
            ["Schematic designators", "Price tags", "Software", "Nothing"],
            0,
            "Cross-reference.",
          ),
          Q(
            "Board revision mismatch can cause…",
            ["Wrong troubleshooting conclusions", "Better results", "Nothing", "Faster repair"],
            0,
            "Differences.",
          ),
          Q(
            "Interactive BOMs help…",
            ["Locate parts quickly", "Increase voltage", "Order food", "Nothing"],
            0,
            "Navigation.",
          ),
        ],
        matchLab(
          "Schematic or PCB information?",
          ["Schematic", "PCB"],
          [
            ["Which pins are connected electrically", "Schematic"],
            ["Where C47 physically sits", "PCB"],
            ["Component value 10k", "Schematic"],
            ["Track width and routing", "PCB"],
            ["Net label SDA", "Schematic"],
            ["Mounting holes positions", "PCB"],
          ],
          "Logical vs physical.",
        ),
      ),
      L(
        "cd-annotate",
        "Annotating and redrawing schematics",
        8,
        "Annotating and redrawing turns confusing schematics into clear understanding.",
        [
          UL(
            "Print and highlight power (red), ground (black), signals (blue).",
            "Write expected voltages.",
            "Group into blocks with boxes.",
            "Redraw messy sections cleanly.",
            "Reverse-engineer boards without schematics.",
            "Use KiCad/EasyEDA for clean redraws.",
          ),
        ],
        {
          about: [
            "Reverse engineering: photograph both board sides, trace connections, and draw the schematic block by block. Useful when no documentation exists.",
            "Clean drawing rules: inputs left, outputs right, power top, ground bottom, signal flow left to right.",
            "Annotations become documentation for future repairs and teaching.",
          ],
          steps: [
            "Print schematic.",
            "Colour-code nets.",
            "Box functional blocks.",
            "Write expected values.",
            "Redraw unclear parts.",
          ],
          example:
            "A repair shop reverse-engineers a common Chinese solar controller and draws its schematic. Future repairs of that model take half the time.",
          mistakes: ["Messy redraws.", "No expected values.", "Losing reverse-engineering notes."],
          practice: [
            "Colour-code a schematic.",
            "Redraw a block cleanly.",
            "Reverse-engineer a small board.",
          ],
        },
        [
          Q(
            "Clean schematic convention: signal flows…",
            ["Left to right", "Right to left", "Random", "Bottom to top only"],
            0,
            "Readability.",
          ),
          Q(
            "Reverse engineering creates…",
            ["A schematic from a physical board", "Software", "A new board", "Nothing"],
            0,
            "Documentation.",
          ),
          Q(
            "Colour-coding helps…",
            ["Distinguish power, ground and signals", "Decoration only", "Nothing", "Printing"],
            0,
            "Clarity.",
          ),
        ],
        orderLab(
          "Order the reverse-engineering process.",
          [
            "Photograph both sides of the board",
            "Identify and list components",
            "Trace power and ground",
            "Trace signal connections block by block",
            "Draw the schematic cleanly",
            "Verify with continuity tests",
          ],
          "Capture → identify → trace → draw → verify.",
        ),
      ),
      L(
        "cd-troubleshoot",
        "Using schematics for troubleshooting",
        9,
        "Schematics guide measurements and narrow down faults.",
        [
          UL(
            "Find expected voltages from design.",
            "Choose test points along the path.",
            "Use half-split on the schematic.",
            "Identify components between good and bad points.",
            "Check related parts (cascade failures).",
            "Record readings on the schematic.",
          ),
        ],
        {
          about: [
            "If voltage is correct before a component and wrong after, suspects are that component or loads on the output.",
            "Schematics reveal hidden paths: a shorted capacitor on a rail can pull down the regulator output.",
            "Cascade thinking: a shorted MOSFET may have damaged its gate resistor and driver.",
          ],
          steps: [
            "Define symptom.",
            "Mark expected values.",
            "Measure along path.",
            "Find discrepancy.",
            "Test suspect parts.",
          ],
          example:
            "A 3.3 V rail reads 0.8 V. The schematic shows 8 capacitors and 3 ICs on the rail. Lifting the regulator output pin shows 3.3 V, so the short is on the load side; a thermal test finds a shorted 10 µF cap.",
          mistakes: [
            "Measuring without expected values.",
            "Replacing the regulator when the load is shorted.",
            "Ignoring cascade damage.",
          ],
          practice: [
            "Plan test points for a circuit.",
            "Diagnose a scenario with readings.",
            "Mark readings on a printed schematic.",
          ],
        },
        [
          Q(
            "Correct voltage before, wrong after a component suggests…",
            ["That component or its load", "The input", "Nothing", "Software"],
            0,
            "Localisation.",
          ),
          Q(
            "Rail low but regulator OK when disconnected →",
            ["Short on the load side", "Bad regulator", "Wrong colour", "Nothing"],
            0,
            "Isolation.",
          ),
          Q(
            "Cascade failures mean…",
            ["One failure damages related parts", "Water cascades", "No failures", "Software bugs"],
            0,
            "Check neighbours.",
          ),
        ],
        matchLab(
          "Next step based on the reading.",
          ["Check upstream", "Check this stage", "Check downstream load"],
          [
            ["No voltage at regulator input", "Check upstream"],
            ["Input OK, output 0 V with no load", "Check this stage"],
            ["Output OK unloaded, collapses when connected", "Check downstream load"],
            ["Fuse output dead", "Check upstream"],
            ["Driver input signal OK, gate shows 0 V", "Check this stage"],
            ["MCU rail sags only with sensor connected", "Check downstream load"],
          ],
          "Where the discrepancy appears.",
        ),
      ),
      L(
        "cd-standards",
        "Standards and good schematic practice",
        7,
        "Standards make schematics readable by anyone.",
        [
          UL(
            "IEC 60617 / IEEE 315 symbol standards.",
            "Title block: name, revision, date, author.",
            "Consistent designators and values.",
            "Inputs left, outputs right, power up, ground down.",
            "Net labels instead of long wires.",
            "Notes for assumptions and defaults.",
          ),
        ],
        {
          about: [
            "Version control: every change increments revision with a changelog. Mixing revisions causes manufacturing and repair errors.",
            "Design reviews check symbols, values, ratings, protection and datasheet compliance before PCB layout.",
            "Good schematics are documentation; poor ones cause costly mistakes.",
          ],
          steps: [
            "Use standard symbols.",
            "Fill title blocks.",
            "Organise layout.",
            "Label nets clearly.",
            "Review and version.",
          ],
          example:
            'A startup\'s v2 schematic includes a changelog: "R12 changed 10k → 4.7k for I²C speed". The assembly house fits the right parts first time.',
          mistakes: ["No revision control.", "Inconsistent symbols.", "Missing notes."],
          practice: [
            "Create a title block template.",
            "Review a schematic using a checklist.",
            "Write a changelog.",
          ],
        },
        [
          Q(
            "Title blocks include…",
            ["Name, revision, date, author", "Only logo", "Prices", "Nothing"],
            0,
            "Document control.",
          ),
          Q(
            "Design reviews happen…",
            ["Before PCB layout", "After shipping", "Never", "Only if broken"],
            0,
            "Catch errors early.",
          ),
          Q(
            "Changelog records…",
            ["What changed between revisions", "Weather", "Sales", "Nothing"],
            0,
            "Traceability.",
          ),
        ],
        orderLab(
          "Order a schematic review checklist.",
          [
            "Check title block and revision",
            "Check symbols and designators",
            "Check values and ratings",
            "Check power and protection",
            "Compare with datasheet application circuits",
            "Record findings and update revision",
          ],
          "Document → parts → power → datasheets → record.",
        ),
      ),
      L(
        "cd-tools",
        "Schematic software tools",
        7,
        "Software tools make drawing, sharing and checking schematics easier.",
        [
          TABLE(
            ["Tool", "Notes"],
            ["KiCad", "Free, open-source, professional (schematic + PCB)"],
            ["EasyEDA", "Browser-based, linked to JLCPCB/LCSC parts"],
            ["Fritzing", "Breadboard-style diagrams for beginners"],
            ["Proteus", "Schematic + simulation + PCB"],
            ["LTspice", "Analog simulation schematics"],
            ["Altium/OrCAD", "Commercial professional tools"],
          ),
        ],
        {
          about: [
            "ERC (Electrical Rules Check) finds unconnected pins, conflicting outputs and missing power flags.",
            "Libraries: use verified symbols/footprints; mistakes in symbol pin mapping cause board errors.",
            "Export PDFs for sharing; keep source files under version control (Git).",
          ],
          steps: [
            "Install KiCad or use EasyEDA.",
            "Draw a simple schematic.",
            "Run ERC.",
            "Export PDF.",
            "Store in Git.",
          ],
          example:
            "Running ERC on a student's ESP32 schematic flags a floating EN pin and a missing power flag, fixed before ordering PCBs.",
          mistakes: ["Skipping ERC.", "Unverified library symbols.", "No backups."],
          practice: ["Draw an LED circuit in KiCad.", "Run ERC and fix warnings.", "Export a PDF."],
        },
        [
          Q(
            "ERC checks…",
            ["Electrical rule errors like unconnected pins", "Spelling", "Prices", "Colours"],
            0,
            "Validation.",
          ),
          Q(
            "Free professional schematic/PCB tool?",
            ["KiCad", "Photoshop", "Word", "Excel"],
            0,
            "Open source.",
          ),
          Q(
            "Beginner breadboard-style diagrams?",
            ["Fritzing", "Altium", "LTspice", "Git"],
            0,
            "Pictorial.",
          ),
        ],
        matchLab(
          "Match the tool to its strength.",
          ["KiCad", "LTspice", "Fritzing"],
          [
            ["Professional free PCB design", "KiCad"],
            ["Simulating an analog filter", "LTspice"],
            ["Breadboard picture for a tutorial", "Fritzing"],
            ["Multi-layer board with ERC/DRC", "KiCad"],
            ["Transient analysis of a power supply", "LTspice"],
            ["Beginner-friendly wiring illustration", "Fritzing"],
          ],
          "Design, simulation, illustration.",
        ),
      ),
      L(
        "cd-practice-boards",
        "Practice: reading popular board schematics",
        9,
        "Reading real open-source schematics builds confidence quickly.",
        [
          UL(
            "Arduino Uno R3 (open-source).",
            "ESP32 DevKitC.",
            "Raspberry Pi Pico.",
            "TP4056 charger module.",
            "LM2596 buck module.",
            "Relay module with optocoupler.",
          ),
        ],
        {
          about: [
            "Open-source hardware publishes schematics freely; they're excellent study material with real design choices.",
            "Compare similar boards (Uno vs Nano) to see how designers adapt the same core.",
            "Write a one-page explanation for each board: blocks, rails, key ICs, protection.",
          ],
          steps: [
            "Download the schematic.",
            "Identify blocks.",
            "List rails and ICs.",
            "Find protection.",
            "Write a summary.",
          ],
          example:
            "After studying 5 open-source schematics, a student confidently explains an unfamiliar industrial sensor board in an internship interview.",
          mistakes: ["Only studying theory.", "Skipping datasheets.", "Not writing summaries."],
          practice: [
            "Summarise the Uno schematic.",
            "Compare ESP32 DevKitC and NodeMCU.",
            "Explain a TP4056 module.",
          ],
        },
        [
          Q(
            "Best free study material?",
            ["Open-source hardware schematics", "Random photos", "Nothing", "Ads"],
            0,
            "Real designs.",
          ),
          Q(
            "TP4056 module function?",
            ["Li-ion charging", "Audio amp", "Motor driver", "Display"],
            0,
            "Charger.",
          ),
          Q(
            "Summaries should cover…",
            ["Blocks, rails, key ICs, protection", "Only colours", "Prices", "Nothing"],
            0,
            "Understanding.",
          ),
        ],
        orderLab(
          "Order the blocks of an Arduino Uno power path.",
          [
            "DC jack or USB input",
            "Reverse-polarity protection",
            "5 V regulator (from DC jack)",
            "Automatic USB/DC power selection",
            "5 V rail to ATmega328P and headers",
            "3.3 V regulator for the 3V3 pin",
          ],
          "Input → protect → regulate → select → distribute.",
        ),
      ),
      L(
        "cd-block",
        "Drawing block diagrams",
        7,
        "Block diagrams explain systems quickly to teammates, lecturers, clients and investors.",
        [
          UL(
            "One box per function (Power, MCU, Sensors, Radio, Outputs).",
            "Arrows show signal/power direction.",
            "Label interfaces (I²C, UART, 12 V, 3.3 V).",
            "Group by subsystem.",
            "Keep it to one page.",
            "Use consistent shapes and colours.",
          ),
        ],
        {
          about: [
            "Block diagrams come before schematics in design and after them in documentation.",
            "Different audiences need different detail: investors want function; engineers want interfaces and voltages.",
            "Tools: draw.io (diagrams.net), Whiteboards, PowerPoint, or KiCad hierarchical sheets.",
          ],
          steps: [
            "List system functions.",
            "Draw boxes.",
            "Add arrows and labels.",
            "Group subsystems.",
            "Review for clarity.",
          ],
          example:
            "A student's final-year presentation starts with a block diagram of her solar prediction system: sensors → ESP32 → Wi-Fi → cloud model → dashboard. The panel understands the project in 30 seconds.",
          mistakes: ["Too much detail.", "No labels on arrows.", "Inconsistent symbols."],
          practice: [
            "Draw a block diagram of your project.",
            "Make two versions for different audiences.",
            "Use draw.io to create a clean diagram.",
          ],
        },
        [
          Q(
            "Arrows in block diagrams show…",
            ["Signal or power direction", "Decoration", "Wire colour", "Nothing"],
            0,
            "Flow.",
          ),
          Q(
            "Block diagrams should usually fit…",
            ["One page", "Ten pages", "Nowhere", "A PCB"],
            0,
            "Overview.",
          ),
          Q(
            "Investors need…",
            ["Function-level detail", "Every resistor", "Gerber files", "Code"],
            0,
            "Audience.",
          ),
        ],
        orderLab(
          "Order the blocks of a solar-powered IoT sensor (power flow then signal flow).",
          [
            "Solar panel",
            "Charge controller",
            "Battery",
            "Voltage regulator",
            "Microcontroller reading sensors",
            "Radio sending data to the cloud",
          ],
          "Energy in → regulated → processing → communication.",
        ),
      ),
      L(
        "cd-capstone",
        "Capstone: explain a complete schematic",
        10,
        "Demonstrate full understanding by explaining a real schematic end to end.",
        [
          UL(
            "Choose a moderately complex schematic (e.g. ESP32 relay board, solar controller).",
            "Block diagram.",
            "Power tree with voltages.",
            "Key ICs and their roles.",
            "Signal paths for main functions.",
            "Protection, test points and possible failure points.",
          ),
        ],
        {
          about: [
            "A power tree shows how each rail is generated and which blocks use it, with current estimates.",
            "Explaining failure points shows practical understanding valued in repair and design roles.",
            "Present as a short report or video walkthrough for your portfolio.",
          ],
          steps: [
            "Select schematic.",
            "Draw block diagram.",
            "Create power tree.",
            "Explain functions and signals.",
            "List failure points and tests.",
          ],
          example:
            "A student's 3-page report on a solar charge controller schematic (blocks, power tree, MOSFET switching, protection, test points) impresses an employer during an interview.",
          mistakes: [
            "Listing parts without explaining function.",
            "No power tree.",
            "No failure analysis.",
          ],
          practice: [
            "Write the report.",
            "Record a 5-minute walkthrough.",
            "Get feedback from a lecturer.",
          ],
        },
        [
          Q(
            "A power tree shows…",
            ["How each rail is generated and used", "Plant growth", "Pricing", "Nothing"],
            0,
            "Power overview.",
          ),
          Q(
            "Failure point analysis shows…",
            ["Practical understanding", "Nothing", "Bad design only", "Colours"],
            0,
            "Value.",
          ),
          Q(
            "Good portfolio format?",
            ["Report or video walkthrough", "Only a photo", "Nothing", "Random notes"],
            0,
            "Evidence.",
          ),
        ],
        orderLab(
          "Order your capstone report.",
          [
            "Overview and block diagram",
            "Power tree with voltages",
            "Key ICs and their roles",
            "Main signal paths",
            "Protection and test points",
            "Likely failure points and tests",
          ],
          "Overview → power → brains → signals → protection → failures.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "Two wires cross with no dot. They are…",
      ["Not connected", "Connected", "Shorted", "Grounded"],
      0,
      "Convention.",
    ),
    Q(
      "Two pins labelled SCL on different parts of a sheet are…",
      ["Connected", "Not connected", "Errors", "Power"],
      0,
      "Net labels.",
    ),
    Q("4k7 on a schematic is…", ["4.7 kΩ", "47 kΩ", "470 Ω", "4.7 Ω"], 0, "Notation."),
    Q("R005 is…", ["5 mΩ shunt", "5 Ω", "500 Ω", "5 kΩ"], 0, "Milliohms."),
    Q("NPN emitter arrow points…", ["Outward", "Inward", "Up", "Nowhere"], 0, "Not Pointing iN."),
    Q(
      "Designator K2 refers to…",
      ["A relay", "A capacitor", "A crystal", "A connector"],
      0,
      "K = relay.",
    ),
    Q(
      "Buck converter Vout with Vref 0.8 V, R1 31.6k, R2 10k?",
      ["~3.3 V", "~5 V", "~0.8 V", "~12 V"],
      0,
      "0.8 × 4.16.",
    ),
    Q("Non-inverting op-amp with Rf 20k, Rg 10k has gain…", ["3", "2", "−2", "0.5"], 0, "1 + 2."),
    Q(
      "Rail OK when regulator is disconnected from load but low when connected →",
      ["Load-side short", "Bad regulator", "Bad input", "Software"],
      0,
      "Isolation.",
    ),
    Q(
      "Protection parts are usually placed…",
      ["Right after connectors", "At random", "Inside the MCU", "Nowhere"],
      0,
      "First defence.",
    ),
    Q(
      "Wiring diagrams are mainly for…",
      ["Physical installation", "Signal analysis", "PCB routing", "Simulation"],
      0,
      "Installers.",
    ),
    Q(
      "Before PCB layout you should run…",
      ["ERC and a design review", "Nothing", "Only spell check", "Price check"],
      0,
      "Validation.",
    ),
  ],
};
