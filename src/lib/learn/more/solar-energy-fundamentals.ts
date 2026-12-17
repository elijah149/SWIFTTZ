import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "so-why": M(
    "Tanzania receives strong sunshine, typically 4.5–6 peak sun hours per day in most regions, making solar one of the most practical energy sources. Many rural households and businesses lack reliable grid power, and even grid-connected users face outages. Solar provides lighting, phone charging, refrigeration, water pumping, irrigation and business power with low running costs.",
    "Pay-as-you-go solar companies have brought solar home systems to millions of East African homes, paid in small mobile money instalments.",
    [
      ["Off-grid", "Not connected to the utility network"],
      ["Energy access", "Availability of reliable electricity"],
      ["PAYG", "Pay-as-you-go financing"],
    ],
    "Solar works best when combined with efficient appliances; saving energy is cheaper than generating it.",
  ),
  "so-sunlight": M(
    "Irradiance (W/m²) is solar power arriving on a surface; peak sun at the surface is about 1,000 W/m². Peak sun hours (PSH) convert a day's total energy into equivalent hours at 1,000 W/m². Tilt, orientation, clouds, dust and season affect energy. Near the equator, panels are tilted slightly (about 10–15°) mainly for self-cleaning.",
    "A site with 5 PSH means a 100 W panel produces roughly 500 Wh per day before losses.",
    [
      ["Irradiance", "Solar power per area, W/m²"],
      ["Peak sun hours", "Daily energy expressed as hours at 1,000 W/m²"],
      ["Insolation", "Solar energy received over time"],
    ],
    "Use the lowest-month PSH for sizing systems that must work all year.",
  ),
  "so-pv": M(
    "Photovoltaic cells are semiconductor PN junctions; photons free electrons that create current. Cells (about 0.5–0.6 V each) are connected in series to form panels (e.g. 36 cells for '12 V' panels, 60–72 for larger modules). Monocrystalline panels are more efficient; polycrystalline are cheaper; thin-film suits special uses. Temperature increases reduce voltage and output.",
    "On hot rooftops in Dar es Salaam, panels may run 25–30 °C above ambient, reducing output by around 10%.",
    [
      ["PV cell", "Device converting light to electricity"],
      ["Monocrystalline", "High-efficiency single-crystal silicon"],
      ["Temperature coefficient", "Output change per °C"],
    ],
    "Leave air gaps behind panels for cooling; cooler panels produce more.",
  ),
  "so-specs": M(
    "Panel datasheets list Pmax (rated power at STC), Vmp and Imp (voltage and current at maximum power), Voc (open-circuit voltage), Isc (short-circuit current), efficiency, temperature coefficients and dimensions. STC means 1,000 W/m², 25 °C cell temperature. Real output is usually lower. Use Voc for controller voltage limits and Isc for fuses and cables.",
    "A 200 W panel with Voc 24 V: three in series give 72 V Voc, which must stay below the MPPT controller's maximum input, considering cold-temperature rise.",
    [
      ["STC", "Standard test conditions"],
      ["Vmp / Imp", "Voltage and current at maximum power"],
      ["Voc / Isc", "Open-circuit voltage and short-circuit current"],
    ],
    "Check real panel labels match the datasheet; fake ratings are common.",
  ),
  "so-components": M(
    "Typical system components: PV panels, charge controller, battery bank, inverter (for AC loads), DC loads, mounting structure, cables, fuses and breakers, DC isolators, surge protection and monitoring. Each must be correctly rated and compatible. Weak components (undersized cables, poor batteries) limit the whole system.",
    "A solar home system with 200 W panels, 30 A MPPT, 200 Ah battery and 1 kW inverter powers lights, TV and a fridge.",
    [
      ["Charge controller", "Regulates battery charging"],
      ["Inverter", "Converts DC to AC"],
      ["Isolator", "Switch disconnecting circuits safely"],
    ],
    "Buy matching components from reputable suppliers rather than mixing unknown brands.",
  ),
  "so-grid-types": M(
    "Off-grid systems use batteries and run independently. Grid-tied systems feed solar into the grid or building loads without batteries (net metering depends on regulations). Hybrid systems combine solar, batteries and grid or generator, providing backup and savings. Choice depends on grid reliability, budget and needs.",
    "A clinic with unreliable grid power installs a hybrid system: solar charges batteries during the day, grid tops up when needed and batteries cover outages.",
    [
      ["Grid-tied", "Connected to utility grid"],
      ["Hybrid", "Combines solar, batteries and grid/generator"],
      ["Net metering", "Credit for exporting energy to the grid"],
    ],
    "Check TANESCO and EWURA rules before connecting systems to the grid.",
  ),
  "so-safety": M(
    "Solar hazards: DC arcs (harder to extinguish than AC), high string voltages, battery short circuits and hydrogen gas (lead-acid), working at heights, mains AC from inverters and fire from poor connections. Use correct fuses, DC-rated breakers and isolators, proper connectors (MC4), PPE and fall protection. Panels generate voltage whenever lit.",
    "An installer covers panels with an opaque sheet before connecting strings, reducing shock and arc risk.",
    [
      ["DC arc", "Sustained electrical discharge in DC circuits"],
      ["MC4 connector", "Standard solar connector"],
      ["Fall protection", "Equipment preventing falls from heights"],
    ],
    "Never disconnect MC4 connectors under load; open the DC isolator first.",
  ),
  "so-load": M(
    "Load assessment lists every appliance, its power (W), hours of use and quantity to calculate daily energy (Wh/day). Include standby loads, surge power for motors and fridges, and future growth. Accurate load assessment is the foundation of correct sizing; overestimating wastes money, underestimating causes outages.",
    "Four 10 W LEDs for 5 h (200 Wh), a 60 W TV for 4 h (240 Wh) and a fridge averaging 600 Wh total 1,040 Wh/day.",
    [
      ["Daily energy", "Total Wh used per day"],
      ["Surge power", "Short high power at motor start"],
      ["Duty cycle", "Fraction of time an appliance runs"],
    ],
    "Measure real appliance consumption with a plug-in energy meter when possible.",
  ),
  "so-controllers": M(
    "PWM controllers connect panels to batteries via switching, so panel voltage is pulled to battery voltage; they are cheap but less efficient with mismatched voltages. MPPT controllers track the panel's maximum power point and convert excess voltage into current, harvesting 10–30% more energy, especially in cool weather or with higher-voltage arrays.",
    "Upgrading from PWM to MPPT with two panels in series increases daily energy enough to run a fridge longer each evening.",
    [
      ["PWM controller", "Pulse-width modulation charge controller"],
      ["MPPT", "Maximum power point tracking"],
      ["Max PV input", "Highest panel voltage a controller accepts"],
    ],
    "Size the controller by current: array watts ÷ battery voltage × 1.25.",
  ),
  "so-batteries": M(
    "Solar batteries store energy for night and cloudy days. Lead-acid (flooded, AGM, gel) is cheaper upfront but limited to about 50% depth of discharge and fewer cycles. LiFePO4 offers 80–90% usable capacity, thousands of cycles, lighter weight and better efficiency, with higher initial cost but often lower lifetime cost.",
    "A 200 Ah 12 V lead-acid bank gives about 1.2 kWh usable at 50% DoD; a 100 Ah 12.8 V LiFePO4 gives about 1.15 kWh at 90% DoD.",
    [
      ["Depth of discharge", "Percentage of capacity used"],
      ["Cycle life", "Number of charge-discharge cycles"],
      ["LiFePO4", "Lithium iron phosphate battery"],
    ],
    "Battery capacity needed = daily Wh × autonomy days ÷ (voltage × DoD × efficiency).",
  ),
  "so-inverters": M(
    "Inverters convert battery DC to 230 V AC. Pure sine wave inverters power all appliances safely; modified sine wave units are cheaper but cause problems with motors, fridges and electronics. Size by continuous power (sum of simultaneous loads) and surge rating (motor starting). Inverter-chargers and hybrid inverters integrate grid charging and MPPT.",
    "A fridge with 150 W running power may need 600–900 W at startup, so a 1,000 W pure sine inverter is chosen.",
    [
      ["Pure sine wave", "Smooth AC output like grid power"],
      ["Surge rating", "Short-term peak power capacity"],
      ["Idle consumption", "Inverter's own power use"],
    ],
    "Switch off inverters when not needed; idle losses drain batteries overnight.",
  ),
  "so-sizing": M(
    "Array sizing: required panel watts = daily energy ÷ (PSH × system efficiency). System efficiency (often 0.6–0.75) accounts for temperature, dust, wiring, controller, battery and inverter losses. Round up to available panel sizes and check controller and battery compatibility.",
    "For 1,040 Wh/day, 5 PSH and 0.7 efficiency: 1,040 ÷ 3.5 ≈ 297 W, so two 160 W panels or one 330 W panel.",
    [
      ["System efficiency", "Overall fraction of energy delivered"],
      ["Derating", "Reducing ratings for real conditions"],
      ["Array", "Group of panels"],
    ],
    "Add 10–20% margin for future loads and panel ageing.",
  ),
  "so-series-parallel": M(
    "Panels in series add voltage (same current); in parallel add current (same voltage). Strings must stay within controller voltage limits, including cold-weather Voc rise. Use identical panels in a string. Parallel strings may need fuses. Batteries follow the same rules: series for voltage, parallel for capacity.",
    "Two 18 V Vmp panels in series feed a 24 V battery bank through an MPPT controller efficiently.",
    [
      ["String", "Panels connected in series"],
      ["Combiner box", "Enclosure joining strings with fuses"],
      ["Mismatch loss", "Loss from unequal panels"],
    ],
    "Never mix very different panels in one string; the weakest limits the whole string.",
  ),
  "so-cables": M(
    "DC cables must carry current with low voltage drop (aim for under 3%) and be UV-rated outdoors. Voltage drop ≈ 2 × L × I × resistivity ÷ area. Protection includes fuses near batteries, DC breakers between panels, controller and battery, and surge protection. Low-voltage systems need thick cables because currents are high.",
    "A 12 V system carrying 30 A over 5 m needs about 10–16 mm² cable to keep voltage drop low.",
    [
      ["Voltage drop", "Voltage lost along cables"],
      ["Cross-sectional area", "Cable size in mm²"],
      ["UV-rated cable", "Cable resistant to sunlight"],
    ],
    "Higher system voltage (24 V, 48 V) reduces current and cable size.",
  ),
  "so-mounting": M(
    "Panels should face true north in the southern hemisphere (most of Tanzania) or south if north of the equator, with modest tilt (10–15°) for cleaning by rain. Avoid shading: even partial shade on one cell can greatly reduce string output. Mounts must resist wind, corrosion and theft, with secure roof attachment.",
    "Moving panels away from a water tank shadow increases afternoon output by 25%.",
    [
      ["Orientation", "Direction panels face"],
      ["Tilt angle", "Angle from horizontal"],
      ["Bypass diode", "Diode reducing shading losses"],
    ],
    "Check shading at different times of day and year before installing.",
  ),
  "so-pumping": M(
    "Solar water pumping uses DC or AC pumps with controllers, often without batteries, storing water in tanks instead. Sizing uses daily water volume, total dynamic head (lift plus friction losses) and PSH. Surface pumps suit shallow sources; submersible pumps suit boreholes. Dry-run and level protection are essential.",
    "A farm pumps 10,000 litres daily from a 40 m borehole using a solar submersible pump and stores water in elevated tanks.",
    [
      ["Total dynamic head", "Total lift including friction losses"],
      ["Submersible pump", "Pump placed underwater"],
      ["Water storage", "Tanks used instead of batteries"],
    ],
    "Store water, not electricity, where possible; tanks are cheaper than batteries.",
  ),
  "so-install": M(
    "Installation steps: site survey, design, safety plan, mount structure, install panels, run cables, install protection, mount controller and inverter, connect batteries (with fuses, correct polarity), connect panels last via isolator, commission and test, label and train users. Follow manufacturer instructions and local standards.",
    "An installer connects the battery to the controller before the panels, as most controllers require, avoiding damage.",
    [
      ["Commissioning", "Testing after installation"],
      ["Site survey", "Assessment before design"],
      ["Labelling", "Marking components and circuits"],
    ],
    "Follow controller connection order: battery first, then panels, then loads.",
  ),
  "so-monitoring": M(
    "Monitoring tracks production, consumption, battery state and faults via controller displays, Bluetooth apps, Wi-Fi dongles or IoT dashboards. Data helps users manage energy, detect problems early and verify performance. Shunt-based battery monitors give accurate state-of-charge.",
    "A monitoring app shows falling daily production, prompting panel cleaning that restores output.",
    [
      ["State of charge", "Battery fullness percentage"],
      ["Shunt monitor", "Measures battery current accurately"],
      ["Data logging", "Recording performance over time"],
    ],
    "Check monitoring weekly to spot slow declines.",
  ),
  "so-maintenance": M(
    "Maintenance includes cleaning panels (dust reduces output), checking connections for tightness and corrosion, inspecting cables, checking battery voltage and water levels (flooded lead-acid), testing protection devices, trimming vegetation causing shade and reviewing monitoring data.",
    "Monthly panel cleaning during the dry season recovers up to 10–15% lost output in dusty areas.",
    [
      ["Soiling", "Dust and dirt on panels"],
      ["Terminal corrosion", "Oxidation at battery terminals"],
      ["Preventive maintenance", "Regular checks before failures"],
    ],
    "Clean panels early morning with water and a soft brush; avoid cold water on hot panels.",
  ),
  "so-troubleshooting": M(
    "Troubleshooting checks panels (Voc, Isc), connections, fuses, controller inputs/outputs and settings (battery type), battery health (voltage under load), inverter overloads and loads. Common issues: shading, dirty panels, loose connections, wrong controller settings, aged batteries and overloads.",
    "A system shuts down every evening. Measurements show battery voltage collapsing under load; the batteries are worn out.",
    [
      ["Fault isolation", "Finding which component is faulty"],
      ["Low-voltage disconnect", "Controller cutting loads at low battery"],
      ["Overload", "Load exceeding inverter or system capacity"],
    ],
    "Start at the panels and follow energy flow to the loads.",
  ),
  "so-economics": M(
    "Economics compare upfront cost with savings over time. Payback period = system cost ÷ annual savings. Consider battery replacement costs, maintenance, generator fuel avoided and grid tariffs. Financing options include PAYG, loans, SACCOs and leasing. Lifetime cost per kWh shows true value.",
    "A shop replaces a petrol generator using TSh 300,000 monthly fuel with a TSh 6 million solar system, paying back in under two years.",
    [
      ["Payback period", "Time to recover investment"],
      ["Lifetime cost", "Total cost over system life"],
      ["LCOE", "Levelised cost of energy"],
    ],
    "Include battery replacement in lifetime cost calculations.",
  ),
  "so-quality": M(
    "Quality issues include counterfeit panels with overstated ratings, fake batteries and cheap controllers. Look for certifications (IEC 61215, IEC 61730 for panels; Lighting Global/VeraSol for solar kits), reputable brands, warranties and TBS marks. Test panels with a meter in sunlight before installation.",
    "A buyer tests a '300 W' panel and finds Isc far lower than labelled, revealing a fake. Buying certified panels avoids losses.",
    [
      ["IEC 61215", "Panel quality certification"],
      ["VeraSol", "Quality assurance for solar products"],
      ["Warranty", "Manufacturer's guarantee"],
    ],
    "If the price is far below market, question the quality.",
  ),
  "so-productive": M(
    "Productive use of solar powers income-generating activities: milling, irrigation, refrigeration for fish or milk, barbershops, tailoring, phone charging businesses and ICT centres. Sizing must consider motor loads and working hours. Efficient DC appliances increase profitability.",
    "A women's group runs a solar-powered milk cooler, reducing spoilage and selling milk at better prices.",
    [
      ["Productive use", "Using energy to generate income"],
      ["DC appliance", "Appliance running directly on DC"],
      ["Load profile", "Energy use pattern over a day"],
    ],
    "Schedule heavy loads during sunny hours to reduce battery size.",
  ),
  "so-business": M(
    "Starting a solar business requires technical skills, supplier relationships, quality products, pricing, marketing, licensing (EWURA for electrical installations where applicable), customer service and after-sales support. Niches include installations, maintenance, solar pumping, productive use systems and component sales.",
    "A technician starts with small installations, builds referrals through quality work and grows into a company serving schools and clinics.",
    [
      ["After-sales service", "Support after purchase"],
      ["Licensing", "Legal permission to operate"],
      ["Niche", "Specialised market segment"],
    ],
    "Offer maintenance contracts; recurring income stabilises a business.",
  ),
  "so-capstone": M(
    "A complete system design includes load assessment, PSH data, array sizing, controller selection, battery sizing, inverter sizing, wiring diagram, protection, mounting plan, bill of materials, cost estimate, payback and maintenance plan. Present calculations clearly with assumptions.",
    "A team designs a solar system for a rural dispensary with vaccine fridge priority, three days autonomy and remote monitoring.",
    [
      ["Autonomy", "Days without sun the system can supply"],
      ["Bill of materials", "List of components and costs"],
      ["Design report", "Document presenting the design"],
    ],
    "State all assumptions (PSH, efficiency, DoD) so others can check your design.",
  ),
};
