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
  slug: "proteus-for-beginners",
  app: "proteus",
  title: E("Proteus for Beginners"),
  tagline: E(
    "Design and simulate circuits in Proteus: ISIS schematic capture, components, virtual instruments, analog and digital simulation, Arduino/PIC microcontroller simulation with HEX files, LCDs, motors, sensors and ARES PCB layout, with a hands-on lab in every lesson.",
  ),
  chapters: [
    chapter("Getting started with Proteus", "beginner", [
      L(
        "pr-intro",
        "What Proteus is and why engineers use it",
        8,
        "Proteus Design Suite (Labcenter Electronics) combines schematic capture, circuit simulation (including microcontrollers) and PCB layout in one tool. It's widely used in universities and colleges in Tanzania.",
        [
          TABLE(
            ["Module", "Purpose"],
            ["Schematic Capture (ISIS)", "Draw circuits"],
            ["Simulation (VSM/SPICE)", "Run analog, digital and MCU circuits virtually"],
            ["PCB Layout (ARES)", "Design boards and export Gerbers"],
            ["Virtual instruments", "Oscilloscope, voltmeter, logic analyser, terminal"],
          ),
        ],
        {
          about: [
            "Proteus VSM (Virtual System Modelling) can run real firmware (HEX files) for Arduino, PIC, AVR, 8051 and more, so you can test code without hardware.",
            "Simulation saves money and time: you can test ideas, find mistakes and prepare lab reports before buying parts.",
            "Proteus is commercial software; universities often provide licences. A demo version exists with limitations (e.g. saving). Use legal copies.",
          ],
          steps: [
            "Get access through your institution or a legal licence.",
            "Install and open Proteus.",
            "Explore the Home page and sample designs.",
            "Open a sample simulation.",
            "Run it and watch the results.",
          ],
          example:
            "Before buying parts, a student simulates a traffic light controller with an Arduino in Proteus, fixes timing bugs, and then builds it once correctly.",
          mistakes: [
            "Using cracked software (malware risk).",
            "Assuming simulation equals reality perfectly.",
            "Skipping sample projects.",
          ],
          practice: [
            "Open 3 sample projects.",
            "Run one simulation.",
            "List modules available in your version.",
          ],
        },
        [
          Q(
            "Proteus VSM can simulate…",
            ["Microcontroller firmware (HEX)", "Only resistors", "Only text", "Videos"],
            0,
            "MCU simulation.",
          ),
          Q(
            "PCB layout module in Proteus?",
            ["ARES / PCB Layout", "ISIS only", "Excel", "LTspice"],
            0,
            "Layout.",
          ),
          Q(
            "Simulation helps…",
            [
              "Test ideas before buying parts",
              "Replace all real testing",
              "Nothing",
              "Charge batteries",
            ],
            0,
            "Save time.",
          ),
        ],
        matchLab(
          "Which Proteus module?",
          ["Schematic Capture", "Simulation", "PCB Layout"],
          [
            ["Drawing the circuit", "Schematic Capture"],
            ["Watching an LED blink virtually", "Simulation"],
            ["Routing copper tracks", "PCB Layout"],
            ["Placing components and wires", "Schematic Capture"],
            ["Measuring voltage with a virtual voltmeter", "Simulation"],
            ["Exporting Gerber files", "PCB Layout"],
          ],
          "Draw, run, build.",
        ),
      ),
      L(
        "pr-interface",
        "The Proteus interface",
        8,
        "Knowing the workspace makes every task faster.",
        [
          UL(
            "Editing window (sheet) and overview window.",
            "Mode toolbar: component, junction, wire label, terminals, instruments.",
            "Object selector (P button picks parts).",
            "Simulation controls: Play, Step, Pause, Stop (bottom left).",
            "Zoom: mouse wheel or F6/F7; pan with middle button.",
            "Properties: double-click any object.",
          ),
        ],
        {
          about: [
            "Component mode lists parts you've picked for the design; press P to open the library browser and search by keyword (e.g. RES, LED-RED, 7805, ATMEGA328P).",
            "Terminals mode adds POWER, GROUND, INPUT/OUTPUT and DEFAULT terminals with labels.",
            "Edit properties: double-click a resistor to change its value (e.g. 220R), or an MCU to load firmware.",
          ],
          steps: [
            "Open a new project (no PCB yet).",
            "Press P and search for RES.",
            "Place a resistor.",
            "Double-click to edit value.",
            "Zoom and pan around the sheet.",
          ],
          example:
            "A student wastes time scrolling libraries until she learns to type keywords like LED-RED and BUTTON in the library search.",
          mistakes: [
            "Scrolling instead of searching.",
            "Forgetting terminals for power/ground.",
            "Running simulation with errors unchecked.",
          ],
          practice: [
            "Find 10 components by keyword.",
            "Edit 3 component values.",
            "Practise zooming and panning.",
          ],
        },
        [
          Q(
            "Open the component library with…",
            ["P", "Ctrl+S", "F1", "Delete"],
            0,
            "Pick devices.",
          ),
          Q(
            "Power and ground are added in…",
            ["Terminals mode", "Graph mode", "PCB mode", "Text mode"],
            0,
            "Terminals.",
          ),
          Q(
            "Change a resistor's value by…",
            ["Double-clicking it", "Deleting it", "Running simulation", "Zooming"],
            0,
            "Properties.",
          ),
        ],
        matchLab(
          "Search keyword for each part.",
          ["RES", "LED-RED", "BUTTON"],
          [
            ["Resistor", "RES"],
            ["Red indicator LED", "LED-RED"],
            ["Push button", "BUTTON"],
            ["220 Ω current limiter", "RES"],
            ["Status light", "LED-RED"],
            ["User input switch", "BUTTON"],
          ],
          "Typical Proteus library names.",
        ),
      ),
      L(
        "pr-first",
        "First simulation: LED circuit",
        9,
        "Build and simulate a battery, resistor and LED circuit.",
        [
          UL(
            "Pick BATTERY (or DC source), RES, LED-RED.",
            "Set battery voltage (e.g. 9 V).",
            "Set resistor value (e.g. 470R).",
            "Wire components (click pin to pin).",
            "Add GROUND if needed.",
            "Press Play and observe the LED.",
          ),
        ],
        {
          about: [
            "Animated simulation shows LEDs lighting, wire colours for voltage levels and current arrows (enable in System → Set Animation Options).",
            'LED models have a forward voltage and current rating; too much current may show warnings or a "burnt" state.',
            "Use a DC ammeter in series to measure current and verify your Ohm's law calculation.",
          ],
          steps: [
            "Place parts.",
            "Set values.",
            "Wire the circuit.",
            "Add an ammeter.",
            "Simulate and compare with calculation.",
          ],
          example:
            "With 9 V, 470 Ω and a red LED (≈2 V), the virtual ammeter shows about 14.9 mA, matching the calculation (7 V ÷ 470 Ω).",
          mistakes: ["Forgetting a closed loop.", "No resistor.", "Wrong LED orientation."],
          practice: [
            "Simulate with 220R, 470R, 1k.",
            "Measure current for each.",
            "Reverse the LED and observe.",
          ],
        },
        [
          Q(
            "To measure current place the ammeter…",
            ["In series", "In parallel", "Anywhere", "Across the battery"],
            0,
            "Series.",
          ),
          Q(
            "Animation options can show…",
            ["Voltage colours and current arrows", "3D models only", "Nothing", "Code"],
            0,
            "Visualisation.",
          ),
          Q(
            "9 V, 470 Ω, LED 2 V → current?",
            ["~14.9 mA", "~19 mA", "~4 mA", "~100 mA"],
            0,
            "7/470.",
          ),
        ],
        calcLab(
          "Predict the simulation results (LED Vf = 2 V).",
          [
            { label: "9 V with 470 Ω (mA)", answer: 14.89, tol: 0.003, unit: "mA" },
            { label: "9 V with 1 kΩ (mA)", answer: 7, tol: 0, unit: "mA" },
            { label: "5 V with 220 Ω (mA)", answer: 13.64, tol: 0.003, unit: "mA" },
          ],
          "(9−2)/470; 7/1000; 3/220.",
        ),
      ),
      L(
        "pr-wiring",
        "Wiring, labels and terminals",
        8,
        "Clean wiring and labels make designs readable and avoid simulation errors.",
        [
          UL(
            "Click pin to pin to draw wires; click to make corners.",
            "Junction dots appear where wires connect.",
            "Wire labels (LBL) connect nets by name.",
            "POWER terminal with label e.g. +5V or VCC.",
            "GROUND terminal for 0 V.",
            "Buses for multiple signals (e.g. data lines).",
          ),
        ],
        {
          about: [
            "Hidden power pins: many digital ICs in Proteus have hidden VCC/GND pins connected automatically to VCC/GND nets. Check properties if a chip doesn't work.",
            "Net labels like SDA, SCL or LCD_D4 avoid long crossing wires.",
            "Design Explorer/Netlist tools show which pins belong to which net to debug connections.",
          ],
          steps: [
            "Wire a circuit.",
            "Add power and ground terminals.",
            "Label key nets.",
            "Check junctions.",
            "Verify nets in Design Explorer.",
          ],
          example:
            'An LCD circuit fails because D4 was labelled "D 4" on one side. Matching labels exactly fixes the connection.',
          mistakes: [
            "Label typos (case and spaces).",
            "Unconnected wire ends.",
            "Forgetting ground reference for SPICE.",
          ],
          practice: [
            "Rewire a circuit using labels.",
            "Check nets in Design Explorer.",
            "Add a bus to an LCD design.",
          ],
        },
        [
          Q(
            "Two wire labels named LCD_D4 are…",
            ["Connected", "Separate", "Errors", "Grounded"],
            0,
            "Net names.",
          ),
          Q(
            "Many digital IC models in Proteus have…",
            ["Hidden power pins", "No power", "AC only", "Batteries inside"],
            0,
            "Auto VCC/GND.",
          ),
          Q(
            "SPICE simulations need…",
            ["A ground reference", "No ground", "Only labels", "A PCB"],
            0,
            "0 V node.",
          ),
        ],
        orderLab(
          "Order a clean wiring workflow.",
          [
            "Place components neatly",
            "Add POWER and GROUND terminals",
            "Wire short connections",
            "Use net labels for long connections",
            "Check junction dots",
            "Verify nets before simulating",
          ],
          "Place → power → wire → label → check.",
        ),
      ),
      L(
        "pr-instruments",
        "Virtual instruments",
        9,
        "Proteus provides virtual instruments to measure and visualise circuit behaviour.",
        [
          TABLE(
            ["Instrument", "Use"],
            ["DC/AC voltmeter & ammeter", "Measure V and I"],
            ["Oscilloscope", "View waveforms (up to 4 channels)"],
            ["Logic analyser", "View digital signals"],
            ["Signal generator", "Sine/square inputs"],
            ["Virtual terminal", "Serial (UART) communication with MCUs"],
            ["Counter/timer", "Frequency, period"],
            ["I²C/SPI debugger", "Inspect bus traffic"],
          ),
        ],
        {
          about: [
            "Virtual terminal connects to MCU TX/RX to see Serial.print output, matching baud rate settings.",
            "Oscilloscope settings: volts/div and time/div; trigger to stabilise repeating waveforms.",
            "Probes (voltage/current) can also feed graphs for detailed analysis.",
          ],
          steps: [
            "Place instrument from Instruments mode.",
            "Connect to the circuit.",
            "Set ranges.",
            "Run simulation.",
            "Read and interpret results.",
          ],
          example:
            "A student views the 555 timer output on the virtual oscilloscope and measures a period of 1.45 s, matching her calculation.",
          mistakes: [
            "Wrong voltmeter type (AC vs DC).",
            "Baud mismatch on virtual terminal.",
            "Bad time/div settings.",
          ],
          practice: [
            "Measure a divider with a DC voltmeter.",
            "View a square wave on the scope.",
            "Print serial data to the virtual terminal.",
          ],
        },
        [
          Q(
            "See Serial.print output with…",
            ["Virtual terminal", "Voltmeter", "Ammeter", "Signal generator"],
            0,
            "UART.",
          ),
          Q(
            "Oscilloscope time/div sets…",
            ["Horizontal time scale", "Voltage", "Colour", "Baud"],
            0,
            "Timebase.",
          ),
          Q(
            "I²C traffic inspection uses…",
            ["I²C debugger", "Ammeter", "Counter", "Battery"],
            0,
            "Protocol tool.",
          ),
        ],
        matchLab(
          "Pick the instrument.",
          ["Oscilloscope", "Virtual terminal", "Logic analyser"],
          [
            ["View a 555 output waveform", "Oscilloscope"],
            ["Read Arduino Serial.println", "Virtual terminal"],
            ["Check 8 digital outputs timing", "Logic analyser"],
            ["Check ripple on a supply", "Oscilloscope"],
            ["Send commands to a PIC via UART", "Virtual terminal"],
            ["Debug a shift register sequence", "Logic analyser"],
          ],
          "Waveforms, serial text, digital timing.",
        ),
      ),
      L(
        "pr-analog",
        "Simulating analog circuits",
        9,
        "Proteus uses SPICE models to simulate resistors, capacitors, transistors and op-amps.",
        [
          UL(
            "Voltage dividers and RC circuits.",
            "Transistor switches and amplifiers.",
            "Op-amp circuits (LM358, 741).",
            "Rectifiers and regulators (bridge, 7805).",
            "Use graphs (Analog Analysis) for time plots.",
            "Set simulation time and step size.",
          ),
        ],
        {
          about: [
            "Graph-based simulation (Analogue Analysis, Frequency, DC sweep) gives precise plots, better than watching animations.",
            'Convergence errors ("timestep too small") often come from missing grounds, ideal switches, or unrealistic values. Add small resistances or adjust settings.',
            "Compare simulation results with hand calculations to check understanding.",
          ],
          steps: [
            "Build the analog circuit.",
            "Add probes.",
            "Add an analogue graph.",
            "Set time range.",
            "Simulate graph and analyse.",
          ],
          example:
            "A full-wave rectifier with a 1000 µF capacitor is simulated; the graph shows ripple of about 1.2 V at 0.5 A, guiding the choice of a larger capacitor.",
          mistakes: [
            "No ground node.",
            "Too long simulation time with small steps.",
            "Ignoring convergence warnings.",
          ],
          practice: [
            "Plot an RC charging curve.",
            "Simulate a transistor switch.",
            "Plot rectifier ripple.",
          ],
        },
        [
          Q(
            "Precise time plots in Proteus use…",
            ["Analogue analysis graphs", "Only animation", "PCB view", "Text notes"],
            0,
            "Graphs.",
          ),
          Q(
            "Convergence errors often come from…",
            ["Missing ground or unrealistic values", "Too many colours", "Saving", "Zoom"],
            0,
            "SPICE issues.",
          ),
          Q(
            "Always compare simulation with…",
            ["Hand calculations", "Nothing", "Guesses", "Prices"],
            0,
            "Verification.",
          ),
        ],
        calcLab(
          "Rectifier ripple estimate (ΔV ≈ I ÷ (2 × f × C) for full-wave, f = 50 Hz).",
          [
            { label: "I = 0.5 A, C = 1000 µF: ripple (V)", answer: 5, tol: 0, unit: "V" },
            { label: "I = 0.5 A, C = 4700 µF: ripple (V)", answer: 1.064, tol: 0.003, unit: "V" },
            { label: "C needed for 1 V ripple at 0.5 A (µF)", answer: 5000, tol: 0, unit: "µF" },
          ],
          "0.5/(100 × 0.001); 0.5/(100 × 0.0047); 0.5/(100 × 1).",
        ),
      ),
      L(
        "pr-digital",
        "Simulating digital logic",
        8,
        "Digital simulation shows logic states, gates, counters and timing.",
        [
          UL(
            "Logic gates (74HC00, 74HC08, 4011...).",
            "LOGICSTATE inputs and LOGICPROBE outputs.",
            "Clock generators (DCLOCK).",
            "Counters (74HC390, 4017), flip-flops.",
            "7-segment displays with decoders (7447/4511).",
            "Logic analyser to view timing.",
          ),
        ],
        {
          about: [
            "LOGICSTATE lets you click to toggle inputs during simulation; LOGICPROBE shows output 1/0 instantly.",
            "A 4017 decade counter with a 555 clock creates LED chasers, a classic exam project.",
            "Digital timing diagrams help verify sequence circuits like traffic lights.",
          ],
          steps: [
            "Place gates.",
            "Add LOGICSTATE inputs.",
            "Add LOGICPROBE outputs.",
            "Simulate and toggle inputs.",
            "Fill a truth table.",
          ],
          example:
            "Students verify all truth tables for a half adder (XOR + AND) in Proteus before building it on a breadboard.",
          mistakes: [
            "Floating inputs.",
            "Wrong IC pin connections.",
            "Ignoring propagation timing in fast circuits.",
          ],
          practice: [
            "Build and test a half adder.",
            "Create a 4017 LED chaser.",
            "Drive a 7-segment display with a 4511.",
          ],
        },
        [
          Q(
            "Clickable logic input in Proteus?",
            ["LOGICSTATE", "LOGICPROBE", "RES", "BATTERY"],
            0,
            "Toggle input.",
          ),
          Q(
            "Half adder uses…",
            ["XOR and AND gates", "Only OR", "Only NOT", "Op-amps"],
            0,
            "Sum and carry.",
          ),
          Q("4017 is a…", ["Decade counter", "Regulator", "Op-amp", "Timer"], 0, "Sequencer."),
        ],
        matchLab(
          "Half adder outputs for inputs (A, B).",
          ["Sum = 1, Carry = 0", "Sum = 0, Carry = 1", "Sum = 0, Carry = 0"],
          [
            ["A=1, B=0", "Sum = 1, Carry = 0"],
            ["A=1, B=1", "Sum = 0, Carry = 1"],
            ["A=0, B=0", "Sum = 0, Carry = 0"],
            ["A=0, B=1", "Sum = 1, Carry = 0"],
            ["Both inputs HIGH", "Sum = 0, Carry = 1"],
            ["Both inputs LOW", "Sum = 0, Carry = 0"],
          ],
          "Sum = XOR, Carry = AND.",
        ),
      ),
      L(
        "pr-555",
        "Project: 555 timer in Proteus",
        9,
        "Simulate a 555 astable flasher and verify timing with instruments.",
        [
          UL(
            "Place NE555, resistors R1, R2, capacitor C, LED.",
            "Wire astable configuration.",
            "Add oscilloscope on output and capacitor.",
            "Simulate and measure period.",
            "Change values and compare.",
            "Replace R2 with a POT-HG to vary speed live.",
          ),
        ],
        {
          about: [
            "Formula check: f ≈ 1.44 ÷ ((R1 + 2R2) × C). Simulation should match within component tolerance and model accuracy.",
            "Viewing the capacitor voltage shows it oscillating between 1/3 and 2/3 of VCC.",
            "Interactive POT-HG potentiometers can be adjusted during simulation.",
          ],
          steps: [
            "Build the astable.",
            "Add scope probes.",
            "Simulate.",
            "Measure period/frequency.",
            "Compare with calculation.",
          ],
          example:
            "With R1 = 1k, R2 = 10k, C = 100 µF the simulation shows about 0.69 Hz, matching the formula.",
          mistakes: [
            "Pin 4 (reset) not tied to VCC.",
            "Wrong capacitor polarity.",
            "Simulating too short to see cycles.",
          ],
          practice: [
            "Simulate 3 frequency settings.",
            "Measure duty cycle.",
            "Add a live potentiometer.",
          ],
        },
        [
          Q(
            "555 capacitor voltage oscillates between…",
            ["1/3 and 2/3 VCC", "0 and VCC", "VCC and 2VCC", "Negative values"],
            0,
            "Thresholds.",
          ),
          Q(
            "POT-HG allows…",
            ["Adjusting resistance during simulation", "Saving files", "PCB routing", "Nothing"],
            0,
            "Interactive.",
          ),
          Q(
            "Pin 4 of the 555 should connect to…",
            ["VCC", "Ground", "Output", "Nothing"],
            0,
            "Reset.",
          ),
        ],
        calcLab(
          "Predict 555 frequencies.",
          [
            { label: "R1 1k, R2 10k, C 10 µF (Hz)", answer: 6.857, tol: 0.003, unit: "Hz" },
            { label: "R1 2k, R2 47k, C 1 µF (Hz)", answer: 14.98, tol: 0.003, unit: "Hz" },
            {
              label: "Duty cycle for R1 1k, R2 10k (%) = (R1+R2)/(R1+2R2)",
              answer: 52.38,
              tol: 0.003,
              unit: "%",
            },
          ],
          "1.44/(21k × 10µ); 1.44/(96k × 1µ); 11/21.",
        ),
      ),
    ]),
    chapter("Microcontroller simulation", "intermediate", [
      L(
        "pr-arduino-setup",
        "Simulating Arduino in Proteus",
        10,
        "Proteus can run Arduino sketches using the compiled HEX file.",
        [
          UL(
            "Use the ATMEGA328P (or an Arduino library model).",
            "In Arduino IDE: Sketch → Export Compiled Binary (creates .hex).",
            "Double-click the MCU → Program File → select .hex.",
            "Set clock frequency to 16 MHz.",
            "Add LEDs, buttons, LCD as in real wiring.",
            "Run simulation.",
          ),
        ],
        {
          about: [
            "Use the .hex without bootloader (e.g. sketch.ino.standard.hex for Uno) for the bare ATmega328P model.",
            "Pin mapping: Arduino D13 = PB5 on the ATmega328P. Arduino library models label pins like real boards, easier for beginners.",
            "Clock frequency mismatch makes timing wrong (delays too fast/slow).",
          ],
          steps: [
            "Write and compile the sketch.",
            "Export compiled binary.",
            "Place ATmega328P/Arduino model.",
            "Load .hex and set 16 MHz.",
            "Wire peripherals and simulate.",
          ],
          example:
            "A student simulates Blink on PB5 (D13) and sees the LED toggle every second; changing CLKDIV settings incorrectly makes it blink 8× slower, teaching the importance of clock settings.",
          mistakes: [
            "Wrong clock frequency.",
            "Using the bootloader hex variant incorrectly.",
            "Pin mapping confusion.",
          ],
          practice: [
            "Simulate Blink.",
            "Simulate a button-controlled LED.",
            "Print to a virtual terminal.",
          ],
        },
        [
          Q(
            "Arduino IDE option to create .hex?",
            ["Export Compiled Binary", "Upload", "Serial Monitor", "Library Manager"],
            0,
            "Binary export.",
          ),
          Q("Arduino D13 on ATmega328P is…", ["PB5", "PD2", "PC0", "PB0"], 0, "Pin mapping."),
          Q(
            "Wrong MCU clock setting causes…",
            ["Incorrect timing", "Better accuracy", "No change", "Colour change"],
            0,
            "Delays scale.",
          ),
        ],
        orderLab(
          "Order the steps to simulate an Arduino sketch.",
          [
            "Write the sketch in Arduino IDE",
            "Export Compiled Binary to get the .hex",
            "Place ATmega328P or Arduino model in Proteus",
            "Load the .hex into the MCU properties",
            "Set the clock to 16 MHz",
            "Wire peripherals and run the simulation",
          ],
          "Code → hex → model → load → clock → run.",
        ),
      ),
      L(
        "pr-pinmap",
        "ATmega328P pin mapping",
        7,
        "Understanding how Arduino pin numbers map to MCU ports helps wiring in Proteus.",
        [
          TABLE(
            ["Arduino pin", "ATmega328P", "Function"],
            ["D0–D7", "PD0–PD7", "D0/D1 = RX/TX"],
            ["D8–D13", "PB0–PB5", "D11–D13 = SPI MOSI/MISO/SCK"],
            ["A0–A5", "PC0–PC5", "A4/A5 = SDA/SCL"],
            ["RESET", "PC6", "Active low"],
            ["Crystal", "PB6/PB7", "XTAL1/XTAL2"],
          ),
        ],
        {
          about: [
            "PWM pins: D3 (PD3), D5 (PD5), D6 (PD6), D9 (PB1), D10 (PB2), D11 (PB3).",
            "In simulation, the bare MCU needs no crystal if you set clock frequency in properties; real hardware needs it.",
            "Analog inputs require AVCC/AREF connected in some models.",
          ],
          steps: [
            "Find Arduino pin in table.",
            "Locate port pin on the MCU symbol.",
            "Wire peripheral.",
            "Double-check PWM/SPI/I²C pins.",
            "Simulate.",
          ],
          example:
            "An I²C LCD doesn't work because it was wired to PC2/PC3. Moving it to PC4/PC5 (A4/A5) fixes it.",
          mistakes: ["Wrong I²C pins.", "Using D0/D1 while also using serial.", "Forgetting AVCC."],
          practice: [
            "Map 10 Arduino pins to ports.",
            "Wire an I²C device to PC4/PC5.",
            "Identify PWM pins on the symbol.",
          ],
        },
        [
          Q("Arduino A4 is…", ["PC4 (SDA)", "PB4", "PD4", "PC0"], 0, "I²C data."),
          Q("Arduino D9 is…", ["PB1", "PD1", "PC1", "PB5"], 0, "PWM pin."),
          Q("D0/D1 are used for…", ["Serial RX/TX", "SPI", "I²C", "Analog"], 0, "UART."),
        ],
        matchLab(
          "Map Arduino pin to ATmega328P port.",
          ["PB5", "PD2", "PC0"],
          [
            ["D13 (built-in LED)", "PB5"],
            ["D2 (interrupt 0)", "PD2"],
            ["A0 (analog input)", "PC0"],
            ["SCK pin", "PB5"],
            ["INT0", "PD2"],
            ["ADC0", "PC0"],
          ],
          "Ports B, D, C.",
        ),
      ),
      L(
        "pr-lcd",
        "LCD and keypad simulation",
        9,
        "Simulate user interfaces: 16×2 LCDs (LM016L) and keypads.",
        [
          UL(
            "LM016L model for 16×2 LCD (HD44780).",
            "4-bit mode wiring: RS, E, D4–D7.",
            "Contrast pin can be grounded in simulation.",
            "Keypad models (KEYPAD-PHONE, 4×4).",
            "Use LiquidCrystal and Keypad libraries in code.",
            "Test menus and inputs virtually.",
          ),
        ],
        {
          about: [
            "Simulation makes UI testing easy: click keypad buttons and watch the LCD update.",
            "Match pin numbers in code (LiquidCrystal lcd(12, 11, 5, 4, 3, 2)) with wiring in Proteus.",
            "I²C LCD backpacks (PCF8574) can also be simulated with the PCF8574 model.",
          ],
          steps: [
            "Place LM016L.",
            "Wire 4-bit mode.",
            "Load a sketch using LiquidCrystal.",
            "Add keypad.",
            "Test interactions.",
          ],
          example:
            'A student builds a password lock UI: keypad entries show as * on the LCD and "ACCESS GRANTED" appears for the correct PIN, all in simulation.',
          mistakes: [
            "Pin mismatch between code and wiring.",
            "Wrong LCD model.",
            "Forgetting library initialisation.",
          ],
          practice: [
            'Display "Habari" on the LCD.',
            "Show keypad presses.",
            "Build a simple menu.",
          ],
        },
        [
          Q(
            "Proteus 16×2 LCD model?",
            ["LM016L", "LM358", "LM317", "L298"],
            0,
            "HD44780 compatible.",
          ),
          Q(
            "4-bit LCD mode uses data pins…",
            ["D4–D7", "D0–D3", "All D0–D7", "None"],
            0,
            "Fewer pins.",
          ),
          Q("I²C LCD backpack chip?", ["PCF8574", "NE555", "7805", "4017"], 0, "I/O expander."),
        ],
        orderLab(
          "Order the LCD 4-bit wiring check.",
          [
            "RS to Arduino pin 12",
            "E to Arduino pin 11",
            "D4 to pin 5",
            "D5 to pin 4",
            "D6 to pin 3",
            "D7 to pin 2",
          ],
          "Matches LiquidCrystal lcd(12, 11, 5, 4, 3, 2).",
        ),
      ),
      L(
        "pr-sensors",
        "Simulating sensors",
        9,
        "Proteus includes models for many sensors, or you can emulate them with potentiometers and sources.",
        [
          UL(
            "LM35 temperature sensor model (adjust temperature).",
            "DHT11/DHT22 models (in some libraries).",
            "LDR model with light control.",
            "Potentiometers to simulate analog sensors.",
            "Ultrasonic models via add-on libraries.",
            "Switches to simulate digital sensors (PIR, float).",
          ),
        ],
        {
          about: [
            "When a sensor model isn't available, emulate its output: a pot for soil moisture (0–5 V), a LOGICSTATE for PIR output.",
            "Third-party libraries add modules (HC-SR04, GSM, Bluetooth); install carefully into the LIBRARY folder from trusted sources.",
            "Testing edge cases (very high/low values) is easy in simulation.",
          ],
          steps: [
            "Choose sensor model or emulator.",
            "Wire to MCU.",
            "Write reading code.",
            "Vary sensor values.",
            "Check outputs/alarms.",
          ],
          example:
            "A fan controller is tested in simulation by adjusting the LM35 temperature from 20 °C to 40 °C and confirming the fan turns on at 30 °C.",
          mistakes: [
            "Untrusted library downloads.",
            "Not testing edge cases.",
            "Forgetting conversion formulas.",
          ],
          practice: [
            "Simulate LM35 with Arduino.",
            "Emulate a soil sensor with a pot.",
            "Test alarm thresholds.",
          ],
        },
        [
          Q(
            "Emulate an analog sensor with…",
            ["A potentiometer", "A fuse", "A crystal", "A speaker"],
            0,
            "Variable voltage.",
          ),
          Q("LM35 at 30 °C outputs…", ["0.30 V", "3.0 V", "30 V", "0.03 V"], 0, "10 mV/°C."),
          Q(
            "Simulation makes it easy to test…",
            ["Edge cases", "Nothing", "Only colours", "Only PCBs"],
            0,
            "Extreme values.",
          ),
        ],
        calcLab(
          "LM35 with Arduino ADC (5 V ref).",
          [
            { label: "At 30 °C: output voltage (V)", answer: 0.3, tol: 0, unit: "V" },
            { label: "ADC reading at 30 °C (×1023/5)", answer: 61.38, tol: 0.003, unit: "" },
            { label: "ADC 82 → temperature (°C)", answer: 40.08, tol: 0.003, unit: "°C" },
          ],
          "0.01 × 30; 0.3/5 × 1023; 82 × 5/1023 × 100.",
        ),
      ),
      L(
        "pr-motors",
        "Motors and actuators in simulation",
        8,
        "Simulate DC motors, servos, steppers and relays with drivers.",
        [
          UL(
            "MOTOR-DC with transistor/MOSFET driver.",
            "L293D/L298 H-bridge models.",
            "MOTOR-PWMSERVO for servos.",
            "MOTOR-STEPPER with ULN2003/L293D.",
            "RELAY models with flyback diodes.",
            "Observe speed/direction animations.",
          ),
        ],
        {
          about: [
            "Motor models show rotation speed and direction, helping verify H-bridge logic.",
            "Include flyback diodes; simulation may show voltage spikes without them, teaching their purpose.",
            "Servo models respond to 50 Hz PWM pulses; use the Servo library in Arduino code.",
          ],
          steps: [
            "Place motor and driver.",
            "Wire control pins.",
            "Load code.",
            "Simulate.",
            "Verify direction/speed.",
          ],
          example:
            "A student tests robot motor logic (forward, reverse, turn) with an L293D in Proteus before soldering the real robot.",
          mistakes: [
            "Driving motors directly from MCU pins.",
            "Missing enable pins on L293D.",
            "No diodes on relays.",
          ],
          practice: [
            "Control a DC motor direction with L293D.",
            "Sweep a servo.",
            "Step a stepper motor.",
          ],
        },
        [
          Q(
            "H-bridge model in Proteus?",
            ["L293D", "LM016L", "LM35", "PCF8574"],
            0,
            "Motor driver.",
          ),
          Q(
            "L293D enable pins must be…",
            ["Driven HIGH (or PWM)", "Floating", "Grounded always", "Unused"],
            0,
            "Enable.",
          ),
          Q(
            "Servo control in Arduino uses…",
            ["Servo library", "LiquidCrystal", "Wire", "Keypad"],
            0,
            "PWM pulses.",
          ),
        ],
        matchLab(
          "L293D input states for motor A (IN1, IN2).",
          ["Forward", "Reverse", "Stop"],
          [
            ["IN1 = HIGH, IN2 = LOW", "Forward"],
            ["IN1 = LOW, IN2 = HIGH", "Reverse"],
            ["IN1 = LOW, IN2 = LOW", "Stop"],
            ["Logic 1, 0", "Forward"],
            ["Logic 0, 1", "Reverse"],
            ["Both inputs equal (brake/stop)", "Stop"],
          ],
          "Opposite inputs drive; equal inputs stop.",
        ),
      ),
      L(
        "pr-serial",
        "Serial communication simulation",
        8,
        "Use the virtual terminal to send and receive serial data.",
        [
          UL(
            "Connect virtual terminal RXD to MCU TX and TXD to MCU RX.",
            "Set matching baud rate (e.g. 9600).",
            "Serial.print outputs appear in terminal window.",
            "Type in terminal to send characters.",
            "Use for debugging and command interfaces.",
            "Simulate GSM/Bluetooth modules with libraries.",
          ),
        ],
        {
          about: [
            "Serial command menus (e.g. send '1' to turn on a relay) can be tested fully in simulation.",
            "COMPIM model connects simulation to a real PC COM port for hardware-in-the-loop experiments.",
            "Print debug values to understand code behaviour during simulation.",
          ],
          steps: [
            "Place virtual terminal.",
            "Wire TX/RX crossed.",
            "Set baud.",
            "Run and print.",
            "Send commands.",
          ],
          example:
            "A student simulates an SMS-like command interface: typing ON or OFF in the virtual terminal toggles a relay model.",
          mistakes: ["TX to TX wiring.", "Baud mismatch.", "Forgetting Serial.begin in code."],
          practice: [
            "Print sensor readings.",
            "Build a command interface.",
            "Experiment with COMPIM (optional).",
          ],
        },
        [
          Q("Virtual terminal RXD connects to MCU…", ["TX", "RX", "GND", "VCC"], 0, "Crossed."),
          Q(
            "COMPIM is used for…",
            ["Connecting to a real PC COM port", "LCD display", "Motor control", "Power supply"],
            0,
            "Hardware-in-loop.",
          ),
          Q(
            "Garbage text means…",
            ["Baud mismatch", "Wrong LED", "PCB error", "Too much RAM"],
            0,
            "Match baud.",
          ),
        ],
        orderLab(
          "Order the steps to test a serial command interface.",
          [
            "Write code with Serial.begin(9600) and command parsing",
            "Export the .hex and load it",
            "Place and wire the virtual terminal (crossed TX/RX)",
            "Set terminal baud to 9600",
            "Run and type commands",
            "Observe relay/LED responses",
          ],
          "Code → load → wire → configure → test.",
        ),
      ),
      L(
        "pr-pic",
        "Simulating PIC and other microcontrollers",
        8,
        "Proteus supports many MCU families: PIC, AVR, 8051, ARM (in some versions).",
        [
          UL(
            "PIC16F877A/PIC18F4550 common in Tanzanian syllabuses.",
            "Write code in MPLAB X (XC8) or mikroC.",
            "Compile to .hex.",
            "Load .hex and set oscillator frequency.",
            "Add MCLR pull-up (10k) for reset.",
            "Simulate peripherals like ADC, PWM, UART.",
          ),
        ],
        {
          about: [
            "PIC configuration bits (oscillator type, watchdog) affect behaviour; set them correctly in code.",
            "8051 (AT89C51) is still taught in some courses; Keil generates .hex for Proteus.",
            "Same Proteus skills apply across MCU families: load hex, set clock, wire peripherals.",
          ],
          steps: [
            "Write PIC code.",
            "Compile to hex.",
            "Place PIC model.",
            "Load hex, set frequency.",
            "Simulate.",
          ],
          example:
            "Students simulate a PIC16F877A thermometer with LM35 and LCD for a lab assignment, then build it on a development board.",
          mistakes: ["Wrong configuration bits.", "MCLR floating.", "Frequency mismatch."],
          practice: [
            "Blink an LED with PIC16F877A.",
            "Read ADC with PIC.",
            "Compare PIC and AVR workflows.",
          ],
        },
        [
          Q(
            "PIC MCLR pin needs…",
            ["A pull-up resistor (e.g. 10k)", "Ground", "Nothing", "AC"],
            0,
            "Reset.",
          ),
          Q("PIC C compiler?", ["MPLAB XC8", "Arduino only", "Excel", "LTspice"], 0, "Microchip."),
          Q(
            "Common PIC in syllabuses?",
            ["PIC16F877A", "ESP32", "ATmega2560 only", "Raspberry Pi"],
            0,
            "Classic.",
          ),
        ],
        matchLab(
          "Match MCU family to development tool.",
          ["Arduino IDE", "MPLAB X / XC8", "Keil"],
          [
            ["ATmega328P sketch", "Arduino IDE"],
            ["PIC16F877A firmware", "MPLAB X / XC8"],
            ["AT89C51 (8051) program", "Keil"],
            ["Arduino Uno project", "Arduino IDE"],
            ["PIC18F4550 USB project", "MPLAB X / XC8"],
            ["8051 assembly lab", "Keil"],
          ],
          "Each family has typical tools.",
        ),
      ),
      L(
        "pr-libraries",
        "Component libraries and models",
        8,
        "Knowing how Proteus libraries work helps you find parts and avoid unsimulatable models.",
        [
          UL(
            "Library browser: search by keyword, category, manufacturer.",
            "Check preview: schematic symbol, PCB package and whether a simulation model exists.",
            "Generic parts (RES, CAP, LED) are flexible.",
            "Specific parts (LM317, IRF540) have SPICE models.",
            "Third-party libraries add modules (sensors, GSM, Arduino boards).",
            "Back up custom libraries.",
          ),
        ],
        {
          about: [
            'The library preview indicates "No Simulator Model" for parts that only draw or lay out; avoid them in simulation designs.',
            "Third-party library files (.LIB/.IDX/.HEX) go into the Proteus LIBRARY/MODELS folders; download only from trusted sources.",
            "Creating your own part (symbol + package) is possible with Make Device for components not in libraries.",
          ],
          steps: [
            "Search the part.",
            "Check model and package in preview.",
            "Place and test.",
            "Install trusted extra libraries if needed.",
            "Back up custom parts.",
          ],
          example:
            "A student needs an HC-SR04 model; she installs a trusted ultrasonic library and simulates distance readings with a slider.",
          mistakes: [
            "Using parts without simulation models.",
            "Installing untrusted libraries.",
            "Not backing up custom parts.",
          ],
          practice: [
            "Find 5 parts and check their models.",
            "Install an extra library (trusted source).",
            "Create a simple custom device.",
          ],
        },
        [
          Q(
            "Library preview helps check…",
            ["Simulation model and PCB package", "Price", "Colour", "Weight"],
            0,
            "Availability.",
          ),
          Q(
            '"No Simulator Model" means…',
            ["The part can't be simulated", "It's free", "It's broken", "It's 3D"],
            0,
            "Drawing only.",
          ),
          Q(
            "Custom parts are made with…",
            ["Make Device", "Gerber export", "Virtual terminal", "BOM"],
            0,
            "Part creation.",
          ),
        ],
        matchLab(
          "Generic or specific part?",
          ["Generic", "Specific model"],
          [
            ["RES", "Generic"],
            ["LM317", "Specific model"],
            ["CAP", "Generic"],
            ["IRF540", "Specific model"],
            ["LED-RED", "Generic"],
            ["NE555", "Specific model"],
          ],
          "Generic parts take any value; specific parts model real ICs.",
        ),
      ),
      L(
        "pr-debug",
        "Debugging simulations",
        9,
        "Simulation problems are usually wiring, model or setting issues.",
        [
          TABLE(
            ["Problem", "Check"],
            ["Nothing happens", "Hex loaded? Clock set? Power/ground connected?"],
            ["Simulation error/log messages", "Read the Simulation Log for details"],
            ["Timestep too small", "Ground, ideal switches, capacitor values"],
            ["Slow simulation", "Reduce animation, simplify circuit, shorter time"],
            ["LCD blank", "Wiring vs code pins, initialisation"],
            ["Wrong timing", "MCU clock frequency"],
          ),
        ],
        {
          about: [
            "The Simulation Log (Debug menu) lists warnings and errors with component references.",
            "Pause and step through MCU code using the source-level debugger when available (with COF/ELF files).",
            "Simplify: remove parts until it works, then add back to find the problem.",
          ],
          steps: [
            "Read the log.",
            "Check power/ground.",
            "Check MCU settings.",
            "Simplify the circuit.",
            "Re-add parts gradually.",
          ],
          example:
            'A simulation shows "No model specified" for a part from an unofficial library. Replacing it with a built-in equivalent fixes the error.',
          mistakes: [
            "Ignoring the log.",
            "Parts without simulation models.",
            "Huge circuits that run slowly.",
          ],
          practice: [
            "Read logs from a broken simulation.",
            "Fix a timestep error.",
            "Speed up a slow simulation.",
          ],
        },
        [
          Q(
            "Where are simulation errors listed?",
            ["Simulation Log", "Title block", "BOM", "Nowhere"],
            0,
            "Debug info.",
          ),
          Q(
            '"No model specified" means…',
            ["The part has no simulation model", "Wrong colour", "Saved incorrectly", "PCB error"],
            0,
            "Model missing.",
          ),
          Q(
            "Slow simulation fix?",
            ["Reduce animation/simplify", "Add more parts", "Increase time", "Change font"],
            0,
            "Performance.",
          ),
        ],
        orderLab(
          "Order the debugging steps for a non-working MCU simulation.",
          [
            "Check the Simulation Log",
            "Confirm power and ground connections",
            "Confirm .hex loaded and clock frequency",
            "Check pin mapping vs code",
            "Simplify by removing peripherals",
            "Re-add parts one by one",
          ],
          "Log → power → firmware → pins → simplify.",
        ),
      ),
    ]),
    chapter("Projects and PCB", "advanced", [
      L(
        "pr-project-traffic",
        "Project: traffic light controller",
        9,
        "Simulate a complete traffic light with pedestrian crossing.",
        [
          UL(
            "ATmega328P/Arduino with 6 LEDs (two directions).",
            "Pedestrian button with interrupt.",
            "Buzzer for crossing signal.",
            "State machine timing.",
            "Virtual terminal for debug.",
            "Logic analyser for timing verification.",
          ),
        ],
        {
          about: [
            "State machine design keeps logic clean: NS_GREEN, NS_YELLOW, ALL_RED, EW_GREEN, EW_YELLOW, PED_CROSS.",
            "The logic analyser verifies that conflicting greens never occur, a safety requirement.",
            "Simulation results support your lab report with screenshots and timing diagrams.",
          ],
          steps: [
            "Design states and timings.",
            "Draw circuit.",
            "Write code.",
            "Simulate and verify timing.",
            "Document results.",
          ],
          example:
            "A team proves with the logic analyser that both directions are never green at the same time, earning full marks for their safety analysis.",
          mistakes: [
            "Conflicting greens.",
            "No all-red interval.",
            "Blocking delays ignoring pedestrian button.",
          ],
          practice: [
            "Build the controller.",
            "Capture timing diagrams.",
            "Add pedestrian crossing.",
          ],
        },
        [
          Q(
            "Safety requirement in traffic lights?",
            ["Never both directions green", "Always green", "Random timing", "No red"],
            0,
            "Conflict-free.",
          ),
          Q(
            "All-red interval helps…",
            ["Clear the junction safely", "Save power", "Nothing", "Speed traffic"],
            0,
            "Safety.",
          ),
          Q(
            "Verify timing with…",
            ["Logic analyser", "Ammeter", "Battery", "Fuse"],
            0,
            "Timing diagrams.",
          ),
        ],
        orderLab(
          "Order the traffic light states.",
          [
            "North–South green",
            "North–South yellow",
            "All red",
            "East–West green",
            "East–West yellow",
            "All red",
          ],
          "Safe cycle with clearance.",
        ),
      ),
      L(
        "pr-project-thermo",
        "Project: digital thermometer with alarm",
        9,
        "Combine sensor, MCU, LCD and alarm output in a complete simulation.",
        [
          UL(
            "LM35 sensor to A0.",
            "16×2 LCD for display.",
            "Buzzer/LED alarm above threshold.",
            "Button to set threshold.",
            "EEPROM to save threshold (simulated).",
            "Virtual terminal logging.",
          ),
        ],
        {
          about: [
            "Simulation lets you sweep temperature to verify alarm thresholds and hysteresis.",
            "Display formatting: show one decimal and a degree symbol (custom character).",
            "Add a relay output to control a fan as an extension.",
          ],
          steps: [
            "Wire sensor, LCD and alarm.",
            "Write code.",
            "Simulate temperature changes.",
            "Verify alarm logic.",
            "Add threshold setting.",
          ],
          example:
            "A student's simulated vaccine fridge monitor alarms above 8 °C and below 2 °C, with readings logged to the virtual terminal every 5 seconds.",
          mistakes: [
            "No hysteresis (alarm flickers).",
            "Wrong ADC conversion.",
            "Unformatted display.",
          ],
          practice: ["Build the thermometer.", "Add hysteresis.", "Log readings to terminal."],
        },
        [
          Q(
            "Hysteresis prevents…",
            ["Alarm flickering at threshold", "Display", "Logging", "Power"],
            0,
            "Stability.",
          ),
          Q(
            "Vaccine range example?",
            ["2–8 °C", "20–30 °C", "−20 °C only", "50 °C"],
            0,
            "Cold chain.",
          ),
          Q(
            "Show degree symbol on LCD using…",
            ["Custom character", "Bigger font", "Colour", "PCB"],
            0,
            "CGRAM.",
          ),
        ],
        calcLab(
          "Thermometer logic (LM35, 5 V, 10-bit).",
          [
            { label: "ADC 16 → °C", answer: 7.82, tol: 0.003, unit: "°C" },
            { label: "ADC 18 → °C", answer: 8.8, tol: 0.003, unit: "°C" },
            { label: "ADC value at the 8 °C alarm threshold", answer: 16.37, tol: 0.003, unit: "" },
          ],
          "16 × 500/1023; 18 × 500/1023; 0.08/5 × 1023.",
        ),
      ),
      L(
        "pr-power-supply",
        "Project: regulated power supply design",
        9,
        "Design and simulate a 230 V AC to 5 V DC linear supply (simulation only for mains parts).",
        [
          UL(
            "Transformer (230 V : 12 V) model.",
            "Bridge rectifier.",
            "Smoothing capacitor.",
            "7805 regulator with capacitors.",
            "Load resistor to test current.",
            "Graphs of each stage.",
          ),
        ],
        {
          about: [
            "Simulation is the safe way to learn mains supply stages; real mains building requires qualified supervision.",
            "Plot each stage: AC secondary, rectified pulses, smoothed DC with ripple, regulated 5 V.",
            "Check regulator dropout: minimum input must stay above about 7 V even at ripple troughs.",
          ],
          steps: [
            "Place transformer and bridge.",
            "Add capacitor.",
            "Add 7805 and caps.",
            "Add load.",
            "Plot waveforms at each stage.",
          ],
          example:
            "Simulation shows ripple troughs at 9 V with 1000 µF at 0.3 A, safely above the 7805's 7 V requirement.",
          mistakes: [
            "Building mains circuits without supervision.",
            "Ignoring ripple troughs.",
            "Undersized capacitors.",
          ],
          practice: [
            "Simulate the supply.",
            "Measure ripple at 0.1, 0.3, 0.5 A.",
            "Choose capacitor size.",
          ],
        },
        [
          Q(
            "Stage after the bridge rectifier?",
            ["Smoothing capacitor", "Transformer", "Load first", "Fuse only"],
            0,
            "Filter.",
          ),
          Q("7805 needs input at least about…", ["7 V", "5 V", "3 V", "30 V"], 0, "Dropout."),
          Q(
            "Real mains circuits require…",
            ["Qualified supervision", "Nothing", "Wet hands", "No fuses"],
            0,
            "Safety.",
          ),
        ],
        calcLab(
          "Supply design (12 V RMS secondary, 2 diode drops of 0.7 V).",
          [
            { label: "Peak secondary voltage (12 × 1.414)", answer: 16.97, tol: 0.003, unit: "V" },
            { label: "Peak after bridge (minus 1.4 V)", answer: 15.57, tol: 0.003, unit: "V" },
            {
              label: "7805 heat at 0.3 A with average input 14 V (W)",
              answer: 2.7,
              tol: 0,
              unit: "W",
            },
          ],
          "12 × 1.414; − 1.4; (14 − 5) × 0.3.",
        ),
      ),
      L(
        "pr-pcb-intro",
        "From schematic to PCB layout (ARES)",
        10,
        "Proteus PCB Layout turns your schematic into a board design.",
        [
          UL(
            "Ensure every part has a PCB package (footprint).",
            "Tools → Netlist to PCB (or switch to PCB tab).",
            "Define board edge (Board Edge layer).",
            "Place components logically.",
            "Route tracks (manual or auto-router).",
            "Run Design Rule Check (DRC).",
          ),
        ],
        {
          about: [
            "Simulation-only parts (e.g. virtual instruments, some models) have no footprints; replace or exclude them before layout.",
            "Placement matters more than routing: put connectors at edges, decoupling caps near ICs, group functional blocks.",
            "Track widths: wider for power (e.g. 1 mm for 1–2 A), thinner for signals (0.3 mm).",
          ],
          steps: [
            "Assign packages.",
            "Transfer to PCB.",
            "Draw board outline.",
            "Place components.",
            "Route and DRC.",
          ],
          example:
            "A student's LED flasher schematic transfers to a 40 × 30 mm board; after placement and auto-routing, DRC passes and Gerbers are exported for manufacturing.",
          mistakes: ["Missing packages.", "Poor placement.", "Skipping DRC."],
          practice: [
            "Transfer a simple circuit to PCB.",
            "Draw a board edge.",
            "Route and run DRC.",
          ],
        },
        [
          Q(
            "Before PCB layout, every part needs…",
            ["A PCB package/footprint", "A colour", "A simulation graph", "A price"],
            0,
            "Footprints.",
          ),
          Q(
            "DRC checks…",
            ["Design rules like clearance and widths", "Spelling", "Prices", "Code"],
            0,
            "Manufacturability.",
          ),
          Q("Power tracks should be…", ["Wider", "Thinner", "Random", "Invisible"], 0, "Current."),
        ],
        orderLab(
          "Order the Proteus PCB workflow.",
          [
            "Assign PCB packages to all parts",
            "Transfer the netlist to PCB layout",
            "Draw the board edge",
            "Place components",
            "Route tracks",
            "Run DRC and export Gerbers",
          ],
          "Footprints → transfer → outline → place → route → check.",
        ),
      ),
      L(
        "pr-pcb-3d",
        "3D view, Gerbers and manufacturing",
        8,
        "Check your board visually and export manufacturing files.",
        [
          UL(
            "3D Visualiser shows the assembled board.",
            "Check component heights and connector access.",
            "Output → Gerber/Excellon to generate files.",
            "Include copper layers, silkscreen, solder mask, drill files, board outline.",
            "Zip files and upload to a manufacturer.",
            "Generate BOM for purchasing.",
          ),
        ],
        {
          about: [
            "Use the manufacturer's capabilities (minimum track width, spacing, drill sizes) as your design rules.",
            "Preview Gerbers in a Gerber viewer before ordering to catch missing layers.",
            "Local PCB fabrication options exist in some institutions; overseas fabs (JLCPCB, PCBWay) are cheap but take time to ship.",
          ],
          steps: [
            "Review 3D view.",
            "Export Gerbers and drill files.",
            "Check in a Gerber viewer.",
            "Generate BOM.",
            "Order boards.",
          ],
          example:
            "A team notices in 3D view that a tall capacitor blocks the USB connector. Moving it before ordering saves a failed batch.",
          mistakes: ["Missing drill files.", "Not checking Gerbers.", "Ignoring fab capabilities."],
          practice: [
            "Export Gerbers for a design.",
            "View them in an online Gerber viewer.",
            "Generate a BOM.",
          ],
        },
        [
          Q("Drill file format?", ["Excellon", "MP3", "DOCX", "JPEG"], 0, "Holes."),
          Q(
            "Check Gerbers using…",
            ["A Gerber viewer", "Paint", "Word", "Nothing"],
            0,
            "Verification.",
          ),
          Q(
            "3D view helps detect…",
            ["Mechanical clashes", "Code bugs", "Wi-Fi issues", "Nothing"],
            0,
            "Physical fit.",
          ),
        ],
        matchLab(
          "Which manufacturing file?",
          ["Copper layer Gerber", "Drill (Excellon)", "Silkscreen Gerber"],
          [
            ["Tracks and pads", "Copper layer Gerber"],
            ["Hole positions and sizes", "Drill (Excellon)"],
            ["R1, C2 labels printed on the board", "Silkscreen Gerber"],
            ["Top copper", "Copper layer Gerber"],
            ["Via holes", "Drill (Excellon)"],
            ["Logo and polarity marks", "Silkscreen Gerber"],
          ],
          "Copper, holes, labels.",
        ),
      ),
      L(
        "pr-limitations",
        "Simulation vs reality",
        8,
        "Simulations are powerful but have limits. Real testing is always required.",
        [
          UL(
            "Models are approximations; tolerances and parasitics may be missing.",
            "Timing in MCU simulation may be slower than real time.",
            "No real-world noise, EMI or temperature effects (by default).",
            "Power supply limits and wiring resistance often ignored.",
            "Some parts have no models.",
            "Build and measure to confirm.",
          ),
        ],
        {
          about: [
            "Classic surprise: a circuit works in simulation but fails in reality due to missing decoupling capacitors or noisy power.",
            "Use simulation to explore and catch logic errors early; use prototypes to confirm physical behaviour.",
            "Report both simulation and measurement results in lab reports and compare.",
          ],
          steps: [
            "Simulate.",
            "Build prototype.",
            "Measure.",
            "Compare results.",
            "Explain differences.",
          ],
          example:
            "An Arduino motor project works perfectly in Proteus but resets on hardware due to motor noise. Adding capacitors and separate supply fixes it.",
          mistakes: [
            "Trusting simulation completely.",
            "Not comparing with measurements.",
            "Ignoring power and noise.",
          ],
          practice: [
            "Compare a simulated and real 555 frequency.",
            "List 3 differences and causes.",
            "Write a comparison table.",
          ],
        },
        [
          Q(
            "Simulation usually ignores…",
            ["Real noise and parasitics", "Ohm's law", "Logic", "Voltages"],
            0,
            "Idealised.",
          ),
          Q(
            "Best practice?",
            ["Simulate, then build and measure", "Simulate only", "Build only", "Neither"],
            0,
            "Both.",
          ),
          Q(
            "Common real-world issue missing in simulation?",
            ["Motor noise causing resets", "LED colours", "Resistor values", "Wires"],
            0,
            "EMI.",
          ),
        ],
        calcLab(
          "Compare simulated vs measured 555 frequency.",
          [
            {
              label: "Simulated 6.86 Hz, measured 6.2 Hz: difference (%) relative to simulated",
              answer: 9.62,
              tol: 0.005,
              unit: "%",
            },
            {
              label: "Capacitor tolerance −20% on 10 µF: actual µF",
              answer: 8,
              tol: 0,
              unit: "µF",
            },
            {
              label: "Frequency with 12 µF instead of 10 µF (R1 1k, R2 10k) (Hz)",
              answer: 5.714,
              tol: 0.003,
              unit: "Hz",
            },
          ],
          "(6.86−6.2)/6.86; 10 × 0.8; 1.44/(21k × 12µ).",
        ),
      ),
      L(
        "pr-report",
        "Lab reports with Proteus",
        7,
        "Proteus results make strong lab reports when presented clearly.",
        [
          UL(
            "Objective and theory (with formulas).",
            "Schematic screenshot (clean, labelled).",
            "Simulation results: graphs, scope captures, tables.",
            "Calculations vs simulation comparison.",
            "Discussion of differences.",
            "Conclusion and improvements.",
          ),
        ],
        {
          about: [
            "Export high-quality images (File → Export Graphics) instead of blurry screenshots.",
            "Tables comparing calculated, simulated and measured values show depth of understanding.",
            "Explain why results differ (tolerances, models, measurement errors).",
          ],
          steps: [
            "Write objective and theory.",
            "Export schematic image.",
            "Capture results.",
            "Make comparison table.",
            "Discuss and conclude.",
          ],
          example:
            "A student's 555 lab report includes formula derivation, schematic, oscilloscope capture, and a table with calculated (0.686 Hz), simulated (0.68 Hz) and measured (0.66 Hz) values.",
          mistakes: ["Blurry screenshots.", "No comparison with theory.", "No discussion."],
          practice: [
            "Export a schematic graphic.",
            "Create a comparison table.",
            "Write a discussion paragraph.",
          ],
        },
        [
          Q(
            "Best schematic images come from…",
            ["Export Graphics", "Phone photos of the screen", "Hand drawing only", "Nothing"],
            0,
            "Quality.",
          ),
          Q(
            "A comparison table includes…",
            ["Calculated, simulated, measured values", "Only prices", "Names", "Nothing"],
            0,
            "Analysis.",
          ),
          Q(
            "Discussion explains…",
            ["Differences and their causes", "Nothing", "Weather", "Font choices"],
            0,
            "Understanding.",
          ),
        ],
        orderLab(
          "Order a lab report.",
          [
            "Title and objective",
            "Theory and formulas",
            "Circuit diagram",
            "Simulation results",
            "Comparison and discussion",
            "Conclusion",
          ],
          "Standard structure.",
        ),
      ),
      L(
        "pr-capstone",
        "Capstone: simulate and lay out a complete project",
        10,
        "Design, simulate and create a PCB for a complete microcontroller project in Proteus.",
        [
          UL(
            "Choose a project (e.g. smart irrigation, alarm, data logger).",
            "Schematic with MCU, sensors, display, outputs, power.",
            "Firmware compiled and simulated.",
            "Test all features virtually.",
            "PCB layout, DRC, 3D check, Gerbers.",
            "Report with results and BOM.",
          ),
        ],
        {
          about: [
            "This end-to-end workflow mirrors professional product development at small scale.",
            "Keep the design manageable: one MCU, 2–3 inputs, 2–3 outputs, power supply.",
            "A finished PCB design file and simulation video make excellent portfolio items.",
          ],
          steps: [
            "Define features.",
            "Draw schematic.",
            "Write and simulate firmware.",
            "Lay out PCB.",
            "Document and present.",
          ],
          example:
            "A student's smart irrigation capstone in Proteus includes LM35, soil sensor (pot emulation), LCD, relay and pump, plus a 60 × 50 mm PCB ready for manufacture.",
          mistakes: ["Too many features.", "Skipping simulation tests.", "No documentation."],
          practice: [
            "Write project requirements.",
            "Complete schematic and simulation.",
            "Create the PCB and report.",
          ],
        },
        [
          Q(
            "Capstone workflow ends with…",
            ["PCB files, BOM and report", "Only code", "Only a sketch", "Nothing"],
            0,
            "Complete.",
          ),
          Q(
            "Good scope for a capstone?",
            ["One MCU, few inputs/outputs", "Hundreds of parts", "No MCU", "Only resistors"],
            0,
            "Manageable.",
          ),
          Q(
            "Portfolio items include…",
            ["Simulation video and PCB design", "Nothing", "Only grades", "Receipts"],
            0,
            "Evidence.",
          ),
        ],
        orderLab(
          "Order the capstone steps.",
          [
            "Define requirements and features",
            "Draw the schematic",
            "Write and compile firmware",
            "Simulate and test all features",
            "Design the PCB and run DRC",
            "Export Gerbers, BOM and write the report",
          ],
          "Requirements → design → firmware → test → layout → deliver.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "Arduino sketch must be loaded into Proteus as…",
      ["A compiled .hex file", "An .ino file directly", "A PDF", "A JPEG"],
      0,
      "Binary.",
    ),
    Q(
      "Arduino delays run 16× too slow in simulation. Likely cause?",
      ["Wrong MCU clock frequency setting", "Bad LED", "Wrong colour", "No PCB"],
      0,
      "Clock.",
    ),
    Q(
      "Clickable digital input component?",
      ["LOGICSTATE", "LOGICPROBE", "LM016L", "MOTOR-DC"],
      0,
      "Input.",
    ),
    Q(
      "Serial.print output appears in the…",
      ["Virtual terminal", "Voltmeter", "PCB view", "BOM"],
      0,
      "UART.",
    ),
    Q(
      "Virtual terminal RXD connects to the MCU…",
      ["TX pin", "RX pin", "GND", "Reset"],
      0,
      "Crossed.",
    ),
    Q(
      '"Timestep too small" errors often come from…',
      ["Missing ground or unrealistic models", "Too many labels", "Large fonts", "Saving"],
      0,
      "SPICE.",
    ),
    Q(
      "Arduino A4/A5 on ATmega328P are…",
      ["PC4/PC5 (SDA/SCL)", "PB4/PB5", "PD4/PD5", "PC0/PC1"],
      0,
      "I²C.",
    ),
    Q(
      "L293D IN1 = HIGH, IN2 = LOW makes the motor…",
      ["Turn forward", "Stop", "Reverse", "Brake"],
      0,
      "Direction.",
    ),
    Q(
      "Before PCB layout, parts need…",
      ["Footprints/packages", "Animations", "Graphs", "Colours"],
      0,
      "Layout.",
    ),
    Q(
      "Files sent to PCB manufacturers?",
      ["Gerbers + Excellon drill", "HEX files", "PDF reports", "Proteus .pdsprj only"],
      0,
      "Manufacturing.",
    ),
    Q(
      "Circuit works in Proteus but resets on hardware when motor runs.",
      [
        "Real-world noise/power not modelled; add decoupling and separate supply",
        "Proteus bug only",
        "Wrong LED",
        "Bad report",
      ],
      0,
      "Reality.",
    ),
    Q(
      "Ripple for full-wave at 0.5 A, 50 Hz, 1000 µF?",
      ["~5 V", "~0.5 V", "~50 V", "~0.05 V"],
      0,
      "I/(2fC).",
    ),
  ],
};
