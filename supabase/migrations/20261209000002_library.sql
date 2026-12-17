-- ============================================================================
-- SwiftTech Tz — Library (Maktaba)
--   library_questions   practice questions per Academy course (admin/staff
--                        manage; anyone reads published ones)
--   practice_results    a signed-in learner's practice scores (own only)
--   study_notes         a signed-in learner's private notes, optionally
--                        linked to a course (own only)
--   A starter set of practice questions is added for ten technical courses.
-- Idempotent: safe to run more than once.
-- ============================================================================

create table if not exists public.library_questions (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  question text not null check (char_length(btrim(question)) between 5 and 500),
  question_en text check (question_en is null or char_length(question_en) <= 500),
  options text[] not null check (array_length(options, 1) between 2 and 6),
  options_en text[] check (options_en is null or array_length(options_en, 1) between 2 and 6),
  correct_index smallint not null check (correct_index >= 0),
  explanation text check (explanation is null or char_length(explanation) <= 1000),
  explanation_en text check (explanation_en is null or char_length(explanation_en) <= 1000),
  status public.content_status not null default 'published',
  sort_order integer not null default 0,
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint library_questions_correct_in_range check (correct_index < array_length(options, 1)),
  constraint library_questions_en_same_length check (
    options_en is null or array_length(options_en, 1) = array_length(options, 1)
  )
);
create index if not exists library_questions_course_idx on public.library_questions (course_id, sort_order);

create table if not exists public.practice_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  score integer not null check (score >= 0),
  total integer not null check (total > 0 and total <= 100),
  created_at timestamptz not null default now(),
  constraint practice_results_score_le_total check (score <= total)
);
create index if not exists practice_results_user_idx on public.practice_results (user_id, created_at desc);

create table if not exists public.study_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  course_id uuid references public.courses (id) on delete set null,
  title text not null check (char_length(btrim(title)) between 1 and 160),
  body text not null default '' check (char_length(body) <= 20000),
  is_pinned boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists study_notes_user_idx on public.study_notes (user_id, is_pinned desc, updated_at desc);

drop trigger if exists library_questions_touch on public.library_questions;
create trigger library_questions_touch
  before update on public.library_questions
  for each row execute function public.team_updates_touch();

drop trigger if exists study_notes_touch on public.study_notes;
create trigger study_notes_touch
  before update on public.study_notes
  for each row execute function public.team_updates_touch();

alter table public.library_questions enable row level security;
alter table public.practice_results enable row level security;
alter table public.study_notes enable row level security;

grant select on public.library_questions to anon, authenticated;
grant insert, update, delete on public.library_questions to authenticated;
grant select, insert, delete on public.practice_results to authenticated;
grant select, insert, update, delete on public.study_notes to authenticated;

drop policy if exists "library_questions_read" on public.library_questions;
create policy "library_questions_read"
  on public.library_questions for select to anon, authenticated
  using (
    (status = 'published' and exists (
      select 1 from public.courses c where c.id = course_id and c.status = 'published'
    ))
    or public.is_content_manager()
  );

drop policy if exists "library_questions_manage" on public.library_questions;
create policy "library_questions_manage"
  on public.library_questions for all to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "practice_results_own" on public.practice_results;
create policy "practice_results_own"
  on public.practice_results for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "study_notes_own" on public.study_notes;
create policy "study_notes_own"
  on public.study_notes for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Starter practice questions (added once per course and question)
