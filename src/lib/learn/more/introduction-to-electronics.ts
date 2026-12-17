import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "ei-what": M(
    "Electronics controls the flow of electrons using components such as resistors, capacitors, diodes, transistors and integrated circuits to process signals, store information and control power. Electrical engineering often deals with generating and distributing power; electronics focuses on small signals and control. Analogue electronics handles continuously varying signals; digital electronics uses discrete levels (0 and 1).",
    "A mobile phone combines both: analogue circuits handle the microphone, radio and battery charging, while digital processors run apps. Understanding basic electronics helps you repair chargers, build sensors or design products.",
    [
      ["Analogue signal", "Continuously varying voltage or current"],
      ["Digital signal", "Signal with discrete levels, usually 0 and 1"],
      ["Component", "Individual part of a circuit"],
    ],
    "Learn by building: simple circuits on a breadboard teach more than reading alone.",
  ),
  "ei-charge": M(
    "Charge (coulombs, C) is a property of electrons and protons. Current (amperes, A) is the rate of charge flow: 1 A = 1 C per second. Voltage (volts, V) is the energy per unit charge, the 'push' that drives current between two points. Conventional current flows from + to −, while electrons actually move from − to +. Voltage is always measured between two points.",
    "A phone charger rated 5 V 2 A pushes charge with 5 V of electrical 'pressure' and can supply up to 2 coulombs per second to the phone's charging circuit.",
    [
      ["Coulomb (C)", "Unit of electric charge"],
      ["Ampere (A)", "Unit of current: 1 C/s"],
      ["Potential difference", "Voltage between two points"],
    ],
    "Remember Q = I × t: charge equals current multiplied by time.",
  ),
  "ei-resistance": M(
    "Resistance (ohms, Ω) opposes current. Ohm's law V = I × R links voltage, current and resistance for resistive components. Resistance depends on material, length, cross-sectional area and temperature: longer, thinner wires have more resistance. Conductors (copper) have low resistance; insulators (plastic) very high. Many components, such as LEDs and lamps, are non-linear and do not follow Ohm's law exactly.",
    "To limit an LED's current to 20 mA from a 9 V battery with a 2 V LED, the resistor must drop 7 V: R = 7 / 0.02 = 350 Ω, so a standard 390 Ω is used.",
    [
      ["Ohm (Ω)", "Unit of resistance"],
      ["Ohm's law", "V = I × R"],
      ["Resistivity", "Material property affecting resistance"],
    ],
    "Use the triangle V over I × R: cover the quantity you want to find to see the formula.",
  ),
  "ei-power": M(
    "Power (watts, W) is the rate of energy use: P = V × I = I²R = V²/R. Energy is power multiplied by time, often measured in watt-hours (Wh) or kilowatt-hours (kWh), the unit TANESCO bills. Components have power ratings; exceeding them causes overheating and failure. Efficiency compares useful output power to input power.",
    "A 60 W TV used 5 hours daily consumes 0.3 kWh per day, or 9 kWh per month. At TSh 350/kWh that costs about TSh 3,150 monthly.",
    [
      ["Watt (W)", "Unit of power: J/s"],
      ["kWh", "Energy unit: 1,000 W for one hour"],
      ["Power rating", "Maximum safe power for a component"],
    ],
    "For resistors, choose a power rating at least twice the calculated power for reliability.",
  ),
  "ei-circuits": M(
    "A circuit needs a source, a closed path (conductors) and a load. Schematic diagrams use standard symbols (battery, resistor, LED, switch, ground) to show connections clearly regardless of physical layout. Nodes are points where components connect; ground (0 V reference) is the point voltages are measured from. Open circuits stop current; short circuits bypass the load and can cause dangerous currents.",
    "A torch circuit: battery, switch and bulb in a loop. When the switch opens, the circuit breaks and the light goes off; if wires touch directly across the battery, a short circuit heats the wires.",
    [
      ["Schematic", "Diagram showing circuit connections with symbols"],
      ["Node", "Junction where components connect"],
      ["Short circuit", "Unintended low-resistance path"],
    ],
    "Learn the 15 most common symbols first; they cover most beginner schematics.",
  ),
  "ei-series-parallel": M(
    "In series, the same current flows through all components and voltages add; total resistance R = R1 + R2 + ... In parallel, all branches share the same voltage and currents add; 1/R = 1/R1 + 1/R2 + ... Parallel resistance is always smaller than the smallest branch. Kirchhoff's laws generalise this: currents into a node sum to zero; voltages around a loop sum to zero.",
    "Household sockets are wired in parallel so each appliance gets 230 V and can be switched independently. Old Christmas lights in series went dark when one bulb failed.",
    [
      ["Series", "Components connected end to end, one path"],
      ["Parallel", "Components connected across the same two nodes"],
      ["Kirchhoff's laws", "Rules for currents at nodes and voltages in loops"],
    ],
    "Two equal resistors in parallel give half the resistance: two 1 kΩ resistors = 500 Ω.",
  ),
  "ei-acdc": M(
    "DC (direct current) flows in one direction at a steady voltage, as from batteries and solar panels. AC (alternating current) reverses direction periodically; Tanzanian mains is 230 V RMS at 50 Hz. AC is easy to transform to different voltages for efficient transmission. Electronics generally need DC, so power supplies convert AC to DC through transformers or switch-mode converters, rectifiers and filters.",
    "A laptop adapter converts 230 V AC from the wall into about 19 V DC for the laptop, while a solar system's inverter converts battery DC into 230 V AC for household appliances.",
    [
      ["RMS", "Effective value of AC voltage"],
      ["Frequency", "Cycles per second (Hz)"],
      ["Rectifier", "Circuit converting AC to DC"],
    ],
    "230 V RMS mains has peaks of about 325 V. Treat mains with great respect.",
  ),
  "ei-wires": M(
    "Wire size determines safe current: thicker wires (larger mm² or smaller AWG number) carry more current with less voltage drop and heating. Stranded wire is flexible; solid wire suits breadboards and fixed installations. Connectors (screw terminals, JST, Dupont, XT60, crimp terminals) must match current and environment. Fuses protect wiring by melting when current exceeds their rating.",
    "A 12 V solar system wired with thin cable loses significant voltage over 10 metres and the cable warms up. Upgrading to thicker cable fixes poor performance.",
    [
      ["Gauge", "Wire size measurement (AWG or mm²)"],
      ["Voltage drop", "Voltage lost along a conductor"],
      ["Fuse rating", "Current at which a fuse blows"],
    ],
    "Size fuses to protect the wire, not the device: the wire must handle more current than the fuse rating.",
  ),
  "ei-batteries": M(
    "Batteries convert chemical energy to electrical energy. Key specifications: nominal voltage, capacity (mAh or Ah), energy (Wh = V × Ah), maximum discharge current and chemistry (alkaline, NiMH, lead-acid, Li-ion, LiFePO4). Cells in series add voltage; in parallel they add capacity. Lithium batteries need protection circuits to prevent overcharge, over-discharge and short circuits.",
    "Three 3.7 V 2,500 mAh 18650 cells in series make an 11.1 V 2,500 mAh pack (27.75 Wh), suitable for a small robot.",
    [
      ["Capacity", "Charge stored, in mAh or Ah"],
      ["Nominal voltage", "Typical operating voltage"],
      ["BMS", "Battery management system protecting lithium packs"],
    ],
    "Never short-circuit lithium cells; they can catch fire.",
  ),
  "ei-safety": M(
    "Electrical hazards include shock, burns, fire, battery explosions and arc flash. Low-voltage DC projects (under about 24 V) are generally safe to touch, but high currents can still burn and batteries can explode. Mains (230 V AC) can kill. Safety rules: work unpowered when possible, use fused supplies, insulated tools, eye protection when soldering or cutting leads, and never work on mains without training.",
    "A student powers a project with a bench supply set to current limit 200 mA. When she accidentally creates a short, the supply limits current and nothing is damaged.",
    [
      ["Current limit", "Maximum current a power supply will deliver"],
      ["Insulation", "Material preventing current from flowing where unwanted"],
      ["Arc flash", "Dangerous electrical explosion from a fault"],
    ],
    "Remove rings and watches when working on batteries or high-current circuits.",
  ),
  "ei-resistors": M(
    "Resistors limit current, divide voltage, set bias levels and pull signals up or down. Through-hole resistors use colour codes (four or five bands) to show value and tolerance; SMD resistors use numeric codes (e.g. 103 = 10 kΩ). Standard values follow E-series (E12, E24). Variable resistors (potentiometers) and special types (LDRs, thermistors) change resistance with position, light or temperature.",
    "A voltage divider with 10 kΩ and 20 kΩ from 9 V gives 6 V at the midpoint: Vout = 9 × 20/(10+20). This principle is used to read sensors with microcontrollers.",
    [
      ["Colour code", "Coloured bands showing resistor value"],
      ["Tolerance", "Allowed variation from nominal value"],
      ["Voltage divider", "Two resistors producing a fraction of a voltage"],
    ],
    "Mnemonic for colours 0–9: Black, Brown, Red, Orange, Yellow, Green, Blue, Violet, Grey, White.",
  ),
  "ei-capacitors": M(
    "Capacitors store energy in an electric field between two plates. Capacitance (farads) indicates how much charge is stored per volt. Uses include smoothing power supplies, decoupling ICs, filtering signals, timing (RC circuits) and coupling AC signals. Electrolytic capacitors are polarised and must be connected the right way; ceramic capacitors are non-polarised. Always respect voltage ratings.",
    "A 100 nF ceramic capacitor placed close to a microcontroller's power pins absorbs voltage spikes, preventing random resets.",
    [
      ["Farad (F)", "Unit of capacitance"],
      ["Time constant (τ)", "τ = R × C, time to charge to 63%"],
      ["Polarised", "Must be connected with correct polarity"],
    ],
    "Large capacitors can stay charged after power off; discharge them safely before handling.",
  ),
  "ei-diodes": M(
    "Diodes allow current mainly in one direction (anode to cathode). Silicon diodes drop about 0.7 V when conducting. Uses include rectification, reverse polarity protection and flyback protection for relays and motors. LEDs emit light when forward biased, with forward voltages from about 1.8 V (red) to 3.2 V (white/blue), and always need current limiting. Zener diodes regulate voltage in reverse breakdown.",
    "A diode in series with a battery input protects a circuit if the battery is connected backwards: current cannot flow the wrong way.",
    [
      ["Forward bias", "Diode conducting current"],
      ["Forward voltage", "Voltage drop across a conducting diode"],
      ["Flyback diode", "Diode protecting against inductive voltage spikes"],
    ],
    "The stripe on a diode marks the cathode; the shorter leg of an LED is the cathode.",
  ),
  "ei-transistors": M(
    "Transistors amplify signals or act as electronic switches. A bipolar junction transistor (BJT) controls a larger collector current with a small base current (gain hFE). A MOSFET is controlled by gate voltage and is efficient for switching high currents. As switches, transistors let a microcontroller pin (milliamps) control motors, relays or LED strips (amps).",
    "An Arduino pin drives a logic-level MOSFET to switch a 12 V LED strip drawing 2 A, which the pin alone could never supply.",
    [
      ["BJT", "Bipolar junction transistor (NPN/PNP)"],
      ["MOSFET", "Voltage-controlled transistor"],
      ["Saturation", "Transistor fully on as a switch"],
    ],
    "Use a base resistor with BJTs and a gate pull-down resistor with MOSFETs to ensure predictable switching.",
  ),
  "ei-ics": M(
    "Integrated circuits (ICs) pack many transistors and components into one chip: timers (555), op-amps (LM358), voltage regulators (7805), logic gates (74HC series), microcontrollers and memory. Datasheets describe pinouts, voltage ranges, maximum ratings and example circuits. Pin 1 is marked by a dot or notch; pins are numbered counterclockwise viewed from the top on DIP packages.",
    "A 555 timer with two resistors and a capacitor creates a blinking LED circuit, a classic first IC project.",
    [
      ["Datasheet", "Manufacturer's technical document"],
      ["Pinout", "Diagram showing pin functions"],
      ["DIP", "Dual in-line package for through-hole ICs"],
    ],
    "Always check the absolute maximum ratings in the datasheet before connecting power.",
  ),
  "ei-inductors": M(
    "Inductors store energy in a magnetic field and oppose changes in current. They are used in filters, switch-mode power supplies and chokes. Transformers use magnetic coupling between coils to step AC voltage up or down (Vs/Vp = Ns/Np). Relays use an electromagnet to switch separate circuits, providing isolation between low-voltage control and high-voltage loads.",
    "A 5 V relay module lets a microcontroller switch a 230 V water pump safely, with the control circuit electrically isolated from mains.",
    [
      ["Inductance", "Property opposing current change, in henries"],
      ["Turns ratio", "Ratio of coil turns in a transformer"],
      ["Relay", "Electrically operated switch"],
    ],
    "Always add a flyback diode across relay coils driven by transistors.",
  ),
  "ei-semiconductors": M(
    "Semiconductors like silicon have conductivity between conductors and insulators, which can be controlled by adding impurities (doping). N-type has extra electrons; P-type has 'holes'. A PN junction forms a diode; combinations form transistors. Temperature, light and voltage affect semiconductor behaviour, enabling sensors and solar cells.",
    "Solar cells are large PN junctions: light frees electrons that the junction's electric field pushes into a current, producing electricity.",
    [
      ["Doping", "Adding impurities to change conductivity"],
      ["PN junction", "Boundary between P-type and N-type material"],
      ["Band gap", "Energy needed to free electrons"],
    ],
    "Heat increases leakage current in semiconductors; good cooling improves reliability.",
  ),
  "ei-power-supplies": M(
    "Power supplies provide stable voltage to circuits. Linear regulators (7805, AMS1117) are simple and quiet but waste power as heat: P = (Vin − Vout) × I. Switching regulators (buck, boost) are efficient (85–95%) but more complex and noisier. Adapters, USB supplies, batteries and solar all need appropriate regulation and protection.",
    "Powering a 5 V, 0.5 A circuit from 12 V with a 7805 wastes 3.5 W as heat. A buck converter wastes about 0.3 W and needs no large heatsink.",
    [
      ["Linear regulator", "Regulator dropping excess voltage as heat"],
      ["Buck converter", "Efficient step-down switching regulator"],
      ["Dropout voltage", "Minimum difference between input and output"],
    ],
    "Check the regulator's temperature with your finger carefully; if it is too hot to touch, redesign.",
  ),
  "ei-sensors": M(
    "Sensors convert physical quantities into electrical signals: temperature (thermistor, LM35, DS18B20), light (LDR, photodiode), distance (ultrasonic, IR), motion (PIR, accelerometer), gas, moisture and more. Outputs may be analogue (voltage), digital (on/off) or communicated via protocols (I2C, SPI, UART). Calibration improves accuracy.",
    "A greenhouse system uses soil moisture and temperature sensors to automatically switch irrigation pumps and fans.",
    [
      ["Transducer", "Device converting one form of energy to another"],
      ["Calibration", "Adjusting readings to match true values"],
      ["I2C", "Two-wire communication protocol"],
    ],
    "Read sensor datasheets for supply voltage and output range before connecting to a microcontroller.",
  ),
  "ei-outputs": M(
    "Actuators convert electrical signals into action: LEDs, displays, buzzers, motors (DC, servo, stepper), relays, solenoids and pumps. Many actuators need more current than control circuits supply, so drivers (transistors, MOSFETs, motor driver ICs like L298N) are required. Inductive loads need flyback protection.",
    "A smart door lock uses a servo motor driven by a microcontroller and a buzzer to signal success or failure.",
    [
      ["Actuator", "Device producing movement or output"],
      ["Driver", "Circuit supplying current to a load"],
      ["PWM", "Pulse-width modulation for controlling power"],
    ],
    "Power motors from a separate supply and connect grounds together to avoid resetting your controller.",
  ),
  "ei-digital": M(
    "Digital electronics uses binary states (0 and 1) represented by voltage levels (e.g. 0 V and 5 V or 3.3 V). Logic gates (AND, OR, NOT, NAND, NOR, XOR) implement Boolean functions; combinations create adders, counters, memory and processors. Logic level compatibility matters: a 5 V signal can damage 3.3 V devices without level shifting.",
    "A burglar alarm uses an OR gate so either a door sensor or a window sensor can trigger the siren.",
    [
      ["Boolean logic", "Algebra of true/false values"],
      ["Logic level", "Voltage representing 0 or 1"],
      ["Truth table", "Table showing outputs for all input combinations"],
    ],
    "NAND gates alone can build any logic function; they are 'universal'.",
  ),
  "ei-microcontrollers": M(
    "A microcontroller is a small computer on a chip with CPU, memory and input/output pins. Popular boards include Arduino (ATmega328P), ESP32 (with Wi-Fi/Bluetooth) and Raspberry Pi Pico. They read sensors, make decisions in code and control outputs. Programming uses C/C++ (Arduino IDE), MicroPython or other languages.",
    "An ESP32 reads water tank levels and sends notifications to a phone, preventing pumps from running dry.",
    [
      ["Microcontroller", "Single-chip computer for control tasks"],
      ["GPIO", "General-purpose input/output pin"],
      ["Firmware", "Software running on embedded devices"],
    ],
    "Check pin voltage limits (5 V for Arduino Uno, 3.3 V for ESP32) before connecting sensors.",
  ),
  "ei-signals": M(
    "Signals vary over time; key properties are amplitude, frequency, period, duty cycle and waveform shape (sine, square, triangle). Oscilloscopes display voltage against time, revealing noise, timing and signal quality that multimeters cannot show. Signal integrity matters in fast digital circuits and audio systems.",
    "An oscilloscope shows a PWM signal from an Arduino at 490 Hz with a 25% duty cycle, explaining why an LED appears dimmer.",
    [
      ["Frequency", "Cycles per second (Hz)"],
      ["Duty cycle", "Percentage of time a signal is high"],
      ["Oscilloscope", "Instrument displaying voltage over time"],
    ],
    "Period T = 1/f: a 50 Hz signal repeats every 20 ms.",
  ),
  "ei-solar-system": M(
    "A solar-powered light combines a solar panel, charge controller, battery, LED driver and light sensor (to switch on at dusk). Sizing ensures the panel recharges the battery daily: daily energy use (Wh) ÷ peak sun hours ÷ system efficiency gives panel watts. Protection includes fuses and correct polarity.",
    "A 3 W LED used 8 hours needs 24 Wh daily. With 5 peak sun hours and 70% efficiency, a panel of about 7 W is needed; a 10 W panel provides margin.",
    [
      ["Peak sun hours", "Equivalent hours of full sunlight per day"],
      ["Charge controller", "Regulates battery charging"],
      ["Autonomy", "Days a system runs without sun"],
    ],
    "Size the battery for at least two days of autonomy to cover cloudy weather.",
  ),
  "ei-pcb-intro": M(
    "Prototypes start on breadboards, move to stripboard or perfboard for durability, then to printed circuit boards (PCBs) for reliability and production. PCB design involves schematic capture, footprint selection, layout, routing and generating Gerber files for manufacturing. Products also need enclosures, testing, certification and documentation.",
    "A student's breadboard sensor prototype becomes a compact PCB designed in KiCad and ordered online, ready for field testing.",
    [
      ["Stripboard", "Board with copper strips for soldered prototypes"],
      ["Gerber file", "Manufacturing file format for PCBs"],
      ["Footprint", "Physical pad layout for a component"],
    ],
    "Test thoroughly on a breadboard before ordering PCBs; changes are cheaper early.",
  ),
  "ei-next": M(
    "Next steps include building projects, learning microcontrollers, PCB design, power electronics, embedded programming, IoT and repair skills. Resources: datasheets, online courses, maker communities, local workshops and component suppliers. Career paths include electronics technician, embedded engineer, solar installer, repair specialist and hardware entrepreneur.",
    "A graduate builds a portfolio of five projects (solar light, sensor logger, motor controller, IoT device, PCB) and lands a job at an electronics manufacturer.",
    [
      ["Embedded systems", "Computers built into devices"],
      ["Maker", "Hobbyist who builds hardware projects"],
      ["Portfolio", "Collection showing your projects"],
    ],
    "Document every project with photos, schematics and notes; it becomes your portfolio.",
  ),
};
