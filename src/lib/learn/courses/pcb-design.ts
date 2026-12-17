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
  slug: "introduction-to-pcb-design",
  app: "pcb",
  title: E("Introduction to PCB Design"),
  tagline: E(
    "Design your own printed circuit boards with KiCad: schematics, symbols and footprints, layers, placement, routing, track widths, ground planes, design rules, Gerbers, ordering, assembly and testing, with a design lab in every lesson.",
  ),
  chapters: [
    chapter("PCB fundamentals", "beginner", [
      L(
        "pcb-what",
        "What a PCB is",
        8,
        "A printed circuit board (PCB) mechanically supports components and connects them with copper tracks, replacing messy wires.",
        [
          TABLE(
            ["Part", "Description"],
            ["Substrate (FR-4)", "Fibreglass board, usually 1.6 mm thick"],
            ["Copper layers", "Tracks and pads (1, 2, 4+ layers)"],
            ["Solder mask", "Coloured coating (often green) that insulates copper"],
            ["Silkscreen", "Printed labels (R1, logos, polarity)"],
            ["Vias", "Plated holes connecting layers"],
            ["Pads", "Exposed copper where components are soldered"],
          ),
        ],
        {
          about: [
            "PCBs make products reliable, compact and repeatable: every board is identical, unlike hand-wired prototypes.",
            "Most hobby and student boards are 2-layer FR-4, 1.6 mm, 1 oz copper (35 µm), green solder mask.",
            "PCB manufacturing is affordable: small boards from online fabs cost a few dollars for 5 pieces plus shipping.",
          ],
          steps: [
            "Examine a real PCB.",
            "Identify layers and features.",
            "Find vias, pads and silkscreen.",
            "Compare THT and SMD areas.",
            "Note board thickness and colour.",
          ],
          example:
            "A student moves her ESP32 tank monitor from a breadboard to a 2-layer PCB; loose-wire failures disappear and assembly time drops from 1 hour to 10 minutes.",
          mistakes: [
            "Thinking PCBs are only for big companies.",
            "Ignoring solder mask/silkscreen purpose.",
            "Skipping prototype testing before PCB.",
          ],
          practice: [
            "Identify PCB features on an old board.",
            "Measure board thickness.",
            "Count layers using vias and copper.",
          ],
        },
        [
          Q(
            "Common PCB substrate?",
            ["FR-4 fibreglass", "Paper", "Glass bottle", "Wood"],
            0,
            "Standard.",
          ),
          Q(
            "Vias connect…",
            ["Copper layers", "Components to cases", "Wi-Fi networks", "Nothing"],
            0,
            "Interlayer.",
          ),
          Q(
            "Solder mask is…",
            ["Insulating coating over copper", "Paint for decoration only", "Glue", "A battery"],
            0,
            "Protection.",
          ),
        ],
        matchLab(
          "Match the PCB feature to its purpose.",
          ["Solder mask", "Silkscreen", "Via"],
          [
            ["Green coating preventing solder bridges", "Solder mask"],
            ["White text R1, C2", "Silkscreen"],
            ["Plated hole joining top and bottom tracks", "Via"],
            ["Insulates tracks from accidental shorts", "Solder mask"],
            ["Polarity + marks and logos", "Silkscreen"],
            ["Small hole carrying signal to the other layer", "Via"],
          ],
          "Protect, label, connect layers.",
        ),
      ),
      L(
        "pcb-workflow",
        "The PCB design workflow",
        9,
        "PCB design follows a repeatable process from idea to manufactured board.",
        [
          UL(
            "Requirements: function, size, connectors, power.",
            "Schematic capture.",
            "Assign footprints.",
            "Board outline and mechanical constraints.",
            "Placement.",
            "Routing.",
            "Design rule check (DRC).",
            "Gerbers, drill files, BOM, pick-and-place.",
            "Order, assemble, test.",
          ),
        ],
        {
          about: [
            "Most problems come from skipping early steps: unclear requirements or wrong footprints cause failed boards.",
            "Iteration is normal: v1 boards often need fixes. Keep revision numbers on the silkscreen (v1.0, v1.1).",
            "Mechanical fit (enclosure, mounting holes, connector positions) must be decided before routing.",
          ],
          steps: [
            "Write requirements.",
            "Draw schematic.",
            "Assign footprints.",
            "Place and route.",
            "Check and order.",
          ],
          example:
            "A team designs a soil sensor board: they choose a 50 × 40 mm outline to fit a waterproof box, place connectors at the edge and finish routing in an afternoon.",
          mistakes: [
            "Routing before placement is final.",
            "No enclosure planning.",
            "No revision labels.",
          ],
          practice: [
            "Write requirements for a small board.",
            "Sketch the outline with connectors.",
            "Plan revision numbering.",
          ],
        },
        [
          Q(
            "Which comes before routing?",
            ["Placement", "Ordering", "Assembly", "Testing"],
            0,
            "Order matters.",
          ),
          Q(
            "DRC is done…",
            ["Before generating Gerbers", "After assembly", "Never", "Before schematic"],
            0,
            "Validation.",
          ),
          Q(
            "Revision labels on silkscreen help…",
            ["Track board versions", "Decorate only", "Increase current", "Nothing"],
            0,
            "Traceability.",
          ),
        ],
        orderLab(
          "Order the PCB design workflow.",
          [
            "Define requirements",
            "Draw the schematic",
            "Assign footprints",
            "Draw board outline and place components",
            "Route tracks and add ground plane",
            "Run DRC and generate manufacturing files",
          ],
          "Requirements → schematic → footprints → place → route → check.",
        ),
      ),
      L(
        "pcb-kicad",
        "Getting started with KiCad",
        9,
        "KiCad is free, open-source and professional. It runs on Windows, macOS and Ubuntu.",
        [
          TABLE(
            ["KiCad tool", "Purpose"],
            ["Schematic Editor", "Draw circuits"],
            ["Symbol Editor", "Create/edit schematic symbols"],
            ["PCB Editor", "Layout and routing"],
            ["Footprint Editor", "Create/edit footprints"],
            ["3D Viewer", "View assembled board"],
            ["Gerber Viewer", "Check manufacturing files"],
          ),
        ],
        {
          about: [
            "Install on Ubuntu: sudo add-apt-repository ppa:kicad/kicad-8.0-releases && sudo apt install kicad (or use Flatpak).",
            "A KiCad project contains schematic (.kicad_sch), PCB (.kicad_pcb) and project files; keep them together and use Git.",
            "EasyEDA (browser) is an alternative with integrated LCSC parts and JLCPCB ordering.",
          ],
          steps: [
            "Install KiCad.",
            "Create a new project.",
            "Open the Schematic Editor.",
            "Explore libraries.",
            "Open the PCB Editor.",
          ],
          example:
            "A student installs KiCad on Ubuntu, creates a project folder in Git, and completes the official Getting Started tutorial in two hours.",
          mistakes: [
            "Scattering project files.",
            "No version control.",
            "Using outdated versions with incompatible files.",
          ],
          practice: ["Install KiCad.", "Create a project.", "Open each tool once."],
        },
        [
          Q(
            "KiCad cost?",
            ["Free and open-source", "Monthly fee", "Per board", "Expensive licence"],
            0,
            "Free.",
          ),
          Q(
            "Footprints are edited in…",
            ["Footprint Editor", "Gerber Viewer", "3D Viewer", "Calculator"],
            0,
            "Physical pads.",
          ),
          Q(
            "Browser-based alternative linked to JLCPCB?",
            ["EasyEDA", "Excel", "Paint", "LTspice"],
            0,
            "Online EDA.",
          ),
        ],
        matchLab(
          "Which KiCad tool?",
          ["Schematic Editor", "PCB Editor", "Gerber Viewer"],
          [
            ["Draw resistor and LED connections", "Schematic Editor"],
            ["Route copper tracks", "PCB Editor"],
            ["Check exported manufacturing files", "Gerber Viewer"],
            ["Add net labels", "Schematic Editor"],
            ["Add ground plane zone", "PCB Editor"],
            ["Inspect drill file layer", "Gerber Viewer"],
          ],
          "Draw, lay out, verify.",
        ),
      ),
      L(
        "pcb-schematic",
        "Schematic capture for PCBs",
        9,
        "A good schematic is the foundation for a correct PCB.",
        [
          UL(
            "Use correct symbols with correct pin mapping.",
            "Annotate designators (R1, C1...).",
            "Use power symbols and net labels.",
            "Add PWR_FLAG for power nets (KiCad ERC).",
            "Run ERC (Electrical Rules Check).",
            "Add notes and revision info.",
          ),
        ],
        {
          about: [
            "ERC warns about unconnected pins, outputs driving each other and power inputs without sources; fix or explain each warning.",
            "Mark unused pins with no-connect flags (X) so ERC knows they're intentional.",
            "Organise with hierarchical sheets for bigger designs (power, MCU, sensors).",
          ],
          steps: [
            "Place symbols.",
            "Wire and label nets.",
            "Annotate.",
            "Run ERC and fix.",
            "Add notes.",
          ],
          example:
            "ERC flags that the ESP32 EN pin has no pull-up. The student adds 10k and 1 µF, preventing a board that wouldn't boot reliably.",
          mistakes: ["Ignoring ERC warnings.", "No-connects not marked.", "Wrong symbol pinouts."],
          practice: [
            "Draw an LED + regulator schematic.",
            "Run ERC and fix warnings.",
            "Use net labels for signals.",
          ],
        },
        [
          Q(
            "ERC checks…",
            ["Electrical rule issues in the schematic", "Board clearances", "Prices", "Colours"],
            0,
            "Schematic check.",
          ),
          Q(
            "No-connect flag tells ERC…",
            ["A pin is intentionally unconnected", "To delete the pin", "To ground it", "Nothing"],
            0,
            "Intent.",
          ),
          Q(
            "PWR_FLAG in KiCad indicates…",
            ["A net is driven by a power source", "A fuse", "A LED", "A via"],
            0,
            "ERC power.",
          ),
        ],
        orderLab(
          "Order schematic capture steps.",
          [
            "Place symbols",
            "Connect wires and net labels",
            "Add power symbols and PWR_FLAG",
            "Annotate designators",
            "Run ERC",
            "Fix warnings and add notes",
          ],
          "Draw → label → annotate → check → fix.",
        ),
      ),
      L(
        "pcb-footprints",
        "Footprints and packages",
        10,
        "Footprints define the physical pads for each component. Wrong footprints are the #1 cause of failed boards.",
        [
          TABLE(
            ["Component", "Common footprints"],
            ["Resistor THT", "Axial 7.62–10.16 mm pitch"],
            ["Resistor SMD", "0805, 0603, 1206"],
            ["Capacitor electrolytic", "Radial D5/D6.3/D8 with lead pitch"],
            ["Transistor", "TO-92, SOT-23, TO-220"],
            ["IC", "DIP-8, SOIC-8, QFN, TSSOP"],
            ["Connectors", "Pin header 2.54 mm, JST-XH 2.5 mm, screw terminal 5.08 mm"],
            ["Modules", "ESP32-WROOM-32, Arduino Nano"],
          ),
        ],
        {
          about: [
            "Always verify footprints against the datasheet's recommended land pattern and your actual purchased part.",
            "Pin numbering must match between symbol and footprint (e.g. SOT-23 transistor pinouts vary by part).",
            "Print the PCB at 1:1 scale and place real parts on the paper to check fit before ordering.",
          ],
          steps: [
            "Choose package from datasheet.",
            "Select matching footprint.",
            "Verify pin mapping.",
            "Check dimensions.",
            "Do a 1:1 print test.",
          ],
          example:
            "A board arrives with a MOSFET that doesn't work: the symbol's G-D-S didn't match the SOT-23 footprint's pin order. Verifying pin mapping would have prevented it.",
          mistakes: [
            "Assuming footprints from memory.",
            "Wrong pin mapping.",
            "Wrong pitch for connectors.",
          ],
          practice: [
            "Assign footprints for 10 parts.",
            "Check a SOT-23 pin mapping.",
            "Print a 1:1 layout and test parts.",
          ],
        },
        [
          Q(
            "#1 cause of failed boards?",
            ["Wrong footprints/pin mapping", "Silkscreen colour", "Board shape", "Logo"],
            0,
            "Footprints.",
          ),
          Q("Pin header pitch?", ["2.54 mm", "5 mm", "1 mm", "10 mm"], 0, "0.1 inch."),
          Q(
            "Quick physical check before ordering?",
            ["Print 1:1 and place real parts", "Guess", "Look at screen only", "Nothing"],
            0,
            "Paper test.",
          ),
        ],
        matchLab(
          "Pick the footprint.",
          ["TO-220", "SOIC-8", "0805"],
          [
            ["7805 regulator through-hole", "TO-220"],
            ["SMD 8-pin op-amp", "SOIC-8"],
            ["Small SMD resistor", "0805"],
            ["IRLZ44N MOSFET", "TO-220"],
            ["SMD 555 timer", "SOIC-8"],
            ["SMD decoupling capacitor", "0805"],
          ],
          "Power THT, SMD IC, SMD passive.",
        ),
      ),
      L(
        "pcb-layers",
        "Layers, stack-up and board specs",
        8,
        "Board specifications affect cost, performance and what's possible.",
        [
          TABLE(
            ["Spec", "Typical student choice"],
            ["Layers", "2"],
            ["Thickness", "1.6 mm"],
            ["Copper weight", "1 oz (35 µm)"],
            ["Min track/space", "0.15–0.2 mm (6–8 mil)"],
            ["Min drill", "0.3 mm"],
            ["Finish", "HASL (lead-free) or ENIG"],
            ["Mask colour", "Green (cheapest/fastest)"],
          ),
        ],
        {
          about: [
            "2-layer boards handle most microcontroller projects; 4-layer boards help with dense designs, RF and noise (dedicated ground plane).",
            "Use your manufacturer's capabilities as design rules; tighter rules increase cost.",
            "ENIG finish is flat and good for fine-pitch SMD; HASL is cheaper.",
          ],
          steps: [
            "Choose manufacturer.",
            "Read capabilities.",
            "Set design rules in KiCad.",
            "Choose layer count.",
            "Choose finish and colour.",
          ],
          example:
            "A student sets KiCad rules to 0.2 mm track/space and 0.3 mm drill to match JLCPCB's standard service, avoiding extra costs.",
          mistakes: [
            "Rules tighter than needed.",
            "Not matching fab capabilities.",
            "4 layers when 2 suffice.",
          ],
          practice: [
            "Read a manufacturer's capability page.",
            "Set design rules in KiCad.",
            "Compare 2- and 4-layer prices.",
          ],
        },
        [
          Q("Typical board thickness?", ["1.6 mm", "16 mm", "0.1 mm", "5 mm"], 0, "Standard."),
          Q(
            "1 oz copper is about…",
            ["35 µm thick", "1 mm", "35 mm", "1 µm"],
            0,
            "Weight per area.",
          ),
          Q(
            "Design rules should match…",
            ["Manufacturer capabilities", "Your favourite numbers", "Nothing", "Colours"],
            0,
            "Manufacturability.",
          ),
        ],
        calcLab(
          "Unit conversions (1 mil = 0.0254 mm).",
          [
            { label: "8 mil in mm", answer: 0.2032, tol: 0.003, unit: "mm" },
            { label: "0.15 mm in mil", answer: 5.906, tol: 0.003, unit: "mil" },
            { label: "100 mil (0.1 inch) in mm", answer: 2.54, tol: 0, unit: "mm" },
          ],
          "8 × 0.0254; 0.15/0.0254; 100 × 0.0254.",
        ),
      ),
      L(
        "pcb-outline",
        "Board outline and mechanical design",
        8,
        "The board must fit its enclosure and be easy to mount and connect.",
        [
          UL(
            "Draw outline on Edge.Cuts layer.",
            "Add mounting holes (M3 = 3.2 mm hole).",
            "Rounded corners reduce damage.",
            "Connectors at board edges.",
            "Keep-out areas for antennas and screws.",
            "Check enclosure dimensions and component heights.",
          ),
        ],
        {
          about: [
            "Measure the enclosure first: internal dimensions, screw bosses, cable entry positions.",
            "Export a 3D model (STEP) to check fit in mechanical CAD (FreeCAD) if needed.",
            "Leave clearance from board edge for tracks (≥0.3–0.5 mm) to avoid exposure when boards are cut.",
          ],
          steps: [
            "Measure enclosure.",
            "Draw outline.",
            "Place mounting holes.",
            "Position connectors.",
            "Check 3D fit.",
          ],
          example:
            "A board designed 2 mm too wide doesn't fit the IP65 box. The revised design uses the enclosure's datasheet dimensions and fits perfectly.",
          mistakes: [
            "Designing before choosing an enclosure.",
            "No mounting holes.",
            "Tracks too close to the edge.",
          ],
          practice: [
            "Design an outline for a specific box.",
            "Add M3 holes.",
            "Export a STEP model.",
          ],
        },
        [
          Q(
            "Board outline layer in KiCad?",
            ["Edge.Cuts", "F.Cu", "B.SilkS", "F.Mask"],
            0,
            "Outline.",
          ),
          Q(
            "M3 mounting hole diameter?",
            ["~3.2 mm", "~1 mm", "~10 mm", "~0.3 mm"],
            0,
            "Clearance.",
          ),
          Q(
            "Connectors should usually be placed…",
            ["At board edges", "In the centre", "Under ICs", "Anywhere"],
            0,
            "Access.",
          ),
        ],
        calcLab(
          "Fit calculations.",
          [
            {
              label:
                "Enclosure internal width 62 mm, 1 mm clearance each side → max board width (mm)",
              answer: 60,
              tol: 0,
              unit: "mm",
            },
            { label: "Board 60 × 45 mm area (cm²)", answer: 27, tol: 0, unit: "cm²" },
            {
              label: "Boards per 100 × 100 mm panel area (whole number, by area)",
              answer: 3,
              tol: 0,
              unit: "boards",
            },
          ],
          "62 − 2; 6 × 4.5; floor(100/27).",
        ),
      ),
      L(
        "pcb-placement",
        "Component placement",
        10,
        "Good placement makes routing easy and the board reliable. Spend more time here than on routing.",
        [
          UL(
            "Place connectors and mechanical parts first.",
            "Group by function (power, MCU, sensors, outputs).",
            "Keep signal paths short and logical.",
            "Decoupling capacitors close to IC power pins.",
            "Separate noisy (switching, motors) from sensitive (analog, RF).",
            "Orient polarised parts consistently.",
          ),
        ],
        {
          about: [
            "Follow the schematic's flow: input on one side, processing in the middle, outputs on the other.",
            "Hot parts (regulators, MOSFETs) need space and copper for heat; keep them away from temperature sensors.",
            "Consistent orientation (all diodes the same way) speeds assembly and inspection.",
          ],
          steps: [
            "Place fixed parts.",
            "Group functional blocks.",
            "Place decoupling caps.",
            "Arrange for short paths.",
            "Review heat and noise.",
          ],
          example:
            "Moving a DHT22 away from the AMS1117 regulator fixes readings that were 3 °C too high due to regulator heat.",
          mistakes: [
            "Routing before placement is optimised.",
            "Decoupling caps far from ICs.",
            "Sensors near heat sources.",
          ],
          practice: [
            "Place parts for an ESP32 sensor board.",
            "Group functional blocks.",
            "Check ratsnest lines for crossings.",
          ],
        },
        [
          Q(
            "Place first…",
            ["Connectors and mechanical parts", "Resistors", "Logos", "Vias"],
            0,
            "Constraints.",
          ),
          Q(
            "Decoupling capacitors go…",
            ["Close to IC power pins", "Far away", "On connectors", "Anywhere"],
            0,
            "Short loop.",
          ),
          Q(
            "Temperature sensors should be away from…",
            ["Regulators and hot parts", "Connectors", "Labels", "Holes"],
            0,
            "Accuracy.",
          ),
        ],
        orderLab(
          "Order the placement process.",
          [
            "Place connectors and mounting holes",
            "Place main IC/module",
            "Place decoupling capacitors next to IC pins",
            "Group power section components",
            "Place sensors and outputs by function",
            "Review ratsnest and adjust",
          ],
          "Fixed → core → support → blocks → refine.",
        ),
      ),
    ]),
    chapter("Routing and rules", "intermediate", [
      L(
        "pcb-routing",
        "Routing tracks",
        10,
        "Routing connects pads with copper tracks according to the netlist.",
        [
          UL(
            "Route power and critical signals first.",
            "Use 45° angles, avoid 90° corners (habit/manufacturing).",
            "Keep tracks short and direct.",
            "Use vias to change layers when needed.",
            "Don't route under sensitive parts unnecessarily.",
            "Interactive router (push and shove) in KiCad helps.",
          ),
        ],
        {
          about: [
            "Two-layer strategy: top layer mostly horizontal, bottom mostly vertical, plus ground plane pour on bottom.",
            "Avoid acute angles (acid traps) and very long thin traces for power.",
            "Autorouters exist but manual routing gives better results for small boards; learn manual first.",
          ],
          steps: [
            "Route power traces.",
            "Route critical signals.",
            "Route remaining nets.",
            "Add vias as needed.",
            "Clean up and check.",
          ],
          example:
            "A student routes a 5 V track from the regulator to the ESP32 module first with 0.8 mm width, then signal tracks at 0.25 mm.",
          mistakes: [
            "Routing signals first and squeezing power later.",
            "Excessive vias.",
            "Unnecessarily long tracks.",
          ],
          practice: [
            "Route a simple LED board.",
            "Use the interactive router.",
            "Minimise vias in a design.",
          ],
        },
        [
          Q(
            "Route first…",
            ["Power and critical signals", "Logos", "Silkscreen", "Random tracks"],
            0,
            "Priority.",
          ),
          Q(
            "Preferred track angles?",
            ["45°", "Acute angles", "90° only", "Random curves"],
            0,
            "Clean routing.",
          ),
          Q(
            "Changing layers uses…",
            ["Vias", "Silkscreen", "Pads only", "Solder mask"],
            0,
            "Interlayer.",
          ),
        ],
        matchLab(
          "Good or poor routing practice?",
          ["Good", "Poor"],
          [
            ["Short direct track from cap to IC pin", "Good"],
            ["Thin 0.2 mm track carrying 2 A", "Poor"],
            ["45° corners", "Good"],
            ["Acute angle acid trap", "Poor"],
            ["Ground plane on bottom layer", "Good"],
            ["10 vias on a simple signal", "Poor"],
          ],
          "Short, sized correctly, clean.",
        ),
      ),
      L(
        "pcb-track-width",
        "Track width and current",
        9,
        "Tracks must be wide enough to carry current without excessive heating or voltage drop.",
        [
          TABLE(
            ["Current (1 oz, external, ~10 °C rise)", "Approx. width"],
            ["0.3 A", "0.15–0.2 mm"],
            ["0.5 A", "0.25 mm"],
            ["1 A", "0.4–0.5 mm"],
            ["2 A", "1.0 mm"],
            ["3 A", "1.5–2 mm"],
            ["5 A+", "Copper pours, 2 oz, or wires"],
          ),
        ],
        {
          about: [
            "Use an IPC-2221/2152 track width calculator (KiCad has a calculator tool) for accurate values.",
            "Resistance: copper track resistance R = ρ × L ÷ (W × T). Long power tracks lose voltage.",
            "Wider is usually better for power and ground when space allows.",
          ],
          steps: [
            "Estimate current per net.",
            "Use calculator for width.",
            "Set net classes in KiCad.",
            "Route with correct widths.",
            "Check voltage drop.",
          ],
          example:
            "A 3 A motor supply track at 0.5 mm heats up and smells. Redesigning with a 2 mm track and copper pour solves it.",
          mistakes: [
            "Default widths for power.",
            "Ignoring voltage drop over long tracks.",
            "No net classes.",
          ],
          practice: [
            "Use KiCad's calculator for 1 A and 3 A.",
            "Create net classes (Power, Signal).",
            "Calculate a track's resistance.",
          ],
        },
        [
          Q(
            "Track for 2 A (1 oz external) ≈",
            ["~1 mm", "0.1 mm", "5 mm", "0.01 mm"],
            0,
            "Approx.",
          ),
          Q(
            "KiCad net classes help…",
            ["Apply widths/clearances per net type", "Change colours", "Order parts", "Nothing"],
            0,
            "Rules.",
          ),
          Q(
            "Standard for track current calculations?",
            ["IPC-2221/2152", "ISO 9001", "HTML5", "USB"],
            0,
            "Industry.",
          ),
        ],
        calcLab(
          "Track resistance (copper ρ = 1.72 × 10⁻⁸ Ω·m, 1 oz = 35 µm).",
          [
            {
              label: "Cross-section of 1 mm × 35 µm (m², ×10⁻⁸)",
              answer: 3.5,
              tol: 0,
              unit: "×10⁻⁸ m²",
            },
            { label: "Resistance of 100 mm length (mΩ)", answer: 49.14, tol: 0.003, unit: "mΩ" },
            { label: "Voltage drop at 2 A (mV)", answer: 98.29, tol: 0.003, unit: "mV" },
          ],
          "0.001 × 0.000035; ρL/A = 1.72e-8 × 0.1/3.5e-8; × 2.",
        ),
      ),
      L(
        "pcb-ground",
        "Ground planes and power distribution",
        10,
        "Solid ground planes reduce noise, improve stability and simplify routing.",
        [
          UL(
            "Pour ground (GND zone) on one layer, usually bottom.",
            "Connect top-layer grounds with stitching vias.",
            "Avoid splitting ground planes with long tracks.",
            "Star or plane distribution for power.",
            "Thermal relief on pads for easier soldering.",
            "Separate high-current return paths from sensitive circuits.",
          ),
        ],
        {
          about: [
            "Return current flows back under the signal trace on the ground plane; gaps force long loops that radiate noise.",
            "Copper pours (zones) in KiCad automatically fill areas and keep clearances; refill zones before DRC (shortcut B).",
            "For mixed-signal boards, keep analog and digital sections separated but on one continuous ground plane, connected at a single region.",
          ],
          steps: [
            "Add GND zone on bottom.",
            "Add stitching vias.",
            "Check for plane splits.",
            "Route power with wide tracks/pours.",
            "Refill zones and DRC.",
          ],
          example:
            "An ESP32 board with a fragmented ground plane has unstable Wi-Fi. Re-routing to keep the bottom plane solid improves range and stability.",
          mistakes: [
            "Slicing the ground plane with tracks.",
            "No stitching vias.",
            "Forgetting to refill zones.",
          ],
          practice: ["Add a GND pour.", "Place stitching vias.", "Find and fix a plane split."],
        },
        [
          Q(
            "Ground planes reduce…",
            ["Noise and loop area", "Board cost always", "Component count", "Colour"],
            0,
            "Return paths.",
          ),
          Q("KiCad shortcut to refill zones?", ["B", "R", "G", "Ctrl+Z"], 0, "Fill."),
          Q(
            "Return current flows…",
            ["Under the signal trace on the plane", "Randomly", "Through air", "Nowhere"],
            0,
            "Path of least impedance.",
          ),
        ],
        orderLab(
          "Order the ground plane steps.",
          [
            "Route critical signals mostly on top",
            "Add a GND zone on the bottom layer",
            "Fill zones (B)",
            "Add stitching vias near ground pads",
            "Check for splits from bottom tracks",
            "Refill and run DRC",
          ],
          "Route → pour → fill → stitch → inspect → check.",
        ),
      ),
      L(
        "pcb-decoupling",
        "Decoupling and power integrity",
        8,
        "Decoupling capacitors supply quick bursts of current to chips and keep supply voltage stable.",
        [
          UL(
            "100 nF ceramic at each IC power pin.",
            "Bulk capacitor (10–100 µF) near power entry.",
            "Short connections: cap → pin → via to ground.",
            "ESP32: 10 µF + 100 nF near module power pins.",
            "Separate supply branches for noisy loads.",
            "Ferrite beads between noisy and sensitive rails.",
          ),
        ],
        {
          about: [
            "Inductance of long tracks makes distant capacitors ineffective at high frequencies. Place caps within a few mm.",
            "Wi-Fi modules draw 300–500 mA bursts; bulk capacitors prevent brownout resets.",
            "Order matters: current should flow from supply → capacitor → IC pin, with the shortest ground return.",
          ],
          steps: [
            "Identify IC power pins.",
            "Place 100 nF caps close.",
            "Add bulk caps.",
            "Route short connections.",
            "Check power path.",
          ],
          example:
            "An ESP32 board resets when Wi-Fi starts. Adding a 470 µF bulk capacitor near the module and moving 100 nF caps closer fixes it.",
          mistakes: [
            "Caps placed far from pins.",
            "Long thin ground connections.",
            "No bulk capacitance.",
          ],
          practice: [
            "Place decoupling for an MCU.",
            "Add bulk caps for a Wi-Fi module.",
            "Review power paths.",
          ],
        },
        [
          Q(
            "Typical decoupling cap per IC pin?",
            ["100 nF ceramic", "1000 µF electrolytic only", "1 pF", "None"],
            0,
            "Standard.",
          ),
          Q(
            "Why place caps close?",
            ["Track inductance reduces effectiveness", "Looks nice", "Saves solder", "Nothing"],
            0,
            "High frequency.",
          ),
          Q(
            "Wi-Fi bursts need…",
            ["Bulk capacitance", "Nothing", "Thinner tracks", "More LEDs"],
            0,
            "Current reservoir.",
          ),
        ],
        matchLab(
          "Where should each capacitor go?",
          ["Next to IC power pin", "At power input", "Next to Wi-Fi module"],
          [
            ["100 nF for ATmega328P VCC", "Next to IC power pin"],
            ["100 µF after the DC jack", "At power input"],
            ["470 µF for ESP32 bursts", "Next to Wi-Fi module"],
            ["100 nF for 74HC595", "Next to IC power pin"],
            ["Bulk cap after reverse-polarity diode", "At power input"],
            ["10 µF on ESP32 3V3 pin", "Next to Wi-Fi module"],
          ],
          "Local, input, burst reservoir.",
        ),
      ),
      L(
        "pcb-drc",
        "Design rules and DRC",
        9,
        "Design Rule Check (DRC) finds violations that would cause manufacturing or electrical problems.",
        [
          TABLE(
            ["Rule", "Typical value"],
            ["Track width min", "0.2 mm"],
            ["Clearance min", "0.2 mm"],
            ["Via drill / pad", "0.3 / 0.6 mm"],
            ["Board edge clearance", "0.5 mm"],
            ["Annular ring", "≥0.13 mm"],
            ["Silkscreen on pads", "Not allowed"],
          ),
        ],
        {
          about: [
            "DRC also finds unconnected nets (ratsnest remaining), which mean missing connections.",
            "Higher voltages need larger clearances (e.g. mains sections need several mm creepage).",
            "Run DRC often, not just at the end.",
          ],
          steps: [
            "Set rules from manufacturer.",
            "Run DRC.",
            "Fix errors.",
            "Review warnings.",
            "Re-run until clean.",
          ],
          example:
            "DRC shows 3 unrouted nets: the student had forgotten to connect a sensor's ground. Fixing it before ordering saves a board respin.",
          mistakes: [
            "Ignoring unconnected warnings.",
            "Default rules not matching fab.",
            "Small clearances for high voltage.",
          ],
          practice: ["Run DRC on a design.", "Fix all errors.", "Set net class clearances."],
        },
        [
          Q(
            "Remaining ratsnest lines mean…",
            ["Unrouted connections", "Perfect board", "Silkscreen", "Nothing"],
            0,
            "Missing tracks.",
          ),
          Q(
            "High voltage needs…",
            ["Larger clearances/creepage", "Smaller clearances", "No rules", "Thinner tracks"],
            0,
            "Safety.",
          ),
          Q(
            "Run DRC…",
            ["Often during design", "Only after ordering", "Never", "Once a year"],
            0,
            "Continuous.",
          ),
        ],
        orderLab(
          "Order the DRC workflow.",
          [
            "Enter manufacturer rules in Board Setup",
            "Fill zones",
            "Run DRC",
            "Fix errors (clearance, unconnected)",
            "Review warnings",
            "Re-run until clean",
          ],
          "Rules → fill → check → fix → recheck.",
        ),
      ),
      L(
        "pcb-silkscreen",
        "Silkscreen, labels and documentation on the board",
        7,
        "Clear silkscreen speeds assembly, testing and repair.",
        [
          UL(
            "Designators near parts (R1, C2).",
            "Polarity marks (+, diode bands, pin 1 dots).",
            "Connector pin labels (VCC, GND, SDA).",
            "Board name, version, date.",
            "Test point labels.",
            "Keep silkscreen off pads; readable size (≥1 mm text height).",
          ),
        ],
        {
          about: [
            "Connector labels prevent wiring mistakes in the field, especially for power polarity.",
            'Fab notes: some manufacturers add order numbers on silkscreen; request a location or "remove order number" option.',
            "A small QR code linking to documentation helps technicians.",
          ],
          steps: [
            "Adjust designator positions.",
            "Add polarity marks.",
            "Label connectors.",
            "Add version info.",
            "Check readability.",
          ],
          example:
            "Field installers stop reversing battery wires after the board shows large +BAT and −BAT labels next to the terminal block.",
          mistakes: ["Silkscreen on pads.", "Tiny unreadable text.", "Missing polarity marks."],
          practice: [
            "Label connectors on your board.",
            "Add version text.",
            "Check silkscreen in 3D view.",
          ],
        },
        [
          Q(
            "Silkscreen should not be…",
            ["On pads", "Near parts", "Readable", "Used"],
            0,
            "Solderability.",
          ),
          Q(
            "Connector labels help…",
            ["Prevent wiring mistakes", "Increase cost only", "Nothing", "Slow assembly"],
            0,
            "Field use.",
          ),
          Q(
            "Board version on silkscreen helps…",
            ["Track revisions", "Decoration", "Wi-Fi", "Nothing"],
            0,
            "Traceability.",
          ),
        ],
        matchLab(
          "What should the silkscreen show?",
          ["Polarity mark", "Connector label", "Version info"],
          [
            ["+ near the electrolytic capacitor pad", "Polarity mark"],
            ["SDA SCL GND VCC beside header", "Connector label"],
            ['"TankMon v1.2 2026-12"', "Version info"],
            ["Dot at pin 1 of IC", "Polarity mark"],
            ["+BAT −BAT at terminal block", "Connector label"],
            ["Revision letter B", "Version info"],
          ],
          "Orientation, wiring, traceability.",
        ),
      ),
      L(
        "pcb-power-thermal",
        "Power, heat and high-current design",
        8,
        "Power sections need wide copper, heat spreading and safe layouts.",
        [
          UL(
            "Use copper pours for high-current paths.",
            "Thermal pads/vias under regulators and MOSFETs.",
            "Keep switching loops small (buck converter input cap, switch, diode).",
            "Place inductors and switching nodes away from sensitive signals.",
            "Fuses and protection near inputs.",
            "Consider 2 oz copper for high current.",
          ),
        ],
        {
          about: [
            "Buck converter layout: the hot loop (input capacitor → switch → diode/low-side FET) must be as small as possible to reduce EMI.",
            "Copper area acts as a heatsink: thermal vias move heat to the other layer's pour.",
            "Follow datasheet layout examples for switching regulators; they encode hard-won experience.",
          ],
          steps: [
            "Identify high-current paths.",
            "Use pours and wide tracks.",
            "Add thermal vias.",
            "Minimise switching loops.",
            "Follow datasheet layout.",
          ],
          example:
            "A buck module redesign with a tight hot loop and solid ground pour reduces output noise and passes a simple radio interference test.",
          mistakes: [
            "Large switching loops.",
            "No thermal relief for hot parts.",
            "Ignoring datasheet layout guidance.",
          ],
          practice: [
            "Lay out a buck converter per datasheet.",
            "Add thermal vias under a regulator.",
            "Estimate copper area for heat.",
          ],
        },
        [
          Q(
            "Buck converter hot loop should be…",
            ["As small as possible", "Large", "Anywhere", "Under sensors"],
            0,
            "EMI.",
          ),
          Q(
            "Thermal vias…",
            ["Move heat to other layers", "Carry signals only", "Hold screws", "Nothing"],
            0,
            "Heat spreading.",
          ),
          Q(
            "Best layout guidance for switchers?",
            ["Datasheet layout examples", "Guessing", "Social media", "None"],
            0,
            "Reference.",
          ),
        ],
        calcLab(
          "Thermal via planning.",
          [
            {
              label: "Regulator 1.5 W, target ≤ 40 °C rise: required thermal resistance (°C/W)",
              answer: 26.67,
              tol: 0.003,
              unit: "°C/W",
            },
            {
              label: "If one via ≈ 100 °C/W, vias in parallel needed for 26.67 °C/W (round up)",
              answer: 4,
              tol: 0,
              unit: "vias",
            },
            {
              label: "Heat rise with 6 vias (≈16.7 °C/W) at 1.5 W (°C)",
              answer: 25,
              tol: 0.005,
              unit: "°C",
            },
          ],
          "40/1.5; ceil(100/26.67); 1.5 × 100/6.",
        ),
      ),
      L(
        "pcb-signal",
        "Signal integrity and RF basics",
        8,
        "Fast signals and radio need extra care even on simple boards.",
        [
          UL(
            "Keep high-speed signals short with solid ground below.",
            "USB D+/D− as a matched differential pair (90 Ω).",
            "Crystals close to MCU with guard ground.",
            "Antenna keep-out zones (no copper under/near module antenna).",
            "Avoid routing fast signals across plane gaps.",
            "Series resistors to reduce ringing.",
          ),
        ],
        {
          about: [
            "ESP32 module antennas must hang over the board edge or have no copper/ground beneath them as per datasheet.",
            "Differential pairs: route together, equal length, consistent spacing.",
            "For simple I²C/UART at low speeds, signal integrity is rarely an issue; focus on clean grounding.",
          ],
          steps: [
            "Identify fast/RF signals.",
            "Place sources and loads close.",
            "Keep ground solid beneath.",
            "Follow antenna keep-out.",
            "Route differential pairs correctly.",
          ],
          example:
            "An ESP32 board with copper pour under the antenna has 10 m range; redesigning with the antenna over the edge restores 50 m range.",
          mistakes: [
            "Copper under antennas.",
            "Crystals far from MCU.",
            "USB pairs routed separately.",
          ],
          practice: [
            "Read ESP32 module layout guidelines.",
            "Route a USB pair in KiCad.",
            "Place a crystal correctly.",
          ],
        },
        [
          Q(
            "Under an ESP32 PCB antenna…",
            ["No copper or ground", "Solid ground", "Batteries", "Big capacitors"],
            0,
            "Keep-out.",
          ),
          Q(
            "USB data lines should be…",
            [
              "Routed as a differential pair",
              "Separated widely",
              "Very long",
              "On different layers randomly",
            ],
            0,
            "90 Ω.",
          ),
          Q(
            "Crystals should be placed…",
            ["Close to the MCU", "At board edge far away", "Under antenna", "Anywhere"],
            0,
            "Short traces.",
          ),
        ],
        matchLab(
          "Good or bad RF/signal practice?",
          ["Good", "Bad"],
          [
            ["ESP32 antenna overhanging board edge", "Good"],
            ["Ground pour under the antenna", "Bad"],
            ["Crystal 3 mm from MCU", "Good"],
            ["USB D+ and D− routed on opposite sides of the board", "Bad"],
            ["Solid ground plane under fast signals", "Good"],
            ["Fast clock crossing a plane gap", "Bad"],
          ],
          "Follow datasheet guidance.",
        ),
      ),
    ]),
    chapter("Manufacturing and beyond", "advanced", [
      L(
        "pcb-gerbers",
        "Generating Gerbers and drill files",
        9,
        "Manufacturers need Gerber files for each layer and drill files for holes.",
        [
          TABLE(
            ["File", "Layer"],
            ["F.Cu / B.Cu", "Top/bottom copper"],
            ["F.Mask / B.Mask", "Solder mask"],
            ["F.SilkS / B.SilkS", "Silkscreen"],
            ["Edge.Cuts", "Board outline"],
            ["F.Paste", "Stencil (for SMD assembly)"],
            ["Drill (.drl)", "Holes (Excellon)"],
          ),
        ],
        {
          about: [
            "KiCad: File → Fabrication Outputs → Gerbers, then Generate Drill Files. Use manufacturer's recommended settings.",
            "Zip all files and upload to the fab's website; their viewer shows a preview.",
            "Always check Gerbers in KiCad's Gerber Viewer before ordering.",
          ],
          steps: [
            "Plot Gerbers.",
            "Generate drill files.",
            "View in Gerber Viewer.",
            "Zip files.",
            "Upload and review preview.",
          ],
          example:
            "A student forgets Edge.Cuts in the Gerber export; the fab rejects the order. Re-exporting with the outline fixes it.",
          mistakes: ["Missing layers.", "No drill file.", "Not previewing."],
          practice: [
            "Export Gerbers for your board.",
            "Check them in the viewer.",
            "Upload to a fab's preview (without ordering).",
          ],
        },
        [
          Q(
            "Board outline layer in Gerbers?",
            ["Edge.Cuts", "F.SilkS", "F.Paste", "B.Mask"],
            0,
            "Outline.",
          ),
          Q("Stencil layer?", ["F.Paste", "F.Cu", "Edge.Cuts", "Drill"], 0, "Solder paste."),
          Q(
            "Before ordering…",
            ["Preview Gerbers", "Delete files", "Skip DRC", "Nothing"],
            0,
            "Verification.",
          ),
        ],
        orderLab(
          "Order the manufacturing export steps.",
          [
            "Run final DRC",
            "Plot Gerber layers",
            "Generate drill files",
            "Check files in Gerber Viewer",
            "Zip all files",
            "Upload and review manufacturer preview",
          ],
          "Check → export → verify → submit.",
        ),
      ),
      L(
        "pcb-ordering",
        "Ordering PCBs",
        8,
        "Ordering boards involves choosing options, cost and delivery.",
        [
          UL(
            "Fabs: JLCPCB, PCBWay, Seeed, local fabricators.",
            "Options: layers, thickness, colour, finish, quantity.",
            "Shipping to Tanzania: courier times and import duties.",
            "Consider assembly service (PCBA) for SMD parts.",
            "Order prototypes (5–10) before larger batches.",
            "Keep order records for repeat orders.",
          ),
        ],
        {
          about: [
            "Total cost includes boards, shipping, possible customs duties and clearing fees; plan budget and time (often 1–3 weeks).",
            "Panelisation: combining several small designs may reduce cost (check fab rules).",
            "Local options: university labs or local PCB makers can produce simple single/double-sided boards quickly.",
          ],
          steps: [
            "Choose fab.",
            "Upload Gerbers.",
            "Select options.",
            "Check price and shipping.",
            "Order prototypes.",
          ],
          example:
            "A student team orders 5 boards for USD 2 plus USD 18 shipping; boards arrive in Dar es Salaam in 10 days.",
          mistakes: [
            "Ordering large quantities before testing.",
            "Ignoring shipping/customs.",
            "Wrong options (thickness, finish).",
          ],
          practice: [
            "Get quotes from 2 fabs.",
            "Estimate total landed cost.",
            "Plan a prototype timeline.",
          ],
        },
        [
          Q(
            "Before large batches…",
            ["Order and test prototypes", "Order 1,000 immediately", "Skip testing", "Skip DRC"],
            0,
            "Risk.",
          ),
          Q(
            "Total cost includes…",
            ["Boards, shipping and customs", "Only boards", "Nothing", "Only design time"],
            0,
            "Landed cost.",
          ),
          Q(
            "PCBA means…",
            ["PCB assembly service", "PCB alarm", "Power cable", "Nothing"],
            0,
            "Assembled boards.",
          ),
        ],
        calcLab(
          "Landed cost (USD → TSh at 2,600).",
          [
            { label: "Boards $2 + shipping $18 = total USD", answer: 20, tol: 0, unit: "USD" },
            { label: "Total in TSh", answer: 52000, tol: 0, unit: "TSh" },
            { label: "Cost per board for 5 boards (TSh)", answer: 10400, tol: 0, unit: "TSh" },
          ],
          "2 + 18; × 2,600; ÷ 5.",
        ),
      ),
      L(
        "pcb-bom",
        "BOM and assembly files",
        8,
        "The Bill of Materials (BOM) and position files enable purchasing and assembly.",
        [
          UL(
            "BOM: designator, value, footprint, manufacturer part number, quantity.",
            "Add supplier part numbers (LCSC, Mouser, local shop).",
            "Pick-and-place (CPL/position) file for machine assembly.",
            "Interactive HTML BOM for hand assembly.",
            "Mark DNP (do not populate) parts.",
            "Check stock availability.",
          ),
        ],
        {
          about: [
            "Grouping identical parts in the BOM simplifies purchasing (e.g. 12 × 100 nF 0805).",
            "Alternate parts: list substitutes in case of stockouts.",
            "Local sourcing: note parts available in Kariakoo for quick repairs and small batches.",
          ],
          steps: [
            "Generate BOM from KiCad.",
            "Add part numbers.",
            "Check availability.",
            "Generate position file.",
            "Create interactive BOM.",
          ],
          example:
            "A team uses an interactive HTML BOM to hand-assemble 10 boards in two hours, with each part highlighted on screen.",
          mistakes: ["BOM without part numbers.", "No alternates.", "Forgetting DNP markings."],
          practice: ["Export a BOM.", "Add LCSC part numbers.", "Generate an interactive BOM."],
        },
        [
          Q(
            "BOM stands for…",
            ["Bill of Materials", "Board Output Map", "Basic Order Method", "Box of modules"],
            0,
            "Parts list.",
          ),
          Q(
            "Position (CPL) files are for…",
            ["Machine assembly placement", "Shipping", "Schematic", "Colours"],
            0,
            "Pick-and-place.",
          ),
          Q(
            "Interactive BOMs help…",
            ["Hand assembly", "Routing", "Simulation", "Nothing"],
            0,
            "Locate parts.",
          ),
        ],
        calcLab(
          "BOM costing for 10 boards.",
          [
            {
              label: "12 × 100 nF per board × 10 boards = capacitors",
              answer: 120,
              tol: 0,
              unit: "pcs",
            },
            { label: "At TSh 50 each: capacitor cost (TSh)", answer: 6000, tol: 0, unit: "TSh" },
            {
              label: "Add ESP32 modules 10 × 18,000: total (TSh)",
              answer: 186000,
              tol: 0,
              unit: "TSh",
            },
          ],
          "12 × 10; × 50; + 180,000.",
        ),
      ),
      L(
        "pcb-assembly",
        "Assembling your PCB",
        9,
        "Assembly brings the board to life. Order and technique matter.",
        [
          UL(
            "Inspect bare boards (shorts, defects).",
            "Solder SMD parts first (smallest to largest).",
            "Then THT parts by height.",
            "Use stencil + paste + hot air/reflow for many SMD parts.",
            "Inspect joints and polarity.",
            "Clean flux residue.",
          ),
        ],
        {
          about: [
            "Before soldering, check VCC–GND resistance on the bare board for manufacturing shorts (rare but possible).",
            "Assembling in stages (power section first, then test, then MCU) limits damage if something is wrong.",
            "Hot plates and cheap reflow ovens make small-batch SMD assembly easier.",
          ],
          steps: [
            "Inspect bare PCB.",
            "Assemble power section.",
            "Test power rails.",
            "Assemble remaining parts.",
            "Inspect and clean.",
          ],
          example:
            "A student assembles the regulator section first and finds a footprint mistake (wrong pinout) before mounting the expensive ESP32 module.",
          mistakes: [
            "Assembling everything before testing power.",
            "Wrong polarity parts.",
            "Skipping inspection.",
          ],
          practice: [
            "Assemble a board in stages.",
            "Test power before MCU.",
            "Inspect with magnification.",
          ],
        },
        [
          Q(
            "Assemble which section first?",
            ["Power section, then test", "MCU first", "Connectors only", "Random"],
            0,
            "Staged.",
          ),
          Q(
            "SMD vs THT order?",
            ["SMD first, then THT", "THT first always", "Doesn't matter ever", "Only THT"],
            0,
            "Access.",
          ),
          Q(
            "Stencil + paste is used for…",
            ["SMD assembly", "Routing", "Ordering", "Silkscreen"],
            0,
            "Paste application.",
          ),
        ],
        orderLab(
          "Order staged assembly.",
          [
            "Inspect bare PCB and check VCC–GND",
            "Solder power input and regulator",
            "Power on with current limit and measure rails",
            "Solder MCU/module and passives",
            "Solder connectors and THT parts",
            "Inspect, clean and functional test",
          ],
          "Inspect → power → test → rest → finish.",
        ),
      ),
      L(
        "pcb-bringup",
        "Board bring-up and testing",
        9,
        "Bring-up is the first power-on and test of a new board.",
        [
          UL(
            "Visual inspection.",
            "VCC–GND resistance check.",
            "Current-limited first power-on.",
            "Measure all rails.",
            "Program MCU and run test firmware.",
            "Test each function; log results.",
          ),
        ],
        {
          about: [
            "Test firmware checks one function at a time: blink LED, read sensors, test outputs, communication.",
            "Keep a bring-up log: date, board serial, measurements, issues, fixes. It becomes the basis for v2 improvements.",
            "Bodge wires (small fixes) are normal on v1 boards; document them for the next revision.",
          ],
          steps: [
            "Inspect.",
            "Check for shorts.",
            "Power with current limit.",
            "Measure rails.",
            "Run test firmware and log.",
          ],
          example:
            "Bring-up reveals a swapped TX/RX on a UART connector. A bodge wire fixes v1, and v1.1 corrects the layout.",
          mistakes: ["Full-power first switch-on.", "No test firmware.", "No log of fixes."],
          practice: ["Write a bring-up checklist.", "Write test firmware.", "Keep a bring-up log."],
        },
        [
          Q(
            "First power-on should be…",
            ["Current-limited", "At max current", "Without checks", "On mains"],
            0,
            "Protection.",
          ),
          Q(
            "Bodge wires are…",
            ["Small fixes for design mistakes", "Final products", "Antennas", "Fuses"],
            0,
            "Rework.",
          ),
          Q(
            "Bring-up logs help…",
            ["Improve the next revision", "Nothing", "Increase cost", "Hide issues"],
            0,
            "Learning.",
          ),
        ],
        orderLab(
          "Order the bring-up steps.",
          [
            "Visual inspection",
            "VCC–GND resistance check",
            "Current-limited power-on",
            "Measure all voltage rails",
            "Program and run test firmware",
            "Log results and issues",
          ],
          "Look → check → power → measure → test → record.",
        ),
      ),
      L(
        "pcb-revisions",
        "Revisions, version control and documentation",
        7,
        "Professional designs evolve through controlled revisions.",
        [
          UL(
            "Use Git for KiCad projects.",
            "Increment revision on silkscreen and files.",
            "Keep a changelog (what changed and why).",
            "Release packages: Gerbers, BOM, schematic PDF, assembly notes.",
            "Tag releases in Git.",
            "Archive manufactured versions.",
          ),
        ],
        {
          about: [
            "Version control lets you compare changes and return to working designs.",
            "Release packages ensure manufacturing uses exactly the approved files.",
            "Documentation includes schematic PDF, BOM, assembly drawing, test procedure and known issues.",
          ],
          steps: [
            "Put project in Git.",
            "Commit changes with messages.",
            "Update revision and changelog.",
            "Create release package.",
            "Tag release.",
          ],
          example:
            "A startup reorders boards months later and gets exactly the same version because Gerbers and BOM were tagged as release v1.2.",
          mistakes: [
            "No version control.",
            "Unclear which files were manufactured.",
            "No changelog.",
          ],
          practice: [
            "Initialise Git for a KiCad project.",
            "Write a changelog entry.",
            "Create a release zip.",
          ],
        },
        [
          Q(
            "A release package includes…",
            ["Gerbers, BOM, schematic PDF, notes", "Only the PCB file", "Photos only", "Nothing"],
            0,
            "Complete.",
          ),
          Q(
            "Changelog records…",
            ["What changed and why", "Weather", "Prices", "Colours"],
            0,
            "History.",
          ),
          Q(
            "Tagging releases in Git helps…",
            ["Reproduce exact versions", "Delete files", "Nothing", "Increase size"],
            0,
            "Traceability.",
          ),
        ],
        matchLab(
          "Where does it belong?",
          ["Changelog", "Release package", "Silkscreen"],
          [
            ['"v1.1: fixed UART TX/RX swap"', "Changelog"],
            ["Zipped Gerbers + BOM + PDF", "Release package"],
            ['"TankMon v1.1" text on board', "Silkscreen"],
            ['"R7 changed to 4.7k for I²C"', "Changelog"],
            ["Assembly drawing for factory", "Release package"],
            ["Revision letter printed near logo", "Silkscreen"],
          ],
          "History, deliverables, board marking.",
        ),
      ),
      L(
        "pcb-dfm",
        "Design for manufacturing and testing",
        8,
        "DFM/DFT practices make boards easier and cheaper to build and test.",
        [
          UL(
            "Use common part sizes (0805/0603) and few unique parts.",
            "Consistent orientation of parts.",
            "Fiducials for machine assembly.",
            "Test points for key signals and rails.",
            "Programming header accessible.",
            "Panelisation and tooling holes for production.",
          ),
        ],
        {
          about: [
            "Reducing unique part types (e.g. use 10k everywhere possible) lowers cost and errors.",
            "Test points enable quick production testing with pogo-pin jigs.",
            "Programming headers (UART/SWD) or test pads allow firmware loading after assembly.",
          ],
          steps: [
            "Review part variety.",
            "Add test points.",
            "Add programming access.",
            "Add fiducials if machine assembly.",
            "Discuss with manufacturer.",
          ],
          example:
            "A board redesign reduces unique parts from 32 to 19 and adds test points; assembly errors drop and testing time per board falls from 10 to 2 minutes.",
          mistakes: [
            "Too many unique parts.",
            "No test points.",
            "Inaccessible programming header.",
          ],
          practice: [
            "Reduce unique parts in a BOM.",
            "Add test points to rails.",
            "Add fiducials.",
          ],
        },
        [
          Q(
            "Fiducials help…",
            ["Machine vision alignment", "Decoration", "Heat", "Power"],
            0,
            "Assembly machines.",
          ),
          Q(
            "Fewer unique parts means…",
            ["Lower cost and fewer errors", "More cost", "No effect", "Slower assembly"],
            0,
            "Simplification.",
          ),
          Q(
            "Test points enable…",
            ["Quick testing with jigs", "Nothing", "Wi-Fi", "Colouring"],
            0,
            "Production testing.",
          ),
        ],
        calcLab(
          "Production testing time.",
          [
            { label: "100 boards × 10 min (hours)", answer: 16.67, tol: 0.003, unit: "h" },
            {
              label: "100 boards × 2 min with test points (hours)",
              answer: 3.33,
              tol: 0.003,
              unit: "h",
            },
            {
              label: "Labour saved at TSh 5,000/hour (TSh)",
              answer: 66700,
              tol: 0.003,
              unit: "TSh",
            },
          ],
          "1000/60; 200/60; 13.34 × 5,000.",
        ),
      ),
      L(
        "pcb-review",
        "Design review checklist",
        8,
        "A structured review before ordering catches most mistakes.",
        [
          UL(
            "Schematic: ERC clean, values and ratings correct.",
            "Footprints and pinouts verified against datasheets.",
            "Placement: connectors, mechanical fit, heat, noise.",
            "Routing: widths, ground plane, decoupling, antennas.",
            "Manufacturing: DRC clean, fab rules, silkscreen, outline.",
            "Documentation: BOM, revision, notes.",
          ),
        ],
        {
          about: [
            "A second pair of eyes finds mistakes you can't see; ask a classmate or mentor to review.",
            "Use checklists consistently; most failed boards come from repeated, preventable errors.",
            "Print schematic and layout; reviewing on paper often reveals issues missed on screen.",
          ],
          steps: [
            "Run ERC/DRC.",
            "Go through the checklist.",
            "Peer review.",
            "Fix findings.",
            "Sign off and order.",
          ],
          example:
            "A peer review spots a missing pull-up on the ESP32 EN pin and a reversed JST connector, saving a board respin and two weeks.",
          mistakes: ["Self-review only.", "No checklist.", "Ordering immediately after routing."],
          practice: [
            "Create your review checklist.",
            "Review a classmate's board.",
            "Record and fix findings.",
          ],
        },
        [
          Q(
            "Best way to catch hidden mistakes?",
            ["Peer review with a checklist", "Order quickly", "Trust memory", "Skip DRC"],
            0,
            "Fresh eyes.",
          ),
          Q(
            "Footprints should be checked against…",
            ["Datasheets", "Colours", "Prices", "Nothing"],
            0,
            "Accuracy.",
          ),
          Q(
            "Review happens…",
            ["Before ordering", "After assembly only", "Never", "After shipping"],
            0,
            "Prevention.",
          ),
        ],
        orderLab(
          "Order the final design review.",
          [
            "Run ERC and DRC",
            "Verify footprints and pinouts",
            "Check mechanical fit and connectors",
            "Check power, ground and decoupling",
            "Peer review and fix findings",
            "Generate release files and order",
          ],
          "Checks → peer review → release.",
        ),
      ),
      L(
        "pcb-capstone",
        "Capstone: design and order your own PCB",
        10,
        "Complete a full PCB project: an ESP32 sensor board or similar.",
        [
          UL(
            "Requirements and enclosure choice.",
            "Schematic with ERC clean.",
            "Correct footprints verified 1:1.",
            "Placement, routing, ground plane, DRC clean.",
            "Gerbers, BOM, interactive BOM.",
            "Order, assemble, bring-up and document.",
          ),
        ],
        {
          about: [
            "Suggested board: ESP32-WROOM module, USB-C or micro-USB power with regulator, sensor headers (I²C, one-wire), MOSFET output, status LED.",
            "Your finished PCB is one of the strongest portfolio items for electronics jobs and freelancing.",
            "Present the board: photos, schematic, layout screenshots, test results and lessons learned.",
          ],
          steps: [
            "Define requirements.",
            "Design and verify.",
            "Order prototypes.",
            "Assemble and bring up.",
            "Document and present.",
          ],
          example:
            "A student designs a 50 × 40 mm ESP32 sensor board, orders 5 boards, assembles them, and uses them in her final-year project and job interviews.",
          mistakes: [
            "Over-ambitious first board.",
            "Skipping verification steps.",
            "No documentation.",
          ],
          practice: ["Write requirements.", "Complete the design.", "Order and document."],
        },
        [
          Q(
            "Good first PCB scope?",
            [
              "Small board with one module and few peripherals",
              "10-layer server board",
              "No schematic",
              "Mains inverter",
            ],
            0,
            "Achievable.",
          ),
          Q(
            "Strong portfolio evidence?",
            [
              "Photos, schematic, layout and test results",
              "Only a screenshot",
              "Receipts",
              "Nothing",
            ],
            0,
            "Proof.",
          ),
          Q(
            "Before ordering, ensure…",
            ["ERC/DRC clean and footprints verified", "Nothing", "Logo is big", "Colour is red"],
            0,
            "Quality.",
          ),
        ],
        orderLab(
          "Order the capstone PCB project.",
          [
            "Write requirements and choose enclosure",
            "Draw schematic and pass ERC",
            "Verify footprints with 1:1 print",
            "Place, route and pass DRC",
            "Export files and order prototypes",
            "Assemble, bring up and document",
          ],
          "Full workflow.",
        ),
      ),
    ]),
  ],
  exam: [
    Q(
      "Most common cause of a failed first PCB?",
      ["Wrong footprint or pin mapping", "Silkscreen colour", "Board shape", "Too many labels"],
      0,
      "Verify footprints.",
    ),
    Q(
      "Before routing, you should finish…",
      ["Component placement", "Ordering", "Assembly", "Bring-up"],
      0,
      "Placement first.",
    ),
    Q(
      "Track for about 2 A on 1 oz copper outer layer?",
      ["~1 mm", "~0.1 mm", "~5 mm", "~0.02 mm"],
      0,
      "IPC.",
    ),
    Q(
      "Decoupling capacitors belong…",
      ["Close to IC power pins", "At the board edge", "Under the antenna", "Anywhere"],
      0,
      "Short loop.",
    ),
    Q(
      "ESP32 has poor Wi-Fi range on your board. Likely cause?",
      ["Copper/ground under the antenna", "Too many vias", "Silkscreen", "Green mask"],
      0,
      "Keep-out.",
    ),
    Q(
      "DRC reports unconnected nets. This means…",
      ["Missing connections", "Perfect board", "Wrong colour", "Too many labels"],
      0,
      "Ratsnest.",
    ),
    Q(
      "Board outline is drawn on…",
      ["Edge.Cuts", "F.SilkS", "F.Cu", "F.Paste"],
      0,
      "Outline layer.",
    ),
    Q(
      "Files to send the fab?",
      ["Gerbers + drill files", "KiCad .pro only", "PDF only", "Photos"],
      0,
      "Manufacturing.",
    ),
    Q(
      "Buck converter layout priority?",
      ["Smallest hot loop", "Longest tracks", "Random placement", "Thin ground"],
      0,
      "EMI.",
    ),
    Q(
      "First power-on of a new board should be…",
      [
        "Current-limited after short checks",
        "Full power immediately",
        "On mains",
        "Without inspection",
      ],
      0,
      "Safety.",
    ),
    Q(
      "Release packages ensure…",
      ["Exact approved files are manufactured", "Nothing", "Faster Wi-Fi", "Cheaper parts"],
      0,
      "Traceability.",
    ),
    Q(
      "Reducing unique part types…",
      ["Lowers cost and errors", "Increases cost", "Has no effect", "Breaks DRC"],
      0,
      "DFM.",
    ),
  ],
};
