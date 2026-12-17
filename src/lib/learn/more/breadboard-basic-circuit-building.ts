import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "bb-what": M(
    "A solderless breadboard has spring clips beneath the holes. In the central area, each column of five holes (a–e and f–j) is connected, with the centre gap separating the two halves so ICs can straddle it. The long power rails along the sides run horizontally; on some full-size boards the rails are split in the middle. Components inserted into the same connected strip are electrically joined.",
    "A student's LED will not light because both legs are in the same five-hole strip, shorting it. Moving one leg to another column fixes the circuit.",
    [
      ["Terminal strip", "Group of five connected holes"],
      ["Power rail", "Long strip for supply and ground"],
      ["Centre channel", "Gap separating the two halves"],
    ],
    "Check whether your board's power rails are split in the middle; bridge them with jumpers if needed.",
  ),
  "bb-tools": M(
    "A basic breadboarding kit includes a breadboard, jumper wires (pre-cut solid wire is neatest), resistor assortment, LEDs, capacitors, buttons, potentiometers, transistors, a 5 V supply (USB or regulator module), a multimeter, wire strippers and tweezers. Use solid-core 22 AWG wire; stranded wire frays and loosens clips. Organise components in labelled boxes.",
    "A school lab gives each group a labelled kit. Time spent searching for parts drops, and more circuits get built per lesson.",
    [
      ["Jumper wire", "Wire for connections on a breadboard"],
      ["Solid-core wire", "Single-strand wire that fits breadboards well"],
      ["Component kit", "Organised collection of parts"],
    ],
    "Cut jumper wires to length so they lie flat; neat circuits are easier to debug.",
  ),
  "bb-power": M(
    "Power options include USB 5 V, a breadboard power module (5 V/3.3 V selectable from a barrel jack), batteries (9 V, AA packs, Li-ion with regulation) and bench supplies with current limiting. Use red for positive and black/blue for ground consistently, add a decoupling capacitor near ICs and avoid exceeding the board's current capability (a few hundred mA is typical for small projects).",
    "A student uses a bench supply set to 5 V with a 100 mA current limit when testing a new circuit. A wiring mistake causes the supply to limit, protecting components.",
    [
      ["Power module", "Plug-in board providing regulated voltages"],
      ["Current limit", "Maximum current setting on a supply"],
      ["Decoupling capacitor", "Capacitor smoothing supply near ICs"],
    ],
    "Connect power last, after checking all wiring.",
  ),
  "bb-led": M(
    "An LED needs a series resistor to limit current: R = (Vsupply − Vf) ÷ I. For a red LED (Vf ≈ 2 V) at 10 mA from 5 V: R = 3 ÷ 0.01 = 300 Ω (use 330 Ω). The longer leg (anode) goes towards positive. Too little resistance burns the LED; too much makes it dim. Typical indicator LEDs use 5–20 mA.",
    "Replacing a 330 Ω resistor with a 1 kΩ resistor reduces current to about 3 mA. The LED is still visible and saves battery life.",
    [
      ["Anode", "Positive LED terminal, longer leg"],
      ["Forward voltage", "Voltage across a lit LED"],
      ["Current-limiting resistor", "Resistor controlling LED current"],
    ],
    "Measure LED current with your multimeter in series to verify the calculation.",
  ),
  "bb-series-parallel": M(
    "LEDs in series share one current, and their forward voltages add: two red LEDs need about 4 V plus resistor headroom. LEDs in parallel should each have their own resistor because slight Vf differences cause uneven current sharing. Series strings save current; parallel branches allow independent failure without darkening others.",
    "An LED sign uses strings of three LEDs in series with one resistor each, powered from 12 V, reducing total current compared with all LEDs in parallel.",
    [
      ["Series string", "LEDs connected end to end"],
      ["Current sharing", "How current divides between branches"],
      ["Headroom", "Extra voltage left for the resistor"],
    ],
    "Never put LEDs in parallel with one shared resistor; one LED will take most of the current.",
  ),
  "bb-buttons": M(
    "Buttons and switches connect or disconnect circuits. Inputs to logic ICs and microcontrollers must never 'float', so use pull-up resistors (default high, pressed = low) or pull-down resistors (default low, pressed = high), typically 10 kΩ. Mechanical switches bounce, producing rapid on/off transitions; debounce with a capacitor or in software.",
    "A button connected to an Arduino without a pull-up triggers randomly when someone's hand comes near. Adding a 10 kΩ pull-up (or INPUT_PULLUP) fixes it.",
    [
      ["Floating input", "Unconnected input with unpredictable state"],
      ["Pull-up resistor", "Resistor holding input high by default"],
      ["Debouncing", "Removing switch bounce effects"],
    ],
    "Tactile buttons have four legs in two connected pairs; check which pairs connect with your meter.",
  ),
  "bb-pot": M(
    "A potentiometer is a variable resistor with three terminals: two ends and a wiper. Used as a voltage divider (ends to supply and ground), the wiper outputs a variable voltage, perfect for analogue inputs. Used as a rheostat (one end and wiper), it varies resistance. Linear (B) pots change evenly; logarithmic (A) pots suit audio volume.",
    "A pot connected to an Arduino analogue pin controls LED brightness via PWM, a common first interactive project.",
    [
      ["Wiper", "Moving contact of a potentiometer"],
      ["Voltage divider", "Circuit producing a fraction of a voltage"],
      ["Taper", "How resistance changes with rotation"],
    ],
    "Do not connect a pot's wiper directly to a supply with the end at ground at minimum position; it can short. Add a series resistor for current-limiting uses.",
  ),
  "bb-measure": M(
    "Debugging on breadboards: check power rails first, verify each connection against the schematic, measure voltages at key points, look for components in wrong rows, check orientation of polarised parts and ICs, and test continuity of suspicious jumper wires (they can break internally). Build and test in small stages rather than all at once.",
    "A 555 circuit fails. Measuring pin 8 shows 0 V because the power rail on that half of the board is not connected. One jumper fixes it.",
    [
      ["Stage testing", "Testing each part before adding more"],
      ["Orientation", "Correct direction of polarised components"],
      ["Rail check", "Verifying supply voltage on rails"],
    ],
    "Take a photo of a working circuit before modifying it; you can always return to it.",
  ),
  "bb-regulator": M(
    "A linear regulator like the LM7805 provides a stable 5 V from 7–20 V input. It needs input and output capacitors (e.g. 0.33 µF and 0.1 µF ceramic, plus electrolytic for bulk). Dropout means input must stay about 2 V above output. Power dissipated is (Vin − Vout) × I; at higher currents a heatsink is needed. LDO regulators like AMS1117-3.3 provide 3.3 V with lower dropout.",
    "A 9 V battery powering a 5 V circuit drawing 100 mA through a 7805 dissipates 0.4 W, fine without heatsink. At 500 mA it would be 2 W and need cooling.",
    [
      ["7805", "Common 5 V linear regulator"],
      ["Dropout voltage", "Minimum input–output difference"],
      ["LDO", "Low-dropout regulator"],
    ],
    "Check the 7805 pinout: input, ground, output (left to right facing the label).",
  ),
  "bb-ldr": M(
    "An LDR (light-dependent resistor) decreases resistance as light increases. In a voltage divider with a fixed resistor, the output voltage changes with light. Feeding this into a transistor or comparator switches a load such as an LED at dusk. Choosing the fixed resistor near the LDR's resistance at the switching light level gives the best sensitivity.",
    "A night light circuit turns an LED on when the room gets dark, using an LDR, 10 kΩ resistor and a transistor.",
    [
      ["LDR", "Light-dependent resistor"],
      ["Threshold", "Point where a circuit switches"],
      ["Sensitivity", "How strongly output changes with input"],
    ],
    "Shade the LDR with your hand and measure the divider voltage to see the range.",
  ),
  "bb-transistor": M(
    "A transistor switch lets a small control current switch a larger load. For an NPN BJT, connect emitter to ground, the load between supply and collector, and a base resistor from the control signal. Ensure enough base current to saturate: Ib ≈ Ic ÷ (hFE/5) for reliability. Add a flyback diode across inductive loads like relays and motors.",
    "A 5 V Arduino pin switches a 12 V relay through a 2N2222 transistor with a 1 kΩ base resistor and a 1N4007 flyback diode.",
    [
      ["Saturation", "Transistor fully on"],
      ["Base resistor", "Limits base current"],
      ["Flyback diode", "Protects against inductive spikes"],
    ],
    "Measure collector–emitter voltage when on; below about 0.2 V means the transistor is saturated.",
  ),
  "bb-555-astable": M(
    "In astable mode the 555 continuously oscillates. Frequency f ≈ 1.44 ÷ ((R1 + 2R2) × C). High time = 0.693 × (R1 + R2) × C; low time = 0.693 × R2 × C. Duty cycle is always above 50% in the basic circuit. The 555 can drive LEDs, buzzers or provide clock signals for other circuits.",
    "With R1 = 1 kΩ, R2 = 10 kΩ and C = 47 µF, the 555 flashes an LED about 1.5 times per second.",
    [
      ["Astable", "Continuously oscillating mode"],
      ["Duty cycle", "Percentage of time output is high"],
      ["Timing capacitor", "Capacitor setting the timing"],
    ],
    "Use a 10 nF capacitor on pin 5 to ground to improve stability.",
  ),
  "bb-555-mono": M(
    "In monostable mode the 555 produces one output pulse when triggered by a low pulse on pin 2. Pulse duration t = 1.1 × R × C. It is used for timers, delays, debouncing and one-shot events. The trigger must return high before the pulse ends, or the output stays high.",
    "A 100 kΩ resistor and 100 µF capacitor create an 11-second timer that keeps a light on after a button press.",
    [
      ["Monostable", "One-shot pulse mode"],
      ["Trigger", "Input starting the pulse"],
      ["Pulse width", "Duration of the output pulse"],
    ],
    "Electrolytic capacitor tolerance affects timing; measure actual time and adjust R.",
  ),
  "bb-sound": M(
    "Active buzzers contain their own oscillator and beep when powered; passive buzzers or speakers need an oscillating signal (e.g. from a 555 or microcontroller tone()). Frequency determines pitch. Use a transistor if more current is needed. Piezo elements are efficient; small speakers need series resistance or amplification.",
    "A passive buzzer driven by a 555 in astable mode at 1 kHz creates an alarm tone; changing R2 alters the pitch.",
    [
      ["Active buzzer", "Buzzer with built-in oscillator"],
      ["Passive buzzer", "Needs external oscillating signal"],
      ["Pitch", "Perceived frequency of sound"],
    ],
    "Test whether a buzzer is active by connecting it to DC: an active one beeps, a passive one clicks.",
  ),
  "bb-capacitor-lab": M(
    "Capacitor charging follows an exponential curve: after one time constant τ = R × C, the capacitor reaches about 63% of supply voltage; after 5τ, about 99%. Discharging follows the same curve downward. Measuring voltage over time with a multimeter and stopwatch (or a microcontroller logging values) demonstrates this behaviour clearly.",
    "With R = 100 kΩ and C = 100 µF, τ = 10 s. Students measure 3.15 V after about 10 s on a 5 V supply, confirming theory.",
    [
      ["Time constant τ", "R × C, time to 63% charge"],
      ["Exponential", "Changing rapidly at first then slowing"],
      ["Discharge", "Capacitor releasing stored charge"],
    ],
    "Use large R and C values to make the charging slow enough to measure by hand.",
  ),
  "bb-logic": M(
    "Logic ICs (74HC08 AND, 74HC32 OR, 74HC04 NOT, 74HC00 NAND) contain multiple gates. Connect VCC (pin 14) and GND (pin 7), tie unused inputs to a defined level and use pull-down resistors with buttons. LEDs with resistors show outputs. Building truth tables on a breadboard makes Boolean logic tangible.",
    "Two buttons and a 74HC08 AND gate create a 'two-hand safety' circuit: the LED (representing a machine) lights only when both buttons are pressed.",
    [
      ["Logic IC", "Chip containing logic gates"],
      ["VCC / GND", "Supply and ground pins"],
      ["Truth table", "Output for every input combination"],
    ],
    "Never leave CMOS inputs floating; they can oscillate and consume extra current.",
  ),
  "bb-opamp": M(
    "An op-amp as a comparator outputs high when the non-inverting (+) input exceeds the inverting (−) input, and low otherwise. With a sensor divider on one input and a reference (set by a potentiometer) on the other, it switches cleanly at a threshold. Adding hysteresis (positive feedback) prevents chattering near the threshold. LM358 and LM393 are common.",
    "A temperature alarm compares a thermistor divider with a pot-set reference; when temperature rises past the setting, the LM393 output turns on a buzzer.",
    [
      ["Comparator", "Circuit comparing two voltages"],
      ["Reference voltage", "Fixed voltage for comparison"],
      ["Hysteresis", "Different switching points for rising and falling"],
    ],
    "LM393 has an open-collector output; it needs a pull-up resistor.",
  ),
  "bb-arduino": M(
    "Arduino boards connect to breadboards with jumper wires: 5V and GND to power rails, digital pins to LEDs (with resistors) and buttons, analogue pins to sensors. Keep a common ground between Arduino and external circuits. Each pin can supply about 20 mA safely; use transistors for larger loads. Code uses pinMode(), digitalWrite(), digitalRead() and analogRead().",
    "A traffic light model uses three LEDs on pins 9–11 and a pedestrian button with INPUT_PULLUP, teaching both wiring and timing logic.",
    [
      ["Digital pin", "Pin reading or writing HIGH/LOW"],
      ["Analogue pin", "Pin reading varying voltage"],
      ["Common ground", "Shared 0 V reference"],
    ],
    "Disconnect power before changing wiring to avoid accidental shorts.",
  ),
  "bb-esp32": M(
    "ESP32 boards run at 3.3 V logic, so 5 V signals can damage pins; use voltage dividers or level shifters. Some pins have special functions (boot strapping, input-only GPIO 34–39, ADC2 unusable with Wi-Fi). Wide ESP32 boards may cover both sides of a breadboard; use two breadboards or a narrower board. Provide a stable supply because Wi-Fi causes current spikes.",
    "An ESP32 weather node uses a DHT22 on GPIO 4 and a voltage divider to read a 5 V sensor output safely on GPIO 34.",
    [
      ["3.3 V logic", "High level is about 3.3 V"],
      ["Level shifter", "Converts between logic voltages"],
      ["Strapping pin", "Pin affecting boot mode"],
    ],
    "Avoid GPIO 0, 2, 12 and 15 for inputs that might change boot behaviour.",
  ),
  "bb-modules": M(
    "Modules (sensor boards, displays, relay boards, RTCs) simplify building by including support components. Read the module pinout: VCC, GND and signal pins (digital, analogue, I2C SDA/SCL, SPI). Check voltage compatibility and whether pull-ups are included. Libraries simplify code. I2C modules share two wires and each has an address.",
    "An I2C 16×2 LCD and a BME280 sensor share the same SDA and SCL lines on an Arduino, each with its own address.",
    [
      ["Module", "Small board with a component and support parts"],
      ["I2C address", "Unique ID for an I2C device"],
      ["Library", "Pre-written code for a device"],
    ],
    "Run an I2C scanner sketch to discover module addresses.",
  ),
  "bb-motor": M(
    "Motors draw high currents, especially when starting or stalled, and create electrical noise. Use driver ICs (L298N, TB6612) or MOSFETs for DC motors; servos take a PWM control signal but need a separate 5 V supply with enough current. Connect grounds together, add capacitors across motor terminals and use flyback protection.",
    "A robot resets whenever motors start. Powering motors from a separate battery with a shared ground solves the problem.",
    [
      ["Motor driver", "Circuit controlling motor direction and speed"],
      ["Stall current", "Current when motor is blocked"],
      ["Servo", "Motor with position control"],
    ],
    "Never power motors directly from Arduino pins.",
  ),
  "bb-project-alarm": M(
    "A security alarm combines sensors (PIR motion, magnetic door switch), logic or a microcontroller, a buzzer or siren, an indicator LED and an arming switch or keypad. Design considerations: false alarm prevention (delays, sensor placement), power backup and tamper detection. Build in stages: sensor test, output test, logic, then integration.",
    "A student's shop alarm uses a PIR and door reed switch with an Arduino. A 20-second entry delay lets the owner disarm it with a code.",
    [
      ["PIR sensor", "Detects motion through infrared changes"],
      ["Reed switch", "Magnetic switch for doors and windows"],
      ["Entry delay", "Time before alarm sounds after entry"],
    ],
    "PIR sensors need 30–60 seconds to stabilise after power-up.",
  ),
  "bb-project-weather": M(
    "A mini weather station measures temperature, humidity and pressure (DHT22, BME280), maybe light and rain, displays values on an LCD or OLED and optionally logs or uploads data. Consider sensor placement (shade, airflow), sampling interval, accuracy and calibration, and power (battery or solar).",
    "A school weather station logs data every 10 minutes and uploads it to a dashboard, letting students compare readings with official forecasts.",
    [
      ["Sampling interval", "Time between readings"],
      ["Data logging", "Recording measurements over time"],
      ["Calibration", "Correcting sensor readings"],
    ],
    "Shield temperature sensors from direct sunlight to avoid false high readings.",
  ),
  "bb-documentation": M(
    "Documentation turns a breadboard experiment into a reproducible design: schematic, parts list (BOM), photos, measurements, code and notes on problems solved. Moving to permanent builds uses stripboard, perfboard or PCBs, which improve reliability. Transfer carefully, checking each connection against the schematic.",
    "A student documents her alarm circuit in a notebook and Fritzing, then builds it on stripboard. Months later she can still repair and improve it.",
    [
      ["BOM", "Bill of materials: list of parts"],
      ["Stripboard", "Prototype board with copper strips"],
      ["Reproducible", "Can be built again from documentation"],
    ],
    "Photograph the breadboard from above with good light before taking it apart.",
  ),
  "bb-capstone": M(
    "A capstone circuit project involves defining a problem, writing requirements, designing the circuit (calculations and schematic), breadboarding, testing against requirements, iterating, documenting and presenting. Good projects solve real local problems: water level alerts, solar indicators, automatic lights, safety alarms.",
    "A team designs a water tank level indicator with LEDs and a buzzer for full and empty levels, tests it on a breadboard and presents calculations and test results.",
    [
      ["Requirement", "What the design must achieve"],
      ["Iteration", "Repeated improvement cycles"],
      ["Test plan", "Planned checks proving requirements are met"],
    ],
    "Write the test plan before building; it keeps the design focused on requirements.",
  ),
};
