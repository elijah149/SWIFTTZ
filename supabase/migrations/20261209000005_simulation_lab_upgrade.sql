-- ============================================================================
-- SwiftTech Tz — Simulation Lab upgrade
--   * simulations.instructions / instructions_en: step-by-step tasks, one per line,
--     shown as a checklist beside every simulation.
--   * Four new built-in simulators: DC circuit lab, RC oscilloscope,
--     logic gates and a 24-hour solar + battery system.
-- Idempotent: safe to run more than once.
-- ============================================================================

alter table public.simulations add column if not exists instructions text;
alter table public.simulations add column if not exists instructions_en text;

alter table public.simulations drop constraint if exists simulations_instructions_len;
alter table public.simulations add constraint simulations_instructions_len check (
  (instructions is null or char_length(instructions) <= 3000)
  and (instructions_en is null or char_length(instructions_en) <= 3000)
);

-- The feed view selects s.*, so rebuild it to pick up the new columns.
drop view if exists public.simulation_feed;
create view public.simulation_feed
with (security_invoker = false)
as
select
  s.*,
  coalesce(nullif(btrim(p.full_name), ''), 'SwiftTech Tz') as submitter_name
from public.simulations s
left join public.profiles p on p.id = s.submitted_by
where s.status = 'approved'
  or s.submitted_by = auth.uid()
  or public.is_content_manager();

revoke all on public.simulation_feed from public;
grant select on public.simulation_feed to anon, authenticated;

insert into public.simulations
  (slug, title, title_en, description, description_en, kind, builtin_key, category, credit, status, is_featured, sort_order, submitted_by, instructions, instructions_en)
