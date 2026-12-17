import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "sd-what": M(
    "Soldering joins metal parts using a filler metal (solder) that melts at a lower temperature than the parts. Good solder forms an intermetallic bond with copper, creating electrical and mechanical connection. It is different from welding, which melts the base metals. Electronics soldering uses temperatures around 300–370 °C, flux to clean surfaces and solder alloys designed for reliable joints.",
    "Repair shops in Kariakoo replace charging ports, switches and connectors daily; soldering skill directly translates into income and fewer returns.",
    [
      ["Solder", "Low-melting alloy used to join metals"],
      ["Intermetallic bond", "Metallurgical bond between solder and copper"],
      ["Wetting", "Solder flowing smoothly over a surface"],
    ],
    "Good soldering is about heat control and cleanliness, not about using lots of solder.",
  ),
  "sd-tools": M(
    "Essential tools: a temperature-controlled iron or station, suitable tips (chisel tips suit most work), solder (0.6–0.8 mm for electronics), flux, brass wool or wet sponge, tip tinner, stand, side cutters, tweezers, wire strippers, desoldering pump or wick, helping hands or PCB holder, fume extractor and a multimeter. Quality tools make learning much easier.",
    "A student switches from a cheap unregulated 30 W iron to a temperature-controlled station. Joints become shinier and components stop overheating.",
    [
      ["Soldering station", "Iron with temperature control"],
      ["Chisel tip", "Flat tip with good heat transfer"],
      ["Desoldering wick", "Copper braid that absorbs solder"],
    ],
    "A temperature-controlled iron is the single most important upgrade for beginners.",
  ),
  "sd-safety": M(
    "Hazards include burns (tips reach 350 °C+), solder splashes, flux fumes, lead exposure (with leaded solder) and electrical hazards from mains-powered work. Use a stand, eye protection, good ventilation or fume extraction, wash hands after soldering, avoid eating at the bench and never solder on powered circuits. Keep flammable items away.",
    "A technician installs a small fan-based fume extractor and notices fewer headaches and eye irritation after long repair sessions.",
    [
      ["Fume extractor", "Device removing soldering fumes"],
      ["Rosin", "Common flux base that produces fumes"],
      ["Lead-free solder", "Solder without lead, e.g. SAC alloys"],
    ],
    "Always return the iron to its stand; never lay it on the bench.",
  ),
  "sd-temperature": M(
    "Common solders: 63/37 tin-lead (melts at 183 °C, easy to use) and lead-free SAC305 (~217–220 °C, needs higher temperature). Typical iron settings: 300–340 °C leaded, 340–380 °C lead-free, adjusted for joint size. Flux removes oxides and helps solder flow; rosin core solder contains flux. Too low temperature causes cold joints; too high damages pads and components.",
    "A beginner struggles with a large ground pad at 300 °C. Increasing to 370 °C and using a larger tip makes the joint flow properly.",
    [
      ["Eutectic", "Alloy melting at a single temperature (63/37)"],
      ["Flux", "Chemical cleaning agent aiding solder flow"],
      ["SAC305", "Common lead-free alloy: tin, silver, copper"],
    ],
    "Choose tip size before raising temperature; a bigger tip delivers more heat without overheating.",
  ),
  "sd-tinning": M(
    "Tinning coats the tip with a thin layer of solder, protecting it from oxidation and improving heat transfer. Clean the tip with brass wool, re-tin frequently and always leave solder on the tip when switching off. Black, oxidised tips do not wet; tip tinner can restore them. Never file plated tips; it destroys the protective coating.",
    "A tip left hot without solder turns black and refuses to melt solder. Tip tinner and brass wool restore it, saving the cost of a new tip.",
    [
      ["Tinning", "Coating a surface with solder"],
      ["Oxidation", "Reaction with oxygen forming a non-wetting layer"],
      ["Tip tinner", "Paste restoring oxidised tips"],
    ],
    "Brass wool cleans without cooling the tip as much as a wet sponge.",
  ),
  "sd-workspace": M(
    "A good workspace has good lighting (and magnification for small parts), a heat-resistant mat, an anti-static mat and wrist strap for sensitive electronics, organised tools, ventilation and enough space. Secure boards in a holder so both hands are free. Keep drinks away and store small parts in labelled containers.",
    "A repair bench with a magnifying lamp, silicone mat and parts organiser cuts repair time and lost screws dramatically.",
    [
      ["ESD", "Electrostatic discharge that damages components"],
      ["Anti-static mat", "Mat that safely dissipates static"],
      ["PCB holder", "Clamp holding boards while soldering"],
    ],
    "Ground yourself with an ESD wrist strap when handling ICs and MOSFETs.",
  ),
  "sd-drills": M(
    "Practice drills build muscle memory: soldering resistors onto practice boards, making joints on perfboard pads, tinning wires, joining wires, desoldering and re-soldering. Brace your hands on the bench for steadiness, hold the iron like a pen and work in a comfortable posture. Speed comes after consistency.",
    "A student solders 100 practice joints in a week, inspecting each. By the end, nearly all are smooth and concave.",
    [
      ["Muscle memory", "Skill becoming automatic through repetition"],
      ["Practice board", "Board designed for soldering practice"],
      ["Bracing", "Resting hands for stability"],
    ],
    "Practise on old electronics before working on valuable boards.",
  ),
  "sd-joint": M(
    "A good through-hole joint: insert the lead, touch the iron to both pad and lead for 1–2 seconds, feed solder into the joint (not onto the tip), remove solder, then remove iron, and do not move the part while it cools. The result is a smooth, shiny (leaded) or satin (lead-free) concave fillet covering the pad. Trim leads after soldering.",
    "Following 'heat both, feed, remove solder, remove iron', a beginner's joints change from blobs to neat cones within an hour.",
    [
      ["Fillet", "Concave solder shape around the lead"],
      ["Pad", "Copper area where a component is soldered"],
      ["Dwell time", "Time the iron touches the joint"],
    ],
    "Count 'one-two-three': heat, solder, remove. Most joints take under 4 seconds.",
  ),
  "sd-inspect": M(
    "Inspect joints for defects: cold joints (dull, grainy, lumpy), insufficient solder (pad not covered), excess solder (balls), bridges (solder connecting adjacent pads), disturbed joints (moved during cooling), lifted pads and burnt boards. Use magnification and good light. Rework defects by reheating with flux, removing excess with wick or adding solder.",
    "Under a magnifier, a technician finds a bridge between two IC pins causing a short. Wick removes it in seconds.",
    [
      ["Cold joint", "Poorly formed, unreliable joint"],
      ["Bridge", "Unwanted solder connection between pads"],
      ["Rework", "Correcting a faulty joint"],
    ],
    "Inspect from several angles; some defects are visible only from the side.",
  ),
  "sd-wires": M(
    "To solder wires: strip a suitable length, twist strands, tin each wire, slide heat-shrink on beforehand, join (inline, hook or Western Union splice), heat and solder, then cover with heat-shrink. Mechanical strength should come from the splice and support, not the solder alone. Use appropriate wire gauge for current.",
    "A cable repair using tinned, spliced wires and two layers of heat-shrink survives daily bending far longer than a quick twisted joint with tape.",
    [
      ["Heat-shrink tubing", "Insulating tube shrinking with heat"],
      ["Splice", "Join between wires"],
      ["Strain relief", "Support preventing stress on joints"],
    ],
    "Slide heat-shrink onto the wire before soldering; forgetting it is a classic mistake.",
  ),
  "sd-connectors": M(
    "Connectors, headers and switches have plastic parts that melt with excessive heat. Solder one pin first, check alignment, then solder the rest. Use quick, hot joints rather than long, warm ones. For connectors carrying current (DC jacks, XT60), use enough solder and heat for full wetting. Check for bridges between closely spaced pins.",
    "Soldering a 40-pin header with one pin first, checking it sits flat, then completing the rest results in perfectly aligned pins for a breadboard.",
    [
      ["Header", "Row of pins for connections"],
      ["Tacking", "Soldering one pin first to hold position"],
      ["DC jack", "Connector for power input"],
    ],
    "Insert headers into a breadboard to hold them straight while soldering modules.",
  ),
  "sd-perfboard": M(
    "Perfboard has isolated pads; connections are made with wire links or solder trails. Stripboard (Veroboard) has copper strips that connect holes; tracks are cut where needed. Plan layouts on paper or software, keep power and ground tidy, and check continuity and shorts before powering. These boards turn breadboard prototypes into durable circuits.",
    "A student transfers a 555 flasher to stripboard, cuts strips under the IC with a drill bit and checks for shorts with continuity mode. It works first time.",
    [
      ["Perfboard", "Board with isolated pads"],
      ["Stripboard", "Board with connected copper strips"],
      ["Track cut", "Break in a strip to isolate connections"],
    ],
    "Double-check every track cut with continuity; a hidden copper sliver can cause shorts.",
  ),
  "sd-kits": M(
    "Kits are ideal practice: follow instructions, identify and sort components, solder lowest components first (resistors, diodes), then taller ones (capacitors, connectors), observing polarity. Check values carefully before soldering. Test in stages where possible. Kits teach component identification, placement, soldering and troubleshooting together.",
    "Building an FM radio kit, a learner places a diode backwards. Careful inspection before powering catches the mistake.",
    [
      ["Polarity", "Correct orientation of polarised parts"],
      ["Silkscreen", "Printed markings on a PCB"],
      ["Component height", "Order of soldering from low to tall"],
    ],
    "Bend leads slightly outward after insertion to hold parts while you flip the board.",
  ),
  "sd-thermal": M(
    "Large pads, ground planes and thick wires absorb heat quickly, making joints hard to form. Use a larger tip, higher temperature, more flux and preheating where possible. Thermal relief patterns on PCBs reduce heat sinking. A cold joint on ground planes can look acceptable but fail under vibration or heat.",
    "Soldering a heavy battery cable to a terminal requires a 4 mm chisel tip at 400 °C; a small conical tip never melts the solder properly.",
    [
      ["Ground plane", "Large copper area for ground"],
      ["Heat sinking", "Drawing heat away from a point"],
      ["Thermal relief", "Pad pattern reducing heat loss"],
    ],
    "Preheat large boards with a hot air station on low setting to make soldering easier.",
  ),
  "sd-cables": M(
    "Building cables and battery packs requires correct wire gauge, polarity, insulation and strain relief. Lithium cells should ideally be spot-welded; if soldering tabs, use pre-tinned tabs and very brief heat to avoid cell damage. Include fuses and a BMS for packs. Label polarity and test with a meter before connecting devices.",
    "A hobbyist builds a 3S Li-ion pack with nickel strips spot-welded, a BMS and an inline fuse, safely powering a robot.",
    [
      ["Spot welding", "Joining metal strips with brief high current"],
      ["BMS", "Battery management system"],
      ["Gauge", "Wire size rating"],
    ],
    "Never solder directly onto lithium cell bodies for long; heat can damage seals and cause dangerous failures.",
  ),
  "sd-sensitive": M(
    "Some components are heat-sensitive: LEDs, transistors, ICs, electrolytic capacitors, sensors and plastic connectors. Use short heating times, heat sinks (crocodile clips on leads), sockets for ICs and ESD precautions. If a joint does not form quickly, stop, let it cool and try again instead of holding the iron longer.",
    "Using an IC socket allows a student to replace a microcontroller later without heat damage or desoldering.",
    [
      ["Heat sink clip", "Clip absorbing heat from leads"],
      ["IC socket", "Holder allowing chip removal"],
      ["ESD-sensitive", "Easily damaged by static"],
    ],
    "Allow a few seconds of cooling between pins on sensitive parts.",
  ),
  "sd-modules-perf": M(
    "Mount modules (ESP32, Arduino Nano, sensors) on perfboard using female headers so they can be removed. Plan power distribution, use thicker wires for power, keep signal wires short and route grounds carefully. Add decoupling capacitors and screw terminals for external connections. Label connections on the board.",
    "A weather station uses an ESP32 on female headers, screw terminals for the solar input and neat colour-coded wiring. Field maintenance is easy.",
    [
      ["Female header", "Socket for module pins"],
      ["Screw terminal", "Connector for wires using screws"],
      ["Power distribution", "Routing supply to all parts"],
    ],
    "Draw the perfboard layout before soldering; changes are hard afterwards.",
  ),
  "sd-desolder": M(
    "Desoldering tools: solder wick (braid), solder sucker (pump), desoldering station and hot air. Add fresh solder and flux first; old solder often melts poorly. For multi-pin parts, remove solder from each pin, then gently wiggle the part free, or cut the part and remove pins individually. Avoid lifting pads by pulling too hard.",
    "Replacing a faulty capacitor, a technician adds fresh solder, uses a pump to clear both holes and inserts the new part easily.",
    [
      ["Solder wick", "Copper braid absorbing molten solder"],
      ["Solder sucker", "Vacuum pump removing solder"],
      ["Lifted pad", "Pad detached from board"],
    ],
    "Adding fresh leaded solder to lead-free joints lowers melting point and makes desoldering easier.",
  ),
  "sd-smd-intro": M(
    "Surface-mount devices (SMD) sit on pads instead of through holes. Common sizes for hand soldering: 1206 and 0805; 0603 and smaller need practice and magnification. Technique: tin one pad, place the part with tweezers, reflow the tinned pad, then solder the other side. Use fine tips, thin solder and flux.",
    "A technician replaces an 0805 resistor on a phone charger board using the tack-and-solder method under magnification.",
    [
      ["SMD", "Surface-mount device"],
      ["0805", "SMD size code: 0.08 × 0.05 inches"],
      ["Tacking", "Fixing one side first"],
    ],
    "Flux is your best friend with SMD; it makes solder flow exactly where you need it.",
  ),
  "sd-smd-ics": M(
    "Drag soldering solders many fine-pitch pins quickly: align and tack opposite corners, apply flux generously, load a bevel or hoof tip with solder and drag along the pins. Surface tension pulls solder onto pins and pads. Remove bridges with flux and wick. Inspect under magnification and check for shorts with a meter.",
    "A student drag-solders a TQFP-44 microcontroller, removes two bridges with wick and the board works on first power-up.",
    [
      ["Drag soldering", "Dragging a loaded tip across pins"],
      ["Fine pitch", "Very close pin spacing"],
      ["Hoof tip", "Tip shape with a cup for solder"],
    ],
    "Align the IC perfectly before tacking; small misalignment becomes bridges.",
  ),
  "sd-hot-air": M(
    "Hot air stations reflow SMD components using controlled air temperature and flow. Typical settings: 300–380 °C with moderate airflow, using nozzles matching component size. Protect nearby components with Kapton tape or foil, apply flux, heat evenly and lift parts only when solder is fully molten. Preheating reduces board stress.",
    "A technician removes a damaged USB-C connector with hot air, protecting nearby plastic parts with Kapton tape.",
    [
      ["Reflow", "Melting solder to form or remove joints"],
      ["Kapton tape", "Heat-resistant tape"],
      ["Airflow", "Speed of hot air"],
    ],
    "Too much airflow blows small components away; start low.",
  ),
  "sd-repair": M(
    "PCB repairs include fixing broken tracks with jumper wires, replacing lifted pads with copper tape or pad repair kits, repairing vias with wire, and cleaning corrosion. Scrape solder mask to expose copper, tin, then solder jumpers. Secure repairs with UV solder mask or epoxy. Verify continuity and insulation afterward.",
    "A water-damaged board has a corroded track. The technician cleans the area, bridges it with 30 AWG wire and seals it, restoring the device.",
    [
      ["Track", "Copper path on a PCB"],
      ["Via", "Plated hole connecting PCB layers"],
      ["Solder mask", "Protective coating on PCBs"],
    ],
    "Follow the track to the nearest pad or via for a more reliable jumper point.",
  ),
  "sd-cleaning": M(
    "Flux residue can be corrosive or conductive depending on type; clean with isopropyl alcohol (90%+) and a brush, or as specified for no-clean flux. Conformal coating protects boards from moisture, dust and corrosion in harsh environments such as humid coastal areas. Finish with inspection, labelling and functional testing.",
    "Coastal humidity in Dar es Salaam corrodes outdoor sensor boards. Cleaning flux and applying conformal coating extends their life significantly.",
    [
      ["Isopropyl alcohol", "Solvent for cleaning flux"],
      ["No-clean flux", "Flux designed to leave safe residues"],
      ["Conformal coating", "Protective coating for PCBs"],
    ],
    "Do not coat connectors, switches or test points; mask them first.",
  ),
  "sd-quality": M(
    "Workmanship standards such as IPC-A-610 define acceptable solder joints and assemblies in industry. Key criteria include proper wetting, fillet shape, absence of bridges and voids, component alignment and cleanliness. Consistent quality reduces returns and builds a reputation. Use checklists and inspect every board before delivery.",
    "A small assembly business introduces an inspection checklist based on IPC criteria, reducing customer returns by half.",
    [
      ["IPC-A-610", "Standard for acceptability of electronic assemblies"],
      ["Workmanship", "Quality of assembly work"],
      ["Inspection checklist", "List of checks before delivery"],
    ],
    "Inspect your own work as if a demanding customer will check it.",
  ),
  "sd-practice-projects": M(
    "Practice projects build confidence: LED flashers, 555 kits, power supply modules, FM radios, Arduino shields, solar chargers and simple amplifiers. Progress to SMD kits and repairs. Next steps include PCB design, rework skills, certification courses and starting a repair or assembly service.",
    "A student completes ten kits in a semester, then starts offering soldering repairs for classmates' projects and phone accessories.",
    [
      ["Kit", "Set of parts and instructions"],
      ["Rework", "Repairing or modifying assembled boards"],
      ["Portfolio", "Collection of completed work"],
    ],
    "Photograph every project, including close-ups of joints, to track your improvement.",
  ),
};
