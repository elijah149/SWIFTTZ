import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "pr-intro": M(
    "Proteus Design Suite combines schematic capture (ISIS), mixed-mode SPICE simulation, microcontroller simulation (VSM) and PCB layout (ARES). Its standout feature is simulating microcontroller firmware together with circuits, so you can test Arduino or PIC code with LCDs, keypads and motors before building hardware. It is widely used in universities and technical colleges.",
    "Final-year students at technical institutes simulate their microcontroller projects in Proteus to prove logic before buying components.",
    [
      ["ISIS", "Proteus schematic and simulation environment"],
      ["ARES", "Proteus PCB layout tool"],
      ["VSM", "Virtual System Modelling for microcontrollers"],
    ],
    "Use a properly licensed version; cracked installers often contain malware.",
  ),
  "pr-interface": M(
    "Key areas: the editing window, overview window, component mode (P to pick devices), terminal mode (power and ground), instrument mode, the device selector, property editing (double-click components) and simulation controls (play, step, pause, stop). Mouse wheel zooms; right-click shows context menus. Saving often prevents lost work.",
    "A student wastes time searching menus until learning P opens the component picker and typing 'res' finds resistors instantly.",
    [
      ["Component mode", "Mode for placing parts"],
      ["Terminal mode", "Mode for power, ground and ports"],
      ["Property editor", "Dialog for component values"],
    ],
    "Learn shortcuts early: P (pick), R (rotate), and space to toggle modes.",
  ),
  "pr-first": M(
    "A first LED simulation: place a battery or DC source, resistor and LED-RED (animated), wire them, set values (e.g. 9 V, 470 Ω) and run. Animated components light up; probes and meters show voltages and currents. Change the resistor to see brightness and current change, or reduce it too much to see the LED overcurrent warning.",
    "Running the circuit with 47 Ω shows the LED current far above its rating, teaching why resistors matter without burning real parts.",
    [
      ["Animated component", "Part showing visual simulation state"],
      ["DC source", "Simulated voltage supply"],
      ["Simulation log", "Messages and warnings during simulation"],
    ],
    "Check the simulation log for warnings about exceeded ratings.",
  ),
  "pr-wiring": M(
    "Wires connect by clicking pin to pin; junction dots appear automatically. Terminals (POWER, GROUND, DEFAULT with labels) connect nets without drawing wires. Wire labels (same name = connected) keep complex designs tidy. Buses group signals. Unconnected pins and mismatched labels are common causes of simulation failures.",
    "Labelling LCD data lines D4–D7 at both the microcontroller and LCD makes the schematic cleaner than long crossing wires.",
    [
      ["Terminal", "Symbol for power, ground or a named port"],
      ["Wire label", "Name connecting wires electrically"],
      ["Bus", "Grouped set of signals"],
    ],
    "Hidden power pins on some ICs connect to default nets; check them in properties.",
  ),
  "pr-instruments": M(
    "Virtual instruments include DC/AC voltmeters and ammeters, an oscilloscope (up to four channels), logic analyser, signal generator, counter-timer, virtual terminal (serial monitor), SPI/I2C debuggers and graphs for analysis. Connect them like real instruments: voltmeters across, ammeters in series.",
    "A virtual oscilloscope shows a 555 timer's output square wave and capacitor charging waveform simultaneously.",
    [
      ["Virtual terminal", "Simulated serial console"],
      ["Logic analyser", "Displays multiple digital signals"],
      ["Signal generator", "Produces test waveforms"],
    ],
    "Set oscilloscope timebase and volts/div appropriately, or waveforms appear flat or chaotic.",
  ),
  "pr-analog": M(
    "Proteus uses SPICE models for analogue simulation: transistor amplifiers, filters, rectifiers, op-amp circuits and power supplies. Graph-based analyses include transient, frequency (AC sweep) and DC sweep. Results depend on model accuracy and simulation settings such as step size.",
    "An AC sweep of an RC low-pass filter shows the −3 dB point near the calculated cutoff frequency, confirming the design.",
    [
      ["SPICE", "Standard circuit simulation engine"],
      ["Transient analysis", "Simulation over time"],
      ["AC sweep", "Frequency response analysis"],
    ],
    "Compare simulation results with hand calculations to build confidence and catch mistakes.",
  ),
  "pr-digital": M(
    "Digital simulation includes logic gates, flip-flops, counters, decoders, 7-segment displays and logic states (LOGICSTATE inputs, LOGICPROBE outputs). Pin colours show logic levels during simulation (red high, blue low). Digital timing and propagation delays can be examined with the logic analyser.",
    "A 4-bit counter with 7-segment decoder counts from 0 to 9 on a simulated display driven by a clock generator.",
    [
      ["Logic state", "Clickable input set to 0 or 1"],
      ["Logic probe", "Indicator of a digital level"],
      ["Propagation delay", "Time for a gate output to change"],
    ],
    "Use logic probes at intermediate points to debug digital circuits.",
  ),
  "pr-555": M(
    "Simulating a 555 timer in astable or monostable mode verifies frequency and duty cycle calculations. Use the oscilloscope on output (pin 3) and capacitor (pins 2/6), and vary resistor values to see effects. Simulation is faster than rebuilding breadboard circuits for each change.",
    "Calculated frequency for R1 = 1 kΩ, R2 = 10 kΩ, C = 10 µF is about 6.9 Hz; the simulation shows a period close to 145 ms.",
    [
      ["Astable", "Free-running oscillator mode"],
      ["Monostable", "One-shot timer mode"],
      ["Period", "Time for one cycle"],
    ],
    "Measure period with oscilloscope cursors to compare with theory.",
  ),
  "pr-arduino-setup": M(
    "Arduino simulation uses the ATmega328P (or Arduino board models from libraries). Compile the sketch in the Arduino IDE with 'Show verbose output' or 'Export compiled binary', copy the .hex file path and load it into the microcontroller's Program File property. Set clock frequency to 16 MHz to match timing.",
    "A student exports Blink's .hex file, loads it into an ATmega328P in Proteus, and sees the LED flash at the correct rate.",
    [
      ["HEX file", "Compiled firmware file"],
      ["Program File", "Property pointing to firmware"],
      ["Clock frequency", "Microcontroller speed setting"],
    ],
    "If timing seems wrong, check the clock frequency property; default may differ from 16 MHz.",
  ),
  "pr-pinmap": M(
    "Arduino pin numbers map to ATmega328P port pins: digital 0–7 = PD0–PD7, 8–13 = PB0–PB5, A0–A5 = PC0–PC5. When using the bare chip in Proteus, connect components to the correct physical pins. Pin mapping errors are a common reason simulations behave differently from code expectations.",
    "Code uses pin 13 for an LED, which is PB5 on the ATmega328P; connecting the LED to PB5 makes it work.",
    [
      ["Port", "Group of microcontroller pins (B, C, D)"],
      ["PB5", "Port B pin 5, Arduino digital 13"],
      ["Pin mapping", "Correspondence between board and chip pins"],
    ],
    "Keep an Arduino-to-ATmega pinout chart open while drawing.",
  ),
  "pr-lcd": M(
    "LCD simulation (LM016L for 16×2) uses LiquidCrystal in 4-bit mode: RS, E, D4–D7, plus power and contrast. Keypads (KEYPAD-PHONE, 4×4) use row and column scanning with the Keypad library. Simulation lets you test menus, passwords and displays interactively.",
    "A simulated door lock displays 'Enter PIN', reads keypad presses and shows 'Access Granted' for the correct code.",
    [
      ["LM016L", "Proteus 16×2 LCD model"],
      ["4-bit mode", "LCD interface using four data lines"],
      ["Matrix keypad", "Keys arranged in rows and columns"],
    ],
    "Ensure LCD pin mapping in code matches wiring exactly.",
  ),
  "pr-sensors": M(
    "Sensors like LM35, DHT11, LDRs, ultrasonic sensors and potentiometers are simulated using built-in or third-party library models. Many models let you adjust values interactively (e.g. temperature buttons on LM35). Simulated sensors are ideal; real sensors add noise and tolerance.",
    "An LM35 model connected to A0 lets students change temperature in simulation and watch an alarm trigger above 40 °C.",
    [
      ["Sensor model", "Simulated version of a sensor"],
      ["Third-party library", "Additional models from other sources"],
      ["Interactive control", "Changing simulated values during run"],
    ],
    "Add noise or tolerance thinking when moving from simulation to hardware.",
  ),
  "pr-motors": M(
    "Proteus includes DC motors, steppers, servos, relays, L293D/L298 drivers and animated motor models showing rotation. Simulating drivers verifies direction and speed logic, but real current, heat and mechanical loads are not fully captured. Always include drivers rather than connecting motors directly to microcontroller pins.",
    "A simulated L293D drives a DC motor forward and backward based on button presses, verifying control logic.",
    [
      ["Motor driver", "IC powering motors from logic signals"],
      ["Animated motor", "Model showing rotation in simulation"],
      ["Stepper sequence", "Order of coil activation"],
    ],
    "Simulation won't show real stall currents; check driver ratings separately.",
  ),
  "pr-serial": M(
    "Serial communication is simulated using the Virtual Terminal connected to TX/RX, or COMPIM to connect simulations to real PC serial ports. Set matching baud rates. You can send commands to the simulated microcontroller and view responses, testing communication protocols.",
    "A simulated Arduino receives 'ON' and 'OFF' commands from the virtual terminal and switches an LED accordingly.",
    [
      ["Virtual Terminal", "Simulated serial monitor"],
      ["COMPIM", "Bridge to real PC serial port"],
      ["Baud rate", "Serial communication speed"],
    ],
    "Cross TX and RX between devices, just like real hardware.",
  ),
  "pr-pic": M(
    "Proteus supports PIC, AVR, 8051, ARM Cortex-M and other microcontrollers, using firmware compiled in MPLAB, mikroC, CCS or Keil. Load the .hex file, set clock frequency and configuration bits. This allows learning different architectures without buying many programmers and boards.",
    "A course uses PIC16F877A simulations to teach ports, timers and ADC before students work with real kits.",
    [
      ["PIC", "Microchip microcontroller family"],
      ["Configuration bits", "Settings like oscillator type"],
      ["Architecture", "Design of a processor family"],
    ],
    "Match the simulated oscillator setting with your firmware configuration.",
  ),
  "pr-libraries": M(
    "Libraries contain schematic symbols, simulation models and PCB footprints. Third-party libraries add Arduino boards, sensors and modules. Install by copying library and model files to the Proteus library folders and restarting. Check model quality; some third-party models only show visuals without accurate behaviour.",
    "Installing an Arduino Uno library lets students drag a complete board into the schematic instead of a bare chip.",
    [
      ["Library", "Collection of components"],
      ["Model", "Simulation behaviour definition"],
      ["Footprint", "PCB pad layout"],
    ],
    "Keep a backup of library folders before adding third-party files.",
  ),
  "pr-debug": M(
    "Debugging simulations: read error messages in the simulation log, check missing models (components without simulation models cannot simulate), verify power connections, confirm .hex paths and clock settings, use probes and instruments, step through firmware, and simplify the circuit to isolate issues.",
    "A simulation fails with 'No model specified'. Replacing a PCB-only component with a simulation-capable part fixes it.",
    [
      ["Simulation log", "List of messages and errors"],
      ["No model", "Component lacks simulation behaviour"],
      ["Step mode", "Running simulation step by step"],
    ],
    "Check the log first; it usually names the problem component.",
  ),
  "pr-project-traffic": M(
    "A traffic light controller project uses LEDs for two directions, a pedestrian button and timing logic (state machine) on a microcontroller. Simulation verifies sequences, timing and button handling before building. Add features like night mode, countdown display and emergency override.",
    "Students simulate a junction with red, amber and green sequences and a pedestrian crossing request, presenting the design for assessment.",
    [
      ["State machine", "Logic organised by states"],
      ["Sequence", "Ordered set of light states"],
      ["Pedestrian request", "Button input changing sequence"],
    ],
    "Draw the timing diagram first, then code the states.",
  ),
  "pr-project-thermo": M(
    "A digital thermometer reads LM35 (10 mV/°C), converts ADC values to temperature, displays on an LCD and triggers a buzzer or LED above a threshold. Simulation tests calculation, display formatting and alarm hysteresis. Real builds need calibration and noise filtering.",
    "The simulation shows 37.5 °C correctly after fixing a formula bug: temperature = reading × 500.0 / 1023.",
    [
      ["LM35", "Analogue temperature sensor, 10 mV/°C"],
      ["Threshold", "Alarm trigger value"],
      ["Hysteresis", "Different on/off points"],
    ],
    "Use floating-point maths for temperature conversion to avoid truncation errors.",
  ),
  "pr-power-supply": M(
    "A regulated power supply design simulates transformer, bridge rectifier, filter capacitor and regulator (7805 or LM317). Analyse ripple, regulation under load and component stress. Graphs show input AC, rectified DC and regulated output, illustrating each stage.",
    "Simulation shows 2 V ripple with a 470 µF capacitor at 500 mA; increasing to 2,200 µF reduces ripple, guiding component choice.",
    [
      ["Ripple", "AC variation on DC output"],
      ["Bridge rectifier", "Four-diode AC to DC converter"],
      ["Load regulation", "Output stability with changing load"],
    ],
    "Simulate at maximum load; problems appear when current is highest.",
  ),
  "pr-pcb-intro": M(
    "From the schematic, Proteus transfers netlists to ARES PCB layout: define board outline, place components, set design rules (track width, clearance), route tracks manually or with auto-router, add copper pours and run design rule checks (DRC). Each schematic component needs a PCB footprint.",
    "A student lays out a 555 flasher on a single-layer board, routing power tracks wider than signal tracks.",
    [
      ["Netlist", "Connection list from schematic"],
      ["Design rules", "Manufacturing limits like clearance"],
      ["DRC", "Design rule check"],
    ],
    "Place components thoughtfully before routing; good placement makes routing easy.",
  ),
  "pr-pcb-3d": M(
    "Proteus shows 3D views of boards to check component placement, heights and enclosure fit. Gerber files (copper, mask, silkscreen, drill) are exported for manufacturers. Check files in a Gerber viewer before ordering. Include a BOM and pick-and-place files for assembly services.",
    "A 3D view reveals a capacitor too tall for the enclosure; the student switches to a shorter part before ordering.",
    [
      ["Gerber", "PCB manufacturing file format"],
      ["Drill file", "Hole positions and sizes"],
      ["Pick-and-place", "Assembly machine placement file"],
    ],
    "Always view Gerbers in an independent viewer before sending to a manufacturer.",
  ),
  "pr-limitations": M(
    "Simulations idealise reality: models may lack noise, tolerances, parasitic effects, temperature changes, mechanical loads, real sensor behaviour and timing details. Some circuits work in simulation but fail on hardware due to wiring, power or component issues. Use simulation to verify logic and concepts, then test hardware carefully.",
    "A motor project works in Proteus but resets in hardware due to supply dips. Adding separate motor power fixes it.",
    [
      ["Idealisation", "Simplification in models"],
      ["Parasitics", "Unwanted resistance, capacitance, inductance"],
      ["Hardware validation", "Testing real circuits"],
    ],
    "Treat simulation success as a step, not proof of a working product.",
  ),
  "pr-report": M(
    "Lab reports with Proteus include objective, theory and calculations, schematic screenshots, simulation results (graphs, instrument readings), comparison with theory, discussion of differences, conclusion and references. Clear captions and labelled figures improve marks and readability.",
    "A report compares calculated and simulated 555 frequencies, explaining a 3% difference due to component model details.",
    [
      ["Objective", "Purpose of the experiment"],
      ["Discussion", "Interpretation of results"],
      ["Figure caption", "Description below a figure"],
    ],
    "Export high-resolution images rather than blurry screenshots.",
  ),
  "pr-capstone": M(
    "A capstone simulates and lays out a complete project: requirements, schematic with microcontroller and peripherals, firmware, simulation testing, PCB layout, 3D check, Gerbers and documentation. It demonstrates the full design workflow from idea to manufacturing files.",
    "A student designs a smart water tank controller, simulates firmware and sensors, lays out the PCB and orders prototypes.",
    [
      ["Workflow", "Sequence of design steps"],
      ["Prototype", "First version for testing"],
      ["Documentation", "Records explaining the design"],
    ],
    "Plan time for revisions; first designs rarely work perfectly.",
  ),
};
