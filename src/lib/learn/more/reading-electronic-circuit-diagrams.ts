import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "cd-types": M(
    "Different diagrams serve different purposes: block diagrams show functions and signal flow; schematics show electrical connections with symbols; wiring diagrams show physical wires, colours and terminals; PCB layouts show physical placement and copper; pictorial diagrams look like real parts for beginners. Professionals switch between them during design and repair.",
    "Repairing a solar inverter, a technician uses the block diagram to find the faulty section, the schematic for component details and the wiring diagram to reconnect cables.",
    [
      ["Block diagram", "Functional overview using boxes"],
      ["Schematic", "Electrical connection diagram with symbols"],
      ["Wiring diagram", "Physical wiring layout"],
    ],
    "Start with the block diagram to understand the big picture before reading details.",
  ),
  "cd-symbols-passive": M(
    "Passive symbols: resistor (zigzag in US/ANSI style or rectangle in IEC style), variable resistor (arrow through), potentiometer (arrow pointing to body), capacitor (two parallel lines), polarised capacitor (one curved line or + sign), inductor (series of loops or filled rectangle), transformer (two coils with core lines), fuse and crystal. Values are written next to symbols.",
    "A schematic from Europe shows rectangles for resistors while an American one shows zigzags; both mean the same component.",
    [
      ["IEC style", "International symbol standard"],
      ["ANSI style", "American symbol standard"],
      ["Polarised", "Has a defined positive and negative"],
    ],
    "Learn both IEC and ANSI symbols; you will meet both.",
  ),
  "cd-symbols-semi": M(
    "Semiconductor symbols: diode (triangle pointing to a bar, cathode), LED (diode with arrows outward), photodiode (arrows inward), Zener (bent bar), Schottky (S-shaped bar), BJT (NPN arrow pointing out of emitter, PNP pointing in), MOSFET (gate separated by a gap; N-channel arrow pointing in), op-amp (triangle with + and − inputs) and logic gates.",
    "Remember 'NPN: Not Pointing iN' to recognise the arrow direction on NPN transistors.",
    [
      ["Cathode", "Diode terminal marked by the bar"],
      ["Emitter arrow", "Shows BJT type and current direction"],
      ["Op-amp", "Amplifier symbol with two inputs"],
    ],
    "The arrow in semiconductor symbols shows conventional current direction.",
  ),
  "cd-symbols-other": M(
    "Other symbols: battery (long line +, short line −), DC source, AC source (circle with sine), ground (signal, chassis and earth variants), power rails (VCC, VDD, +5V labels), switches (SPST, SPDT, push buttons), relays (coil and contacts), connectors, lamps, motors, speakers and test points.",
    "A schematic shows ground symbols scattered everywhere; all of them connect together even though no lines are drawn.",
    [
      ["Ground symbol", "Common 0 V reference"],
      ["SPDT", "Single pole, double throw switch"],
      ["Power flag", "Label representing a supply rail"],
    ],
    "Different ground symbols may mean separate grounds (analogue, digital, earth); check notes.",
  ),
  "cd-nets": M(
    "A net is a set of connected points. Junctions are shown with dots; crossing lines without dots are not connected (in modern practice). Net labels with the same name connect points without drawing wires, keeping complex schematics tidy. Buses group related signals. Off-page connectors link sheets.",
    "A microcontroller pin labelled 'SDA' connects to a sensor elsewhere labelled 'SDA', even though no line joins them.",
    [
      ["Net", "Electrically connected group of points"],
      ["Junction dot", "Shows wires are connected"],
      ["Net label", "Name connecting points without wires"],
    ],
    "When tracing, follow net labels with highlight tools in schematic software.",
  ),
  "cd-designators": M(
    "Reference designators uniquely identify parts: R1, C3, U2, Q4, D5, J1, SW1, F1, L1, Y1. Values and ratings (10k, 100nF/50V, 1N4007) appear nearby. A bill of materials (BOM) lists designators with part numbers. Designators link schematic, PCB silkscreen and BOM.",
    "A technician finds C12 burnt on the board, looks up C12 in the schematic and BOM, and orders the correct 470 µF 25 V replacement.",
    [
      ["Reference designator", "Unique part label like R12"],
      ["BOM", "Bill of materials"],
      ["Rating", "Maximum voltage, current or power"],
    ],
    "Designators help communication: say 'replace Q3', not 'the transistor near the corner'.",
  ),
  "cd-reading-method": M(
    "A reliable method: identify inputs, outputs and power; find the power supply section and rails; locate the main IC or controller; divide the schematic into functional blocks; follow signal flow from input to output; read component values and notes; and summarise each block's purpose in words.",
    "Reading an amplifier schematic block by block (power supply, input stage, gain stage, output stage) makes a confusing page understandable.",
    [
      ["Signal flow", "Path signals take through a circuit"],
      ["Functional block", "Group of parts performing a function"],
      ["Power rail", "Supply line such as +12 V"],
    ],
    "Use coloured highlighters for power, ground and signals on printed schematics.",
  ),
  "cd-units": M(
    "Schematics use SI prefixes: p (10⁻¹²), n (10⁻⁹), µ or u (10⁻⁶), m (10⁻³), k (10³), M (10⁶). Values may use the RKM code where the prefix replaces the decimal point: 4k7 = 4.7 kΩ, 2R2 = 2.2 Ω, 1n5 = 1.5 nF. Capacitor codes like 104 = 100,000 pF = 100 nF also appear.",
    "'4u7' on a schematic means 4.7 µF; 'u' replaces µ when special characters are unavailable.",
    [
      ["SI prefix", "Multiplier like k or m"],
      ["RKM code", "Value notation like 4k7"],
      ["pF / nF / µF", "Capacitance units"],
    ],
    "Writing 4k7 instead of 4.7k avoids mistakes when decimal points fade or blur.",
  ),
  "cd-power-blocks": M(
    "Power supply blocks include input protection (fuse, reverse polarity diode or MOSFET, TVS), rectifiers and filter capacitors, linear regulators (78xx, AMS1117), switching regulators (buck/boost with inductor, diode and capacitors), battery chargers and power indicators. Recognising them quickly helps trace power problems.",
    "A board's 12 V input goes through a fuse, a diode and a buck converter IC with an inductor, producing 5 V, then an AMS1117 produces 3.3 V.",
    [
      ["Buck converter", "Step-down switching regulator"],
      ["Reverse polarity protection", "Prevents damage from swapped wires"],
      ["Filter capacitor", "Smooths voltage"],
    ],
    "Mark each rail voltage on the schematic when troubleshooting power.",
  ),
  "cd-mcu-blocks": M(
    "Microcontroller sections include power pins with decoupling capacitors, clock (crystal and load capacitors), reset circuit (pull-up and button), programming header, boot configuration pins and I/O connections to peripherals. Datasheet reference designs show the minimum required circuit.",
    "An ATmega328P schematic shows a 16 MHz crystal with two 22 pF capacitors, a 10 kΩ reset pull-up and 100 nF decoupling on VCC.",
    [
      ["Decoupling", "Capacitors near IC power pins"],
      ["Reset circuit", "Components controlling chip reset"],
      ["Programming header", "Connector for uploading firmware"],
    ],
    "Missing decoupling capacitors cause many unstable microcontroller designs.",
  ),
  "cd-drivers": M(
    "Driver circuits let low-power signals control loads: transistor switches with base resistors, MOSFET switches with gate resistors and pull-downs, relay drivers with flyback diodes, H-bridges for motors, LED drivers and optocouplers for isolation. Look for the load, the switching device and protection parts.",
    "A schematic shows an Arduino pin → 1 kΩ → NPN base, collector to relay coil with a diode across it: a classic relay driver.",
    [
      ["Low-side switch", "Switch between load and ground"],
      ["Gate resistor", "Limits MOSFET gate current"],
      ["Optocoupler", "Isolating switch using light"],
    ],
    "Check the flyback diode orientation: cathode towards the positive supply.",
  ),
  "cd-analog": M(
    "Analogue blocks: voltage dividers (sensor scaling), RC filters (low-pass, high-pass), op-amp configurations (inverting, non-inverting, buffer, comparator, integrator), reference voltages and bias networks. Recognising these patterns lets you predict behaviour with simple formulas.",
    "A non-inverting op-amp with Rf = 10 kΩ and Rg = 1 kΩ has gain 1 + 10/1 = 11, amplifying a small sensor signal.",
    [
      ["Gain", "Amplification factor"],
      ["Low-pass filter", "Passes low frequencies"],
      ["Buffer", "Op-amp with gain 1 isolating stages"],
    ],
    "Learn five op-amp circuits; they cover most schematics you will meet.",
  ),
  "cd-digital": M(
    "Digital and communication blocks: logic gates, flip-flops, counters, shift registers, level shifters, and buses (I2C with pull-ups on SDA/SCL, SPI with MOSI/MISO/SCK/CS, UART TX/RX, USB D+/D−, CAN, RS-485). Bus pull-ups, termination resistors and level conversion are details to check.",
    "An I2C bus on a schematic has 4.7 kΩ pull-ups to 3.3 V on SDA and SCL, shared by three sensors.",
    [
      ["Shift register", "Converts serial data to parallel outputs"],
      ["Level shifter", "Translates logic voltages"],
      ["Termination resistor", "Prevents signal reflections on buses"],
    ],
    "Check that TX connects to RX between devices on UART schematics.",
  ),
  "cd-protection": M(
    "Protection and filtering components include fuses, PTCs, TVS diodes and MOVs (surges), ESD diodes on connectors, ferrite beads and common-mode chokes (EMI filtering), RC snubbers and bulk/decoupling capacitors. They often look unimportant but determine reliability in the field.",
    "A USB connector on a schematic has a TVS array next to it, protecting data lines from static discharge.",
    [
      ["TVS diode", "Clamps voltage spikes"],
      ["Ferrite bead", "Suppresses high-frequency noise"],
      ["Snubber", "Network suppressing switching spikes"],
    ],
    "Never remove protection parts during repair 'because it works without them'.",
  ),
  "cd-datasheet-circuits": M(
    "Datasheets include typical application circuits showing recommended components, values and layout notes. Designers adapt these rather than inventing from scratch. Read conditions, tables for component selection and layout guidelines, especially for switching regulators and RF parts.",
    "A designer copies the LM2596 datasheet buck circuit, selecting inductor and capacitor values from its table for 5 V at 2 A.",
    [
      ["Application circuit", "Recommended example circuit in a datasheet"],
      ["Layout guideline", "PCB placement recommendations"],
      ["Typical value", "Normal expected component value"],
    ],
    "Follow datasheet layout advice for switching regulators; bad layout causes noise and instability.",
  ),
  "cd-audio-rf": M(
    "Audio sections include microphone preamps, tone controls, amplifier ICs (e.g. PAM8403, TDA series) and output stages with speakers. RF sections include antennas, matching networks (small inductors and capacitors), filters, oscillators and RF modules. RF details are sensitive to layout and component values.",
    "An FM radio schematic shows an antenna, tuned LC circuit, receiver IC and audio amplifier driving a speaker.",
    [
      ["Preamp", "Amplifier boosting weak signals"],
      ["Matching network", "Components matching impedance"],
      ["Antenna", "Converts electrical signals to radio waves"],
    ],
    "Do not substitute RF component values casually; small changes affect performance.",
  ),
  "cd-wiring": M(
    "Wiring diagrams show physical connections between devices: wire colours, terminal numbers, cable sizes, connectors and routing. Used in vehicles, solar installations, control panels and building wiring. Single-line diagrams simplify power systems. Always follow local wiring standards and safety rules.",
    "A solar installer follows a wiring diagram showing panel strings, combiner box, charge controller, battery fuse and inverter connections with cable sizes.",
    [
      ["Single-line diagram", "Simplified power system diagram"],
      ["Terminal block", "Connection point for wires"],
      ["Cable size", "Conductor cross-section, e.g. 6 mm²"],
    ],
    "Label wires during installation to match the diagram for future maintenance.",
  ),
  "cd-pcb-reference": M(
    "Relating schematics to PCBs uses designators printed on the silkscreen, component outlines and pin markings. Continuity tracing confirms connections. Test points and vias help locate nets. Some boards lack silkscreen, requiring careful tracing from known components.",
    "Using the silkscreen 'U3' and the schematic, a technician finds the 3.3 V regulator and measures its output.",
    [
      ["Silkscreen", "Printed markings on PCB"],
      ["Via", "Hole connecting PCB layers"],
      ["Test point", "Pad for measurements"],
    ],
    "Use a phone photo with zoom to read tiny silkscreen labels.",
  ),
  "cd-annotate": M(
    "Annotating schematics adds measured voltages, notes, highlighted signal paths and corrections. Redrawing messy or reverse-engineered circuits clearly (left-to-right signal flow, power at top, ground at bottom) improves understanding and documentation.",
    "A student redraws a confusing alarm circuit with inputs on the left and outputs on the right, finally understanding how it works.",
    [
      ["Annotation", "Notes added to a diagram"],
      ["Reverse engineering", "Deriving a schematic from hardware"],
      ["Signal flow convention", "Inputs left, outputs right"],
    ],
    "Redrawing a schematic in your own style is one of the best ways to understand it.",
  ),
  "cd-troubleshoot": M(
    "Schematics guide troubleshooting: identify expected voltages, trace signal paths, isolate sections, find test points and determine which components could cause the symptom. Combine with voltage mapping and half-split testing for efficient diagnosis.",
    "A dead LED driver: the schematic shows the input fuse, rectifier and controller IC; measurements confirm the fuse is open and the rectifier shorted.",
    [
      ["Expected voltage", "Value predicted from the schematic"],
      ["Isolation", "Separating sections to test"],
      ["Symptom analysis", "Linking symptoms to circuit sections"],
    ],
    "Write expected voltages on the schematic before measuring.",
  ),
  "cd-standards": M(
    "Good schematic practice: consistent symbols (IEC or ANSI), inputs left and outputs right, power at the top and ground at the bottom, clear net labels, junction dots, no four-way junctions, readable values, title block with revision and date, and notes for special requirements.",
    "A design reviewer rejects a schematic with crossing wires and unlabelled nets; the redrawn version is easy to review and manufacture.",
    [
      ["Title block", "Box with project name, revision, author"],
      ["Revision", "Version of a document"],
      ["Four-way junction", "Avoided because dots may be unclear"],
    ],
    "Include revision numbers; confusion between versions causes costly mistakes.",
  ),
  "cd-tools": M(
    "Schematic tools include KiCad (free, professional), EasyEDA (web-based, linked to manufacturing), Altium (industry), Proteus (simulation and PCB), LTspice (simulation) and Fritzing (beginner, breadboard view). Features include symbol libraries, net labels, electrical rule checks (ERC) and BOM export.",
    "A student draws a project in KiCad, runs ERC to catch an unconnected pin and exports a BOM for purchasing.",
    [
      ["ERC", "Electrical rule check"],
      ["Symbol library", "Collection of component symbols"],
      ["Netlist", "List of connections exported from a schematic"],
    ],
    "Run ERC before PCB layout; it catches mistakes early.",
  ),
  "cd-practice-boards": M(
    "Practising with popular board schematics (Arduino Uno, ESP32 DevKit, power modules, sensor breakouts) builds reading skills: find the regulator, USB-serial chip, auto-reset circuit, LEDs and headers. These open-source schematics are available online.",
    "Reading the Arduino Uno schematic, a student discovers why the board resets when Serial Monitor opens: DTR through a 100 nF capacitor to reset.",
    [
      ["Open hardware", "Hardware with published design files"],
      ["Auto-reset", "Circuit resetting MCU for uploads"],
      ["USB-serial", "Chip converting USB to UART"],
    ],
    "Compare the schematic with the real board side by side.",
  ),
  "cd-block": M(
    "Block diagrams simplify systems into functional blocks with arrows showing power, signal and data flow. They help planning, explaining designs to non-engineers and troubleshooting. Good block diagrams have clear labels, consistent arrow styles and the right level of detail for the audience.",
    "A team presents a smart meter as blocks: power supply, sensor, microcontroller, display, communication and cloud, before showing detailed schematics.",
    [
      ["Block", "Box representing a function"],
      ["Data flow", "Direction information moves"],
      ["Abstraction", "Hiding detail to show structure"],
    ],
    "Start designs with a block diagram, then detail each block.",
  ),
  "cd-capstone": M(
    "Explaining a complete schematic demonstrates understanding: describe the system's purpose, power path, each functional block, signal flow, key components and protection, and how you would test it. Clear explanations are valuable in interviews, reports and teamwork.",
    "A student explains a solar charge controller schematic block by block to an interview panel and is hired as a technician.",
    [
      ["Functional explanation", "Describing what each part does"],
      ["Power path", "How energy flows through a circuit"],
      ["Test plan", "How to verify each block"],
    ],
    "Practise explaining schematics aloud to someone else.",
  ),
};
