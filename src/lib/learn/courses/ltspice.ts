import {
  calcLab,
  chapter,
  CODE,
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
  slug: "ltspice-for-beginners",
  app: "ltspice",
  title: E("LTspice for Beginners"),
  tagline: E(
    "Simulate analog and power circuits with free LTspice: schematics, sources, transient, AC and DC sweep analyses, measurements, diodes, transistors, op-amps, filters, rectifiers, regulators, switching converters and solar/battery models, with a calculation lab in every lesson.",
  ),
  chapters: [
    chapter("LTspice basics", "beginner", [
      L(
        "lt-intro",
        "What LTspice is",
        7,
        "LTspice is a free, fast SPICE circuit simulator from Analog Devices, widely used by engineers for analog and power electronics.",
        [
          TABLE(
            ["Feature", "Benefit"],
            ["Free, no size limits", "Use for coursework and professional work"],
            ["Fast SPICE engine", "Simulates switching power supplies well"],
            ["Large model library", "Analog Devices/Linear Technology ICs and generic parts"],
            ["Waveform viewer", "Plot, measure and compare signals"],
            ["Windows, macOS (and Linux via Wine)", "Runs on most computers"],
          ),
        ],
        {
          about: [
            "SPICE (Simulation Program with Integrated Circuit Emphasis) calculates voltages and currents using component models and circuit equations.",
            "LTspice is ideal for analog behaviour: filters, amplifiers, rectifiers, regulators, converters. It's not designed for microcontroller firmware (use Proteus for that).",
            "On Ubuntu, LTspice runs well under Wine; download from analog.com.",
          ],
          steps: [
            "Download LTspice from analog.com.",
            "Install (Wine on Ubuntu).",
            "Open an example from the examples folder.",
            "Run it.",
            "Explore the waveform viewer.",
          ],
          example:
            "An engineering student verifies a solar charger's buck converter design in LTspice before ordering parts, catching an undersized inductor.",
          mistakes: [
            "Expecting MCU code simulation.",
            "Downloading from unofficial sites.",
            "Skipping examples.",
          ],
          practice: [
            "Install LTspice.",
            "Run 2 example circuits.",
            "List what types of circuits you'll simulate.",
          ],
        },
        [
          Q(
            "LTspice is best for…",
            ["Analog and power circuits", "Running Arduino code", "Spreadsheets", "Video editing"],
            0,
            "SPICE.",
          ),
          Q(
            "LTspice cost?",
            ["Free", "Expensive licence", "Monthly fee", "Per circuit"],
            0,
            "Free tool.",
          ),
          Q(
            "On Ubuntu LTspice runs via…",
            ["Wine", "Excel", "Android", "Nothing"],
            0,
            "Compatibility layer.",
          ),
        ],
        matchLab(
          "LTspice or Proteus?",
          ["LTspice", "Proteus"],
          [
            ["Buck converter switching waveforms", "LTspice"],
            ["Arduino LCD menu with firmware", "Proteus"],
            ["Op-amp filter frequency response", "LTspice"],
            ["PIC microcontroller traffic light", "Proteus"],
            ["Rectifier ripple analysis", "LTspice"],
            ["Keypad + LCD password lock", "Proteus"],
          ],
          "Analog/power vs microcontroller simulation.",
        ),
      ),
      L(
        "lt-interface",
        "Drawing your first schematic",
        8,
        "LTspice schematics use simple keyboard shortcuts to place parts and wires.",
        [
          TABLE(
            ["Key", "Action"],
            ["R", "Resistor"],
            ["C", "Capacitor"],
            ["L", "Inductor"],
            ["D", "Diode"],
            ["G", "Ground"],
            ["F2", "Component library"],
            ["F3", "Draw wire"],
            ["F4", "Net label"],
            ["Ctrl+R / Ctrl+E", "Rotate / mirror"],
            ["Right-click part", "Edit value"],
          ),
        ],
        {
          about: [
            "Every LTspice circuit needs a ground (node 0). Without it, simulation fails with errors.",
            "Values use SPICE suffixes: k, meg (mega!), m (milli), u (micro), n, p. 1M means 1 milli, not mega; use 1meg.",
            "Net labels name nodes (e.g. OUT, VIN), making plots and measurements easier.",
          ],
          steps: [
            "Open a new schematic.",
            "Place a voltage source (F2 → voltage).",
            "Place resistors (R).",
            "Wire them (F3).",
            "Add ground (G) and label nodes (F4).",
          ],
          example:
            "A student types 1M for a 1 MΩ resistor and gets strange results: LTspice read 1 mΩ. Changing to 1meg fixes the simulation.",
          mistakes: ["No ground.", "Using M for mega.", "Unlabelled nodes."],
          practice: [
            "Draw a voltage divider.",
            "Label input and output nodes.",
            "Set values with correct suffixes.",
          ],
        },
        [
          Q(
            "In SPICE, 1M means…",
            ["1 milli", "1 mega", "1 micro", "1 million always"],
            0,
            "Use meg.",
          ),
          Q("Mega in LTspice is written…", ["meg", "M", "Mg", "mega always"], 0, "Suffix."),
          Q(
            "Every circuit needs…",
            ["Ground (node 0)", "An LED", "A microcontroller", "A transformer"],
            0,
            "Reference.",
          ),
        ],
        calcLab(
          "SPICE value suffixes (enter in base units).",
          [
            { label: "4.7k → ohms", answer: 4700, tol: 0, unit: "Ω" },
            { label: "2.2meg → ohms", answer: 2200000, tol: 0, unit: "Ω" },
            { label: "100n → farads × 10⁹ (i.e. nF value)", answer: 100, tol: 0, unit: "nF" },
          ],
          "k = 10³; meg = 10⁶; n = 10⁻⁹.",
        ),
      ),
      L(
        "lt-sources",
        "Voltage and current sources",
        9,
        "Sources drive your circuit: DC, sine, pulse and piecewise-linear (PWL).",
        [
          TABLE(
            ["Source type", "Syntax example", "Use"],
            ["DC", "12", "Batteries, supplies"],
            ["SINE", "SINE(0 325 50)", "Mains (325 V peak, 50 Hz)"],
            ["PULSE", "PULSE(0 5 0 1n 1n 0.5m 1m)", "Square waves, PWM"],
            ["PWL", "PWL(0 0 1m 5 2m 5)", "Custom waveforms"],
            ["Current source", "I1 with value", "LED drivers, solar cell models"],
          ),
        ],
        {
          about: [
            "PULSE parameters: Vinitial, Von, Tdelay, Trise, Tfall, Ton, Tperiod. A 1 kHz 50% square: Ton 0.5m, Tperiod 1m.",
            "SINE parameters: offset, amplitude (peak), frequency. Tanzania mains: SINE(0 325 50) for 230 V RMS.",
            "Series resistance (in source advanced settings) models real supplies and batteries.",
          ],
          steps: [
            "Place source.",
            "Right-click → Advanced.",
            "Choose function.",
            "Enter parameters.",
            "Simulate and verify waveform.",
          ],
          example:
            "To test a PWM-dimmed LED, a student uses PULSE(0 5 0 10n 10n 250u 1m) to create 1 kHz, 25% duty cycle.",
          mistakes: [
            "Entering RMS instead of peak for SINE.",
            "Wrong PULSE order.",
            "Ideal sources causing unrealistic currents.",
          ],
          practice: [
            "Create a 50 Hz mains source.",
            "Make a 1 kHz 50% square wave.",
            "Add series resistance to a battery source.",
          ],
        },
        [
          Q(
            "SINE amplitude is entered as…",
            ["Peak voltage", "RMS voltage", "Peak-to-peak", "Average"],
            0,
            "Peak.",
          ),
          Q("230 V RMS peak is about…", ["325 V", "230 V", "460 V", "163 V"], 0, "× 1.414."),
          Q(
            "PULSE Ton/Tperiod sets…",
            ["Duty cycle", "Amplitude", "Offset", "Phase only"],
            0,
            "Ratio.",
          ),
        ],
        calcLab(
          "PULSE parameter design.",
          [
            { label: "Period for 2 kHz (µs)", answer: 500, tol: 0, unit: "µs" },
            { label: "Ton for 30% duty at 2 kHz (µs)", answer: 150, tol: 0, unit: "µs" },
            { label: "Peak for 12 V RMS sine (V)", answer: 16.97, tol: 0.003, unit: "V" },
          ],
          "1/2000; 0.3 × 500; 12 × 1.414.",
        ),
      ),
      L(
        "lt-op-point",
        "DC operating point (.op)",
        8,
        ".op calculates steady DC voltages and currents in the circuit.",
        [
          CODE(".op", "SPICE directive: calculate the DC operating point"),
          UL(
            "Place directive with S (SPICE directive) or Simulate → Edit Simulation Cmd.",
            "Results show node voltages and branch currents.",
            "Hover over wires/parts to see values on the schematic.",
            "Great for dividers, bias points, regulators.",
            "Compare with hand calculations.",
            "Check power dissipation by hovering with Alt.",
          ),
        ],
        {
          about: [
            "Transistor bias checks: .op shows base, collector and emitter voltages to confirm the transistor is on/off or in the active region.",
            "Power dissipation: Alt-click a component in a transient plot to see its power; in .op, calculate V × I.",
            "Errors in .op often reveal floating nodes or missing ground.",
          ],
          steps: [
            "Build circuit.",
            "Add .op.",
            "Run.",
            "Read node voltages.",
            "Compare with calculations.",
          ],
          example:
            "A voltage divider with 10k and 4.7k from 12 V shows 3.84 V at the output in .op, matching 12 × 4.7/14.7.",
          mistakes: [
            "Floating nodes.",
            "Expecting time waveforms from .op.",
            "Not checking currents.",
          ],
          practice: [
            "Run .op on a divider.",
            "Check a transistor's bias point.",
            "Calculate power in a resistor.",
          ],
        },
        [
          Q(
            ".op calculates…",
            [
              "DC steady-state voltages/currents",
              "Waveforms over time",
              "Frequency response",
              "PCB layout",
            ],
            0,
            "Operating point.",
          ),
          Q(
            "Floating nodes cause…",
            ["Simulation errors", "Better accuracy", "Nothing", "Faster runs"],
            0,
            "Need DC path.",
          ),
          Q(
            "Divider 12 V, 10k top, 4.7k bottom → Vout?",
            ["~3.84 V", "~6 V", "~8.2 V", "~1.2 V"],
            0,
            "Ratio.",
          ),
        ],
        calcLab(
          "Predict .op results.",
          [
            { label: "Divider 12 V, 10k/4.7k: Vout (V)", answer: 3.837, tol: 0.003, unit: "V" },
            { label: "Current through divider (mA)", answer: 0.8163, tol: 0.003, unit: "mA" },
            { label: "Power in 10k resistor (mW)", answer: 6.664, tol: 0.003, unit: "mW" },
          ],
          "12 × 4.7/14.7; 12/14.7k; I² × 10k.",
        ),
      ),
      L(
        "lt-transient",
        "Transient analysis (.tran)",
        10,
        "Transient analysis shows how voltages and currents change over time.",
        [
          CODE(
            ".tran 0 20m 0 10u",
            ".tran <Tstep> <Tstop> <Tstart> <Tmaxstep>: simulate 20 ms with 10 µs max step",
          ),
          UL(
            "Click on a node to plot its voltage.",
            "Click on a component to plot its current.",
            "Drag between nodes for differential voltage.",
            "Use cursors to measure time and values.",
            "Zoom by dragging a box.",
            "Set max timestep for accurate fast signals.",
          ),
        ],
        {
          about: [
            "Choose stop time to show enough cycles (e.g. 5–10 periods) and max timestep about 1/100 of the fastest period for accuracy.",
            "Startup behaviour (capacitors charging) appears at the beginning; use Tstart or skip initial operating point (uic) when appropriate.",
            "Saving many nodes in long simulations creates huge files; use .save to limit.",
          ],
          steps: [
            "Add .tran directive.",
            "Run.",
            "Probe nodes and currents.",
            "Measure with cursors.",
            "Adjust timestep for accuracy.",
          ],
          example:
            "An RC circuit (10k, 10 µF) charging from 5 V reaches 3.16 V at 100 ms (one τ) in the transient plot, confirming theory.",
          mistakes: [
            "Stop time too short.",
            "Timestep too large (jagged waveforms).",
            "Plotting wrong nodes.",
          ],
          practice: [
            "Plot an RC charge curve.",
            "Measure τ with cursors.",
            "Plot current through a capacitor.",
          ],
        },
        [
          Q(
            "Transient analysis shows…",
            ["Signals over time", "Only DC values", "Frequency response", "Bill of materials"],
            0,
            "Time domain.",
          ),
          Q(
            "Max timestep should be about…",
            ["1/100 of fastest period", "Equal to stop time", "1 second always", "Irrelevant"],
            0,
            "Accuracy.",
          ),
          Q(
            "Click a component in schematic during plotting to see…",
            ["Its current", "Its price", "Its footprint", "Nothing"],
            0,
            "Probe.",
          ),
        ],
        calcLab(
          "RC transient predictions (5 V step).",
          [
            { label: "τ for 10k and 10 µF (ms)", answer: 100, tol: 0, unit: "ms" },
            { label: "Voltage at t = τ (V)", answer: 3.16, tol: 0.003, unit: "V" },
            {
              label: "Good .tran stop time to see full charge (5τ) (ms)",
              answer: 500,
              tol: 0,
              unit: "ms",
            },
          ],
          "RC; 5 × 0.632; 5 × 100.",
        ),
      ),
      L(
        "lt-ac",
        "AC analysis and frequency response",
        9,
        "AC analysis shows how circuits respond across frequencies: filters, amplifiers, stability.",
        [
          CODE(".ac dec 100 10 100k", "100 points per decade from 10 Hz to 100 kHz"),
          UL(
            "Source must have AC amplitude (e.g. AC 1).",
            "Plot shows magnitude (dB) and phase.",
            "−3 dB point = cutoff frequency.",
            "Logarithmic frequency axis.",
            "Bode plots for filters and op-amps.",
            "Linear small-signal analysis (no clipping).",
          ),
        ],
        {
          about: [
            "dB = 20·log10(Vout/Vin). −3 dB means output is ~70.7% of input.",
            "RC low-pass cutoff fc = 1/(2πRC); the plot should cross −3 dB there.",
            "AC analysis ignores non-linear effects like clipping; use transient for large signals.",
          ],
          steps: [
            "Set source AC 1.",
            "Add .ac directive.",
            "Run and plot output.",
            "Find −3 dB point with cursor.",
            "Compare with calculation.",
          ],
          example:
            "A 1.6k/100 nF low-pass filter shows −3 dB at about 995 Hz, matching the 1 kHz design target.",
          mistakes: [
            "Forgetting AC amplitude.",
            "Reading AC plot for large-signal clipping.",
            "Linear frequency axis for wide ranges.",
          ],
          practice: [
            "Plot RC low-pass response.",
            "Find cutoff frequency.",
            "Compare high-pass and low-pass.",
          ],
        },
        [
          Q("−3 dB corresponds to…", ["~70.7% of input", "50%", "10%", "100%"], 0, "Half power."),
          Q(
            "AC analysis requires…",
            ["An AC amplitude on the source", "A PCB", "MCU code", "Nothing"],
            0,
            "Small-signal.",
          ),
          Q(
            "Clipping is studied with…",
            ["Transient analysis", "AC analysis", ".op only", "BOM"],
            0,
            "Non-linear.",
          ),
        ],
        calcLab(
          "Filter cutoff and dB.",
          [
            { label: "fc for R 1.6k, C 100 nF (Hz)", answer: 994.7, tol: 0.003, unit: "Hz" },
            { label: "Gain of 0.1 (Vout/Vin) in dB", answer: -20, tol: 0, unit: "dB" },
            { label: "Gain of 10 in dB", answer: 20, tol: 0, unit: "dB" },
          ],
          "1/(2π × 1600 × 1e-7); 20 log 0.1; 20 log 10.",
        ),
      ),
      L(
        "lt-dc-sweep",
        "DC sweep and parameter steps",
        8,
        "DC sweep varies a source; .step varies component values to compare designs.",
        [
          CODE(
            ".dc V1 0 12 0.1\n.step param R 1k 10k 1k",
            "Sweep V1 from 0 to 12 V; step R from 1k to 10k",
          ),
          UL(
            "DC sweep shows transfer curves (e.g. diode I–V).",
            ".step runs multiple simulations automatically.",
            "Use {R} as value with .param.",
            "Compare curves in one plot.",
            "Find optimum values.",
            "Combine with .meas for automatic results.",
          ),
        ],
        {
          about: [
            "Diode I–V curve: sweep voltage across a diode with a small series resistor and plot current to see the knee around 0.6–0.7 V.",
            ".step param lets you try component tolerances or design options in one run.",
            "Monte Carlo (mc function) simulates random tolerances to estimate production variation.",
          ],
          steps: [
            "Define parameter with {R}.",
            "Add .step directive.",
            "Add analysis (.dc/.tran).",
            "Run and compare curves.",
            "Choose the best value.",
          ],
          example:
            "Stepping an LED resistor from 100 Ω to 470 Ω shows current from ~28 mA to ~6 mA, helping choose 220 Ω for ~13 mA.",
          mistakes: [
            "Forgetting braces {R}.",
            "Too many steps (cluttered plots).",
            "Not labelling results.",
          ],
          practice: [
            "Plot a diode I–V curve.",
            "Step an LED resistor.",
            "Run a simple Monte Carlo.",
          ],
        },
        [
          Q(
            ".step param is used to…",
            ["Run simulations with different values", "Draw PCB", "Print BOM", "Add ground"],
            0,
            "Sweeps.",
          ),
          Q("Parameter values are written as…", ["{R}", "[R]", "(R)", "<R>"], 0, "Braces."),
          Q(
            "Monte Carlo analysis estimates…",
            ["Effects of component tolerances", "Weather", "Price", "Colour"],
            0,
            "Variation.",
          ),
        ],
        calcLab(
          "LED current vs resistor (5 V, Vf 2 V).",
          [
            { label: "R = 100 Ω → current (mA)", answer: 30, tol: 0, unit: "mA" },
            { label: "R = 470 Ω → current (mA)", answer: 6.383, tol: 0.003, unit: "mA" },
            {
              label: "Number of runs for .step 1k to 10k step 1k",
              answer: 10,
              tol: 0,
              unit: "runs",
            },
          ],
          "3/100; 3/470; (10−1)/1 + 1.",
        ),
      ),
      L(
        "lt-meas",
        "Measurements with .meas",
        8,
        ".meas extracts numbers (max, min, average, RMS, frequency, rise time) automatically.",
        [
          CODE(
            ".meas TRAN Vmax MAX V(out)\n.meas TRAN Vrip PP V(out) FROM 15m TO 20m\n.meas TRAN Iavg AVG I(R1)",
            "Results appear in the SPICE Error Log (Ctrl+L)",
          ),
          UL(
            "MAX, MIN, AVG, RMS, PP (peak-to-peak).",
            "FROM/TO limits the window.",
            "TRIG/TARG for timing (rise time, delay).",
            "Works with .step for tables of results.",
            "Saves manual cursor work.",
            "View results in the log.",
          ),
        ],
        {
          about: [
            "Measure after startup transients settle (e.g. FROM 15m TO 20m for a 50 Hz supply).",
            "Efficiency of converters: .meas average output power and input power, then compute ratio.",
            "With .step, .meas creates tables you can plot (e.g. ripple vs capacitor value).",
          ],
          steps: [
            "Write .meas directives.",
            "Run simulation.",
            "Open log (Ctrl+L).",
            "Read results.",
            "Combine with .step for comparisons.",
          ],
          example:
            "A student measures rectifier ripple for capacitors 470 µF to 4700 µF with .step and .meas, producing a ripple table in seconds.",
          mistakes: [
            "Measuring during startup.",
            "Wrong node names.",
            "Forgetting to open the log.",
          ],
          practice: [
            "Measure max and RMS of a sine.",
            "Measure ripple PP.",
            "Create a ripple table with .step.",
          ],
        },
        [
          Q(
            ".meas results appear in…",
            ["SPICE Error Log (Ctrl+L)", "Schematic title", "PCB", "Nowhere"],
            0,
            "Log.",
          ),
          Q("PP measures…", ["Peak-to-peak", "Power", "Phase", "Period"], 0, "Ripple."),
          Q(
            "Measure ripple after…",
            ["Startup settles", "Time zero", "Simulation ends", "Never"],
            0,
            "Steady state.",
          ),
        ],
        calcLab(
          "RMS and averages.",
          [
            { label: "RMS of a 10 V peak sine (V)", answer: 7.071, tol: 0.003, unit: "V" },
            {
              label: "Average of a 5 V, 25% duty square wave (V)",
              answer: 1.25,
              tol: 0,
              unit: "V",
            },
            { label: "Efficiency: Pout 9 W, Pin 10.6 W (%)", answer: 84.91, tol: 0.003, unit: "%" },
          ],
          "10/√2; 5 × 0.25; 9/10.6.",
        ),
      ),
      L(
        "lt-viewer",
        "Waveform viewer tips and exporting data",
        7,
        "The waveform viewer is where you analyse results; learning its tools saves time.",
        [
          UL(
            "Click nodes/parts to add traces; Ctrl-click a trace name to delete.",
            "Cursors: click trace label to attach cursors; read Δt and ΔV.",
            "Ctrl-click a trace label for average and RMS over the view.",
            "Add plot panes for different scales.",
            "Write expressions like V(out)*I(R1).",
            "File → Export data as text for Excel/Python.",
          ),
        ],
        {
          about: [
            "Expressions: plot power as V(n001)*I(R1), or gain as V(out)/V(in). LTspice evaluates them over time.",
            "Separate panes keep voltages and currents readable when scales differ.",
            "Exporting data lets you create report-quality charts in Excel or Python matplotlib.",
          ],
          steps: [
            "Plot key signals.",
            "Attach cursors.",
            "Use Ctrl-click for averages.",
            "Plot an expression.",
            "Export data.",
          ],
          example:
            "A student plots instantaneous power in a resistor using V(a,b)*I(R2) and reads its average with Ctrl-click: 0.48 W, confirming a ½ W resistor is too small for margin.",
          mistakes: [
            "Cluttered single pane.",
            "Reading values by eye instead of cursors.",
            "Screenshots instead of exported data for reports.",
          ],
          practice: [
            "Plot an expression.",
            "Measure Δt between edges.",
            "Export and chart data in Excel.",
          ],
        },
        [
          Q(
            "Average of a trace over the view?",
            ["Ctrl-click its label", "Double-click the schematic", "Press F2", "Use .op"],
            0,
            "Quick stats.",
          ),
          Q(
            "Power trace expression example?",
            ["V(n1)*I(R1)", "V(n1)+R1", "I(R1)/2π", "R1*C1"],
            0,
            "Product.",
          ),
          Q(
            "Export data for Excel via…",
            ["File → Export data as text", "Print screen", "Copy schematic", "Nothing"],
            0,
            "Data.",
          ),
        ],
        orderLab(
          "Order the steps to analyse a waveform professionally.",
          [
            "Run the simulation",
            "Plot required traces in separate panes",
            "Attach cursors to measure values",
            "Use Ctrl-click for averages/RMS",
            "Export data as text",
            "Create report charts",
          ],
          "Plot → measure → export → report.",
        ),
      ),
    ]),
    chapter("Analog circuits", "intermediate", [
      L(
        "lt-diodes",
        "Diodes and rectifiers",
        9,
        "Simulate half-wave, full-wave and bridge rectifiers with smoothing.",
        [
          UL(
            "Diode models: 1N4148, 1N4007 (in LTspice libraries or generic D).",
            "Half-wave: one diode.",
            "Bridge: four diodes.",
            "Add smoothing capacitor and load resistor.",
            "Measure ripple and peak voltage.",
            "Check diode peak currents (inrush).",
          ),
        ],
        {
          about: [
            "Capacitor charging current pulses in rectifiers can be much larger than load current; check diode ratings.",
            "Ripple: half-wave ΔV ≈ I/(fC); full-wave ΔV ≈ I/(2fC).",
            "Transformer models can be made with coupled inductors (K statement) for realistic simulations.",
          ],
          steps: [
            "Build rectifier.",
            "Add capacitor and load.",
            "Run .tran for several cycles.",
            "Measure ripple and peaks.",
            "Compare half vs full-wave.",
          ],
          example:
            "Simulation shows a 2200 µF capacitor draws 4 A current pulses with a 0.5 A load, so the student chooses 3 A diodes with surge rating, not 1 A.",
          mistakes: ["Ignoring peak diode currents.", "Too short simulation.", "No load resistor."],
          practice: [
            "Compare half-wave and bridge ripple.",
            "Measure diode peak current.",
            "Model a transformer with K.",
          ],
        },
        [
          Q(
            "Full-wave ripple formula?",
            ["I/(2fC)", "I/(fC)", "fC/I", "I × C"],
            0,
            "Twice frequency.",
          ),
          Q(
            "Rectifier diodes see…",
            [
              "Large current pulses when charging caps",
              "Constant tiny current",
              "No current",
              "AC only",
            ],
            0,
            "Peaks.",
          ),
          Q(
            "Transformers in LTspice can be modelled with…",
            ["Coupled inductors (K)", "Resistors only", "LEDs", "Labels"],
            0,
            "Mutual coupling.",
          ),
        ],
        calcLab(
          "Rectifier ripple (f = 50 Hz).",
          [
            { label: "Half-wave, 0.2 A, 1000 µF (V)", answer: 4, tol: 0, unit: "V" },
            { label: "Full-wave, 0.2 A, 1000 µF (V)", answer: 2, tol: 0, unit: "V" },
            {
              label: "Full-wave C for 0.5 V ripple at 0.2 A (µF)",
              answer: 4000,
              tol: 0,
              unit: "µF",
            },
          ],
          "0.2/(50 × 0.001); 0.2/(100 × 0.001); 0.2/(100 × 0.5).",
        ),
      ),
      L(
        "lt-zener",
        "Zener diodes and simple regulators",
        8,
        "Zener regulators provide simple reference voltages.",
        [
          UL(
            "Series resistor from supply to zener.",
            "Zener reverse-biased, load in parallel.",
            "Rs = (Vin − Vz) ÷ (Iz + IL).",
            "Check zener power: P = Vz × Iz(max).",
            "Line and load regulation simulation.",
            "Better: use regulator ICs for real loads.",
          ),
        ],
        {
          about: [
            "Zener regulators waste power and regulate poorly with changing loads; they're good for references and low current.",
            "Simulate load regulation by stepping load resistance; line regulation by sweeping input voltage.",
            "When the load disconnects, all current flows through the zener: size its power rating for that case.",
          ],
          steps: [
            "Choose zener voltage.",
            "Calculate Rs.",
            "Simulate with load steps.",
            "Check zener power.",
            "Evaluate regulation.",
          ],
          example:
            "A 5.1 V zener reference from 12 V with 10 mA load needs Rs ≈ (12 − 5.1)/(15 mA) = 460 Ω; simulation shows output stays near 5.1 V for loads up to 10 mA.",
          mistakes: [
            "Undersized zener power rating.",
            "Using zeners for high current.",
            "Ignoring no-load case.",
          ],
          practice: [
            "Design a 3.3 V zener reference.",
            "Step load in simulation.",
            "Compute worst-case zener power.",
          ],
        },
        [
          Q(
            "Zener regulators suit…",
            ["Low-current references", "High-current loads", "Motors", "AC mains"],
            0,
            "Limited.",
          ),
          Q(
            "Worst-case zener power occurs when…",
            ["Load disconnects", "Load is maximum", "Input is zero", "Never"],
            0,
            "All current in zener.",
          ),
          Q(
            "Rs formula?",
            ["(Vin − Vz)/(Iz + IL)", "Vz × IL", "Vin/Vz", "IL/Iz"],
            0,
            "Series resistor.",
          ),
        ],
        calcLab(
          "Zener regulator design (Vin 12 V, Vz 5.1 V, IL 10 mA, Iz 5 mA).",
          [
            { label: "Rs (Ω)", answer: 460, tol: 0, unit: "Ω" },
            { label: "No-load zener current (mA)", answer: 15, tol: 0, unit: "mA" },
            { label: "No-load zener power (mW)", answer: 76.5, tol: 0, unit: "mW" },
          ],
          "6.9/0.015; all 15 mA through zener; 5.1 × 15.",
        ),
      ),
      L(
        "lt-bjt",
        "Transistor switches and amplifiers",
        10,
        "Simulate BJT switching and common-emitter amplification.",
        [
          UL(
            "Models: 2N3904, 2N2222, BC547 (add models if needed).",
            "Switch: check saturation (VCE ≈ 0.1–0.2 V).",
            "Amplifier: bias with divider; emitter resistor for stability.",
            "Plot input and output waveforms.",
            "Measure gain = Vout/Vin.",
            "Check clipping with larger inputs.",
          ),
        ],
        {
          about: [
            "Common-emitter voltage gain ≈ −RC/RE (with bypassed RE, gain increases but stability decreases).",
            "Biasing so VCE ≈ VCC/2 allows maximum symmetrical output swing.",
            "Transistor models from manufacturers can be added with .model or .include statements.",
          ],
          steps: [
            "Build circuit.",
            "Run .op to check bias.",
            "Run .tran with small sine.",
            "Measure gain.",
            "Increase input to see clipping.",
          ],
          example:
            "A common-emitter amplifier with RC = 4.7k, RE = 1k gives a simulated gain of about −4.5, close to the −4.7 estimate.",
          mistakes: [
            "Poor biasing (clipping).",
            "Missing models.",
            "Not checking saturation in switches.",
          ],
          practice: [
            "Simulate a BJT LED switch.",
            "Design and simulate a CE amplifier.",
            "Find the clipping input level.",
          ],
        },
        [
          Q(
            "CE amplifier gain estimate (unbypassed RE)?",
            ["−RC/RE", "RC × RE", "RE/RC", "1"],
            0,
            "Ratio.",
          ),
          Q(
            "Best bias for symmetric swing?",
            ["VCE ≈ VCC/2", "VCE = 0", "VCE = VCC", "Random"],
            0,
            "Mid-point.",
          ),
          Q("Saturated switch VCE?", ["~0.1–0.2 V", "VCC", "5 V", "−1 V"], 0, "Fully on."),
        ],
        calcLab(
          "Amplifier and switch calculations.",
          [
            { label: "Gain with RC 4.7k, RE 1k", answer: -4.7, tol: 0.001, unit: "×" },
            {
              label: "Output amplitude for 0.2 V peak input (V peak, magnitude)",
              answer: 0.94,
              tol: 0.003,
              unit: "V",
            },
            {
              label: "Base resistor for 5 V drive, Ib 2 mA, Vbe 0.7 V (Ω)",
              answer: 2150,
              tol: 0,
              unit: "Ω",
            },
          ],
          "−4.7/1; 0.2 × 4.7; 4.3/0.002.",
        ),
      ),
      L(
        "lt-mosfet",
        "MOSFET switching",
        9,
        "Simulate MOSFET switches for loads, PWM and power circuits.",
        [
          UL(
            "Models: IRF540, IRLZ44N (add), generic NMOS.",
            "Gate drive voltage and gate resistor.",
            "Observe switching transitions and losses.",
            "Flyback diode with inductive loads.",
            "Measure Rds(on) losses: P = I² × Rds.",
            "Gate charge slows switching with weak drivers.",
          ),
        ],
        {
          about: [
            "Switching losses occur during transitions when voltage and current overlap; faster edges reduce them.",
            "Inductive loads without flyback diodes produce large voltage spikes visible in simulation, sometimes exceeding MOSFET ratings.",
            "Logic-level MOSFETs fully turn on at 4.5 V (or lower); standard ones need ~10 V.",
          ],
          steps: [
            "Build MOSFET switch.",
            "Drive gate with PULSE.",
            "Plot drain voltage and current.",
            "Add/remove flyback diode.",
            "Measure losses.",
          ],
          example:
            "Simulating a 12 V motor (modelled as R + L) switched at 20 kHz shows a 60 V spike without a diode; adding a Schottky diode clamps it to ~12.5 V.",
          mistakes: [
            "No flyback diode.",
            "Insufficient gate voltage.",
            "Ignoring switching losses.",
          ],
          practice: [
            "Simulate with and without flyback diode.",
            "Compare gate resistors 10 Ω vs 1k.",
            "Calculate conduction loss.",
          ],
        },
        [
          Q(
            "Switching losses happen when…",
            [
              "Voltage and current overlap during transitions",
              "MOSFET is fully off",
              "No load",
              "Never",
            ],
            0,
            "Transitions.",
          ),
          Q(
            "Larger gate resistor makes switching…",
            ["Slower", "Faster", "Same", "Impossible"],
            0,
            "Gate charge.",
          ),
          Q(
            "Inductive spike protection?",
            ["Flyback diode", "Bigger LED", "Thinner wire", "Nothing"],
            0,
            "Clamp.",
          ),
        ],
        calcLab(
          "MOSFET losses.",
          [
            { label: "Conduction loss: 5 A, Rds(on) 0.044 Ω (W)", answer: 1.1, tol: 0, unit: "W" },
            { label: "Same with logic-level 0.022 Ω (W)", answer: 0.55, tol: 0, unit: "W" },
            {
              label:
                "Switching loss ≈ 0.5 × V × I × (tr+tf) × f: 12 V, 5 A, 100 ns total, 20 kHz (W)",
              answer: 0.06,
              tol: 0,
              unit: "W",
            },
          ],
          "25 × 0.044; 25 × 0.022; 0.5 × 12 × 5 × 1e-7 × 20000.",
        ),
      ),
      L(
        "lt-opamp",
        "Op-amp circuits",
        10,
        "Simulate amplifiers, buffers, comparators and active filters with op-amp models.",
        [
          UL(
            "Use LT/ADI op-amp models (e.g. LT1001, LT1006) or UniversalOpAmp.",
            "Power the op-amp (single or dual supply).",
            "Non-inverting gain 1 + Rf/Rg.",
            "Inverting gain −Rf/Rin.",
            "Check output swing limits.",
            "Check bandwidth with AC analysis.",
          ),
        ],
        {
          about: [
            "Real op-amps have limited gain-bandwidth product (GBW): gain × bandwidth ≈ constant. A 1 MHz GBW op-amp with gain 100 has ~10 kHz bandwidth.",
            "Rail-to-rail op-amps reach close to supply rails; others lose 1–2 V.",
            "Single-supply circuits need a mid-supply bias for AC signals.",
          ],
          steps: [
            "Place op-amp model.",
            "Connect supplies.",
            "Build gain network.",
            "Run .tran and .ac.",
            "Check gain, swing and bandwidth.",
          ],
          example:
            "A microphone preamp with gain 100 on a 1 MHz GBW op-amp shows −3 dB at about 10 kHz in AC analysis, adequate for voice.",
          mistakes: [
            "Forgetting op-amp supplies.",
            "Ignoring GBW.",
            "Expecting rail-to-rail outputs from non-RRO parts.",
          ],
          practice: [
            "Simulate gain 10 non-inverting amp.",
            "Find its bandwidth.",
            "Build a single-supply amplifier.",
          ],
        },
        [
          Q(
            "GBW 1 MHz, gain 100 → bandwidth ≈",
            ["10 kHz", "1 MHz", "100 Hz", "100 MHz"],
            0,
            "GBW/gain.",
          ),
          Q(
            "Op-amp models need…",
            ["Supply connections", "No power", "MCU code", "PCB"],
            0,
            "Active device.",
          ),
          Q(
            "Single-supply AC amplifiers need…",
            ["Mid-supply bias", "Negative supply only", "No bias", "AC mains"],
            0,
            "Headroom.",
          ),
        ],
        calcLab(
          "Op-amp design.",
          [
            { label: "Gain 1 + Rf/Rg with Rf 90k, Rg 10k", answer: 10, tol: 0, unit: "×" },
            {
              label: "Bandwidth with 1 MHz GBW at that gain (kHz)",
              answer: 100,
              tol: 0,
              unit: "kHz",
            },
            { label: "Gain in dB", answer: 20, tol: 0, unit: "dB" },
          ],
          "1 + 9; 1000/10; 20 log 10.",
        ),
      ),
      L(
        "lt-filters",
        "Passive and active filters",
        9,
        "Filters shape frequency content: remove noise, select bands, smooth signals.",
        [
          TABLE(
            ["Filter", "Passes", "Use"],
            ["Low-pass", "Below fc", "Sensor smoothing, anti-aliasing"],
            ["High-pass", "Above fc", "Remove DC/hum"],
            ["Band-pass", "Around f0", "Select tones"],
            ["Notch", "Rejects f0", "Remove 50 Hz hum"],
            ["Sallen-Key (active)", "2nd-order with op-amp", "Steeper rolloff"],
          ),
        ],
        {
          about: [
            "First-order filters roll off at −20 dB/decade; second-order at −40 dB/decade.",
            "Anti-aliasing: before an ADC sampling at fs, filter signals above fs/2.",
            "50 Hz hum from mains can be reduced with notch filters or better grounding/shielding.",
          ],
          steps: [
            "Choose filter type and fc.",
            "Calculate components.",
            "Simulate .ac.",
            "Check −3 dB and rolloff.",
            "Test with .tran signals.",
          ],
          example:
            "A sensor signal sampled at 100 Hz is filtered with a 2nd-order low-pass at 20 Hz, removing high-frequency noise before the ESP32 ADC.",
          mistakes: [
            "First-order where steep rolloff needed.",
            "Ignoring ADC aliasing.",
            "Wrong component tolerance.",
          ],
          practice: [
            "Design a 1 kHz RC low-pass.",
            "Simulate a Sallen-Key filter.",
            "Compare 1st and 2nd order rolloff.",
          ],
        },
        [
          Q(
            "First-order rolloff?",
            ["−20 dB/decade", "−40 dB/decade", "0", "+20 dB/decade"],
            0,
            "Slope.",
          ),
          Q(
            "Notch filters can remove…",
            ["50 Hz hum", "DC only", "All signals", "Nothing"],
            0,
            "Reject band.",
          ),
          Q(
            "Anti-aliasing filters remove signals above…",
            ["fs/2", "fs × 2", "1 Hz", "Nothing"],
            0,
            "Nyquist.",
          ),
        ],
        calcLab(
          "Filter design.",
          [
            {
              label: "C for 1 kHz low-pass with R = 10k (nF)",
              answer: 15.92,
              tol: 0.003,
              unit: "nF",
            },
            {
              label: "Attenuation 1 decade above fc, first order (dB)",
              answer: -20,
              tol: 0,
              unit: "dB",
            },
            { label: "Nyquist frequency for fs = 100 Hz (Hz)", answer: 50, tol: 0, unit: "Hz" },
          ],
          "1/(2π × 10k × 1000); slope; fs/2.",
        ),
      ),
      L(
        "lt-555",
        "Timers and oscillators",
        8,
        "Simulate 555 timers and oscillators to verify timing.",
        [
          UL(
            "LTspice includes an NE555 model (in Misc).",
            "Build astable/monostable configurations.",
            "Measure frequency with .meas.",
            "Step resistor/capacitor values.",
            "Check output drive with loads.",
            "Compare with formulas.",
          ),
        ],
        {
          about: [
            "LTspice can measure frequency via .meas using TRIG/TARG on rising edges.",
            "Startup cycle differs (capacitor starts at 0 V); measure later cycles.",
            "Ring oscillators and relaxation oscillators can also be explored.",
          ],
          steps: [
            "Place NE555.",
            "Wire astable.",
            "Run .tran.",
            "Measure period.",
            "Step R2 and compare.",
          ],
          example:
            "Stepping R2 from 10k to 100k shows frequency dropping from ~6.9 Hz to ~0.7 Hz with C = 10 µF and R1 = 1k.",
          mistakes: [
            "Measuring the first (longer) cycle.",
            "Wrong pin wiring.",
            "Too short simulation.",
          ],
          practice: ["Simulate an astable.", "Measure period with .meas.", "Step R2 values."],
        },
        [
          Q(
            "First 555 cycle is longer because…",
            ["Capacitor starts from 0 V", "Model error", "Wrong battery", "Nothing"],
            0,
            "Startup.",
          ),
          Q(
            "Frequency can be measured with…",
            [".meas TRIG/TARG", ".op", "AC analysis", "BOM"],
            0,
            "Timing.",
          ),
          Q(
            "Increasing C makes frequency…",
            ["Lower", "Higher", "Same", "Infinite"],
            0,
            "Inverse.",
          ),
        ],
        calcLab(
          "555 astable (R1 1k, C 10 µF).",
          [
            { label: "R2 10k: f (Hz)", answer: 6.857, tol: 0.003, unit: "Hz" },
            { label: "R2 100k: f (Hz)", answer: 0.7164, tol: 0.003, unit: "Hz" },
            { label: "Period at R2 100k (s)", answer: 1.396, tol: 0.003, unit: "s" },
          ],
          "1.44/(21k × 10µ); 1.44/(201k × 10µ); 1/0.7164.",
        ),
      ),
      L(
        "lt-lc",
        "Inductors, LC circuits and resonance",
        8,
        "Inductors and capacitors together create resonance, used in filters, oscillators and wireless power.",
        [
          UL(
            "Resonant frequency f0 = 1 ÷ (2π√(LC)).",
            "Series LC: low impedance at f0.",
            "Parallel LC (tank): high impedance at f0.",
            "Q factor: sharpness of resonance.",
            "Simulate with .ac to see peaks.",
            "Inductor series resistance limits Q.",
          ),
        ],
        {
          about: [
            "Radio tuning circuits use LC resonance to select stations; switching converters use LC filters to smooth output.",
            "Higher Q means sharper peaks and more selective filters; resistance lowers Q.",
            "Real inductors have parasitic resistance and capacitance; add them for realistic simulation.",
          ],
          steps: [
            "Choose L and C.",
            "Calculate f0.",
            "Simulate .ac.",
            "Find peak/notch.",
            "Add resistance and observe Q.",
          ],
          example:
            "An LC filter with 10 µH and 100 µF has f0 ≈ 5 kHz, well below a 500 kHz switching frequency, so it strongly attenuates switching ripple.",
          mistakes: [
            "Ignoring inductor resistance.",
            "Resonance near operating frequencies.",
            "Wrong units in formula.",
          ],
          practice: [
            "Calculate f0 for 3 combinations.",
            "Simulate series and parallel LC.",
            "Change R and observe Q.",
          ],
        },
        [
          Q("Resonant frequency formula?", ["1/(2π√(LC))", "2πLC", "L/C", "1/(LC)"], 0, "LC."),
          Q("Higher resistance makes Q…", ["Lower", "Higher", "Same", "Infinite"], 0, "Damping."),
          Q(
            "Parallel LC at resonance has…",
            ["High impedance", "Zero impedance", "Negative resistance", "No effect"],
            0,
            "Tank.",
          ),
        ],
        calcLab(
          "Resonance calculations.",
          [
            { label: "L 10 µH, C 100 µF: f0 (Hz)", answer: 5033, tol: 0.003, unit: "Hz" },
            { label: "L 100 µH, C 100 nF: f0 (kHz)", answer: 50.33, tol: 0.003, unit: "kHz" },
            { label: "L 1 mH, C 10 nF: f0 (kHz)", answer: 50.33, tol: 0.003, unit: "kHz" },
          ],
          "1/(2π√(1e-5×1e-4)); 1/(2π√(1e-4×1e-7)); 1/(2π√(1e-3×1e-8)).",
        ),
      ),
      L(
        "lt-led-driver",
        "LED driver circuits",
        8,
        "LEDs need controlled current. Simulate resistor, linear and switching LED drivers.",
        [
          UL(
            "Resistor drivers: simple, inefficient at high current.",
            "Constant-current linear drivers (transistor + sense resistor).",
            "Switching LED drivers (buck/boost) for efficiency.",
            "PWM dimming.",
            "LED models: diode with appropriate Vf.",
            "Measure LED current stability vs supply changes.",
          ),
        ],
        {
          about: [
            "Two-transistor constant-current source: current ≈ 0.6 V ÷ Rsense, stable over supply variations.",
            "Solar LED lamps benefit from constant-current drivers because battery voltage varies from 3.0 to 4.2 V.",
            "Sweep supply voltage with .dc to compare stability of resistor vs constant-current drivers.",
          ],
          steps: [
            "Model LED.",
            "Build resistor and constant-current versions.",
            "Sweep supply.",
            "Compare LED current.",
            "Choose design.",
          ],
          example:
            "Simulation shows a resistor driver's LED current varies 2.5× over 3.2–4.2 V battery range, while a constant-current driver varies only 5%.",
          mistakes: [
            "Resistor drivers for variable supplies.",
            "Wrong LED model.",
            "Ignoring power in sense resistor.",
          ],
          practice: [
            "Simulate both drivers.",
            "Sweep supply voltage.",
            "Calculate Rsense for 100 mA.",
          ],
        },
        [
          Q(
            "Constant-current source current ≈",
            ["0.6 V ÷ Rsense", "Vsupply × R", "Vf/Rsense", "0"],
            0,
            "Vbe.",
          ),
          Q(
            "Why constant current for solar lamps?",
            ["Battery voltage varies", "LEDs prefer voltage", "Cheaper always", "No reason"],
            0,
            "Stability.",
          ),
          Q(
            "Compare stability by sweeping…",
            ["Supply voltage with .dc", "Colours", "Time only", "Nothing"],
            0,
            "DC sweep.",
          ),
        ],
        calcLab(
          "Constant-current LED driver (Vbe ≈ 0.6 V).",
          [
            { label: "Rsense for 100 mA (Ω)", answer: 6, tol: 0, unit: "Ω" },
            { label: "Rsense for 20 mA (Ω)", answer: 30, tol: 0, unit: "Ω" },
            { label: "Power in 6 Ω at 100 mA (mW)", answer: 60, tol: 0, unit: "mW" },
          ],
          "0.6/0.1; 0.6/0.02; 0.1² × 6.",
        ),
      ),
    ]),
    chapter("Power electronics and projects", "advanced", [
      L(
        "lt-linear-reg",
        "Linear regulators",
        8,
        "Simulate regulators like LT1086/LM317-style circuits and check dropout and heat.",
        [
          UL(
            "Use LTspice regulator models (e.g. LT1086, LT317A).",
            "Set output with resistor divider.",
            "Step load current.",
            "Measure dropout behaviour.",
            "Calculate dissipation.",
            "Check stability with output capacitor.",
          ),
        ],
        {
          about: [
            "Dropout: when input falls too close to output, regulation fails; simulation shows output tracking input.",
            "Load transient tests (PULSE current source load) reveal output dips and recovery.",
            "Dissipation P = (Vin − Vout) × I determines heatsink needs.",
          ],
          steps: [
            "Build regulator circuit.",
            "Set output voltage.",
            "Add load steps.",
            "Sweep input voltage.",
            "Measure dissipation.",
          ],
          example:
            "An LT317A set to 5 V from a 12 V solar battery dissipates 3.5 W at 0.5 A in simulation, prompting a switch to a buck converter.",
          mistakes: ["Ignoring dropout.", "No output capacitor.", "Underestimating heat."],
          practice: [
            "Simulate an LM317-style 5 V regulator.",
            "Find dropout point.",
            "Simulate a load transient.",
          ],
        },
        [
          Q(
            "Dropout means…",
            ["Input too low to regulate", "Output too high", "Perfect regulation", "Overcurrent"],
            0,
            "Headroom.",
          ),
          Q(
            "Load transient tests use…",
            ["Pulsed current loads", "Fixed resistors only", "No load", "AC analysis only"],
            0,
            "Dynamic.",
          ),
          Q(
            "Linear regulator heat formula?",
            ["(Vin − Vout) × I", "Vin × Vout", "I/V", "V/I"],
            0,
            "Loss.",
          ),
        ],
        calcLab(
          "Linear regulator dissipation.",
          [
            { label: "12 V → 5 V at 0.5 A (W)", answer: 3.5, tol: 0, unit: "W" },
            { label: "Efficiency (%)", answer: 41.67, tol: 0.003, unit: "%" },
            { label: "Same at 7 V input (W)", answer: 1, tol: 0, unit: "W" },
          ],
          "7 × 0.5; 5/12; 2 × 0.5.",
        ),
      ),
      L(
        "lt-buck",
        "Buck converters",
        10,
        "Simulate step-down switching regulators, LTspice's strongest area.",
        [
          UL(
            "Use an LT/ADI buck IC example or build an ideal switch model.",
            "Key parts: switch, diode/sync FET, inductor, output capacitor.",
            "Observe inductor current ripple.",
            "Measure output ripple and efficiency.",
            "Duty cycle D ≈ Vout/Vin.",
            "Step load to test transient response.",
          ),
        ],
        {
          about: [
            "Inductor ripple ΔI = (Vin − Vout) × D ÷ (L × f). Choose L so ripple is ~20–40% of load current.",
            "Output ripple depends on capacitor ESR and capacitance.",
            "LTspice example circuits for ADI parts (right-click part → Open this macro's test fixture) provide ready designs.",
          ],
          steps: [
            "Open a buck example.",
            "Set Vin, Vout, load.",
            "Run .tran.",
            "Measure ripple and efficiency.",
            "Adjust L and C.",
          ],
          example:
            "A student simulates a 24 V → 5 V 2 A buck at 500 kHz. With 10 µH, inductor ripple is 0.79 A (40%); output ripple 15 mV with low-ESR capacitors.",
          mistakes: [
            "Inductor saturating (current too high).",
            "High-ESR capacitors.",
            "Measuring during startup.",
          ],
          practice: [
            "Run an ADI buck example.",
            "Calculate inductor ripple.",
            "Measure efficiency at different loads.",
          ],
        },
        [
          Q("Buck duty cycle ≈", ["Vout/Vin", "Vin/Vout", "1 − Vout", "I/V"], 0, "Ideal."),
          Q(
            "Inductor ripple target?",
            ["20–40% of load current", "0% always", "200%", "Irrelevant"],
            0,
            "Design rule.",
          ),
          Q(
            "Ready designs in LTspice come from…",
            ["Test fixtures/example circuits", "Guessing", "PCB files", "Excel"],
            0,
            "Examples.",
          ),
        ],
        calcLab(
          "Buck design (Vin 24 V, Vout 5 V, f 500 kHz, L 10 µH).",
          [
            { label: "Duty cycle (%)", answer: 20.83, tol: 0.003, unit: "%" },
            { label: "Inductor ripple ΔI (A)", answer: 0.7917, tol: 0.003, unit: "A" },
            { label: "Ripple as % of 2 A load", answer: 39.58, tol: 0.003, unit: "%" },
          ],
          "5/24; (24−5) × 0.2083/(10µ × 500k); 0.7917/2.",
        ),
      ),
      L(
        "lt-boost",
        "Boost converters",
        9,
        "Boost converters raise voltage: Li-ion to 5 V, 12 V to 24 V, LED drivers.",
        [
          UL(
            "Switch to ground, inductor from input, diode to output.",
            "Duty cycle D = 1 − Vin/Vout.",
            "Input current higher than output current.",
            "Check switch and diode ratings.",
            "Output ripple and efficiency.",
            "Use ADI boost examples.",
          ),
        ],
        {
          about: [
            "Power conservation: Iin ≈ Iout × Vout ÷ (Vin × efficiency). A 5 V 1 A output from 3.7 V needs ~1.5 A input at 90%.",
            "At high duty cycles (large boost ratios), losses rise sharply; multi-stage or different topologies may be better.",
            "Boost converters can't regulate below input voltage; when Vin > Vout, output follows input.",
          ],
          steps: [
            "Open boost example.",
            "Set input/output.",
            "Simulate.",
            "Measure input current and ripple.",
            "Check component stress.",
          ],
          example:
            "A power bank design (3.7 V → 5 V, 2 A) simulation shows 3.1 A input current at 87% efficiency, guiding battery and MOSFET selection.",
          mistakes: [
            "Underestimating input current.",
            "Ignoring diode/switch stress.",
            "Expecting step-down capability.",
          ],
          practice: [
            "Calculate boost duty cycle.",
            "Simulate input current.",
            "Compare efficiency at 0.5 A and 2 A.",
          ],
        },
        [
          Q(
            "Boost duty cycle formula?",
            ["1 − Vin/Vout", "Vout/Vin", "Vin × Vout", "Vin/Vout only"],
            0,
            "Ideal.",
          ),
          Q(
            "Boost input current is…",
            ["Higher than output current", "Lower", "Same", "Zero"],
            0,
            "Power balance.",
          ),
          Q(
            "Boost converters can't…",
            ["Output below input voltage", "Raise voltage", "Charge capacitors", "Switch"],
            0,
            "Topology limit.",
          ),
        ],
        calcLab(
          "Boost design (3.7 V → 5 V, 2 A, 87% efficiency).",
          [
            { label: "Duty cycle (%)", answer: 26, tol: 0.003, unit: "%" },
            { label: "Output power (W)", answer: 10, tol: 0, unit: "W" },
            { label: "Input current (A)", answer: 3.107, tol: 0.003, unit: "A" },
          ],
          "1 − 3.7/5; 5 × 2; 10/(3.7 × 0.87).",
        ),
      ),
      L(
        "lt-battery-solar",
        "Modelling batteries and solar cells",
        9,
        "Simple models help simulate solar charging and battery systems.",
        [
          UL(
            "Battery: voltage source with series resistance (internal resistance).",
            "Large capacitor approximates slow battery behaviour in short sims.",
            "Solar cell: current source in parallel with diode and shunt resistor, plus series resistance.",
            "Sweep load to get I–V and P–V curves.",
            "Find maximum power point (MPP).",
            "Test charge controllers with these models.",
          ),
        ],
        {
          about: [
            "Single-diode solar model: Iph (photocurrent) − diode current − shunt leakage = output current. Scaling cells in series gives panel voltage.",
            "MPP occurs at the knee of the I–V curve, typically ~80% of Voc for silicon panels.",
            "Battery internal resistance causes voltage sag under load; simulate to size cables and protection.",
          ],
          steps: [
            "Build solar cell model.",
            "Sweep load resistance.",
            "Plot I–V and P–V.",
            "Find MPP.",
            "Connect to battery model and converter.",
          ],
          example:
            "A student models a 36-cell panel and finds MPP around 17.5 V, 5.7 A (~100 W), then simulates an MPPT buck converter charging a 12 V battery.",
          mistakes: [
            "Ideal batteries with zero resistance.",
            "Ignoring temperature effects.",
            "Confusing Voc with operating voltage.",
          ],
          practice: [
            "Build a solar cell model.",
            "Plot P–V and find MPP.",
            "Simulate battery sag at 10 A.",
          ],
        },
        [
          Q(
            "Battery model basic form?",
            ["Voltage source + series resistance", "Only a resistor", "An LED", "A fuse"],
            0,
            "Internal resistance.",
          ),
          Q(
            "MPP of silicon panels is roughly…",
            ["~80% of Voc", "At Voc", "At 0 V", "At 50% of Isc only"],
            0,
            "Knee.",
          ),
          Q(
            "Solar cell model includes…",
            [
              "Current source, diode, shunt and series resistance",
              "Only a battery",
              "A capacitor only",
              "A transformer",
            ],
            0,
            "Single-diode.",
          ),
        ],
        calcLab(
          "Panel and battery numbers.",
          [
            { label: "MPP voltage ≈ 0.8 × Voc 21.6 V (V)", answer: 17.28, tol: 0.003, unit: "V" },
            { label: "Power at MPP with Imp 5.7 A (W)", answer: 98.5, tol: 0.003, unit: "W" },
            {
              label: "Battery 12.6 V, 0.05 Ω internal, 10 A load → terminal voltage (V)",
              answer: 12.1,
              tol: 0,
              unit: "V",
            },
          ],
          "0.8 × 21.6; 17.28 × 5.7; 12.6 − 10 × 0.05.",
        ),
      ),
      L(
        "lt-thermal",
        "Power dissipation and thermal estimates",
        8,
        "Simulation results feed thermal calculations to prevent overheating.",
        [
          UL(
            "Measure average power in components (Alt-click in plot).",
            "Junction temperature: Tj = Ta + P × θJA.",
            "Use heatsinks to reduce θ (thermal resistance).",
            "Check datasheet maximum Tj (e.g. 150 °C).",
            "Design margin for hot climates (ambient 35–45 °C).",
            "Validate with prototype temperature measurements.",
          ),
        ],
        {
          about: [
            "TO-220 without heatsink θJA ≈ 60 °C/W: 2 W gives a 120 °C rise, too hot in a 40 °C enclosure.",
            "Enclosures in the Tanzanian sun can reach 50–60 °C ambient; include this in calculations.",
            "Thermal design is often the limiting factor for regulators and MOSFETs.",
          ],
          steps: [
            "Measure power.",
            "Find θ values in datasheets.",
            "Calculate Tj.",
            "Add heatsink if needed.",
            "Verify on hardware.",
          ],
          example:
            "A 7805 dissipating 2 W in a 45 °C enclosure would reach 165 °C without a heatsink; with a heatsink (θ total 15 °C/W) it stays near 75 °C.",
          mistakes: [
            "Using 25 °C ambient for outdoor designs.",
            "No heatsink calculation.",
            "Ignoring enclosure temperature.",
          ],
          practice: [
            "Calculate Tj for 3 cases.",
            "Select a heatsink θ.",
            "Measure a regulator's temperature.",
          ],
        },
        [
          Q(
            "Junction temperature formula?",
            ["Ta + P × θJA", "P / θ", "Ta − P", "θ × Ta"],
            0,
            "Thermal.",
          ),
          Q("Typical max Tj?", ["~150 °C", "~50 °C", "~1000 °C", "~0 °C"], 0, "Limit."),
          Q(
            "Outdoor enclosure ambient may reach…",
            ["50–60 °C", "10 °C", "−20 °C", "200 °C"],
            0,
            "Sun.",
          ),
        ],
        calcLab(
          "Thermal calculations.",
          [
            { label: "Ta 45 °C, P 2 W, θJA 60 °C/W → Tj (°C)", answer: 165, tol: 0, unit: "°C" },
            { label: "With heatsink θ 15 °C/W → Tj (°C)", answer: 75, tol: 0, unit: "°C" },
            {
              label: "Max P for Tj 125 °C at Ta 45 °C with θ 15 (W)",
              answer: 5.333,
              tol: 0.003,
              unit: "W",
            },
          ],
          "45 + 120; 45 + 30; 80/15.",
        ),
      ),
      L(
        "lt-models",
        "Adding third-party models",
        7,
        "Manufacturer SPICE models extend LTspice to many real parts.",
        [
          CODE(".include IRLZ44N.lib", "Include a model file in the schematic folder"),
          UL(
            "Download models from manufacturer sites (Infineon, onsemi, TI).",
            "Use .model (single line) or .subckt (subcircuit) files.",
            "Attach model to a symbol (right-click → Value/SpiceModel).",
            "Create or reuse symbols for subcircuits.",
            "Check pin order matches.",
            "Test with a simple circuit first.",
          ),
        ],
        {
          about: [
            "Subcircuit pin order in the .subckt line must match the symbol pin order; mismatches give wrong results silently.",
            "Keep models in the project folder or a shared library folder; document versions.",
            "Some models are encrypted for other simulators (PSpice) and may not work in LTspice.",
          ],
          steps: [
            "Download model.",
            "Place in folder.",
            "Add .include.",
            "Assign to symbol.",
            "Verify with test circuit.",
          ],
          example:
            "A student adds the IRLZ44N model to compare it with IRF540 at 5 V gate drive; simulation clearly shows IRF540 not fully turning on.",
          mistakes: [
            "Wrong pin order.",
            "Using incompatible encrypted models.",
            "Not testing models.",
          ],
          practice: [
            "Add a MOSFET model.",
            "Compare two MOSFETs.",
            "Create a symbol for a subcircuit.",
          ],
        },
        [
          Q("Include a model file with…", [".include", ".op", ".ac", ".tran"], 0, "Directive."),
          Q(
            "Subcircuit pin order must match…",
            ["The symbol pins", "Alphabetical order", "Colours", "Nothing"],
            0,
            "Mapping.",
          ),
          Q(
            "Where to get models?",
            ["Manufacturer websites", "Random forums only", "Social media", "Nowhere"],
            0,
            "Trusted.",
          ),
        ],
        orderLab(
          "Order the steps to add a manufacturer model.",
          [
            "Download the model file from the manufacturer",
            "Save it in the project folder",
            "Add a .include directive",
            "Place a matching symbol",
            "Set the symbol's model name",
            "Verify with a simple test circuit",
          ],
          "Download → include → assign → test.",
        ),
      ),
      L(
        "lt-capstone",
        "Capstone: solar charger power stage",
        10,
        "Design and simulate a solar-to-battery charging power stage with measurements.",
        [
          UL(
            "Solar panel model (MPP ~17–18 V).",
            "Buck converter to 13.8–14.4 V charge voltage.",
            "Battery model with internal resistance.",
            "Load (e.g. 5 V buck for electronics).",
            "Measure efficiency, ripple and currents.",
            "Thermal estimates for switches and diodes.",
          ),
        ],
        {
          about: [
            "Combine everything: sources, models, switching, measurements and thermal analysis.",
            "Use .step to compare inductor values or switching frequencies.",
            "Write a report with schematics, waveforms, measured tables and design decisions.",
          ],
          steps: [
            "Model panel and battery.",
            "Design buck stage.",
            "Simulate and measure.",
            "Optimise with .step.",
            "Report results.",
          ],
          example:
            "A student's capstone shows 91% efficiency at 5 A charging current with a 22 µH inductor at 100 kHz, and explains choosing a Schottky diode to reduce losses.",
          mistakes: ["No measurements.", "Ignoring thermal analysis.", "Poor documentation."],
          practice: [
            "Build the full model.",
            "Measure efficiency at 3 loads.",
            "Write the capstone report.",
          ],
        },
        [
          Q(
            "Efficiency is measured as…",
            ["Pout/Pin", "Pin/Pout", "Vout/Iout", "Ripple/Vout"],
            0,
            "Ratio.",
          ),
          Q(
            "Lead-acid charging voltage range?",
            ["13.8–14.4 V", "5 V", "24 V", "9 V"],
            0,
            "Typical.",
          ),
          Q("Compare design options with…", [".step", ".op only", "Nothing", "BOM"], 0, "Sweeps."),
        ],
        calcLab(
          "Capstone numbers.",
          [
            { label: "Charging 14 V × 5 A output power (W)", answer: 70, tol: 0, unit: "W" },
            { label: "Input power at 91% efficiency (W)", answer: 76.92, tol: 0.003, unit: "W" },
            { label: "Losses (W)", answer: 6.92, tol: 0.005, unit: "W" },
          ],
          "14 × 5; 70/0.91; 76.92 − 70.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "You enter 1M for a 1 MΩ resistor in LTspice. What happens?",
      ["It becomes 1 mΩ; use 1meg", "Correct value", "Error only", "It becomes 1 kΩ"],
      0,
      "Suffix.",
    ),
    Q(
      "A circuit fails to simulate with 'singular matrix'. Most likely cause?",
      ["Missing ground or floating node", "Wrong colour", "Too many labels", "Large fonts"],
      0,
      "Reference.",
    ),
    Q(
      "To see a filter's frequency response use…",
      [".ac analysis", ".op", ".tran only", "BOM"],
      0,
      "Frequency domain.",
    ),
    Q(
      "SINE(0 325 50) represents…",
      ["230 V RMS mains at 50 Hz", "325 V RMS", "50 V peak", "DC"],
      0,
      "Peak 325 V.",
    ),
    Q(
      "Measure ripple automatically with…",
      [".meas TRAN ... PP", ".op", ".include", ".step only"],
      0,
      "Peak-to-peak.",
    ),
    Q(
      "Full-wave ripple for 0.2 A, 1000 µF, 50 Hz?",
      ["~2 V", "~4 V", "~0.2 V", "~20 V"],
      0,
      "I/(2fC).",
    ),
    Q("Buck converter 24 V → 5 V duty cycle ≈", ["21%", "50%", "79%", "5%"], 0, "Vout/Vin."),
    Q(
      "Boost 3.7 V → 5 V at 10 W output, 87% efficiency needs input current ≈",
      ["3.1 A", "2 A", "1 A", "10 A"],
      0,
      "Power balance.",
    ),
    Q(
      "Op-amp GBW 1 MHz with gain 10 has bandwidth ≈",
      ["100 kHz", "1 MHz", "10 kHz", "10 MHz"],
      0,
      "GBW/gain.",
    ),
    Q(
      "Large voltage spikes when switching an inductive load are fixed by…",
      ["A flyback diode", "Higher gate resistor", "Removing ground", "Bigger LED"],
      0,
      "Clamp.",
    ),
    Q(
      "Tj with Ta 45 °C, 2 W, θJA 60 °C/W?",
      ["165 °C", "105 °C", "45 °C", "120 °C"],
      0,
      "45 + 120.",
    ),
    Q(
      "Compare inductor values in one run with…",
      [".step param", ".op", ".include", ".ac only"],
      0,
      "Parameter sweep.",
    ),
  ],
};
