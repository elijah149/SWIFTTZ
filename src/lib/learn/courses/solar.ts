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
  slug: "solar-energy-fundamentals",
  app: "solar",
  title: E("Solar Energy Fundamentals"),
  tagline: E(
    "Understand, size and install solar PV systems for Tanzanian homes, shops, schools and farms: sunlight, panels, controllers, batteries, inverters, load assessment, system sizing, wiring, safety, maintenance, troubleshooting and business, with a calculation lab in every lesson.",
  ),
  chapters: [
    chapter("Solar basics", "beginner", [
      L(
        "so-why",
        "Why solar energy in Tanzania",
        8,
        "Tanzania has excellent sunshine. Solar PV provides electricity for homes, businesses and farms, especially where the grid is unreliable or absent.",
        [
          TABLE(
            ["Use", "Example"],
            ["Home lighting & phone charging", "Solar home systems (SHS) 20–200 W"],
            ["Shops and kiosks", "Lights, fridge, TV, POS"],
            ["Schools & clinics", "Lights, computers, vaccine fridges"],
            ["Agriculture", "Solar water pumping, cold storage"],
            ["Telecom & IoT", "Towers, sensors, cameras"],
            ["Grid-tied/backup", "Reduce bills, keep power during outages"],
          ),
        ],
        {
          about: [
            "Most of Tanzania receives about 4.5–6 peak sun hours per day, among the best solar resources in the world.",
            "Solar reduces kerosene and diesel use, saving money and improving health (no smoke) and safety.",
            "Pay-as-you-go (PAYG) solar companies have made systems affordable through mobile money instalments.",
          ],
          steps: [
            "List energy needs at a site.",
            "Check grid availability and reliability.",
            "Estimate current energy costs (kerosene, diesel, TANESCO).",
            "Consider solar options.",
            "Plan a system assessment.",
          ],
          example:
            "A village shop replaces a diesel generator (TSh 15,000/day fuel) with a 600 W solar system; payback comes in under two years.",
          mistakes: [
            "Buying panels without assessing needs.",
            "Ignoring battery costs.",
            "Cheap low-quality components.",
          ],
          practice: [
            "Calculate your household's monthly energy spend.",
            "List appliances that could run on solar.",
            "Find peak sun hours for your region.",
          ],
        },
        [
          Q(
            "Typical peak sun hours in Tanzania?",
            ["4.5–6", "1–2", "10–12", "0.5"],
            0,
            "Strong resource.",
          ),
          Q(
            "PAYG solar allows…",
            [
              "Paying in instalments via mobile money",
              "Free electricity",
              "Grid connection",
              "Nothing",
            ],
            0,
            "Affordability.",
          ),
          Q(
            "Solar replaces kerosene to improve…",
            ["Health, safety and costs", "Nothing", "Noise", "Pollution increase"],
            0,
            "Benefits.",
          ),
        ],
        calcLab(
          "Compare diesel vs solar costs.",
          [
            {
              label: "Diesel TSh 15,000/day for 30 days (TSh)",
              answer: 450000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Diesel per year (TSh)", answer: 5475000, tol: 0, unit: "TSh" },
            {
              label: "Payback of TSh 8,000,000 solar system (years)",
              answer: 1.461,
              tol: 0.003,
              unit: "years",
            },
          ],
          "15,000 × 30; × 365; 8,000,000 ÷ 5,475,000.",
        ),
      ),
      L(
        "so-sunlight",
        "Sunlight, irradiance and peak sun hours",
        9,
        "Solar output depends on how much sunlight reaches the panel.",
        [
          UL(
            "Irradiance: power per area (W/m²); ~1000 W/m² at noon on a clear day.",
            "Peak sun hours (PSH): daily energy as equivalent hours at 1000 W/m².",
            "Insolation: kWh/m²/day (equals PSH).",
            "Clouds, dust and shading reduce output.",
            "Season and location matter.",
            "Data sources: PVGIS, NASA POWER, Global Solar Atlas.",
          ),
        ],
        {
          about: [
            "If a site receives 5.5 kWh/m²/day, that's 5.5 PSH: a 100 W panel produces about 100 × 5.5 = 550 Wh/day before losses.",
            "Near the equator (Tanzania), the sun is high year-round; panels can be tilted gently (10–15°) for self-cleaning by rain.",
            "Design for the worst month (often the rainy season) for systems that must work year-round.",
          ],
          steps: [
            "Find location data.",
            "Note monthly PSH.",
            "Identify worst month.",
            "Check shading at site.",
            "Use PSH in sizing.",
          ],
          example:
            "Global Solar Atlas shows Dodoma averages ~5.9 PSH but drops to ~5.0 in the rainy months; the installer designs for 5.0.",
          mistakes: [
            "Using best-month data.",
            "Ignoring shading from trees/buildings.",
            "Flat panels collecting dust.",
          ],
          practice: [
            "Look up PSH for your town.",
            "Calculate daily output for 300 W panels.",
            "Assess shading at a roof.",
          ],
        },
        [
          Q(
            "Peak sun hours mean…",
            ["Equivalent hours at 1000 W/m²", "Hours of daylight", "Hours of heat", "Night hours"],
            0,
            "Energy measure.",
          ),
          Q(
            "Design for…",
            ["The worst month", "The best month", "Average only always", "Night"],
            0,
            "Reliability.",
          ),
          Q(
            "Tilt near the equator?",
            ["~10–15° for self-cleaning", "90° vertical", "Exactly flat", "Upside down"],
            0,
            "Rain cleaning.",
          ),
        ],
        calcLab(
          "Panel daily energy (before losses).",
          [
            { label: "100 W × 5.5 PSH (Wh)", answer: 550, tol: 0, unit: "Wh" },
            { label: "300 W × 5.0 PSH (Wh)", answer: 1500, tol: 0, unit: "Wh" },
            {
              label: "With 25% system losses: 300 W × 5.0 PSH (Wh)",
              answer: 1125,
              tol: 0,
              unit: "Wh",
            },
          ],
          "P × PSH; × 0.75.",
        ),
      ),
      L(
        "so-pv",
        "How PV cells and panels work",
        9,
        "Solar cells convert light into electricity using the photovoltaic effect in semiconductor PN junctions.",
        [
          TABLE(
            ["Type", "Efficiency", "Notes"],
            ["Monocrystalline", "19–23%", "Most common now; black cells"],
            ["Polycrystalline", "15–18%", "Blue cells; cheaper, older"],
            ["Thin film", "10–13%", "Flexible, less efficient"],
            ["Bifacial mono", "+5–15% yield", "Captures reflected light"],
            ["Half-cut cells", "Better shade tolerance", "Common in modern panels"],
          ),
        ],
        {
          about: [
            'Each silicon cell gives about 0.5–0.6 V. Panels connect cells in series: 36 cells (~18 V) for "12 V" panels, 60/72 cells for larger panels (30–40 V).',
            "Output current depends on light intensity; voltage depends mainly on number of cells and temperature.",
            "Bypass diodes in the junction box reduce losses when part of a panel is shaded.",
          ],
          steps: [
            "Identify panel type.",
            "Count cells.",
            "Read label.",
            "Check junction box and bypass diodes.",
            "Choose panels for your system voltage.",
          ],
          example:
            "A 72-cell 400 W mono panel has Vmp ~41 V, suitable for MPPT controllers charging a 24 V battery bank.",
          mistakes: [
            "Assuming panel voltage equals battery voltage.",
            "Buying uncertified panels.",
            "Ignoring cell count.",
          ],
          practice: [
            "Compare mono and poly panel specs.",
            "Calculate Voc of 36 and 72 cells.",
            "Inspect a junction box.",
          ],
        },
        [
          Q(
            "Most common panel type today?",
            ["Monocrystalline", "Thin film", "Amorphous only", "Paper"],
            0,
            "Efficiency.",
          ),
          Q(
            'A "12 V" panel typically has…',
            ["36 cells (~18 V Vmp)", "12 cells", "100 cells", "1 cell"],
            0,
            "Charging headroom.",
          ),
          Q(
            "Bypass diodes help with…",
            ["Partial shading", "Night charging", "Theft", "Colour"],
            0,
            "Shade tolerance.",
          ),
        ],
        calcLab(
          "Cell and panel voltages (0.6 V Voc per cell, 0.5 V at MPP).",
          [
            { label: "Voc of 36 cells (V)", answer: 21.6, tol: 0, unit: "V" },
            { label: "Vmp of 72 cells (V)", answer: 36, tol: 0, unit: "V" },
            {
              label: "Panel efficiency: 400 W on 1.95 m² at 1000 W/m² (%)",
              answer: 20.51,
              tol: 0.003,
              unit: "%",
            },
          ],
          "36 × 0.6; 72 × 0.5; 400/(1950).",
        ),
      ),
      L(
        "so-specs",
        "Reading panel specifications",
        9,
        "Panel datasheets and labels tell you how to use them safely and effectively.",
        [
          TABLE(
            ["Spec", "Meaning", "Example (400 W)"],
            ["Pmax", "Maximum power at STC", "400 W"],
            ["Vmp / Imp", "Voltage/current at max power", "41.2 V / 9.71 A"],
            ["Voc", "Open-circuit voltage", "49.5 V"],
            ["Isc", "Short-circuit current", "10.3 A"],
            ["Temp. coeff. Pmax", "Power change per °C", "−0.35 %/°C"],
            ["STC", "Standard Test Conditions", "1000 W/m², 25 °C cell"],
          ),
        ],
        {
          about: [
            "Panels get hot (cells 50–65 °C in sun). Power drops: at 60 °C, a −0.35%/°C panel loses ~12% vs STC.",
            "Voc increases in cold conditions; in Tanzania highlands (cool mornings) check controller max input voltage with margin.",
            "NOCT/NMOT ratings are more realistic than STC for field output.",
          ],
          steps: [
            "Read Pmax, Vmp, Imp.",
            "Read Voc, Isc.",
            "Check temperature coefficients.",
            "Calculate real-world output.",
            "Match to controller limits.",
          ],
          example:
            "Two 400 W panels in series have Voc 99 V; a controller rated 100 V max is too close. The installer chooses a 150 V controller.",
          mistakes: [
            "Exceeding controller voltage.",
            "Ignoring temperature losses.",
            "Using Pmax as daily guarantee.",
          ],
          practice: [
            "Read a panel label fully.",
            "Calculate hot-weather output.",
            "Check series Voc against a controller.",
          ],
        },
        [
          Q("STC cell temperature?", ["25 °C", "60 °C", "0 °C", "100 °C"], 0, "Standard."),
          Q(
            "Hot panels produce…",
            ["Less power", "More power", "Same power", "No power"],
            0,
            "Temperature coefficient.",
          ),
          Q(
            "Controller max input must exceed…",
            ["Series Voc (with margin)", "Vmp only", "Isc", "Battery voltage only"],
            0,
            "Safety.",
          ),
        ],
        calcLab(
          "Temperature effects (−0.35%/°C).",
          [
            { label: "Cell at 60 °C: rise above 25 °C (°C)", answer: 35, tol: 0, unit: "°C" },
            { label: "Power loss (%)", answer: 12.25, tol: 0.003, unit: "%" },
            { label: "400 W panel output at 60 °C (W)", answer: 351, tol: 0.003, unit: "W" },
          ],
          "60 − 25; 35 × 0.35; 400 × (1 − 0.1225).",
        ),
      ),
      L(
        "so-components",
        "Components of a solar system",
        9,
        "Off-grid systems combine several components that must work together.",
        [
          TABLE(
            ["Component", "Function"],
            ["PV panels", "Generate DC power"],
            ["Charge controller (PWM/MPPT)", "Charge battery safely"],
            ["Battery bank", "Store energy for night/cloudy days"],
            ["Inverter", "Convert DC to AC for appliances"],
            ["Protection (fuses, breakers, SPD)", "Prevent fires and damage"],
            ["Cables & connectors (MC4)", "Carry power with low loss"],
            ["Mounting structure", "Hold panels securely at the right angle"],
            ["Monitoring", "Track production and battery health"],
          ),
        ],
        {
          about: [
            "DC loads (LED lights, DC fridges, phone charging) can run directly from the battery/controller, avoiding inverter losses.",
            "System voltage choices: 12 V for small systems (<500 W), 24 V for medium, 48 V for larger systems (lower current, thinner cables).",
            "All-in-one inverter-chargers combine MPPT, inverter and grid/generator charger.",
          ],
          steps: [
            "List components.",
            "Choose system voltage.",
            "Choose DC or AC loads.",
            "Select protection.",
            "Plan layout.",
          ],
          example:
            "A clinic uses a 48 V system with an all-in-one inverter-charger; cables are thinner and the system scales easily.",
          mistakes: [
            "12 V for large systems (high currents).",
            "Missing protection.",
            "Mismatched components.",
          ],
          practice: [
            "Draw a block diagram of an off-grid system.",
            "Choose system voltage for 3 sizes.",
            "List protection devices needed.",
          ],
        },
        [
          Q(
            "Device that converts DC to AC?",
            ["Inverter", "Charge controller", "Fuse", "Panel"],
            0,
            "Inversion.",
          ),
          Q(
            "Higher system voltage gives…",
            ["Lower current and thinner cables", "Higher current", "More losses", "Nothing"],
            0,
            "P = VI.",
          ),
          Q("DC loads avoid…", ["Inverter losses", "Battery", "Panels", "Fuses"], 0, "Efficiency."),
        ],
        calcLab(
          "System voltage and current (1,200 W load).",
          [
            { label: "Current at 12 V (A)", answer: 100, tol: 0, unit: "A" },
            { label: "Current at 24 V (A)", answer: 50, tol: 0, unit: "A" },
            { label: "Current at 48 V (A)", answer: 25, tol: 0, unit: "A" },
          ],
          "1200/12; /24; /48.",
        ),
      ),
      L(
        "so-grid-types",
        "Off-grid, grid-tied and hybrid systems",
        8,
        "Different system types suit different needs and grid conditions.",
        [
          TABLE(
            ["Type", "Battery", "Grid", "Best for"],
            ["Off-grid", "Yes", "No", "Rural homes, remote sites"],
            ["Grid-tied", "No", "Yes", "Reducing bills where grid is reliable and export allowed"],
            ["Hybrid", "Yes", "Yes", "Backup during outages + savings"],
            ["Solar pumping", "Usually no", "No", "Water pumping during the day"],
          ),
        ],
        {
          about: [
            "Grid-tied inverters shut down during outages (anti-islanding) for safety; they don't provide backup without batteries.",
            "Hybrid systems are popular in towns with frequent TANESCO outages: solar during the day, batteries at night, grid as backup.",
            "Grid export rules and net metering availability vary; check current regulations and utility requirements.",
          ],
          steps: [
            "Assess grid reliability.",
            "Decide backup needs.",
            "Choose system type.",
            "Check regulations.",
            "Size accordingly.",
          ],
          example:
            "A Dar es Salaam office with frequent outages installs a 5 kW hybrid system; computers and internet stay on during outages, and daytime grid bills fall by 40%.",
          mistakes: [
            "Expecting grid-tied systems to work in outages.",
            "Ignoring regulations.",
            "Oversized batteries without need.",
          ],
          practice: [
            "Choose system types for 3 sites.",
            "Explain anti-islanding.",
            "Estimate savings for a hybrid system.",
          ],
        },
        [
          Q(
            "Grid-tied inverters during outages…",
            ["Shut down for safety", "Keep powering the house", "Charge batteries", "Explode"],
            0,
            "Anti-islanding.",
          ),
          Q(
            "Best for frequent outages + savings?",
            ["Hybrid", "Grid-tied only", "No system", "Pumping"],
            0,
            "Backup.",
          ),
          Q(
            "Solar pumping often uses…",
            ["No battery (pump in daytime)", "Huge batteries", "Grid only", "Diesel"],
            0,
            "Water storage.",
          ),
        ],
        matchLab(
          "Choose the system type.",
          ["Off-grid", "Hybrid", "Grid-tied"],
          [
            ["Village home 20 km from the grid", "Off-grid"],
            ["Office with frequent outages", "Hybrid"],
            ["Factory with reliable grid wanting lower bills", "Grid-tied"],
            ["Remote telecom tower", "Off-grid"],
            ["Hospital needing backup and savings", "Hybrid"],
            ["Daytime-only load with stable grid", "Grid-tied"],
          ],
          "Grid availability and backup needs decide.",
        ),
      ),
      L(
        "so-safety",
        "Solar safety basics",
        9,
        "Solar systems involve DC high currents, high voltages and rooftop work. Safety first.",
        [
          UL(
            "Panels produce voltage whenever light hits them; cover them or disconnect before work.",
            "DC arcs don't self-extinguish like AC; use DC-rated breakers/isolators.",
            "Battery short circuits can cause fires; fuse near the battery.",
            "Work at height safely (ladders, harness).",
            "Proper earthing and surge protection (lightning).",
            "AC side and grid connections by qualified electricians.",
          ),
        ],
        {
          about: [
            "Series strings of panels can exceed 300–600 V DC: lethal. Treat DC strings with the same respect as mains.",
            "Use correct MC4 connectors (same brand pairs), proper crimping and UV-resistant solar cable.",
            "Lithium batteries need BMS; lead-acid batteries release hydrogen when charging: ventilate.",
          ],
          steps: [
            "Plan safe work.",
            "Isolate sources.",
            "Use PPE.",
            "Verify with meter.",
            "Follow standards and manufacturer instructions.",
          ],
          example:
            "An installer covers panels with a tarp and opens the DC isolator before rewiring a controller, avoiding arcing and shock.",
          mistakes: [
            "AC breakers on DC circuits.",
            "No battery fuse.",
            "Rooftop work without safety gear.",
          ],
          practice: [
            "Write a solar safety checklist.",
            "Identify DC-rated protection devices.",
            "Plan safe rooftop access.",
          ],
        },
        [
          Q(
            "Panels produce voltage…",
            ["Whenever exposed to light", "Only when connected", "Only at noon", "Never"],
            0,
            "Always live in light.",
          ),
          Q(
            "DC circuits need…",
            ["DC-rated breakers/isolators", "Any AC breaker", "No protection", "Tape"],
            0,
            "Arc behaviour.",
          ),
          Q(
            "Lead-acid charging rooms need…",
            ["Ventilation (hydrogen)", "Sealing", "Heating", "Nothing"],
            0,
            "Gas.",
          ),
        ],
        orderLab(
          "Order the safe isolation before working on a controller.",
          [
            "Switch off AC loads/inverter output",
            "Open the PV (DC) isolator or cover panels",
            "Disconnect the battery fuse/breaker",
            "Verify zero voltage with a meter",
            "Perform the work",
            "Reconnect in the manufacturer's order",
          ],
          "Isolate all sources, verify, then work.",
        ),
      ),
      L(
        "so-load",
        "Load assessment",
        10,
        "Sizing starts with knowing how much energy you need per day.",
        [
          TABLE(
            ["Appliance", "Power (W)", "Hours/day", "Wh/day"],
            ["4 LED bulbs", "4 × 9", "5", "180"],
            ['TV (LED 32")', "45", "4", "180"],
            ["Phone charging (3)", "3 × 10", "2", "60"],
            ["DC fridge", "60 (avg duty)", "24", "~480 (check label kWh/day)"],
            ["Fan", "40", "6", "240"],
            ["Total", "", "", "~1,140"],
          ),
        ],
        {
          about: [
            "Use actual appliance ratings (labels) or measure with a plug-in energy meter. Fridges: use kWh/year or kWh/day labels, not peak power.",
            "Peak load (W) determines inverter size; daily energy (Wh) determines panels and battery.",
            "Efficiency first: replace inefficient appliances (incandescent bulbs, old fridges) before buying more solar.",
          ],
          steps: [
            "List appliances.",
            "Find power ratings.",
            "Estimate hours/day.",
            "Calculate Wh/day.",
            "Find peak simultaneous load.",
          ],
          example:
            "A shop's assessment shows an old fridge uses 2.2 kWh/day. Replacing it with an efficient DC fridge (0.5 kWh/day) cuts the required system size by 60%.",
          mistakes: [
            "Guessing hours.",
            "Using fridge peak power × 24 h.",
            "Forgetting standby loads.",
          ],
          practice: [
            "Do a load assessment for your home.",
            "Find your fridge's kWh/year.",
            "Identify one efficiency upgrade.",
          ],
        },
        [
          Q(
            "Daily energy determines…",
            ["Panel and battery size", "Inverter only", "Cable colour", "Nothing"],
            0,
            "Wh/day.",
          ),
          Q(
            "Peak simultaneous load determines…",
            ["Inverter size", "Panel tilt", "Battery chemistry", "Nothing"],
            0,
            "W.",
          ),
          Q(
            "Cheapest way to reduce system size?",
            ["Efficient appliances", "Bigger panels", "More batteries", "Thicker cables"],
            0,
            "Efficiency first.",
          ),
        ],
        calcLab(
          "Load assessment.",
          [
            { label: "4 bulbs × 9 W × 5 h (Wh)", answer: 180, tol: 0, unit: "Wh" },
            { label: "Fridge rated 180 kWh/year: Wh/day", answer: 493.2, tol: 0.003, unit: "Wh" },
            {
              label: "Total: bulbs 180 + TV 180 + phones 60 + fridge 493.2 + fan 240 (Wh)",
              answer: 1153.2,
              tol: 0.003,
              unit: "Wh",
            },
          ],
          "4×9×5; 180,000/365; sum.",
        ),
      ),
    ]),
    chapter("System design", "intermediate", [
      L(
        "so-controllers",
        "Charge controllers: PWM vs MPPT",
        10,
        "Charge controllers regulate battery charging and protect against overcharge and over-discharge.",
        [
          TABLE(
            ["", "PWM", "MPPT"],
            ["Efficiency", "Lower (panel pulled to battery voltage)", "Higher (+15–30% energy)"],
            [
              "Panel voltage",
              "Must match battery (36-cell for 12 V)",
              "Can be much higher than battery",
            ],
            ["Cost", "Cheaper", "More expensive"],
            ["Best for", "Small systems < 200 W", "Larger systems, long cable runs"],
          ),
        ],
        {
          about: [
            "PWM forces the panel to operate near battery voltage (e.g. 13 V), wasting the panel's higher-voltage power; MPPT converts excess voltage into extra current.",
            "Controller sizing: current rating ≥ (array power ÷ battery voltage) × 1.25 for MPPT; for PWM ≥ Isc × 1.25.",
            "Set battery type and charging voltages correctly (lead-acid flooded/AGM/gel, LiFePO4).",
          ],
          steps: [
            "Choose PWM or MPPT.",
            "Calculate current rating.",
            "Check max PV input voltage.",
            "Set battery type.",
            "Install with fuses.",
          ],
          example:
            "Upgrading a 300 W system from PWM to MPPT increases daily energy by about 25% because the 36 V panels no longer operate at 13 V.",
          mistakes: [
            "High-voltage panels on PWM controllers.",
            "Undersized controllers.",
            "Wrong battery settings.",
          ],
          practice: [
            "Size controllers for 3 systems.",
            "Compare PWM vs MPPT energy.",
            "Read a controller manual's settings.",
          ],
        },
        [
          Q(
            "MPPT advantage?",
            [
              "Extracts more energy by converting excess voltage",
              "Cheaper always",
              "No settings",
              "Works without panels",
            ],
            0,
            "Efficiency.",
          ),
          Q(
            "Using a 72-cell panel on a 12 V PWM controller…",
            ["Wastes much of the panel's power", "Is ideal", "Doubles output", "Is required"],
            0,
            "Mismatch.",
          ),
          Q(
            "MPPT current rating formula?",
            ["(Array W ÷ battery V) × 1.25", "Voc × Isc", "Battery Ah ÷ 10", "Panel count"],
            0,
            "Sizing.",
          ),
        ],
        calcLab(
          "Controller sizing.",
          [
            {
              label: "MPPT for 800 W array on 24 V battery: min current (A)",
              answer: 41.67,
              tol: 0.003,
              unit: "A",
            },
            {
              label: "PWM for panels with total Isc 11 A: min rating (A)",
              answer: 13.75,
              tol: 0,
              unit: "A",
            },
            {
              label: "Energy gain: PWM 1,200 Wh/day, MPPT +25% (Wh)",
              answer: 1500,
              tol: 0,
              unit: "Wh",
            },
          ],
          "800/24 × 1.25; 11 × 1.25; 1200 × 1.25.",
        ),
      ),
      L(
        "so-batteries",
        "Batteries for solar systems",
        10,
        "Batteries store energy for nights and cloudy days; they're often the most expensive long-term component.",
        [
          TABLE(
            ["Type", "Usable DoD", "Cycle life", "Notes"],
            ["Flooded lead-acid", "~50%", "500–1,200", "Cheap, needs maintenance, ventilation"],
            ["AGM/Gel", "~50%", "500–1,500", "Sealed, lower maintenance"],
            ["LiFePO4", "80–90%", "3,000–6,000+", "Higher upfront cost, lighter, long life"],
            ["Car batteries", "Not suitable", "Short", "Designed for starting, not deep cycling"],
          ),
        ],
        {
          about: [
            "Battery capacity (Ah) × voltage = energy (Wh). Usable energy = Wh × DoD × efficiency.",
            "Days of autonomy: 1–2 days for homes, 3+ days for critical loads (clinics, telecom).",
            "LiFePO4 often has the lowest cost per usable kWh over its lifetime despite higher upfront cost.",
          ],
          steps: [
            "Calculate daily Wh.",
            "Choose autonomy days.",
            "Choose chemistry and DoD.",
            "Calculate required Ah.",
            "Configure series/parallel.",
          ],
          example:
            "For 1,200 Wh/day and 2 days autonomy at 24 V with LiFePO4 (85% DoD): 1,200 × 2 ÷ (24 × 0.85) ≈ 118 Ah; a 24 V 120 Ah battery fits.",
          mistakes: [
            "Car batteries for solar.",
            "Deep discharging lead-acid.",
            "Ignoring temperature effects.",
          ],
          practice: [
            "Size batteries for your load assessment.",
            "Compare lifetime cost of lead-acid vs LiFePO4.",
            "Plan series/parallel configuration.",
          ],
        },
        [
          Q(
            "Lead-acid usable DoD for long life?",
            ["~50%", "100%", "10%", "90%"],
            0,
            "Depth of discharge.",
          ),
          Q(
            "Car batteries for solar are…",
            ["Unsuitable (starting batteries)", "Best", "Required", "Free"],
            0,
            "Not deep cycle.",
          ),
          Q("LiFePO4 cycle life?", ["3,000–6,000+", "100", "50", "500 only"], 0, "Long life."),
        ],
        calcLab(
          "Battery sizing (1,200 Wh/day, 2 days autonomy).",
          [
            { label: "Lead-acid 12 V at 50% DoD: Ah", answer: 400, tol: 0, unit: "Ah" },
            { label: "LiFePO4 24 V at 85% DoD: Ah", answer: 117.6, tol: 0.003, unit: "Ah" },
            {
              label: "12 V 200 Ah lead-acid batteries needed for 400 Ah",
              answer: 2,
              tol: 0,
              unit: "batteries",
            },
          ],
          "2400/(12 × 0.5); 2400/(24 × 0.85); 400/200 in parallel.",
        ),
      ),
      L(
        "so-inverters",
        "Inverters",
        9,
        "Inverters convert battery DC to AC for household appliances.",
        [
          TABLE(
            ["Type", "Notes"],
            ["Pure sine wave", "Clean AC; safe for all appliances (recommended)"],
            ["Modified sine wave", "Cheaper; problems with motors, fridges, some chargers"],
            ["Inverter-charger / all-in-one", "Inverter + MPPT + grid charger"],
            ["Grid-tie inverter", "Feeds grid; no backup alone"],
            ["Micro-inverters", "One per panel (mainly grid-tied)"],
          ),
        ],
        {
          about: [
            "Size for peak continuous load plus surge (motors, fridges start at 3–7× running power).",
            "Inverter efficiency (~90–95%) and idle consumption (10–50 W) matter for small systems; switch off when unused or use power-saving mode.",
            "Input voltage must match battery bank (12/24/48 V).",
          ],
          steps: [
            "Find peak load.",
            "Add surge requirements.",
            "Choose pure sine.",
            "Match battery voltage.",
            "Check efficiency and idle draw.",
          ],
          example:
            "A shop with a 150 W fridge (surge ~900 W), lights and TV selects a 1,500 W pure sine inverter on 24 V to handle the fridge starting.",
          mistakes: [
            "Undersized for motor surge.",
            "Modified sine for fridges.",
            "Ignoring idle consumption.",
          ],
          practice: [
            "Size an inverter for your loads.",
            "Calculate idle energy per day.",
            "Compare pure vs modified sine prices.",
          ],
        },
        [
          Q(
            "Recommended inverter type?",
            ["Pure sine wave", "Modified sine", "Square wave", "None"],
            0,
            "Compatibility.",
          ),
          Q(
            "Fridges and pumps have…",
            ["High starting surge", "No surge", "Negative power", "Zero power"],
            0,
            "Motors.",
          ),
          Q(
            "Inverter idle draw of 30 W uses per day…",
            ["720 Wh", "30 Wh", "3 Wh", "7.2 kWh"],
            0,
            "30 × 24.",
          ),
        ],
        calcLab(
          "Inverter sizing.",
          [
            {
              label: "Running load: fridge 150 + TV 60 + lights 40 + fan 50 (W)",
              answer: 300,
              tol: 0,
              unit: "W",
            },
            { label: "Fridge surge 6× running (W)", answer: 900, tol: 0, unit: "W" },
            {
              label: "Peak with others running during surge: 900 + 150 (W)",
              answer: 1050,
              tol: 0,
              unit: "W",
            },
          ],
          "Sum; 150 × 6; surge + other loads.",
        ),
      ),
      L(
        "so-sizing",
        "Sizing the PV array",
        10,
        "Array size must produce enough energy in the worst month, including all losses.",
        [
          UL(
            "Daily energy need (Wh/day) from load assessment.",
            "Divide by battery and inverter efficiency.",
            "Divide by worst-month PSH.",
            "Divide by system derating (~0.75–0.8 for temperature, dust, cables).",
            "Round up to whole panels.",
            "Check controller limits.",
          ),
        ],
        {
          about: [
            "Array W = Wh/day ÷ (PSH × derate × battery efficiency). Example: 1,200 ÷ (5 × 0.77 × 0.9) ≈ 346 W → choose 2 × 200 W or 1 × 400 W.",
            "Extra margin helps recovery after cloudy days and accounts for battery ageing.",
            "Roof space and budget may limit array size; efficiency upgrades reduce needs.",
          ],
          steps: [
            "Get Wh/day.",
            "Choose PSH.",
            "Apply losses.",
            "Compute array W.",
            "Select panels.",
          ],
          example:
            "A school needs 3 kWh/day; with 5 PSH and 0.7 overall factor, the array needs 857 W: they install 3 × 330 W = 990 W.",
          mistakes: ["Ignoring losses.", "Best-month PSH.", "No margin."],
          practice: [
            "Size an array for 1.5 kWh/day.",
            "Compare with roof space.",
            "Choose panel combination.",
          ],
        },
        [
          Q(
            "Array size formula?",
            ["Wh/day ÷ (PSH × losses factor)", "Wh × PSH", "Battery Ah × V", "Inverter W"],
            0,
            "Energy balance.",
          ),
          Q("Typical derate factor?", ["~0.75–0.8", "1.5", "0.1", "2"], 0, "Losses."),
          Q(
            "Extra margin helps…",
            ["Recovery after cloudy days", "Increase losses", "Nothing", "Reduce output"],
            0,
            "Robustness.",
          ),
        ],
        calcLab(
          "PV array sizing.",
          [
            {
              label: "1,200 Wh/day, 5 PSH, derate 0.77, battery eff 0.9 → array W",
              answer: 346.3,
              tol: 0.003,
              unit: "W",
            },
            {
              label: "3,000 Wh/day, 5 PSH, overall factor 0.7 → array W",
              answer: 857.1,
              tol: 0.003,
              unit: "W",
            },
            {
              label: "Number of 330 W panels for 857 W (round up)",
              answer: 3,
              tol: 0,
              unit: "panels",
            },
          ],
          "1200/(5 × 0.77 × 0.9); 3000/(5 × 0.7); ceil(857/330).",
        ),
      ),
      L(
        "so-series-parallel",
        "Series and parallel connections",
        9,
        "Panels and batteries are combined in series and parallel to reach the right voltage and capacity.",
        [
          TABLE(
            ["Connection", "Voltage", "Current"],
            ["Series (+ to −)", "Adds", "Same"],
            ["Parallel (+ to +)", "Same", "Adds"],
            ["Series-parallel", "Combination", "Combination"],
          ),
        ],
        {
          about: [
            "MPPT strings: total Voc (cold) must stay below controller max; total Vmp should be well above battery voltage (e.g. ≥ battery V + 5 V).",
            "Batteries in series must be identical (same model, age, charge). Parallel strings need equal cable lengths for balanced current.",
            "Fuse each parallel string when 3 or more strings are connected.",
          ],
          steps: [
            "Determine target voltage.",
            "Calculate series count.",
            "Calculate parallel strings.",
            "Check limits.",
            "Plan fusing and cable lengths.",
          ],
          example:
            "For a 24 V LiFePO4 bank with 12.8 V 100 Ah batteries, two in series make 25.6 V; two such strings in parallel give 200 Ah.",
          mistakes: [
            "Mixing old and new batteries.",
            "Exceeding controller voltage.",
            "Unequal cable lengths in parallel banks.",
          ],
          practice: [
            "Design a 48 V bank from 12 V batteries.",
            "Check a 3-panel string against a 100 V controller.",
            "Draw wiring for 2S2P.",
          ],
        },
        [
          Q(
            "Series connection adds…",
            ["Voltage", "Current", "Nothing", "Resistance only"],
            0,
            "V adds.",
          ),
          Q(
            "Parallel connection adds…",
            ["Current/capacity", "Voltage", "Nothing", "Frequency"],
            0,
            "I adds.",
          ),
          Q(
            "Batteries in series must be…",
            ["Identical and equally charged", "Different ages", "Different types", "Random"],
            0,
            "Balance.",
          ),
        ],
        calcLab(
          "Configuration design.",
          [
            { label: "12 V batteries in series for 48 V", answer: 4, tol: 0, unit: "batteries" },
            {
              label: "3 panels in series, Voc 49.5 V each: total Voc (V)",
              answer: 148.5,
              tol: 0,
              unit: "V",
            },
            {
              label: "2 strings of 100 Ah in parallel: capacity (Ah)",
              answer: 200,
              tol: 0,
              unit: "Ah",
            },
          ],
          "48/12; 3 × 49.5; 2 × 100.",
        ),
      ),
      L(
        "so-cables",
        "Cables, protection and voltage drop",
        10,
        "Correct cables and protection keep systems efficient and safe.",
        [
          UL(
            "Solar DC cable (UV-resistant, double insulated), sizes 4–6 mm² typical.",
            "Voltage drop target: <3% on DC runs.",
            "Fuses/breakers: PV strings, battery, inverter, loads.",
            "Battery fuse close to positive terminal.",
            "Surge protection devices (SPD) for lightning-prone areas.",
            "Proper earthing of frames and equipment.",
          ),
        ],
        {
          about: [
            "Voltage drop: Vdrop = 2 × L × I × ρ ÷ A (L one-way length in m, A in mm², ρ copper ≈ 0.0175 Ω·mm²/m).",
            "Low-voltage systems (12 V) need thick cables: 1 V drop is 8% at 12 V but only 2% at 48 V.",
            "Battery cables carry the highest current (inverter supply); use 16–50 mm² depending on power.",
          ],
          steps: [
            "Find current and length.",
            "Calculate cable size for <3% drop.",
            "Choose fuses.",
            "Add SPDs.",
            "Earth the system.",
          ],
          example:
            "A 12 V 600 W inverter draws 50 A; with 2 m battery cables, 16 mm² keeps drop around 0.2 V; 4 mm² would drop 0.9 V and overheat.",
          mistakes: [
            "Thin cables on battery-inverter links.",
            "No battery fuse.",
            "No earthing/SPD.",
          ],
          practice: [
            "Calculate voltage drop for a cable.",
            "Choose battery cable size for 1 kW at 24 V.",
            "List protection devices with ratings.",
          ],
        },
        [
          Q("Target DC voltage drop?", ["<3%", "<30%", "50%", "Doesn't matter"], 0, "Efficiency."),
          Q(
            "Battery fuse location?",
            ["Close to the battery positive", "At the panels", "On the inverter output", "Nowhere"],
            0,
            "Protect cable.",
          ),
          Q(
            "Highest-current cables in a system are usually…",
            ["Battery to inverter", "Panel to panel", "LED lights", "Signal wires"],
            0,
            "Power.",
          ),
        ],
        calcLab(
          "Voltage drop (copper ρ = 0.0175 Ω·mm²/m).",
          [
            { label: "10 A, 10 m one-way, 4 mm²: drop (V)", answer: 0.875, tol: 0.003, unit: "V" },
            { label: "As % of 24 V", answer: 3.646, tol: 0.003, unit: "%" },
            { label: "Same with 6 mm² (V)", answer: 0.5833, tol: 0.003, unit: "V" },
          ],
          "2 × 10 × 10 × 0.0175/4; /24; ×4/6.",
        ),
      ),
      L(
        "so-mounting",
        "Mounting, orientation and shading",
        8,
        "Correct mounting maximises output and keeps panels safe in wind.",
        [
          UL(
            "Tanzania (south of equator): face panels roughly north, tilt 10–15°.",
            "Avoid shading from trees, tanks, buildings, other panels.",
            "Use corrosion-resistant mounts (aluminium/galvanised).",
            "Secure against strong winds.",
            "Allow airflow behind panels for cooling.",
            "Ensure safe access for cleaning.",
          ),
        ],
        {
          about: [
            "Even small shading (a pole shadow) can reduce string output significantly; half-cut panels and optimizers help.",
            "Ground mounts are easier to clean and maintain; roof mounts save space but need structural checks.",
            "Coastal areas (Dar, Tanga, Zanzibar) need corrosion-resistant hardware.",
          ],
          steps: [
            "Assess orientation.",
            "Check shading through the day.",
            "Choose mount type.",
            "Install securely.",
            "Ensure cleaning access.",
          ],
          example:
            "Moving panels 2 m away from a water tank's afternoon shadow increases daily output by 18%.",
          mistakes: [
            "Facing panels south (in southern hemisphere).",
            "Ignoring afternoon shade.",
            "Cheap rusting mounts near the coast.",
          ],
          practice: [
            "Do a shade check at 9 am, 12 pm, 3 pm.",
            "Choose tilt for your location.",
            "Inspect a mounting structure.",
          ],
        },
        [
          Q(
            "In Tanzania (southern hemisphere) panels face…",
            ["Roughly north", "South", "East only", "Down"],
            0,
            "Sun path.",
          ),
          Q(
            "Recommended tilt?",
            ["~10–15°", "0°", "45°", "90°"],
            0,
            "Low latitude, self-cleaning.",
          ),
          Q(
            "Coastal installations need…",
            ["Corrosion-resistant mounts", "Iron nails", "No mounts", "Wooden frames only"],
            0,
            "Salt air.",
          ),
        ],
        orderLab(
          "Order the mounting process.",
          [
            "Survey roof/ground and shading",
            "Check structural strength",
            "Install rails/mounts with correct tilt",
            "Fix panels with clamps",
            "Route and secure cables",
            "Check alignment and access for cleaning",
          ],
          "Survey → structure → mount → panels → cables → check.",
        ),
      ),
      L(
        "so-pumping",
        "Solar water pumping",
        9,
        "Solar pumps supply water for homes, livestock and irrigation without fuel costs.",
        [
          UL(
            "Surface pumps (shallow water) vs submersible (boreholes).",
            "Pump controllers with MPPT.",
            "Storage tanks instead of batteries (water stores energy).",
            "Size by daily water volume and total head (height + losses).",
            "Float switches and dry-run protection.",
            "Compare with diesel pumping costs.",
          ),
        ],
        {
          about: [
            "Hydraulic energy: E (Wh) = volume (m³) × head (m) × 2.725. Divide by pump efficiency (~40–60%) for electrical energy.",
            "Pumping during sunny hours into elevated tanks gives water all day and night.",
            "Many suppliers provide sizing software; get borehole yield data to avoid overpumping.",
          ],
          steps: [
            "Determine daily water need.",
            "Measure total head.",
            "Calculate energy.",
            "Choose pump and array.",
            "Add storage and protection.",
          ],
          example:
            "A farm needs 10 m³/day from 40 m head: hydraulic energy ≈ 1,090 Wh; at 50% efficiency the pump needs ~2.2 kWh/day, about 600 W of panels at 5 PSH with losses.",
          mistakes: [
            "Ignoring borehole yield.",
            "No dry-run protection.",
            "Undersizing for friction losses.",
          ],
          practice: [
            "Calculate energy for a pumping need.",
            "Size a small solar pump array.",
            "Compare with diesel costs.",
          ],
        },
        [
          Q(
            "In solar pumping, energy is often stored as…",
            ["Water in a tank", "Large batteries only", "Diesel", "Heat"],
            0,
            "Storage.",
          ),
          Q(
            "Total head includes…",
            ["Height plus friction losses", "Only pipe length", "Tank colour", "Nothing"],
            0,
            "Lift.",
          ),
          Q("Protect pumps from…", ["Dry running", "Sunlight", "Water", "Shade"], 0, "Damage."),
        ],
        calcLab(
          "Pumping energy (E = m³ × head × 2.725 Wh).",
          [
            { label: "10 m³ at 40 m head: hydraulic Wh", answer: 1090, tol: 0, unit: "Wh" },
            { label: "Electrical Wh at 50% pump efficiency", answer: 2180, tol: 0, unit: "Wh" },
            { label: "Array W at 5 PSH and 0.75 losses", answer: 581.3, tol: 0.003, unit: "W" },
          ],
          "10 × 40 × 2.725; /0.5; 2180/(5 × 0.75).",
        ),
      ),
    ]),
    chapter("Installation, operation and business", "advanced", [
      L(
        "so-install",
        "Installation steps",
        10,
        "A professional installation follows a planned sequence and manufacturer instructions.",
        [
          UL(
            "Site survey and design approval.",
            "Mount panels and equipment.",
            "Install protection and cabling.",
            "Connect battery to controller (typically first).",
            "Connect PV, then inverter/loads.",
            "Commission: test voltages, settings, operation; train the user.",
          ),
        ],
        {
          about: [
            "Many controllers need battery connected first so they detect system voltage; connecting PV first can damage them.",
            "Label all cables and devices; provide a wiring diagram and user manual.",
            "Commissioning record: Voc, Isc, battery voltage, settings, photos, date.",
          ],
          steps: [
            "Prepare materials and tools.",
            "Mount and wire.",
            "Connect in correct order.",
            "Test and configure.",
            "Hand over with training.",
          ],
          example:
            "An installer team completes a 1 kW school system in one day, including labelling, commissioning test sheet and teacher training.",
          mistakes: ["Wrong connection order.", "No labelling.", "No user training."],
          practice: [
            "Write an installation checklist.",
            "Create a commissioning form.",
            "Prepare user instructions in Swahili.",
          ],
        },
        [
          Q(
            "Commonly connect first to the controller?",
            ["Battery", "Panels", "Loads", "Inverter"],
            0,
            "Voltage detection.",
          ),
          Q(
            "Commissioning records include…",
            ["Voltages, settings, photos", "Only price", "Nothing", "Customer's phone only"],
            0,
            "Documentation.",
          ),
          Q(
            "User training covers…",
            ["Daily use, warnings, basic care", "Nothing", "Only payments", "Only colours"],
            0,
            "Handover.",
          ),
        ],
        orderLab(
          "Order the installation sequence.",
          [
            "Site survey and design",
            "Mount panels and equipment",
            "Install fuses, isolators and cables",
            "Connect battery to controller",
            "Connect PV array, then inverter and loads",
            "Commission, label and train user",
          ],
          "Plan → mount → protect → connect → test → handover.",
        ),
      ),
      L(
        "so-monitoring",
        "Monitoring and smart solar",
        8,
        "Monitoring shows how well a system performs and warns of problems early.",
        [
          UL(
            "Controller/inverter displays and apps (Bluetooth/Wi-Fi).",
            "Data: PV production, battery SoC, load use.",
            "Remote monitoring for PAYG and commercial systems.",
            "IoT add-ons (ESP32 + INA219/shunt) for DIY monitoring.",
            "Alerts for low battery, faults, low production.",
            "Use data to optimise loads and maintenance.",
          ),
        ],
        {
          about: [
            "A sudden drop in daily production may indicate dirty panels, shading, a failed connection or panel damage.",
            "Battery SoC trends show ageing: if SoC drops faster each month, capacity is fading.",
            "Data-driven maintenance reduces site visits and downtime.",
          ],
          steps: [
            "Enable monitoring.",
            "Record baseline production.",
            "Set alerts.",
            "Review weekly.",
            "Act on anomalies.",
          ],
          example:
            "Monitoring at a clinic shows production down 30% for a week; the caretaker cleans dust off the panels and output returns to normal.",
          mistakes: ["No baseline.", "Ignoring alerts.", "No action on trends."],
          practice: [
            "Record a week of production.",
            "Set a low-battery alert.",
            "Design a DIY monitor with ESP32.",
          ],
        },
        [
          Q(
            "Production drop of 30% suggests…",
            ["Dirt, shading or connection issues", "Perfect system", "Night", "Bigger battery"],
            0,
            "Investigate.",
          ),
          Q(
            "SoC dropping faster each month indicates…",
            ["Battery ageing", "More sun", "Better panels", "Nothing"],
            0,
            "Capacity fade.",
          ),
          Q(
            "Monitoring reduces…",
            ["Downtime and site visits", "Production", "Safety", "Nothing"],
            0,
            "Value.",
          ),
        ],
        calcLab(
          "Performance check.",
          [
            { label: "Expected: 1 kW × 5 PSH × 0.75 (Wh)", answer: 3750, tol: 0, unit: "Wh" },
            {
              label: "Measured 2,600 Wh: performance ratio (%)",
              answer: 69.33,
              tol: 0.003,
              unit: "%",
            },
            { label: "Shortfall (Wh)", answer: 1150, tol: 0, unit: "Wh" },
          ],
          "1000 × 5 × 0.75; 2600/3750; 3750 − 2600.",
        ),
      ),
      L(
        "so-maintenance",
        "Maintenance",
        8,
        "Regular maintenance keeps systems producing and extends component life.",
        [
          UL(
            "Clean panels (water, soft brush) when dusty; early morning/evening.",
            "Check and tighten connections; look for corrosion/heat marks.",
            "Inspect cables for UV/rodent damage.",
            "Lead-acid: check water levels, clean terminals.",
            "Check controller/inverter error logs and settings.",
            "Trim vegetation causing shade.",
          ),
        ],
        {
          about: [
            "Dust in dry seasons can reduce output by 5–20%; cleaning frequency depends on location (roads, farms, construction).",
            "Never clean hot panels with cold water (thermal shock); avoid abrasive tools and detergents that leave residue.",
            "Maintenance logs help warranty claims and planning replacements.",
          ],
          steps: [
            "Create a schedule.",
            "Clean panels.",
            "Inspect electrical connections.",
            "Check batteries.",
            "Record findings.",
          ],
          example:
            "A monthly 20-minute maintenance routine at a school prevents battery terminal corrosion that previously caused outages every few months.",
          mistakes: [
            "Cleaning with abrasive materials.",
            "Ignoring loose connections.",
            "No logs.",
          ],
          practice: [
            "Write a monthly maintenance checklist.",
            "Clean a panel safely.",
            "Inspect a system's connections.",
          ],
        },
        [
          Q(
            "Best time to clean panels?",
            ["Early morning or evening", "Hot noon with cold water", "During rain storms", "Never"],
            0,
            "Avoid thermal shock.",
          ),
          Q("Dust can reduce output by…", ["5–20%", "0%", "90% always", "200%"], 0, "Soiling."),
          Q(
            "Lead-acid maintenance includes…",
            ["Water levels and terminals", "Nothing", "Freezing", "Painting"],
            0,
            "Flooded batteries.",
          ),
        ],
        orderLab(
          "Order a monthly maintenance visit.",
          [
            "Review monitoring data/user feedback",
            "Clean panels if dusty",
            "Inspect and tighten connections",
            "Check batteries (voltage, water, terminals)",
            "Check controller/inverter errors and settings",
            "Record findings and next actions",
          ],
          "Review → clean → inspect → check → record.",
        ),
      ),
      L(
        "so-troubleshooting",
        "Troubleshooting solar systems",
        10,
        "Common faults can be found quickly with a multimeter and a logical approach.",
        [
          TABLE(
            ["Symptom", "Checks"],
            ["Battery not charging", "Panel Voc, connections, PV fuse, controller input/settings"],
            ["Lights die early", "Load size, battery health, LVD settings, shading"],
            ["Inverter shuts down", "Low battery voltage, overload, loose DC cables"],
            ["Controller error code", "Manual: overvoltage, overtemperature, short circuit"],
            ["Hot cable/terminal", "Loose connection, undersized cable"],
          ),
        ],
        {
          about: [
            "Follow the energy path: panels → cables → controller → battery → inverter → loads.",
            "Measure under load: a battery showing 12.6 V at rest but 10.8 V under load is failing.",
            "Most faults are connections; tighten and clean before replacing expensive parts.",
          ],
          steps: [
            "Gather symptoms.",
            "Check panel output.",
            "Check controller readings.",
            "Test battery under load.",
            "Check inverter/loads.",
          ],
          example:
            "A home's system stops charging; Voc at the panel is 21 V but 0 V at the controller. A corroded MC4 connector is replaced and charging resumes.",
          mistakes: [
            "Replacing batteries without testing.",
            "Ignoring loose connections.",
            "Not reading error codes.",
          ],
          practice: [
            "Diagnose 3 scenarios.",
            "Measure a battery under load.",
            "Read a controller's error code table.",
          ],
        },
        [
          Q(
            "Most common solar fault?",
            ["Loose/corroded connections", "Broken sun", "Too much light", "Software"],
            0,
            "Connections.",
          ),
          Q(
            "Panel 21 V, controller input 0 V →",
            ["Fault in cable/connectors/fuse between", "Bad battery", "Bad inverter", "Night"],
            0,
            "Isolate.",
          ),
          Q(
            "Battery 12.6 V at rest, 10.8 V under load →",
            ["Failing battery", "Healthy", "Overcharged", "Normal"],
            0,
            "Load test.",
          ),
        ],
        matchLab(
          "Match symptom to the first check.",
          ["PV side", "Battery", "Inverter/load"],
          [
            ["Controller shows no PV input in sunlight", "PV side"],
            ["System dies soon after sunset", "Battery"],
            ["Inverter beeps when the fridge starts", "Inverter/load"],
            ["Blown string fuse", "PV side"],
            ["Battery voltage sags heavily under load", "Battery"],
            ["Overload error with all appliances on", "Inverter/load"],
          ],
          "Follow the energy path.",
        ),
      ),
      L(
        "so-economics",
        "Costs, payback and financing",
        9,
        "Understanding economics helps customers choose and pay for systems.",
        [
          UL(
            "Upfront cost: panels, batteries, controller, inverter, installation.",
            "Running costs: maintenance, battery replacement.",
            "Savings: fuel, grid bills, kerosene, charging fees.",
            "Payback period = cost ÷ annual savings.",
            "Financing: PAYG, SACCOs, bank loans, leasing.",
            "Lifetime cost per kWh comparisons.",
          ),
        ],
        {
          about: [
            "Batteries often need replacement (lead-acid every 3–5 years; LiFePO4 8–12+ years); include them in lifetime cost.",
            "Levelised cost of energy (LCOE) compares options over their lifetime.",
            "Productive uses (milling, cold storage, irrigation) generate income that pays for systems faster.",
          ],
          steps: [
            "Estimate costs.",
            "Estimate savings.",
            "Calculate payback.",
            "Include replacements.",
            "Present financing options.",
          ],
          example:
            "A barber shop invests TSh 2.4M in solar and saves TSh 120,000/month on generator fuel: payback in 20 months.",
          mistakes: [
            "Ignoring battery replacement.",
            "Overpromising savings.",
            "No financing options.",
          ],
          practice: [
            "Calculate payback for a system.",
            "Compare lead-acid vs LiFePO4 lifetime cost.",
            "Explain PAYG to a customer.",
          ],
        },
        [
          Q(
            "Payback formula?",
            ["Cost ÷ annual savings", "Savings × cost", "Cost − savings", "Watts ÷ hours"],
            0,
            "Simple payback.",
          ),
          Q(
            "Lifetime cost must include…",
            ["Battery replacements", "Only panels", "Nothing", "Paint"],
            0,
            "Total cost.",
          ),
          Q(
            "Productive uses of solar…",
            ["Generate income to repay systems", "Waste energy", "Are illegal", "Nothing"],
            0,
            "Value.",
          ),
        ],
        calcLab(
          "Payback analysis.",
          [
            {
              label: "Savings TSh 120,000/month × 12 (TSh/year)",
              answer: 1440000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Payback for TSh 2,400,000 (months)", answer: 20, tol: 0, unit: "months" },
            {
              label: "10-year net savings minus one battery replacement of TSh 800,000 (TSh)",
              answer: 11200000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "120,000 × 12; 2.4M/120k; 14.4M − 2.4M − 0.8M.",
        ),
      ),
      L(
        "so-quality",
        "Quality, standards and avoiding fakes",
        8,
        "Poor-quality and counterfeit solar products are common. Quality saves money long term.",
        [
          UL(
            "Buy from reputable suppliers with warranties.",
            "Look for certifications (IEC 61215/61730 panels, Lighting Global/VeraSol for small kits).",
            "Check TBS requirements and import standards.",
            "Test panel output on delivery.",
            'Beware of overstated ratings (e.g. "300 W" small panels).',
            "Keep receipts and serial numbers.",
          ),
        ],
        {
          about: [
            "Fake panels often have far fewer cells than their rating implies; check size and cell count: a 300 W panel is roughly 1.6–1.7 m².",
            "Batteries labelled with inflated Ah ratings are common; test capacity if possible.",
            "VeraSol/Lighting Global certifications help identify reliable solar home kits.",
          ],
          steps: [
            "Research suppliers.",
            "Check certifications.",
            "Inspect physical specs.",
            "Test on delivery.",
            "Register warranties.",
          ],
          example:
            'A buyer notices a "200 W" panel is only 0.5 m²; real 200 W panels are ~1 m². Testing shows it produces 85 W max.',
          mistakes: [
            "Choosing cheapest products.",
            "No warranty documents.",
            "Not testing on delivery.",
          ],
          practice: [
            "Estimate panel watts from area.",
            "Find certification marks on products.",
            "Test a panel's Isc and Voc.",
          ],
        },
        [
          Q(
            "A real 300 W panel is roughly…",
            ["1.6–1.7 m²", "0.3 m²", "5 m²", "0.05 m²"],
            0,
            "Size check.",
          ),
          Q(
            "Certification for small solar kits?",
            ["VeraSol/Lighting Global", "HDMI", "USB-C", "None"],
            0,
            "Quality.",
          ),
          Q(
            "On delivery you should…",
            [
              "Test output and keep receipts",
              "Install blindly",
              "Throw away boxes and receipts",
              "Nothing",
            ],
            0,
            "Verification.",
          ),
        ],
        calcLab(
          "Spot a fake panel (≈ 200 W per m² for modern panels).",
          [
            { label: "Expected watts for 0.5 m²", answer: 100, tol: 0, unit: "W" },
            {
              label: "Claimed 200 W panel measured 85 W: % of claim",
              answer: 42.5,
              tol: 0,
              unit: "%",
            },
            {
              label: "Area expected for a genuine 400 W panel (m²)",
              answer: 2,
              tol: 0,
              unit: "m²",
            },
          ],
          "0.5 × 200; 85/200; 400/200.",
        ),
      ),
      L(
        "so-productive",
        "Productive use of solar energy",
        8,
        "Using solar to run income-generating activities makes systems pay for themselves faster.",
        [
          UL(
            "Solar milling and grain processing.",
            "Cold storage for fish, milk, vegetables.",
            "Barber shops, tailoring, phone charging kiosks.",
            "Solar irrigation for higher yields.",
            "Egg incubators and poultry lighting.",
            "Internet cafés and printing services.",
          ),
        ],
        {
          about: [
            "Efficient DC appliances (DC fridges, DC motors) reduce system size and cost for productive uses.",
            "Business planning: estimate extra income from the activity, not only energy savings.",
            "Mini-grids can serve several businesses in a village centre from one larger solar plant.",
          ],
          steps: [
            "Identify a productive activity.",
            "Estimate energy needs.",
            "Estimate income gain.",
            "Size system.",
            "Plan financing.",
          ],
          example:
            "A fish trader on Lake Victoria uses a solar freezer to store fish overnight, selling at better prices the next morning and earning TSh 200,000 more per month.",
          mistakes: [
            "Sizing only for lighting.",
            "Inefficient AC appliances.",
            "No business plan.",
          ],
          practice: [
            "List 3 productive uses in your area.",
            "Estimate income for one.",
            "Size a system for it.",
          ],
        },
        [
          Q(
            "Productive uses of solar…",
            ["Generate income", "Only light homes", "Waste energy", "Are illegal"],
            0,
            "Value.",
          ),
          Q(
            "Efficient DC appliances…",
            ["Reduce system size", "Increase costs always", "Need inverters", "Don't exist"],
            0,
            "Efficiency.",
          ),
          Q(
            "Mini-grids can…",
            [
              "Serve multiple businesses from one plant",
              "Only power one bulb",
              "Replace panels",
              "Nothing",
            ],
            0,
            "Shared supply.",
          ),
        ],
        calcLab(
          "Solar freezer business.",
          [
            {
              label: "Extra income TSh 200,000/month × 12 (TSh)",
              answer: 2400000,
              tol: 0,
              unit: "TSh",
            },
            {
              label: "Freezer 0.8 kWh/day: array W at 5 PSH and 0.7 factor",
              answer: 228.6,
              tol: 0.003,
              unit: "W",
            },
            {
              label: "Payback of TSh 3,000,000 system (months)",
              answer: 15,
              tol: 0,
              unit: "months",
            },
          ],
          "× 12; 800/(5 × 0.7); 3,000,000/200,000.",
        ),
      ),
      L(
        "so-business",
        "Starting a solar business",
        9,
        "Solar is a growing industry in Tanzania with opportunities for installers, sellers and service providers.",
        [
          UL(
            "Services: sales, installation, maintenance, repairs, monitoring.",
            "Target markets: homes, shops, schools, clinics, farms, churches/mosques.",
            "Skills and certification (VETA, EWURA licensing for electrical work where required).",
            "Supplier relationships and quality products.",
            "Marketing: demos, referrals, WhatsApp Business.",
            "Warranty and after-sales service build trust.",
          ),
        ],
        {
          about: [
            "Licensing: electrical installation work may require EWURA licences; check current regulations for solar contractors.",
            "Service contracts (maintenance plans) provide recurring income.",
            "Good documentation (quotes, designs, warranties) differentiates professionals from informal installers.",
          ],
          steps: [
            "Choose services and market.",
            "Get training/licensing.",
            "Build supplier relationships.",
            "Create quote templates.",
            "Market and deliver quality.",
          ],
          example:
            "Two DIT graduates start a solar service in Dodoma offering design, installation and monthly maintenance plans for schools; 15 schools sign maintenance contracts in the first year.",
          mistakes: [
            "Underpricing and poor quality.",
            "No licensing check.",
            "No after-sales service.",
          ],
          practice: [
            "Write a service offering.",
            "Create a quote template.",
            "Calculate a maintenance plan price.",
          ],
        },
        [
          Q(
            "Recurring income can come from…",
            ["Maintenance contracts", "One-time sales only", "Nothing", "Free service"],
            0,
            "Business model.",
          ),
          Q(
            "Electrical contractor licensing in Tanzania involves…",
            ["EWURA (check current rules)", "TRA only", "Nobody", "FIFA"],
            0,
            "Regulator.",
          ),
          Q(
            "Trust is built by…",
            [
              "Warranty and after-sales service",
              "Lowest price only",
              "Hiding costs",
              "No documentation",
            ],
            0,
            "Reputation.",
          ),
        ],
        calcLab(
          "Business numbers.",
          [
            {
              label: "15 schools × TSh 50,000/month maintenance: monthly revenue",
              answer: 750000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Annual maintenance revenue", answer: 9000000, tol: 0, unit: "TSh" },
            {
              label: "Installation margin: price 4,500,000 − cost 3,600,000 (TSh)",
              answer: 900000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "15 × 50,000; × 12; difference.",
        ),
      ),
      L(
        "so-capstone",
        "Capstone: design a complete solar system",
        10,
        "Design a full off-grid or hybrid system for a real site, with documentation.",
        [
          UL(
            "Site survey: location, PSH, shading, roof/ground.",
            "Load assessment (Wh/day, peak W).",
            "Sizing: array, battery, controller, inverter, cables, protection.",
            "Wiring diagram and bill of materials with costs.",
            "Installation and safety plan.",
            "Economics and user guide.",
          ),
        ],
        {
          about: [
            "A professional design report includes assumptions (PSH, losses, autonomy), calculations, component selection with datasheets, and drawings.",
            "Present options (good/better/best) to customers with costs and trade-offs.",
            "This capstone is a strong portfolio piece for solar companies and freelancing.",
          ],
          steps: [
            "Survey the site.",
            "Assess loads.",
            "Size all components.",
            "Prepare drawings and BOM.",
            "Write report and present.",
          ],
          example:
            "A student designs a 1.2 kW hybrid system for her family's shop in Mwanza, presenting three battery options with lifetime costs; the family chooses LiFePO4.",
          mistakes: ["Missing assumptions.", "No protection design.", "No economics."],
          practice: [
            "Choose a real site.",
            "Complete all calculations.",
            "Write and present the report.",
          ],
        },
        [
          Q(
            "A design report must state…",
            ["Assumptions like PSH, losses and autonomy", "Only prices", "Only photos", "Nothing"],
            0,
            "Transparency.",
          ),
          Q(
            "Offering good/better/best options helps…",
            ["Customers choose by budget and needs", "Confuse", "Nothing", "Increase faults"],
            0,
            "Sales.",
          ),
          Q(
            "Capstone deliverables include…",
            [
              "Calculations, wiring diagram, BOM, economics",
              "Only a panel",
              "Only a quote",
              "Nothing",
            ],
            0,
            "Complete.",
          ),
        ],
        calcLab(
          "Mini design (load 1,500 Wh/day, PSH 5, losses 0.75, LiFePO4 24 V, 85% DoD, 1.5 days autonomy).",
          [
            { label: "Array W", answer: 400, tol: 0, unit: "W" },
            { label: "Battery Ah", answer: 110.3, tol: 0.003, unit: "Ah" },
            {
              label: "MPPT current rating (array W/24 × 1.25) (A)",
              answer: 20.83,
              tol: 0.003,
              unit: "A",
            },
          ],
          "1500/(5 × 0.75); 1500 × 1.5/(24 × 0.85); 400/24 × 1.25.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "Typical peak sun hours used for design in much of Tanzania?",
      ["~5", "~1", "~12", "~0.5"],
      0,
      "Resource.",
    ),
    Q(
      "Panels in Tanzania should face…",
      ["Roughly north, tilt 10–15°", "South at 45°", "Flat always", "West vertical"],
      0,
      "Southern hemisphere.",
    ),
    Q(
      "Two 400 W panels (Voc 49.5 V) in series on a 100 V controller…",
      [
        "Too close/over limit; choose higher-voltage controller",
        "Perfect",
        "Under-voltage",
        "Irrelevant",
      ],
      0,
      "99 V.",
    ),
    Q(
      "Using a 72-cell panel with a 12 V PWM controller…",
      ["Wastes energy; use MPPT", "Is optimal", "Doubles power", "Is required"],
      0,
      "Mismatch.",
    ),
    Q(
      "Battery for 1,200 Wh/day, 2 days, 12 V lead-acid at 50% DoD?",
      ["400 Ah", "100 Ah", "200 Ah", "50 Ah"],
      0,
      "2400/6.",
    ),
    Q(
      "Fridge, TV and lights: inverter must handle…",
      ["Fridge starting surge", "Only running watts", "Panel watts", "Battery Ah"],
      0,
      "Surge.",
    ),
    Q(
      "Grid-tied inverter during an outage…",
      [
        "Shuts down (no backup without batteries)",
        "Keeps running",
        "Charges batteries",
        "Exports more",
      ],
      0,
      "Anti-islanding.",
    ),
    Q("Voltage drop target on DC runs?", ["<3%", "<30%", "50%", "None"], 0, "Efficiency."),
    Q(
      "Panel voltage present at panel but not at controller →",
      ["Cable/connector/fuse fault", "Battery fault", "Night time", "Inverter fault"],
      0,
      "Isolate.",
    ),
    Q(
      "Before working on a system…",
      [
        "Isolate PV, battery and AC and verify with a meter",
        "Work live",
        "Remove only the inverter",
        "Nothing",
      ],
      0,
      "Safety.",
    ),
    Q(
      "Car batteries in solar systems are…",
      ["Unsuitable (not deep cycle)", "Ideal", "Required", "Free"],
      0,
      "Starting batteries.",
    ),
    Q(
      "Payback for TSh 2.4M system saving TSh 120,000/month?",
      ["20 months", "2 months", "10 years", "200 months"],
      0,
      "Simple payback.",
    ),
  ],
};
