-- ============================================================================
-- SwiftTech Tz — Simulation Lab
--   A catalogue of simulations learners can open and practise with:
--     builtin  a simulator that ships with SwiftTech Tz (e.g. the rover)
--     embed    a page from a known simulator site shown inside SwiftTech Tz
--     link     any other simulation, opened in a new tab
--   Any signed-in user can submit a simulation; it stays "pending" (visible
--   only to them and to admin/staff) until admin/staff approve it.
-- Idempotent: safe to run more than once.
-- ============================================================================

create table if not exists public.simulations (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  title text not null check (char_length(btrim(title)) between 3 and 120),
  title_en text check (title_en is null or char_length(title_en) <= 120),
  description text not null default '' check (char_length(description) <= 1500),
  description_en text check (description_en is null or char_length(description_en) <= 1500),
  kind text not null default 'link' check (kind in ('builtin', 'embed', 'link')),
  url text check (url is null or (url ~* '^https://' and char_length(url) <= 600)),
  builtin_key text check (builtin_key is null or builtin_key ~ '^[a-z0-9-]{2,40}$'),
  category text not null default 'electronics'
    check (category in ('electronics', 'arduino-iot', 'robotics', 'networking', 'power-energy', 'programming', 'other')),
  course_id uuid references public.courses (id) on delete set null,
  credit text check (credit is null or char_length(credit) <= 160),
  credit_url text check (credit_url is null or credit_url ~* '^https://'),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  review_note text check (review_note is null or char_length(review_note) <= 500),
  is_featured boolean not null default false,
  sort_order integer not null default 100,
  submitted_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint simulations_kind_fields check (
    (kind = 'builtin' and builtin_key is not null)
    or (kind in ('embed', 'link') and url is not null)
  )
);

create index if not exists simulations_status_idx on public.simulations (status, is_featured desc, sort_order);

drop trigger if exists simulations_touch on public.simulations;
create trigger simulations_touch
  before update on public.simulations
  for each row execute function public.team_updates_touch();

-- Submitter name for display.
create or replace view public.simulation_feed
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

alter table public.simulations enable row level security;

grant select on public.simulations to anon, authenticated;
grant insert, update, delete on public.simulations to authenticated;

drop policy if exists "simulations_read" on public.simulations;
create policy "simulations_read"
  on public.simulations for select to anon, authenticated
  using (status = 'approved' or submitted_by = auth.uid() or public.is_content_manager());

-- Learners submit link/embed simulations for review; staff can add anything.
drop policy if exists "simulations_submit" on public.simulations;
create policy "simulations_submit"
  on public.simulations for insert to authenticated
  with check (
    public.is_content_manager()
    or (
      submitted_by = auth.uid()
      and status = 'pending'
      and kind in ('embed', 'link')
      and not is_featured
      and review_note is null
    )
  );

-- A submitter may edit or withdraw their own entry while it is still pending.
drop policy if exists "simulations_update" on public.simulations;
create policy "simulations_update"
  on public.simulations for update to authenticated
  using (public.is_content_manager() or (submitted_by = auth.uid() and status = 'pending'))
  with check (
    public.is_content_manager()
    or (submitted_by = auth.uid() and status = 'pending' and kind in ('embed', 'link') and not is_featured)
  );

drop policy if exists "simulations_delete" on public.simulations;
create policy "simulations_delete"
  on public.simulations for delete to authenticated
  using (public.is_content_manager() or (submitted_by = auth.uid() and status = 'pending'));

-- ---------------------------------------------------------------------------
-- Starter catalogue
-- ---------------------------------------------------------------------------
insert into public.simulations
  (slug, title, title_en, description, description_en, kind, url, builtin_key, category, credit, credit_url, status, is_featured, sort_order, submitted_by)
values
  ('rover-obstacle-avoider',
   'Gari la roboti linaloepuka vizuizi',
   'Obstacle-avoiding robot car',
   'Endesha gari la roboti lenye sensa ya ultrasonic kwenye servo ndani ya uwanja. Liendeshe mwenyewe au liwashe kwenye Auto liepuke vizuizi kama sketch ya Arduino, huku ukifuatilia Serial Monitor.',
   'Drive a robot car with an ultrasonic sensor on a servo around an arena. Drive it yourself or switch to Auto to avoid obstacles like the Arduino sketch, while watching the Serial Monitor.',
   'builtin', null, 'rover', 'robotics', 'SwiftTech Tz', null, 'approved', true, 1, null),
  ('falstad-circuit-simulator',
   'Kiigaji cha saketi (Falstad)',
   'Circuit simulator (Falstad)',
   'Chora saketi za analog na digital, uone mkondo ukitembea na voltage kwa wakati halisi. Inafaa kwa resistor, capacitor, transistor na op-amp.',
   'Draw analog and digital circuits and watch current flow and voltages in real time. Great for resistors, capacitors, transistors and op-amps.',
   'embed', 'https://www.falstad.com/circuit/circuitjs.html', null, 'electronics', 'Paul Falstad', 'https://www.falstad.com/circuit/', 'approved', true, 2, null),
  ('phet-circuit-construction-kit-dc',
   'Kujenga saketi za DC (PhET)',
   'Circuit Construction Kit: DC (PhET)',
   'Unganisha betri, balbu, swichi na resistor, kisha pima kwa voltmeter na ammeter. Nzuri kwa kuanza elektroniki.',
   'Connect batteries, bulbs, switches and resistors, then measure with a voltmeter and ammeter. Great for beginners.',
   'embed', 'https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_all.html', null, 'electronics', 'PhET Interactive Simulations, University of Colorado Boulder', 'https://phet.colorado.edu', 'approved', false, 3, null),
  ('wokwi-arduino-uno',
   'Arduino Uno mtandaoni (Wokwi)',
   'Arduino Uno online (Wokwi)',
   'Andika na uendeshe code ya Arduino bila kifaa halisi: LED, sensa, servo na skrini, zote kwenye kivinjari.',
   'Write and run Arduino code without real hardware: LEDs, sensors, servos and displays, all in the browser.',
   'link', 'https://wokwi.com/projects/new/arduino-uno', null, 'arduino-iot', 'Wokwi', 'https://wokwi.com', 'approved', true, 4, null),
  ('wokwi-esp32',
   'ESP32 mtandaoni (Wokwi)',
   'ESP32 online (Wokwi)',
   'Jaribu miradi ya ESP32 na Wi-Fi kwenye kivinjari kabla ya kununua vifaa.',
   'Try ESP32 and Wi-Fi projects in the browser before buying hardware.',
   'link', 'https://wokwi.com/projects/new/esp32', null, 'arduino-iot', 'Wokwi', 'https://wokwi.com', 'approved', false, 5, null),
  ('roverkit',
   'RoverKit: jenga na uiga gari la roboti',
   'RoverKit: build and simulate a robot car',
   'Mwongozo wa hatua 10 wa kujenga gari la roboti la Arduino UNO au ESP32, kisha kuliendesha kwenye uwanja wa 3D. Imetengenezwa na mtu mwingine; inafunguka kwenye tovuti yao.',
   'A 10-step guide to building an Arduino UNO or ESP32 robot car, then driving it in a 3D arena. Made by an independent creator; opens on their site.',
   'link', 'https://roverkit.vercel.app/', null, 'robotics', 'Dilum Sanjaya', 'https://x.com/DilumSanjaya', 'approved', false, 6, null)
on conflict (slug) do nothing;

notify pgrst, 'reload schema';
