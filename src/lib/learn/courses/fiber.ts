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
  writeLab,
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
  slug: "introduction-to-fiber-optics",
  app: "fiber",
  title: E("Introduction to Fiber Optics"),
  tagline: E(
    "How optical fiber works and how technicians install, splice, terminate, test and troubleshoot it: light and total internal reflection, single-mode vs multimode, attenuation and dB, connectors, fusion splicing, FTTH/GPON, loss budgets, colour codes, power meters, OTDR, transceivers and WDM, with a practical lab in every lesson.",
  ),
  chapters: [
    chapter("Fiber fundamentals", "beginner", [
      L(
        "fo-intro",
        "What is fiber optics?",
        8,
        "Optical fiber carries data as pulses of light through thin strands of glass, enabling the high-speed internet backbone.",
        [
          UL(
            "Thin glass (or plastic) strand, ~125 µm diameter.",
            "Data sent as light pulses from lasers/LEDs.",
            "Very high bandwidth and long distances.",
            "Immune to electromagnetic interference.",
            "Light weight, no electrical conductor (safer in lightning areas).",
            "Used in backbones, FTTH, data centres, CCTV, industrial links.",
          ),
        ],
        {
          about: [
            "Fiber links carry 10, 100 or even 400 Gbps per wavelength over tens of kilometres; with WDM, a single fiber carries terabits.",
            "In Tanzania, fiber forms the NICTBB national backbone, city metro rings, and FTTH services from operators bringing fiber into homes and businesses.",
            "Fiber technician skills (splicing, testing, FTTH installation) are in demand with ISPs and contractors.",
          ],
          steps: [
            "Identify fiber in your area (poles, manholes, ONTs).",
            "Learn basic parts.",
            "Compare with copper.",
            "Understand applications.",
            "Explore career paths.",
          ],
          example:
            "A home in Mikocheni gets 100 Mbps FTTH: a drop fiber from a pole closure runs into the house and terminates on an ONT.",
          mistakes: [
            "Thinking fiber carries electricity.",
            "Bending fiber like copper.",
            "Looking into fiber ends (laser hazard).",
          ],
          practice: [
            "Spot fiber infrastructure in your area.",
            "List advantages over copper.",
            "Research local FTTH providers.",
          ],
        },
        [
          Q(
            "Fiber transmits data as…",
            ["Light pulses", "Electric current", "Sound", "Radio only"],
            0,
            "Optical.",
          ),
          Q(
            "Fiber is immune to…",
            ["Electromagnetic interference", "Bending damage", "Cutting", "Dirt"],
            0,
            "Non-conductive.",
          ),
          Q(
            "Standard fiber cladding diameter?",
            ["125 µm", "1 mm", "5 mm", "12.5 µm"],
            0,
            "Standard.",
          ),
        ],
        matchLab(
          "Fiber or copper?",
          ["Fiber", "Copper"],
          [
            ["40 km link between towns", "Fiber"],
            ["Desk PC 20 m from switch", "Copper"],
            ["Link between buildings in lightning area", "Fiber"],
            ["PoE camera power and data", "Copper"],
            ["Undersea cable", "Fiber"],
            ["Short patch in a home", "Copper"],
          ],
          "Distance, interference and power.",
        ),
      ),
      L(
        "fo-light",
        "Light, refraction and total internal reflection",
        9,
        "Fiber traps light by total internal reflection at the core–cladding boundary.",
        [
          UL(
            "Refractive index n = c ÷ v (speed of light in vacuum ÷ in material).",
            "Core has slightly higher n than cladding.",
            "Snell's law: n₁ sin θ₁ = n₂ sin θ₂.",
            "Critical angle: sin θc = n₂ ÷ n₁.",
            "Light hitting boundary beyond θc reflects totally.",
            "Numerical aperture (NA) defines acceptance cone.",
          ),
        ],
        {
          about: [
            "With core n = 1.48 and cladding n = 1.46, sin θc = 0.9865 → θc ≈ 80.6°; light travelling nearly parallel to the axis stays trapped.",
            "Light speed in fiber: c/n ≈ 300,000/1.47 ≈ 204,000 km/s, giving ~4.9 µs per km delay.",
            "NA = √(n₁² − n₂²); larger NA accepts more light (multimode) but increases dispersion.",
          ],
          steps: [
            "Know n values.",
            "Calculate critical angle.",
            "Calculate speed in fiber.",
            "Calculate NA.",
            "Relate to fiber types.",
          ],
          example:
            "An engineer calculates 4.9 µs/km delay to estimate latency on a 300 km backbone segment: ~1.5 ms one way.",
          mistakes: [
            "Thinking light bounces like a mirror tube with any angle.",
            "Mixing core and cladding indices.",
            "Ignoring delay calculations.",
          ],
          practice: [
            "Calculate θc for given indices.",
            "Calculate NA.",
            "Calculate delay for 50 km.",
          ],
        },
        [
          Q(
            "Total internal reflection requires core n…",
            ["Higher than cladding n", "Lower than cladding", "Equal", "Zero"],
            0,
            "Trapping.",
          ),
          Q(
            "Speed of light in fiber ≈",
            ["204,000 km/s", "300,000 km/s", "1,000 km/s", "3 × 10⁸ km/s"],
            0,
            "c/n.",
          ),
          Q("NA formula?", ["√(n₁² − n₂²)", "n₁ + n₂", "n₁/n₂", "n₁ × n₂"], 0, "Acceptance."),
        ],
        calcLab(
          "Optics calculations (n₁ = 1.48, n₂ = 1.46).",
          [
            { label: "sin θc = n₂/n₁", answer: 0.9865, tol: 0.001, unit: "" },
            { label: "NA = √(n₁² − n₂²)", answer: 0.2425, tol: 0.003, unit: "" },
            {
              label: "Delay for 300 km at 204,000 km/s (ms)",
              answer: 1.471,
              tol: 0.003,
              unit: "ms",
            },
          ],
          "1.46/1.48; √(2.1904 − 2.1316); 300/204000 × 1000.",
        ),
      ),
      L(
        "fo-structure",
        "Fiber structure and cable construction",
        8,
        "A fiber cable protects delicate glass with several layers.",
        [
          TABLE(
            ["Layer", "Function"],
            ["Core", "Carries light (9 µm SM, 50/62.5 µm MM)"],
            ["Cladding", "Lower index, 125 µm, traps light"],
            ["Coating", "250 µm acrylate, protects glass"],
            ["Buffer (tight 900 µm or loose tube)", "Mechanical protection"],
            ["Strength members (aramid/FRP)", "Take pulling tension"],
            ["Jacket", "Outer protection (UV, moisture, rodents)"],
          ),
        ],
        {
          about: [
            "Loose-tube cables (gel or dry) are used outdoors; tight-buffered cables indoors.",
            "Armoured cables resist rodents and crushing for direct burial; ADSS (all-dielectric self-supporting) cables hang on poles without metal.",
            "Pull only by strength members, never by the fibers.",
          ],
          steps: [
            "Identify cable type from markings.",
            "Identify fiber count.",
            "Identify buffer type.",
            "Check strength members.",
            "Choose handling method.",
          ],
          example:
            "A contractor uses ADSS cable on TANESCO poles to avoid induced currents near power lines.",
          mistakes: [
            "Pulling by jacket or fibers.",
            "Indoor cable outdoors (UV damage).",
            "Ignoring rodent risk.",
          ],
          practice: [
            "Strip a cable sample (with supervision).",
            "Identify layers.",
            "Read cable jacket markings.",
          ],
        },
        [
          Q("Single-mode core diameter?", ["~9 µm", "62.5 µm", "125 µm", "1 mm"], 0, "SM."),
          Q(
            "Pull cables by…",
            ["Strength members", "Fibers", "Jacket only", "Connectors"],
            0,
            "Tension.",
          ),
          Q(
            "ADSS means…",
            [
              "All-dielectric self-supporting",
              "Armoured double steel shield",
              "Aerial digital signal system",
              "None",
            ],
            0,
            "Pole cable.",
          ),
        ],
        matchLab(
          "Match layer to role.",
          ["Core", "Cladding", "Strength member"],
          [
            ["Carries the light", "Core"],
            ["Lower refractive index layer", "Cladding"],
            ["Aramid yarn", "Strength member"],
            ["9 µm in single-mode", "Core"],
            ["125 µm diameter", "Cladding"],
            ["FRP rod in outdoor cable", "Strength member"],
          ],
          "Light, trapping, tension.",
        ),
      ),
      L(
        "fo-sm-mm",
        "Single-mode vs multimode fiber",
        9,
        "Two main fiber families serve different distances and costs.",
        [
          TABLE(
            ["Type", "Core", "Distance", "Jacket colour (typical)", "Use"],
            ["Single-mode OS2", "9 µm", "10–100+ km", "Yellow", "ISPs, FTTH, backbones"],
            ["Multimode OM3", "50 µm", "300 m at 10G", "Aqua", "Data centres"],
            ["Multimode OM4", "50 µm", "400–550 m at 10G", "Aqua/violet", "Data centres"],
            ["Multimode OM1/OM2", "62.5/50 µm", "Short (legacy)", "Orange", "Older buildings"],
          ),
        ],
        {
          about: [
            "Single-mode carries one mode (path), avoiding modal dispersion, so it reaches long distances; transceivers are lasers at 1310/1550 nm.",
            "Multimode supports many modes; cheaper VCSEL transceivers at 850 nm for short links.",
            "Never mix SM and MM in the same link: huge losses result.",
          ],
          steps: [
            "Determine distance.",
            "Check existing infrastructure.",
            "Choose fiber type.",
            "Match transceivers.",
            "Label.",
          ],
          example:
            "A data centre uses OM4 between racks and OS2 for the link to the ISP 12 km away.",
          mistakes: ["Mixing SM and MM.", "Using MM for long links.", "Wrong transceivers."],
          practice: [
            "Identify fiber by jacket colour.",
            "Choose types for 5 links.",
            "Match transceivers.",
          ],
        },
        [
          Q(
            "Yellow patch cord usually is…",
            ["Single-mode", "OM3", "Copper", "OM1"],
            0,
            "Colour code.",
          ),
          Q("FTTH uses…", ["Single-mode", "OM1", "Coax", "Cat6"], 0, "Long reach."),
          Q(
            "Mixing SM and MM causes…",
            ["High loss", "Better speed", "Nothing", "Encryption"],
            0,
            "Mismatch.",
          ),
        ],
        matchLab(
          "Pick the fiber type.",
          ["Single-mode", "Multimode"],
          [
            ["20 km ISP link", "Single-mode"],
            ["Rack-to-rack 30 m 10G", "Multimode"],
            ["FTTH drop to a home", "Single-mode"],
            ["Building riser 150 m with cheap 850 nm optics", "Multimode"],
            ["Backbone between towns", "Single-mode"],
            ["Server room patching with aqua cords", "Multimode"],
          ],
          "Distance decides.",
        ),
      ),
      L(
        "fo-wavelengths",
        "Wavelengths and transmission windows",
        7,
        "Fiber works best at specific infrared wavelengths where loss is low.",
        [
          TABLE(
            ["Wavelength", "Fiber", "Typical loss", "Use"],
            ["850 nm", "Multimode", "~3 dB/km", "Short-range data"],
            ["1300 nm", "Multimode", "~1 dB/km", "MM longer runs"],
            ["1310 nm", "Single-mode", "~0.35 dB/km", "Metro links, GPON upstream"],
            ["1490 nm", "Single-mode", "~0.25 dB/km", "GPON downstream"],
            ["1550 nm", "Single-mode", "~0.2 dB/km", "Long haul, DWDM, video overlay"],
          ),
        ],
        {
          about: [
            "These wavelengths are invisible infrared; visible red (650 nm) is used only for visual fault locators.",
            "GPON uses 1310 nm upstream and 1490 nm downstream on the same fiber; RF video overlay uses 1550 nm.",
            "Testing should be done at the wavelengths the system uses (e.g. 1310 and 1550 nm for SM).",
          ],
          steps: [
            "Identify system.",
            "Identify wavelengths.",
            "Use matching test equipment.",
            "Calculate losses per km.",
            "Document.",
          ],
          example:
            "An OTDR test at 1550 nm reveals a tight bend that barely shows at 1310 nm, because longer wavelengths are more bend-sensitive.",
          mistakes: [
            "Testing only one wavelength.",
            "Thinking you can see the signal.",
            "Using MM wavelengths on SM.",
          ],
          practice: [
            "List GPON wavelengths.",
            "Calculate loss for 20 km at 1310 and 1550.",
            "Explain bend sensitivity.",
          ],
        },
        [
          Q("GPON downstream wavelength?", ["1490 nm", "850 nm", "650 nm", "1300 nm"], 0, "Down."),
          Q("Lowest loss window?", ["1550 nm", "850 nm", "1300 nm MM", "650 nm"], 0, "~0.2 dB/km."),
          Q(
            "Bend sensitivity is higher at…",
            ["1550 nm", "1310 nm", "850 nm", "All equal"],
            0,
            "Longer wavelength.",
          ),
        ],
        calcLab(
          "Fiber loss per wavelength (20 km SM).",
          [
            { label: "At 1310 nm (0.35 dB/km) (dB)", answer: 7, tol: 0, unit: "dB" },
            { label: "At 1550 nm (0.2 dB/km) (dB)", answer: 4, tol: 0, unit: "dB" },
            { label: "Difference (dB)", answer: 3, tol: 0, unit: "dB" },
          ],
          "20 × 0.35; 20 × 0.2; 7 − 4.",
        ),
      ),
      L(
        "fo-db",
        "Attenuation, decibels and dBm",
        10,
        "Optical power and loss are measured in logarithmic units.",
        [
          UL(
            "dB = 10 × log₁₀(P₁/P₂): ratio/loss.",
            "dBm = power relative to 1 mW: 0 dBm = 1 mW.",
            "−3 dB = half power; −10 dB = one tenth.",
            "Losses add in dB: fiber + connectors + splices.",
            "Received power (dBm) = transmit (dBm) − loss (dB).",
            "Receiver sensitivity sets the minimum.",
          ),
        ],
        {
          about: [
            "Example: transmitter +3 dBm, link loss 18 dB → received −15 dBm. If receiver sensitivity is −28 dBm, margin = 13 dB.",
            "Sources of loss: fiber attenuation, connectors (~0.3–0.5 dB each), splices (~0.05–0.1 dB fusion), splitters (big), bends, dirt.",
            "Too much power (very short links with strong lasers) can overload receivers; attenuators fix it.",
          ],
          steps: [
            "Know transmitter power.",
            "Sum losses.",
            "Calculate received power.",
            "Compare with sensitivity.",
            "Compute margin.",
          ],
          example:
            "A GPON home receives −24 dBm; the ONT works but is near the limit (−27 dBm). Cleaning a dirty connector improves it to −21 dBm.",
          mistakes: ["Adding mW instead of dB.", "Confusing dB and dBm.", "Ignoring overload."],
          practice: [
            "Convert 0.5 mW and 2 mW to dBm.",
            "Calculate received power.",
            "Calculate margin.",
          ],
        },
        [
          Q("0 dBm equals…", ["1 mW", "0 mW", "1 W", "10 mW"], 0, "Reference."),
          Q("−3 dB means…", ["Half power", "Double power", "No change", "Tenth"], 0, "Log."),
          Q(
            "Losses in a link are…",
            ["Added in dB", "Multiplied in dB", "Ignored", "Averaged"],
            0,
            "Log sum.",
          ),
        ],
        calcLab(
          "Power calculations.",
          [
            { label: "Received: +3 dBm − 18 dB (dBm)", answer: -15, tol: 0, unit: "dBm" },
            { label: "Margin vs −28 dBm sensitivity (dB)", answer: 13, tol: 0, unit: "dB" },
            { label: "2 mW in dBm", answer: 3.01, tol: 0.003, unit: "dBm" },
          ],
          "3 − 18; −15 − (−28); 10 log₁₀(2).",
        ),
      ),
      L(
        "fo-dispersion",
        "Dispersion and bandwidth",
        8,
        "Dispersion spreads pulses over distance, limiting speed.",
        [
          UL(
            "Modal dispersion: multimode paths of different lengths.",
            "Chromatic dispersion: wavelengths travel at different speeds (SM).",
            "Polarisation mode dispersion (PMD) at very high rates.",
            "Bandwidth-distance product (MHz·km) for multimode.",
            "Dispersion-compensating fiber/modules on long links.",
            "Coherent optics handle dispersion digitally.",
          ),
        ],
        {
          about: [
            "Chromatic dispersion in standard SM at 1550 nm ≈ 17 ps/(nm·km). A 0.1 nm-wide source over 80 km spreads ≈ 136 ps, significant at 10 Gbps (100 ps bit period).",
            "OM4 multimode has effective modal bandwidth 4,700 MHz·km at 850 nm.",
            "Long-haul systems use coherent transceivers with DSP to compensate dispersion.",
          ],
          steps: [
            "Identify fiber type.",
            "Identify data rate.",
            "Calculate dispersion.",
            "Compare with bit period.",
            "Choose optics/compensation.",
          ],
          example:
            "A 10G link over 80 km uses DWDM optics designed for dispersion tolerance instead of basic 10G-LR modules rated for 10 km.",
          mistakes: [
            "Using short-reach optics for long distances.",
            "Ignoring dispersion at high rates.",
            "Thinking loss is the only limit.",
          ],
          practice: [
            "Calculate pulse spreading.",
            "Compare bit periods for 1G/10G.",
            "Read transceiver reach specs.",
          ],
        },
        [
          Q(
            "Modal dispersion occurs in…",
            ["Multimode fiber", "Single-mode only", "Copper", "Wi-Fi"],
            0,
            "Many paths.",
          ),
          Q("Bit period at 10 Gbps?", ["100 ps", "1 ns", "10 ns", "1 ps"], 0, "1/10⁹ × 0.1."),
          Q(
            "Coherent optics compensate…",
            ["Dispersion digitally", "Dirt", "Bends", "Power cuts"],
            0,
            "DSP.",
          ),
        ],
        calcLab(
          "Chromatic dispersion (17 ps/nm·km).",
          [
            { label: "Spread over 80 km with 0.1 nm width (ps)", answer: 136, tol: 0, unit: "ps" },
            { label: "Bit period at 10 Gbps (ps)", answer: 100, tol: 0, unit: "ps" },
            { label: "Bit period at 1 Gbps (ps)", answer: 1000, tol: 0, unit: "ps" },
          ],
          "17 × 0.1 × 80; 1/10e9; 1/1e9.",
        ),
      ),
      L(
        "fo-cables",
        "Fiber cable types and installation methods",
        8,
        "Cables are designed for their environment.",
        [
          TABLE(
            ["Cable", "Environment"],
            ["Duct/loose tube", "Underground ducts"],
            ["Armoured", "Direct burial, rodent areas"],
            ["ADSS/figure-8 aerial", "Poles"],
            ["Drop cable (flat, 1–2 fibers)", "FTTH from pole/closure to home"],
            ["Indoor tight-buffered/distribution", "Buildings"],
            ["Micro cable", "Blown into microducts"],
          ),
        ],
        {
          about: [
            "Underground installations use ducts and manholes; blowing machines install micro cables quickly over long distances.",
            "Aerial installations need correct sag, tension and clamps; road crossings need height clearance.",
            "Cable damage from road works is a common cause of outages; marking routes and coordination reduce it.",
          ],
          steps: [
            "Survey route.",
            "Choose cable type.",
            "Plan method (duct/aerial/burial).",
            "Install with correct tension.",
            "Record route (GIS).",
          ],
          example:
            "An ISP extends fiber to a new estate using aerial ADSS along poles and flat drop cables to each house.",
          mistakes: [
            "Indoor cable outdoors.",
            "Over-tensioning aerial cables.",
            "No route records.",
          ],
          practice: [
            "Identify cable types on a street walk.",
            "Plan an FTTH drop.",
            "List route survey items.",
          ],
        },
        [
          Q("FTTH last metres use…", ["Drop cable", "Submarine cable", "Coax", "Cat5"], 0, "Drop."),
          Q(
            "Rodent areas need…",
            ["Armoured cable", "Indoor cable", "Bare fiber", "Patch cords"],
            0,
            "Protection.",
          ),
          Q(
            "Common outage cause?",
            ["Road works cutting cables", "Sunlight on ONT", "Too many users", "Moon"],
            0,
            "Civil works.",
          ),
        ],
        matchLab(
          "Match environment to cable.",
          ["Aerial ADSS", "Armoured", "Drop cable"],
          [
            ["Along electricity poles", "Aerial ADSS"],
            ["Buried in farmland with rodents", "Armoured"],
            ["From street closure to a house", "Drop cable"],
            ["Long pole route between villages", "Aerial ADSS"],
            ["Direct burial without duct", "Armoured"],
            ["Into an apartment to the ONT", "Drop cable"],
          ],
          "Where will it live?",
        ),
      ),
      L(
        "fo-connectors",
        "Fiber connectors and polish types",
        9,
        "Connectors join fibers to equipment and patch panels.",
        [
          TABLE(
            ["Connector", "Notes"],
            ["SC", "Push-pull square, common in FTTH/GPON"],
            ["LC", "Small form factor, SFP transceivers, data centres"],
            ["FC", "Screw-on, older telecom/test equipment"],
            ["ST", "Bayonet, older multimode networks"],
            ["MPO/MTP", "Multi-fiber (8–24), high-density data centres"],
          ),
        ],
        {
          about: [
            "Polish: UPC (blue, flat-ish) and APC (green, 8° angle). APC reduces back-reflection, required for GPON and RF video.",
            "Never mate APC with UPC: high loss and connector damage.",
            "Typical connector loss: 0.3 dB (good) to 0.75 dB (max in standards).",
          ],
          steps: [
            "Identify connector type.",
            "Identify polish by colour.",
            "Match adapters.",
            "Clean before mating.",
            "Record.",
          ],
          example:
            "An FTTH installer uses SC/APC green connectors on the drop and ONT; mixing in a blue SC/UPC patch causes high loss until replaced.",
          mistakes: ["APC to UPC mating.", "Dirty connectors.", "Wrong adapter types."],
          practice: [
            "Identify 5 connectors.",
            "Explain APC vs UPC.",
            "Match patch cords to ports.",
          ],
        },
        [
          Q(
            "Green connector usually is…",
            ["APC (8° angle)", "UPC", "Multimode", "Copper"],
            0,
            "Colour code.",
          ),
          Q("SFP transceivers use…", ["LC", "SC only", "ST", "FC"], 0, "Small form."),
          Q(
            "APC to UPC mating causes…",
            ["High loss and damage", "Better signal", "Nothing", "Encryption"],
            0,
            "Incompatible.",
          ),
        ],
        matchLab(
          "Match connector to typical use.",
          ["SC/APC", "LC/UPC", "MPO"],
          [
            ["GPON ONT port", "SC/APC"],
            ["10G SFP+ module in a switch", "LC/UPC"],
            ["40/100G parallel optics trunk", "MPO"],
            ["FTTH drop termination", "SC/APC"],
            ["Data centre duplex patch", "LC/UPC"],
            ["12-fiber high-density trunk", "MPO"],
          ],
          "FTTH, transceivers, density.",
        ),
      ),
    ]),
    chapter("Installation, splicing and FTTH", "intermediate", [
      L(
        "fo-safety",
        "Fiber safety",
        9,
        "Fiber work has specific hazards: laser light, glass shards and chemicals.",
        [
          UL(
            "Never look into fiber ends or connectors (invisible IR lasers).",
            "Use fiber inspection scopes with filters or video probes.",
            "Dispose of fiber shards in a labelled container.",
            "Wear safety glasses; no eating/drinking at work area.",
            "Isopropyl alcohol is flammable; ventilate.",
            "Work safely at heights and in manholes (gas, traffic).",
          ),
        ],
        {
          about: [
            "Fiber shards can penetrate skin and are hard to see; use a black work mat and tape to pick them up.",
            "High-power systems (amplified, DWDM) can cause eye damage quickly; assume all fibers are live.",
            "Manholes may contain toxic gases or low oxygen; follow confined space procedures.",
          ],
          steps: [
            "Wear PPE.",
            "Set up a clean work mat.",
            "Treat fibers as live.",
            "Collect shards.",
            "Clean up and dispose properly.",
          ],
          example:
            "A trainee splices on a black mat and drops every cleaved shard into a labelled bottle; no injuries occur during a 96-fiber job.",
          mistakes: ["Looking into connectors.", "Leaving shards around.", "Eating at work area."],
          practice: [
            "Prepare a safe work kit.",
            "Write a safety checklist.",
            "Practise shard collection.",
          ],
        },
        [
          Q(
            "Looking into a fiber end…",
            [
              "Never; lasers may be invisible and live",
              "Is safe if dark",
              "Shows the signal",
              "Is required",
            ],
            0,
            "Eye safety.",
          ),
          Q(
            "Fiber shards go…",
            ["In a labelled disposal container", "On the floor", "In pockets", "In food"],
            0,
            "Disposal.",
          ),
          Q(
            "Isopropyl alcohol is…",
            ["Flammable", "Inert", "Drinkable", "Explosive only in water"],
            0,
            "Fire risk.",
          ),
        ],
        orderLab(
          "Order the safe fiber work setup.",
          [
            "Put on safety glasses",
            "Lay out a black work mat",
            "Place the shard disposal container",
            "Confirm fibers are treated as live (no viewing)",
            "Prepare cleaning supplies away from heat",
            "Begin stripping and cleaving",
          ],
          "PPE, workspace, disposal, live assumption.",
        ),
      ),
      L(
        "fo-handling",
        "Cable handling and bend radius",
        8,
        "Fiber tolerates little bending and tension.",
        [
          UL(
            "Minimum bend radius: ~20× cable diameter during install, ~10× installed (check spec).",
            "Max pulling tension as per datasheet (e.g. 600–2,700 N).",
            "Use pulling grips on strength members.",
            "Avoid crushing (ladders, doors, ties too tight).",
            "Use bend-insensitive fiber (G.657) for FTTH.",
            "Leave service loops at closures.",
          ),
        ],
        {
          about: [
            "Macrobends (visible tight bends) cause loss, worse at 1550 nm; microbends (tiny deformations from pressure) also add loss.",
            "G.657.A2 bend-insensitive fiber allows tight indoor routing (~7.5 mm radius) for FTTH.",
            "Velcro straps instead of tight cable ties protect patch cords.",
          ],
          steps: [
            "Check cable specs.",
            "Plan route curves.",
            "Pull with grips.",
            "Avoid sharp edges.",
            "Secure gently.",
          ],
          example:
            "A patch cord crushed in a cabinet door adds 4 dB loss; rerouting it restores the link.",
          mistakes: ["Tight cable ties.", "Sharp corners.", "Exceeding tension."],
          practice: ["Calculate bend radii.", "Inspect a cabinet for bends.", "Use velcro straps."],
        },
        [
          Q(
            "Installed bend radius rule of thumb?",
            ["~10× cable diameter", "1×", "100×", "No limit"],
            0,
            "Spec.",
          ),
          Q(
            "Bend-insensitive FTTH fiber standard?",
            ["G.657", "G.652 only", "Cat6", "802.3"],
            0,
            "ITU-T.",
          ),
          Q(
            "Cable ties should be replaced with…",
            ["Velcro straps", "Wire", "Nails", "Tape tightly"],
            0,
            "Gentle.",
          ),
        ],
        calcLab(
          "Bend radius (cable diameter 8 mm).",
          [
            { label: "Installation radius at 20× (mm)", answer: 160, tol: 0, unit: "mm" },
            { label: "Installed radius at 10× (mm)", answer: 80, tol: 0, unit: "mm" },
            { label: "Drop cable 3 mm at 10× (mm)", answer: 30, tol: 0, unit: "mm" },
          ],
          "20 × 8; 10 × 8; 10 × 3.",
        ),
      ),
      L(
        "fo-strip-cleave",
        "Stripping, cleaning and cleaving",
        9,
        "A perfect cleave is the foundation of low-loss splices and connectors.",
        [
          UL(
            "Remove jacket and buffer with correct tools.",
            "Strip 250 µm coating with fiber stripper (Miller tool).",
            "Clean bare fiber with lint-free wipes and 99% IPA.",
            "Cleave with precision cleaver (flat, 90° end).",
            "Inspect cleave angle (<1° ideal).",
            "Never touch the cleaned fiber.",
          ),
        ],
        {
          about: [
            "Fusion splicers display cleave angles and reject bad cleaves; good cleaves are <0.5–1°.",
            "Cleaver blades rotate positions; dull blades cause chipped/angled ends.",
            "Cleaved length must match splicer/connector requirements (e.g. 10–16 mm).",
          ],
          steps: [
            "Strip jacket/buffer.",
            "Strip coating.",
            "Clean with IPA.",
            "Cleave.",
            "Inspect and splice immediately.",
          ],
          example:
            "A technician's splice losses rise to 0.3 dB; rotating the cleaver blade fixes cleave quality and losses return to 0.03 dB.",
          mistakes: ["Touching cleaned fiber.", "Dull cleaver blade.", "Wrong cleave length."],
          practice: ["Strip and cleave 10 fibers.", "Inspect angles.", "Rotate blade per manual."],
        },
        [
          Q("Ideal cleave angle?", ["<1°", "10°", "45°", "90° off"], 0, "Flat."),
          Q(
            "Clean fiber with…",
            ["99% isopropyl alcohol and lint-free wipes", "Water", "Saliva", "Shirt"],
            0,
            "Cleaning.",
          ),
          Q(
            "Bad cleaves often come from…",
            ["Dull cleaver blade", "Good blade", "Clean fiber", "Correct length"],
            0,
            "Maintenance.",
          ),
        ],
        orderLab(
          "Order fiber preparation for splicing.",
          [
            "Slide the splice protection sleeve onto the fiber",
            "Strip the buffer and 250 µm coating",
            "Clean the bare fiber with IPA",
            "Cleave at the correct length",
            "Place fiber in the splicer holder without touching the end",
            "Splice and check estimated loss",
          ],
          "Don't forget the sleeve first!",
        ),
      ),
      L(
        "fo-fusion",
        "Fusion splicing",
        10,
        "Fusion splicing melts two fibers together with an electric arc for the lowest loss.",
        [
          UL(
            "Core alignment splicers for best results.",
            "Typical loss 0.02–0.05 dB.",
            "Splicer estimates loss; OTDR verifies.",
            "Heat-shrink protection sleeve over splice.",
            "Organise splices in trays.",
            "Record fiber numbers and losses.",
          ),
        ],
        {
          about: [
            "Splice failures: bubbles, misalignment, fat/thin joints from wrong arc power or dirty electrodes.",
            "Arc calibration should be done regularly, especially with altitude/temperature changes (e.g. Arusha vs Dar).",
            "Splice trays hold fibers in neat loops with correct bend radius.",
          ],
          steps: [
            "Prepare fibers.",
            "Load splicer.",
            "Run splice.",
            "Check estimated loss/proof test.",
            "Heat shrink and tray.",
          ],
          example:
            "A team splices a 48-fiber cable at a closure, recording each splice's estimated loss; OTDR later confirms all under 0.08 dB.",
          mistakes: ["Forgetting the sleeve.", "Dirty electrodes.", "Poor tray management."],
          practice: ["Splice 10 fibers.", "Calibrate arc.", "Organise a tray."],
        },
        [
          Q("Typical fusion splice loss?", ["0.02–0.05 dB", "3 dB", "1 dB", "10 dB"], 0, "Low."),
          Q(
            "Protection after splicing?",
            ["Heat-shrink sleeve", "Tape", "Nothing", "Glue only"],
            0,
            "Sleeve.",
          ),
          Q(
            "Arc calibration needed with…",
            ["Altitude/temperature changes", "New jacket colour", "Moon phases", "Never"],
            0,
            "Conditions.",
          ),
        ],
        calcLab(
          "Splice loss totals.",
          [
            { label: "24 splices × 0.04 dB (dB)", answer: 0.96, tol: 0, unit: "dB" },
            {
              label: "Average if total measured 1.2 dB for 24 splices (dB)",
              answer: 0.05,
              tol: 0,
              unit: "dB",
            },
            {
              label: "Splices in 30 km with 4 km reels (joins between reels)",
              answer: 7,
              tol: 0,
              unit: "",
            },
          ],
          "24 × 0.04; 1.2/24; ceil(30/4) − 1 = 7.",
        ),
      ),
      L(
        "fo-mechanical",
        "Mechanical splices and field connectors",
        8,
        "Mechanical options join fibers without a fusion splicer.",
        [
          UL(
            "Mechanical splice: aligns fibers in a gel-filled V-groove.",
            "Loss typically 0.1–0.5 dB.",
            "Fast connectors (field-installable SC/APC) for FTTH drops.",
            "Lower equipment cost, quicker training.",
            "Higher loss and reflection than fusion.",
            "Good for emergency restoration and FTTH.",
          ),
        ],
        {
          about: [
            "FTTH installers often use fast connectors on drop cables at the customer premises.",
            "Pre-terminated drop cables with factory connectors reduce field work and loss.",
            "For backbones, fusion splicing remains standard.",
          ],
          steps: [
            "Prepare and cleave fiber.",
            "Insert into connector until bowing.",
            "Lock the clamp.",
            "Assemble housing.",
            "Test with power meter.",
          ],
          example:
            "An installer finishes 10 FTTH drops a day using fast SC/APC connectors and a VFL check.",
          mistakes: [
            "Poor cleave in fast connectors.",
            "Using mechanical splices on backbones.",
            "Not testing.",
          ],
          practice: [
            "Install a fast connector.",
            "Compare losses with fusion.",
            "Test with a power meter.",
          ],
        },
        [
          Q(
            "Mechanical splice loss range?",
            ["0.1–0.5 dB", "0.01 dB", "5 dB", "20 dB"],
            0,
            "Higher than fusion.",
          ),
          Q(
            "Fast connectors are popular for…",
            ["FTTH drops", "Undersea cables", "DWDM backbones", "Copper"],
            0,
            "Field.",
          ),
          Q(
            "Backbones use…",
            ["Fusion splicing", "Mechanical splices", "Tape", "Glue"],
            0,
            "Lowest loss.",
          ),
        ],
        matchLab(
          "Fusion or mechanical/fast connector?",
          ["Fusion splice", "Mechanical/fast connector"],
          [
            ["96-fiber backbone closure", "Fusion splice"],
            ["Single FTTH drop at customer house", "Mechanical/fast connector"],
            ["DWDM long-haul link", "Fusion splice"],
            ["Emergency temporary repair", "Mechanical/fast connector"],
            ["Data centre pigtails on trunk cable", "Fusion splice"],
            ["Installer without a splicer", "Mechanical/fast connector"],
          ],
          "Loss requirements and tools.",
        ),
      ),
      L(
        "fo-colours",
        "Fiber colour codes (TIA-598)",
        8,
        "Colour codes identify fibers and tubes in multi-fiber cables.",
        [
          TABLE(
            ["#", "Colour", "#", "Colour"],
            ["1", "Blue", "7", "Red"],
            ["2", "Orange", "8", "Black"],
            ["3", "Green", "9", "Yellow"],
            ["4", "Brown", "10", "Violet"],
            ["5", "Slate (grey)", "11", "Rose (pink)"],
            ["6", "White", "12", "Aqua"],
          ),
        ],
        {
          about: [
            "Tubes follow the same sequence: tube 1 blue, tube 2 orange, etc. Fiber 15 is tube 2 (orange), fiber 3 (green) in a 12-per-tube cable.",
            "Some manufacturers or countries use different schemes; always check cable documentation.",
            "Mnemonic: Blue Orange Green Brown Slate White Red Black Yellow Violet Rose Aqua.",
          ],
          steps: [
            "Identify tube colour.",
            "Identify fiber colour.",
            "Calculate fiber number.",
            "Record in splice plan.",
            "Label.",
          ],
          example:
            "A splice plan says 'fiber 27': tube 3 (green), fiber 3 (green). The technician finds it immediately.",
          mistakes: ["Assuming all vendors use TIA-598.", "Miscounting tubes.", "No splice plan."],
          practice: ["Memorise 12 colours.", "Calculate fiber numbers.", "Read a splice plan."],
        },
        [
          Q("Fiber 1 colour?", ["Blue", "Orange", "White", "Red"], 0, "TIA-598."),
          Q("Fiber 12 colour?", ["Aqua", "Rose", "Violet", "Black"], 0, "Last."),
          Q(
            "Fiber 15 (12 per tube) is…",
            ["Tube 2 orange, fiber 3 green", "Tube 1 blue, fiber 15", "Tube 3, fiber 1", "Tube 15"],
            0,
            "Calculation.",
          ),
        ],
        orderLab(
          "Arrange the first 12 TIA-598 fiber colours in order.",
          [
            "Blue",
            "Orange",
            "Green",
            "Brown",
            "Slate",
            "White",
            "Red",
            "Black",
            "Yellow",
            "Violet",
            "Rose",
            "Aqua",
          ],
          "Blue Orange Green Brown Slate White Red Black Yellow Violet Rose Aqua.",
        ),
      ),
      L(
        "fo-closures",
        "Closures, ODFs and patch panels",
        8,
        "Fibers are managed and protected at joints and termination points.",
        [
          UL(
            "Splice closures (dome/inline) for outdoor joints.",
            "FDB/FAT boxes on poles/walls for FTTH distribution.",
            "ODF (optical distribution frame) in exchanges.",
            "Patch panels in buildings and data centres.",
            "Pigtails spliced to cables, connectors in adapters.",
            "Labelling and documentation.",
          ),
        ],
        {
          about: [
            "Closures must be sealed against water and dust; poor sealing causes moisture-related losses.",
            "Pigtails are factory-terminated short fibers spliced onto cable fibers to provide connectors in panels.",
            "ODF port maps link physical ports to customers or circuits.",
          ],
          steps: [
            "Choose closure/panel.",
            "Prepare cables.",
            "Splice pigtails.",
            "Organise trays.",
            "Seal and label.",
          ],
          example:
            "An FTTH FAT box on a pole holds a 1:8 splitter feeding eight homes with SC/APC drop connections.",
          mistakes: ["Poor sealing.", "No labels.", "Overfilled trays."],
          practice: ["Identify closure types.", "Plan pigtail splicing.", "Make an ODF port map."],
        },
        [
          Q(
            "ODF is used in…",
            ["Exchanges/central offices", "Homes only", "Cars", "Phones"],
            0,
            "Distribution frame.",
          ),
          Q(
            "Pigtails provide…",
            ["Connectors on spliced cable fibers", "Power", "Wi-Fi", "Cooling"],
            0,
            "Termination.",
          ),
          Q(
            "Closures must be…",
            ["Sealed against water", "Open for air", "Painted", "Ignored"],
            0,
            "Protection.",
          ),
        ],
        matchLab(
          "Match location to equipment.",
          ["Splice closure", "FAT/FDB box", "ODF/patch panel"],
          [
            ["Underground joint between two cables", "Splice closure"],
            ["Pole box feeding 8 homes", "FAT/FDB box"],
            ["ISP exchange rack", "ODF/patch panel"],
            ["Inline aerial joint", "Splice closure"],
            ["Apartment floor distribution", "FAT/FDB box"],
            ["Data centre fiber termination", "ODF/patch panel"],
          ],
          "Joint, distribution, termination.",
        ),
      ),
      L(
        "fo-ftth",
        "FTTH and GPON architecture",
        10,
        "FTTH brings fiber into homes using passive optical networks (PON).",
        [
          UL(
            "OLT (optical line terminal) at the ISP.",
            "Feeder fiber to splitters.",
            "Passive splitters (1:8, 1:16, 1:32, 1:64).",
            "Distribution and drop fibers.",
            "ONT/ONU at the customer.",
            "GPON: 2.5 Gbps down / 1.25 up shared; XGS-PON: 10 Gbps symmetric.",
          ),
        ],
        {
          about: [
            "Splitter loss: 1:2 ≈ 3.5 dB, 1:4 ≈ 7 dB, 1:8 ≈ 10.5 dB, 1:16 ≈ 13.5 dB, 1:32 ≈ 17 dB, 1:64 ≈ 20.5 dB.",
            "GPON class B+ budget is 13–28 dB; ONT receive range roughly −8 to −27 dBm.",
            "Bandwidth is shared: 2.5 Gbps across 32 users averages ~78 Mbps each at full contention.",
          ],
          steps: [
            "Plan OLT and splitter locations.",
            "Calculate losses.",
            "Install feeder/distribution.",
            "Install drops and ONTs.",
            "Test power at ONT.",
          ],
          example:
            "An ISP uses a 1:4 splitter at a cabinet and 1:8 splitters in pole FATs (total 1:32), serving 32 homes per PON port.",
          mistakes: [
            "Ignoring splitter losses.",
            "Too many splits for distance.",
            "UPC connectors in APC system.",
          ],
          practice: [
            "Calculate a PON budget.",
            "Draw an FTTH tree.",
            "Compute per-user bandwidth.",
          ],
        },
        [
          Q(
            "PON splitters are…",
            ["Passive (no power)", "Powered switches", "Routers", "Amplifiers"],
            0,
            "Passive.",
          ),
          Q("1:32 splitter loss ≈", ["17 dB", "3 dB", "32 dB", "1 dB"], 0, "Typical."),
          Q("Customer device?", ["ONT", "OLT", "ODF", "OTDR"], 0, "Terminal."),
        ],
        calcLab(
          "PON budget: OLT +4 dBm, 15 km at 0.35 dB/km, 1:4 (7 dB) + 1:8 (10.5 dB), 6 connectors × 0.3 dB.",
          [
            { label: "Fiber loss (dB)", answer: 5.25, tol: 0, unit: "dB" },
            { label: "Total loss (dB)", answer: 24.55, tol: 0.001, unit: "dB" },
            { label: "Received power at ONT (dBm)", answer: -20.55, tol: 0.001, unit: "dBm" },
          ],
          "15 × 0.35; 5.25 + 17.5 + 1.8; 4 − 24.55.",
        ),
      ),
      L(
        "fo-budget",
        "Link loss budgets",
        9,
        "A loss budget predicts whether a link will work and sets test pass/fail limits.",
        [
          UL(
            "Fiber loss = length × dB/km.",
            "Connector pairs × loss each (e.g. 0.5 dB design).",
            "Splices × loss each (e.g. 0.1 dB design).",
            "Splitters/other components.",
            "Safety margin (2–3 dB) for ageing and repairs.",
            "Compare with transceiver power budget.",
          ),
        ],
        {
          about: [
            "Power budget = transmitter minimum power − receiver sensitivity. The link loss plus margin must be less than this.",
            "Example 10G-LR: Tx −8.2 dBm min, Rx sensitivity −14.4 dBm → power budget ≈ 6.2 dB.",
            "Tested loss should be at or below calculated budget; higher values reveal faults.",
          ],
          steps: [
            "List components.",
            "Calculate each loss.",
            "Sum.",
            "Add margin.",
            "Compare with transceiver budget.",
          ],
          example:
            "A 10 km SM link: 3.5 dB fiber + 1 dB connectors + 0.3 dB splices = 4.8 dB, plus 1 dB margin = 5.8 dB < 6.2 dB budget: OK for 10G-LR.",
          mistakes: ["No margin.", "Using typical instead of max values.", "Ignoring patch cords."],
          practice: ["Calculate 3 budgets.", "Compare with transceiver specs.", "Set test limits."],
        },
        [
          Q(
            "Power budget =",
            ["Tx min power − Rx sensitivity", "Tx + Rx", "Fiber length × 2", "Connectors only"],
            0,
            "Available loss.",
          ),
          Q(
            "Safety margin typically…",
            ["2–3 dB", "0 dB", "20 dB", "100 dB"],
            0,
            "Ageing/repairs.",
          ),
          Q(
            "Tested loss above budget indicates…",
            ["A fault or bad component", "Perfect link", "Nothing", "Faster link"],
            0,
            "Investigate.",
          ),
        ],
        calcLab(
          "10 km SM link at 1310 nm (0.35 dB/km), 2 connector pairs × 0.5 dB, 3 splices × 0.1 dB.",
          [
            { label: "Fiber loss (dB)", answer: 3.5, tol: 0, unit: "dB" },
            { label: "Total link loss (dB)", answer: 4.8, tol: 0, unit: "dB" },
            { label: "Remaining vs 6.2 dB power budget (dB)", answer: 1.4, tol: 0, unit: "dB" },
          ],
          "10 × 0.35; 3.5 + 1 + 0.3; 6.2 − 4.8.",
        ),
      ),
    ]),
    chapter("Testing, troubleshooting and applications", "advanced", [
      L(
        "fo-cleaning",
        "Inspecting and cleaning connectors",
        9,
        "Dirty connectors are the number one cause of fiber problems.",
        [
          UL(
            "Inspect before you connect (IBYC).",
            "Use fiber scopes/video probes.",
            "Dry cleaning: one-click cleaners, cassette cleaners.",
            "Wet-dry method for stubborn dirt.",
            "Clean both sides (patch cord and port).",
            "Keep dust caps on unused connectors.",
          ),
        ],
        {
          about: [
            "A single dust particle on a 9 µm core can block light and cause high loss or reflection; scratches can be permanent.",
            "IEC 61300-3-35 defines pass/fail zones for connector end-faces.",
            "Bulkhead ports in panels are often dirty; use one-click cleaners designed for adapters.",
          ],
          steps: ["Inspect.", "Clean if dirty.", "Re-inspect.", "Connect.", "Cap unused ends."],
          example:
            "An ONT reading −29 dBm (no service) improves to −20 dBm after cleaning the SC/APC connector at the wall outlet.",
          mistakes: [
            "Connecting without inspecting.",
            "Blowing on connectors.",
            "Cleaning only one side.",
          ],
          practice: [
            "Inspect 5 connectors.",
            "Practise one-click cleaning.",
            "Compare before/after power.",
          ],
        },
        [
          Q(
            "IBYC means…",
            [
              "Inspect before you connect",
              "Install before you clean",
              "Internet backbone yield check",
              "None",
            ],
            0,
            "Best practice.",
          ),
          Q(
            "Clean…",
            ["Both connector and port", "Only one side", "Neither", "With breath"],
            0,
            "Both.",
          ),
          Q(
            "Most common fiber problem?",
            ["Dirty connectors", "Too much bandwidth", "Wrong colours", "Moon"],
            0,
            "Contamination.",
          ),
        ],
        orderLab(
          "Order the connector cleaning process.",
          [
            "Inspect the end-face with a scope",
            "Dry clean with a one-click/cassette cleaner",
            "Re-inspect the end-face",
            "If still dirty, wet-dry clean and inspect again",
            "Connect to a clean port",
            "Cap unused connectors",
          ],
          "Inspect–clean–inspect.",
        ),
      ),
      L(
        "fo-power-meter",
        "Light source and power meter testing",
        9,
        "Insertion loss testing with a light source and power meter (OLTS) measures total link loss.",
        [
          UL(
            "Set reference with test cords (1-jumper method).",
            "Measure at system wavelengths (1310/1550 SM).",
            "Loss = reference power − measured power.",
            "Compare with loss budget.",
            "Test both directions if required.",
            "Record results per fiber.",
          ),
        ],
        {
          about: [
            "Example: reference −5.0 dBm, measured −9.3 dBm → link loss 4.3 dB.",
            "PON power meters measure live 1490/1550 nm downstream at the ONT location without disconnecting service (pass-through).",
            "Bad references (dirty test cords) make all results wrong; clean and verify references.",
          ],
          steps: [
            "Clean test cords.",
            "Set reference.",
            "Connect to link.",
            "Measure.",
            "Record and compare.",
          ],
          example:
            "A contractor certifies 48 fibers with OLTS, producing a report showing all below the 4.8 dB budget.",
          mistakes: ["Wrong wavelength.", "Dirty reference cords.", "No records."],
          practice: ["Set a reference.", "Measure a link.", "Fill a test report."],
        },
        [
          Q(
            "Loss =",
            ["Reference − measured power", "Measured + reference", "Length × 2", "Random"],
            0,
            "Difference.",
          ),
          Q(
            "SM test wavelengths?",
            ["1310 and 1550 nm", "850 nm only", "650 nm", "2.4 GHz"],
            0,
            "System.",
          ),
          Q(
            "PON power meters measure…",
            ["Live downstream wavelengths", "Copper voltage", "Wi-Fi", "Nothing"],
            0,
            "In-service.",
          ),
        ],
        calcLab(
          "Insertion loss tests (reference −5.0 dBm).",
          [
            { label: "Measured −9.3 dBm: loss (dB)", answer: 4.3, tol: 0, unit: "dB" },
            { label: "Measured −11.8 dBm: loss (dB)", answer: 6.8, tol: 0, unit: "dB" },
            {
              label: "Excess over 4.8 dB budget for the second (dB)",
              answer: 2,
              tol: 0,
              unit: "dB",
            },
          ],
          "−5 − (−9.3); −5 − (−11.8); 6.8 − 4.8.",
        ),
      ),
      L(
        "fo-otdr",
        "OTDR testing",
        10,
        "An Optical Time-Domain Reflectometer sends pulses and analyses backscatter to map the fiber.",
        [
          UL(
            "Shows distance to events: connectors, splices, bends, breaks.",
            "Event loss and reflectance measured.",
            "Launch and receive cables remove dead zones.",
            "Pulse width: short for resolution, long for distance.",
            "Group index (IOR) setting affects distance accuracy.",
            "Bidirectional testing averages splice loss.",
          ),
        ],
        {
          about: [
            "Distance = (c × time) ÷ (2 × n): the pulse travels out and back. With n = 1.468, a reflection after 98 µs is about 10 km away.",
            "Splices appear as small drops (non-reflective), connectors as spikes (reflective), breaks as a large reflection then noise.",
            "Gainers (apparent gain) appear at splices between fibers of different backscatter; average bidirectional results.",
          ],
          steps: [
            "Connect launch cable.",
            "Set wavelength, range, pulse width, IOR.",
            "Acquire trace.",
            "Analyse events.",
            "Save and report.",
          ],
          example:
            "After road works, an OTDR shows a break at 3.42 km; the crew finds the cut exactly near a new culvert and repairs it.",
          mistakes: ["No launch cable.", "Wrong IOR.", "Misreading ghosts as faults."],
          practice: [
            "Calculate distances from time.",
            "Interpret sample traces.",
            "Set pulse widths.",
          ],
        },
        [
          Q(
            "Reflective spike usually is…",
            ["Connector or break", "Fusion splice", "Clean fiber", "Nothing"],
            0,
            "Reflectance.",
          ),
          Q(
            "Launch cable removes…",
            ["Dead zone near OTDR", "Loss", "Splices", "Distance"],
            0,
            "Visibility.",
          ),
          Q(
            "Long pulse width gives…",
            ["More range, less resolution", "More resolution", "No change", "Shorter range"],
            0,
            "Trade-off.",
          ),
        ],
        calcLab(
          "OTDR distance (c = 300,000 km/s, n = 1.468).",
          [
            { label: "Speed in fiber (km/s)", answer: 204360, tol: 0.003, unit: "km/s" },
            { label: "Distance for 98 µs round trip (km)", answer: 10.01, tol: 0.003, unit: "km" },
            { label: "Distance for 33.5 µs (km)", answer: 3.423, tol: 0.003, unit: "km" },
          ],
          "300000/1.468; 204360 × 98e-6 / 2; 204360 × 33.5e-6 / 2.",
        ),
      ),
      L(
        "fo-troubleshoot",
        "Troubleshooting with VFL and tools",
        9,
        "Systematic troubleshooting finds faults quickly.",
        [
          UL(
            "Visual fault locator (650 nm red light) shows breaks/bends glowing.",
            "VFL works for short distances (few km) and in patch areas.",
            "Power meter checks received levels.",
            "OTDR locates distant faults.",
            "Check labels and patching first.",
            "Common faults: dirty connectors, bends, breaks, wrong polarity (Tx/Rx swapped).",
          ),
        ],
        {
          about: [
            "Duplex links need Tx to Rx crossover; swapped polarity gives no link even with perfect fibers.",
            "VFL light glowing through a jacket at a bend or crack pinpoints the problem.",
            "Start simple: right port? clean? correct type (SM/MM, APC/UPC)? then measure.",
          ],
          steps: [
            "Check patching/labels.",
            "Inspect and clean.",
            "Use VFL for continuity.",
            "Measure power.",
            "OTDR for distance.",
          ],
          example:
            "A new 10G link stays down; swapping the LC duplex polarity at one end brings it up instantly.",
          mistakes: ["Jumping to OTDR first.", "Ignoring polarity.", "Looking into VFL output."],
          practice: [
            "Trace a patch cord with VFL.",
            "Fix a polarity issue.",
            "Write a troubleshooting checklist.",
          ],
        },
        [
          Q(
            "VFL wavelength?",
            ["650 nm visible red", "1550 nm", "1310 nm", "850 nm"],
            0,
            "Visible.",
          ),
          Q(
            "Duplex link down with good fibers →",
            ["Check Tx/Rx polarity", "Replace building", "Change DNS", "Nothing"],
            0,
            "Crossover.",
          ),
          Q("Distant break location?", ["OTDR", "VFL", "Multimeter", "Eyes"], 0, "Range."),
        ],
        matchLab(
          "Match symptom to likely fault.",
          ["Dirty connector", "Polarity swap", "Break/macrobend"],
          [
            ["Loss high, fixed after cleaning", "Dirty connector"],
            ["Link down, both fibers test fine", "Polarity swap"],
            ["VFL light glows through jacket", "Break/macrobend"],
            ["Scope shows debris on end-face", "Dirty connector"],
            ["Tx connected to Tx", "Polarity swap"],
            ["OTDR shows end of fiber at 2.1 km on a 5 km link", "Break/macrobend"],
          ],
          "Clean, swap, locate.",
        ),
      ),
      L(
        "fo-transceivers",
        "Transceivers (SFP, SFP+, QSFP)",
        8,
        "Transceivers convert electrical signals to light in switches and routers.",
        [
          TABLE(
            ["Module", "Speed", "Example reach"],
            ["SFP 1000BASE-LX", "1 Gbps", "10 km SM 1310 nm"],
            ["SFP+ 10GBASE-SR", "10 Gbps", "300–400 m MM 850 nm"],
            ["SFP+ 10GBASE-LR", "10 Gbps", "10 km SM"],
            ["BiDi SFP", "1/10 Gbps", "One fiber, two wavelengths"],
            ["QSFP28", "100 Gbps", "SR4/LR4 variants"],
          ),
        ],
        {
          about: [
            "BiDi modules use different wavelengths each direction on one fiber (e.g. 1310/1550), and must be installed in matched pairs.",
            "Digital Diagnostics (DOM/DDM) report Tx/Rx power and temperature, helpful for monitoring.",
            "Vendor compatibility: some switches require coded modules.",
          ],
          steps: [
            "Determine speed and distance.",
            "Choose fiber type and wavelength.",
            "Match pairs (BiDi).",
            "Check compatibility.",
            "Monitor DOM.",
          ],
          example:
            "An ISP uses BiDi SFPs to connect two sites on a single available fiber, saving the second fiber for redundancy.",
          mistakes: ["Mismatched BiDi pairs.", "SR modules on SM fiber.", "Ignoring DOM alarms."],
          practice: [
            "Read DOM values on a switch.",
            "Choose modules for 3 links.",
            "Explain BiDi.",
          ],
        },
        [
          Q(
            "10 km SM 10G module?",
            ["10GBASE-LR", "10GBASE-SR", "1000BASE-T", "QSFP SR4"],
            0,
            "Long reach.",
          ),
          Q(
            "BiDi modules need…",
            ["Matched opposite-wavelength pairs", "Two fibers", "Copper", "Nothing"],
            0,
            "Pairs.",
          ),
          Q(
            "DOM reports…",
            ["Tx/Rx power and temperature", "IP addresses", "Passwords", "Colours"],
            0,
            "Diagnostics.",
          ),
        ],
        matchLab(
          "Choose the transceiver.",
          ["10GBASE-SR", "10GBASE-LR", "BiDi SFP"],
          [
            ["10G between racks 50 m on OM4", "10GBASE-SR"],
            ["10G link 8 km on SM duplex", "10GBASE-LR"],
            ["Only one fiber available between sites", "BiDi SFP"],
            ["Data centre aqua cords", "10GBASE-SR"],
            ["Campus buildings 2 km apart on yellow fiber", "10GBASE-LR"],
            ["Save a fiber on a leased dark fiber pair", "BiDi SFP"],
          ],
          "Distance, fiber type, fiber count.",
        ),
      ),
      L(
        "fo-wdm",
        "WDM, CWDM and DWDM",
        8,
        "Wavelength division multiplexing sends many signals on one fiber using different colours of light.",
        [
          UL(
            "CWDM: up to 18 channels, 20 nm spacing (1270–1610 nm).",
            "DWDM: 40–96+ channels, 0.8 nm (100 GHz) or 0.4 nm spacing.",
            "Passive mux/demux filters.",
            "EDFA amplifiers boost DWDM over long distances.",
            "Increases capacity without new cables.",
            "Used by backbone and metro networks.",
          ),
        ],
        {
          about: [
            "With 80 DWDM channels at 100 Gbps each, one fiber carries 8 Tbps.",
            "CWDM is cheaper and suits metro/short links; DWDM is used for long haul and high capacity.",
            "Mux/demux insertion losses must be included in budgets.",
          ],
          steps: [
            "Assess capacity need.",
            "Choose CWDM/DWDM.",
            "Plan channels.",
            "Include mux losses.",
            "Install and test per channel.",
          ],
          example:
            "A metro operator adds 8 CWDM channels to an existing fiber pair, avoiding costly new trenching.",
          mistakes: ["Ignoring mux loss.", "Wrong channel optics.", "Mixing grids."],
          practice: [
            "Calculate total capacity.",
            "List CWDM wavelengths.",
            "Add mux loss to a budget.",
          ],
        },
        [
          Q("CWDM channel spacing?", ["20 nm", "0.8 nm", "100 nm", "1 nm"], 0, "Coarse."),
          Q("DWDM amplifiers?", ["EDFA", "VFL", "OTDR", "ODF"], 0, "Erbium."),
          Q(
            "WDM increases capacity by…",
            [
              "Using multiple wavelengths on one fiber",
              "Thicker fiber",
              "More connectors",
              "Copper",
            ],
            0,
            "Multiplexing.",
          ),
        ],
        calcLab(
          "WDM capacity.",
          [
            { label: "80 channels × 100 Gbps (Tbps)", answer: 8, tol: 0, unit: "Tbps" },
            {
              label: "CWDM channels from 1270 to 1610 nm at 20 nm spacing",
              answer: 18,
              tol: 0,
              unit: "",
            },
            { label: "8 CWDM channels × 10 Gbps (Gbps)", answer: 80, tol: 0, unit: "Gbps" },
          ],
          "80 × 100/1000; (1610 − 1270)/20 + 1; 8 × 10.",
        ),
      ),
      L(
        "fo-careers",
        "Fiber projects and careers in Tanzania",
        7,
        "Fiber rollout creates jobs for installers, splicers, testers and planners.",
        [
          UL(
            "FTTH installers and splicing technicians.",
            "OTDR/test engineers.",
            "Network planners (GIS, design).",
            "Project supervisors and safety officers.",
            "Certifications (e.g. FOA CFOT) and vendor training.",
            "Entrepreneurship: subcontracting for ISPs.",
          ),
        ],
        {
          about: [
            "Operators and contractors expanding FTTH, backbone and tower fiberisation hire skilled technicians.",
            "A starter toolkit: stripper, cleaver, VFL, power meter, cleaning kit; fusion splicers and OTDRs are larger investments.",
            "Quality and documentation (test reports, photos) build trust with clients.",
          ],
          steps: [
            "Build skills.",
            "Get certified.",
            "Assemble toolkit.",
            "Gain experience.",
            "Grow into specialised roles.",
          ],
          example:
            "A DIT graduate starts as an FTTH installer, learns splicing and OTDR, and later forms a small subcontracting team.",
          mistakes: ["No documentation.", "Cheap unreliable tools.", "Ignoring safety."],
          practice: ["Price a starter toolkit.", "Research certifications.", "Plan a career path."],
        },
        [
          Q(
            "Fiber certification example?",
            ["FOA CFOT", "CCNA only", "ACCA", "TOEFL"],
            0,
            "Fiber Optic Association.",
          ),
          Q(
            "Starter toolkit includes…",
            [
              "Stripper, cleaver, VFL, power meter, cleaning kit",
              "Only a hammer",
              "Nothing",
              "Soldering iron only",
            ],
            0,
            "Basics.",
          ),
          Q(
            "Client trust grows with…",
            ["Quality and documentation", "Speed only", "Cheap tools", "Skipping tests"],
            0,
            "Professionalism.",
          ),
        ],
        calcLab(
          "Installer business estimate.",
          [
            {
              label: "8 FTTH installs/day × TSh 35,000 (TSh/day)",
              answer: 280000,
              tol: 0,
              unit: "TSh",
            },
            { label: "Monthly for 22 days (TSh)", answer: 6160000, tol: 0, unit: "TSh" },
            {
              label: "Toolkit TSh 3,080,000 payback (days of work)",
              answer: 11,
              tol: 0,
              unit: "days",
            },
          ],
          "8 × 35k; × 22; 3.08M/280k.",
        ),
      ),
      L(
        "fo-capstone",
        "Capstone: FTTH project plan and test report",
        10,
        "Plan a small FTTH deployment and prepare a professional test report.",
        [
          UL(
            "Area survey and customer count.",
            "Architecture: OLT port, splitter levels.",
            "Cable route and types.",
            "Loss budget per worst-case customer.",
            "Installation and safety plan.",
            "Test plan and results (power meter/OTDR).",
          ),
        ],
        {
          about: [
            "Worst-case budget uses the farthest customer with all splitters and connectors.",
            "Test reports include fiber IDs, wavelengths, losses, OTDR traces and pass/fail.",
            "Handover includes as-built drawings and splice records.",
          ],
          steps: ["Survey.", "Design.", "Budget.", "Install and test.", "Report and hand over."],
          example:
            "Students plan FTTH for a 30-house estate with a 1:32 split, showing worst-case received power of −21 dBm.",
          mistakes: ["No worst-case calculation.", "Missing as-built records.", "No safety plan."],
          practice: ["Choose an area.", "Complete the plan.", "Write the report."],
        },
        [
          Q(
            "Loss budget should use…",
            [
              "Worst-case (farthest) customer",
              "Closest customer",
              "Average guess",
              "No calculation",
            ],
            0,
            "Design.",
          ),
          Q(
            "Handover includes…",
            ["As-built drawings and splice records", "Only invoice", "Nothing", "Photos only"],
            0,
            "Documentation.",
          ),
          Q(
            "Test report includes…",
            [
              "Fiber IDs, wavelengths, losses, pass/fail",
              "Only colours",
              "Customer names only",
              "Nothing",
            ],
            0,
            "Evidence.",
          ),
        ],
        writeLab(
          "Write a short FTTH test report summary (50–150 words): area, number of customers, split ratio, worst-case received power, test method and pass/fail result.",
          [
            {
              type: "any",
              words: ["1:8", "1:16", "1:32", "1:64", "split"],
              label: "States split ratio",
            },
            { type: "any", words: ["dbm"], label: "Gives received power in dBm" },
            { type: "any", words: ["otdr", "power meter", "olts"], label: "Mentions test method" },
            { type: "any", words: ["pass", "fail"], label: "Gives pass/fail" },
            { type: "minWords", n: 50, label: "At least 50 words" },
            { type: "maxWords", n: 150, label: "At most 150 words" },
          ],
          "Area + customers + split + power + method + result.",
          {
            rows: 7,
            example:
              "FTTH test summary, Mbezi Beach Block C, 30 homes. Architecture: one GPON port with 1:4 cabinet splitter and 1:8 pole FATs (1:32 total), SC/APC throughout. Worst-case customer at 3.2 km measured −21.4 dBm at 1490 nm with a PON power meter (budget limit −27 dBm). All 30 drops tested with OLTS at 1310/1550 nm; maximum loss 23.9 dB against 25.0 dB design. OTDR traces show no bends or reflective faults. Result: PASS. As-built drawings and splice records handed over.",
          },
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "Fiber traps light by…",
      ["Total internal reflection", "Magnetism", "Electric current", "Mirrors"],
      0,
      "Optics.",
    ),
    Q("Single-mode core diameter?", ["~9 µm", "50 µm", "62.5 µm", "125 µm"], 0, "SM."),
    Q(
      "Green connector indicates…",
      ["APC polish", "UPC polish", "Multimode", "Copper"],
      0,
      "Colour code.",
    ),
    Q("0 dBm equals…", ["1 mW", "0 mW", "1 W", "10 mW"], 0, "Reference."),
    Q(
      "+3 dBm transmitted, 18 dB loss → received…",
      ["−15 dBm", "+21 dBm", "−21 dBm", "15 dBm"],
      0,
      "Subtract.",
    ),
    Q("Typical fusion splice loss?", ["0.02–0.05 dB", "3 dB", "1 dB", "10 dB"], 0, "Low."),
    Q("TIA-598 fiber 1 colour?", ["Blue", "Orange", "Green", "White"], 0, "Colour code."),
    Q("1:32 splitter loss ≈", ["17 dB", "3 dB", "32 dB", "1 dB"], 0, "Typical."),
    Q(
      "Most common fiber fault?",
      ["Dirty connectors", "Too much light", "Wrong jacket colour", "Excess bandwidth"],
      0,
      "Contamination.",
    ),
    Q(
      "Tool to locate a break 12 km away?",
      ["OTDR", "VFL", "Multimeter", "Cable tester"],
      0,
      "Reflectometry.",
    ),
    Q("GPON downstream wavelength?", ["1490 nm", "1310 nm", "850 nm", "650 nm"], 0, "PON."),
    Q(
      "Never do this with fiber ends:",
      ["Look into them", "Clean them", "Inspect with a scope", "Cap them"],
      0,
      "Laser safety.",
    ),
  ],
};
