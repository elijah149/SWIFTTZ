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
  slug: "breadboard-basic-circuit-building",
  app: "breadboard",
  title: E("Breadboard & Basic Circuit Building"),
  tagline: E(
    "Build real circuits without soldering: how breadboards work, power rails, LEDs, buttons, sensors, transistors, 555 timers, logic, op-amps and microcontrollers, with a build-and-calculate lab in every lesson.",
  ),
  chapters: [
    chapter("Breadboard basics", "beginner", [
      L(
        "bb-what",
        "How a breadboard works",
        8,
        "A breadboard lets you build and change circuits quickly by pushing component leads and wires into connected holes.",
        TABLE(
          ["Part", "How it's connected"],
          ["Terminal strips (rows a–e, f–j)", "Each column of 5 holes is connected"],
          ["Centre gap (ravine)", "Separates the two halves; ICs straddle it"],
          ["Power rails (+ red, − blue)", "Long horizontal lines connected along the board"],
          ["Split rails (some boards)", "Rails break in the middle; bridge with jumpers"],
        ),
        {
          about: [
            "Inside are metal spring clips. Five holes in a vertical group share one clip, so anything plugged into them is connected.",
            "Full-size boards have 830 tie points; half-size boards have 400. Mini boards (170) are good for small sensor modules.",
            "Breadboards are for low-voltage, low-current prototypes (typically under ~1 A and under 30 V). Not for mains or high-power circuits.",
          ],
          steps: [
            "Identify the terminal strips and rails.",
            "Check whether rails are split.",
            "Insert a resistor across two columns.",
            "Use continuity to confirm connections.",
            "Plan component placement before inserting.",
          ],
          example:
            "A beginner places both legs of an LED in the same 5-hole column: the LED is shorted and never lights. Moving one leg to the next column fixes it.",
          mistakes: [
            "Both legs of a component in the same column.",
            "Assuming rails are continuous when they're split.",
            "High-current loads on breadboards.",
          ],
          practice: [
            "Use continuity mode to map your breadboard.",
            "Find whether your rails are split.",
            "Draw a breadboard diagram from memory.",
          ],
        },
        [
          Q(
            "Holes a–e in one column are…",
            ["Connected together", "Isolated", "Connected to the rails", "Connected to j"],
            0,
            "Spring clip.",
          ),
          Q(
            "The centre gap is for…",
            ["Straddling ICs", "Power", "Decoration", "Ground only"],
            0,
            "DIP chips.",
          ),
          Q(
            "Breadboards are suitable for…",
            ["Low-voltage prototypes", "Mains circuits", "100 A loads", "Welding"],
            0,
            "Light duty.",
          ),
        ],
        matchLab(
          "Connected or not connected?",
          ["Connected", "Not connected"],
          [
            ["Holes 10a and 10e", "Connected"],
            ["Holes 10e and 10f (across the gap)", "Not connected"],
            ["Holes 10a and 11a", "Not connected"],
            ["Two holes on the same + rail (unsplit)", "Connected"],
            ["+ rail and − rail", "Not connected"],
            ["Holes 25b and 25d", "Connected"],
          ],
          "Columns of five connect; gaps and neighbouring columns don't.",
        ),
      ),
      L(
        "bb-tools",
        "Tools and parts for breadboarding",
        7,
        "A small kit lets you build hundreds of circuits.",
        UL(
          "Breadboard (830 points) and jumper wires (male-male, male-female).",
          "Resistor assortment (E12), LEDs, buttons, potentiometers.",
          "Capacitors (ceramic and electrolytic), diodes, transistors.",
          "ICs: 555, LM358, 74HC series.",
          "Power: 9 V battery clip, breadboard power module (3.3/5 V), USB.",
          "Multimeter, wire stripper, small pliers.",
        ),
        {
          about: [
            "Breadboard power modules plug into the rails and provide 5 V and 3.3 V from a USB or barrel input. Check each rail's jumper setting before connecting chips.",
            "Pre-cut solid jumper wires keep circuits neat and easy to debug. Dupont wires are flexible but can loosen.",
            "Store parts in labelled boxes. Organisation saves hours of searching.",
          ],
          steps: [
            "List what you have.",
            "Organise parts by type and value.",
            "Set up a power module.",
            "Measure rail voltages.",
            "Keep the multimeter nearby.",
          ],
          example:
            "A student's kit cost about TSh 60,000 from a Kariakoo electronics shop: breadboard, 120 jumpers, resistors, LEDs, buttons, sensors and an Arduino Nano. It's enough for this whole course.",
          mistakes: [
            "Messy, unlabelled parts.",
            "Power module jumpers set to the wrong voltage.",
            "Long tangled wires.",
          ],
          practice: [
            "Organise your kit.",
            "Measure the power module outputs.",
            "Make a list of missing parts.",
          ],
        },
        [
          Q(
            "A breadboard power module usually gives…",
            ["5 V and 3.3 V", "230 V", "48 V", "1.5 V only"],
            0,
            "Common logic voltages.",
          ),
          Q(
            "Neat, short jumpers help…",
            ["Debugging", "Nothing", "Increase current", "Change values"],
            0,
            "Clarity.",
          ),
          Q(
            "Most useful measuring tool?",
            ["Multimeter", "Ruler", "Scale", "Compass"],
            0,
            "Measure everything.",
          ),
        ],
        matchLab(
          "Group the kit items.",
          ["Passive components", "Active/ICs", "Tools and power"],
          [
            ["Resistors", "Passive components"],
            ["NE555 timer", "Active/ICs"],
            ["Multimeter", "Tools and power"],
            ["Ceramic capacitors", "Passive components"],
            ["BC547 transistor", "Active/ICs"],
            ["Breadboard power module", "Tools and power"],
          ],
          "Passive parts, active devices, tools.",
        ),
      ),
      L(
        "bb-power",
        "Powering your breadboard safely",
        8,
        "Correct, stable power is the foundation of every circuit.",
        UL(
          "Choose voltage for your parts (5 V logic, 3.3 V for ESP32 parts).",
          "Red rail = +, blue rail = − (GND).",
          "Measure rail voltage before adding parts.",
          "Use a fuse or current-limited supply.",
          "Add a 100 µF capacitor across rails.",
          "Disconnect power when changing wiring.",
        ),
        {
          about: [
            "9 V batteries are convenient but weak for higher currents; USB 5 V supplies or bench supplies are better for longer experiments.",
            "A current-limited bench supply (e.g. set to 200 mA) protects circuits during first power-up: if something is wrong, the supply limits current instead of burning parts.",
            "Never connect two different supply voltages to the same rail. Keep 5 V and 3.3 V rails clearly separated.",
          ],
          steps: [
            "Choose the supply.",
            "Connect + and − to the rails.",
            "Measure rail voltage.",
            "Add a bulk capacitor.",
            "Power off before wiring changes.",
          ],
          example:
            "An ESP32 sensor module dies when placed on a 5 V rail meant for an Arduino. Labelling rails and using a 3.3 V rail for 3.3 V parts prevents repeats.",
          mistakes: ["Reversed polarity.", "Mixed voltages on one rail.", "Wiring while powered."],
          practice: [
            "Measure rail voltages.",
            "Label your rails with tape.",
            "Set up a current limit on a bench supply (if available).",
          ],
        },
        [
          Q(
            "Blue/black rail is usually…",
            ["Ground (−)", "Positive", "3.3 V only", "AC"],
            0,
            "Convention.",
          ),
          Q(
            "Why add a capacitor across rails?",
            ["Smooth supply dips/noise", "Increase voltage", "Store data", "Decoration"],
            0,
            "Decoupling.",
          ),
          Q(
            "First power-up with a bench supply set to low current helps…",
            ["Protect parts if there's a mistake", "Increase speed", "Nothing", "Change colours"],
            0,
            "Current limit.",
          ),
        ],
        orderLab(
          "Order the steps to power a new breadboard circuit.",
          [
            "Choose the correct supply voltage",
            "Connect + to the red rail and − to the blue rail",
            "Measure rail voltage with no parts",
            "Add a bulk capacitor across the rails",
            "Place components with power off",
            "Power on and measure again",
          ],
          "Set up → measure → build → test.",
        ),
      ),
      L(
        "bb-led",
        "Your first circuit: LED and resistor",
        9,
        "An LED with a current-limiting resistor is the 'Hello World' of electronics.",
        UL(
          "Power rail 5 V → resistor (220–330 Ω) → LED anode (long leg).",
          "LED cathode (short leg, flat side) → GND rail.",
          "Check polarity before powering.",
          "Calculate resistor: R = (Vs − Vf) ÷ I.",
          "Try different resistors and compare brightness.",
          "Measure current with a multimeter.",
        ),
        {
          about: [
            "LEDs need resistors because their current rises sharply above the forward voltage. Without a resistor, the LED overheats and fails.",
            "Higher resistance → lower current → dimmer but longer-lasting LED. 220 Ω at 5 V gives about 13 mA for a red LED.",
            "Polarity: if the LED doesn't light, try reversing it. A reversed LED doesn't conduct (and isn't harmed at low voltages).",
          ],
          steps: [
            "Place resistor from + rail to a column.",
            "Place LED anode in that column.",
            "Cathode to the GND rail.",
            "Power on.",
            "Measure current.",
          ],
          example:
            "With 220 Ω, a red LED (2 V) on 5 V draws 13.6 mA and is bright. With 1 kΩ it draws 3 mA: dimmer but fine as an indicator.",
          mistakes: ["No resistor.", "LED reversed.", "Both legs in the same column."],
          practice: [
            "Build the LED circuit.",
            "Try 220 Ω, 1 kΩ and 10 kΩ.",
            "Measure current for each.",
          ],
        },
        [
          Q(
            "LED long leg is…",
            ["Anode (+)", "Cathode (−)", "Ground", "Unconnected"],
            0,
            "Polarity.",
          ),
          Q(
            "Why does an LED need a resistor?",
            ["To limit current", "To increase voltage", "To change colour", "To store energy"],
            0,
            "Protection.",
          ),
          Q(
            "Higher resistor value makes the LED…",
            ["Dimmer", "Brighter", "Different colour", "Explode"],
            0,
            "Less current.",
          ),
        ],
        calcLab(
          "LED current with different resistors (5 V, red LED Vf = 2 V).",
          [
            { label: "220 Ω: current (mA)", answer: 13.64, tol: 0.003, unit: "mA" },
            { label: "1 kΩ: current (mA)", answer: 3, tol: 0, unit: "mA" },
            { label: "Resistor for exactly 15 mA (Ω)", answer: 200, tol: 0, unit: "Ω" },
          ],
          "3 ÷ 220; 3 ÷ 1000; 3 ÷ 0.015.",
        ),
      ),
      L(
        "bb-series-parallel",
        "Series and parallel LEDs",
        9,
        "Connecting several LEDs teaches how voltage and current behave in series and parallel.",
        UL(
          "Series LEDs: forward voltages add; one resistor; same current.",
          "Parallel LEDs: each needs its own resistor.",
          "Supply must exceed total forward voltage for series.",
          "Measure voltage across each LED.",
          "Compare brightness.",
          "Mixing LED colours in parallel without resistors causes uneven current.",
        ),
        {
          about: [
            "Two red LEDs in series on 5 V: 2 V + 2 V = 4 V, leaving 1 V for the resistor. At 10 mA, R = 100 Ω.",
            "Three white LEDs (3.2 V each) can't run in series on 5 V (9.6 V needed). Use parallel with individual resistors, or a higher supply.",
            "Parallel LEDs sharing one resistor hog current unevenly because forward voltages differ. Give each its own resistor.",
          ],
          steps: [
            "Build 2 LEDs in series with one resistor.",
            "Measure each LED's voltage.",
            "Build 3 LEDs in parallel with individual resistors.",
            "Measure total current.",
            "Compare designs.",
          ],
          example:
            "A 12 V LED strip uses groups of 3 LEDs in series with one resistor per group, repeated in parallel. This balances efficiency and safety.",
          mistakes: [
            "One resistor for parallel LEDs.",
            "Supply below total forward voltage.",
            "Ignoring total current.",
          ],
          practice: [
            "Calculate resistors for series and parallel LED circuits.",
            "Build both and measure.",
            "Design a 12 V LED group.",
          ],
        },
        [
          Q(
            "In series, LED forward voltages…",
            ["Add", "Stay the same", "Halve", "Cancel"],
            0,
            "Sum.",
          ),
          Q(
            "Parallel LEDs should have…",
            ["Individual resistors", "One shared resistor", "No resistors", "A capacitor only"],
            0,
            "Balance.",
          ),
          Q(
            "Three white LEDs (3.2 V) in series need at least…",
            ["9.6 V", "5 V", "3.2 V", "1.5 V"],
            0,
            "Sum.",
          ),
        ],
        calcLab(
          "LED string design.",
          [
            {
              label: "2 red LEDs (2 V each) in series on 5 V at 10 mA: resistor (Ω)",
              answer: 100,
              tol: 0,
              unit: "Ω",
            },
            {
              label: "3 red LEDs in series on 12 V at 20 mA: resistor (Ω)",
              answer: 300,
              tol: 0,
              unit: "Ω",
            },
            {
              label: "4 parallel branches of 20 mA: total current (mA)",
              answer: 80,
              tol: 0,
              unit: "mA",
            },
          ],
          "(5−4)/0.01; (12−6)/0.02; 4 × 20.",
        ),
      ),
      L(
        "bb-buttons",
        "Buttons, switches and pull resistors",
        9,
        "Buttons let users control circuits. Pull-up and pull-down resistors give inputs a clear state.",
        UL(
          "Tactile buttons have 4 legs in 2 connected pairs.",
          "Place them across the centre gap.",
          "Simple: battery → button → resistor → LED.",
          "Microcontroller input: use pull-down (10 kΩ to GND) or pull-up (10 kΩ to VCC).",
          "Debounce: buttons 'bounce' for a few ms.",
          "Slide and toggle switches for on/off.",
        ),
        {
          about: [
            "Tactile switch pins: legs on the same side across the long dimension are always connected; pressing connects the two pairs. Placing the button across the gap avoids confusion.",
            "Pull-up wiring: input to VCC through 10 kΩ, button to GND. Not pressed = HIGH, pressed = LOW. Arduino's INPUT_PULLUP enables an internal pull-up.",
            "Bounce: contacts vibrate, producing multiple quick pulses. Software delays (~20–50 ms) or an RC filter (10 kΩ + 100 nF) clean the signal.",
          ],
          steps: [
            "Identify button leg pairs with continuity.",
            "Place across the gap.",
            "Build an LED controlled by the button.",
            "Add a pull-down for a microcontroller input.",
            "Test and observe bounce (if you have a scope).",
          ],
          example:
            "A visitor counter counts 3–5 people per press. Adding a 30 ms software debounce makes each press count once.",
          mistakes: [
            "Button rotated 90° (always connected).",
            "Floating inputs without pull resistors.",
            "No debounce.",
          ],
          practice: [
            "Map button legs with continuity.",
            "Build a pull-down input.",
            "Calculate an RC debounce time.",
          ],
        },
        [
          Q(
            "With a pull-up resistor, an unpressed button reads…",
            ["HIGH", "LOW", "Random", "AC"],
            0,
            "Pulled to VCC.",
          ),
          Q("Typical pull resistor value?", ["10 kΩ", "1 Ω", "10 MΩ always", "0 Ω"], 0, "Common."),
          Q(
            "Debouncing fixes…",
            ["Multiple counts from one press", "Low voltage", "Overheating", "Colour"],
            0,
            "Contact bounce.",
          ),
        ],
        calcLab(
          "Pull resistors and debounce.",
          [
            {
              label: "Current through a 10 kΩ pull-up at 5 V when pressed (mA)",
              answer: 0.5,
              tol: 0,
              unit: "mA",
            },
            { label: "Same at 3.3 V (mA)", answer: 0.33, tol: 0.003, unit: "mA" },
            {
              label: "RC debounce time constant: 10 kΩ × 100 nF (ms)",
              answer: 1,
              tol: 0,
              unit: "ms",
            },
          ],
          "5/10k; 3.3/10k; 10,000 × 0.0000001 = 0.001 s.",
        ),
      ),
      L(
        "bb-pot",
        "Potentiometers and variable control",
        8,
        "Potentiometers are adjustable resistors used for brightness, volume and setting levels.",
        UL(
          "Three pins: two ends and a wiper (middle).",
          "As a voltage divider: ends to VCC and GND, wiper gives 0–VCC.",
          "As a variable resistor: use one end and the wiper.",
          "Values: 10 kΩ is common for dividers.",
          "Trimpots: small, screwdriver-adjusted.",
          "Read the wiper with an analog input.",
        ),
        {
          about: [
            "Dimming an LED with a potentiometer in series wastes power but works for simple demos. Better: pot → microcontroller → PWM.",
            "Keep a fixed series resistor with the pot so that turning it to zero doesn't over-current the LED.",
            "Linear (B) vs logarithmic (A) taper: B for sensors and controls; A for audio volume.",
          ],
          steps: [
            "Identify pins.",
            "Wire as a voltage divider.",
            "Measure wiper voltage while turning.",
            "Wire an LED with fixed resistor + pot.",
            "Read the pot with Arduino analogRead.",
          ],
          example:
            "A solar charger test rig uses a 10 kΩ pot divider to simulate sensor voltages between 0 and 5 V, letting the student test threshold code without real sensors.",
          mistakes: [
            "No fixed resistor with LED + pot.",
            "Confusing wiper with end pins.",
            "Using audio taper for linear controls.",
          ],
          practice: [
            "Measure wiper voltage at 5 positions.",
            "Build an LED dimmer.",
            "Map analogRead values to 0–100%.",
          ],
        },
        [
          Q(
            "The potentiometer's middle pin is…",
            ["The wiper", "Always ground", "Always VCC", "Unused"],
            0,
            "Variable output.",
          ),
          Q(
            "Pot as a divider gives…",
            ["0 V to VCC", "Only VCC", "Only 0 V", "AC"],
            0,
            "Adjustable voltage.",
          ),
          Q(
            "Why keep a fixed resistor with an LED dimmer pot?",
            [
              "Prevent overcurrent at minimum resistance",
              "Increase brightness",
              "Change colour",
              "No reason",
            ],
            0,
            "Protection.",
          ),
        ],
        calcLab(
          "Potentiometer divider (10 kΩ pot, 5 V).",
          [
            { label: "Wiper at 25% from GND: voltage (V)", answer: 1.25, tol: 0, unit: "V" },
            {
              label: "Arduino analogRead at 1.25 V (10-bit, 5 V ref)",
              answer: 255.75,
              tol: 0.003,
              unit: "",
            },
            { label: "Current through the 10 kΩ pot (mA)", answer: 0.5, tol: 0, unit: "mA" },
          ],
          "5 × 0.25; 1.25/5 × 1023; 5/10k.",
        ),
      ),
      L(
        "bb-measure",
        "Measuring and debugging on a breadboard",
        9,
        "Most breadboard problems are wiring mistakes. Measuring systematically finds them.",
        UL(
          "Check power rails first.",
          "Check each connection matches the schematic.",
          "Use continuity to check jumper wires.",
          "Measure voltages at component pins.",
          "Push parts fully into holes (loose contacts).",
          "Rebuild neatly if wiring is chaotic.",
        ),
        {
          about: [
            "Common faults: split rails not bridged, components in the wrong row, loose legs, broken jumpers, reversed polarity, missing ground.",
            "Probe component legs directly, not the hole next to them, to avoid measuring the wrong node.",
            "Neat wiring (short, colour-coded jumpers) makes debugging much faster.",
          ],
          steps: [
            "Compare to the schematic.",
            "Measure rails.",
            "Check each node.",
            "Find the first wrong reading.",
            "Fix and retest.",
          ],
          example:
            "A 555 circuit doesn't blink. The upper half of the ground rail reads floating: the rail is split in the middle. A jumper across the split fixes it.",
          mistakes: [
            "Not checking split rails.",
            "Spaghetti wiring.",
            "Assuming new jumpers are good.",
          ],
          practice: [
            "Deliberately insert 3 faults in a circuit and find them.",
            "Rebuild a messy circuit neatly.",
            "Test all your jumpers.",
          ],
        },
        [
          Q(
            "Most common breadboard fault?",
            ["Wiring mistakes", "Broken ICs always", "Bad luck", "Too much light"],
            0,
            "Check wiring.",
          ),
          Q(
            "Split rails need…",
            ["A jumper to bridge them", "Nothing", "Tape", "A capacitor"],
            0,
            "Continuity.",
          ),
          Q(
            "Neat wiring helps…",
            ["Faster debugging", "Lower voltage", "More current", "Nothing"],
            0,
            "Visibility.",
          ),
        ],
        orderLab(
          "Order the breadboard debugging steps.",
          [
            "Compare wiring with the schematic",
            "Measure power rail voltages",
            "Check ground continuity to all parts",
            "Measure voltages at component pins",
            "Test suspect jumpers with continuity",
            "Fix the fault and retest",
          ],
          "Plan → power → ground → nodes → wires → fix.",
        ),
      ),
    ]),
    chapter("Building useful circuits", "intermediate", [
      L(
        "bb-regulator",
        "Build a regulated 5 V supply",
        9,
        "Many projects run from a 9–12 V battery or adapter but need a steady 5 V. A 7805 regulator on the breadboard provides it.",
        UL(
          "7805 pins (facing the label): Input, Ground, Output.",
          "Input capacitor 0.33 µF (or 10 µF) from IN to GND.",
          "Output capacitor 0.1 µF (plus 100 µF bulk) from OUT to GND.",
          "Input must be at least ~7 V.",
          "Add a power LED with resistor on the output.",
          "Check heat: P = (Vin − 5) × I.",
        ),
        {
          about: [
            "The 7805 is simple and robust but inefficient at large voltage drops. At 12 V in and 300 mA out it dissipates 2.1 W and gets hot; add a heatsink or use a buck module.",
            "Reverse-polarity protection: a 1N4007 in series with the input protects the circuit if the battery is connected backwards (costs ~0.7 V).",
            "For 3.3 V, use an AMS1117-3.3 or similar LDO regulator; check its pinout, which differs from the 7805.",
          ],
          steps: [
            "Identify the regulator pins.",
            "Add input and output capacitors.",
            "Connect a 9 V battery through a protection diode.",
            "Measure output voltage with no load.",
            "Add a load and check voltage and temperature.",
          ],
          example:
            "A student powers an Arduino-free 555 project from a 12 V solar battery. A 7805 with capacitors gives a stable 5.0 V; with 50 mA load it barely warms up (0.35 W).",
          mistakes: [
            "Wrong pin order.",
            "No capacitors (oscillation).",
            "Large currents without a heatsink.",
          ],
          practice: [
            "Build the 7805 supply.",
            "Measure output with and without load.",
            "Calculate heat for 3 load currents.",
          ],
        },
        [
          Q("7805 output voltage?", ["5 V", "7.8 V", "3.3 V", "12 V"], 0, "78xx = xx volts."),
          Q(
            "Minimum input for a 7805 is about…",
            ["7 V", "5 V", "3.3 V", "1.5 V"],
            0,
            "Dropout ~2 V.",
          ),
          Q(
            "Series 1N4007 at the input protects against…",
            ["Reverse polarity", "Overvoltage", "Heat", "Noise only"],
            0,
            "Blocks reversed supply.",
          ),
        ],
        calcLab(
          "7805 regulator calculations.",
          [
            { label: "12 V in, 300 mA load: heat (W)", answer: 2.1, tol: 0, unit: "W" },
            { label: "9 V in, 50 mA load: heat (W)", answer: 0.2, tol: 0, unit: "W" },
            {
              label: "Efficiency at 12 V in (Pout ÷ Pin) (%)",
              answer: 41.67,
              tol: 0.003,
              unit: "%",
            },
          ],
          "(12−5)×0.3; (9−5)×0.05; 5/12 × 100.",
        ),
      ),
      L(
        "bb-ldr",
        "Light sensor circuit (LDR)",
        9,
        "An LDR in a voltage divider produces a voltage that changes with light. Add a transistor to switch an LED automatically.",
        UL(
          "LDR + fixed resistor (10 kΩ) form a divider.",
          "Bright: LDR low resistance; dark: high resistance.",
          "Divider output drives a transistor base (through a resistor).",
          "LED turns on in darkness.",
          "Pot instead of fixed resistor sets the threshold.",
          "Measure divider voltage in light and dark.",
        ),
        {
          about: [
            "LDR typical values: ~1 kΩ in bright light, ~100 kΩ+ in darkness. With the LDR on the top (to VCC) and resistor to GND, the output rises in light; swap positions to rise in dark.",
            "Night light: LDR to GND, resistor to VCC; in darkness the divider voltage rises, turning on an NPN transistor that lights the LED.",
            "Hysteresis (a Schmitt trigger or microcontroller logic) prevents flickering at the threshold.",
          ],
          steps: [
            "Build the LDR divider.",
            "Measure output in light and dark.",
            "Add the NPN transistor and LED.",
            "Adjust threshold with a pot.",
            "Test at dusk.",
          ],
          example:
            "A student's night light turns on when a hand covers the LDR. A 47 kΩ pot sets it to switch at evening light levels.",
          mistakes: ["Divider orientation reversed.", "No base resistor.", "Flicker at threshold."],
          practice: [
            "Measure LDR resistance in different lights.",
            "Build the automatic night light.",
            "Add a pot to adjust sensitivity.",
          ],
        },
        [
          Q(
            "LDR resistance in darkness is…",
            ["High", "Low", "Zero", "Negative"],
            0,
            "Less light → more resistance.",
          ),
          Q(
            "To switch an LED from the divider use…",
            ["A transistor", "A fuse", "A capacitor only", "A speaker"],
            0,
            "Amplify current.",
          ),
          Q(
            "Flicker at the threshold is reduced by…",
            ["Hysteresis", "Bigger LED", "Shorter wires", "AC power"],
            0,
            "Schmitt trigger.",
          ),
        ],
        calcLab(
          "LDR divider (VCC 5 V, fixed resistor 10 kΩ to VCC, LDR to GND; Vout across LDR).",
          [
            { label: "Bright: LDR 1 kΩ → Vout (V)", answer: 0.455, tol: 0.003, unit: "V" },
            { label: "Dark: LDR 100 kΩ → Vout (V)", answer: 4.545, tol: 0.003, unit: "V" },
            { label: "Dusk: LDR 10 kΩ → Vout (V)", answer: 2.5, tol: 0, unit: "V" },
          ],
          "Vout = 5 × LDR/(LDR + 10k).",
        ),
      ),
      L(
        "bb-transistor",
        "Transistor switch on the breadboard",
        9,
        "Use an NPN transistor to switch a load that needs more current than a signal can supply.",
        UL(
          "BC547/2N2222: identify E-B-C pins from the datasheet.",
          "Load (LED or buzzer) from VCC to collector.",
          "Emitter to GND.",
          "Base through 1–10 kΩ resistor to the control signal.",
          "Test with a button or microcontroller pin.",
          "Flyback diode for motors/relays.",
        ),
        {
          about: [
            "When base current flows, the transistor turns on (saturates), connecting collector to emitter. The load gets nearly full supply voltage.",
            "Pinouts differ between packages and brands: BC547 is often C-B-E from the flat face; 2N2222 TO-92 is often E-B-C. Always check the datasheet.",
            "Darlington pairs (TIP120) or MOSFETs handle larger loads like motors and LED strips.",
          ],
          steps: [
            "Identify pins.",
            "Wire load to collector.",
            "Emitter to GND.",
            "Base resistor to button/signal.",
            "Measure VCE when on (~0.1–0.3 V).",
          ],
          example:
            "A button controls a 12 V buzzer through a BC547: pressing sends a small base current from 5 V through 4.7 kΩ, and the buzzer sounds.",
          mistakes: ["Wrong pinout.", "No base resistor.", "Overloading small transistors."],
          practice: [
            "Identify pins on 2 transistor types.",
            "Build a button-controlled buzzer.",
            "Measure VCE on and off.",
          ],
        },
        [
          Q(
            "Load in a low-side NPN switch connects to…",
            ["Collector", "Emitter", "Base", "Nothing"],
            0,
            "Between VCC and C.",
          ),
          Q(
            "Saturated transistor VCE is about…",
            ["0.1–0.3 V", "VCC", "12 V", "−5 V"],
            0,
            "Fully on.",
          ),
          Q("Best source for pinouts?", ["Datasheet", "Guessing", "Colour", "Size"], 0, "Varies."),
        ],
        calcLab(
          "Transistor switch design (Vbe 0.7 V).",
          [
            {
              label: "Base current with 5 V through 4.7 kΩ (mA)",
              answer: 0.915,
              tol: 0.003,
              unit: "mA",
            },
            {
              label: "With gain 100, max collector current supported (mA)",
              answer: 91.5,
              tol: 0.003,
              unit: "mA",
            },
            {
              label: "Buzzer draws 30 mA: is base drive sufficient? (1 = yes, 0 = no)",
              answer: 1,
              tol: 0,
              unit: "",
            },
          ],
          "(5 − 0.7)/4700; × 100; 91.5 > 30.",
        ),
      ),
      L(
        "bb-555-astable",
        "555 timer: LED flasher",
        10,
        "The 555 timer is a classic IC for generating pulses. In astable mode, it makes an LED blink automatically.",
        UL(
          "Pins: 1 GND, 2 TRIG, 3 OUT, 4 RESET, 5 CTRL, 6 THR, 7 DIS, 8 VCC.",
          "Astable: R1 between VCC and pin 7; R2 between 7 and 6; C from 6/2 to GND.",
          "Connect 2 and 6 together.",
          "Pin 4 to VCC; 10 nF from pin 5 to GND.",
          "LED + resistor on pin 3.",
          "Frequency f ≈ 1.44 ÷ ((R1 + 2R2) × C).",
        ),
        {
          about: [
            "High time ≈ 0.693 × (R1 + R2) × C; low time ≈ 0.693 × R2 × C. Duty cycle is above 50% in this basic circuit.",
            "Example: R1 = 1 kΩ, R2 = 10 kΩ, C = 100 µF → f ≈ 1.44 ÷ (21,000 × 0.0001) ≈ 0.69 Hz: about one flash every 1.5 s.",
            "The 555 can drive about 200 mA from pin 3 (bipolar version). The CMOS 7555/TLC555 uses less power but drives less current.",
          ],
          steps: [
            "Place the 555 across the gap.",
            "Wire power and reset.",
            "Add R1, R2 and C.",
            "Add LED and resistor on output.",
            "Power on and adjust values.",
          ],
          example:
            "A bicycle safety light uses a 555 flasher with R1 = 1 kΩ, R2 = 47 kΩ, C = 10 µF: about 1.5 Hz flashing, powered by a 9 V battery.",
          mistakes: [
            "Forgetting pin 4 to VCC (reset).",
            "Wrong capacitor polarity.",
            "Swapping pins 6 and 7.",
          ],
          practice: [
            "Build the flasher.",
            "Calculate and test 3 frequencies.",
            "Replace R2 with a pot to vary speed.",
          ],
        },
        [
          Q("555 pin 8 is…", ["VCC", "GND", "Output", "Reset"], 0, "Supply."),
          Q(
            "Pin 4 (reset) should be…",
            ["Tied to VCC", "Left floating", "Tied to output", "Grounded"],
            0,
            "Enable.",
          ),
          Q(
            "Increasing C makes the flashing…",
            ["Slower", "Faster", "Brighter", "Stop always"],
            0,
            "Larger time constant.",
          ),
        ],
        calcLab(
          "555 astable calculations.",
          [
            {
              label: "f with R1 1 kΩ, R2 10 kΩ, C 100 µF (Hz)",
              answer: 0.686,
              tol: 0.003,
              unit: "Hz",
            },
            {
              label: "High time with same values (s) = 0.693 × (R1 + R2) × C",
              answer: 0.762,
              tol: 0.003,
              unit: "s",
            },
            { label: "Low time (s) = 0.693 × R2 × C", answer: 0.693, tol: 0.003, unit: "s" },
          ],
          "1.44/(21k × 100µ); 0.693 × 11k × 100µ; 0.693 × 10k × 100µ.",
        ),
      ),
      L(
        "bb-555-mono",
        "555 timer: monostable (one-shot)",
        9,
        "In monostable mode, a 555 produces one pulse of fixed length when triggered: delay lights, timers, debouncing.",
        UL(
          "Trigger (pin 2) pulled briefly LOW by a button.",
          "Pin 2 pulled up with 10 kΩ.",
          "R from VCC to pins 6 and 7 (joined); C from 6 to GND.",
          "Output HIGH for t ≈ 1.1 × R × C.",
          "Pin 4 to VCC, 10 nF on pin 5.",
          "LED or relay driver on output.",
        ),
        {
          about: [
            "Pulse length: R = 100 kΩ, C = 100 µF → t ≈ 1.1 × 100,000 × 0.0001 = 11 s.",
            "Uses: staircase light timers, debounced button pulses, door buzzer timers, pump run timers.",
            "Large electrolytic capacitors have wide tolerance (±20%) and leakage, so timing isn't precise. Use microcontrollers for precise long delays.",
          ],
          steps: [
            "Wire power and reset.",
            "Add trigger pull-up and button.",
            "Add R and C timing parts.",
            "Connect output LED.",
            "Press and time the pulse.",
          ],
          example:
            "A shop doorbell buzzer runs for 3 seconds per press using R = 27 kΩ and C = 100 µF (t ≈ 2.97 s).",
          mistakes: [
            "Trigger held LOW longer than the pulse.",
            "Leaky capacitors affecting timing.",
            "No pull-up on trigger.",
          ],
          practice: [
            "Build a 5-second timer.",
            "Calculate R for 10 s with 100 µF.",
            "Measure actual pulse time and compare.",
          ],
        },
        [
          Q(
            "Monostable pulse length formula?",
            ["t ≈ 1.1 × R × C", "t = R + C", "t = 1.44/(R × C)", "t = V × I"],
            0,
            "One-shot.",
          ),
          Q(
            "Trigger is activated by…",
            ["A brief LOW on pin 2", "HIGH on pin 8", "Pin 3 LOW", "Removing power"],
            0,
            "Falling edge.",
          ),
          Q(
            "For precise long delays prefer…",
            ["A microcontroller", "Huge electrolytic caps", "Bigger LEDs", "No timer"],
            0,
            "Accuracy.",
          ),
        ],
        calcLab(
          "Monostable timing.",
          [
            { label: "R 100 kΩ, C 100 µF: t (s)", answer: 11, tol: 0, unit: "s" },
            { label: "R 27 kΩ, C 100 µF: t (s)", answer: 2.97, tol: 0.003, unit: "s" },
            { label: "R needed for 10 s with 220 µF (kΩ)", answer: 41.32, tol: 0.003, unit: "kΩ" },
          ],
          "1.1RC; 1.1 × 27k × 100µ; 10/(1.1 × 220µ)/1000.",
        ),
      ),
      L(
        "bb-sound",
        "Buzzers and simple sound",
        8,
        "Sound makes alarms, timers and feedback. Buzzers are easy; speakers need tone signals.",
        UL(
          "Active buzzer: beeps with DC; has polarity.",
          "Passive buzzer/piezo: needs a tone (square wave).",
          "Use a 555 astable at 1–4 kHz for tones.",
          "Transistor driver for louder sound.",
          "Small speaker (8 Ω) needs a transistor or amplifier, plus a series resistor/capacitor.",
          "Arduino tone() for melodies.",
        ),
        {
          about: [
            "Active buzzers contain their own oscillator; apply 5 V and they beep. Passive ones are cheaper and can play different tones.",
            "Human hearing is most sensitive around 2–4 kHz, which is why alarms use those frequencies.",
            "Speakers have low resistance; connecting directly to a 555 or microcontroller pin draws too much current. Use a transistor and a series capacitor/resistor.",
          ],
          steps: [
            "Test an active buzzer with 5 V.",
            "Build a 555 tone generator for a passive buzzer.",
            "Change frequency with a pot.",
            "Drive a speaker with a transistor.",
            "Play tones with Arduino tone().",
          ],
          example:
            "A water-tank alarm uses an active buzzer switched by a transistor when a float switch closes; neighbours hear it across the yard.",
          mistakes: [
            "DC on a passive buzzer (no sound).",
            "Speaker directly on a pin.",
            "Reversed active buzzer.",
          ],
          practice: [
            "Identify active vs passive buzzers.",
            "Build a 2 kHz 555 tone.",
            "Play a short melody with Arduino.",
          ],
        },
        [
          Q(
            "Active buzzers…",
            ["Beep with DC alone", "Need a tone signal", "Need AC mains", "Are speakers"],
            0,
            "Built-in oscillator.",
          ),
          Q(
            "Most noticeable alarm frequency range?",
            ["2–4 kHz", "20 Hz", "50 kHz", "1 MHz"],
            0,
            "Hearing sensitivity.",
          ),
          Q(
            "8 Ω speaker from an Arduino pin requires…",
            ["A transistor/amplifier", "Direct connection", "A diode only", "Nothing"],
            0,
            "Current.",
          ),
        ],
        calcLab(
          "555 tone for a buzzer (f ≈ 1.44 ÷ ((R1 + 2R2) × C)).",
          [
            {
              label: "R1 1 kΩ, R2 3.3 kΩ, C 100 nF: f (Hz)",
              answer: 1894.7,
              tol: 0.003,
              unit: "Hz",
            },
            { label: "Period of that tone (ms)", answer: 0.5278, tol: 0.003, unit: "ms" },
            {
              label: "Speaker 8 Ω on 5 V without resistor: current (A)",
              answer: 0.625,
              tol: 0,
              unit: "A",
            },
          ],
          "1.44/(7.6k × 100n); 1000/1894.7; 5/8.",
        ),
      ),
      L(
        "bb-capacitor-lab",
        "Capacitor charging and timing",
        8,
        "Watching a capacitor charge through a resistor shows the RC time constant in action.",
        UL(
          "Series R and C to a supply through a switch.",
          "LED with resistor shows charging/discharging.",
          "Measure capacitor voltage over time.",
          "After 1τ ≈ 63%; after 5τ ≈ 99%.",
          "Discharge through a resistor safely.",
          "Use for delays and smoothing.",
        ),
        {
          about: [
            "With R = 100 kΩ and C = 100 µF, τ = 10 s. You can watch the voltage rise with a multimeter.",
            "Smoothing: a capacitor across a supply fills gaps when current demand spikes, reducing dips.",
            "LED fade effect: a capacitor across the LED's driver makes it fade out slowly when the switch opens.",
          ],
          steps: [
            "Build the RC circuit.",
            "Close the switch and time voltage readings.",
            "Record at τ and 5τ.",
            "Discharge through a resistor.",
            "Compare with calculations.",
          ],
          example:
            "A student records capacitor voltage every 5 seconds and plots it in Excel, seeing the classic exponential curve reaching 3.15 V at 10 s on a 5 V supply.",
          mistakes: [
            "Shorting charged capacitors.",
            "Reversed electrolytics.",
            "Measuring with meter loading high-resistance circuits.",
          ],
          practice: [
            "Measure and plot an RC charge curve.",
            "Calculate τ for 3 combinations.",
            "Build an LED fade-out circuit.",
          ],
        },
        [
          Q(
            "After one time constant a capacitor reaches…",
            ["~63% of supply", "100%", "~37%", "0%"],
            0,
            "1 − e⁻¹.",
          ),
          Q("After 5τ…", ["~99% charged", "~50%", "~10%", "Empty"], 0, "Practically full."),
          Q("τ for 100 kΩ and 100 µF?", ["10 s", "1 s", "100 s", "0.1 s"], 0, "R × C."),
        ],
        calcLab(
          "RC charging (5 V supply).",
          [
            { label: "τ for 47 kΩ and 220 µF (s)", answer: 10.34, tol: 0.003, unit: "s" },
            { label: "Voltage after 1τ (V)", answer: 3.16, tol: 0.003, unit: "V" },
            { label: "Time to 99% (5τ) for 10 kΩ and 1000 µF (s)", answer: 50, tol: 0, unit: "s" },
          ],
          "47k × 220µ; 5 × 0.632; 5 × 10.",
        ),
      ),
      L(
        "bb-logic",
        "Logic gates on the breadboard",
        9,
        "Logic ICs (74HC series) make decisions with HIGH/LOW signals: alarms, interlocks and simple controllers.",
        UL(
          "74HC08 (AND), 74HC32 (OR), 74HC04 (NOT), 74HC00 (NAND), 74HC86 (XOR).",
          "Pin 14 VCC, pin 7 GND (14-pin packages).",
          "Inputs from buttons with pull-down resistors.",
          "Outputs to LEDs with resistors.",
          "Unused inputs to GND or VCC (never floating).",
          "Decoupling capacitor 100 nF near VCC.",
        ),
        {
          about: [
            "Each 74HC08 contains four 2-input AND gates. Check the datasheet pinout: gate 1 inputs pins 1, 2 → output pin 3, etc.",
            "Floating CMOS inputs pick up noise and may oscillate, increasing current. Tie unused inputs to a fixed level.",
            "Real application: a machine starts only if the guard is closed AND the start button is pressed (safety interlock logic).",
          ],
          steps: [
            "Place the IC across the gap.",
            "Connect VCC and GND.",
            "Wire button inputs with pull-downs.",
            "Connect output LED.",
            "Test all input combinations (truth table).",
          ],
          example:
            "A two-key safe alarm uses an AND gate: the lock LED turns on only when both secret switches are on.",
          mistakes: ["Floating inputs.", "No decoupling capacitor.", "Wrong pin numbering."],
          practice: [
            "Verify the AND truth table.",
            "Build an OR-based alarm with two sensors.",
            "Build XOR and explain the result.",
          ],
        },
        [
          Q(
            "74HC08 contains…",
            ["Four AND gates", "One timer", "Op-amps", "Diodes only"],
            0,
            "Quad AND.",
          ),
          Q(
            "Unused CMOS inputs should be…",
            ["Tied to GND or VCC", "Left floating", "Cut off", "Connected to output"],
            0,
            "Avoid noise.",
          ),
          Q(
            "XOR output is HIGH when…",
            ["Inputs differ", "Both HIGH", "Both LOW", "Always"],
            0,
            "Exclusive OR.",
          ),
        ],
        matchLab(
          "Which gate gives the behaviour?",
          ["AND", "OR", "NOT"],
          [
            ["Light turns on if door OR window opens — choose gate for 'either'", "OR"],
            ["Machine starts only if guard closed AND button pressed", "AND"],
            ["LED on when sensor output is LOW", "NOT"],
            ["Alarm if any of two sensors triggers", "OR"],
            ["Both keys required to open", "AND"],
            ["Invert a button signal", "NOT"],
          ],
          "All, any, invert.",
        ),
      ),
      L(
        "bb-opamp",
        "Op-amp comparator",
        9,
        "An op-amp comparator compares two voltages and switches its output, perfect for thresholds like temperature or light alarms.",
        UL(
          "LM358 dual op-amp (single supply friendly).",
          "Input + (non-inverting) and − (inverting).",
          "If V+ > V− → output HIGH; else LOW.",
          "Reference voltage from a pot divider.",
          "Sensor divider on the other input.",
          "Output drives LED via resistor or transistor.",
        ),
        {
          about: [
            "Comparator logic is simple and fast. Add hysteresis (positive feedback resistor) to prevent chattering near the threshold.",
            "LM358 output doesn't reach full VCC (about VCC − 1.5 V HIGH). Fine for LEDs or transistor bases.",
            "Dedicated comparators (LM393) are better for fast switching; op-amps work for slow signals like temperature.",
          ],
          steps: [
            "Wire LM358 power pins.",
            "Build a reference divider with a pot.",
            "Build the sensor divider.",
            "Connect to + and − inputs.",
            "Connect LED output and adjust threshold.",
          ],
          example:
            "A thermistor-based fan alarm: when temperature rises, the thermistor divider voltage passes the pot reference, the LM358 output goes HIGH, and a transistor turns on a fan.",
          mistakes: [
            "Mixing up + and − inputs.",
            "No hysteresis causing flicker.",
            "Expecting rail-to-rail output from LM358.",
          ],
          practice: [
            "Build a light-level comparator.",
            "Adjust the threshold with a pot.",
            "Add a hysteresis resistor.",
          ],
        },
        [
          Q(
            "Comparator output HIGH when…",
            ["V+ > V−", "V− > V+", "Both equal always", "No power"],
            0,
            "Compare.",
          ),
          Q(
            "Hysteresis prevents…",
            ["Chattering at the threshold", "High current", "Low voltage", "Heat"],
            0,
            "Stable switching.",
          ),
          Q(
            "LM358 HIGH output on 5 V is about…",
            ["~3.5 V", "5 V exactly", "0 V", "12 V"],
            0,
            "Not rail-to-rail.",
          ),
        ],
        calcLab(
          "Comparator threshold design (5 V supply).",
          [
            {
              label: "Reference divider 10 kΩ (top) and 15 kΩ (bottom): Vref (V)",
              answer: 3,
              tol: 0,
              unit: "V",
            },
            {
              label: "Sensor divider: 10 kΩ top, thermistor 22 kΩ bottom: V (V)",
              answer: 3.4375,
              tol: 0.003,
              unit: "V",
            },
            {
              label: "Output HIGH if sensor on + input? (1 yes, 0 no)",
              answer: 1,
              tol: 0,
              unit: "",
            },
          ],
          "5 × 15/25; 5 × 22/32; 3.44 > 3.",
        ),
      ),
    ]),
    chapter("Projects and microcontrollers", "advanced", [
      L(
        "bb-arduino",
        "Breadboarding with Arduino",
        10,
        "Microcontrollers make breadboard circuits programmable. Arduino Nano fits directly on a breadboard.",
        UL(
          "Place Nano across the centre gap.",
          "Connect 5V and GND pins to rails.",
          "LED on D13 with resistor.",
          "Button on D2 with INPUT_PULLUP.",
          "Pot on A0.",
          "Upload code via USB.",
        ),
        {
          about: [
            "Code example: if button pressed, set LED brightness from pot (analogRead → analogWrite on a PWM pin like D9).",
            "Power from USB is limited (~500 mA). Use external supply for motors/servos, sharing ground.",
            "Serial Monitor helps debug: print sensor values and states while the circuit runs.",
          ],
          steps: [
            "Place the Nano.",
            "Wire power rails.",
            "Add LED, button and pot.",
            "Upload a test sketch.",
            "Use Serial Monitor for debugging.",
          ],
          example:
            "A student builds a dimmable desk lamp prototype: pot on A0, PWM on D9 to a MOSFET driving a 12 V LED strip, button toggles on/off.",
          mistakes: [
            "Using non-PWM pins for analogWrite.",
            "Powering motors from USB.",
            "Forgetting pinMode.",
          ],
          practice: [
            "Build the button + LED + pot circuit.",
            "Print pot values to Serial Monitor.",
            "Map pot to LED brightness.",
          ],
        },
        [
          Q(
            "On Arduino Nano, PWM pins include…",
            ["D3, D5, D6, D9, D10, D11", "All pins", "A0 only", "D0 and D1"],
            0,
            "~ marked pins.",
          ),
          Q(
            "INPUT_PULLUP makes an unpressed button read…",
            ["HIGH", "LOW", "Random", "Analog"],
            0,
            "Internal pull-up.",
          ),
          Q(
            "Debug values using…",
            ["Serial Monitor", "LED colour", "Guesswork", "Paint"],
            0,
            "Serial prints.",
          ),
        ],
        calcLab(
          "Arduino mapping.",
          [
            {
              label: "analogRead 512 mapped to PWM 0–255 (map ÷ 4, integer)",
              answer: 128,
              tol: 0,
              unit: "",
            },
            { label: "PWM 128 duty cycle (%)", answer: 50.2, tol: 0.003, unit: "%" },
            {
              label: "Pot voltage for analogRead 768 at 5 V (V)",
              answer: 3.754,
              tol: 0.003,
              unit: "V",
            },
          ],
          "512/4; 128/255; 768/1023 × 5.",
        ),
      ),
      L(
        "bb-esp32",
        "Breadboarding with ESP32",
        9,
        "ESP32 boards add Wi-Fi and Bluetooth. They run at 3.3 V, so careful wiring is needed.",
        UL(
          "Wide ESP32 boards may cover both breadboard sides; use two breadboards side by side or a narrower board.",
          "3.3 V logic: don't feed 5 V signals into GPIO.",
          "Avoid strapping pins (0, 2, 12, 15) for inputs at boot.",
          "ADC2 pins don't work with Wi-Fi on; use ADC1 (GPIO 32–39).",
          "Power via USB or 5 V pin (VIN).",
          "Share ground with all modules.",
        ),
        {
          about: [
            "Many sensors work at 3.3 V; for 5 V modules, use voltage dividers or level shifters on signals going into the ESP32.",
            "ESP32 current peaks during Wi-Fi transmission (300–500 mA bursts). Use good USB cables and capacitors near the board.",
            "GPIO 34–39 are input-only and have no internal pull-ups.",
          ],
          steps: [
            "Place the ESP32 safely.",
            "Wire 3.3 V and GND rails.",
            "Connect an LED and button.",
            "Read a sensor on GPIO 34.",
            "Upload and test Wi-Fi.",
          ],
          example:
            "An ESP32 reads a soil sensor on GPIO 34 and sends readings to a phone over Wi-Fi. Moving the sensor from GPIO 4 (ADC2) to 34 (ADC1) fixed readings that failed when Wi-Fi was on.",
          mistakes: [
            "5 V signals into GPIO.",
            "Using ADC2 with Wi-Fi.",
            "Strapping pins causing boot failures.",
          ],
          practice: [
            "Map safe GPIOs for your board.",
            "Build a voltage divider for a 5 V signal.",
            "Read a sensor while Wi-Fi is connected.",
          ],
        },
        [
          Q("ESP32 GPIO voltage?", ["3.3 V", "5 V", "12 V", "1.8 V only"], 0, "Not 5 V tolerant."),
          Q(
            "ADC pins that work with Wi-Fi on?",
            ["ADC1 (GPIO 32–39)", "ADC2", "All", "None"],
            0,
            "ADC2 conflict.",
          ),
          Q(
            "GPIO 34–39 are…",
            ["Input-only", "Output-only", "Power pins", "Ground"],
            0,
            "No output.",
          ),
        ],
        calcLab(
          "5 V to 3.3 V divider for an ESP32 input (Vout = 5 × R2/(R1 + R2)).",
          [
            { label: "R1 = 1 kΩ, R2 = 2 kΩ: Vout (V)", answer: 3.333, tol: 0.003, unit: "V" },
            {
              label: "R1 = 10 kΩ, R2 = 20 kΩ: current drawn (mA)",
              answer: 0.1667,
              tol: 0.003,
              unit: "mA",
            },
            { label: "R2 for 3.0 V output with R1 = 10 kΩ (kΩ)", answer: 15, tol: 0, unit: "kΩ" },
          ],
          "5 × 2/3; 5/30k; 3/5 = R2/(10+R2) → R2 = 15k.",
        ),
      ),
      L(
        "bb-modules",
        "Using sensor and display modules",
        9,
        "Modules (sensors, displays, relays) include support components and simplify building.",
        TABLE(
          ["Module", "Interface", "Pins"],
          ["DHT22 temp/humidity", "Single-wire digital", "VCC, DATA, GND"],
          ["HC-SR04 ultrasonic", "Trigger/Echo", "VCC, TRIG, ECHO, GND"],
          ['0.96" OLED', "I²C", "VCC, GND, SDA, SCL"],
          ["Relay module", "Digital input", "VCC, GND, IN"],
          ["MPU6050 accelerometer", "I²C", "VCC, GND, SDA, SCL"],
        ),
        {
          about: [
            "Check module voltage: some are 5 V only (HC-SR04 echo outputs 5 V, needs a divider for ESP32).",
            "I²C devices share SDA and SCL lines; each has an address. An I²C scanner sketch finds connected devices.",
            "Female-to-male jumpers connect modules to breadboards; for many modules, mini breadboards keep things tidy.",
          ],
          steps: [
            "Read the module's pin labels.",
            "Check supply voltage.",
            "Wire power and ground.",
            "Wire signals to correct pins.",
            "Load an example library sketch.",
          ],
          example:
            "A weather station prototype connects DHT22 and an OLED to an Arduino Nano on one breadboard, displaying temperature and humidity in real time.",
          mistakes: [
            "Swapping VCC and GND (module damage).",
            "5 V echo directly into ESP32.",
            "Wrong I²C pins.",
          ],
          practice: [
            "Run an I²C scanner.",
            "Display sensor data on an OLED.",
            "Measure distance with HC-SR04.",
          ],
        },
        [
          Q(
            "I²C uses which two signals?",
            ["SDA and SCL", "TX and RX", "MOSI and MISO", "VCC and GND"],
            0,
            "Two-wire bus.",
          ),
          Q(
            "HC-SR04 echo on ESP32 needs…",
            ["A voltage divider", "Nothing", "A bigger resistor on VCC", "AC"],
            0,
            "5 V output.",
          ),
          Q(
            "Find I²C addresses with…",
            ["An I²C scanner sketch", "A ruler", "Continuity only", "Guessing"],
            0,
            "Scan.",
          ),
        ],
        calcLab(
          "Ultrasonic distance (speed of sound 343 m/s; distance = time × speed ÷ 2).",
          [
            { label: "Echo 1,166 µs: distance (cm)", answer: 20, tol: 0.003, unit: "cm" },
            { label: "Echo 5,830 µs: distance (cm)", answer: 100, tol: 0.003, unit: "cm" },
            { label: "Echo time for 50 cm (µs)", answer: 2915, tol: 0.003, unit: "µs" },
          ],
          "0.001166 × 343/2 × 100; 0.00583 × 343/2 × 100; 1/343 × 2 × 0.5 s.",
        ),
      ),
      L(
        "bb-motor",
        "Motors and servos on the breadboard",
        9,
        "Motion projects need proper drivers and power to avoid damage and resets.",
        UL(
          "DC motor: MOSFET or transistor + flyback diode.",
          "Direction control: H-bridge (L298N, L9110S, DRV8833).",
          "Servo: 5 V supply, signal from PWM pin.",
          "Separate motor supply, shared ground.",
          "Capacitors across motor terminals (100 nF) reduce noise.",
          "Never drive motors directly from MCU pins.",
        ),
        {
          about: [
            "Motors draw high startup (stall) currents, several times running current. Size drivers and supplies accordingly.",
            "Servo control: 50 Hz signal, pulse 1 ms (0°) to 2 ms (180°). Libraries handle this.",
            "Breadboard contacts can't carry large motor currents; connect motor power directly to the driver terminals.",
          ],
          steps: [
            "Choose a driver.",
            "Connect separate motor supply.",
            "Share ground with the MCU.",
            "Add diodes/capacitors.",
            "Test with simple code.",
          ],
          example:
            "A small robot car resets every time motors start. Powering motors from a separate battery through an L9110S driver (shared ground) fixes it.",
          mistakes: [
            "Motor power through breadboard rails.",
            "No common ground.",
            "Ignoring stall current.",
          ],
          practice: [
            "Control a DC motor with a MOSFET.",
            "Sweep a servo from 0° to 180°.",
            "Measure motor startup current.",
          ],
        },
        [
          Q("Servo pulse width for ~90°?", ["1.5 ms", "0.5 s", "20 ms", "10 µs"], 0, "Middle."),
          Q(
            "Motor direction control needs…",
            ["An H-bridge", "A single resistor", "A diode only", "An LED"],
            0,
            "Reverse polarity.",
          ),
          Q(
            "Why share ground?",
            ["Signals need a common reference", "To increase voltage", "To save wire", "No reason"],
            0,
            "Reference.",
          ),
        ],
        calcLab(
          "Motor and servo numbers.",
          [
            {
              label: "Servo pulse for 45° (1 ms = 0°, 2 ms = 180°) (ms)",
              answer: 1.25,
              tol: 0,
              unit: "ms",
            },
            {
              label: "Motor running 150 mA, stall 5× running: stall current (mA)",
              answer: 750,
              tol: 0,
              unit: "mA",
            },
            { label: "Servo frame period at 50 Hz (ms)", answer: 20, tol: 0, unit: "ms" },
          ],
          "1 + 45/180; 150 × 5; 1000/50.",
        ),
      ),
      L(
        "bb-project-alarm",
        "Project: security alarm",
        10,
        "Combine sensors, logic and outputs into a working alarm prototype.",
        UL(
          "Inputs: PIR motion sensor, door reed switch.",
          "Arm/disarm button.",
          "Output: buzzer and LED.",
          "Microcontroller logic: alarm if armed AND (motion OR door open).",
          "Exit delay (e.g. 20 s) after arming.",
          "Optional: send alert via ESP32 Wi-Fi.",
        ),
        {
          about: [
            "Reed switches close when a magnet is near: mount the magnet on the door and the switch on the frame. Use INPUT_PULLUP: closed door = LOW, open = HIGH.",
            "PIR sensors need warm-up time (~30–60 s) and have adjustable sensitivity and delay pots.",
            "State machine design: DISARMED → ARMING (delay) → ARMED → ALARM. Clear states make code reliable.",
          ],
          steps: [
            "Wire PIR, reed switch and button.",
            "Wire buzzer and LED drivers.",
            "Write a state machine.",
            "Test each input.",
            "Tune delays and sensitivity.",
          ],
          example:
            "A small shop uses a prototype alarm: after closing, the owner arms it; motion triggers a buzzer and an ESP32 sends a WhatsApp alert via a web API.",
          mistakes: [
            "No arming delay.",
            "PIR false triggers from sunlight/heat.",
            "Floating reed switch input.",
          ],
          practice: [
            "Build the alarm on a breadboard.",
            "Write the state machine.",
            "Test false-trigger scenarios.",
          ],
        },
        [
          Q(
            "Alarm logic?",
            [
              "Armed AND (motion OR door open)",
              "Motion only always",
              "Door AND motion only",
              "Never",
            ],
            0,
            "Combine.",
          ),
          Q("Reed switch activates with…", ["A magnet", "Light", "Heat", "Sound"], 0, "Magnetic."),
          Q(
            "State machines help…",
            ["Clear, reliable program logic", "Increase voltage", "Reduce parts", "Nothing"],
            0,
            "Structure.",
          ),
        ],
        orderLab(
          "Order the alarm states.",
          [
            "DISARMED",
            "ARMING (exit delay)",
            "ARMED",
            "TRIGGERED (sensor event)",
            "ALARM sounding",
            "DISARMED (user resets)",
          ],
          "State machine flow.",
        ),
      ),
      L(
        "bb-project-weather",
        "Project: mini weather station",
        10,
        "Build a prototype that measures temperature, humidity and light, and displays or sends data.",
        UL(
          "DHT22 for temperature and humidity.",
          "LDR divider for light level.",
          "OLED display.",
          "ESP32 for Wi-Fi upload (optional).",
          "Log readings every minute.",
          "Plan an enclosure with ventilation.",
        ),
        {
          about: [
            "Sensor placement matters: keep DHT22 away from heat sources (regulators, sunlight) for accurate readings.",
            "Data: sending to a cloud dashboard (ThingSpeak, Google Sheets via Apps Script, or your own server) lets you analyse trends.",
            "Power budget: deep sleep on ESP32 between readings extends battery life dramatically.",
          ],
          steps: [
            "Wire sensors and display.",
            "Read and display values.",
            "Add Wi-Fi upload.",
            "Log data for 24 hours.",
            "Analyse results.",
          ],
          example:
            "A student's station logs 24 hours of data and shows the roof temperature peaks at 38 °C at 2 pm, helping plan solar panel cooling for her final-year project.",
          mistakes: [
            "Sensor near heat sources.",
            "Reading DHT22 too often (min 2 s interval).",
            "No data logging.",
          ],
          practice: [
            "Build and log for 24 hours.",
            "Plot results in Excel.",
            "Calculate battery life with deep sleep.",
          ],
        },
        [
          Q(
            "DHT22 minimum read interval?",
            ["~2 seconds", "1 µs", "1 hour", "No limit"],
            0,
            "Slow sensor.",
          ),
          Q(
            "Why keep sensors away from regulators?",
            ["Heat affects temperature readings", "Magnetism", "Light", "No reason"],
            0,
            "Accuracy.",
          ),
          Q(
            "ESP32 battery life improves with…",
            ["Deep sleep between readings", "Continuous Wi-Fi", "Brighter OLED", "More sensors"],
            0,
            "Power saving.",
          ),
        ],
        calcLab(
          "Battery life with deep sleep (2,000 mAh battery).",
          [
            { label: "Always on at 80 mA: hours", answer: 25, tol: 0, unit: "h" },
            {
              label: "Average current if awake 10 s at 80 mA and asleep 290 s at 0.15 mA (mA)",
              answer: 2.812,
              tol: 0.003,
              unit: "mA",
            },
            {
              label: "Battery life at that average (days)",
              answer: 29.63,
              tol: 0.005,
              unit: "days",
            },
          ],
          "2000/80; (10×80 + 290×0.15)/300; 2000/2.812/24.",
        ),
      ),
      L(
        "bb-documentation",
        "Documenting and moving to permanent builds",
        8,
        "A working breadboard circuit should be documented before you dismantle it or move to soldered builds.",
        UL(
          "Draw the schematic (Fritzing, KiCad, EasyEDA or paper).",
          "Take clear photos from above.",
          "Record component values and pin connections.",
          "Save code with comments.",
          "Note measured voltages and currents.",
          "Transfer to perfboard or PCB.",
        ),
        {
          about: [
            "Fritzing offers breadboard view diagrams that are great for tutorials; KiCad is best for professional schematics and PCBs.",
            "Test results (voltages, currents, timing) help future debugging and are useful in reports and portfolios.",
            "Perfboard transfer: keep the same layout logic, plan wire routes, and test continuity before powering.",
          ],
          steps: [
            "Photograph the breadboard.",
            "Draw the schematic.",
            "Write a parts list (BOM).",
            "Save annotated code.",
            "Plan the permanent build.",
          ],
          example:
            "A team documents their alarm prototype with a KiCad schematic and BOM. Their perfboard version works first time because the documentation was complete.",
          mistakes: ["Dismantling without documentation.", "No BOM.", "Uncommented code."],
          practice: [
            "Document one breadboard project fully.",
            "Create a BOM in a spreadsheet.",
            "Draw the schematic in KiCad or Fritzing.",
          ],
        },
        [
          Q(
            "BOM means…",
            ["Bill of materials", "Box of modules", "Board output map", "Basic operation mode"],
            0,
            "Parts list.",
          ),
          Q(
            "Best tool for professional schematics/PCBs?",
            ["KiCad", "Paint", "Word", "Calculator"],
            0,
            "EDA.",
          ),
          Q(
            "Before dismantling a breadboard circuit…",
            ["Document it", "Throw parts away", "Change values", "Nothing"],
            0,
            "Preserve work.",
          ),
        ],
        orderLab(
          "Order the documentation steps.",
          [
            "Photograph the working breadboard",
            "Draw the schematic",
            "List all components (BOM)",
            "Record measured voltages and currents",
            "Save and comment the code",
            "Plan the perfboard or PCB layout",
          ],
          "Capture → describe → measure → code → next build.",
        ),
      ),
      L(
        "bb-capstone",
        "Capstone: design your own circuit",
        10,
        "Design, build, test and document a breadboard project that solves a real problem.",
        UL(
          "Define the problem and user.",
          "List inputs, processing and outputs.",
          "Draw the schematic and calculate values.",
          "Build in stages, testing each.",
          "Measure and document.",
          "Present results.",
        ),
        {
          about: [
            "Ideas: water tank level indicator, automatic street light, fridge door alarm, soil moisture alert, classroom noise meter, solar battery monitor.",
            "Stage-by-stage building: power → one input → one output → logic → next input. Test after each stage.",
            "Evaluate: does it meet the requirement? What would you improve for a real product (enclosure, PCB, power)?",
          ],
          steps: [
            "Choose a problem.",
            "Design block diagram and schematic.",
            "Calculate component values.",
            "Build and test in stages.",
            "Document and present.",
          ],
          example:
            "A student builds a water tank level indicator with 4 probes, transistor drivers and LEDs. Testing at a friend's home shows it prevents tank overflow, saving water daily.",
          mistakes: ["Building everything at once.", "No calculations.", "No real user testing."],
          practice: [
            "Write a one-page project plan.",
            "Build stage 1 this week.",
            "Present your project to a friend.",
          ],
        },
        [
          Q(
            "Best building approach?",
            [
              "In stages, testing each",
              "Everything at once",
              "Without a schematic",
              "Random parts",
            ],
            0,
            "Incremental.",
          ),
          Q(
            "First design step?",
            ["Define the problem and user", "Buy parts", "Write code", "Solder"],
            0,
            "Requirements.",
          ),
          Q(
            "Evaluate a project by…",
            ["Whether it meets the requirement", "Number of LEDs", "Cost only", "Colour"],
            0,
            "Fit for purpose.",
          ),
        ],
        orderLab(
          "Order the capstone process.",
          [
            "Define the problem and user",
            "Draw a block diagram (inputs, processing, outputs)",
            "Draw the schematic and calculate values",
            "Build and test stage by stage",
            "Measure and document results",
            "Present and plan improvements",
          ],
          "Design → build → test → document → improve.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "Both legs of an LED are in the same 5-hole column. Result?",
      ["LED is shorted and won't light", "Works normally", "Brighter", "Explodes"],
      0,
      "Same node.",
    ),
    Q(
      "Holes across the centre gap are…",
      ["Not connected", "Connected", "Shorted to rails", "Grounded"],
      0,
      "Isolated halves.",
    ),
    Q("LED (2 V, 15 mA) on 5 V needs…", ["200 Ω", "330 kΩ", "15 Ω", "2 kΩ"], 0, "3/0.015."),
    Q(
      "Parallel LEDs should have…",
      ["Individual resistors", "One shared resistor", "No resistor", "Series capacitors"],
      0,
      "Balance.",
    ),
    Q(
      "A microcontroller button input reads random values. Fix?",
      ["Add a pull-up/pull-down resistor", "Bigger LED", "AC supply", "Remove ground"],
      0,
      "Floating.",
    ),
    Q(
      "555 pin 4 must be…",
      ["Connected to VCC", "Floating", "Connected to output", "Grounded"],
      0,
      "Reset.",
    ),
    Q(
      "555 monostable R 100 kΩ, C 100 µF pulse length?",
      ["~11 s", "~1 s", "~110 s", "~0.11 s"],
      0,
      "1.1RC.",
    ),
    Q(
      "ESP32 receives HC-SR04 echo (5 V). You need…",
      ["A voltage divider", "Direct wire", "A 5 V regulator on GPIO", "Nothing"],
      0,
      "3.3 V logic.",
    ),
    Q(
      "Robot resets when motors start.",
      ["Separate motor supply with shared ground", "Bigger LEDs", "Remove ground", "Faster code"],
      0,
      "Power isolation.",
    ),
    Q(
      "Upper half of the ground rail reads floating.",
      ["Rail is split; bridge it", "IC broken", "Battery reversed", "Normal"],
      0,
      "Split rails.",
    ),
    Q(
      "Comparator output is HIGH when…",
      ["V+ > V−", "V− > V+", "Power is off", "Inputs are floating"],
      0,
      "Compare.",
    ),
    Q(
      "Unused CMOS logic inputs should be…",
      ["Tied HIGH or LOW", "Left floating", "Connected to outputs", "Removed"],
      0,
      "Prevent oscillation.",
    ),
  ],
};
