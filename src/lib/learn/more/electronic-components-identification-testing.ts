import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "ct-overview": M(
    "Identifying components on a board starts with reference designators printed on the silkscreen: R (resistor), C (capacitor), L (inductor), D (diode), LED, Q (transistor), U or IC (integrated circuit), F (fuse), K or RL (relay), J or CN (connector), Y or X (crystal), SW (switch), T (transformer). Shape, package, markings and surrounding circuitry then confirm the part's identity.",
    "A technician repairing a TV power board finds 'F1', 'BD1' (bridge rectifier), 'Q1' (MOSFET) and 'U1' (PWM controller), mapping the power section in minutes.",
    [
      ["Reference designator", "Label like R12 identifying a part"],
      ["Package", "Physical form of a component, e.g. TO-220"],
      ["Silkscreen", "Printed text and outlines on a PCB"],
    ],
    "Photograph both sides of a board before removing any components.",
  ),
  "ct-resistor-codes": M(
    "Four-band resistors: two digits, multiplier, tolerance. Five-band: three digits, multiplier, tolerance (precision resistors). Colours 0–9: black, brown, red, orange, yellow, green, blue, violet, grey, white; gold and silver as multipliers mean ×0.1 and ×0.01, and as tolerance ±5% and ±10%. Read from the end opposite the tolerance band, and verify with a meter when unsure.",
    "Brown-black-black-red-brown on a five-band resistor means 1-0-0 × 100 = 10 kΩ ±1%.",
    [
      ["Multiplier band", "Band giving the power of ten"],
      ["Tolerance band", "Band showing allowed variation"],
      ["E-series", "Standard sets of resistor values"],
    ],
    "Faded or burnt bands are unreliable; measure the resistor or check the schematic.",
  ),
  "ct-smd-resistors": M(
    "SMD resistors use numeric codes: three-digit (103 = 10 × 10³ = 10 kΩ), four-digit (1002 = 100 × 10² = 10 kΩ), R for decimal point (4R7 = 4.7 Ω) and EIA-96 codes for 1% resistors (01C = 10 kΩ, using a lookup table). Very small sizes (0402) often have no markings, so measure them. Zero-ohm resistors ('0') act as jumpers.",
    "A '331' resistor on a phone charger board is 330 Ω; a '0' resistor is a jumper link, not a fault.",
    [
      ["SMD code", "Numeric marking on surface-mount resistors"],
      ["EIA-96", "Code system for 1% SMD resistors"],
      ["Zero-ohm resistor", "Jumper in resistor package"],
    ],
    "Measure in-circuit SMD resistors cautiously; parallel paths can change readings.",
  ),
  "ct-capacitor-types": M(
    "Capacitor types: ceramic (small values, non-polarised, codes like 104 = 100 nF), electrolytic (large values, polarised, stripe marks negative), tantalum (polarised, stripe often marks positive), film (stable, audio and AC), and supercapacitors (very large values). Key ratings: capacitance, voltage, tolerance, temperature and ESR. Always replace with equal or higher voltage rating.",
    "A '474' ceramic capacitor is 470 nF; a 1,000 µF 16 V electrolytic with a negative stripe filters a 12 V supply.",
    [
      ["Electrolytic", "Polarised capacitor with large capacitance"],
      ["Ceramic code", "Three-digit code in pF, e.g. 104 = 100 nF"],
      ["Voltage rating", "Maximum safe voltage"],
    ],
    "Tantalum capacitors fail dramatically if reversed; check polarity twice.",
  ),
  "ct-capacitor-testing": M(
    "Testing capacitors: visual inspection (bulging, leaking, burn marks), capacitance measurement out of circuit, ESR measurement (best indicator for electrolytics in power supplies), and checking for shorts with resistance mode. Discharge capacitors before testing. Values within tolerance but high ESR still cause faults in switching supplies.",
    "A monitor flickers. Capacitors look fine and measure correct capacitance, but an ESR meter shows high ESR; replacing them fixes the flicker.",
    [
      ["ESR", "Equivalent series resistance"],
      ["Bulging", "Swollen capacitor top indicating failure"],
      ["Discharge", "Safely removing stored energy"],
    ],
    "Large power supply capacitors can hold dangerous charge; discharge with a resistor, not a screwdriver.",
  ),
  "ct-inductors": M(
    "Inductors appear as coils, chokes, ferrite beads or SMD blocks; values in µH or mH with codes similar to resistors. Transformers have multiple windings; measure winding resistance to check continuity (primary usually higher resistance than secondary on step-down transformers). Common-mode chokes filter noise on power lines. Open windings show OL; shorted turns need specialised testing.",
    "A wall adapter's transformer primary reads OL. The open winding explains why the adapter is dead.",
    [
      ["Choke", "Inductor blocking high-frequency noise"],
      ["Winding", "Coil of wire in an inductor or transformer"],
      ["Ferrite bead", "Small component suppressing noise"],
    ],
    "Never measure transformer windings while connected to mains.",
  ),
  "ct-fuses": M(
    "Protection parts include glass and ceramic fuses (fast or slow-blow), SMD fuses, PTC resettable fuses (increase resistance when hot), MOVs (absorb surges), TVS diodes (clamp transients) and thermal fuses (open at set temperature). Fuses test with continuity; a blown fuse usually indicates another fault, so find the cause before replacing.",
    "A power supply fuse is blown and blackened. Before replacing it, the technician finds a shorted bridge rectifier; otherwise the new fuse would blow immediately.",
    [
      ["Slow-blow fuse", "Fuse tolerating brief current surges"],
      ["PTC", "Resettable fuse"],
      ["MOV", "Metal oxide varistor for surge protection"],
    ],
    "A violently blown fuse (blackened) suggests a short; a gently broken wire suggests overload.",
  ),
  "ct-variable": M(
    "Passive variable components include potentiometers, trimmers (small adjustable resistors), LDRs (light), thermistors (NTC resistance falls with heat; PTC rises), and force or flex sensors. Codes on trimmers like 103 mean 10 kΩ. Test by measuring resistance while varying the input (turning, light, heat).",
    "A temperature controller reads incorrectly. Measuring its NTC thermistor shows an open circuit; replacing the 10 kΩ NTC restores accurate readings.",
    [
      ["Trimmer", "Small adjustable resistor set during calibration"],
      ["NTC thermistor", "Resistance decreases with temperature"],
      ["LDR", "Light-dependent resistor"],
    ],
    "Mark trimmer positions before adjusting so you can return to the original setting.",
  ),
  "ct-diodes": M(
    "Diode types: rectifier (1N4007), signal (1N4148), Schottky (low drop, 1N5819), Zener (voltage reference), TVS (protection) and bridge rectifiers (four diodes in one package). The band marks the cathode. Diode mode shows forward voltage (0.5–0.7 V silicon, 0.2–0.4 V Schottky); reverse shows OL. A shorted diode reads near zero both ways.",
    "A laptop charger's output Schottky diode reads 0.000 V in both directions, revealing the short causing the charger to shut down.",
    [
      ["Rectifier diode", "Converts AC to DC"],
      ["Schottky diode", "Low forward voltage diode"],
      ["Zener diode", "Diode regulating voltage in reverse"],
    ],
    "Test Zener voltages with a supply and series resistor; a meter's diode mode cannot show breakdown voltage.",
  ),
  "ct-leds": M(
    "Optoelectronic components include LEDs (various colours and Vf), IR LEDs (invisible; view through a phone camera), photodiodes, phototransistors and optocouplers (LED and phototransistor in one package for isolation, e.g. PC817 in power supplies). Test LEDs with diode mode; IR LEDs can be checked with a phone camera while a remote button is pressed.",
    "A TV remote seems dead. Viewing its IR LED through a phone camera shows no flashing, so the technician checks the remote's battery contacts and finds corrosion.",
    [
      ["Optocoupler", "Device isolating circuits using light"],
      ["IR LED", "Infrared light-emitting diode"],
      ["Phototransistor", "Transistor controlled by light"],
    ],
    "Optocouplers fail in switch-mode supplies; check both the LED side and transistor side.",
  ),
  "ct-bjt": M(
    "BJTs are NPN or PNP with base, collector and emitter. Common packages: TO-92 (2N2222, BC547), TO-220 (TIP120). Pinouts vary, so check datasheets. Diode-test the base–emitter and base–collector junctions: NPN shows ~0.6–0.7 V with red on base; PNP with black on base. Collector–emitter should be OL both ways. Some meters have hFE sockets.",
    "A BC547 shows 0.000 V between collector and emitter, a shorted transistor that explains a relay stuck on.",
    [
      ["NPN / PNP", "Two BJT types with opposite polarities"],
      ["hFE", "Current gain of a BJT"],
      ["Pinout", "Order of transistor leads"],
    ],
    "Never assume EBC or CBE order; look up the specific part number.",
  ),
  "ct-mosfet": M(
    "MOSFETs (gate, drain, source) are N-channel or P-channel, often in TO-220, TO-252 (DPAK) or SOIC packages, e.g. IRFZ44N or AO3400. Body diodes conduct from source to drain in N-channel devices. Testing: diode mode source–drain shows ~0.5 V one way; charging the gate turns it on (low drain–source reading), and discharging turns it off. Short gate to source after testing.",
    "A motor controller's MOSFET reads 0 Ω drain–source regardless of gate charge, indicating a shorted MOSFET.",
    [
      ["Gate", "Control terminal of a MOSFET"],
      ["Body diode", "Internal diode across drain and source"],
      ["Logic-level MOSFET", "Fully turns on at 5 V or 3.3 V gate voltage"],
    ],
    "MOSFETs are ESD-sensitive; handle them with grounded tools.",
  ),
  "ct-regulators": M(
    "Voltage regulators include linear types (78xx fixed, LM317 adjustable, AMS1117 LDO) and switching ICs (buck, boost controllers). Identify by part number and pins (input, ground/adjust, output). Test by measuring input and output voltage under load; check for excessive heat. Missing or failed capacitors around regulators can cause oscillation.",
    "A board gets 12 V input but no 5 V output. The 7805 is cold and input present, so the regulator is replaced and the board works.",
    [
      ["LDO", "Low-dropout regulator"],
      ["Adjust pin", "Pin setting output voltage on adjustable regulators"],
      ["Buck regulator", "Step-down switching regulator"],
    ],
    "Measure from regulator output to ground under normal load, not just without load.",
  ),
  "ct-ics": M(
    "ICs are identified by part numbers printed on the package; manufacturer logos, date codes and suffixes indicate variants. Search datasheets for pinout, function, voltage range and application circuits. Pin 1 is marked by a dot, notch or bevel. Count pins counterclockwise from pin 1 viewed from the top.",
    "An unknown 8-pin chip marked 'NE555P' is a 555 timer; its datasheet shows pin 3 output, guiding further testing.",
    [
      ["Part number", "Code identifying a specific IC"],
      ["Date code", "Manufacturing date marking"],
      ["Pin 1 marker", "Dot or notch identifying pin 1"],
    ],
    "Search part numbers with 'datasheet pdf' and prefer manufacturer websites.",
  ),
  "ct-crystals": M(
    "Crystals and oscillators provide accurate timing: crystals (two pins, marked with frequency like 16.000 MHz) need external capacitors; oscillators (four pins) produce a ready clock signal; ceramic resonators are cheaper and less accurate. RTC crystals run at 32.768 kHz. Testing requires an oscilloscope or frequency counter; meters only show basic continuity issues.",
    "An Arduino clone will not run code. Replacing a cracked 16 MHz crystal and its 22 pF capacitors fixes it.",
    [
      ["Crystal", "Quartz component setting frequency"],
      ["Load capacitors", "Capacitors required by crystals"],
      ["RTC", "Real-time clock"],
    ],
    "Crystals are fragile; dropped boards can crack them.",
  ),
  "ct-tester": M(
    "Component testers (LCR-T4 style) automatically identify resistors, capacitors (with ESR), inductors, diodes, transistors (type, pinout, hFE) and MOSFETs. They are fast and helpful for unknown parts, but test only out-of-circuit components and need discharged capacitors. Results should be cross-checked with datasheets and meters for critical repairs.",
    "A technician salvages unmarked transistors; the tester identifies NPN types and pinouts, sorting them for future use.",
    [
      ["Component tester", "Device identifying and measuring parts"],
      ["ZIF socket", "Zero insertion force test socket"],
      ["Out-of-circuit", "Removed from the board"],
    ],
    "Always discharge capacitors before inserting them into a component tester.",
  ),
  "ct-relays": M(
    "Relays have a coil and contacts (NO normally open, NC normally closed, COM common). Coil voltage is marked (5 V, 12 V). Test coil resistance (tens to hundreds of ohms), then energise the coil and check contacts switch with continuity. Switches, push buttons and limit switches are tested by continuity in each position.",
    "A water pump controller fails. The relay coil reads normal but contacts do not close when energised; pitted contacts are the cause.",
    [
      ["NO / NC", "Normally open / normally closed contacts"],
      ["Coil voltage", "Voltage required to activate a relay"],
      ["Contact rating", "Maximum current and voltage contacts can switch"],
    ],
    "Check contact ratings match the load; small relays cannot switch large motors.",
  ),
  "ct-connectors": M(
    "Common connectors: barrel jacks (5.5/2.1 mm), USB (A, Micro-B, C), JST (PH, XH), Dupont headers, screw terminals, RJ45 (Ethernet), XT60/XT30 (power), IDC ribbon cables, audio jacks and Molex power connectors. Identification uses pitch (pin spacing, e.g. 2.54 mm, 2.0 mm), pin count and shape. Test pins with continuity and inspect for corrosion or bent pins.",
    "A drone battery connector melts because a small JST connector was used for high current; replacing it with XT60 solves the problem.",
    [
      ["Pitch", "Distance between pins"],
      ["JST", "Family of small wire-to-board connectors"],
      ["XT60", "High-current DC connector"],
    ],
    "Measure pitch with calipers before ordering replacement connectors.",
  ),
  "ct-sensors": M(
    "Sensor modules are identified by printed part numbers or sensor chips: DHT11/22 (temperature and humidity), DS18B20 (temperature), HC-SR04 (ultrasonic), PIR HC-SR501 (motion), MQ series (gas), BMP280/BME280 (pressure), MPU6050 (accelerometer/gyro), soil moisture probes. Pin labels show VCC, GND and signal or I2C pins.",
    "A student finds a blue module labelled 'BME280' and pins SDA/SCL. She knows it measures temperature, humidity and pressure over I2C.",
    [
      ["Sensor module", "Board containing sensor and support parts"],
      ["I2C pins", "SDA (data) and SCL (clock)"],
      ["Breakout board", "Board exposing a chip's pins"],
    ],
    "Check whether modules are 3.3 V or 5 V before connecting.",
  ),
  "ct-smd-codes": M(
    "Small SMD semiconductors (SOT-23, SOD-323) carry short marking codes instead of full part numbers, such as 'J3Y' (S8050 NPN), '1AM' (MMBT3904) or 'A7' (BAV99 diode). SMD code books and online databases translate these, considering package type. The same code can mean different parts in different packages, so confirm with measurements and circuit context.",
    "A phone charger has a SOT-23 part marked 'A19'. Looking up the code and package, the technician identifies a specific transistor and orders the correct replacement.",
    [
      ["SOT-23", "Small three-pin SMD package"],
      ["Marking code", "Short code printed on SMD parts"],
      ["Code database", "Reference for translating codes"],
    ],
    "Note both the code and the package size when searching.",
  ),
  "ct-displays": M(
    "Displays include 7-segment LEDs (common anode or common cathode), character LCDs (16×2 with HD44780 controller, often with I2C backpack), graphic OLEDs (SSD1306, I2C/SPI), TFT LCDs (ILI9341) and e-paper. Identification uses size, pin count, controller chip and interface. Test 7-segment displays segment by segment with diode mode.",
    "An unknown 4-digit display is identified as common cathode by testing segments with diode mode, guiding the wiring to a microcontroller.",
    [
      ["Common anode", "All LED anodes connected together"],
      ["HD44780", "Common character LCD controller"],
      ["OLED", "Organic LED display"],
    ],
    "Adjust the contrast pot on 16×2 LCDs before assuming they are faulty.",
  ),
  "ct-motors": M(
    "Motor types: brushed DC (two wires), brushless DC (three wires, needs ESC), stepper (four or more wires, coil pairs), servo (three wires: power, ground, signal) and AC motors. Test DC motor windings for resistance and shorts to the case; identify stepper coil pairs with continuity. Driver modules include L298N, TB6612, A4988 and ESCs.",
    "Four stepper wires are sorted into two coil pairs by continuity, allowing correct connection to an A4988 driver.",
    [
      ["Brushless motor", "Motor without brushes, electronically commutated"],
      ["Stepper motor", "Motor moving in fixed steps"],
      ["ESC", "Electronic speed controller"],
    ],
    "Motor winding resistance is often only a few ohms; low readings are normal.",
  ),
  "ct-salvage": M(
    "Old electronics provide useful parts: motors, LEDs, switches, connectors, transformers, heat sinks, speakers, power supplies and screws. Desolder carefully, test parts before storing and organise them with labels. Avoid salvaging from dangerous items without training (microwave capacitors, CRTs) and dispose of e-waste responsibly.",
    "A student salvages DC motors and gears from old printers to build a robot arm, saving money and learning mechanical design.",
    [
      ["E-waste", "Discarded electronic equipment"],
      ["Salvage", "Recovering usable parts"],
      ["Desoldering", "Removing soldered components"],
    ],
    "Microwave ovens contain lethal high-voltage capacitors; leave them to trained technicians.",
  ),
  "ct-sourcing": M(
    "Choosing replacements: match key parameters (value, voltage, current, power, package, pinout, speed) and choose equal or better ratings. Use datasheets and cross-reference tools. Source from reputable suppliers; counterfeit parts are common, especially cheap MOSFETs, chips and capacitors. Keep a stock of common parts to speed up repairs.",
    "A technician replaces an obsolete MOSFET with a modern equivalent with higher voltage rating, lower RDS(on) and the same pinout.",
    [
      ["Equivalent", "Replacement with compatible specifications"],
      ["Counterfeit", "Fake component imitating a genuine one"],
      ["Cross-reference", "Tool listing equivalent parts"],
    ],
    "Check pinout as well as ratings; equivalents in different pin orders cause failures.",
  ),
  "ct-board-map": M(
    "Mapping an unknown board: identify input power and connectors, locate fuses, regulators and power rails, find main ICs and their datasheets, trace signal flow, sketch a block diagram and annotate test points. Use continuity mode to trace connections. This systematic approach makes repair and reverse engineering possible.",
    "Mapping a solar charge controller board reveals a fuse, MOSFET switches, a microcontroller and a voltage divider measuring battery voltage, guiding the repair.",
    [
      ["Block diagram", "Simplified diagram of functional sections"],
      ["Power rail", "Supply voltage line on a board"],
      ["Test point", "Location for measurements"],
    ],
    "Start with power: find where it enters and how it is converted.",
  ),
  "ct-capstone": M(
    "The capstone combines identification and testing skills on a complete board: list major components, identify markings and codes, test key parts out of circuit or in-circuit as appropriate, document results in a table and conclude the board's condition. Clear documentation supports repair decisions and customer communication.",
    "A student documents 25 components on an old power supply board, finds a shorted diode and two high-ESR capacitors, and recommends repairs with a parts list.",
    [
      ["Component list", "Documented list of identified parts"],
      ["Test result", "Measured value and verdict"],
      ["Repair recommendation", "Suggested fixes with parts"],
    ],
    "Present results clearly: component, expected, measured, verdict.",
  ),
};
