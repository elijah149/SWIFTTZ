import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "pcb-what": M(
    "A printed circuit board mechanically supports components and connects them electrically through copper tracks on an insulating substrate, usually FR-4 fibreglass. Boards can be single-sided, double-sided or multilayer. PCBs make circuits compact, repeatable, reliable and manufacturable compared with point-to-point wiring.",
    "Every phone, router, inverter and smart meter contains PCBs; designing them is a key skill for electronics product development.",
    [
      ["FR-4", "Common fibreglass PCB material"],
      ["Track (trace)", "Copper path connecting components"],
      ["Multilayer", "PCB with internal copper layers"],
    ],
    "Learn on simple two-layer boards; most hobby and small products use them.",
  ),
  "pcb-workflow": M(
    "Typical workflow: requirements → schematic → footprint assignment → board outline → placement → routing → copper pours → design rule check → silkscreen and documentation → Gerbers, drill files and BOM → ordering → assembly → bring-up and testing → revision. Each step builds on the previous; mistakes early cost more later.",
    "A startup designs a sensor board in KiCad, orders five prototypes, finds one footprint error, fixes it in revision B and then orders 100 boards.",
    [
      ["Bring-up", "First power-on and testing of a new board"],
      ["Revision", "Updated version of a design"],
      ["Requirements", "What the board must do"],
    ],
    "Expect at least one revision; plan time and budget for it.",
  ),
  "pcb-kicad": M(
    "KiCad is free, open-source PCB software with schematic editor (Eeschema), PCB editor (Pcbnew), symbol and footprint libraries, 3D viewer, Gerber viewer and calculators. Projects contain .kicad_sch and .kicad_pcb files. A large community and manufacturer plug-ins make it popular from students to professionals.",
    "A student installs KiCad, follows the getting-started tutorial and designs a 555 flasher board in an afternoon.",
    [
      ["Eeschema", "KiCad schematic editor"],
      ["Pcbnew", "KiCad PCB editor"],
      ["Library", "Collection of symbols or footprints"],
    ],
    "Keep each project in its own folder with local libraries for portability.",
  ),
  "pcb-schematic": M(
    "Schematic capture for PCBs requires accurate symbols, values, designators, net labels and footprint assignments. Electrical rule checks (ERC) catch unconnected pins and power issues. Annotate components, add notes for critical parts and use hierarchical sheets for larger designs.",
    "ERC flags an unconnected power pin on a microcontroller, avoiding a board that would never boot.",
    [
      ["ERC", "Electrical rule check"],
      ["Annotation", "Assigning designators"],
      ["Hierarchical sheet", "Sub-schematic for organisation"],
    ],
    "Add PWR_FLAG symbols in KiCad to tell ERC where power enters.",
  ),
  "pcb-footprints": M(
    "Footprints define pads, holes, silkscreen and courtyard for each component package (DIP-8, SOIC-8, 0805, TO-220, SOT-23). Wrong footprints are a leading cause of failed boards. Verify dimensions with datasheets, check pin numbering, and print boards 1:1 to test real parts on paper.",
    "Printing a layout at 1:1 and placing real components on it reveals a terminal block footprint with the wrong pitch.",
    [
      ["Footprint", "PCB land pattern for a component"],
      ["Courtyard", "Area reserved around a component"],
      ["Pitch", "Distance between pins"],
    ],
    "Double-check transistor and regulator pin orders; footprints and parts often differ.",
  ),
  "pcb-layers": M(
    "Layers include copper (top, bottom, inner), solder mask, silkscreen, paste and mechanical layers. Board specs: thickness (commonly 1.6 mm), copper weight (1 oz ≈ 35 µm), minimum track/space, drill sizes, finish (HASL, ENIG) and colour. Stack-up defines layer order in multilayer boards.",
    "A power board uses 2 oz copper to carry higher current with narrower tracks.",
    [
      ["Copper weight", "Copper thickness, in oz/ft²"],
      ["Solder mask", "Protective coating on copper"],
      ["Surface finish", "Coating on exposed pads, e.g. HASL"],
    ],
    "Check your manufacturer's capabilities before choosing specs.",
  ),
  "pcb-outline": M(
    "The board outline defines shape and size on the Edge.Cuts layer. Mechanical design includes mounting holes, connector positions, enclosure fit, component heights and keep-out areas. Designing the board to fit a chosen enclosure avoids expensive redesigns.",
    "A designer measures an IP65 enclosure first, then draws the board outline and mounting holes to fit perfectly.",
    [
      ["Edge.Cuts", "KiCad layer for board outline"],
      ["Mounting hole", "Hole for screws"],
      ["Keep-out", "Area where copper or parts are not allowed"],
    ],
    "Choose the enclosure before finalising the board outline.",
  ),
  "pcb-placement": M(
    "Good placement makes routing easy and performance good: group functional blocks, place connectors at edges, keep power components near inputs, place decoupling capacitors close to IC pins, separate noisy and sensitive circuits and consider heat flow. Spend more time on placement than routing.",
    "Placing the buck converter far from the microcontroller and analogue sensor reduces noise in readings.",
    [
      ["Functional grouping", "Placing related parts together"],
      ["Decoupling placement", "Capacitors near IC power pins"],
      ["Thermal placement", "Positioning hot parts for cooling"],
    ],
    "Use the ratsnest lines to guide placement and minimise crossings.",
  ),
  "pcb-routing": M(
    "Routing draws copper tracks for each net. Route critical nets first (power, high-current, clocks, analogue), use 45° angles, keep tracks short, minimise vias, avoid acute angles and route power with wider tracks. Use both layers: one mostly horizontal, the other vertical, in two-layer designs.",
    "Routing power and ground first, then signals, results in a cleaner board with fewer vias.",
    [
      ["Via", "Plated hole connecting layers"],
      ["Ratsnest", "Lines showing unrouted connections"],
      ["Critical net", "Net important for performance"],
    ],
    "Avoid the autorouter for important boards; manual routing gives better results.",
  ),
  "pcb-track-width": M(
    "Track width determines current capacity and temperature rise, based on copper thickness and whether tracks are external or internal (IPC-2152/2221 guidelines). KiCad's calculator helps. For example, 1 oz external copper carries about 1 A with roughly 0.3 mm width at 10 °C rise; higher currents need wider tracks or pours.",
    "A 5 A motor driver board uses 2.5 mm tracks and copper pours for power paths to avoid overheating.",
    [
      ["Temperature rise", "Heating of a track by current"],
      ["IPC-2152", "Standard for current capacity"],
      ["Copper pour", "Large copper area"],
    ],
    "When unsure, make power tracks wider; space allowing, there is little downside.",
  ),
  "pcb-ground": M(
    "Ground planes provide low-impedance return paths, reduce noise and EMI, and simplify routing. Keep return paths continuous under signals, avoid splitting planes carelessly, connect grounds at one point when separating analogue and digital in sensitive designs, and use thermal reliefs for soldering.",
    "Adding a solid ground plane on the bottom layer eliminates noise causing random resets in an ESP32 board.",
    [
      ["Ground plane", "Large copper area connected to ground"],
      ["Return path", "Path current takes back to source"],
      ["EMI", "Electromagnetic interference"],
    ],
    "Fill unused areas with ground copper and stitch layers with vias.",
  ),
  "pcb-decoupling": M(
    "Decoupling capacitors (typically 100 nF per power pin plus bulk capacitors) supply instant current to ICs and filter noise. Place them as close as possible to power pins with short connections to ground. Power integrity also involves adequate track widths, low-impedance planes and proper regulator placement.",
    "Moving decoupling capacitors from 2 cm away to right next to the MCU pins stabilises a previously unreliable board.",
    [
      ["Decoupling capacitor", "Capacitor near IC power pins"],
      ["Bulk capacitor", "Larger capacitor for low-frequency supply"],
      ["Power integrity", "Stable, clean power delivery"],
    ],
    "Route power through the capacitor pad to the IC pin, not around it.",
  ),
  "pcb-drc": M(
    "Design rules set minimum track width, clearance, via sizes, annular rings and hole sizes based on manufacturer capabilities. DRC checks violations: shorts, clearance errors, unconnected nets, overlapping courtyards. Fix all errors and understand warnings before generating manufacturing files.",
    "DRC finds two tracks only 0.1 mm apart, below the manufacturer's 0.15 mm minimum, preventing a defective order.",
    [
      ["Clearance", "Minimum spacing between copper"],
      ["Annular ring", "Copper ring around a hole"],
      ["DRC", "Design rule check"],
    ],
    "Load your manufacturer's design rules into KiCad before routing.",
  ),
  "pcb-silkscreen": M(
    "Silkscreen labels component designators, polarity marks, pin 1 indicators, connector functions, board name, version and date. Clear silkscreen helps assembly, testing and repair. Avoid placing text over pads, keep text readable (minimum size per manufacturer) and add test point labels.",
    "Labelling connector pins (VIN, GND, TX, RX) prevents users from connecting power backwards.",
    [
      ["Silkscreen", "Printed labels on the board"],
      ["Polarity mark", "Indicator of component orientation"],
      ["Revision label", "Version information on the board"],
    ],
    "Always print board name and revision on the silkscreen.",
  ),
  "pcb-power-thermal": M(
    "High-current and power designs need wide tracks or pours, multiple vias for current between layers, thermal pads and vias under components, heatsinks, separation of hot parts from sensitive components and consideration of creepage and clearance for high voltages.",
    "A motor controller uses thermal vias under MOSFETs to transfer heat to a bottom copper area, lowering temperature by 20 °C.",
    [
      ["Thermal via", "Via conducting heat between layers"],
      ["Creepage", "Surface distance between conductors"],
      ["Thermal pad", "Exposed pad for heat transfer"],
    ],
    "Use several vias in parallel for high current; one via carries limited current.",
  ),
  "pcb-signal": M(
    "Signal integrity matters for fast edges, clocks, USB, Ethernet and RF: controlled impedance, short traces, matched lengths for differential pairs, continuous ground reference and avoiding stubs. RF designs need antenna keep-out areas and matching networks. Follow module manufacturer layout guides.",
    "An ESP32 module placed with its antenna over a ground plane has poor range; moving it to the board edge with keep-out fixes Wi-Fi performance.",
    [
      ["Controlled impedance", "Tracks designed for specific impedance"],
      ["Differential pair", "Two tracks carrying opposite signals"],
      ["Antenna keep-out", "Area free of copper near antennas"],
    ],
    "Read module datasheets for antenna placement requirements.",
  ),
  "pcb-gerbers": M(
    "Gerber files describe each layer (copper, mask, silkscreen, outline); Excellon drill files describe holes. Export them from the PCB tool with manufacturer-recommended settings, zip them and check with a Gerber viewer. Missing outline or drill files are common errors.",
    "Viewing Gerbers reveals the board outline was missing; regenerating with Edge.Cuts included prevents a rejected order.",
    [
      ["Gerber", "Standard PCB manufacturing format"],
      ["Excellon", "Drill file format"],
      ["Gerber viewer", "Tool to check manufacturing files"],
    ],
    "Always inspect every layer in a viewer before ordering.",
  ),
  "pcb-ordering": M(
    "Ordering from manufacturers (JLCPCB, PCBWay, local fabricators) involves uploading Gerbers, selecting specs (layers, thickness, colour, finish, quantity), reviewing price and delivery, and paying. Consider shipping time and customs. Local manufacturing options and makerspaces may offer faster turnaround.",
    "A student orders five prototype boards online for a few dollars plus shipping, receiving them in about two weeks.",
    [
      ["Fabrication", "Manufacturing bare PCBs"],
      ["Turnaround", "Time to manufacture"],
      ["Panelisation", "Combining boards for production"],
    ],
    "Order a few prototypes first; scale up only after testing.",
  ),
  "pcb-bom": M(
    "The BOM lists every component with designator, value, footprint, manufacturer part number, supplier and quantity. Assembly services also need pick-and-place (centroid) files. Choosing readily available parts and checking stock avoids delays.",
    "A BOM with manufacturer part numbers lets an assembly service source exact parts without confusion.",
    [
      ["BOM", "Bill of materials"],
      ["MPN", "Manufacturer part number"],
      ["Centroid file", "Component positions for assembly"],
    ],
    "Include alternative parts for components with supply risks.",
  ),
  "pcb-assembly": M(
    "Hand assembly: solder lowest parts first, use solder paste and hot air or reflow for SMD, inspect joints and clean flux. Assembly services place parts by machine for larger quantities. Use stencils for paste. Check orientation of polarised parts against silkscreen.",
    "A student assembles an SMD board using a stencil, solder paste and a hot plate, achieving neat joints.",
    [
      ["Solder paste", "Mixture of solder and flux"],
      ["Stencil", "Template for applying paste"],
      ["Reflow", "Melting paste to form joints"],
    ],
    "Assemble and test in stages: power section first, then the rest.",
  ),
  "pcb-bringup": M(
    "Board bring-up: inspect visually, check for shorts between rails with a meter, power up with current-limited supply, measure rail voltages, check for hot components, then load firmware and test functions step by step. Record issues for the next revision.",
    "Using a 100 mA current limit, a short is detected during first power-up without damaging parts.",
    [
      ["Current limit", "Maximum supply current setting"],
      ["Rail check", "Measuring supply voltages"],
      ["Smoke test", "First power-up"],
    ],
    "Never apply full power to a new board without checking for shorts first.",
  ),
  "pcb-revisions": M(
    "Version control (Git) tracks design changes; revisions are labelled on board silkscreen and documentation. Keep an issue list from testing and update schematics and layouts carefully. Release packages include Gerbers, BOM, schematics, assembly drawings and change notes.",
    "Revision B fixes two footprint errors and adds test points, documented in a change log for the production team.",
    [
      ["Version control", "System tracking file changes"],
      ["Change log", "Record of changes between versions"],
      ["Release package", "Complete set of manufacturing files"],
    ],
    "Commit design files to Git before and after each major change.",
  ),
  "pcb-dfm": M(
    "Design for manufacturing (DFM) makes boards easy and cheap to produce: standard specs, adequate clearances, fiducials, consistent component orientation, panelisation, avoiding tiny parts unnecessarily. Design for testing (DFT) adds test points, programming headers and indicator LEDs.",
    "Adding test points for each power rail reduces production testing time from minutes to seconds per board.",
    [
      ["DFM", "Design for manufacturing"],
      ["DFT", "Design for testing"],
      ["Fiducial", "Alignment mark for assembly machines"],
    ],
    "Ask your manufacturer for DFM feedback before large orders.",
  ),
  "pcb-review": M(
    "A design review checklist covers schematic correctness, footprints and pinouts, power and current capacity, decoupling, thermal management, mechanical fit, connectors and polarity, silkscreen clarity, DRC/ERC clean, manufacturability and documentation. Peer reviews catch errors designers miss.",
    "A colleague's review spots a reversed connector pinout, saving a whole batch of boards.",
    [
      ["Design review", "Systematic check of a design"],
      ["Peer review", "Review by another engineer"],
      ["Checklist", "List of items to verify"],
    ],
    "Review with fresh eyes the day after finishing the layout.",
  ),
  "pcb-capstone": M(
    "The capstone designs and orders a complete PCB: requirements, schematic, footprints, layout, DRC, Gerbers, BOM, ordering, assembly, bring-up and test report. It demonstrates the full product hardware workflow and creates a strong portfolio piece.",
    "A student designs an ESP32 soil moisture board, orders it, assembles it and documents successful field tests.",
    [
      ["Test report", "Document of testing results"],
      ["Portfolio piece", "Project showcasing skills"],
      ["Workflow", "Sequence of design steps"],
    ],
    "Photograph each stage; the documentation becomes part of your portfolio.",
  ),
};
