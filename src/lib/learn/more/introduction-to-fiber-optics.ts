import { more as M } from "@/lib/learn/en";
import type { LessonExtra } from "@/lib/learn/types";

export const more: LessonExtra = {
  "fo-intro": M(
    "Fibre optics transmits data as light through glass, offering enormous bandwidth, long distances with low loss, immunity to electromagnetic interference and resistance to lightning effects. It forms the backbone of the internet, mobile networks and increasingly homes through FTTH. Fibre skills combine precision handwork with measurement and documentation.",
    "Tanzania's national backbone and city fibre rings carry traffic for mobile operators, banks and ISPs across the country.",
    [
      ["FTTH", "Fibre to the home"],
      ["Backbone", "High-capacity core network"],
      ["Bandwidth", "Data-carrying capacity"],
    ],
    "Treat every fibre end as potentially carrying invisible laser light.",
  ),
  "fo-light": M(
    "Light bends (refracts) when moving between materials with different refractive indices. Total internal reflection occurs when light hits the core–cladding boundary at angles beyond the critical angle, keeping light inside the core. Numerical aperture defines the acceptance cone for light entering the fibre.",
    "Bending fibre too tightly changes angles at the boundary so light escapes, causing loss; this is why bend radius matters.",
    [
      ["Refractive index", "Ratio of light speed in vacuum to material"],
      ["Critical angle", "Angle beyond which total internal reflection occurs"],
      ["Numerical aperture", "Acceptance angle measure"],
    ],
    "Understanding total internal reflection explains most fibre handling rules.",
  ),
  "fo-structure": M(
    "Fibre has a core, cladding, protective coating and buffer, inside cables with strength members and jackets. Loose-tube designs protect fibres from temperature and tension outdoors; tight-buffered designs suit indoor handling. Armoured and ADSS cables address rodents and aerial installation.",
    "ADSS cables on poles avoid metal, preventing induced currents near power lines.",
    [
      ["Core", "Light-carrying centre"],
      ["Cladding", "Lower-index layer around core"],
      ["Loose tube", "Tube holding fibres loosely in gel or dry"],
    ],
    "Pull cable by strength members only.",
  ),
  "fo-sm-mm": M(
    "Single-mode fibre carries one light mode for long distances with laser sources; multimode carries many modes for shorter distances with cheaper optics. Mixing them causes large losses. Colour codes on jackets help identify types, but labels and documentation are more reliable.",
    "A data centre uses multimode within rows and single-mode for links to the ISP.",
    [
      ["Mode", "Path light takes through fibre"],
      ["OS2", "Common single-mode fibre type"],
      ["OM4", "High-performance multimode fibre"],
    ],
    "Check transceiver and fibre types match before connecting.",
  ),
  "fo-wavelengths": M(
    "Fibre systems use infrared wavelengths with low attenuation: 850 and 1300 nm for multimode; 1310, 1490 and 1550 nm for single-mode. Longer wavelengths reveal bend losses more clearly. Test at the system's operating wavelengths.",
    "An OTDR test at 1550 nm reveals a tight bend in a closure that was barely visible at 1310 nm.",
    [
      ["Wavelength", "Distance between light wave peaks"],
      ["Transmission window", "Low-loss wavelength region"],
      ["Bend sensitivity", "Loss increase from bending"],
    ],
    "Test at both 1310 and 1550 nm for single-mode links.",
  ),
  "fo-db": M(
    "Decibels express ratios logarithmically, so losses add: fibre attenuation, connectors, splices, splitters. dBm expresses absolute power relative to 1 mW. Received power = transmitted power − total loss. Margin above receiver sensitivity ensures reliable operation as components age.",
    "A GPON customer at −26 dBm is near the limit; cleaning connectors raises power to −22 dBm.",
    [
      ["dB", "Logarithmic ratio"],
      ["dBm", "Power relative to 1 mW"],
      ["Receiver sensitivity", "Minimum usable received power"],
    ],
    "3 dB is half power; 10 dB is one tenth.",
  ),
  "fo-dispersion": M(
    "Dispersion spreads pulses: modal dispersion in multimode, chromatic dispersion and PMD in single-mode. It limits data rate over distance. Choosing appropriate fibre, wavelengths and transceivers (or coherent optics with DSP) overcomes dispersion limits.",
    "Long-haul 100 G links use coherent transceivers that compensate dispersion electronically.",
    [
      ["Chromatic dispersion", "Spreading due to wavelength speed differences"],
      ["PMD", "Polarisation mode dispersion"],
      ["Coherent optics", "Advanced optical transmission with DSP"],
    ],
    "Check transceiver reach specifications for distance and dispersion limits.",
  ),
  "fo-cables": M(
    "Installation methods include ducts, direct burial, aerial and blown micro-cables. Each needs suitable cable types, tension control, bend radius respect and route documentation. Road works are a major cause of cuts, so markers and records matter.",
    "GIS route records help an ISP quickly locate and repair a cut caused by road construction.",
    [
      ["Duct", "Pipe for cables underground"],
      ["Blowing", "Installing cable using air flow"],
      ["Route record", "Documentation of cable path"],
    ],
    "Install route markers and keep accurate maps.",
  ),
  "fo-connectors": M(
    "Connector types include SC, LC, FC, ST and MPO, with UPC or APC polish. APC (green) reduces back-reflection and is standard in GPON. Mating APC with UPC causes high loss and damage. Connector loss and cleanliness strongly affect link budgets.",
    "Replacing a blue UPC patch with green APC in an FTTH installation restores normal ONT power.",
    [
      ["UPC", "Ultra physical contact polish"],
      ["APC", "Angled physical contact polish"],
      ["Back-reflection", "Light reflected back towards source"],
    ],
    "Match connector type and polish on every link.",
  ),
  "fo-safety": M(
    "Fibre safety covers laser exposure, glass shards, chemicals and working conditions (heights, manholes, traffic). Use inspection scopes with filters, safety glasses, shard disposal and ventilation for solvents. Confined spaces need gas testing and procedures.",
    "A team tests manhole air before entry, finding low oxygen and ventilating before work.",
    [
      ["Laser class", "Classification of laser hazard"],
      ["Shard", "Tiny piece of broken fibre"],
      ["Confined space", "Enclosed area with hazards"],
    ],
    "Never eat or drink at a fibre workstation.",
  ),
  "fo-handling": M(
    "Fibre must not exceed bend radius or pulling tension limits. Macrobends and microbends add loss, especially at longer wavelengths. Use proper routing guides, Velcro instead of tight ties and bend-insensitive fibre for indoor FTTH.",
    "A crushed patch cord in a cabinet door adds 4 dB loss until rerouted.",
    [
      ["Bend radius", "Minimum curve radius"],
      ["Microbend", "Small deformation causing loss"],
      ["G.657", "Bend-insensitive fibre standard"],
    ],
    "Inspect cabinets for pinched or tightly bent cords.",
  ),
  "fo-strip-cleave": M(
    "Preparation requires correct stripping tools, cleaning with high-purity IPA and precise cleaving for flat, perpendicular ends. Cleave quality directly affects splice and connector loss. Cleaver maintenance (blade rotation, cleaning) is essential.",
    "Rotating a worn cleaver blade reduces splice loss from 0.3 dB to 0.03 dB.",
    [
      ["Cleaver", "Tool producing flat fibre ends"],
      ["Cleave angle", "Angle of fibre end-face"],
      ["IPA", "Isopropyl alcohol"],
    ],
    "Never touch the bare fibre after cleaning.",
  ),
  "fo-fusion": M(
    "Fusion splicers align fibres (core alignment is best) and fuse them with an arc, estimating loss. Heat-shrink sleeves protect splices, which are organised in trays. Arc calibration adapts to environment. OTDR testing verifies splice quality.",
    "A 48-fibre closure is spliced with all losses below 0.08 dB, verified by bidirectional OTDR tests.",
    [
      ["Core alignment", "Aligning fibre cores precisely"],
      ["Arc calibration", "Adjusting arc power"],
      ["Splice tray", "Organiser for splices"],
    ],
    "Slide the protection sleeve on before splicing.",
  ),
  "fo-mechanical": M(
    "Mechanical splices and field-installable connectors join fibres without fusion, using alignment and index-matching gel. They are quicker and cheaper but have higher loss and reflection. Common for FTTH drops and emergency repairs.",
    "FTTH installers use fast SC/APC connectors at customer premises, completing many installs daily.",
    [
      ["Index-matching gel", "Gel reducing reflection at joints"],
      ["Field connector", "Connector installed on site"],
      ["Mechanical splice", "Non-fusion fibre joint"],
    ],
    "Test field connectors with a power meter after installation.",
  ),
  "fo-colours": M(
    "TIA-598 colours identify fibres and tubes in order: blue, orange, green, brown, slate, white, red, black, yellow, violet, rose, aqua. Fibre numbers are calculated from tube and fibre positions. Some vendors differ, so always check documentation.",
    "A splice plan identifies fibre 27 as tube 3 (green), fibre 3 (green).",
    [
      ["TIA-598", "Fibre colour code standard"],
      ["Splice plan", "Document of fibre connections"],
      ["Tube", "Buffer tube holding fibres"],
    ],
    "Memorise the 12 colours; they are used daily.",
  ),
  "fo-closures": M(
    "Closures protect splices outdoors; FAT/FDB boxes distribute FTTH drops; ODFs and patch panels terminate fibres in exchanges and buildings. Sealing, organisation and labelling ensure reliability and easy maintenance.",
    "Proper closure sealing prevents water ingress that previously caused increasing losses after rain.",
    [
      ["Closure", "Protective enclosure for splices"],
      ["FAT", "Fibre access terminal"],
      ["ODF", "Optical distribution frame"],
    ],
    "Label every port and keep records updated.",
  ),
  "fo-ftth": M(
    "FTTH networks use OLTs, passive splitters, distribution fibres and ONTs. GPON shares bandwidth among users on a PON port; XGS-PON increases capacity. Split ratios and distances must fit the optical budget.",
    "An ISP designs a 1:4 cabinet and 1:8 pole split (1:32) serving 32 homes per PON port.",
    [
      ["OLT", "Optical line terminal"],
      ["Splitter", "Passive device dividing light"],
      ["PON", "Passive optical network"],
    ],
    "Calculate worst-case loss before choosing split ratios.",
  ),
  "fo-budget": M(
    "Loss budgets sum fibre attenuation, connector, splice and component losses plus margin, compared with the transceiver power budget. Budgets set pass/fail limits for testing. Use maximum (not typical) values for conservative designs.",
    "A 10 km link calculated at 4.8 dB fits a 6.2 dB power budget with margin.",
    [
      ["Power budget", "Transmitter minimum power minus receiver sensitivity"],
      ["Loss budget", "Expected total link loss"],
      ["Margin", "Reserve for ageing and repairs"],
    ],
    "Include patch cords and connectors at both ends in calculations.",
  ),
  "fo-cleaning": M(
    "Inspect before connecting: use scopes to check end-faces against standards, clean with dry or wet-dry methods, re-inspect and protect with dust caps. Contamination causes loss, reflection and permanent damage to connectors.",
    "Cleaning a dirty wall outlet connector restores a customer's internet connection.",
    [
      ["End-face", "Polished tip of a connector"],
      ["IEC 61300-3-35", "Inspection standard"],
      ["Dust cap", "Protective connector cover"],
    ],
    "Clean both connectors in every mated pair.",
  ),
  "fo-power-meter": M(
    "Optical loss test sets (light source and power meter) measure insertion loss after setting a reference. PON meters measure live downstream signals. Clean reference cords and correct wavelengths are essential for accurate results. Record results for documentation.",
    "Certification of 48 fibres shows all links below the budget, meeting the client's acceptance criteria.",
    [
      ["Insertion loss", "Total loss of a link"],
      ["Reference", "Baseline power measurement"],
      ["OLTS", "Optical loss test set"],
    ],
    "Re-reference regularly during long testing sessions.",
  ),
  "fo-otdr": M(
    "OTDRs analyse backscatter to locate events and faults along a fibre. Settings include wavelength, range, pulse width and index of refraction. Launch cables remove dead zones. Bidirectional testing averages splice losses for accuracy.",
    "An OTDR locates a break 3.42 km from the exchange, guiding the repair team precisely.",
    [
      ["Backscatter", "Light scattered back towards source"],
      ["Event", "Feature on an OTDR trace"],
      ["Dead zone", "Region where events can't be resolved"],
    ],
    "Set the correct index of refraction for accurate distances.",
  ),
  "fo-troubleshoot": M(
    "Troubleshooting starts with simple checks: patching, labels, connector cleanliness and type, then VFL for short-range breaks, power meters for levels and OTDR for distant faults. Polarity swaps are common in duplex links.",
    "A new link fails until LC polarity is swapped at one end.",
    [
      ["VFL", "Visual fault locator"],
      ["Polarity", "Tx to Rx orientation"],
      ["Fault location", "Finding where a problem is"],
    ],
    "Check the simplest causes before using advanced tools.",
  ),
  "fo-transceivers": M(
    "Transceivers convert electrical signals to optical. Choose by speed, fibre type, wavelength and reach; BiDi modules use one fibre with paired wavelengths. DOM provides power and temperature monitoring. Vendor compatibility may require coded modules.",
    "DOM readings show a transceiver's received power dropping over weeks, prompting cleaning before failure.",
    [
      ["SFP", "Small form-factor pluggable"],
      ["BiDi", "Bidirectional single-fibre transceiver"],
      ["DOM", "Digital optical monitoring"],
    ],
    "Monitor DOM values to catch degradation early.",
  ),
  "fo-wdm": M(
    "WDM multiplies fibre capacity by sending multiple wavelengths. CWDM uses wide spacing for metro and short links; DWDM uses dense spacing and amplifiers for long-haul high capacity. Mux/demux losses must be included in budgets.",
    "A metro operator adds CWDM channels to existing fibre instead of digging new routes.",
    [
      ["WDM", "Wavelength division multiplexing"],
      ["Mux/demux", "Combines/separates wavelengths"],
      ["EDFA", "Erbium-doped fibre amplifier"],
    ],
    "Label each wavelength channel clearly at both ends.",
  ),
  "fo-careers": M(
    "Fibre rollout in Tanzania creates demand for installers, splicers, testers, planners and project managers. Certifications, quality workmanship, safety and documentation distinguish professionals. Small businesses can subcontract for ISPs and contractors.",
    "A technician builds a reputation for clean splices and complete test reports, winning regular subcontracts.",
    [
      ["Subcontracting", "Doing work for a main contractor"],
      ["Workmanship", "Quality of work"],
      ["CFOT", "Certified Fiber Optic Technician"],
    ],
    "Keep a portfolio of test reports and photos of neat installations.",
  ),
  "fo-capstone": M(
    "An FTTH project plan and test report includes survey, architecture, splitter design, loss budget for worst-case customers, installation and safety plan, test results and as-built documentation. Clear reports support acceptance and future maintenance.",
    "A team presents an estate FTTH plan with worst-case received power of −21 dBm and complete OTDR records.",
    [
      ["As-built", "Documentation of final installation"],
      ["Acceptance test", "Tests proving work meets requirements"],
      ["Worst case", "Most demanding scenario"],
    ],
    "Hand over both test data and as-built maps; both are needed for maintenance.",
  ),
};