-- ---------------------------------------------------------------------------
with seed (slug, ord, q, q_en, opts, opts_en, correct, expl, expl_en) as (
  values
  -- Introduction to Electronics
  ('introduction-to-electronics', 1, 'Kipimo cha upinzani (resistance) ni kipi?', 'What is the unit of resistance?',
    array['Volt','Ampere','Ohm','Watt'], array['Volt','Ampere','Ohm','Watt'], 2,
    'Upinzani hupimwa kwa Ohm (Ω).', 'Resistance is measured in ohms (Ω).'),
  ('introduction-to-electronics', 2, 'Kwa sheria ya Ohm, V = ?', 'By Ohm''s law, V = ?',
    array['I ÷ R','I × R','R ÷ I','I + R'], array['I ÷ R','I × R','R ÷ I','I + R'], 1,
    'Voltage ni mkondo mara upinzani: V = I × R.', 'Voltage equals current times resistance: V = I × R.'),
  ('introduction-to-electronics', 3, 'Kifaa kipi kinaruhusu mkondo kupita upande mmoja tu?', 'Which component lets current flow in one direction only?',
    array['Resistor','Capacitor','Diode','Inductor'], array['Resistor','Capacitor','Diode','Inductor'], 2,
    'Diode inapitisha mkondo upande mmoja (anode kwenda cathode).', 'A diode conducts in one direction (anode to cathode).'),
  ('introduction-to-electronics', 4, 'Resistor mbili za 100 Ω zikiunganishwa kwa mfululizo (series), jumla ni?', 'Two 100 Ω resistors in series give a total of?',
    array['50 Ω','100 Ω','200 Ω','10 kΩ'], array['50 Ω','100 Ω','200 Ω','10 kΩ'], 2,
    'Kwa series, upinzani unajumlishwa: 100 + 100 = 200 Ω.', 'In series, resistances add: 100 + 100 = 200 Ω.'),
  ('introduction-to-electronics', 5, 'Capacitor huhifadhi nishati katika umbo gani?', 'A capacitor stores energy as?',
    array['Uga wa umeme','Uga wa sumaku','Joto','Mwanga'], array['An electric field','A magnetic field','Heat','Light'], 0,
    'Capacitor huhifadhi nishati kwenye uga wa umeme kati ya sahani zake.', 'A capacitor stores energy in the electric field between its plates.'),

  -- Using a Digital Multimeter
  ('using-a-digital-multimeter', 1, 'Kupima mkondo (current), multimeter huunganishwa vipi?', 'To measure current, how is a multimeter connected?',
    array['Sambamba (parallel) na kifaa','Kwa mfululizo (series) kwenye saketi','Kwenye betri peke yake','Haijalishi'], array['In parallel with the load','In series with the circuit','Across the battery only','It does not matter'], 1,
    'Ammeter lazima iwe kwenye njia ya mkondo, yaani kwa series.', 'An ammeter must be in the current path, i.e. in series.'),
  ('using-a-digital-multimeter', 2, 'Kupima voltage ya kifaa, probes huwekwa?', 'To measure voltage across a component, the probes go?',
    array['Kwa series','Sambamba (parallel) na kifaa','Upande mmoja tu','Kwenye fuse'], array['In series','In parallel across the component','On one side only','On the fuse'], 1,
    'Voltage hupimwa kati ya ncha mbili za kifaa, sambamba nacho.', 'Voltage is measured across the two ends of the component, in parallel.'),
  ('using-a-digital-multimeter', 3, 'Kabla ya kupima upinzani (Ω) unapaswa?', 'Before measuring resistance you should?',
    array['Kuwasha saketi','Kuzima umeme wa saketi','Kuongeza voltage','Kutumia mode ya AC'], array['Power the circuit on','Switch the circuit''s power off','Increase the voltage','Use AC mode'], 1,
    'Kupima upinzani kwenye saketi yenye umeme kunaweza kuharibu meter na kutoa thamani isiyo sahihi.', 'Measuring resistance on a live circuit can damage the meter and gives wrong readings.'),
  ('using-a-digital-multimeter', 4, 'Mode ya continuity hutumika kufanya nini?', 'What is continuity mode used for?',
    array['Kupima joto','Kuangalia kama njia ya waya imeungana','Kupima frequency','Kuchaji betri'], array['Measuring temperature','Checking whether a conductive path is connected','Measuring frequency','Charging a battery'], 1,
    'Meter hutoa sauti njia ikiwa imeungana (upinzani mdogo sana).', 'The meter beeps when the path is connected (very low resistance).'),
  ('using-a-digital-multimeter', 5, 'Kama hujui ukubwa wa voltage utakayopima, anza na range ipi?', 'If you don''t know the size of a voltage, start on which range?',
    array['Ya chini kabisa','Ya juu kabisa','Ya kati','Mode ya Ω'], array['The lowest','The highest','A middle one','Ω mode'], 1,
    'Anza juu kisha shuka ili kulinda meter.', 'Start high and step down to protect the meter.'),

  -- Arduino for Beginners
  ('arduino-for-beginners', 1, 'Function ipi kwenye Arduino huendeshwa mara moja tu inapowashwa?', 'Which Arduino function runs only once at start-up?',
    array['loop()','setup()','main()','start()'], array['loop()','setup()','main()','start()'], 1,
    'setup() huendeshwa mara moja; loop() hurudiwa bila kikomo.', 'setup() runs once; loop() repeats forever.'),
  ('arduino-for-beginners', 2, 'Amri ipi huweka pin kuwa output?', 'Which call sets a pin as an output?',
    array['digitalWrite(pin, OUTPUT)','pinMode(pin, OUTPUT)','analogRead(pin)','Serial.begin(pin)'], array['digitalWrite(pin, OUTPUT)','pinMode(pin, OUTPUT)','analogRead(pin)','Serial.begin(pin)'], 1,
    'pinMode() huweka mwelekeo wa pin.', 'pinMode() sets the pin direction.'),
  ('arduino-for-beginners', 3, 'analogRead() kwenye Arduino Uno hurudisha thamani kati ya?', 'On an Arduino Uno, analogRead() returns a value between?',
    array['0 na 255','0 na 1023','0 na 5','−512 na 512'], array['0 and 255','0 and 1023','0 and 5','−512 and 512'], 1,
    'ADC ya Uno ni ya bit 10, hivyo 0–1023.', 'The Uno''s ADC is 10-bit, so 0–1023.'),
  ('arduino-for-beginners', 4, 'delay(1000) husimamisha programu kwa muda gani?', 'delay(1000) pauses the program for how long?',
    array['Sekunde 1','Sekunde 1000','Dakika 1','Millisecond 1'], array['1 second','1000 seconds','1 minute','1 millisecond'], 0,
    'delay() hupokea milliseconds; 1000 ms = sekunde 1.', 'delay() takes milliseconds; 1000 ms = 1 second.'),
  ('arduino-for-beginners', 5, 'Kwa nini LED huunganishwa na resistor?', 'Why is an LED connected with a resistor?',
    array['Kuongeza mwanga','Kupunguza mkondo ili LED isiungue','Kubadilisha rangi','Si lazima kamwe'], array['To make it brighter','To limit current so the LED doesn''t burn out','To change its colour','It is never needed'], 1,
    'Resistor hupunguza mkondo hadi kiwango salama cha LED.', 'The resistor limits current to a safe level for the LED.'),

  -- ESP32 for Beginners
  ('esp32-for-beginners', 1, 'ESP32 inafanya kazi kwa voltage gani ya mantiki (logic)?', 'What logic voltage does the ESP32 use?',
    array['1.8 V','3.3 V','5 V','12 V'], array['1.8 V','3.3 V','5 V','12 V'], 1,
    'Pins za ESP32 ni za 3.3 V; 5 V moja kwa moja zinaweza kuziharibu.', 'ESP32 pins are 3.3 V; 5 V directly can damage them.'),
  ('esp32-for-beginners', 2, 'ESP32 ina mawasiliano gani ya bila waya ndani yake?', 'Which wireless links are built into the ESP32?',
    array['Wi-Fi na Bluetooth','GSM peke yake','LoRa peke yake','Infrared peke yake'], array['Wi-Fi and Bluetooth','GSM only','LoRa only','Infrared only'], 0,
    'ESP32 ina Wi-Fi na Bluetooth ndani ya chip.', 'The ESP32 has Wi-Fi and Bluetooth on the chip.'),
  ('esp32-for-beginners', 3, 'Kwenye Arduino IDE, ESP32 huunganishwa na Wi-Fi kwa amri ipi?', 'In the Arduino IDE, which call connects an ESP32 to Wi-Fi?',
    array['WiFi.begin(ssid, password)','Serial.begin(115200)','pinMode(ssid)','WiFi.read()'], array['WiFi.begin(ssid, password)','Serial.begin(115200)','pinMode(ssid)','WiFi.read()'], 0,
    'WiFi.begin() huanzisha muunganisho wa mtandao.', 'WiFi.begin() starts the network connection.'),
  ('esp32-for-beginners', 4, 'ADC ya ESP32 kwa kawaida ni ya bit ngapi?', 'The ESP32''s ADC is typically how many bits?',
    array['8','10','12','16'], array['8','10','12','16'], 2,
    'ADC ya ESP32 ni ya bit 12, thamani 0–4095.', 'The ESP32 ADC is 12-bit, values 0–4095.'),
  ('esp32-for-beginners', 5, 'Deep sleep kwenye ESP32 husaidia nini?', 'What does deep sleep on the ESP32 help with?',
    array['Kuongeza kasi','Kuokoa nishati ya betri','Kuongeza nguvu ya Wi-Fi','Kuongeza kumbukumbu'], array['Running faster','Saving battery power','Boosting Wi-Fi range','Adding memory'], 1,
    'Deep sleep huzima sehemu nyingi za chip ili kupunguza matumizi ya nishati.', 'Deep sleep shuts down most of the chip to cut power use.'),

  -- Computer Networking Fundamentals
  ('computer-networking-fundamentals', 1, 'Anwani ya IPv4 ina bit ngapi?', 'How many bits are in an IPv4 address?',
    array['16','32','64','128'], array['16','32','64','128'], 1,
    'IPv4 ni bit 32 (octet 4 za bit 8).', 'IPv4 is 32 bits (four 8-bit octets).'),
  ('computer-networking-fundamentals', 2, 'Subnet mask 255.255.255.0 ni sawa na?', 'Subnet mask 255.255.255.0 is the same as?',
    array['/8','/16','/24','/32'], array['/8','/16','/24','/32'], 2,
    'Kuna bit 24 za 1 kwenye mask hiyo.', 'That mask has 24 one-bits.'),
  ('computer-networking-fundamentals', 3, 'Huduma ipi hugawa anwani za IP kiotomatiki?', 'Which service hands out IP addresses automatically?',
    array['DNS','DHCP','FTP','SMTP'], array['DNS','DHCP','FTP','SMTP'], 1,
    'DHCP hugawa IP, gateway na DNS kwa vifaa.', 'DHCP assigns IP, gateway and DNS to devices.'),
  ('computer-networking-fundamentals', 4, 'DNS hufanya kazi gani?', 'What does DNS do?',
    array['Kubadilisha majina ya tovuti kuwa anwani za IP','Kusimba data','Kugawa IP','Kuongeza kasi ya mtandao'], array['Turns domain names into IP addresses','Encrypts data','Assigns IPs','Speeds up the network'], 0,
    'DNS ni kama kitabu cha simu cha mtandao.', 'DNS works like the internet''s phone book.'),
  ('computer-networking-fundamentals', 5, 'Mtandao /24 una anwani ngapi za vifaa (hosts) zinazotumika?', 'How many usable host addresses does a /24 network have?',
    array['256','254','255','128'], array['256','254','255','128'], 1,
    'Anwani 256 ukiondoa network na broadcast = 254.', '256 addresses minus network and broadcast = 254.'),

  -- Solar Energy Fundamentals
  ('solar-energy-fundamentals', 1, 'Paneli ya jua hubadilisha mwanga kuwa?', 'A solar panel converts light into?',
    array['Umeme wa DC','Umeme wa AC','Joto pekee','Gesi'], array['DC electricity','AC electricity','Heat only','Gas'], 0,
    'Seli za photovoltaic hutoa umeme wa DC.', 'Photovoltaic cells produce DC electricity.'),
  ('solar-energy-fundamentals', 2, 'Kifaa kipi hubadilisha DC kuwa AC kwa vifaa vya nyumbani?', 'Which device converts DC to AC for household appliances?',
    array['Charge controller','Inverter','Fuse','Diode'], array['Charge controller','Inverter','Fuse','Diode'], 1,
    'Inverter hubadilisha DC ya betri/paneli kuwa AC.', 'An inverter turns battery/panel DC into AC.'),
  ('solar-energy-fundamentals', 3, 'Charge controller hulinda nini?', 'What does a charge controller protect?',
    array['Paneli dhidi ya mvua','Betri dhidi ya kuchajiwa kupita kiasi','Inverter dhidi ya joto','Waya dhidi ya panya'], array['The panel from rain','The battery from overcharging','The inverter from heat','The wires from rodents'], 1,
    'Charge controller hudhibiti uchaji ili betri isizidi.', 'It regulates charging so the battery is not overcharged.'),
  ('solar-energy-fundamentals', 4, 'Kifaa cha W 100 kikitumika saa 5 kwa siku hutumia nishati kiasi gani?', 'A 100 W load used 5 hours a day uses how much energy?',
    array['20 Wh','105 Wh','500 Wh','5 kWh'], array['20 Wh','105 Wh','500 Wh','5 kWh'], 2,
    'Nishati = nguvu × muda = 100 W × 5 h = 500 Wh.', 'Energy = power × time = 100 W × 5 h = 500 Wh.'),
  ('solar-energy-fundamentals', 5, 'Tanzania, paneli za jua huelekezwa upande gani kwa ujumla?', 'In Tanzania, solar panels generally face which way?',
    array['Kaskazini, kwa mwinamo mdogo','Kusini, kwa mwinamo mdogo','Magharibi tu','Wima kabisa'], array['North, with a small tilt','South, with a small tilt','West only','Fully vertical'], 0,
    'Tanzania iko kusini mwa ikweta, hivyo jua liko zaidi upande wa kaskazini; mwinamo mdogo husaidia maji na vumbi kuteremka.', 'Tanzania is south of the equator, so the sun is mostly to the north; a small tilt lets rain and dust run off.'),

  -- Basic Electrical Safety & Wiring Awareness
  ('basic-electrical-safety-wiring-awareness', 1, 'Kabla ya kufanya kazi kwenye saketi ya umeme unapaswa?', 'Before working on an electrical circuit you should?',
    array['Kuvaa viatu vya plastiki tu','Kuzima breaker na kuthibitisha hakuna umeme','Kufanya haraka','Kugusa waya kujaribu'], array['Just wear plastic shoes','Switch off the breaker and verify it is dead','Work quickly','Touch the wire to test'], 1,
    'Zima, funga (lock out) na pima kuthibitisha hakuna voltage.', 'Isolate, lock out and test to confirm there is no voltage.'),
  ('basic-electrical-safety-wiring-awareness', 2, 'Waya wa earth (ardhi) una kazi gani?', 'What is the earth wire for?',
    array['Kubeba mkondo wa kawaida','Kupitisha mkondo wa hitilafu ardhini kwa usalama','Kuongeza voltage','Kupamba'], array['Carrying normal current','Safely taking fault current to ground','Raising the voltage','Decoration'], 1,
    'Earth hutoa njia salama kwa mkondo wa hitilafu na kusaidia breaker kukata.', 'Earth gives fault current a safe path and helps the breaker trip.'),
  ('basic-electrical-safety-wiring-awareness', 3, 'RCD/RCCB hulinda dhidi ya nini?', 'What does an RCD/RCCB protect against?',
    array['Mkondo unaovuja (shoti kupitia mwili)','Bili kubwa','Radi pekee','Kelele'], array['Leakage current (shock through a body)','High bills','Lightning only','Noise'], 0,
    'RCD hukata umeme ikigundua mkondo unaovuja kwenda ardhini.', 'An RCD cuts power when it detects current leaking to earth.'),
  ('basic-electrical-safety-wiring-awareness', 4, 'Umeme wa nyumbani Tanzania ni takriban?', 'Household mains in Tanzania is about?',
    array['110 V, 60 Hz','230 V, 50 Hz','12 V DC','400 V DC'], array['110 V, 60 Hz','230 V, 50 Hz','12 V DC','400 V DC'], 1,
    'Tanzania hutumia takriban 230 V AC kwa 50 Hz.', 'Tanzania uses about 230 V AC at 50 Hz.'),
  ('basic-electrical-safety-wiring-awareness', 5, 'Fuse ikiungua mara kwa mara unapaswa?', 'If a fuse keeps blowing you should?',
    array['Kuweka fuse kubwa zaidi','Kuunganisha waya badala ya fuse','Kutafuta chanzo cha hitilafu','Kuacha bila fuse'], array['Fit a bigger fuse','Replace it with a wire','Find the cause of the fault','Leave it without a fuse'], 2,
    'Fuse inaonyesha kuna tatizo; tafuta hitilafu badala ya kuiondoa kinga.', 'The fuse is warning of a fault; find it instead of removing the protection.'),

  -- Python Programming for Beginners
  ('python-programming-for-beginners', 1, 'print(2 ** 3) hutoa nini?', 'What does print(2 ** 3) output?',
    array['6','8','9','23'], array['6','8','9','23'], 1,
    '** ni kipeo: 2 × 2 × 2 = 8.', '** is power: 2 × 2 × 2 = 8.'),
  ('python-programming-for-beginners', 2, 'Aina ya data ya "25" (ndani ya alama za nukuu) ni?', 'What is the data type of "25" (in quotes)?',
    array['int','float','str','bool'], array['int','float','str','bool'], 2,
    'Kitu chochote ndani ya nukuu ni string (str).', 'Anything in quotes is a string (str).'),
  ('python-programming-for-beginners', 3, 'len([1, 2, 3]) ni?', 'What is len([1, 2, 3])?',
    array['2','3','6','1'], array['2','3','6','1'], 1,
    'Orodha ina vitu 3.', 'The list has 3 items.'),
  ('python-programming-for-beginners', 4, 'Python hutumia nini kuonyesha block ya code (mfano ndani ya if)?', 'How does Python mark a block of code (e.g. inside an if)?',
    array['Mabano { }','Indentation (nafasi mwanzoni mwa mstari)','Semicolon','Maneno begin/end'], array['Braces { }','Indentation','Semicolons','begin/end keywords'], 1,
    'Python hutumia indentation kuonyesha block.', 'Python uses indentation to mark blocks.'),
  ('python-programming-for-beginners', 5, 'range(5) hutoa namba zipi?', 'Which numbers does range(5) produce?',
    array['1 hadi 5','0 hadi 4','0 hadi 5','5 pekee'], array['1 to 5','0 to 4','0 to 5','Only 5'], 1,
    'range(5) huanza 0 na huishia kabla ya 5.', 'range(5) starts at 0 and stops before 5.'),

  -- Microsoft Excel for Beginners
  ('microsoft-excel-for-beginners', 1, 'Formula ipi hujumlisha seli A1 hadi A10?', 'Which formula adds cells A1 to A10?',
    array['=ADD(A1:A10)','=SUM(A1:A10)','=TOTAL(A1-A10)','SUM A1 A10'], array['=ADD(A1:A10)','=SUM(A1:A10)','=TOTAL(A1-A10)','SUM A1 A10'], 1,
    'SUM hujumlisha range; formula huanza na =.', 'SUM adds a range; formulas start with =.'),
  ('microsoft-excel-for-beginners', 2, 'Alama $ kwenye $A$1 humaanisha nini?', 'What does the $ in $A$1 mean?',
    array['Sarafu','Rejea isiyobadilika (absolute)','Seli iliyofichwa','Kosa'], array['Currency','An absolute reference','A hidden cell','An error'], 1,
    'Rejea haibadiliki ukinakili formula.', 'The reference stays fixed when the formula is copied.'),
  ('microsoft-excel-for-beginners', 3, '=AVERAGE(B1:B4) ya 2, 4, 6, 8 ni?', '=AVERAGE(B1:B4) of 2, 4, 6, 8 is?',
    array['4','5','6','20'], array['4','5','6','20'], 1,
    'Jumla 20 ÷ 4 = 5.', 'Sum 20 ÷ 4 = 5.'),
  ('microsoft-excel-for-beginners', 4, 'Function ipi hukagua sharti na kurudisha thamani moja kati ya mbili?', 'Which function tests a condition and returns one of two values?',
    array['IF','SUM','COUNT','LEN'], array['IF','SUM','COUNT','LEN'], 0,
    'IF(sharti, kweli, si kweli).', 'IF(condition, value_if_true, value_if_false).'),
  ('microsoft-excel-for-beginners', 5, 'Ukiona ##### kwenye seli kwa kawaida inamaanisha?', 'Seeing ##### in a cell usually means?',
    array['Formula ina kosa','Safu ni nyembamba mno kuonyesha namba','Faili limeharibika','Seli imefungwa'], array['The formula is wrong','The column is too narrow for the number','The file is corrupt','The cell is locked'], 1,
    'Panua safu ili namba ionekane.', 'Widen the column to show the number.'),

  -- Internet & Cybersecurity Awareness
  ('internet-cybersecurity-awareness', 1, 'Nenosiri lipi ni imara zaidi?', 'Which password is strongest?',
    array['123456','jinalangu','Tz!Kiw4nja#2026','password'], array['123456','myname','Tz!Kiw4nja#2026','password'], 2,
    'Refu, lenye herufi kubwa/ndogo, namba na alama.', 'Long, with upper/lower case, numbers and symbols.'),
  ('internet-cybersecurity-awareness', 2, 'Phishing ni nini?', 'What is phishing?',
    array['Kuvua samaki mtandaoni','Ujumbe wa udanganyifu unaolenga kuiba taarifa zako','Programu ya antivirus','Aina ya Wi-Fi'], array['Fishing online','A fake message designed to steal your details','An antivirus program','A type of Wi-Fi'], 1,
    'Phishing huiga taasisi halali ili kukushawishi utoe nenosiri au pesa.', 'Phishing imitates a real organisation to trick you into giving passwords or money.'),
  ('internet-cybersecurity-awareness', 3, 'Two-factor authentication (2FA) huongeza nini?', 'What does two-factor authentication (2FA) add?',
    array['Kasi ya mtandao','Hatua ya pili ya kuthibitisha ni wewe','Nafasi ya kuhifadhi','Matangazo'], array['Network speed','A second step to prove it''s you','Storage space','Adverts'], 1,
    'Hata nenosiri likiibwa, mshambulizi anahitaji kitu cha pili.', 'Even with a stolen password, an attacker needs the second factor.'),
  ('internet-cybersecurity-awareness', 4, 'Tovuti salama ya kuingiza nenosiri huanza na?', 'A safe site for entering a password starts with?',
    array['http://','https://','ftp://','www pekee'], array['http://','https://','ftp://','just www'], 1,
    'https husimba mawasiliano kati yako na tovuti.', 'https encrypts the connection between you and the site.'),
  ('internet-cybersecurity-awareness', 5, 'Ukipokea SMS "umeshinda, tuma PIN yako" unapaswa?', 'If you get an SMS saying "you''ve won, send your PIN" you should?',
    array['Kutuma PIN haraka','Kupuuza na kuifuta, kamwe usitume PIN','Kupiga simu kwa namba hiyo','Kuisambaza kwa marafiki'], array['Send the PIN quickly','Ignore and delete it — never share your PIN','Call that number','Forward it to friends'], 1,
    'Taasisi halali haziombi PIN yako kamwe.', 'Genuine organisations never ask for your PIN.')
)
insert into public.library_questions (course_id, question, question_en, options, options_en, correct_index, explanation, explanation_en, sort_order, created_by)
select c.id, s.q, s.q_en, s.opts, s.opts_en, s.correct, s.expl, s.expl_en, s.ord, null
from seed s
join public.courses c on c.slug = s.slug
where not exists (
  select 1 from public.library_questions lq where lq.course_id = c.id and lq.question = s.q
);

notify pgrst, 'reload schema';
