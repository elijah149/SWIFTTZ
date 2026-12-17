-- ============================================================================
-- SwiftTech Tz — two new built-in simulators
--   * multimeter-lab : digital multimeter trainer (DC/AC volts, current,
--                      resistance, continuity, diode test, safety mistakes)
--   * network-lab    : Packet Tracer–style network simulator (PCs, switches,
--                      routers, Cisco IOS CLI, DHCP, DNS, static routes)
-- Idempotent: safe to run more than once.
-- ============================================================================

insert into public.simulations
  (slug, title, title_en, description, description_en, kind, builtin_key, category, credit, status, is_featured, sort_order, submitted_by, instructions, instructions_en)
values
  ('multimeter-lab',
   'Maabara ya multimeter ya kidijitali',
   'Digital multimeter lab',
   'Jifunze kutumia multimeter bila kuogopa kuiharibu: geuza dial, hamisha probe kwenye jack sahihi na pima betri, adapta, soketi ya ukutani (AC), resistors, fuse, LED na mkondo wa saketi. Fanya makosa ya kawaida — kuunguza fuse, kupima Ω kwenye umeme — na uone kinachotokea.',
   'Learn to use a multimeter without fear of breaking one: turn the dial, move the probe to the right jack and measure batteries, an adapter, a wall socket (AC), resistors, a fuse, an LED and a circuit current. Make the classic mistakes — blowing the fuse, measuring Ω on a live circuit — and see what happens.',
   'builtin', 'multimeter', 'electronics', 'SwiftTech Tz', 'approved', true, 1, null,
   E'Chagua Betri ya 9 V na pima kwenye V⎓ 20. Kisha jaribu safu ya 2 na 200 — kwa nini 20 ni bora?\nGeuza probes uone alama ya minus.\nPima resistor ya 4.7 kΩ kwenye safu zote za Ω na utafute safu bora.\nTumia continuity (•)))) kwenye waya na fuse. Ipi imekatika?\nPima soketi ya ukutani kwa V~ 600 tu, probe nyekundu kwenye VΩ.\nKwenye saketi ya LED: pima voltage across resistor, kisha weka meter katika series na probe kwenye mA kupima mkondo.\nWeka probe kwenye mA na upime betri moja kwa moja — fuse inaungua. Badilisha fuse.',
   E'Pick the 9 V battery and measure it on V⎓ 20. Then try the 2 and 200 ranges — why is 20 best?\nSwap the probes and see the minus sign.\nMeasure the 4.7 kΩ resistor on every Ω range and find the best one.\nUse continuity (•))) ) on the wire and the fuse. Which one is broken?\nMeasure the wall socket on V~ 600 only, red probe in VΩ.\nOn the LED circuit: measure the voltage across the resistor, then put the meter in series with the probe in mA to measure the current.\nPut the probe in mA and touch the battery directly — the fuse blows. Replace the fuse.'),
  ('network-lab',
   'Network Lab: kama Cisco Packet Tracer',
   'Network Lab: like Cisco Packet Tracer',
   'Jenga mitandao kwa PC, laptop, server, switch na router, unganisha kwa kebo na sanidi IP. Tumia Command Prompt (ping, ipconfig, tracert, nslookup) na Cisco IOS CLI halisi (enable, conf t, interface, ip address, no shutdown, ip route, ip dhcp pool). Ona packet ikisafiri, na fanya mazoezi 5: LAN, router, DHCP na DNS, static routes, na changamoto ya kurekebisha mtandao mbovu.',
   'Build networks with PCs, laptops, servers, switches and routers, cable them and set IP addresses. Use a Command Prompt (ping, ipconfig, tracert, nslookup) and a real Cisco IOS CLI (enable, conf t, interface, ip address, no shutdown, ip route, ip dhcp pool). Watch packets travel, and work through 5 exercises: a LAN, a router, DHCP and DNS, static routes, and a fix-the-broken-network challenge.',
   'builtin', 'network', 'networking', 'SwiftTech Tz', 'approved', true, 0, null,
   E'Zoezi 1: weka IP kwenye PC0, PC1 na Laptop0, kisha ping kati yao.\nZoezi 2: sanidi Router0 kwa CLI (interface g0/0 na g0/1, ip address, no shutdown) na ping mtandao mwingine. Jaribu tracert.\nZoezi 3: tengeneza DHCP pool kwenye router, fanya ipconfig /renew na ping www.swifttech.tz.\nZoezi 4: ongeza static routes kwenye R1 na R2 ili Dar ifikie Arusha.\nZoezi 5: tafuta na rekebisha makosa 4 kwenye mtandao mbovu.\nJenga mtandao wako mwenyewe kwenye eneo tupu.',
   E'Exercise 1: give PC0, PC1 and Laptop0 IP addresses, then ping between them.\nExercise 2: configure Router0 with the CLI (interface g0/0 and g0/1, ip address, no shutdown) and ping the other network. Try tracert.\nExercise 3: create a DHCP pool on the router, run ipconfig /renew and ping www.swifttech.tz.\nExercise 4: add static routes on R1 and R2 so Dar can reach Arusha.\nExercise 5: find and fix the 4 faults in the broken network.\nBuild your own network in the empty workspace.')
on conflict (slug) do update set
  title = excluded.title,
  title_en = excluded.title_en,
  description = excluded.description,
  description_en = excluded.description_en,
  instructions = excluded.instructions,
  instructions_en = excluded.instructions_en,
  builtin_key = excluded.builtin_key,
  category = excluded.category;

notify pgrst, 'reload schema';
