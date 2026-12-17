import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "mm-intro": M(
    "A digital multimeter (DMM) combines a voltmeter, ammeter and ohmmeter, often adding continuity, diode test, capacitance, frequency and temperature. Internally, an analogue-to-digital converter (ADC) measures a voltage; current and resistance are measured by converting them into voltages using internal shunt resistors or a known test current. Understanding this explains why each function needs the right jack and connection.",
    "A technician uses one meter to check a router adapter's output, test a fuse and measure a solar charge current, diagnosing a fault in minutes. Practise first in SwiftTech's Multimeter Lab simulation.",
    [
      ["DMM", "Digital multimeter"],
      ["ADC", "Analogue-to-digital converter"],
      ["Shunt resistor", "Low-value resistor used to measure current"],
    ],
    "Before every measurement ask three questions: what am I measuring, which jack, which setting?",
  ),
  "mm-parts": M(
    "Typical parts: display, rotary selector (or auto-ranging buttons), function buttons (HOLD, REL, MIN/MAX, RANGE), input jacks (COM, VΩ, mA, 10A) and probes. The black probe always goes in COM. The red probe goes in VΩ for voltage, resistance, continuity and diode; in mA or 10A only for current. Current jacks are fused; quality meters use high-energy HRC fuses.",
    "A student leaves the red probe in the 10A jack after measuring current and later tries to measure a battery's voltage. Because the meter is effectively a short, sparks fly. Checking the jacks before each measurement prevents this.",
    [
      ["COM", "Common (negative/reference) jack"],
      ["HOLD", "Freezes the current reading on screen"],
      ["Auto-ranging", "Meter selects the range automatically"],
    ],
    "Return the red probe to VΩ and the dial to OFF or V after every current measurement.",
  ),
  "mm-safety": M(
    "Meters carry CAT ratings (CAT II, III, IV) showing protection against voltage spikes in different environments; mains distribution work requires at least CAT III. Inspect probes for cracked insulation, keep fingers behind finger guards, use one hand when possible near high voltage, never exceed rated voltages and never measure resistance or continuity on powered circuits.",
    "A cheap meter without proper CAT rating fails explosively during a voltage spike on a distribution board. A CAT III meter would have contained the fault.",
    [
      ["CAT rating", "Measurement category for transient protection"],
      ["Finger guard", "Ridge on probes keeping fingers away from tips"],
      ["HRC fuse", "High rupture capacity fuse that safely interrupts faults"],
    ],
    "If you are not trained for mains work, measure only low-voltage DC circuits.",
  ),
  "mm-reading": M(
    "A 3½-digit meter displays up to 1999 counts; the range determines the decimal point and resolution. On the 20 V range, 9.42 V shows two decimals; on 200 V it shows 9.4. 'OL' means over limit for that range. Accuracy specifications look like ±(0.5% + 2 counts), meaning the reading may differ by half a percent plus two least-significant digits. Always note the unit (mV, V, kΩ, MΩ).",
    "A reading of 4.68 on the 20k range means 4.68 kΩ, not 4.68 Ω. Misreading units is a common beginner error.",
    [
      ["Counts", "Maximum number the display can show"],
      ["Resolution", "Smallest change the display can show"],
      ["OL", "Over limit: value exceeds the selected range"],
    ],
    "Choose the smallest range that does not show OL for the best resolution.",
  ),
  "mm-dc-voltage": M(
    "DC voltage is measured in parallel (across) the component or between a point and ground, with the circuit powered. The meter's high input resistance (typically 10 MΩ) draws almost no current, so it hardly disturbs the circuit. A negative reading means the probes are reversed. Measure supply voltage first, then voltages across components to understand where voltage is dropped.",
    "Measuring across a resistor in an LED circuit shows 7.1 V, while the LED shows 1.9 V; together they equal the 9 V supply, confirming Kirchhoff's voltage law.",
    [
      ["Parallel measurement", "Probes placed across the component"],
      ["Input impedance", "Meter's resistance as seen by the circuit"],
      ["Reference point", "Point taken as 0 V, usually ground"],
    ],
    "Clip the black probe to ground with an alligator clip so you can probe with one hand.",
  ),
  "mm-ac-voltage": M(
    "AC voltage is measured on the V~ setting. Most meters show RMS values; 'true RMS' meters are accurate for non-sinusoidal waveforms from inverters and dimmers. Tanzanian mains should read about 220–240 V at 50 Hz. Measuring AC on the DC setting shows about zero. Use proper safety: CAT-rated meter, probes in VΩ, start on the highest range, never touch metal parts.",
    "A shop owner's fridge keeps failing. A technician measures 190 V at the socket during evening peaks, identifying low voltage as the cause and recommending a voltage protector.",
    [
      ["RMS", "Root mean square: effective AC value"],
      ["True RMS", "Accurate RMS for any waveform shape"],
      ["Mains", "Utility AC supply"],
    ],
    "Insert probes into a socket only if trained; otherwise use a plug-in voltage tester.",
  ),
  "mm-resistance": M(
    "Resistance is measured with power off. The meter sends a small known current and measures the voltage. Measure components out of circuit when possible, because parallel paths in a circuit affect readings. Short the probes to check lead resistance (usually 0.1–0.5 Ω) and subtract it for low values. Your fingers touching both probes add body resistance to high-value readings.",
    "A 10 kΩ resistor reads 6.6 kΩ in circuit because another 20 kΩ resistor is in parallel. Lifting one leg gives the true 10 kΩ.",
    [
      ["Out-of-circuit test", "Testing a component removed from the circuit"],
      ["Lead resistance", "Resistance of the test leads themselves"],
      ["Tolerance", "Allowed deviation from nominal value"],
    ],
    "Discharge capacitors before measuring resistance; stored charge gives false readings and can damage the meter.",
  ),
  "mm-continuity": M(
    "Continuity mode beeps when resistance is below a threshold (often 30–50 Ω), indicating a conductive path. It quickly checks wires, fuses, switches, PCB traces and solder joints. Use it only on unpowered circuits. Continuity does not prove a connection can carry current; a single strand of wire can beep but fail under load.",
    "A technician finds a broken USB cable by testing each wire end to end: three beep, but the 5 V wire does not, explaining why the phone will not charge.",
    [
      ["Continuity", "An unbroken electrical path"],
      ["Threshold", "Resistance below which the meter beeps"],
      ["Open circuit", "Broken path with no continuity"],
    ],
    "Flex the cable while testing continuity to find intermittent breaks.",
  ),
  "mm-current": M(
    "Current is measured in series: break the circuit and insert the meter so current flows through it. Move the red probe to mA or 10A and select the A range. Estimate current first; start on the 10A jack and range if unsure. Never connect an ammeter across a voltage source; its low resistance creates a short that blows the fuse or worse. The meter's burden voltage slightly reduces circuit voltage.",
    "Measuring an Arduino project's current in series shows 85 mA. With a 2,000 mAh battery, it would run roughly 23 hours, guiding the battery choice.",
    [
      ["Series measurement", "Current flows through the meter"],
      ["Burden voltage", "Voltage drop across the ammeter"],
      ["Fuse", "Protection device in current jacks"],
    ],
    "Many technicians measure the voltage across a known resistor and calculate current (I = V/R) to avoid breaking the circuit.",
  ),
  "mm-diode": M(
    "Diode mode passes a small current and displays the forward voltage drop: about 0.5–0.7 V for silicon diodes, 0.2–0.4 V for Schottky diodes and 1.6–3.2 V for LEDs (which may glow faintly). Reverse bias shows OL. A short shows near 0 in both directions; an open shows OL both ways. It also tests transistor junctions.",
    "Testing a bridge rectifier, one diode reads 0.000 V both ways, revealing a short that explains why the power supply fuse keeps blowing.",
    [
      ["Forward voltage", "Voltage drop when a diode conducts"],
      ["Reverse bias", "Diode connected to block current"],
      ["Junction", "Boundary between P and N semiconductor"],
    ],
    "Red probe on anode, black on cathode for a forward reading.",
  ),
  "mm-capacitance": M(
    "Capacitance mode measures capacitors by charging them and timing the result. Always discharge capacitors first and test out of circuit for accuracy. Electrolytic capacitors often have −20%/+80% tolerance; readings far below rated value suggest ageing. Capacitance mode does not measure ESR (equivalent series resistance), which is a common failure mode; an ESR meter is needed for that.",
    "A capacitor marked 1,000 µF measures 380 µF. Replacing it fixes the ripple causing hum in an amplifier.",
    [
      ["Capacitance", "Ability to store charge, in farads"],
      ["ESR", "Equivalent series resistance inside a capacitor"],
      ["Discharge", "Safely removing stored charge"],
    ],
    "Bulging or leaking electrolytic capacitors should be replaced regardless of the reading.",
  ),
  "mm-frequency": M(
    "Some meters measure frequency (Hz), duty cycle (%) and temperature (with a thermocouple). Frequency checks mains (50 Hz), PWM signals and oscillators. Duty cycle shows the percentage of time a signal is high, useful for motor and LED control. Temperature probes check heatsinks, motors and batteries. A meter shows averages; an oscilloscope shows waveform details.",
    "Measuring an Arduino PWM pin shows 490 Hz and 50% duty cycle, confirming the analogWrite(128) setting.",
    [
      ["Hz", "Cycles per second"],
      ["Duty cycle", "Percentage of time a signal is high"],
      ["Thermocouple", "Temperature sensor using two different metals"],
    ],
    "If readings jump around, the signal may be noisy or not suitable for meter measurement; use an oscilloscope.",
  ),
  "mm-components": M(
    "Common component tests: resistors (Ω, compare with colour code), diodes and LEDs (diode mode), transistors (diode mode on junctions), capacitors (capacitance, check for shorts), fuses and switches (continuity), relay coils (Ω, typically tens to hundreds of ohms) and speakers (low resistance, e.g. 4–8 Ω). Knowing typical values helps you spot faults quickly.",
    "A relay that will not click measures OL across its coil, showing an open coil. Replacing it restores the circuit.",
    [
      ["Coil resistance", "Resistance of a relay or motor winding"],
      ["Junction test", "Testing transistor PN junctions"],
      ["Reference value", "Expected value for comparison"],
    ],
    "Compare suspect parts with a known good part of the same type.",
  ),
  "mm-batteries": M(
    "Open-circuit voltage gives a rough state of charge, but testing under load is more reliable because weak batteries may show good voltage with no load and drop sharply under current. Typical full voltages: alkaline AA 1.5–1.6 V (replace below ~1.2 V), NiMH 1.2–1.4 V, Li-ion 4.2 V full and ~3.0 V empty, 12 V lead-acid 12.7 V full and ~11.9 V at 20%.",
    "A car battery shows 12.4 V but drops to 9 V while cranking, indicating it cannot deliver current and needs replacement.",
    [
      ["Open-circuit voltage", "Voltage with no load connected"],
      ["Load test", "Measuring voltage while drawing current"],
      ["State of charge", "How full a battery is"],
    ],
    "Let lead-acid batteries rest a few hours after charging before measuring resting voltage.",
  ),
  "mm-cables": M(
    "Cables, connectors and switches fail through broken conductors, corroded contacts, loose terminals and worn switch contacts. Test continuity end to end, check for shorts between conductors, measure resistance of high-current paths and operate switches while measuring. Voltage drop testing under load reveals bad connections that pass continuity tests.",
    "A solar system's output is weak. Measuring voltage across a crimp terminal under load shows 0.8 V lost; re-crimping restores full power.",
    [
      ["Voltage drop test", "Measuring voltage lost across a connection under load"],
      ["Pinout", "Which wire connects to which pin"],
      ["Intermittent fault", "Fault that appears and disappears"],
    ],
    "A good connection under load should drop only a few tenths of a volt at most.",
  ),
  "mm-solar": M(
    "Solar testing includes open-circuit voltage (Voc) and short-circuit current (Isc) of panels in sunlight, battery voltage, charge controller input/output and load voltages. Compare readings with panel specifications, considering sunlight and temperature. Measure Isc only with the meter's 10A range rated above the panel's current, and only on small panels.",
    "A 100 W panel shows normal Voc but very low Isc in full sun. Inspection reveals a cracked cell, explaining the poor charging.",
    [
      ["Voc", "Open-circuit voltage of a solar panel"],
      ["Isc", "Short-circuit current of a solar panel"],
      ["Charge controller", "Device regulating battery charging"],
    ],
    "Test panels at midday in clear sun for comparison with specifications.",
  ),
  "mm-method": M(
    "A systematic method: understand the circuit (schematic), define expected values, make a safety check, choose function and range, connect correctly, record readings with units, compare with expected values and draw conclusions. Measuring randomly wastes time and can cause damage. Recording measurements helps track progress and communicate with others.",
    "A technician writes expected and measured voltages for each stage of a power supply in a table. The stage where values diverge pinpoints the fault.",
    [
      ["Expected value", "Value predicted from theory or specs"],
      ["Measurement log", "Record of readings"],
      ["Hypothesis", "Proposed explanation to test"],
    ],
    "Always write the unit with each reading; a number without units is useless later.",
  ),
  "mm-voltage-map": M(
    "Voltage mapping measures voltages at key points relative to ground and compares them with expected values. It reveals where power stops or where voltage drops unexpectedly. Start at the source and follow the path towards the load. Annotating a schematic with measured values is a powerful troubleshooting technique.",
    "In a dead LED circuit, voltage mapping shows 9 V before the switch and 0 V after it, identifying a faulty switch.",
    [
      ["Voltage map", "Set of voltages measured at key points"],
      ["Signal tracing", "Following a signal through a circuit"],
      ["Ground reference", "0 V point for measurements"],
    ],
    "Use a printed schematic and write measured voltages directly on it.",
  ),
  "mm-shorts": M(
    "A short circuit creates a low-resistance path where it should not exist, often causing blown fuses, overheating or supplies shutting down. With power off, measure resistance between supply rails; near 0 Ω indicates a short. Techniques include visual inspection, isolating sections, current-limited power with a thermal check (touch or thermal camera) and the milliohm voltage-drop method.",
    "A board shows 0.3 Ω between 5 V and ground. Disconnecting sections narrows it to a shorted capacitor, which feels warm when powered with current limit.",
    [
      ["Short circuit", "Unintended low-resistance connection"],
      ["Rail", "Power supply line, e.g. 5 V or GND"],
      ["Current limit", "Bench supply setting restricting current"],
    ],
    "Never repeatedly power a shorted circuit at full current; you may destroy more components.",
  ),
  "mm-opens": M(
    "Open circuits stop current flow: broken wires, cracked solder joints, blown fuses, failed components or corroded connectors. Find them with continuity tests (power off) or voltage measurements (power on): voltage appears across an open point because no current flows through it. Inspect solder joints closely and wiggle connections while measuring.",
    "A lamp circuit has 230 V across a switch when it is 'on', showing the switch contacts are open internally.",
    [
      ["Open circuit", "Break in a conductive path"],
      ["Cold joint", "Poor solder connection"],
      ["Voltage across open", "Full supply voltage appears across a break"],
    ],
    "Measure across each part in a series circuit; the part with the full supply voltage across it is open.",
  ),
  "mm-power-supplies": M(
    "Test power supplies and adapters by measuring no-load voltage, then voltage under a known load, and checking polarity and connector condition. Regulated supplies should stay within about ±5% under load. Unregulated adapters may read high without load. Measure ripple roughly with AC voltage mode on the DC output (an oscilloscope is better).",
    "A '12 V' adapter reads 12.3 V without load but 9.1 V under a router's load, explaining random router reboots.",
    [
      ["Regulation", "Ability to maintain output voltage under load"],
      ["Ripple", "Small AC variation on DC output"],
      ["Polarity", "Which conductor is positive"],
    ],
    "Check centre-pin polarity before plugging an adapter into a device.",
  ),
  "mm-microcontroller": M(
    "Microcontroller debugging with a meter: check supply voltage at the chip pins (5 V or 3.3 V), confirm common ground, measure output pin states (high/low), verify sensor outputs, check pull-up resistors and confirm voltage regulators are not overheating. Combine with serial print debugging in code for faster diagnosis.",
    "An ESP32 keeps resetting. The meter shows its 3.3 V rail dipping to 2.9 V when Wi-Fi transmits; a better regulator and capacitor fix it.",
    [
      ["Logic high/low", "Voltage representing digital 1 or 0"],
      ["Pull-up resistor", "Resistor holding a pin at high by default"],
      ["Brownout", "Reset caused by low supply voltage"],
    ],
    "Measure at the chip, not just at the power supply; voltage can drop along wires.",
  ),
  "mm-household": M(
    "Household and shop checks include testing batteries, extension leads (continuity, with power disconnected), fuses, phone chargers, bulbs, appliance cords and solar systems. Socket voltage measurements should only be done by trained people with CAT-rated equipment. Many faults are simple: blown fuses, broken cords or flat batteries.",
    "A shop's electric kettle stops working. The plug fuse tests open on continuity; replacing the 13 A fuse fixes it.",
    [
      ["Plug fuse", "Fuse inside a plug protecting the cord"],
      ["Appliance cord", "Power cable of a device"],
      ["Isolation", "Disconnecting power before testing"],
    ],
    "Unplug appliances before testing cords and fuses; never test inside equipment connected to mains.",
  ),
  "mm-care": M(
    "Care: store the meter dry, switch off after use, replace batteries when the low-battery symbol appears (low batteries cause wrong readings), replace fuses only with the same rating and type, and replace damaged leads. Calibration checks accuracy against known references; professional workplaces calibrate annually. When choosing, consider CAT rating, true RMS, auto-ranging, accuracy, build quality and fuses.",
    "A meter gives strange readings until its weak 9 V battery is replaced. Readings return to normal immediately.",
    [
      ["Calibration", "Checking and adjusting accuracy"],
      ["Low-battery indicator", "Symbol warning of weak meter battery"],
      ["Replacement fuse", "Fuse of correct rating and type"],
    ],
    "Check your meter regularly against a known voltage, such as a new battery or reference module.",
  ),
  "mm-practical": M(
    "A full circuit check combines all skills: visual inspection, resistance checks with power off (shorts between rails), power-on supply voltages, voltage mapping, current consumption, component tests and documentation. Assessments evaluate correct settings, safe connections, accurate readings with units and logical conclusions.",
    "In a practical exam, a student documents supply voltage, LED current (12 mA), resistor voltage and identifies a reversed LED, earning full marks for method and safety.",
    [
      ["Practical assessment", "Hands-on evaluation of skills"],
      ["Test report", "Document recording measurements and conclusions"],
      ["Fault diagnosis", "Identifying the cause of a problem"],
    ],
    "Practise every measurement type in the Multimeter Lab simulation before handling real circuits.",
  ),
};
