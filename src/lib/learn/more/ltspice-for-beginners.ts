import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "lt-intro": M(
    "LTspice is a free, high-performance SPICE simulator from Analog Devices. It excels at analogue and power electronics: rectifiers, amplifiers, filters and switching regulators. It solves circuit equations numerically to predict voltages and currents over time or frequency. Unlike Proteus, it does not simulate microcontroller firmware, but its accuracy and speed for power circuits are excellent.",
    "Engineers designing solar chargers simulate buck converters in LTspice to check efficiency, ripple and component stress before building prototypes.",
    [
      ["SPICE", "Simulation Program with Integrated Circuit Emphasis"],
      ["Netlist", "Text description of circuit connections"],
      ["Solver", "Numerical engine computing results"],
    ],
    "Every LTspice circuit needs a ground (node 0); simulations fail without it.",
  ),
  "lt-interface": M(
    "Place components with shortcuts: R (resistor), C (capacitor), L (inductor), D (diode), G (ground), F2 (component library), F3 (wire), F4 (net label). Right-click components to set values using suffixes (k, meg, u, n, p). Ctrl+R rotates, Ctrl+E mirrors. Simulation commands (dot commands) are placed as text with S or via Simulate → Edit Simulation Cmd.",
    "Typing '1meg' instead of '1M' avoids a classic mistake: in SPICE, M means milli, not mega.",
    [
      ["Dot command", "Simulation directive starting with ."],
      ["Net label", "Name connecting nodes"],
      ["meg", "SPICE suffix for 10⁶"],
    ],
    "Remember: m = milli, meg = mega in SPICE.",
  ),
  "lt-sources": M(
    "Voltage and current sources can be DC, pulse, sine, piecewise linear (PWL) or behavioural. PULSE(V1 V2 Tdelay Trise Tfall Ton Period) creates square waves; SINE(offset amplitude freq) creates AC signals; PWL defines arbitrary waveforms. Adding series resistance to ideal sources makes simulations more realistic.",
    "A SINE(0 325 50) source models Tanzanian mains peak voltage at 50 Hz for rectifier simulations.",
    [
      ["PULSE", "Square or pulse waveform source"],
      ["SINE", "Sinusoidal source"],
      ["PWL", "Piecewise linear source"],
    ],
    "Specify rise and fall times in pulses; zero values can cause convergence problems.",
  ),
  "lt-op-point": M(
    ".op calculates the DC operating point: all node voltages and branch currents with capacitors open and inductors shorted. Results appear in a table and hovering over nodes shows values. It verifies bias points of transistors and divider voltages before running time-based simulations.",
    "An .op simulation shows a transistor amplifier's collector at 6.2 V, near mid-supply, confirming good biasing.",
    [
      ["Operating point", "Steady DC conditions of a circuit"],
      ["Bias point", "DC conditions setting transistor operation"],
      ["Node voltage", "Voltage at a node relative to ground"],
    ],
    "Run .op first when a circuit misbehaves; it reveals wrong DC conditions quickly.",
  ),
  "lt-transient": M(
    ".tran simulates behaviour over time: .tran 0 10m 0 1u runs 10 ms with maximum step 1 µs. Plot voltages by clicking nodes and currents by clicking components. Startup behaviour, ripple, oscillation and switching waveforms appear here. Using 'startup' or 'uic' options affects initial conditions.",
    "A transient simulation of an RC circuit shows the capacitor reaching 63% at one time constant, matching theory.",
    [
      ["Transient analysis", "Simulation versus time"],
      ["Maximum timestep", "Largest allowed simulation step"],
      ["Initial conditions", "Starting values of voltages and currents"],
    ],
    "Set maximum timestep small enough for fast signals, or waveforms will look jagged.",
  ),
  "lt-ac": M(
    ".ac analyses small-signal frequency response: .ac dec 100 1 1meg sweeps 1 Hz to 1 MHz with 100 points per decade. Sources need an AC amplitude (e.g. AC 1). Plots show magnitude (dB) and phase, revealing cutoff frequencies, gain and resonance.",
    "An AC analysis of an RC filter with R = 1.6 kΩ and C = 100 nF shows −3 dB at about 1 kHz.",
    [
      ["Bode plot", "Magnitude and phase versus frequency"],
      ["−3 dB point", "Cutoff frequency"],
      ["Decade", "Factor of ten in frequency"],
    ],
    "Remember AC analysis is linear; it does not show clipping or distortion.",
  ),
  "lt-dc-sweep": M(
    ".dc sweeps a source value (e.g. .dc V1 0 12 0.1) to show transfer characteristics such as diode curves or regulator behaviour. .step varies parameters across multiple runs: .step param R 1k 10k 1k with value {R}. This compares design options in one simulation.",
    "Stepping a resistor from 1 kΩ to 10 kΩ shows how LED current changes, helping choose the right value.",
    [
      [".dc", "DC sweep analysis"],
      [".step", "Repeats simulation with varying parameters"],
      ["{param}", "Parameter placeholder in values"],
    ],
    "Use .param to define values once and reuse them in several components.",
  ),
  "lt-meas": M(
    ".meas extracts numbers automatically: average, RMS, peak-to-peak, max/min, rise time and efficiency calculations. Results appear in the error log (Ctrl+L). Combined with .step, it produces tables of results for comparing designs.",
    ".meas tran Vripple PP V(out) FROM 8m TO 10m measures output ripple after startup.",
    [
      [".meas", "Measurement directive"],
      ["RMS", "Root mean square value"],
      ["Error log", "Window showing measurement results"],
    ],
    "Measure after startup transients settle to get steady-state values.",
  ),
  "lt-viewer": M(
    "The waveform viewer supports multiple panes, cursors (click trace labels), zooming, math expressions (V(a)-V(b), I(R1)*V(n1)), and Alt+click for power dissipation. Export data via File → Export data as text for Excel or Python. Save plot settings for repeated use.",
    "Using expression V(in)*I(V1) shows input power, and Alt-clicking a MOSFET shows its dissipation.",
    [
      ["Cursor", "Marker for reading values"],
      ["Trace expression", "Mathematical combination of signals"],
      ["Export", "Saving waveform data as text"],
    ],
    "Ctrl+click a trace label to see average and RMS over the displayed range.",
  ),
  "lt-diodes": M(
    "Diode models include forward voltage, reverse recovery and capacitance. Rectifier simulations (half-wave, full-wave, bridge) show conduction, peak currents and ripple with filter capacitors. Peak charging currents into capacitors can be much larger than average load current, stressing diodes and transformers.",
    "A bridge rectifier with 2,200 µF shows diode current peaks over 5 A for a 1 A load, guiding diode selection.",
    [
      ["Reverse recovery", "Time diode takes to stop conducting"],
      ["Ripple", "Variation on rectified DC"],
      ["Peak current", "Maximum instantaneous current"],
    ],
    "Check diode peak current ratings, not just average current.",
  ),
  "lt-zener": M(
    "Zener regulators use a series resistor and a Zener in reverse breakdown. Simulations show regulation with changing input voltage and load, Zener current and power. They suit low-current references; for larger loads, use regulators. Use specific Zener models for accurate breakdown behaviour.",
    "Simulation reveals a 5.1 V Zener regulator drops to 4.3 V at higher load because the series resistor limits current.",
    [
      ["Zener voltage", "Breakdown voltage"],
      ["Series resistor", "Limits Zener current"],
      ["Load regulation", "Output change with load"],
    ],
    "Check Zener power at minimum load; it may exceed ratings.",
  ),
  "lt-bjt": M(
    "BJT simulations cover switches (saturation with adequate base current) and amplifiers (common emitter gain, biasing, input/output impedance). Use real models (2N2222, 2N3904, BC547 may need importing). Transient and AC analyses show gain, clipping and bandwidth.",
    "A common-emitter amplifier simulation shows gain of about 20 with clipping when input exceeds 200 mV.",
    [
      ["Saturation", "Transistor fully on"],
      ["Common emitter", "Amplifier configuration"],
      ["Clipping", "Distortion when output hits limits"],
    ],
    "Compare switch saturation voltage (Vce) at expected current with datasheet values.",
  ),
  "lt-mosfet": M(
    "MOSFET switching simulations show gate charge, switching times, losses, Rds(on) conduction losses and effects of gate resistors and drivers. Logic-level MOSFETs turn fully on at lower gate voltages. Ringing and spikes at switching edges reveal the need for snubbers or layout care.",
    "Simulating a 12 V load switched by a MOSFET with 3.3 V gate shows high Rds(on) heating; choosing a logic-level MOSFET fixes it.",
    [
      ["Rds(on)", "On-resistance of a MOSFET"],
      ["Gate charge", "Charge needed to switch a MOSFET"],
      ["Switching loss", "Energy lost during transitions"],
    ],
    "Simulate with your real gate drive voltage, not an ideal 10 V.",
  ),
  "lt-opamp": M(
    "Op-amp simulations use models like LT1001, LTC6081 or universal op-amp. Configurations include inverting, non-inverting, buffer, summing, integrator, comparator and differential amplifiers. Real models show limits: output swing, slew rate, bandwidth and input offset.",
    "A non-inverting amplifier with gain 100 shows reduced bandwidth compared with gain 10, demonstrating gain-bandwidth product.",
    [
      ["Gain-bandwidth product", "Op-amp gain × bandwidth limit"],
      ["Slew rate", "Maximum output change speed"],
      ["Rail-to-rail", "Output swinging near supply rails"],
    ],
    "Check the op-amp's supply range and output swing match your design.",
  ),
  "lt-filters": M(
    "Filters shape frequency content: passive RC and LC filters, and active filters (Sallen-Key, multiple feedback) with op-amps. AC analysis shows cutoff, roll-off slope (20 dB/decade per order) and resonance peaks. Component tolerances shift cutoff frequencies; Monte Carlo analysis examines variation.",
    "A second-order Sallen-Key low-pass filter at 1 kHz removes noise from a sensor signal in simulation before building.",
    [
      ["Cutoff frequency", "Frequency where response falls 3 dB"],
      ["Order", "Number of reactive stages determining slope"],
      ["Monte Carlo", "Simulation with random tolerances"],
    ],
    "Use standard component values and re-simulate to check real cutoff.",
  ),
  "lt-555": M(
    "LTspice includes 555 timer models (NE555) and other oscillators. Simulate astable and monostable timing, duty cycle and loading effects. Relaxation oscillators, Schmitt trigger oscillators and crystal oscillators can also be explored. Long simulations need suitable time steps.",
    "Simulating an NE555 astable confirms the calculated frequency and shows output voltage drop under LED load.",
    [
      ["NE555", "Common timer IC"],
      ["Relaxation oscillator", "Oscillator using charging and discharging"],
      ["Schmitt trigger", "Input with hysteresis"],
    ],
    "Simulate a few cycles only; long runs waste time.",
  ),
  "lt-lc": M(
    "Inductors and capacitors store energy; together they resonate at f = 1/(2π√(LC)). Simulations show resonance, ringing, Q factor and inductor current behaviour. Inductor models should include series resistance; real inductors also saturate at high current.",
    "An LC circuit with L = 10 µH and C = 100 nF resonates around 159 kHz, visible as a peak in AC analysis.",
    [
      ["Resonance", "Frequency where reactances cancel"],
      ["Q factor", "Sharpness of resonance"],
      ["Saturation current", "Current where inductance drops"],
    ],
    "Add realistic ESR to capacitors and DCR to inductors for accurate results.",
  ),
  "lt-led-driver": M(
    "LED driver circuits include resistor current limiting, transistor constant current sources, linear regulator constant current (LM317 with resistor) and switching LED drivers. Simulations compare efficiency and current stability with changing supply voltage. LED models need correct forward voltage characteristics.",
    "An LM317 constant current circuit keeps LED current at 350 mA as supply varies from 9 to 14 V, unlike a simple resistor.",
    [
      ["Constant current", "Supply regulating current"],
      ["Current sense resistor", "Resistor measuring current"],
      ["Efficiency", "Output power ÷ input power"],
    ],
    "Calculate power dissipated in linear drivers; it can be large.",
  ),
  "lt-linear-reg": M(
    "Linear regulator simulations show dropout, line and load regulation, ripple rejection, startup and power dissipation. Models for LT and ADI regulators are included. Input and output capacitors affect stability; some LDOs require specific ESR ranges.",
    "An LDO simulation shows instability with a ceramic output capacitor of too-low ESR, solved by following datasheet recommendations.",
    [
      ["Dropout", "Minimum input-output voltage difference"],
      ["PSRR", "Power supply rejection ratio"],
      ["Line regulation", "Output change with input change"],
    ],
    "Simulate with minimum input voltage to verify dropout margin.",
  ),
  "lt-buck": M(
    "Buck converters step voltage down efficiently using a switch, diode or synchronous MOSFET, inductor and capacitors. LTspice includes many ADI controller models with example circuits. Simulate startup, output ripple, inductor current (continuous or discontinuous), efficiency and load transients.",
    "A 24 V to 12 V buck simulation shows 92% efficiency and 50 mV ripple, guiding inductor and capacitor choices for a solar system.",
    [
      ["Duty cycle", "D ≈ Vout/Vin for buck"],
      ["Inductor ripple current", "Peak-to-peak inductor current change"],
      ["Synchronous rectification", "Using MOSFET instead of diode"],
    ],
    "Start from the datasheet example circuit in LTspice, then modify values.",
  ),
  "lt-boost": M(
    "Boost converters raise voltage: D ≈ 1 − Vin/Vout. Input current is higher than output current. Simulations show switch stress, inductor current, output ripple, efficiency and right-half-plane zero effects on control. Boosts cannot regulate below input voltage.",
    "A 3.7 V to 5 V boost simulation for a power bank shows input current over 1.5 A for 1 A output.",
    [
      ["Boost converter", "Step-up switching regulator"],
      ["Switch stress", "Voltage and current on switching device"],
      ["Output ripple", "Variation in output voltage"],
    ],
    "Check inductor saturation current is above peak current.",
  ),
  "lt-battery-solar": M(
    "Batteries can be modelled as voltage sources with internal resistance, or more advanced models with capacity. Solar cells are modelled as current sources with diodes and resistances, producing I–V curves. Simulations help understand maximum power point, load matching and charging behaviour.",
    "A simple solar cell model shows maximum power at about 80% of Voc, illustrating why MPPT controllers improve energy harvest.",
    [
      ["Internal resistance", "Battery resistance causing voltage drop"],
      ["I–V curve", "Current versus voltage characteristic"],
      ["MPP", "Maximum power point"],
    ],
    "Plot V × I against V to find the maximum power point.",
  ),
  "lt-thermal": M(
    "Simulations calculate power dissipation in components; thermal estimates use Tj = Ta + P × θ (thermal resistances). Compare with maximum ratings to choose heatsinks. LTspice can show average power with Alt+click over a time range.",
    "A MOSFET dissipates 1.8 W; with θja 62 °C/W it would reach over 140 °C at 30 °C ambient, so a heatsink is needed.",
    [
      ["Junction temperature", "Temperature inside a semiconductor"],
      ["Thermal resistance", "°C rise per watt"],
      ["Heatsink", "Device removing heat"],
    ],
    "Design for hot ambient temperatures like 40 °C in Tanzanian enclosures.",
  ),
  "lt-models": M(
    "Third-party models (from manufacturers) are added using .include or .lib with model files and symbols. Some models require creating or associating symbols. Always use models from trusted sources and check pin mapping. Models make simulations reflect real component behaviour.",
    "A student downloads a MOSFET model from a manufacturer site, includes it and verifies switching behaviour against the datasheet.",
    [
      [".include", "Directive adding model files"],
      ["Subcircuit", "Model built from components"],
      ["Symbol", "Graphical representation linked to a model"],
    ],
    "Place model files in the same folder as your schematic for easy portability.",
  ),
  "lt-capstone": M(
    "A solar charger power stage capstone combines a solar cell model, buck converter, battery model, current sensing and measurements of efficiency, ripple and charging current. Document assumptions, results and component choices, comparing with theory.",
    "A team simulates an 18 V panel charging a 12 V battery through a buck stage, achieving 90% efficiency and controlled charging current.",
    [
      ["Power stage", "Main power conversion circuit"],
      ["Charging current", "Current into the battery"],
      ["Design verification", "Proving the design meets requirements"],
    ],
    "Report efficiency at several load points, not just one.",
  ),
};