values
  ('dc-circuit-lab',
   'Maabara ya saketi: LED, resistor na multimeter',
   'Circuit lab: LED, resistors and a multimeter',
   'Jenga saketi ya series au parallel, badilisha betri na resistor, na pima voltage na mkondo kwa multimeter pepe. LED inaungua mkondo ukizidi — bila kununua LED nyingine.',
   'Build a series or parallel circuit, change the battery and resistors, and measure voltage and current with a virtual multimeter. The LED burns if the current is too high — no new LED to buy.',
   'builtin', 'circuit', 'electronics', 'SwiftTech Tz', 'approved', true, 2, null,
   E'Anza na saketi ya series na swichi ikiwa imewashwa.\nBadilisha R1 na R2 mpaka LED iwake vizuri.\nPima voltage ya kila kipengele; jumla yake inalingana na voltage ya betri?\nPunguza R1 na R2 hadi 0 Ω uone LED ikiungua, kisha weka LED mpya.\nHamia parallel na ulinganishe mkondo wa kila tawi.',
   E'Start with the series circuit and the switch on.\nChange R1 and R2 until the LED glows nicely.\nMeasure the voltage across each part; do they add up to the battery voltage?\nTurn R1 and R2 down to 0 Ω to see the LED burn, then fit a new one.\nSwitch to parallel and compare the current in each branch.'),
  ('rc-oscilloscope',
   'Oscilloscope ya RC: capacitor ikijaa na kutoka',
   'RC oscilloscope: watch a capacitor charge and discharge',
   'Ona kwenye oscilloscope jinsi capacitor inavyojaa na kutoka chini ya wimbi la mraba. Badilisha R, C na frequency ujifunze time constant (τ) na low-pass filter.',
   'See on an oscilloscope how a capacitor charges and discharges under a square wave. Change R, C and the frequency to learn the time constant (τ) and low-pass filtering.',
   'builtin', 'rc', 'electronics', 'SwiftTech Tz', 'approved', false, 3, null,
   E'Angalia mstari wa kijani (Vc) ukifuata wimbi la njano (Vin).\nTafuta R na C zinazotoa τ = 1 ms.\nPunguza frequency mpaka capacitor ijae kabisa kila nusu-mzunguko.\nOngeza frequency sana uone Vc ikitulia karibu na 2.5 V (filter).\nTumia kipanya kusoma Vc baada ya τ moja — ni karibu 63%?',
   E'Watch the green trace (Vc) follow the yellow square wave (Vin).\nFind an R and C that give τ = 1 ms.\nLower the frequency until the capacitor fully charges each half cycle.\nRaise the frequency a lot and see Vc settle near 2.5 V (a filter).\nHover to read Vc after one τ — is it about 63%?'),
  ('logic-gates-lab',
   'Maabara ya milango ya logic na half adder',
   'Logic gates and half adder lab',
   'Washa na zima pembejeo A na B, ona matokeo ya AND, OR, NOT, NAND, NOR, XOR na XNOR pamoja na jedwali la ukweli, kisha jenga half adder inayojumlisha bit mbili.',
   'Toggle inputs A and B, see the output of AND, OR, NOT, NAND, NOR, XOR and XNOR with a live truth table, then use a half adder that adds two bits.',
   'builtin', 'logic', 'programming', 'SwiftTech Tz', 'approved', false, 4, null,
   E'Chagua AND na ujaribu michanganyiko yote minne ya A na B.\nLinganisha AND na NAND: matokeo yao yanahusiana vipi?\nTafuta mlango unaotoa 1 pembejeo zikiwa tofauti.\nFungua Half adder na uhesabu 1 + 1. Kwa nini jibu ni 10?',
   E'Pick AND and try all four combinations of A and B.\nCompare AND with NAND: how are their outputs related?\nFind the gate that outputs 1 when the inputs differ.\nOpen the half adder and work out 1 + 1. Why is the answer 10?'),
  ('solar-battery-24h',
   'Mfumo wa sola na betri kwa saa 24',
   '24-hour solar and battery system',
   'Chagua ukubwa wa paneli, betri na vifaa vya nyumbani, kisha ona kwenye grafu ya saa 24 kama umeme unatosha au unakatika — kabla ya kununua mfumo halisi.',
   'Pick the panel size, battery and household appliances, then see on a 24-hour chart whether the power lasts or cuts out — before buying a real system.',
   'builtin', 'solar', 'power-energy', 'SwiftTech Tz', 'approved', true, 5, null,
   E'Angalia saa ambayo umeme unakatika kwa mipangilio ya mwanzo.\nOngeza paneli au betri mpaka hakuna kukatika.\nWasha pampu ya maji; mfumo bado unatosha?\nBadilisha lead-acid kwenda LiFePO4 na ulinganishe matokeo.\nPunguza saa za jua hadi 3 (siku ya mawingu). Mfumo wako unastahimili?',
   E'Note the time the power cuts out with the starting settings.\nAdd panels or battery until there is no outage.\nTurn on the water pump; does the system still cope?\nSwitch from lead-acid to LiFePO4 and compare.\nDrop the sun hours to 3 (a cloudy day). Does your system hold up?')
on conflict (slug) do nothing;

update public.simulations set
  instructions = E'Endesha gari kwa WASD au vitufe vya skrini mita 2.\nBonyeza ramani kuweka maboksi mapya njiani.\nWasha Auto (kitufe 2) na uangalie Serial Monitor ikieleza kila uamuzi.\nFungua code ya Arduino na utafute mstari wa STOP_CM. Unafikiri gari lingefanyaje ukiubadilisha?\nWasha LED na buzzer, kisha rudisha gari mwanzo.',
  instructions_en = E'Drive the car 2 metres with WASD or the on-screen buttons.\nClick the map to drop new boxes in its way.\nSwitch to Auto (key 2) and watch the Serial Monitor explain each decision.\nOpen the Arduino code and find STOP_CM. What would change if you edited it?\nTurn on the LED and buzzer, then reset the car.'
where slug = 'rover-obstacle-avoider' and instructions is null;

notify pgrst, 'reload schema';
