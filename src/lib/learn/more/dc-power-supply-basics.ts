import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "dc-why": M(
    "Inside every electronic device, sensitive chips need stable DC rails such as 5 V, 3.3 V or 1.2 V, often several at once. Voltage that is too high damages parts; too low causes resets and errors; noisy supplies corrupt signals. A power supply's job is not just to provide voltage, but clean, stable voltage at the required current, safely isolated from mains where needed.",
    "Many 'mysterious' router and CCTV faults in Tanzanian offices are actually cheap adapters whose voltage sags under load or during grid fluctuations.",
    [
      ["Power rail", "A supply voltage line in a circuit"],
      ["Regulation", "Keeping voltage constant despite changes"],
      ["Isolation", "Electrical separation from mains"],
    ],
    "When a device misbehaves randomly, check its power supply first.",
  ),
  "dc-ohm-power": M(
    "Ohm's law and power formulas are the core of supply design: I = V/R, P = V × I. Supplies are specified by voltage and maximum current; the load decides actual current. Efficiency η = Pout/Pin, and lost power becomes heat that must be removed. Always design with margin because currents spike at startup.",
    "A 12 V CCTV system drawing 3.5 A uses 42 W; choosing a 60 W supply leaves margin for IR LEDs switching on at night.",
    [
      ["Load", "Device drawing current from a supply"],
      ["Efficiency", "Output power ÷ input power"],
      ["Margin", "Extra capacity above calculated needs"],
    ],
    "Size supplies at 70–80% of their rating for long, cool operation.",
  ),
  "dc-ac-basics": M(
    "AC mains alternates direction 50 times per second in Tanzania. RMS (230 V) is the effective value; peak is √2 times higher (≈325 V); peak-to-peak is double that. Rectifiers and capacitors charge towards peak values, which is why a '12 V' transformer gives about 16 V DC on a filter capacitor without load.",
    "A student measures 16.5 V across a filter capacitor from a 12 V transformer and initially suspects a fault, until applying the √2 rule.",
    [
      ["RMS", "Effective AC value"],
      ["Peak voltage", "Maximum instantaneous voltage"],
      ["Frequency", "Cycles per second (Hz)"],
    ],
    "Choose capacitor voltage ratings based on peak, not RMS, voltage.",
  ),
  "dc-transformer": M(
    "Transformers use mutual induction: an AC current in the primary creates a changing magnetic field that induces voltage in the secondary. Voltage ratio equals turns ratio. They only work with AC. Losses include copper (winding resistance) and core (eddy currents, hysteresis). Iron-core 50 Hz transformers are heavy; SMPS use small high-frequency ferrite transformers.",
    "Old linear adapters are heavy because of their 50 Hz iron-core transformers; modern phone chargers are light because they switch at tens of kHz.",
    [
      ["Turns ratio", "Primary turns ÷ secondary turns"],
      ["Core loss", "Energy lost in the magnetic core"],
      ["Ferrite", "Magnetic material for high frequencies"],
    ],
    "A humming, hot transformer may be overloaded or have shorted turns.",
  ),
  "dc-diodes": M(
    "Rectifiers convert AC to pulsating DC. Bridge rectifiers use four diodes and give full-wave output with two diode drops (~1.4 V). Diodes must handle average current, peak surge current (capacitor charging) and peak inverse voltage. Schottky diodes reduce losses at low voltages; fast-recovery diodes suit switching supplies.",
    "Replacing a 1 A bridge with a 3 A type stops a 2 A supply from overheating and failing in hot weather.",
    [
      ["PIV", "Peak inverse voltage rating"],
      ["Full-wave", "Rectification of both AC half-cycles"],
      ["Surge current", "Brief high current at power-on"],
    ],
    "Allow at least 2× current margin and 2× PIV margin on rectifier diodes.",
  ),
  "dc-filter": M(
    "Filter capacitors store charge at peaks and supply current between them, reducing ripple. Ripple ≈ I/(f × C) with f = 100 Hz for full-wave. Larger capacitance reduces ripple but increases inrush current. Low-ESR capacitors matter in switching supplies. Capacitor life halves roughly every 10 °C rise in temperature.",
    "Adding a 4,700 µF capacitor to a 1 A supply cuts ripple from about 4.5 V to 2.1 V, removing hum from an amplifier.",
    [
      ["Ripple", "AC variation on DC output"],
      ["ESR", "Equivalent series resistance of a capacitor"],
      ["Inrush current", "High current when capacitors first charge"],
    ],
    "Mount electrolytic capacitors away from hot components to extend their life.",
  ),
  "dc-labels": M(
    "Adapter labels show input range, output voltage and current, polarity symbol, efficiency class and safety marks. Barrel connectors vary (5.5/2.1, 5.5/2.5 mm). A matching voltage, correct polarity and equal or higher current rating are required. Higher current rating is fine; higher voltage is not.",
    "A technician checks the polarity symbol before replacing a guitar pedal adapter, avoiding damage from a centre-positive supply.",
    [
      ["Polarity symbol", "Shows centre pin polarity"],
      ["Efficiency level", "Energy efficiency rating"],
      ["Universal input", "100–240 V AC operation"],
    ],
    "Photograph original adapter labels before devices get separated from them.",
  ),
  "dc-zener": M(
    "Zener diodes regulate by conducting in reverse at their breakdown voltage. A series resistor limits current; the Zener absorbs variations. They suit references and very small loads but waste power and regulate poorly at higher currents. Combining a Zener with a transistor (emitter follower) improves current capability.",
    "A Zener reference provides a stable 5.1 V for an ADC, while a separate regulator powers the rest of the circuit.",
    [
      ["Breakdown voltage", "Zener's regulation voltage"],
      ["Shunt regulator", "Regulator in parallel with the load"],
      ["Emitter follower", "Transistor stage boosting current"],
    ],
    "Calculate Zener power at minimum load; that is when it dissipates most.",
  ),
  "dc-linear": M(
    "Linear regulators use a pass transistor controlled by feedback to keep output constant. They are quiet and simple but inefficient: efficiency ≈ Vout/Vin. Dropout voltage limits minimum input. Capacitors ensure stability. Thermal shutdown and current limiting protect most regulator ICs.",
    "An AMS1117-3.3 powering an ESP32 from 5 V wastes about 0.85 W at 500 mA, acceptable with good copper area.",
    [
      ["Pass transistor", "Transistor dropping excess voltage"],
      ["Feedback", "Output sampling to control regulation"],
      ["Thermal shutdown", "Protection turning off when too hot"],
    ],
    "If Vin is much higher than Vout, use a buck converter instead.",
  ),
  "dc-heatsink": M(
    "Heat flows from junction to case to heatsink to air; each step has thermal resistance (°C/W). Total temperature rise = power × total thermal resistance. Bigger fins, airflow, thermal paste and correct mounting reduce resistance. Enclosures trap heat, so design for high ambient temperatures.",
    "Adding a fan lowers a heatsink's thermal resistance and keeps a regulator below 70 °C inside a closed cabinet.",
    [
      ["Thermal resistance", "Temperature rise per watt"],
      ["Thermal paste", "Compound improving heat transfer"],
      ["Ambient temperature", "Surrounding air temperature"],
    ],
    "If you cannot touch a heatsink for 5 seconds, it is above about 60 °C.",
  ),
  "dc-buck": M(
    "A buck converter switches a transistor on and off rapidly; the inductor and capacitor smooth the output. Output ≈ duty cycle × input. Efficiency is high because the switch is either fully on or off. Key components: switch, diode or synchronous MOSFET, inductor, capacitors and controller. Layout affects noise.",
    "A solar 24 V system uses a buck module to supply 12 V lights efficiently instead of wasting energy in resistors.",
    [
      ["Duty cycle", "On-time fraction of switching"],
      ["Inductor", "Stores energy in magnetic field"],
      ["Switching frequency", "Rate the transistor switches"],
    ],
    "Check module ratings honestly: many cheap modules overstate current capability.",
  ),
  "dc-boost": M(
    "Boost converters store energy in an inductor while the switch is on and release it at higher voltage when off. Input current is higher than output current. Buck-boost and SEPIC topologies handle inputs above or below output. Boosts cannot disconnect loads by themselves; input passes through the diode when off.",
    "A 12 V LED strip runs from a 2S Li-ion pack using a boost converter, keeping brightness steady as the battery discharges.",
    [
      ["Boost converter", "Step-up switching regulator"],
      ["SEPIC", "Converter for wide input ranges"],
      ["Input current", "Current drawn from the source"],
    ],
    "Ensure the battery can supply the higher input current without excessive sag.",
  ),
  "dc-smps": M(
    "SMPS rectify mains to high-voltage DC, chop it at high frequency through a small transformer, then rectify and filter the output. Feedback through an optocoupler controls switching to regulate output. They are light and efficient but contain dangerous primary voltages and generate EMI that must be filtered.",
    "A laptop charger delivers 65 W in a small brick thanks to high-frequency switching, impossible with a 50 Hz transformer of the same size.",
    [
      ["Flyback converter", "Common SMPS topology for adapters"],
      ["Optocoupler", "Isolated feedback device"],
      ["EMI filter", "Reduces electrical noise"],
    ],
    "Primary-side SMPS repair requires training; when unsure, replace the adapter.",
  ),
  "dc-compare": M(
    "Choose linear regulators for low noise, small voltage drops and low current; switching regulators for efficiency, large voltage drops and battery operation. Hybrid designs (buck then LDO) combine benefits. Also consider cost, size, heat, EMI and design complexity.",
    "An audio preamp uses a linear regulator for silence, while the same product's power amplifier uses a switching supply for efficiency.",
    [
      ["LDO", "Low-dropout linear regulator"],
      ["Hybrid supply", "Switching regulator followed by linear"],
      ["EMI", "Electromagnetic interference"],
    ],
    "Calculate wasted power both ways before choosing.",
  ),
  "dc-cc-drivers": M(
    "LEDs need current control because their forward voltage changes with temperature and between parts. Constant-current drivers adjust voltage to maintain set current. Small LEDs use resistors; high-power LEDs use linear or switching CC drivers. Drivers must cover the string's total forward voltage.",
    "Replacing a failed street light driver with one matching current (700 mA) and voltage range restores full brightness safely.",
    [
      ["Constant current", "Regulating current rather than voltage"],
      ["Forward voltage", "Voltage across a lit LED"],
      ["Dimming", "Reducing LED brightness via PWM or analogue control"],
    ],
    "Never drive power LEDs from a fixed voltage supply without current limiting.",
  ),
  "dc-protection": M(
    "Protection devices include fuses (overcurrent), polyfuses (resettable), reverse polarity diodes or MOSFETs, TVS diodes and MOVs (surges), crowbar circuits (overvoltage) and current limiting. Good protection limits damage from mistakes, faults and lightning, common in storm seasons.",
    "A reverse-polarity MOSFET saves an expensive controller when a customer connects a battery backwards.",
    [
      ["Fuse", "Device opening on overcurrent"],
      ["TVS diode", "Suppresses voltage spikes"],
      ["Crowbar", "Circuit shorting supply on overvoltage to blow a fuse"],
    ],
    "Place protection at the input where power enters the board.",
  ),
  "dc-bench": M(
    "Bench supplies provide adjustable voltage and current limiting. In CV mode, voltage is constant; when current reaches the limit, the supply switches to CC mode and voltage drops. This protects new circuits from shorts. Programmable and multi-channel supplies help test complex systems.",
    "A new board pulls the current limit immediately at power-up, revealing a solder bridge before any part burns.",
    [
      ["CV mode", "Constant voltage mode"],
      ["CC mode", "Constant current (current limit) mode"],
      ["Current limit", "Maximum allowed output current"],
    ],
    "Set the current limit just above the expected current for first power-up.",
  ),
  "dc-usb": M(
    "USB power started at 5 V 0.5 A and evolved to USB-PD with negotiated voltages (5, 9, 15, 20 V and higher) up to 100–240 W. Devices and chargers communicate via the CC lines on USB-C. Cables must be rated for current. PD trigger boards let projects use USB-C chargers as flexible power sources.",
    "A technician powers a portable soldering iron at 20 V from a 65 W USB-C charger using a PD trigger cable.",
    [
      ["USB-PD", "USB Power Delivery standard"],
      ["CC line", "USB-C configuration channel"],
      ["E-marker", "Chip identifying high-current cables"],
    ],
    "Use quality cables; thin cables cause voltage drop and slow charging.",
  ),
  "dc-wiring": M(
    "Low-voltage DC suffers large percentage losses in long or thin cables because currents are high. Voltage drop = I × loop resistance. Aim for less than 3–5% drop. Use thicker cables, shorter runs or higher distribution voltage. Proper connectors, crimps and fuses prevent heat and fire at joints.",
    "Moving a 12 V CCTV supply closer to the cameras stops night-time reboots caused by voltage drop.",
    [
      ["Loop resistance", "Resistance of both conductors"],
      ["Crimp terminal", "Connector pressed onto wire"],
      ["Distribution voltage", "Voltage used to carry power over distance"],
    ],
    "Calculate voltage drop at maximum current, not average current.",
  ),
  "dc-measure": M(
    "Testing a supply includes no-load voltage, full-load voltage (load regulation), line regulation (with input changes), ripple and noise (oscilloscope), efficiency, temperature rise and protection behaviour (short circuit, overload). Electronic loads or power resistors provide controlled loads.",
    "A test shows a cheap 5 V supply drops to 4.3 V at 2 A, too low for a Raspberry Pi; a better supply is chosen.",
    [
      ["Load regulation", "Output change from no load to full load"],
      ["Electronic load", "Instrument drawing set current"],
      ["Noise", "High-frequency variation on output"],
    ],
    "Test supplies for at least 30 minutes at load to see thermal behaviour.",
  ),
  "dc-repair": M(
    "Adapter repair follows symptoms: blown fuse suggests shorted primary components; no output with intact fuse suggests startup or controller faults; low or pulsing output suggests output capacitors or feedback problems. Always discharge primary capacitors and power up repaired units through a bulb limiter or isolation transformer.",
    "Replacing a bulging 1,000 µF output capacitor restores a router adapter that kept restarting.",
    [
      ["Startup resistor", "Resistor powering controller at start"],
      ["Bulb limiter", "Series bulb limiting fault current"],
      ["Feedback loop", "Circuit regulating output"],
    ],
    "Never replace a fuse with a higher rating to 'fix' repeated blowing.",
  ),
  "dc-design-project": M(
    "Designing a dual 5 V/3.3 V supply involves input protection, a buck converter for 5 V, an LDO for 3.3 V, capacitors, indicators and testing. Calculations cover currents, efficiency, heat and ripple. Documentation includes schematic, BOM and test results.",
    "Students build a breadboard power supply that replaces several USB adapters for their electronics lab.",
    [
      ["Input protection", "Fuse and polarity protection at input"],
      ["Dual rail", "Two output voltages"],
      ["Test results", "Measured performance data"],
    ],
    "Test each stage separately before connecting loads.",
  ),
  "dc-solar-dc": M(
    "DC systems from batteries and solar avoid inverter losses for DC loads. Converters must handle wide input ranges (battery voltage changes during charging and discharging), have low standby current, and include fuses and low-voltage disconnects. Automotive-grade converters tolerate spikes.",
    "A shop powers USB charging, router and LED lights directly from a 12 V solar battery, saving about a quarter of its energy.",
    [
      ["Wide input range", "Ability to accept varying input voltage"],
      ["Standby current", "Current drawn with no load"],
      ["LVD", "Low-voltage disconnect"],
    ],
    "Measure converter standby current; small losses add up over 24 hours.",
  ),
  "dc-noise": M(
    "Noise sources include switching regulators, motors, relays and long wires. Mitigation: decoupling capacitors at every IC, bulk capacitors, LC and ferrite filters, short power loops, star grounding, separate supplies for noisy loads and flyback diodes. Clean power improves sensor accuracy and microcontroller stability.",
    "A sensor reading fluctuates when a pump runs; adding a ferrite bead, capacitors and separate pump supply stabilises readings.",
    [
      ["Decoupling", "Local capacitor supplying IC current"],
      ["Star ground", "Grounds meeting at one point"],
      ["Ferrite bead", "Suppresses high-frequency noise"],
    ],
    "Keep high-current switching loops physically small.",
  ),
  "dc-safety": M(
    "Mains-connected supplies can kill: charged capacitors, live heatsinks and primary circuits are dangerous even after unplugging. Use isolation transformers, discharge tools, insulated tools, one-hand practice and proper enclosures with earthing or double insulation. Low-voltage DC still causes burns and fires through short circuits.",
    "A technician measures 300 V on a capacitor minutes after unplugging, then discharges it with a resistor before working.",
    [
      ["Isolation transformer", "Separates equipment from earth reference"],
      ["Double insulation", "Class II protection"],
      ["Discharge tool", "Resistor with insulated leads"],
    ],
    "Verify capacitors are discharged with a meter, not by assumption.",
  ),
  "dc-capstone": M(
    "A power supply design report includes requirements, architecture choice with justification, calculations (ratings, heat, ripple, efficiency), protection, schematic, BOM, test plan and results. Clear documentation supports manufacturing, repair and client trust.",
    "A team presents a 12 V to 5 V/3.3 V supply for school IoT kits with 89% efficiency and safe short-circuit behaviour.",
    [
      ["Architecture", "Overall design approach"],
      ["Justification", "Reasoning behind choices"],
      ["Test plan", "Planned verification steps"],
    ],
    "Include failed tests and fixes; they show engineering thinking.",
  ),
};
