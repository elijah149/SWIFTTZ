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
  slug: "basic-electrical-safety-wiring-awareness",
  app: "electrical-safety",
  title: E("Basic Electrical Safety & Wiring Awareness"),
  tagline: E(
    "Stay safe around electricity at home, school and work: how shock and fire happen, earthing, RCDs and breakers, cables and sockets, house wiring awareness, safe isolation, extension leads, generators and solar, first aid and inspection, with a practical lab in every lesson.",
  ),
  chapters: [
    chapter("Electricity and the human body", "beginner", [
      L(
        "es-why",
        "Why electrical safety matters",
        8,
        "Electricity is invisible, silent and powerful. Most electrical accidents are preventable with awareness and simple habits.",
        [
          UL(
            "Electric shock can injure or kill.",
            "Electrical faults start many building fires.",
            "Poor DIY wiring is a major cause of accidents.",
            "Children are especially at risk from open sockets and cables.",
            "Safety protects people, property and businesses.",
            "Awareness is not a licence: wiring work must be done by qualified, registered electricians.",
          ),
        ],
        {
          about: [
            "This course builds awareness: recognising hazards, using equipment safely, understanding protection devices and knowing when to call a qualified electrician. It does not qualify you to do fixed installation work.",
            "In Tanzania, electrical installation work is regulated; electricians should be licensed by EWURA and installations follow TANESCO connection requirements and Tanzanian/IEC standards.",
            "Common local hazards include overloaded multi-plugs, illegal or poor connections, exposed joints, damaged cables, water near sockets, and unsafe generator connections.",
          ],
          steps: [
            "Look for hazards around you.",
            "Report or fix simple risks (unplug damaged devices).",
            "Learn the location of your main switch.",
            "Know emergency numbers.",
            "Call qualified electricians for wiring work.",
          ],
          example:
            "A hostel fire in a student area started from a cheap multi-plug overloaded with kettles and irons. The warden now bans high-power appliances on extension boards and checks rooms monthly.",
          mistakes: [
            "Thinking 'it has always worked' means it's safe.",
            "DIY wiring without training.",
            "Ignoring warning signs like burning smells.",
          ],
          practice: [
            "Walk around your home and list 5 hazards.",
            "Find your main switch/consumer unit.",
            "Write emergency numbers on a card near the door.",
          ],
        },
        [
          Q(
            "This course qualifies you to…",
            [
              "Recognise hazards and act safely (not do licensed wiring)",
              "Wire buildings professionally",
              "Connect to TANESCO poles",
              "Repair transformers",
            ],
            0,
            "Awareness.",
          ),
          Q(
            "Who regulates electrician licensing in Tanzania?",
            ["EWURA", "TRA", "TCRA", "NEMC"],
            0,
            "Energy regulator.",
          ),
          Q(
            "A common local hazard is…",
            ["Overloaded multi-plugs", "LED bulbs", "Earthed sockets", "RCDs"],
            0,
            "Overload.",
          ),
        ],
        matchLab(
          "Safe or unsafe?",
          ["Safe", "Unsafe"],
          [
            ["Unplugging a phone charger with a cracked case", "Safe"],
            ["Plugging a kettle and iron into one cheap multi-plug", "Unsafe"],
            ["Knowing where the main switch is", "Safe"],
            ["Touching switches with wet hands", "Unsafe"],
            ["Calling a licensed electrician to add a socket", "Safe"],
            ["Hooking wires directly onto overhead lines", "Unsafe"],
          ],
          "Ask: could this cause shock or fire?",
        ),
      ),
      L(
        "es-basics",
        "Voltage, current, resistance and power in safety",
        9,
        "Understanding a few quantities explains why electricity is dangerous.",
        [
          UL(
            "Voltage (V) pushes current; mains in Tanzania is 230 V single-phase, 400 V three-phase.",
            "Current (A) through the body causes injury.",
            "Resistance (Ω) of the body falls when skin is wet.",
            "I = V ÷ R.",
            "Power (W) = V × I determines how much current appliances draw.",
            "Overcurrent heats cables and starts fires.",
          ),
        ],
        {
          about: [
            "Dry skin may have several thousand ohms of resistance; wet or broken skin can drop to around 1,000 Ω or less. At 230 V, 1,000 Ω allows 0.23 A (230 mA), far above lethal levels.",
            "Appliance current: I = P ÷ V. A 2,000 W kettle draws about 8.7 A at 230 V; an iron 1,000–2,400 W. Together they can exceed a multi-plug's rating.",
            "Heat in a cable or connection rises with I²R, so doubling current gives four times the heating in a bad joint.",
          ],
          steps: [
            "Read appliance wattage.",
            "Calculate current.",
            "Compare with socket/plug/cable ratings.",
            "Avoid wet conditions.",
            "Spread high loads across circuits.",
          ],
          example:
            "A food vendor runs a 2,000 W hotplate and a 1,500 W kettle from one 13 A extension: 15.2 A total, which overheats the lead.",
          mistakes: [
            "Thinking low voltage = always safe in wet conditions.",
            "Ignoring wattage labels.",
            "Overloading sockets.",
          ],
          practice: [
            "Calculate current for 5 appliances.",
            "Calculate body current at wet vs dry resistance.",
            "Find ratings on your extension lead.",
          ],
        },
        [
          Q(
            "Tanzania single-phase mains voltage?",
            ["230 V", "110 V", "400 V", "12 V"],
            0,
            "Standard.",
          ),
          Q(
            "Wet skin resistance is…",
            ["Lower, so more current flows", "Higher", "Same", "Infinite"],
            0,
            "Danger.",
          ),
          Q(
            "Heating in a bad joint is proportional to…",
            ["I²R", "V/R", "R/I", "1/I"],
            0,
            "Joule heating.",
          ),
        ],
        calcLab(
          "Current calculations at 230 V.",
          [
            { label: "2,000 W kettle current (A)", answer: 8.696, tol: 0.003, unit: "A" },
            { label: "Kettle + 1,500 W hotplate (A)", answer: 15.22, tol: 0.003, unit: "A" },
            { label: "Body current at 1,000 Ω (mA)", answer: 230, tol: 0, unit: "mA" },
          ],
          "2000/230; 3500/230; 230/1000 × 1000.",
        ),
      ),
      L(
        "es-shock",
        "How electric shock happens",
        9,
        "Shock happens when your body becomes part of a circuit between a live conductor and earth or another conductor.",
        [
          TABLE(
            ["Current through body (50 Hz)", "Typical effect"],
            ["~1 mA", "Tingle, perception"],
            ["~5–10 mA", "Painful, can still let go"],
            ["~10–30 mA", "Muscle contraction, may not let go"],
            ["~30–50 mA+", "Breathing difficulty, risk of heart fibrillation"],
            ["~100 mA+", "Fibrillation likely, severe burns"],
          ),
        ],
        {
          about: [
            "Paths: hand-to-hand and hand-to-feet across the chest are most dangerous because current passes the heart.",
            "Direct contact: touching a live part (bare wire, damaged socket). Indirect contact: touching a metal case that became live due to a fault, which is why earthing and RCDs matter.",
            "Shock also causes secondary injuries: falls from ladders, burns, and arc flash injuries to eyes.",
          ],
          steps: [
            "Identify live parts.",
            "Avoid becoming a path to earth (dry floor, insulated footwear).",
            "Never touch metal cases of suspected faulty appliances.",
            "Use RCD protection.",
            "Isolate before work.",
          ],
          example:
            "A woman receives a shock from a metal fridge door after a wiring fault. The house has no earth or RCD. After an electrician installs an earth and RCD, the next fault trips the RCD instantly.",
          mistakes: [
            "Thinking rubber slippers make you completely safe.",
            "Touching faulty appliances to 'test' them.",
            "Ignoring tingles from metal appliances.",
          ],
          practice: [
            "Draw current paths for direct and indirect contact.",
            "Explain why 30 mA RCDs are used.",
            "List secondary injuries.",
          ],
        },
        [
          Q(
            "Most dangerous path?",
            [
              "Across the chest (hand-to-hand or hand-to-feet)",
              "Fingertip only",
              "Through hair",
              "Through shoes",
            ],
            0,
            "Heart.",
          ),
          Q(
            "Indirect contact means…",
            [
              "Touching a metal case made live by a fault",
              "Touching a bare live wire",
              "Touching plastic",
              "Seeing a spark",
            ],
            0,
            "Fault condition.",
          ),
          Q(
            "A tingle from a metal appliance means…",
            ["Possible fault; stop using and get it checked", "Normal", "Good earth", "Nothing"],
            0,
            "Warning sign.",
          ),
        ],
        matchLab(
          "Match current level to effect.",
          ["Perception", "Can't let go", "Fibrillation risk"],
          [
            ["1 mA", "Perception"],
            ["15–25 mA", "Can't let go"],
            ["50 mA across the chest", "Fibrillation risk"],
            ["Slight tingle", "Perception"],
            ["Muscles clamp onto a wire", "Can't let go"],
            ["100 mA", "Fibrillation risk"],
          ],
          "Higher current, worse effect.",
        ),
      ),
      L(
        "es-fire",
        "Electrical fires",
        9,
        "Electrical fires start from overheating, arcing and failed equipment.",
        [
          UL(
            "Overloaded sockets and extension leads.",
            "Loose connections (high resistance → heat).",
            "Damaged or undersized cables.",
            "Faulty appliances and chargers.",
            "Arcing from damaged insulation.",
            "Heat sources near flammable materials.",
          ),
        ],
        {
          about: [
            "Warning signs: burning smell, discoloured or warm sockets/plugs, flickering lights, buzzing, frequent breaker trips, melted plastic.",
            "For electrical fires: switch off power at the main switch if safe, use a CO₂ or dry powder extinguisher, never water on live equipment, evacuate and call the Fire and Rescue Force (114).",
            "Charging phones/power banks on beds or sofas traps heat; cheap chargers without protection are a common cause.",
          ],
          steps: [
            "Recognise warning signs.",
            "Unplug or switch off.",
            "Use the right extinguisher.",
            "Evacuate if fire grows.",
            "Call emergency services.",
          ],
          example:
            "A shop owner notices a brown, warm socket. An electrician finds a loose terminal that had been arcing; tightening/replacing it prevents a fire.",
          mistakes: [
            "Water on electrical fires.",
            "Ignoring burning smells.",
            "Charging on soft furnishings overnight.",
          ],
          practice: [
            "Locate the nearest extinguisher and check its type.",
            "List warning signs in your home.",
            "Plan an evacuation route.",
          ],
        },
        [
          Q(
            "Extinguisher for electrical fires?",
            ["CO₂ or dry powder", "Water", "Foam on live equipment", "Sand only always"],
            0,
            "Non-conductive.",
          ),
          Q(
            "Fire and Rescue number in Tanzania?",
            ["114", "911", "999", "112 only"],
            0,
            "Emergency.",
          ),
          Q(
            "Brown, warm socket indicates…",
            ["Loose connection/overheating", "Normal use", "New paint", "Good earth"],
            0,
            "Warning.",
          ),
        ],
        orderLab(
          "Order the response to an electrical fire in a small room.",
          [
            "Raise the alarm and alert others",
            "Switch off power at the main switch if safe",
            "Use a CO₂ or dry powder extinguisher if the fire is small",
            "Evacuate and close the door if the fire grows",
            "Call Fire and Rescue on 114",
            "Do not re-enter; wait for responders",
          ],
          "People first, then power off, then fight only if small.",
        ),
      ),
      L(
        "es-wet",
        "Water, outdoors and damp locations",
        8,
        "Water and electricity are a deadly combination. Bathrooms, kitchens, outdoors and floods need special care.",
        [
          UL(
            "Never handle electrical items with wet hands.",
            "Keep appliances away from sinks and buckets.",
            "Use IP-rated outdoor fittings (IP44, IP65).",
            "RCD protection for outdoor and bathroom circuits.",
            "Switch off power during floods; don't enter flooded rooms with live power.",
            "Have water-damaged equipment checked before use.",
          ),
        ],
        {
          about: [
            "IP ratings: first digit = solids, second = water. IP44 resists splashes, IP65 jets, IP67 temporary immersion.",
            "In rainy seasons, floods in Dar es Salaam can submerge sockets; power must be switched off at the main switch or by TANESCO before entering.",
            'Immersion water heaters ("heater ya maji" coils) in buckets are a major shock risk; never touch the water while plugged in.',
          ],
          steps: [
            "Identify damp areas.",
            "Choose IP-rated fittings.",
            "Ensure RCD protection.",
            "Keep appliances dry.",
            "Have flood-damaged items inspected.",
          ],
          example:
            "After flooding, a family switches off the main switch, waits for the electrician to dry and test the installation, and avoids shocks from wet sockets.",
          mistakes: [
            "Touching immersion heater water while plugged in.",
            "Indoor sockets used outdoors.",
            "Using equipment after water damage.",
          ],
          practice: [
            "Find IP ratings on outdoor lights.",
            "Plan a flood response.",
            "List damp locations at home.",
          ],
        },
        [
          Q(
            "IP65 means protection against…",
            ["Dust and water jets", "Nothing", "Fire", "Heat"],
            0,
            "IP code.",
          ),
          Q(
            "Immersion heater in a bucket…",
            [
              "Never touch the water while plugged in",
              "Safe to touch",
              "Stir with metal",
              "Leave unattended",
            ],
            0,
            "Shock risk.",
          ),
          Q(
            "After floods, before using equipment…",
            ["Have it inspected", "Plug in immediately", "Dry with hairdryer and use", "Nothing"],
            0,
            "Safety.",
          ),
        ],
        matchLab(
          "Match location to suitable IP rating.",
          ["IP20 (indoor dry)", "IP44 (splashes)", "IP65 (jets/outdoor)"],
          [
            ["Bedroom ceiling light", "IP20 (indoor dry)"],
            ["Bathroom light away from shower", "IP44 (splashes)"],
            ["Outdoor security light", "IP65 (jets/outdoor)"],
            ["Office socket", "IP20 (indoor dry)"],
            ["Kitchen area near sink", "IP44 (splashes)"],
            ["Car wash area", "IP65 (jets/outdoor)"],
          ],
          "More water exposure, higher second digit.",
        ),
      ),
      L(
        "es-children",
        "Safety for children and households",
        7,
        "Children explore with their hands and mouths. Simple measures prevent tragedies.",
        [
          UL(
            "Use socket covers or shuttered sockets.",
            "Keep cables out of reach; avoid dangling kettle cords.",
            "Teach children never to touch wires or poles.",
            "Store chargers and power banks safely.",
            "Keep kites away from power lines.",
            "Supervise use of appliances.",
          ),
        ],
        {
          about: [
            "Overhead lines: never fly kites, climb trees near lines or touch fallen wires. Report fallen lines to TANESCO immediately.",
            "Button cells and small batteries are also dangerous if swallowed; keep away from young children.",
            "Teaching simple rules early builds lifelong safety habits.",
          ],
          steps: [
            "Childproof sockets.",
            "Secure cables.",
            "Teach rules.",
            "Supervise.",
            "Report hazards outdoors.",
          ],
          example:
            "A primary school runs a safety day: pupils learn about kites and power lines, and teachers check classroom sockets.",
          mistakes: [
            "Leaving phone chargers plugged in within reach.",
            "Dangling kettle cords.",
            "Letting children fly kites near lines.",
          ],
          practice: [
            "Childproof one room.",
            "Write 5 simple rules for kids.",
            "Identify overhead line hazards near home.",
          ],
        },
        [
          Q(
            "Fallen power line?",
            ["Keep away and report to TANESCO", "Move it with a stick", "Touch to check", "Ignore"],
            0,
            "Danger.",
          ),
          Q(
            "Kites should be flown…",
            ["Far from power lines", "Near lines", "On rooftops near lines", "Anywhere"],
            0,
            "Safety.",
          ),
          Q(
            "Socket covers protect…",
            ["Children from inserting objects", "Against fire only", "Against theft", "Nothing"],
            0,
            "Childproofing.",
          ),
        ],
        writeLab(
          "Write 4–6 short safety rules for children in a home or school (one rule per line). Mention sockets, wires/power lines and water.",
          [
            { type: "any", words: ["socket", "plug"], label: "Mentions sockets or plugs" },
            {
              type: "any",
              words: ["wire", "line", "pole", "cable"],
              label: "Mentions wires, lines or poles",
            },
            { type: "any", words: ["water", "wet"], label: "Mentions water or wet hands" },
            { type: "minWords", n: 20, label: "At least 20 words" },
            { type: "maxWords", n: 120, label: "Short and simple (≤120 words)" },
          ],
          "Short, clear rules a child can remember.",
          {
            rows: 6,
            example:
              "1. Never put fingers or objects into a socket.\n2. Do not touch wires, poles or fallen power lines; tell an adult.\n3. Fly kites far away from power lines.\n4. Never touch switches or plugs with wet hands or near water.\n5. Ask an adult before using any appliance.",
          },
        ),
      ),
    ]),
    chapter("Protection and wiring awareness", "intermediate", [
      L(
        "es-earthing",
        "Earthing (grounding)",
        10,
        "Earthing gives fault current a safe path so protective devices operate and metal parts don't stay live.",
        [
          UL(
            "Earth wire (green/yellow) connects metal parts to earth.",
            "Earth electrode (rod) in the ground.",
            "Main earthing terminal in the distribution board.",
            "Low earth resistance helps protective devices trip.",
            "Class I appliances (metal cases) require earth.",
            "Never remove the earth pin or cut the earth wire.",
          ),
        ],
        {
          about: [
            "When a live wire touches an earthed metal case, a large fault current flows through the earth path, quickly blowing the fuse or tripping the breaker/RCD. Without earth, the case stays live, waiting for someone to touch it.",
            "Earth electrode resistance is measured by electricians with an earth tester; dry sandy soils may need deeper rods or multiple rods.",
            "Many older or informal installations lack proper earthing; having an electrician add it is one of the most valuable safety upgrades.",
          ],
          steps: [
            "Check sockets have earth contacts.",
            "Look for green/yellow conductors.",
            "Ask an electrician to test earth resistance.",
            "Ensure metal appliances use earthed plugs.",
            "Never bypass earth.",
          ],
          example:
            "A tailor's metal sewing machine has a damaged cord. Because the shop is properly earthed and has an RCD, the fault trips immediately instead of electrifying the machine.",
          mistakes: [
            "Cutting off earth pins to fit sockets.",
            "Using two-pin adapters for metal appliances.",
            "Assuming the neutral is the earth.",
          ],
          practice: [
            "Identify earth pins on 3 plugs.",
            "Find the earth bar in a distribution board (with supervision).",
            "Explain earthing to a family member.",
          ],
        },
        [
          Q("Earth wire colour?", ["Green/yellow", "Brown", "Blue", "Red"], 0, "IEC."),
          Q(
            "Without earth, a fault can…",
            ["Leave metal cases live", "Trip faster", "Improve safety", "Nothing"],
            0,
            "Danger.",
          ),
          Q(
            "Class I appliances…",
            [
              "Need an earth connection",
              "Are double insulated",
              "Run on batteries",
              "Have no metal",
            ],
            0,
            "Metal cases.",
          ),
        ],
        calcLab(
          "Fault current through earth (230 V).",
          [
            { label: "Fault loop 2 Ω: fault current (A)", answer: 115, tol: 0, unit: "A" },
            { label: "Fault loop 50 Ω: fault current (A)", answer: 4.6, tol: 0, unit: "A" },
            {
              label: "Would a 16 A breaker trip quickly at 4.6 A? (1 = yes, 0 = no)",
              answer: 0,
              tol: 0,
              unit: "",
            },
          ],
          "230/2; 230/50; 4.6 A is below 16 A, so no; an RCD is needed.",
        ),
      ),
      L(
        "es-colours",
        "Wire colours and conductors",
        7,
        "Wire colours identify conductors. Knowing them helps you recognise problems and talk with electricians.",
        [
          TABLE(
            ["Conductor", "Current IEC colour", "Older colours (may be found)"],
            ["Line/phase (L)", "Brown (also black/grey for 3-phase)", "Red"],
            ["Neutral (N)", "Blue", "Black"],
            ["Earth (PE)", "Green/yellow", "Green or bare"],
            ["3-phase lines", "Brown, black, grey", "Red, yellow, blue"],
          ),
        ],
        {
          about: [
            "Never trust colours alone: old or informal wiring may be mixed. Electricians always test before touching.",
            "Plug wiring (BS 1363 type G, common in Tanzania): brown to L (right, fused), blue to N (left), green/yellow to E (top).",
            "Single-insulated wires must be inside conduit/trunking; flexible cords have double insulation.",
          ],
          steps: [
            "Identify colours.",
            "Recognise mixed/old wiring.",
            "Never assume; test (electricians).",
            "Check plugs are wired correctly.",
            "Report bad wiring.",
          ],
          example:
            "During renovation, an electrician finds red wires used as neutral in an old house; he labels and tests everything before work.",
          mistakes: [
            "Trusting colours in old wiring.",
            "Swapping L and N in plugs.",
            "Bare single-insulated wires exposed.",
          ],
          practice: [
            "Open a plug (unplugged) and identify wires.",
            "List old vs new colours.",
            "Spot conductors without proper insulation.",
          ],
        },
        [
          Q(
            "Neutral colour (IEC)?",
            ["Blue", "Brown", "Green/yellow", "Red"],
            0,
            "Current standard.",
          ),
          Q(
            "In a UK-type plug, the fuse is on…",
            ["Line (brown)", "Neutral", "Earth", "No fuse"],
            0,
            "Line.",
          ),
          Q(
            "Should you trust colours in old wiring?",
            ["No, always test (electrician)", "Yes always", "Only red", "Only blue"],
            0,
            "Mixed wiring.",
          ),
        ],
        matchLab(
          "Match colour to conductor (current IEC).",
          ["Line", "Neutral", "Earth"],
          [
            ["Brown", "Line"],
            ["Blue", "Neutral"],
            ["Green/yellow", "Earth"],
            ["Grey (3-phase)", "Line"],
            ["Connects to plug's left pin", "Neutral"],
            ["Connects to plug's top pin", "Earth"],
          ],
          "Brown live, blue neutral, green/yellow earth.",
        ),
      ),
      L(
        "es-breakers",
        "Fuses and circuit breakers (MCBs)",
        9,
        "Fuses and MCBs protect cables from overload and short circuits.",
        [
          TABLE(
            ["Device", "Typical ratings", "Protects"],
            ["Plug fuse", "3 A, 5 A, 13 A", "Flexible cord of appliance"],
            ["MCB lighting circuit", "6–10 A", "Lighting cables (1.5 mm²)"],
            ["MCB socket circuit", "16–20 A (radial)", "Socket cables (2.5 mm²)"],
            ["MCB cooker/heater", "32–40 A", "Larger cables"],
            ["Main switch/isolator", "63–100 A", "Isolation of installation"],
          ),
        ],
        {
          about: [
            "MCBs protect wiring, not people from shock. RCDs protect people (next lesson).",
            "Tripping repeatedly means overload or fault. Never replace a breaker with a bigger one or wrap fuses with wire: the cable would overheat.",
            "Plug fuses: 3 A for small appliances (<700 W), 13 A for heaters, kettles and irons.",
          ],
          steps: [
            "Know your board's circuits.",
            "Label MCBs.",
            "If one trips: unplug loads, reset once, investigate.",
            "Call an electrician for repeated trips.",
            "Never oversize protection.",
          ],
          example:
            "A kitchen breaker trips when the kettle and microwave run together; the electrician recommends a separate circuit instead of a bigger breaker.",
          mistakes: [
            "Upsizing breakers.",
            "Wire in fuse holders.",
            "Resetting repeatedly without investigating.",
          ],
          practice: [
            "Label your board's circuits.",
            "Choose plug fuses for 3 appliances.",
            "Explain MCB vs RCD.",
          ],
        },
        [
          Q(
            "MCBs mainly protect…",
            ["Cables from overload/short", "People from shock", "Phones", "Water pipes"],
            0,
            "Wiring protection.",
          ),
          Q(
            "Breaker trips repeatedly, you should…",
            ["Investigate and call an electrician", "Fit a bigger breaker", "Tape it on", "Ignore"],
            0,
            "Find cause.",
          ),
          Q("Plug fuse for a 2,000 W kettle?", ["13 A", "3 A", "1 A", "30 A"], 0, "8.7 A load."),
        ],
        calcLab(
          "Plug fuse choice at 230 V.",
          [
            { label: "500 W TV current (A)", answer: 2.174, tol: 0.003, unit: "A" },
            { label: "Fuse for TV: 3 or 13? (enter 3 or 13)", answer: 3, tol: 0, unit: "A" },
            { label: "2,200 W iron current (A)", answer: 9.565, tol: 0.003, unit: "A" },
          ],
          "500/230 → 3 A fuse; 2200/230 → 13 A fuse.",
        ),
      ),
      L(
        "es-rcd",
        "RCDs: life-saving protection",
        10,
        "Residual current devices detect leakage current to earth and disconnect power in milliseconds.",
        [
          UL(
            "Compares current in line and neutral.",
            "Trips if difference exceeds 30 mA (personal protection).",
            "Trip time typically < 40 ms at higher fault currents.",
            "RCBO = RCD + MCB in one device.",
            "Test button monthly or quarterly.",
            "Doesn't protect line-to-neutral contact (both hands across L and N).",
          ),
        ],
        {
          about: [
            "If current leaks through a person to earth, line and neutral currents become unequal. The RCD detects this tiny imbalance and trips before fibrillation is likely.",
            "RCDs are required for sockets, bathrooms and outdoor circuits in modern standards. Installing one is among the best safety investments for any home or shop.",
            "Nuisance tripping may come from damp appliances, faulty heaters or many electronic loads with filters; investigate rather than remove the RCD.",
          ],
          steps: [
            "Check your board for an RCD (test button 'T').",
            "Press test regularly.",
            "If no RCD, ask a licensed electrician.",
            "Investigate nuisance trips.",
            "Never bypass.",
          ],
          example:
            "A child pokes a damaged extension lead; the 30 mA RCD trips instantly. The family had installed it a month earlier after a safety talk.",
          mistakes: [
            "Bypassing RCDs due to trips.",
            "Never testing.",
            "Thinking MCBs give shock protection.",
          ],
          practice: ["Find and test your RCD.", "Explain how an RCD works.", "Record test dates."],
        },
        [
          Q(
            "Personal protection RCD rating?",
            ["30 mA", "300 mA", "3 A", "30 A"],
            0,
            "Sensitivity.",
          ),
          Q(
            "RCDs detect…",
            ["Imbalance between line and neutral", "Voltage", "Temperature", "Light"],
            0,
            "Residual current.",
          ),
          Q(
            "RCD test button should be pressed…",
            ["Regularly (monthly/quarterly)", "Never", "Once in a lifetime", "Every second"],
            0,
            "Maintenance.",
          ),
        ],
        calcLab(
          "RCD imbalance.",
          [
            {
              label: "Line 5.000 A, neutral 4.975 A: leakage (mA)",
              answer: 25,
              tol: 0,
              unit: "mA",
            },
            {
              label: "Will a 30 mA RCD definitely trip? (1 = yes, 0 = no)",
              answer: 0,
              tol: 0,
              unit: "",
            },
            {
              label: "Leakage through 1,500 Ω person at 230 V (mA)",
              answer: 153.3,
              tol: 0.003,
              unit: "mA",
            },
          ],
          "5 − 4.975; 25 < 30 so no guaranteed trip; 230/1500.",
        ),
      ),
      L(
        "es-cables",
        "Cables and current ratings",
        9,
        "Cable size must match the current and protection; undersized cables overheat.",
        [
          TABLE(
            ["Cable size (copper)", "Typical use", "Typical protection"],
            ["1.0–1.5 mm²", "Lighting", "6–10 A"],
            ["2.5 mm²", "Socket radials", "16–20 A"],
            ["4 mm²", "Large appliances/water heaters", "25–32 A"],
            ["6 mm²", "Cookers, sub-mains", "32–40 A"],
            ["10–16 mm²", "Main supply tails", "Main fuse"],
          ),
        ],
        {
          about: [
            "Ratings depend on installation method (in conduit, in walls, in hot roof spaces) and ambient temperature; hot roofs in Tanzania reduce capacity.",
            "Fake/undersized cables (labelled 2.5 mm² but thinner, or aluminium coated with copper) are a real market problem. Buy from reputable suppliers and check standards marks (TBS).",
            "Flexible cords for appliances must not be used as fixed wiring.",
          ],
          steps: [
            "Know cable sizes by use.",
            "Check labels and TBS marks.",
            "Avoid hot routes.",
            "Match protection.",
            "Leave fixed wiring to electricians.",
          ],
          example:
            "A contractor using thin counterfeit 2.5 mm² cable causes sockets to overheat; replacing with genuine cable and correct breakers fixes the issue.",
          mistakes: ["Counterfeit cables.", "Flex used as fixed wiring.", "Ignoring roof heat."],
          practice: [
            "Identify cable sizes printed on sheaths.",
            "Compare genuine vs suspicious cables.",
            "Explain why protection matches cable.",
          ],
        },
        [
          Q(
            "Typical socket circuit cable?",
            ["2.5 mm²", "0.5 mm²", "16 mm²", "0.1 mm²"],
            0,
            "Radials.",
          ),
          Q("Tanzania standards mark?", ["TBS", "FIFA", "NHIF", "TCRA"], 0, "Standards bureau."),
          Q(
            "Hot roof spaces…",
            ["Reduce cable current capacity", "Increase it", "No effect", "Improve insulation"],
            0,
            "Derating.",
          ),
        ],
        calcLab(
          "Cable resistance and heat (copper 0.0172 Ω·mm²/m).",
          [
            {
              label: "20 m loop of 2.5 mm²: resistance (Ω)",
              answer: 0.1376,
              tol: 0.003,
              unit: "Ω",
            },
            { label: "Heat at 16 A (W)", answer: 35.23, tol: 0.003, unit: "W" },
            { label: "Same with 1.5 mm² (W)", answer: 58.71, tol: 0.003, unit: "W" },
          ],
          "0.0172 × 20/2.5; 16² × R; 0.0172 × 20/1.5 × 256.",
        ),
      ),
      L(
        "es-sockets",
        "Sockets, plugs and adapters",
        8,
        "Sockets and plugs are where people interact with electricity most.",
        [
          UL(
            "Type G (BS 1363) 13 A sockets are common in Tanzania; type D/M in some older buildings.",
            "Shuttered sockets protect against objects.",
            "Fused plugs protect appliance cords.",
            "Avoid forcing wrong plugs (bent pins, loose contacts).",
            "Travel adapters should be rated and earthed.",
            "Replace cracked, loose or burnt sockets.",
          ),
        ],
        {
          about: [
            "Using two-pin plugs forced into three-pin sockets (pushing a pen into the earth hole to open shutters) defeats safety features and is dangerous.",
            "Loose socket contacts heat up; signs include plugs that fall out or discoloured faces.",
            "Universal adapters without earth or shutters are often poor quality; choose certified ones.",
          ],
          steps: [
            "Check socket condition.",
            "Use correct plugs.",
            "Use certified adapters.",
            "Replace damaged fittings (electrician).",
            "Don't overload.",
          ],
          example:
            "A student uses a proper earthed adapter for his laptop charger instead of forcing a two-pin plug with a pen in the earth slot.",
          mistakes: [
            "Opening shutters with objects.",
            "Loose sockets left in use.",
            "Cheap unearthed adapters.",
          ],
          practice: ["Inspect 5 sockets.", "Identify plug types.", "Check adapters for ratings."],
        },
        [
          Q(
            "Common socket type in Tanzania?",
            ["Type G (BS 1363)", "Type A", "Type B", "Type I"],
            0,
            "13 A square pins.",
          ),
          Q(
            "Pushing a pen into the earth hole…",
            ["Defeats safety and is dangerous", "Is fine", "Improves earth", "Is required"],
            0,
            "Never.",
          ),
          Q(
            "Plugs falling out of sockets indicate…",
            ["Loose contacts, overheating risk", "Good quality", "Normal", "Low voltage"],
            0,
            "Replace.",
          ),
        ],
        matchLab(
          "Keep, fix or replace?",
          ["Keep using", "Replace (by electrician)"],
          [
            ["Clean socket, firm grip, no marks", "Keep using"],
            ["Cracked faceplate", "Replace (by electrician)"],
            ["Brown scorch marks", "Replace (by electrician)"],
            ["Shuttered socket working normally", "Keep using"],
            ["Plug falls out easily", "Replace (by electrician)"],
            ["Warm to touch with small load", "Replace (by electrician)"],
          ],
          "Any heat, damage or looseness = replace.",
        ),
      ),
      L(
        "es-extensions",
        "Extension leads and multi-plugs",
        8,
        "Extension leads are convenient but often overloaded or poor quality.",
        [
          UL(
            "Check rating (usually 13 A / 3,000 W total).",
            "Don't plug extension into extension (daisy-chaining).",
            "Unwind cable reels fully for high loads.",
            "Avoid cheap unbranded multi-plugs.",
            "Don't run under carpets or through doors.",
            "Switch off and unplug when not in use.",
          ),
        ],
        {
          about: [
            "A coiled cable reel heats like an electric blanket; at high loads it can melt.",
            "Total load on a 13 A lead must stay below ~3,000 W. Kettles, irons, heaters and hotplates should use wall sockets directly.",
            "Surge-protected extensions help protect electronics from voltage spikes, common during storms and supply restoration.",
          ],
          steps: [
            "Add up wattages.",
            "Compare with lead rating.",
            "Use wall sockets for heaters.",
            "Inspect lead regularly.",
            "Replace damaged leads.",
          ],
          example:
            "A barber shop runs clippers, a kettle and a heater on one lead; it melts. Rearranging loads onto separate wall sockets fixes it.",
          mistakes: [
            "Daisy-chaining.",
            "Coiled reels at high loads.",
            "Hiding leads under carpets.",
          ],
          practice: [
            "Calculate load on your extension.",
            "Inspect a lead for damage.",
            "Plan safer load arrangement.",
          ],
        },
        [
          Q(
            "Max load on a 13 A extension?",
            ["≈3,000 W", "10,000 W", "300 W", "Unlimited"],
            0,
            "13 × 230.",
          ),
          Q(
            "Daisy-chaining extensions is…",
            ["Unsafe", "Recommended", "Required", "Fine always"],
            0,
            "Overload.",
          ),
          Q(
            "Cable reels at high load should be…",
            ["Fully unwound", "Kept coiled", "Covered", "Wet"],
            0,
            "Heat.",
          ),
        ],
        calcLab(
          "Extension load check (230 V, 13 A lead).",
          [
            { label: "Lead max power (W)", answer: 2990, tol: 0, unit: "W" },
            { label: "Kettle 2,000 + iron 1,200 + TV 100 (W)", answer: 3300, tol: 0, unit: "W" },
            { label: "Current (A)", answer: 14.35, tol: 0.003, unit: "A" },
          ],
          "13 × 230; sum; 3300/230 → overloaded.",
        ),
      ),
      L(
        "es-house-wiring",
        "House wiring awareness",
        10,
        "Understanding how a house installation is arranged helps you use it safely and communicate with electricians.",
        [
          UL(
            "Service line from TANESCO to meter (LUKU prepaid).",
            "Main switch/isolator after the meter.",
            "Distribution board (consumer unit) with RCD and MCBs.",
            "Separate circuits for lighting, sockets, water heater, cooker.",
            "Earth electrode and main earthing terminal.",
            "Switches break the line conductor, not neutral.",
          ),
        ],
        {
          about: [
            "TANESCO owns equipment up to the meter; the customer is responsible for the installation after it. Tampering with the service line or meter is illegal and dangerous.",
            "Lighting circuits usually use 1.5 mm² cable on 6–10 A MCBs; sockets 2.5 mm² on 16–20 A.",
            "Inspection and testing by licensed electricians are required for new installations before connection.",
          ],
          steps: [
            "Locate meter and main switch.",
            "Identify the distribution board.",
            "Label circuits.",
            "Know which circuits serve which rooms.",
            "Schedule inspections.",
          ],
          example:
            "A family building a house in Kigamboni hires a licensed electrician who installs RCD protection, separate circuits and earthing; TANESCO connection passes inspection smoothly.",
          mistakes: [
            "Tampering with meters.",
            "Single circuit for whole house.",
            "Switch in neutral (lamp holder stays live).",
          ],
          practice: [
            "Draw a block diagram of your home's installation.",
            "Label your board.",
            "Identify circuits by switching off one at a time (with adult/electrician guidance).",
          ],
        },
        [
          Q(
            "Switches should break…",
            ["The line conductor", "The neutral", "The earth", "Nothing"],
            0,
            "Isolation of lamp.",
          ),
          Q(
            "Who owns equipment up to the meter?",
            ["TANESCO", "Customer", "Neighbour", "Landlord always"],
            0,
            "Utility.",
          ),
          Q(
            "Distribution board contains…",
            ["RCD and MCBs", "Only meter", "Water pipes", "Router"],
            0,
            "Protection.",
          ),
        ],
        orderLab(
          "Order the path of electricity into a home.",
          [
            "TANESCO distribution line",
            "Service cable",
            "LUKU meter",
            "Main switch/isolator",
            "Distribution board (RCD + MCBs)",
            "Final circuits to lights and sockets",
          ],
          "From the street inward.",
        ),
      ),
      L(
        "es-lighting",
        "Lighting and switches",
        7,
        "Lighting circuits are where many DIY accidents happen when changing bulbs and fittings.",
        [
          UL(
            "Switch off and, ideally, isolate the circuit before changing fittings.",
            "Let bulbs cool before touching.",
            "Use correct lamp holders and ratings.",
            "LEDs use less power and run cooler.",
            "Dimmers must be compatible with LED lamps.",
            "Outdoor lights need IP-rated fittings.",
          ),
        ],
        {
          about: [
            "If a switch is wrongly wired in the neutral, the lamp holder stays live even when off. That is why isolating at the MCB is safer than just using the wall switch.",
            "Replacing incandescent and CFL lamps with LEDs reduces energy use by 80% and heat.",
            "Flickering lights may indicate loose connections, incompatible dimmers or failing drivers.",
          ],
          steps: [
            "Switch off at the MCB.",
            "Confirm the light is off.",
            "Wait for bulb to cool.",
            "Use a stable step ladder.",
            "Replace with correct type.",
          ],
          example:
            "A worker changing a security light gets a shock because only the wall switch was off and the switch was in the neutral. Now the team always isolates at the board.",
          mistakes: [
            "Relying on wall switches only.",
            "Standing on unstable chairs.",
            "Wrong dimmers with LEDs.",
          ],
          practice: [
            "Calculate savings from LED replacements.",
            "Identify lamp holder types.",
            "Plan safe bulb changing.",
          ],
        },
        [
          Q(
            "Safest before changing a fitting?",
            ["Switch off at the MCB", "Only wall switch", "Nothing", "Wet hands"],
            0,
            "Isolation.",
          ),
          Q(
            "LED vs incandescent energy saving?",
            ["About 80%", "5%", "0%", "200%"],
            0,
            "Efficient.",
          ),
          Q(
            "Flickering lights may indicate…",
            [
              "Loose connections or incompatible dimmer",
              "Good wiring",
              "Nothing",
              "Overvoltage only",
            ],
            0,
            "Investigate.",
          ),
        ],
        calcLab(
          "LED savings (10 lamps, 6 h/day, 30 days, TSh 350/kWh).",
          [
            { label: "10 × 60 W incandescent: kWh/month", answer: 108, tol: 0, unit: "kWh" },
            { label: "10 × 9 W LED: kWh/month", answer: 16.2, tol: 0, unit: "kWh" },
            { label: "Monthly saving (TSh)", answer: 32130, tol: 0, unit: "TSh" },
          ],
          "600 × 6 × 30/1000; 90 × 180/1000; (108 − 16.2) × 350.",
        ),
      ),
    ]),
    chapter("Safe work, special systems and emergencies", "advanced", [
      L(
        "es-isolation",
        "Safe isolation procedure",
        10,
        "Before any work on electrical equipment, qualified persons follow safe isolation to prove circuits are dead.",
        [
          UL(
            "Identify the circuit.",
            "Switch off and isolate.",
            "Lock off (padlock) and tag.",
            "Prove the tester on a known live source.",
            "Test the circuit is dead (all conductors).",
            "Re-prove the tester.",
          ),
        ],
        {
          about: [
            "\"Prove–test–prove\" ensures your tester works; a broken tester would show 'dead' on live circuits.",
            "Lock-off devices and warning tags stop others from switching circuits back on while you work.",
            "Non-contact voltage pens are useful for indication but not for proving dead; use a two-pole voltage tester.",
          ],
          steps: [
            "Identify.",
            "Isolate.",
            "Lock and tag.",
            "Prove tester.",
            "Test dead.",
            "Re-prove tester.",
          ],
          example:
            "An electrician at a hotel locks off the kitchen circuit; a cleaner tries to switch it back on but the lock prevents it.",
          mistakes: [
            "Using voltage pens to prove dead.",
            "No lock-off.",
            "Skipping tester proving.",
          ],
          practice: [
            "Memorise the sequence.",
            "Identify lock-off devices.",
            "Explain why tester is proved twice.",
          ],
        },
        [
          Q(
            "Prove–test–prove means…",
            [
              "Check tester, test circuit, check tester again",
              "Test three times randomly",
              "Use three testers",
              "Nothing",
            ],
            0,
            "Reliability.",
          ),
          Q(
            "Lock-off prevents…",
            ["Others re-energising the circuit", "Testing", "Lighting", "Earthing"],
            0,
            "Control.",
          ),
          Q(
            "To prove dead use…",
            ["Two-pole voltage tester", "Non-contact pen only", "Finger", "Bulb only"],
            0,
            "Reliable.",
          ),
        ],
        orderLab(
          "Order safe isolation steps.",
          [
            "Identify the correct circuit",
            "Switch off and isolate",
            "Lock off and attach a warning tag",
            "Prove the tester on a known live source",
            "Test that all conductors are dead",
            "Re-prove the tester on the known source",
          ],
          "Prove, test, prove.",
        ),
      ),
      L(
        "es-tools-ppe",
        "Tools, testers and PPE",
        8,
        "The right tools and personal protective equipment reduce risk.",
        [
          UL(
            "VDE/insulated screwdrivers and pliers (1,000 V rated).",
            "Two-pole voltage tester and multimeter (CAT III/IV).",
            "Non-contact voltage indicator (indication only).",
            "Insulated gloves and safety boots.",
            "Safety glasses for arc/debris.",
            "Insulated ladders (fibreglass, not metal).",
          ),
        ],
        {
          about: [
            "Multimeter CAT ratings: CAT II for appliances, CAT III for distribution boards, CAT IV for the supply origin. Cheap meters without proper CAT rating can explode on high-energy faults.",
            "Tools must be inspected: cracked insulation means replace.",
            "Metal ladders near overhead lines or live equipment are a common cause of fatalities.",
          ],
          steps: [
            "Choose rated tools.",
            "Inspect before use.",
            "Use PPE.",
            "Use correct ladders.",
            "Store tools properly.",
          ],
          example:
            "A technician's cheap multimeter fails while measuring a distribution board; he switches to a CAT III-rated meter and insulated probes.",
          mistakes: ["Uninsulated tools.", "Metal ladders.", "Wrong CAT rating."],
          practice: [
            "Check CAT ratings of available meters.",
            "Inspect tools.",
            "List PPE for board work.",
          ],
        },
        [
          Q(
            "Distribution board measurements need at least…",
            ["CAT III meter", "CAT I", "No rating", "Toy meter"],
            0,
            "Energy level.",
          ),
          Q(
            "Ladders near electricity should be…",
            ["Fibreglass/insulated", "Metal", "Wet bamboo", "Any"],
            0,
            "Insulation.",
          ),
          Q(
            "Insulated tools are typically rated…",
            ["1,000 V (VDE)", "12 V", "100 V", "None"],
            0,
            "Standard.",
          ),
        ],
        matchLab(
          "Match tool to task.",
          ["Two-pole tester", "CAT III multimeter", "Non-contact pen"],
          [
            ["Proving a circuit dead", "Two-pole tester"],
            ["Measuring voltage at a board", "CAT III multimeter"],
            ["Quick check whether a cable might be live", "Non-contact pen"],
            ["Safe isolation test", "Two-pole tester"],
            ["Measuring current of an appliance circuit with clamp", "CAT III multimeter"],
            ["Tracing a live cable in a wall (indication)", "Non-contact pen"],
          ],
          "Prove dead only with a two-pole tester.",
        ),
      ),
      L(
        "es-appliances",
        "Appliance safety and inspection",
        8,
        "Portable appliances are used daily and damaged often.",
        [
          UL(
            "Visual checks: cord, plug, case, scorch marks.",
            "Check plug fuse rating.",
            "Class I (earthed) vs Class II (double insulated).",
            "Portable appliance testing (PAT) by competent persons.",
            "Unplug by the plug, not the cord.",
            "Remove damaged items from use immediately.",
          ),
        ],
        {
          about: [
            "Most appliance faults are visible: frayed cords, taped joints, cracked plugs, loose cord grips.",
            "Businesses (offices, schools, hotels) benefit from scheduled appliance inspection and records.",
            "Counterfeit appliances and chargers may lack insulation and protection; buy certified products.",
          ],
          steps: [
            "Inspect visually.",
            "Check fuse.",
            "Identify class.",
            "Record results.",
            "Remove or repair faulty items.",
          ],
          example:
            "A school's appliance check finds 7 kettles with damaged cords; replacing them prevents potential shocks in the staff room.",
          mistakes: ["Taped cord repairs.", "Pulling cords.", "Using counterfeit chargers."],
          practice: [
            "Inspect 5 appliances.",
            "Create an inspection record.",
            "Identify Class I/II symbols.",
          ],
        },
        [
          Q(
            "Taped cord joint is…",
            ["Unsafe; replace the cord", "A proper repair", "Fine", "Required"],
            0,
            "Repair properly.",
          ),
          Q(
            "Unplug by…",
            ["The plug", "Pulling the cord", "Cutting", "Wet hands"],
            0,
            "Avoid damage.",
          ),
          Q(
            "Double insulated symbol?",
            ["Square in square", "Triangle", "Circle", "Star"],
            0,
            "Class II.",
          ),
        ],
        writeLab(
          "Write a short inspection record for one faulty appliance: item, location, fault found, action taken and date.",
          [
            {
              type: "any",
              words: [
                "kettle",
                "iron",
                "fan",
                "charger",
                "heater",
                "computer",
                "fridge",
                "appliance",
                "extension",
              ],
              label: "Names the item",
            },
            {
              type: "any",
              words: [
                "fault",
                "damaged",
                "frayed",
                "cracked",
                "burnt",
                "scorch",
                "loose",
                "exposed",
              ],
              label: "Describes the fault",
            },
            {
              type: "any",
              words: ["removed", "replaced", "tagged", "repaired", "withdrawn", "do not use"],
              label: "States the action",
            },
            { type: "count", pattern: "\\d", min: 2, label: "Includes a date" },
          ],
          "Item + where + what's wrong + what you did + when.",
          {
            rows: 5,
            example:
              "Item: electric kettle (staff room, Block B). Fault: frayed cord near plug with exposed inner insulation. Action: unplugged, tagged DO NOT USE and removed from service; replacement ordered. Date: 11/12/2026. Inspector: J. Mushi.",
          },
        ),
      ),
      L(
        "es-generators",
        "Generators and backfeed danger",
        9,
        "Generators are common during outages, but wrong connections kill workers and users.",
        [
          UL(
            "Never plug a generator into a wall socket (backfeed).",
            "Use a changeover switch installed by an electrician.",
            "Run outdoors only: carbon monoxide kills.",
            "Earth the generator as instructed.",
            "Refuel only when off and cool.",
            "Size generator for load with margin.",
          ),
        ],
        {
          about: [
            "Backfeed: a generator connected without a changeover switch can energise TANESCO lines, endangering line workers repairing them, and damage the generator when power returns.",
            "Carbon monoxide is odourless; running generators indoors, in garages or near windows causes deaths every year.",
            "Starting loads (fridges, pumps) need 2–3× running power briefly.",
          ],
          steps: [
            "Install changeover switch.",
            "Place outdoors, ventilated.",
            "Calculate loads.",
            "Earth properly.",
            "Maintain and refuel safely.",
          ],
          example:
            "During an outage in Arusha, a TANESCO lineman is protected because a hotel uses a proper changeover switch; the neighbour's illegal 'suicide cable' is removed after inspection.",
          mistakes: [
            "Male-to-male 'suicide' cables.",
            "Running indoors.",
            "Refuelling hot generators.",
          ],
          practice: [
            "Size a generator for your critical loads.",
            "Explain backfeed to others.",
            "Locate a safe generator position.",
          ],
        },
        [
          Q(
            "Generator connection to house must use…",
            [
              "A changeover switch",
              "A male-to-male cable",
              "Any socket",
              "Extension leads backwards",
            ],
            0,
            "Prevent backfeed.",
          ),
          Q(
            "Generators run…",
            ["Outdoors with ventilation", "Indoors", "In garages closed", "In bedrooms"],
            0,
            "CO danger.",
          ),
          Q(
            "Backfeed endangers…",
            ["Line workers and the public", "Nobody", "Only the generator", "Only bulbs"],
            0,
            "Energised lines.",
          ),
        ],
        calcLab(
          "Generator sizing.",
          [
            {
              label: "Running loads: fridge 150 + TV 100 + lights 80 + router 15 (W)",
              answer: 345,
              tol: 0,
              unit: "W",
            },
            {
              label: "Fridge start surge ×3 extra (add 300 W) total peak (W)",
              answer: 645,
              tol: 0,
              unit: "W",
            },
            { label: "With 25% margin on peak (W)", answer: 806.25, tol: 0, unit: "W" },
          ],
          "Sum; + 2 × 150; × 1.25.",
        ),
      ),
      L(
        "es-solar-safety",
        "Solar and battery system safety",
        9,
        "Solar systems bring DC hazards: panels are always live in daylight and batteries store large energy.",
        [
          UL(
            "Panels produce voltage whenever light hits them.",
            "DC arcs are harder to extinguish than AC.",
            "Use DC-rated isolators, fuses and breakers.",
            "Battery short circuits cause fires and burns.",
            "Inverter outputs are 230 V AC: same danger as mains.",
            "Label all isolation points.",
          ),
        ],
        {
          about: [
            "Series strings can reach 300–600 V DC; MC4 connectors must not be disconnected under load (arc).",
            "Cover panels or work at night to reduce voltage when working on arrays (still assume live).",
            "Battery rooms need ventilation (lead-acid hydrogen) and protection from short circuits; insulated tools and covers on terminals.",
          ],
          steps: [
            "Open DC isolators.",
            "Cover panels if working on arrays.",
            "Disconnect battery via fuse/breaker.",
            "Verify with meter.",
            "Label and document.",
          ],
          example:
            "A technician tries to unplug MC4 connectors under load and draws an arc that burns the connectors; afterwards the team always opens the DC isolator first.",
          mistakes: [
            "AC breakers used for DC.",
            "Disconnecting MC4 under load.",
            "Exposed battery terminals.",
          ],
          practice: [
            "Identify DC-rated devices.",
            "Write a solar isolation procedure.",
            "Label isolation points in a system.",
          ],
        },
        [
          Q(
            "Solar panels in daylight are…",
            ["Always live", "Safe", "Off", "AC"],
            0,
            "Generating.",
          ),
          Q(
            "DC arcs are…",
            ["Harder to extinguish than AC", "Easier", "Same", "Non-existent"],
            0,
            "No zero crossing.",
          ),
          Q(
            "MC4 connectors under load should…",
            ["Not be disconnected", "Be pulled quickly", "Be cut", "Be wet"],
            0,
            "Arc risk.",
          ),
        ],
        calcLab(
          "String and battery hazards.",
          [
            { label: "10 panels × Voc 45 V in series (V)", answer: 450, tol: 0, unit: "V" },
            {
              label: "Short current of 12 V battery with 0.005 Ω internal R (A)",
              answer: 2400,
              tol: 0,
              unit: "A",
            },
            {
              label: "Heat in a 0.01 Ω wrench across it (total R 0.015 Ω) (W)",
              answer: 6400,
              tol: 0,
              unit: "W",
            },
          ],
          "10 × 45; 12/0.005; (800)² × 0.01.",
        ),
      ),
      L(
        "es-overhead",
        "Overhead lines and outdoor hazards",
        8,
        "Overhead power lines carry high voltages; contact or approach can be fatal.",
        [
          UL(
            "Keep safe distances; voltage can arc across air.",
            "Never build structures under or too close to lines (wayleave).",
            "Take care with ladders, scaffolds, cranes, long pipes.",
            "Fallen line: stay at least 10 m away, keep others away.",
            "Report damaged poles/lines to TANESCO.",
            "Don't climb poles or transformers.",
          ),
        ],
        {
          about: [
            "High-voltage lines (11 kV, 33 kV and above) can flash over without contact. Clearance distances increase with voltage.",
            "Step potential: near a fallen live line, voltage spreads through the ground; shuffle away with small steps.",
            'Illegal connections ("vishoka") cause many deaths and fires.',
          ],
          steps: [
            "Look up before work.",
            "Maintain distances.",
            "Plan lifting operations.",
            "Report hazards.",
            "Educate others.",
          ],
          example:
            "A painting crew moving a long aluminium ladder checks for overhead lines first and carries it horizontally, avoiding a fatal contact.",
          mistakes: [
            "Carrying ladders vertically near lines.",
            "Building under lines.",
            "Approaching fallen lines.",
          ],
          practice: [
            "Identify lines near your home.",
            "Explain step potential.",
            "Write a TANESCO report message.",
          ],
        },
        [
          Q(
            "Fallen line: keep at least…",
            ["10 m away", "1 m", "Touching distance", "No distance"],
            0,
            "Step potential.",
          ),
          Q(
            "Moving away from a fallen line, you should…",
            ["Shuffle with small steps", "Run with big strides", "Crawl", "Jump on it"],
            0,
            "Reduce voltage between feet.",
          ),
          Q(
            "Illegal connections cause…",
            ["Deaths and fires", "Free safe power", "Nothing", "Better supply"],
            0,
            "Danger.",
          ),
        ],
        writeLab(
          "Write a short SMS/WhatsApp report to TANESCO about a fallen or damaged line: location, landmark, what you saw, time and your contact.",
          [
            {
              type: "any",
              words: ["street", "road", "near", "opposite", "mtaa", "ward", "behind", "next to"],
              label: "Gives location/landmark",
            },
            {
              type: "any",
              words: ["fallen", "sparking", "broken", "leaning", "damaged", "hanging", "fire"],
              label: "Describes the hazard",
            },
            { type: "count", pattern: "\\d", min: 3, label: "Includes time and/or phone number" },
            { type: "maxWords", n: 80, label: "Concise (≤80 words)" },
          ],
          "Where + what + when + who to call back.",
          {
            rows: 4,
            example:
              "URGENT: Fallen power line sparking on Mwinyijuma Road near Kinondoni market gate, opposite the petrol station. Seen at 18:40 today. People are being kept away. Please send a team. Contact: Asha 0712 345 678.",
          },
        ),
      ),
      L(
        "es-first-aid",
        "First aid for electric shock",
        10,
        "Rescuers must protect themselves first; then act quickly.",
        [
          UL(
            "Don't touch the casualty if still in contact with electricity.",
            "Switch off power at the main switch or unplug.",
            "If impossible, push away using dry non-conductive material (wood, plastic) for low voltage only.",
            "High voltage: stay away; call TANESCO and emergency services.",
            "Check breathing; start CPR if not breathing normally.",
            "Treat burns with cool running water; seek medical help.",
          ),
        ],
        {
          about: [
            "Electrical burns can be deep with small skin marks at entry and exit points. Every shock casualty should get medical assessment because heart rhythm problems can appear later.",
            "CPR: 30 chest compressions (5–6 cm deep, 100–120/min) and 2 rescue breaths if trained; hands-only CPR is acceptable.",
            "Emergency numbers: 112 (general), 114 (Fire and Rescue), ambulance services locally.",
          ],
          steps: [
            "Ensure safety (isolate).",
            "Call for help.",
            "Check responsiveness and breathing.",
            "CPR if needed.",
            "Treat burns and seek medical care.",
          ],
          example:
            "A worker receives a shock in a workshop. A colleague switches off the main switch, calls 112, starts CPR and the casualty survives after hospital care.",
          mistakes: [
            "Touching the casualty while live.",
            "Using wet or metal objects.",
            "Skipping medical check after 'minor' shock.",
          ],
          practice: [
            "Learn CPR in a certified class.",
            "Locate main switches at work.",
            "Write emergency numbers.",
          ],
        },
        [
          Q(
            "First action when someone is being shocked?",
            ["Switch off power without touching them", "Pull them by hand", "Pour water", "Wait"],
            0,
            "Rescuer safety.",
          ),
          Q(
            "CPR compression rate?",
            ["100–120 per minute", "20 per minute", "300 per minute", "10 per minute"],
            0,
            "Guidelines.",
          ),
          Q(
            "After any shock, the casualty should…",
            ["Get medical assessment", "Go back to work", "Drink alcohol", "Sleep it off"],
            0,
            "Delayed effects.",
          ),
        ],
        orderLab(
          "Order first aid steps for a low-voltage shock casualty.",
          [
            "Do not touch; switch off at main switch or unplug",
            "Call for help / emergency services",
            "Check response and breathing",
            "Start CPR if not breathing normally",
            "Cool burns under running water",
            "Get medical assessment",
          ],
          "Safety, help, ABC, burns, hospital.",
        ),
      ),
      L(
        "es-workplace",
        "Workplace electrical safety and OSHA",
        8,
        "Employers and workers share responsibility for electrical safety at work.",
        [
          UL(
            "Risk assessments for electrical work.",
            "Only competent, authorised people work on installations.",
            "Permit-to-work systems for high-risk jobs.",
            "Inspection and maintenance records.",
            "Training and toolbox talks.",
            "Incident reporting to OSHA Tanzania where required.",
          ),
        ],
        {
          about: [
            "The Occupational Safety and Health Authority (OSHA) in Tanzania oversees workplace safety; workplaces must manage hazards including electrical risks.",
            "Permit-to-work systems formally control dangerous tasks: who, what, isolation points, time and sign-off.",
            "Near-miss reporting helps fix problems before injuries.",
          ],
          steps: [
            "Assess risks.",
            "Authorise competent staff.",
            "Use permits.",
            "Inspect and record.",
            "Train and review incidents.",
          ],
          example:
            "A factory introduces permits for panel work after a near miss; incidents drop and insurance improves.",
          mistakes: [
            "Untrained staff doing electrical work.",
            "No records.",
            "Ignoring near misses.",
          ],
          practice: ["Do a simple risk assessment.", "Draft a permit form.", "Report a near miss."],
        },
        [
          Q(
            "Workplace safety authority in Tanzania?",
            ["OSHA", "TRA", "TCRA", "NHIF"],
            0,
            "Occupational safety.",
          ),
          Q(
            "Permit-to-work controls…",
            ["High-risk tasks", "Lunch breaks", "Salaries", "Holidays"],
            0,
            "Control.",
          ),
          Q(
            "Near-miss reporting…",
            ["Prevents future injuries", "Wastes time", "Is illegal", "Is not needed"],
            0,
            "Learning.",
          ),
        ],
        calcLab(
          "Simple risk score (likelihood × severity, 1–5 each).",
          [
            { label: "Overloaded extension: L 4 × S 4", answer: 16, tol: 0, unit: "" },
            { label: "Bulb change without isolation: L 2 × S 5", answer: 10, tol: 0, unit: "" },
            { label: "After controls, L 1 × S 4", answer: 4, tol: 0, unit: "" },
          ],
          "Multiply.",
        ),
      ),
      L(
        "es-energy-efficiency",
        "Safe and efficient energy use",
        7,
        "Using energy efficiently reduces bills, overloads and fire risks.",
        [
          UL(
            "LED lighting and efficient appliances.",
            "Switch off devices not in use.",
            "Avoid running many heating appliances at once.",
            "Track LUKU units and consumption.",
            "Surge protectors for electronics.",
            "Voltage stabilisers for sensitive equipment where supply fluctuates.",
          ),
        ],
        {
          about: [
            "Heating appliances (kettles, irons, water heaters, cookers) use the most power; using them one at a time reduces overload and peak demand.",
            "Standby power of many devices adds up; switching off at the socket saves energy.",
            "Low or fluctuating voltage can damage motors (fridges); stabilisers and protectors help.",
          ],
          steps: [
            "List big loads.",
            "Schedule their use.",
            "Replace inefficient devices.",
            "Track units.",
            "Protect electronics.",
          ],
          example:
            "A small restaurant schedules hot-water heating before opening and switches to LED lighting; LUKU spending drops by 25%.",
          mistakes: ["Running all heaters together.", "Ignoring standby.", "No surge protection."],
          practice: [
            "Calculate standby usage.",
            "Track LUKU for a week.",
            "Make an energy-saving plan.",
          ],
        },
        [
          Q(
            "Highest power appliances are usually…",
            ["Heating appliances", "Phone chargers", "LED bulbs", "Radios"],
            0,
            "Resistive heating.",
          ),
          Q(
            "Standby power…",
            ["Adds up over time", "Is zero", "Saves energy", "Is required"],
            0,
            "Switch off.",
          ),
          Q(
            "Protect fridges from low/fluctuating voltage with…",
            ["Voltage protectors/stabilisers", "Water", "Tape", "Nothing"],
            0,
            "Motors.",
          ),
        ],
        calcLab(
          "Standby waste (TSh 350/kWh).",
          [
            {
              label: "5 devices × 3 W standby for 20 h/day: Wh/day",
              answer: 300,
              tol: 0,
              unit: "Wh",
            },
            { label: "kWh per month (30 days)", answer: 9, tol: 0, unit: "kWh" },
            { label: "Cost per month (TSh)", answer: 3150, tol: 0, unit: "TSh" },
          ],
          "15 × 20; × 30/1000; × 350.",
        ),
      ),
      L(
        "es-inspection",
        "Home and shop safety inspection",
        9,
        "A simple walk-through inspection finds most visible hazards.",
        [
          UL(
            "Distribution board: RCD present, labelled, no burn marks.",
            "Sockets and switches: no cracks, heat or looseness.",
            "Cords and leads: no damage, not overloaded.",
            "Appliances: good condition, correct fuses.",
            "Wet areas: proper protection.",
            "Outdoor: lines, lights, generators safe.",
          ),
        ],
        {
          about: [
            "A non-electrician inspection is visual only. Testing (earth resistance, insulation, RCD trip times) needs qualified electricians with instruments.",
            "Recommended: professional inspection of installations every 5 years for homes and more often for commercial premises or rentals.",
            "Record findings, prioritise urgent hazards and follow up.",
          ],
          steps: [
            "Prepare checklist.",
            "Walk room by room.",
            "Record and photograph issues.",
            "Prioritise actions.",
            "Arrange repairs by electricians.",
          ],
          example:
            "A landlord in Mbezi uses a checklist before new tenants arrive, finding a scorched socket and missing RCD, which are fixed before move-in.",
          mistakes: [
            "Opening boards without training.",
            "No follow-up.",
            "Ignoring 'small' issues.",
          ],
          practice: [
            "Do a visual inspection of your home.",
            "Make a prioritised action list.",
            "Contact a licensed electrician for issues.",
          ],
        },
        [
          Q(
            "Visual inspection by non-electricians…",
            ["Finds visible hazards only", "Replaces testing", "Is illegal", "Is useless"],
            0,
            "Limits.",
          ),
          Q(
            "Professional home inspection every…",
            ["~5 years (more often for rentals/commercial)", "50 years", "Never", "Daily"],
            0,
            "Recommendation.",
          ),
          Q(
            "After inspection…",
            ["Prioritise and fix issues", "File and forget", "Remove RCD", "Nothing"],
            0,
            "Action.",
          ),
        ],
        writeLab(
          "Write a 4–6 line prioritised action list from a home inspection (most urgent first). Include at least one item for an electrician.",
          [
            {
              type: "any",
              words: ["urgent", "immediately", "first", "priority", "1."],
              label: "Shows priority",
            },
            { type: "any", words: ["electrician"], label: "Assigns work to an electrician" },
            {
              type: "any",
              words: ["rcd", "socket", "cord", "lead", "extension", "earth", "board", "breaker"],
              label: "Names a real hazard",
            },
            { type: "minWords", n: 25, label: "At least 25 words" },
          ],
          "Most dangerous first; who does what.",
          {
            rows: 6,
            example:
              "1. URGENT: Scorched kitchen socket: stop using today; licensed electrician to replace this week.\n2. No RCD in the board: electrician to install 30 mA RCD protection.\n3. Overloaded extension in lounge: move kettle to wall socket now.\n4. Frayed iron cord: replace cord or iron.\n5. Label all MCBs in the board.",
          },
        ),
      ),
      L(
        "es-capstone",
        "Capstone: safety plan for a building",
        10,
        "Prepare a complete electrical safety plan for a home, hostel, shop or classroom.",
        [
          UL(
            "Site description and circuits.",
            "Hazard inspection results.",
            "Protection status (earth, RCD, MCBs).",
            "Safe-use rules for occupants.",
            "Emergency procedures (fire, shock, floods).",
            "Maintenance and inspection schedule.",
          ),
        ],
        {
          about: [
            "A good plan is practical: short rules posted near switches, clear emergency contacts and a schedule of checks.",
            "Involve occupants: safety improves when people understand why rules exist.",
            "Professional work (new circuits, RCD installation, board upgrades) is assigned to licensed electricians.",
          ],
          steps: [
            "Inspect.",
            "Assess risks.",
            "Plan fixes.",
            "Write rules and emergency steps.",
            "Schedule reviews.",
          ],
          example:
            "A student group prepares a hostel safety plan; the warden adopts their poster and monthly RCD test schedule.",
          mistakes: [
            "Too long to read.",
            "No emergency contacts.",
            "Assigning wiring to unqualified people.",
          ],
          practice: ["Choose a building.", "Complete the plan.", "Present it to occupants."],
        },
        [
          Q(
            "A safety plan must include…",
            ["Emergency procedures and contacts", "Only a photo", "Nothing", "Prices only"],
            0,
            "Readiness.",
          ),
          Q(
            "New circuits are installed by…",
            ["Licensed electricians", "Students", "Tenants", "Anyone"],
            0,
            "Qualified.",
          ),
          Q(
            "Posting short rules near switches…",
            ["Improves safe behaviour", "Is pointless", "Is illegal", "Breaks RCDs"],
            0,
            "Awareness.",
          ),
        ],
        calcLab(
          "Hostel load check (230 V, 20 rooms).",
          [
            {
              label: "Each room: phone 10 + laptop 65 + LED 10 + fan 50 (W)",
              answer: 135,
              tol: 0,
              unit: "W",
            },
            { label: "20 rooms total (W)", answer: 2700, tol: 0, unit: "W" },
            {
              label: "If every room adds a 1,000 W kettle: total current (A)",
              answer: 98.7,
              tol: 0.003,
              unit: "A",
            },
          ],
          "Sum; × 20; (2700 + 20000)/230.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "Tanzania single-phase mains is…",
      ["230 V 50 Hz", "110 V 60 Hz", "400 V DC", "12 V AC"],
      0,
      "Standard.",
    ),
    Q(
      "Personal protection RCDs trip at…",
      ["30 mA", "300 A", "3 mA exactly", "30 A"],
      0,
      "Sensitivity.",
    ),
    Q(
      "MCBs mainly protect…",
      ["Cables from overload and short circuits", "People from shock", "Data", "Water pipes"],
      0,
      "Overcurrent.",
    ),
    Q("Earth wire colour?", ["Green/yellow", "Blue", "Brown", "Red"], 0, "IEC."),
    Q(
      "Electrical fire extinguisher?",
      ["CO₂ or dry powder", "Water", "Wet blanket on live equipment", "Juice"],
      0,
      "Non-conductive.",
    ),
    Q(
      "Someone is being shocked by an appliance. First?",
      ["Switch off/unplug without touching them", "Grab them", "Throw water", "Call later"],
      0,
      "Rescuer safety.",
    ),
    Q(
      "Generator connection to a house requires…",
      ["A changeover switch by an electrician", "Male-to-male lead", "Any socket", "Nothing"],
      0,
      "Backfeed.",
    ),
    Q(
      "Prove dead using…",
      ["A two-pole tester, proved before and after", "Non-contact pen only", "Finger", "Guess"],
      0,
      "Safe isolation.",
    ),
    Q(
      "A 13 A extension's safe max load?",
      ["≈3,000 W", "≈10,000 W", "≈300 W", "No limit"],
      0,
      "13 × 230.",
    ),
    Q(
      "Fallen power line: you should…",
      ["Keep 10 m away and report to TANESCO", "Move it", "Touch it", "Ignore"],
      0,
      "Danger.",
    ),
    Q(
      "Solar panels in daylight are…",
      ["Live and can produce high DC voltage", "Safe to touch terminals", "Off", "AC"],
      0,
      "Always live.",
    ),
    Q(
      "Workplace safety authority in Tanzania?",
      ["OSHA", "TRA", "BRELA", "TCRA"],
      0,
      "Occupational safety.",
    ),
  ],
};
