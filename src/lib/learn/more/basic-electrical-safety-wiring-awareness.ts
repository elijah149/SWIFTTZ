import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "es-why": M(
    "Electrical accidents happen through a chain of small failures: a damaged cable, a missing earth, no RCD, wet conditions and an unaware person. Safety works by breaking the chain at several points: good installation, protective devices, maintenance and safe behaviour. Awareness helps you spot hazards early and know when a qualified electrician is needed.",
    "Market fires in several Tanzanian towns have been linked to overloaded connections and illegal wiring, destroying traders' goods and livelihoods.",
    [
      ["Hazard", "Something that can cause harm"],
      ["Risk", "Likelihood and severity of harm"],
      ["Qualified electrician", "Licensed person trained for installation work"],
    ],
    "Report hazards you cannot fix safely; do not ignore them.",
  ),
  "es-basics": M(
    "Body resistance varies widely: dry skin may resist thousands of ohms, wet or broken skin far less. At 230 V even 1,000 Ω allows 230 mA, enough to kill. Overloaded circuits heat cables (P = I²R), especially at loose joints. Understanding current draw (I = P/V) helps you avoid overloading sockets and extension leads.",
    "Running a kettle, iron and hotplate on one extension lead draws over 20 A, far beyond its 13 A rating, causing melting and fire risk.",
    [
      ["Body resistance", "Resistance of the human body to current"],
      ["Overload", "Current exceeding a circuit's rating"],
      ["Joule heating", "Heat from current through resistance"],
    ],
    "Add up appliance wattages before plugging them into one socket or lead.",
  ),
  "es-shock": M(
    "Shock occurs when the body completes a circuit between a live conductor and earth or another conductor. Effects depend on current, path (across the heart is worst), duration and frequency. At 50 Hz, around 30 mA can cause ventricular fibrillation. Secondary injuries such as falls are also common.",
    "A worker on a ladder receives a small shock and falls, injuring himself more seriously than the shock itself.",
    [
      ["Ventricular fibrillation", "Chaotic heart rhythm, often fatal"],
      ["Current path", "Route electricity takes through the body"],
      ["Let-go threshold", "Current above which muscles cannot release"],
    ],
    "Work with dry hands, dry floors and insulating footwear around electricity.",
  ),
  "es-fire": M(
    "Electrical fires commonly start from overheating connections, overloaded cables, faulty appliances, damaged insulation and poor-quality chargers. Arcing at loose terminals can reach thousands of degrees. Prevention includes correct cable sizes, tight connections, quality products, avoiding overload and installing protective devices; response requires the right extinguisher and safe evacuation.",
    "A shop owner notices a burning smell from a socket, switches off the main switch and calls an electrician, who finds a loose, overheated connection.",
    [
      ["Arcing", "Electrical discharge across a gap"],
      ["CO₂ extinguisher", "Suitable for electrical fires"],
      ["Overheating", "Excess heat from electrical faults"],
    ],
    "Never use water on electrical fires while power is on.",
  ),
  "es-wet": M(
    "Water lowers body resistance and can conduct current to people. Bathrooms, kitchens, outdoors and flooded areas need RCD protection, IP-rated fittings, safe distances from water sources and careful appliance use. After floods, installations must be inspected and dried before re-energising.",
    "A family switches off power during heavy rains when water enters their house, avoiding electrocution from submerged sockets.",
    [
      ["IP rating", "Protection against solids and water"],
      ["RCD", "Residual current device"],
      ["Damp location", "Area exposed to moisture"],
    ],
    "Do not use mains appliances near open water containers.",
  ),
  "es-children": M(
    "Children are curious and unaware of electrical dangers. Protect them with shuttered sockets or covers, out-of-reach cables and chargers, supervision, education about power lines and kites, and safe storage of batteries (especially button cells, which are dangerous if swallowed).",
    "A school safety lesson teaches pupils never to touch fallen wires and to tell an adult immediately.",
    [
      ["Shuttered socket", "Socket with protective shutters"],
      ["Button cell", "Small coin battery"],
      ["Supervision", "Adult oversight of children"],
    ],
    "Teach simple rules early and repeat them often.",
  ),
  "es-earthing": M(
    "Earthing connects exposed metal parts to the ground so that a fault produces a large current that operates protective devices quickly. Without earthing, metal cases can become live and shock users. Earth electrodes, conductors and connections must be installed and tested by qualified electricians.",
    "A fridge with a fault becomes live in a house without earthing; after an electrician installs proper earthing, a similar fault trips the RCD immediately.",
    [
      ["Earth electrode", "Rod connecting installation to ground"],
      ["Protective conductor", "Earth wire"],
      ["Fault current", "Current flowing during a fault"],
    ],
    "Never remove the earth pin from plugs or use two-pin adapters for metal appliances.",
  ),
  "es-colours": M(
    "Modern IEC colours: brown (line), blue (neutral), green/yellow (earth). Older installations may use red, black and green. Colours help identify conductors, but only testing confirms their function. Incorrect plug wiring can leave appliances live even when switched off or remove earth protection.",
    "An electrician finds a plug with brown and blue swapped, which placed the fuse in the neutral and left the appliance live after the fuse blew.",
    [
      ["Line (live)", "Conductor carrying supply voltage"],
      ["Neutral", "Return conductor"],
      ["Earth", "Protective conductor"],
    ],
    "Always test before touching; colours can be misleading in old or informal wiring.",
  ),
  "es-breakers": M(
    "Fuses and MCBs protect cables from overload and short circuits by disconnecting when current exceeds their rating. MCB curves (B, C, D) determine sensitivity to inrush current. They are matched to cable sizes. Repeated tripping signals a problem to investigate, not to bypass.",
    "Replacing a 16 A breaker with 32 A to stop tripping overloads the cable and causes insulation to melt inside the wall.",
    [
      ["MCB", "Miniature circuit breaker"],
      ["Trip curve", "How quickly a breaker trips at different currents"],
      ["Overcurrent", "Current above rated value"],
    ],
    "Breakers protect cables, so never increase their rating without upgrading cables.",
  ),
  "es-rcd": M(
    "RCDs detect imbalance between line and neutral current, indicating leakage to earth, possibly through a person. A 30 mA RCD trips quickly enough to greatly reduce the risk of fatal shock. RCBOs combine RCD and MCB functions. Test RCDs regularly using the test button.",
    "An RCD trips when a child touches a damaged cable, preventing serious injury.",
    [
      ["Residual current", "Difference between line and neutral current"],
      ["RCBO", "RCD with overcurrent protection"],
      ["Test button", "Checks RCD operation"],
    ],
    "If your installation has no RCD, ask a licensed electrician about adding one.",
  ),
  "es-cables": M(
    "Cable size must match the current and protective device. Installation conditions (in walls, conduits, hot roofs, grouped cables) reduce current capacity. Counterfeit cables with less copper than labelled are a serious hazard. Use TBS-certified cables from reputable suppliers.",
    "Testing reveals a 'counterfeit 2.5 mm²' cable is closer to 1.5 mm², explaining overheating sockets in a new building.",
    [
      ["Cross-sectional area", "Cable size in mm²"],
      ["Derating", "Reducing capacity for conditions"],
      ["TBS", "Tanzania Bureau of Standards"],
    ],
    "Check cable markings and buy from trusted suppliers with receipts.",
  ),
  "es-sockets": M(
    "Sockets and plugs must be undamaged, firmly fitted and correctly rated. Loose contacts cause heat and arcing. Adapters should be certified, earthed and not overloaded. Shuttered sockets improve safety. Replace damaged or scorched sockets immediately through qualified electricians.",
    "A scorched socket in a salon is replaced before it causes a fire, after staff noticed plugs getting hot.",
    [
      ["Shutters", "Socket safety covers"],
      ["Contact resistance", "Resistance at connection points"],
      ["Certified adapter", "Adapter meeting safety standards"],
    ],
    "Warm plugs or sockets are warning signs; stop using them and get them checked.",
  ),
  "es-extensions": M(
    "Extension leads have limited current ratings (often 13 A). Daisy-chaining, coiled cable reels at high load, cheap multi-plugs and cables under rugs increase fire risk. Use wall sockets for heating appliances and choose quality leads with surge protection for electronics.",
    "A coiled cable reel used for a heater melts; fully unwinding it or using a wall socket would have prevented this.",
    [
      ["Daisy-chaining", "Plugging extension into extension"],
      ["Cable reel", "Wound extension lead"],
      ["Surge protector", "Device limiting voltage spikes"],
    ],
    "One heating appliance per wall socket is a good rule.",
  ),
  "es-house-wiring": M(
    "A typical installation flows from the utility supply through the meter, main switch, distribution board with RCDs and MCBs, to separate final circuits for lighting, sockets and large appliances. Switches break the line conductor. Installations should be designed, installed and tested by licensed electricians.",
    "Labelling circuits in the distribution board helps a family quickly isolate the kitchen circuit during a fault.",
    [
      ["Distribution board", "Panel housing protective devices"],
      ["Final circuit", "Circuit supplying outlets or lights"],
      ["Main switch", "Isolates the whole installation"],
    ],
    "Know where your main switch is and keep access to it clear.",
  ),
  "es-lighting": M(
    "Lighting circuits are often worked on by untrained people changing fittings. Isolate at the breaker, not only the wall switch, because switches may be wired incorrectly. Use appropriate lamp types and fittings, stable ladders and allow bulbs to cool. LEDs reduce energy and heat.",
    "Switching off the breaker before replacing a light fitting prevents a shock from a switch wired in the neutral.",
    [
      ["Isolation", "Disconnecting circuits from supply"],
      ["Lamp holder", "Fitting holding a bulb"],
      ["LED", "Energy-efficient light source"],
    ],
    "Use a non-contact tester as an extra check, not as proof the circuit is dead.",
  ),
  "es-isolation": M(
    "Safe isolation ensures circuits are dead before work: identify, isolate, lock off, tag, prove the tester on a known source, test all conductors, and re-prove the tester. Lock-off devices prevent others from re-energising. This procedure is standard for qualified electricians.",
    "A padlock on the isolator stops a colleague from switching power back on while an electrician works.",
    [
      ["Lock-off", "Physically preventing re-energising"],
      ["Prove–test–prove", "Checking tester before and after testing"],
      ["Two-pole tester", "Reliable voltage indicator"],
    ],
    "Never trust that a circuit is dead without testing it.",
  ),
  "es-tools-ppe": M(
    "Electrical work requires insulated tools (VDE 1,000 V), CAT-rated meters, two-pole testers, insulated gloves, eye protection and insulated ladders. Inspect tools before use and replace damaged ones. PPE reduces injury but does not replace safe procedures.",
    "A technician's CAT III meter safely handles a voltage spike while measuring a distribution board.",
    [
      ["VDE", "German standard for insulated tools"],
      ["CAT rating", "Meter measurement category"],
      ["PPE", "Personal protective equipment"],
    ],
    "Replace tools with cracked insulation immediately.",
  ),
  "es-appliances": M(
    "Appliance safety relies on regular visual inspection of cords, plugs and casings, correct fuses, avoiding counterfeit products and removing damaged appliances from use. Businesses benefit from scheduled inspection and testing (PAT) with records.",
    "An office's quarterly inspection finds frayed kettle cords and replaces them before anyone is hurt.",
    [
      ["PAT", "Portable appliance testing"],
      ["Class I / II", "Earthed / double insulated appliances"],
      ["Visual inspection", "Checking for visible damage"],
    ],
    "Most appliance faults are visible; look before you plug in.",
  ),
  "es-generators": M(
    "Generators must connect through changeover switches to prevent backfeed into utility lines, which endangers line workers. They must run outdoors to avoid carbon monoxide poisoning, be earthed as instructed, refuelled only when cool and sized for starting surges.",
    "A changeover switch lets a hotel switch safely between grid and generator during outages without backfeeding TANESCO lines.",
    [
      ["Backfeed", "Power flowing back into utility lines"],
      ["Changeover switch", "Selects grid or generator supply"],
      ["Carbon monoxide", "Odourless toxic gas from engines"],
    ],
    "Never use 'suicide cables' (male-to-male plugs) to connect generators.",
  ),
  "es-solar-safety": M(
    "Solar systems produce DC voltage whenever panels are lit and store large energy in batteries. DC arcs are hard to extinguish, so use DC-rated breakers and isolators, proper connectors and fuses. Battery short circuits can cause fires and burns. Inverter outputs carry mains-level AC.",
    "An installer opens the DC isolator before disconnecting panel connectors, avoiding a dangerous arc.",
    [
      ["DC isolator", "Switch rated for DC disconnection"],
      ["String voltage", "Voltage of series-connected panels"],
      ["Battery fuse", "Protects against battery short circuits"],
    ],
    "Treat solar arrays as always live in daylight.",
  ),
  "es-overhead": M(
    "Overhead power lines carry high voltages that can arc across air gaps. Keep safe distances with ladders, scaffolding, poles and cranes; never build under lines; stay well away from fallen lines and report them. Step potential near fallen lines can shock people walking nearby.",
    "A painting crew carries ladders horizontally near lines, preventing accidental contact.",
    [
      ["Clearance distance", "Minimum safe distance from lines"],
      ["Step potential", "Voltage difference between feet near a fault"],
      ["Wayleave", "Corridor kept clear under power lines"],
    ],
    "Look up before working outdoors with long objects.",
  ),
  "es-first-aid": M(
    "First aid for shock: ensure safety by disconnecting power, call emergency services, check responsiveness and breathing, start CPR if needed, treat burns with cool water and get medical assessment. Delayed heart problems can occur, so every shock casualty should be checked by medical staff.",
    "A trained colleague switches off power, calls 112 and performs CPR until paramedics arrive, saving a co-worker's life.",
    [
      ["CPR", "Cardiopulmonary resuscitation"],
      ["Casualty", "Injured person"],
      ["Electrical burn", "Burn from current flow"],
    ],
    "Take a certified first aid and CPR course; skills save lives.",
  ),
  "es-workplace": M(
    "Workplace safety requires risk assessments, competent staff, permit-to-work systems for high-risk tasks, inspections and maintenance records, training and incident reporting. In Tanzania, OSHA oversees occupational safety and health requirements.",
    "A factory introduces permits for electrical panel work, reducing near misses and improving compliance during OSHA inspections.",
    [
      ["Risk assessment", "Identifying and evaluating hazards"],
      ["Permit to work", "Formal authorisation for hazardous tasks"],
      ["OSHA", "Occupational Safety and Health Authority"],
    ],
    "Report near misses; they reveal problems before injuries happen.",
  ),
  "es-energy-efficiency": M(
    "Efficient energy use reduces bills, overloads and fire risks: LED lighting, efficient appliances, switching off standby devices, scheduling heavy loads and monitoring LUKU units. Voltage protectors protect motors in areas with fluctuating supply.",
    "A restaurant cuts electricity costs by 25% by switching to LEDs and scheduling water heating before opening hours.",
    [
      ["Standby power", "Power used by devices when off"],
      ["LUKU", "Prepaid electricity metering"],
      ["Voltage protector", "Disconnects appliances during abnormal voltage"],
    ],
    "Track LUKU usage weekly to spot unusual consumption.",
  ),
  "es-inspection": M(
    "Visual inspections identify obvious hazards: damaged sockets, overloaded leads, missing RCDs, exposed wires and poor appliance condition. Professional testing measures insulation, earth resistance and RCD performance. Record findings and prioritise urgent fixes.",
    "A landlord's checklist identifies a missing RCD and damaged sockets, fixed before new tenants move in.",
    [
      ["Visual inspection", "Checking for visible hazards"],
      ["Insulation resistance", "Measure of insulation quality"],
      ["Action list", "Prioritised fixes"],
    ],
    "Schedule professional inspections every few years, more often for rentals and businesses.",
  ),
  "es-capstone": M(
    "A building safety plan combines inspection results, protection status, safe-use rules, emergency procedures, maintenance schedules and responsibilities. It should be practical, short and shared with occupants, with professional work assigned to licensed electricians.",
    "A hostel posts simple safety rules near switches and schedules monthly RCD tests, reducing incidents.",
    [
      ["Safety plan", "Document guiding safe behaviour and maintenance"],
      ["Emergency procedure", "Steps in case of fire or shock"],
      ["Responsibility", "Who does each task"],
    ],
    "Review the plan yearly or after any incident.",
  ),
};
