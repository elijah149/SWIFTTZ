import type { SimulationFeedRow } from "@/lib/db";

/**
 * Built-in simulators that ship with the site. If the database does not have
 * their rows yet (the migration 20261211000001 was not run), the site still
 * lists and opens them from here. Once the rows exist, the database wins.
 */
export const BUILTIN_SIMULATIONS: SimulationFeedRow[] = [
  {
    id: "5e1a0000-0000-4000-8000-000000000002",
    slug: "network-lab",
    title: "Network Lab: kama Cisco Packet Tracer",
    title_en: "Network Lab: like Cisco Packet Tracer",
    description:
      "Jenga mitandao kwa PC, laptop, simu, printer, server, switch, Access Point ya Wi-Fi, router na Internet (ISP). Unganisha kwa kebo au Wi-Fi na sanidi IP. Tumia Command Prompt (ping, ipconfig, tracert, nslookup) na Cisco IOS CLI halisi (enable, conf t, interface, ip address, no shutdown, ip route, ip dhcp pool). Ona packet ikisafiri, na fanya mazoezi 7: LAN, router, DHCP na DNS, Wi-Fi ya ofisi, Internet kupitia ISP, static routes, na changamoto ya kurekebisha mtandao mbovu.",
    description_en:
      "Build networks with PCs, laptops, phones, printers, servers, switches, a Wi-Fi access point, routers and the Internet (ISP). Connect them with cables or Wi-Fi and set IP addresses. Use a Command Prompt (ping, ipconfig, tracert, nslookup) and a real Cisco IOS CLI (enable, conf t, interface, ip address, no shutdown, ip route, ip dhcp pool). Watch packets travel and do 7 exercises: LAN, router, DHCP and DNS, office Wi-Fi, the Internet through an ISP, static routes, and a fix-the-network challenge.",
    kind: "builtin",
    url: null,
    builtin_key: "network",
    category: "networking",
    course_id: null,
    credit: "SwiftTech Tz",
    credit_url: null,
    status: "approved",
    review_note: null,
    instructions:
      "Zoezi 1: weka IP kwenye PC0, PC1 na Laptop0, kisha ping kati yao.\nZoezi 2: sanidi Router0 kwa CLI (interface g0/0 na g0/1, ip address, no shutdown) na ping mtandao mwingine. Jaribu tracert.\nZoezi 3: tengeneza DHCP pool kwenye router, kisha ipconfig /renew na ping www.swifttech.tz.\nZoezi 4: unganisha simu kwenye Wi-Fi ya ofisi (SSID na password), pata IP na ping printer.\nZoezi 5: sanidi port ya router kwa ISP na default route, kisha ping google.com.\nZoezi 6: ongeza static routes kati ya Dar na Arusha.\nZoezi 7: tafuta na urekebishe makosa 4 yaliyofichwa.\nMwisho: jenga mtandao wako kwenye eneo tupu.",
    instructions_en:
      "Exercise 1: give PC0, PC1 and Laptop0 IP addresses, then ping between them.\nExercise 2: configure Router0 with the CLI (interface g0/0 and g0/1, ip address, no shutdown) and ping the other network. Try tracert.\nExercise 3: create a DHCP pool on the router, then ipconfig /renew and ping www.swifttech.tz.\nExercise 4: join a phone to the office Wi-Fi (SSID and password), get an IP and ping the printer.\nExercise 5: set up the router's ISP port and default route, then ping google.com.\nExercise 6: add static routes between Dar and Arusha.\nExercise 7: find and fix the 4 hidden faults.\nFinally: build your own network in the empty workspace.",
    is_featured: true,
    sort_order: 0,
    submitted_by: null,
    created_at: "2026-12-11T00:00:00Z",
    updated_at: "2026-12-11T00:00:00Z",
    submitter_name: "SwiftTech Tz",
  },
  {
    id: "5e1a0000-0000-4000-8000-000000000001",
    slug: "multimeter-lab",
    title: "Maabara ya multimeter ya kidijitali",
    title_en: "Digital multimeter lab",
    description:
      "Jifunze kutumia multimeter bila kuogopa kuiharibu: geuza dial, hamisha probe kwenye jack sahihi na pima vifaa 21 — betri, chaja ya USB, betri ya gari, paneli ya sola, soketi ya ukutani (AC), resistors, capacitors, diode, transistor, LDR, thermistor na mkondo wa saketi. Fanya makosa ya kawaida — kuunguza fuse, kupima Ω kwenye umeme — na uone kinachotokea.",
    description_en:
      "Learn to use a multimeter without fear of breaking one: turn the dial, move the probe to the right jack and measure 21 things — batteries, a USB charger, a car battery, a solar panel, a wall socket (AC), resistors, capacitors, a diode, a transistor, an LDR, a thermistor and a circuit's current. Make the classic mistakes — blow the fuse, measure Ω on live power — and see what happens.",
    kind: "builtin",
    url: null,
    builtin_key: "multimeter",
    category: "electronics",
    course_id: null,
    credit: "SwiftTech Tz",
    credit_url: null,
    status: "approved",
    review_note: null,
    instructions:
      "Chagua Betri ya 9 V na pima kwenye V⎓ 20. Kisha jaribu safu ya 2 na 200 — kwa nini 20 ni bora?\nGeuza probes uone alama ya minus.\nPima resistor ya 4.7 kΩ kwenye safu zote za Ω na utafute safu bora.\nTumia continuity (•))) kwenye waya na fuse. Ipi imekatika?\nPima soketi ya ukutani kwa V~ 600 tu, probe nyekundu kwenye VΩ.\nKwenye saketi ya LED: pima voltage across resistor, kisha weka meter katika series na probe kwenye mA kupima mkondo.\nPima capacitors kwa safu ya F. Ipi kati ya electrolytic mbili ni mbovu?\nPima LDR na thermistor huku ukisogeza kitelezi cha mwanga na joto.\nPima paneli ya sola asubuhi (20%) na mchana (100%).\nWeka probe kwenye mA na upime betri moja kwa moja — fuse inaungua. Badilisha fuse.",
    instructions_en:
      "Pick the 9 V battery and measure it on V⎓ 20. Then try the 2 and 200 ranges — why is 20 best?\nSwap the probes and see the minus sign.\nMeasure the 4.7 kΩ resistor on every Ω range and find the best one.\nUse continuity (•))) on the wire and the fuse. Which one is broken?\nMeasure the wall socket on V~ 600 only, red probe in VΩ.\nOn the LED circuit: measure the voltage across the resistor, then put the meter in series with the probe in mA to measure the current.\nMeasure the capacitors on the F range. Which of the two electrolytics is bad?\nMeasure the LDR and the thermistor while you move the light and temperature sliders.\nMeasure the solar panel in the morning (20%) and at noon (100%).\nPut the probe in mA and measure a battery directly — the fuse blows. Replace the fuse.",
    is_featured: true,
    sort_order: 1,
    submitted_by: null,
    created_at: "2026-12-11T00:00:00Z",
    updated_at: "2026-12-11T00:00:00Z",
    submitter_name: "SwiftTech Tz",
  },
];

/** Add any built-in simulator the database is missing. */
export function withBuiltins(rows: SimulationFeedRow[]): SimulationFeedRow[] {
  const missing = BUILTIN_SIMULATIONS.filter(
    (b) =>
      !rows.some(
        (r) => r.slug === b.slug || (r.kind === "builtin" && r.builtin_key === b.builtin_key),
      ),
  );
  return missing.length ? [...missing, ...rows] : rows;
}

/** Find a built-in simulator by its slug or id. */
export function builtinByKey(key: string): SimulationFeedRow | null {
  return BUILTIN_SIMULATIONS.find((b) => b.slug === key || b.id === key) ?? null;
}
