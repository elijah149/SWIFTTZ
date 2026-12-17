import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "bt-what": M(
    "During discharge, chemical reactions release electrons at the anode, which travel through the external circuit to the cathode, while ions move inside through the electrolyte. Charging reverses the reactions in rechargeable batteries. Cell voltage depends on chemistry; capacity depends on the amount of active material. Ageing comes from side reactions, heat and material degradation.",
    "A phone battery that lasted a full day when new lasts only half a day after two years because its active materials have degraded.",
    [
      ["Electrolyte", "Medium allowing ion flow inside a cell"],
      ["Active material", "Electrode material storing energy"],
      ["Ageing", "Gradual capacity loss over time and use"],
    ],
    "Heat accelerates ageing in almost every battery chemistry.",
  ),
  "bt-capacity": M(
    "Capacity (Ah) measures charge; energy (Wh) = voltage × capacity measures work a battery can do. Compare batteries of different voltages using Wh. Rated capacity is measured under specific conditions (discharge rate, temperature, cut-off voltage); real usable energy is often lower due to depth-of-discharge limits and efficiency losses.",
    "A '100 Ah' lead-acid battery rated at 20-hour discharge may deliver only about 70–80 Ah when powering a large inverter load in a few hours.",
    [
      ["Ampere-hour", "Charge unit: 1 A for 1 hour"],
      ["Watt-hour", "Energy unit"],
      ["Cut-off voltage", "Voltage where discharge stops"],
    ],
    "Always calculate runtime from usable Wh, not the label Ah alone.",
  ),
  "bt-crate": M(
    "C-rate relates current to capacity: 1C discharges a battery in about one hour. High C-rates increase internal heating (I²R) and voltage sag, and reduce available capacity. Internal resistance grows with age and cold temperatures, making old batteries sag badly under load even when resting voltage looks fine.",
    "An old UPS battery shows 12.8 V at rest but drops below 10 V when the inverter starts, shutting the UPS down immediately.",
    [
      ["C-rate", "Current relative to capacity"],
      ["Voltage sag", "Voltage drop under load"],
      ["Internal resistance", "Resistance inside a battery"],
    ],
    "Measure voltage under load to judge battery health.",
  ),
  "bt-chemistries": M(
    "Chemistries trade cost, weight, safety, cycle life and temperature tolerance. Lead-acid is cheap and robust but heavy; NiMH is safe for small devices; NMC/NCA lithium offers high energy density for phones and EVs; LiFePO4 offers safety and long life for storage; sodium-ion is emerging as a lower-cost alternative. Choose based on the application.",
    "Solar installers increasingly choose LiFePO4 for homes and clinics because lifetime cost per kWh is lower than lead-acid.",
    [
      ["Energy density", "Energy per weight or volume"],
      ["NMC", "Lithium nickel manganese cobalt oxide"],
      ["Sodium-ion", "Emerging battery chemistry using sodium"],
    ],
    "Compare cost per kWh delivered over life, not purchase price.",
  ),
  "bt-lead-acid": M(
    "Lead-acid batteries use lead plates in sulphuric acid. Flooded types need water top-ups and ventilation; AGM and gel are sealed. Deep-cycle versions have thicker plates for repeated discharge. Keeping them fully charged prevents sulphation; deep discharges and heat shorten life dramatically. Equalisation applies only to flooded types.",
    "A solar system that regularly drains lead-acid batteries to 20% replaces them every year; limiting discharge to 50% doubles their life.",
    [
      ["Sulphation", "Crystal build-up reducing capacity"],
      ["AGM", "Absorbent glass mat sealed battery"],
      ["Equalisation", "Controlled overcharge for flooded batteries"],
    ],
    "Recharge lead-acid batteries as soon as possible after use.",
  ),
  "bt-lithium": M(
    "Lithium-ion cells shuttle lithium ions between graphite anode and metal oxide cathode. They offer high efficiency (~95%), low self-discharge and long life if kept within voltage and temperature limits. A BMS is essential. LiFePO4 has a flat voltage curve and high thermal stability; NMC has higher energy density but needs stricter protection.",
    "An e-bike with an NMC pack lacking proper BMS catches fire after overcharging; a protected LiFePO4 pack would have been far safer.",
    [
      ["BMS", "Battery management system"],
      ["Thermal runaway", "Self-heating leading to fire"],
      ["Flat voltage curve", "Voltage changes little over most of discharge"],
    ],
    "Use chargers designed for your exact lithium chemistry and voltage.",
  ),
  "bt-small": M(
    "Small batteries power remotes, sensors and portable gadgets. Alkaline cells suit low-drain devices; NiMH rechargeables suit high-drain devices like cameras; coin cells suit low-current electronics; 18650 Li-ion cells power torches, power banks and DIY packs. Fake high-capacity cells are common, so buy from trusted sources.",
    "A toy car's alkaline batteries last two days; low self-discharge NiMH rechargeables last as long and save money over months.",
    [
      ["Alkaline", "Common single-use battery"],
      ["NiMH", "Nickel-metal hydride rechargeable"],
      ["18650", "Cylindrical lithium cell, 18 mm × 65 mm"],
    ],
    "Remove batteries from devices stored for long periods to prevent leakage damage.",
  ),
  "bt-supercaps": M(
    "Supercapacitors store energy electrostatically rather than chemically, giving very fast charge/discharge and extremely long cycle life but low energy density. Energy = ½CV². They suit power bursts, backup for clocks and memory, regenerative braking and frequently cycling sensor nodes. Voltage drops linearly as they discharge.",
    "A solar sensor node uses a supercapacitor that survives hundreds of thousands of daily cycles without the ageing of batteries.",
    [
      ["Supercapacitor", "High-capacitance energy storage device"],
      ["Energy density", "Energy per mass"],
      ["Linear discharge", "Voltage falling steadily"],
    ],
    "Use a boost converter to extract more energy as supercapacitor voltage falls.",
  ),
  "bt-charging-stages": M(
    "Multi-stage charging protects batteries: bulk (constant current until voltage target), absorption (constant voltage while current tapers), float (lower voltage maintenance for lead-acid). Lithium uses CC/CV and usually stops charging at full without float. Temperature compensation adjusts lead-acid voltages for heat or cold.",
    "Correct AGM settings (14.4 V absorption, 13.6 V float) prevent swelling that occurred with flooded battery settings.",
    [
      ["Bulk stage", "Constant current charging"],
      ["Absorption", "Constant voltage, tapering current"],
      ["Float", "Maintenance charging voltage"],
    ],
    "Always set the charger to the actual battery type.",
  ),
  "bt-chargers": M(
    "Chargers must match chemistry, voltage and capacity. Smart chargers detect battery state and apply proper stages; balance chargers equalise lithium cell voltages; solar charge controllers charge from panels; DC-DC chargers charge from vehicle alternators. Charging current is typically 0.1–0.2C for lead-acid and up to 0.5C for LiFePO4 per datasheet.",
    "A drone pilot's balance charger keeps LiPo cells within 0.01 V of each other, extending pack life.",
    [
      ["Smart charger", "Charger adjusting stages automatically"],
      ["Balance charging", "Equalising cell voltages"],
      ["DC-DC charger", "Charges from a DC source like a vehicle"],
    ],
    "Charge damaged or swollen lithium batteries never; dispose of them safely.",
  ),
  "bt-bms": M(
    "A BMS monitors cell voltages, temperature and current; disconnects on over-voltage, under-voltage, over-current, short circuit and temperature extremes; and balances cells. Smart BMS units report data via Bluetooth or CAN. Choose a BMS rated for maximum continuous and peak currents with margin.",
    "A smart BMS app shows one weak cell dropping faster than others, identifying the cause of reduced pack capacity.",
    [
      ["Cell balancing", "Equalising charge across cells"],
      ["Over-current protection", "Disconnects on excessive current"],
      ["CAN bus", "Communication network used in vehicles and BMS"],
    ],
    "Install the BMS temperature sensor on the cells, not loose in the enclosure.",
  ),
  "bt-solar-charging": M(
    "Solar charging requires enough panel energy to replace daily use plus losses, correct controller settings and protection against deep discharge with LVD. Lead-acid batteries need full absorption regularly; chronic undercharging causes sulphation. Monitoring state of charge with a shunt helps users manage energy.",
    "Adding two panels to an undersized system lets batteries reach full charge daily, extending their life significantly.",
    [
      ["LVD", "Low-voltage disconnect"],
      ["Undercharging", "Not reaching full charge regularly"],
      ["Shunt monitor", "Measures current to track state of charge"],
    ],
    "Size the array so batteries reach full charge on most days.",
  ),
  "bt-banks": M(
    "Battery banks combine batteries in series for voltage and parallel for capacity. Use identical batteries of the same age and state of charge, diagonal wiring or busbars for balanced current, fuses on parallel strings and higher voltages for larger systems. Lithium banks need compatible BMS configurations.",
    "A 48 V bank of four 12 V batteries supplies a 5 kW inverter with a quarter of the current a 12 V bank would need.",
    [
      ["Busbar", "Thick conductor distributing current"],
      ["String fuse", "Protects each parallel string"],
      ["Bank voltage", "Total voltage of a battery bank"],
    ],
    "Charge each battery fully before connecting it into a bank.",
  ),
  "bt-ups": M(
    "UPS units keep equipment running during outages: offline (switch on outage), line-interactive (voltage regulation) and online double-conversion (continuous inverter, best protection). Runtime depends on battery energy and load. DC mini-UPS units efficiently power routers and ONTs during outages.",
    "A small office keeps internet alive for six hours with a DC UPS powering its router and fibre ONT.",
    [
      ["Online UPS", "Continuous double-conversion UPS"],
      ["Transfer time", "Time to switch to battery"],
      ["DC UPS", "Battery backup with DC output"],
    ],
    "Put only critical loads on a UPS to maximise runtime.",
  ),
  "bt-vehicles": M(
    "Starting batteries supply high current briefly (CCA rating) and are recharged by alternators or regulators. Healthy systems show about 12.6 V at rest and 13.8–14.4 V while running. Parasitic loads like trackers drain parked vehicles. Electric two- and three-wheelers use lithium packs with BMS, often with swapping models.",
    "A boda boda keeps losing charge; running voltage of 12.4 V reveals a faulty regulator/rectifier rather than a bad battery.",
    [
      ["CCA", "Cold cranking amps"],
      ["Alternator", "Generator charging vehicle batteries"],
      ["Parasitic drain", "Current drawn when vehicle is off"],
    ],
    "Test the charging system before replacing a vehicle battery.",
  ),
  "bt-power-banks": M(
    "Power bank capacity is rated at internal cell voltage (3.7 V). Converting to 5 V or higher and efficiency losses reduce usable capacity to about 60–65% of the label in mAh at 5 V. Fast-charging protocols (USB-PD, QC) raise voltage for faster charging. Weight and Wh labels help spot fakes.",
    "A '50,000 mAh' power bank weighing 180 g charges a phone only once; real 20,000 mAh banks weigh around 350 g or more.",
    [
      ["Rated capacity", "Labelled mAh at cell voltage"],
      ["Conversion efficiency", "Energy kept when boosting voltage"],
      ["Fast charging", "Higher voltage or current charging protocols"],
    ],
    "Check the Wh rating for flights; most airlines limit carry-on banks to 100 Wh.",
  ),
  "bt-testing": M(
    "Battery health tests include resting voltage, load testing, internal resistance measurement and full capacity tests (discharge at known current to cut-off). State of health (SoH) compares measured to rated capacity. Battery analysers and electronic loads automate tests; BMS apps show cell data for lithium packs.",
    "An electronic load measures a 100 Ah battery delivering 55 Ah, so SoH is 55% and replacement is recommended.",
    [
      ["SoH", "State of health"],
      ["Capacity test", "Measuring Ah delivered"],
      ["Battery analyser", "Instrument testing battery condition"],
    ],
    "Rest batteries after charging before testing to remove surface charge.",
  ),
  "bt-safety": M(
    "Batteries can cause short-circuit burns, fires, explosions (hydrogen from lead-acid), acid burns and toxic fumes (lithium fires). Safety measures: insulated tools, no jewellery, fuses near battery positive, ventilation, correct chargers, fire-safe charging areas and proper handling of damaged batteries.",
    "A ring touching battery terminals can heat to red-hot in seconds; technicians remove jewellery before work.",
    [
      ["Thermal runaway", "Uncontrollable heating in lithium cells"],
      ["Hydrogen gas", "Explosive gas from charging lead-acid"],
      ["PPE", "Personal protective equipment"],
    ],
    "Fuse every battery as close to the positive terminal as possible.",
  ),
  "bt-storage": M(
    "Storage practices extend battery life: lead-acid stored fully charged and topped up periodically; lithium stored around 40–60% charge in cool places. Heat is the biggest enemy, roughly halving life for every 10 °C rise. Calendar ageing happens even without use, so avoid buying batteries far in advance.",
    "Moving a battery bank from a hot metal roof shed to a shaded, ventilated room significantly extends its life.",
    [
      ["Calendar ageing", "Degradation with time"],
      ["Self-discharge", "Charge lost while stored"],
      ["Storage SoC", "Recommended charge level for storage"],
    ],
    "Check stored batteries every few months and recharge as needed.",
  ),
  "bt-recycling": M(
    "Batteries contain lead, acid, lithium, cobalt and other materials that harm health and the environment if dumped or burned. Lead-acid batteries are highly recyclable; lithium recycling is growing. Use licensed recyclers, tape lithium terminals and follow NEMC regulations. Second-life use requires testing and protection.",
    "A solar company runs a take-back programme, sending old batteries to licensed recyclers and preventing informal lead smelting.",
    [
      ["Recycling", "Recovering materials from waste"],
      ["Second-life", "Reusing batteries in less demanding roles"],
      ["Licensed recycler", "Officially approved recycling facility"],
    ],
    "Never break open batteries to extract materials yourself.",
  ),
  "bt-monitor-project": M(
    "A battery monitor uses a shunt or sensor (INA226) to measure current and voltage, integrates current over time (coulomb counting) for state of charge, resets at full charge to correct drift, and displays data locally and online. Temperature sensing adds safety alerts.",
    "An ESP32 monitor shows a home battery reaching 20% each morning, prompting reduced night loads.",
    [
      ["Coulomb counting", "Integrating current to track charge"],
      ["Drift", "Accumulated measurement error"],
      ["INA226", "Precision current and voltage sensor"],
    ],
    "Calibrate current measurement with a known load.",
  ),
  "bt-ebike": M(
    "E-mobility packs typically run at 48–72 V with BMS, designed for vibration, water resistance and thermal management. Range depends on usable Wh and consumption (Wh/km), affected by load, hills and speed. Battery swapping models reduce charging downtime for commercial riders.",
    "Electric boda bodas with swappable batteries let riders exchange packs at stations in minutes, paying per swap by mobile money.",
    [
      ["Wh/km", "Energy consumption per kilometre"],
      ["Battery swapping", "Exchanging depleted packs for charged ones"],
      ["IP rating", "Protection against dust and water"],
    ],
    "Estimate range with real-world consumption including passengers and hills.",
  ),
  "bt-diy-pack": M(
    "DIY lithium packs need matched cells, spot-welded nickel strips, correct BMS, insulation, fusing and robust enclosures. Parallel groups should have equal capacity. Test each group voltage and the BMS protections before use. Poorly built packs are a serious fire risk.",
    "A student builds a 4S4P pack with matched cells and a 20 A BMS, testing balance and cut-off before installing it in a solar lamp.",
    [
      ["Parallel group", "Cells connected in parallel"],
      ["Spot welding", "Joining nickel strips with brief high current"],
      ["Fish paper", "Insulating paper for packs"],
    ],
    "If you lack proper tools and training, buy a certified pack instead.",
  ),
  "bt-large-storage": M(
    "Large-scale storage supports mini-grids, commercial backup and utility grids. Systems are sized in kWh (energy) and kW (power), with energy management systems controlling charge and discharge. Containerised LiFePO4 systems include fire suppression, thermal management and monitoring.",
    "Rural mini-grids combine solar arrays, battery storage and diesel backup, providing reliable power to villages and businesses.",
    [
      ["kW vs kWh", "Power capacity vs energy capacity"],
      ["EMS", "Energy management system"],
      ["Mini-grid", "Small independent electricity network"],
    ],
    "Size storage for both energy needs and peak power demand.",
  ),
  "bt-capstone": M(
    "A battery system design includes requirements, chemistry selection with justification, sizing (energy, power, autonomy, DoD), charging method, BMS and protection, monitoring, safety plan and lifetime cost analysis. Clear numbers and assumptions make the design credible.",
    "A design for a clinic backup compares LiFePO4 and lead-acid over 10 years, showing LiFePO4 is cheaper per kWh delivered.",
    [
      ["Autonomy", "Backup duration without charging"],
      ["Lifetime cost", "Total cost over system life"],
      ["Design assumptions", "Stated inputs for calculations"],
    ],
    "Show calculations step by step so reviewers can verify them.",
  ),
};
