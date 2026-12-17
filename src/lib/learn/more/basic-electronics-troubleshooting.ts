import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "ts-mindset": M(
    "Troubleshooting is applied scientific method: observe symptoms, form a hypothesis, test it with a measurement, and accept or reject it. Good troubleshooters stay calm, question assumptions, change one thing at a time and keep notes. Most faults are simple (power, connections, a single failed part), so check the likely and easy causes before the rare and difficult ones.",
    "A technician told 'the TV is dead' first checks the socket and power cord, finding a broken plug wire. A ten-minute fix avoids a needless board repair.",
    [
      ["Hypothesis", "A testable explanation for a fault"],
      ["Root cause", "The underlying reason a fault happened"],
      ["Symptom", "Observable sign of a problem"],
    ],
    "Ask 'what changed?' Many faults start right after a drop, spill, power surge or modification.",
  ),
  "ts-safety": M(
    "Repair work exposes you to mains voltage, charged capacitors, hot parts, lithium batteries and sharp edges. Unplug before opening, discharge large capacitors with a resistor, use an isolation transformer or series bulb when powering repaired mains equipment, wear eye protection and handle swollen batteries with care. If unsure about mains-side repairs, stop and refer to a qualified technician.",
    "A repairer uses a series bulb limiter when first powering a repaired power supply. A remaining short makes the bulb glow brightly instead of blowing new parts.",
    [
      ["Isolation transformer", "Transformer separating equipment from mains earth"],
      ["Series bulb limiter", "Incandescent bulb in series limiting fault current"],
      ["Discharge", "Safely removing stored energy"],
    ],
    "Treat every capacitor in a mains power supply as charged until you have measured it.",
  ),
  "ts-info": M(
    "Gather information before touching tools: what exactly happens, when it started, whether it is constant or intermittent, any events (drop, water, lightning, power cut), previous repairs and what the customer has tried. Reproduce the fault yourself. Record model numbers and look up service manuals, schematics and known common faults online.",
    "A customer mentions the speaker failed after a thunderstorm. The technician immediately suspects surge damage at the power input and checks the fuse and MOV first.",
    [
      ["Fault history", "Record of events before the failure"],
      ["Reproduce", "Making the fault happen again on purpose"],
      ["Service manual", "Manufacturer's repair documentation"],
    ],
    "Write the customer's description word for word; details become clues later.",
  ),
  "ts-power-first": M(
    "Most electronic faults involve power. Check the input source (socket, battery, adapter), then fuses, switches, connectors and each regulated rail on the board. A device cannot work without correct supply voltages, so confirm them before suspecting processors or software. Measure under load where possible, since weak supplies may look fine unloaded.",
    "A router keeps restarting. Its adapter reads 12 V unloaded but drops to 8 V when the router boots; replacing the adapter fixes it.",
    [
      ["Power rail", "Supply voltage line, e.g. 3.3 V or 5 V"],
      ["Under load", "While the circuit draws current"],
      ["Input stage", "First part of a power circuit"],
    ],
    "No power? Start at the plug and follow the energy path inward step by step.",
  ),
  "ts-visual": M(
    "Visual and sensory inspection finds many faults quickly: burnt or discoloured parts, bulging capacitors, cracked solder joints, corrosion, broken traces, loose connectors, missing parts and signs of previous repair. Smell (burnt components), sound (buzzing, clicking) and careful touch (overheating parts, with power off or at low voltage) give extra clues. Use a magnifier and bright light.",
    "Under magnification, a dead amplifier shows a ring crack around a heavy connector's solder joint. Reflowing it restores sound.",
    [
      ["Ring crack", "Circular crack around a solder joint"],
      ["Discolouration", "Darkened area showing overheating"],
      ["Thermal inspection", "Finding hot components"],
    ],
    "Inspect before powering; switching on a visibly damaged board can cause more damage.",
  ),
  "ts-half-split": M(
    "Signal tracing follows a signal through stages to find where it disappears. The half-split method tests at the midpoint of a chain: if the signal is good there, the fault is later; if bad, earlier. Repeat on the faulty half. This finds faults in long chains in very few measurements, like a binary search.",
    "An audio chain has six stages. Testing the middle stage finds the signal missing, then testing stage two finds it present, narrowing the fault to stage three.",
    [
      ["Signal tracing", "Following a signal through a circuit"],
      ["Half-split", "Testing the midpoint to halve the search area"],
      ["Stage", "Functional block in a signal chain"],
    ],
    "With 16 stages, half-splitting finds the fault in about four tests.",
  ),
  "ts-known-good": M(
    "Comparing with a known-good unit or part is powerful: measure the same points on a working board and compare voltages and resistances. Substitution replaces a suspected part (or module, cable or adapter) with a known-good one. It is fast but can hide root causes, such as a short that will damage the new part too, so check why the original failed.",
    "Swapping a known-good charger confirms a phone charges normally, proving the fault is the customer's charger, not the phone.",
    [
      ["Known-good", "Verified working unit or part"],
      ["Substitution", "Replacing a part to test it"],
      ["Comparison measurement", "Measuring the same point on two units"],
    ],
    "Before substituting an expensive part, confirm nothing upstream will destroy it.",
  ),
  "ts-documentation": M(
    "Repair documentation records device details, customer complaint, findings, measurements, parts replaced, tests performed and time spent. It supports warranty claims, invoicing and future repairs, and builds a personal knowledge base of common faults. Photos before disassembly also help reassembly.",
    "A repair shop's notes show a particular inverter model often fails with the same MOSFET. Future repairs of that model take half the time.",
    [
      ["Job card", "Record of a repair job"],
      ["Knowledge base", "Collected repair experience"],
      ["Warranty", "Guarantee on repair work"],
    ],
    "Photograph screws and cable routing before disassembly; it prevents reassembly mistakes.",
  ),
  "ts-adapters": M(
    "Adapter faults: broken cables near plugs, failed fuses, bulging output capacitors, shorted rectifiers or MOSFETs, dried-out primary capacitors and failed optocouplers or controllers. Check output voltage first, then cable continuity. For switch-mode adapters, primary-side repairs involve dangerous voltages; replacement is often safer and cheaper for small adapters.",
    "A laptop charger works only when the cable is bent. Continuity testing while flexing locates the break near the barrel plug.",
    [
      ["SMPS", "Switch-mode power supply"],
      ["Primary side", "High-voltage mains side of an SMPS"],
      ["Secondary side", "Low-voltage output side"],
    ],
    "Test cables for breaks near the ends first; most damage happens at strain points.",
  ),
  "ts-batteries": M(
    "Battery and charging faults include worn-out cells (high internal resistance, low capacity), swollen lithium batteries, faulty charging ports, broken cables, failed charging ICs and protection circuits that have locked out deeply discharged packs. Measure battery voltage, charging current and port condition. Swollen batteries must be removed carefully and disposed of safely.",
    "A phone charges very slowly. Cleaning lint from the USB-C port restores normal charging current.",
    [
      ["Internal resistance", "Resistance inside a battery causing voltage drop"],
      ["Charging IC", "Chip controlling battery charging"],
      ["Protection circuit", "Prevents overcharge, over-discharge and shorts"],
    ],
    "Never puncture or press a swollen lithium battery.",
  ),
  "ts-leds": M(
    "LED lamps and panels fail through driver faults (bulging capacitors, failed ICs), single failed LEDs in series strings (one open LED darkens the string), overheating and poor connections. Test LEDs individually with diode mode or a low-current tester; a short across a failed LED can temporarily restore a string, but the driver may then overdrive the remaining LEDs.",
    "An LED floodlight is dark. Testing finds one open LED in a series string; replacing it restores the light.",
    [
      ["LED driver", "Circuit supplying constant current to LEDs"],
      ["Series string", "LEDs connected in a chain"],
      ["Constant current", "Supply that regulates current, not voltage"],
    ],
    "Replace a failed LED with the same colour and type to keep current balanced.",
  ),
  "ts-audio": M(
    "Audio problems: no sound, distortion, hum, crackling or one channel missing. Check source, cables, volume and settings first, then speaker coils (low resistance, e.g. 4–8 Ω), connectors, amplifier power rails and output stages. Hum often comes from ground loops or failed filter capacitors; crackling from dirty potentiometers or poor joints.",
    "Headphones lose one side. Continuity testing finds a broken wire near the plug; resoldering fixes it.",
    [
      ["Speaker impedance", "Effective resistance of a speaker"],
      ["Ground loop", "Multiple ground paths causing hum"],
      ["Amplifier", "Circuit increasing signal power"],
    ],
    "Contact cleaner often fixes scratchy volume knobs and switches.",
  ),
  "ts-motors": M(
    "Motor faults: worn brushes, open or shorted windings, seized bearings, failed capacitors (in AC motors), faulty drivers and blocked fans or impellers. Check supply voltage, winding resistance, insulation to the frame, mechanical freedom (turn by hand, unplugged) and current draw compared with ratings.",
    "A ceiling fan hums but does not spin. Replacing its run capacitor fixes it, a common fault in single-phase motors.",
    [
      ["Run capacitor", "Capacitor enabling single-phase motors to run"],
      ["Winding resistance", "Resistance of motor coils"],
      ["Seized bearing", "Bearing that cannot rotate"],
    ],
    "Turn the shaft by hand with power off; stiffness points to mechanical problems.",
  ),
  "ts-displays": M(
    "Display faults include no backlight (screen dark but image faintly visible with a torch), no image, lines, flickering or dead pixels. Causes include backlight LED strips or drivers, cables and connectors, T-con boards, power rails and panel damage. Check if a faint image is present to distinguish backlight from signal faults.",
    "A TV has sound but a black screen. Shining a torch reveals a faint image, so the technician replaces the LED backlight strips.",
    [
      ["Backlight", "Light source behind LCD screens"],
      ["T-con board", "Timing controller for panels"],
      ["Ribbon cable", "Flat cable connecting display parts"],
    ],
    "Reseat display ribbon cables carefully; loose cables cause many display faults.",
  ),
  "ts-appliances": M(
    "Small appliances (kettles, irons, blenders, fans) commonly fail due to cords, plugs, fuses, thermostats, thermal fuses, switches and heating elements. Test unplugged with continuity and resistance: heating elements typically read tens of ohms; open readings show failures. Reassemble with correct insulation and earth connections, and test safety after repair.",
    "A kettle does not heat. Its thermal fuse reads open; replacing it with the same rating fixes the kettle.",
    [
      ["Thermal fuse", "One-time fuse opening at high temperature"],
      ["Thermostat", "Switch controlled by temperature"],
      ["Heating element", "Resistive part producing heat"],
    ],
    "Never bypass thermal fuses; they prevent fires.",
  ),
  "ts-intermittent": M(
    "Intermittent faults come and go, often caused by cracked joints, loose connectors, thermal effects, vibration, moisture or marginal components. Techniques: gentle flexing and tapping, freeze spray and heat to trigger faults, long-term monitoring, and careful inspection. Patience and documenting when the fault appears are essential.",
    "A radio cuts out when warm. Applying freeze spray to parts one by one restores sound at a cracked transistor joint.",
    [
      ["Intermittent fault", "Fault that appears irregularly"],
      ["Freeze spray", "Spray cooling parts to trigger faults"],
      ["Thermal stress", "Expansion and contraction from temperature changes"],
    ],
    "Reproduce the conditions under which the fault happens, such as heat or vibration.",
  ),
  "ts-water": M(
    "Water damage causes corrosion, shorts and slow failures. Immediately disconnect power and remove batteries. Disassemble, clean with isopropyl alcohol (90%+) and a soft brush, paying attention to connectors and under chips, then dry thoroughly. Rice does not remove corrosion. Inspect for green or white deposits and damaged traces.",
    "A phone dropped in a bucket is opened, battery disconnected and board cleaned with IPA. It works after drying, while a similar phone left in rice fails days later.",
    [
      ["Corrosion", "Chemical damage to metal from moisture"],
      ["IPA", "Isopropyl alcohol for cleaning"],
      ["Electrolysis", "Corrosion accelerated by electric current"],
    ],
    "Do not switch on a wet device to 'check it'; power causes the most damage.",
  ),
  "ts-microcontroller": M(
    "Arduino and ESP32 project faults: wrong power, missing common ground, incorrect pins in code, floating inputs, insufficient current for motors, brownouts, wrong board or port settings, library conflicts and wiring errors. Use serial print debugging, test components individually, measure voltages and simplify the circuit until the fault is isolated.",
    "An ESP32 project resets whenever a servo moves. Separate servo power with common ground and a capacitor stop the brownouts.",
    [
      ["Brownout", "Reset caused by voltage dip"],
      ["Serial debugging", "Printing values to find problems"],
      ["Common ground", "Shared 0 V reference"],
    ],
    "Test each sensor with an example sketch before combining everything.",
  ),
  "ts-iot": M(
    "IoT faults include Wi-Fi signal problems, wrong credentials, router settings (2.4 GHz vs 5 GHz), DNS or server issues, expired certificates, API key errors, power saving modes, data limits and cloud service outages. Check connectivity step by step: local network, internet access, server reachability and authentication.",
    "A sensor stops sending data after the office router was replaced. The new router uses a different Wi-Fi name and only 5 GHz; updating settings to 2.4 GHz fixes it.",
    [
      ["RSSI", "Received signal strength indicator"],
      ["API key", "Credential for accessing a service"],
      ["Connectivity", "Ability to reach networks and services"],
    ],
    "Log Wi-Fi signal strength and error codes; they reveal patterns behind failures.",
  ),
  "ts-solar": M(
    "Solar home system faults: dirty or shaded panels, loose or corroded connections, blown fuses, failed charge controllers, worn batteries, overloaded inverters and wiring voltage drops. Measure panel Voc and Isc, controller input and output, battery voltage at rest and under load, and voltage drops across connections.",
    "A system loses power every evening. Batteries show low capacity under load despite correct charging; replacing the aged batteries solves it.",
    [
      ["Voc / Isc", "Panel open-circuit voltage and short-circuit current"],
      ["Charge controller", "Regulates battery charging from panels"],
      ["Depth of discharge", "How deeply batteries are drained"],
    ],
    "Clean panels and check connections first; these simple issues cause many complaints.",
  ),
  "ts-networking-gear": M(
    "Network device faults include power adapter failure, overheating, firmware bugs, port damage from surges, cable faults and misconfiguration. Check power and status LEDs, test cables, try other ports, reboot, check settings and firmware, and use ping and link lights to isolate problems. Use the SwiftTech Network Lab to practise logical troubleshooting.",
    "Several office PCs lose network. All connect to one small switch whose adapter has failed; a replacement adapter restores the network.",
    [
      ["Link light", "LED showing a network connection"],
      ["Firmware", "Software running on network devices"],
      ["PoE", "Power over Ethernet"],
    ],
    "Lightning often damages Ethernet ports; surge protectors help in storm-prone areas.",
  ),
  "ts-components-fail": M(
    "Understanding how components fail guides troubleshooting: electrolytic capacitors dry out (high ESR) especially in heat; resistors drift or open when overloaded; semiconductors short or open from overvoltage, overheating or ESD; connectors corrode; solder joints crack from thermal cycling; relays wear contacts. Heat is the main enemy of electronic reliability.",
    "Power supplies near hot components often show failed capacitors first, so technicians check them early.",
    [
      ["ESR", "Equivalent series resistance"],
      ["Thermal cycling", "Repeated heating and cooling"],
      ["Failure mode", "How a component typically fails"],
    ],
    "Look first at components that run hot; they fail most often.",
  ),
  "ts-tools": M(
    "Advanced tools speed diagnosis: oscilloscopes (waveforms, ripple, signals), bench power supplies with current limit, ESR meters, thermal cameras (finding hot shorts), logic analysers (digital buses), LCR meters, signal generators and microscopes. Learn the basic multimeter well first; add tools as repair work demands.",
    "A thermal camera reveals a shorted capacitor glowing hot on a motherboard within seconds, a fault that would take an hour to find otherwise.",
    [
      ["Oscilloscope", "Displays voltage over time"],
      ["Thermal camera", "Shows heat images"],
      ["Logic analyser", "Captures digital signals"],
    ],
    "A cheap USB microscope makes SMD inspection much easier.",
  ),
  "ts-business": M(
    "Running a small repair service needs a clear intake process (job cards, customer details, fault description, accessories received), diagnostic fees, transparent quotes, parts sourcing, warranties, record keeping and good communication. Pricing should cover time, parts, tools and risk. Build trust with honest advice, including when repair is not worth it.",
    "A repair shop introduces job cards and a 30-day warranty. Disputes drop and returning customers increase.",
    [
      ["Diagnostic fee", "Charge for finding the fault"],
      ["Quote", "Price estimate before repair"],
      ["Warranty", "Guarantee on repaired work"],
    ],
    "Get customer approval before repairs exceeding the agreed quote.",
  ),
  "ts-capstone": M(
    "A full repair case study demonstrates the complete process: intake, information gathering, safety, inspection, measurement, hypothesis testing, repair, verification, documentation and customer report. Presenting the reasoning behind each step shows professional competence.",
    "A student documents repairing a dead 12 V adapter: symptom, inspection (bulging capacitor), measurements, replacement, load test and final report.",
    [
      ["Case study", "Detailed report of a real repair"],
      ["Verification", "Testing that the repair works"],
      ["Customer report", "Explanation of fault and repair"],
    ],
    "Include before-and-after measurements to prove the repair worked.",
  ),
};
