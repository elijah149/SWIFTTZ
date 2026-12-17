-- ============================================================================
-- SwiftTech Tz — Academy (short practical courses) + Core Services
--   Academy:  course_categories, extra course fields (track, availability,
--             skills/topics/exercises), lessons, materials, enrollments,
--             lesson progress, enroll / complete-lesson RPCs.
--   Services: availability, offerings list, service_requests
--             (Request a Service / Get a Quote).
-- Idempotent: safe to run more than once. Seed rows never overwrite admin edits.
-- ============================================================================

-- 1. Course categories ------------------------------------------------------
create table if not exists public.course_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code text,
  name text not null,
  description text,
  track text not null default 'technical',
  icon text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint course_categories_track_check check (track in ('everyday', 'technical'))
);

-- 2. Extra course fields ------------------------------------------------------
alter table public.courses add column if not exists track text not null default 'technical';
alter table public.courses add column if not exists availability text not null default 'coming_soon';
alter table public.courses add column if not exists skills jsonb not null default '[]'::jsonb;
alter table public.courses add column if not exists topics jsonb not null default '[]'::jsonb;
alter table public.courses add column if not exists exercises jsonb not null default '[]'::jsonb;
alter table public.courses add column if not exists icon text;
alter table public.courses add column if not exists photo_key text;

do $$ begin
  alter table public.courses add constraint courses_track_check
    check (track in ('everyday', 'technical'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.courses add constraint courses_availability_check
    check (availability in ('available', 'coming_soon', 'under_development'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.courses add constraint courses_lists_are_arrays
    check (jsonb_typeof(skills) = 'array' and jsonb_typeof(topics) = 'array'
           and jsonb_typeof(exercises) = 'array');
exception when duplicate_object then null; end $$;

create index if not exists courses_category_idx on public.courses (category);

-- 3. Extra service fields -----------------------------------------------------
alter table public.services add column if not exists availability text not null default 'available';
alter table public.services add column if not exists offerings jsonb not null default '[]'::jsonb;
alter table public.services add column if not exists icon text;
alter table public.services add column if not exists photo_key text;

do $$ begin
  alter table public.services add constraint services_availability_check
    check (availability in ('available', 'by_consultation', 'coming_soon'));
exception when duplicate_object then null; end $$;
do $$ begin
  alter table public.services add constraint services_offerings_is_array
    check (jsonb_typeof(offerings) = 'array');
exception when duplicate_object then null; end $$;

-- 4. Lessons, materials, enrollments, progress -------------------------------
create table if not exists public.course_lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  title text not null,
  summary text,
  kind text not null default 'video',
  video_url text,
  content text,
  duration_minutes integer,
  sort_order integer not null default 0,
  is_preview boolean not null default false,
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint course_lessons_kind_check check (kind in ('video', 'reading', 'exercise', 'quiz'))
);
create index if not exists course_lessons_course_idx on public.course_lessons (course_id, sort_order);

create table if not exists public.course_materials (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  title text not null,
  kind text not null default 'link',
  url text not null,
  members_only boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint course_materials_kind_check check (kind in ('pdf', 'slides', 'file', 'link'))
);
create index if not exists course_materials_course_idx on public.course_materials (course_id, sort_order);

create table if not exists public.course_enrollments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  status text not null default 'active',
  progress_percent integer not null default 0,
  created_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (course_id, user_id),
  constraint course_enrollments_status_check check (status in ('active', 'completed', 'waitlist')),
  constraint course_enrollments_progress_check check (progress_percent between 0 and 100)
);
create index if not exists course_enrollments_user_idx on public.course_enrollments (user_id);

create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  lesson_id uuid not null references public.course_lessons (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists course_lessons_touch on public.course_lessons;
create trigger course_lessons_touch
  before update on public.course_lessons
  for each row execute function public.touch_updated_at();

-- 5. Service requests ---------------------------------------------------------
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  service_id uuid references public.services (id) on delete set null,
  service_title text not null,
  request_type text not null default 'service',
  name text not null,
  email text not null,
  phone text,
  organization text,
  budget text,
  timeline text,
  message text not null,
  status public.enquiry_status not null default 'new',
  admin_notes text,
  handled_at timestamptz,
  handled_by uuid references auth.users (id) on delete set null,
  user_id uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  constraint service_requests_type_check check (request_type in ('service', 'quote')),
  constraint service_requests_lengths check (
    char_length(name) between 2 and 120
    and char_length(email) between 5 and 200
    and char_length(message) between 10 and 4000
    and char_length(coalesce(phone, '')) <= 30
    and char_length(coalesce(organization, '')) <= 160
    and char_length(coalesce(budget, '')) <= 80
    and char_length(coalesce(timeline, '')) <= 80
  )
);
create index if not exists service_requests_status_idx on public.service_requests (status, created_at desc);

-- 6. Helper: is the current user enrolled? -----------------------------------
create or replace function public.is_enrolled(p_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.course_enrollments
    where course_id = p_course_id
      and user_id = auth.uid()
      and status in ('active', 'completed')
  );
$$;

-- Public course outline (titles only) — lets visitors see the curriculum.
create or replace view public.course_lesson_outline as
  select l.id, l.course_id, l.title, l.kind, l.duration_minutes, l.sort_order, l.is_preview
  from public.course_lessons l
  join public.courses c on c.id = l.course_id
  where l.status = 'published' and c.status = 'published';

-- 7. Grants ---------------------------------------------------------------------
grant select on public.course_categories to anon, authenticated;
grant insert, update, delete on public.course_categories to authenticated;
grant select on public.course_lessons, public.course_materials to anon, authenticated;
grant insert, update, delete on public.course_lessons, public.course_materials to authenticated;
grant select, delete on public.course_enrollments to authenticated;
grant update on public.course_enrollments to authenticated;
grant select on public.lesson_progress to authenticated;
grant select on public.course_lesson_outline to anon, authenticated;
grant insert on public.service_requests to anon, authenticated;
grant select, update, delete on public.service_requests to authenticated;
grant all on public.course_categories, public.course_lessons, public.course_materials,
  public.course_enrollments, public.lesson_progress, public.service_requests to service_role;

-- 8. Row level security ---------------------------------------------------------
alter table public.course_categories enable row level security;
alter table public.course_lessons enable row level security;
alter table public.course_materials enable row level security;
alter table public.course_enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.service_requests enable row level security;

drop policy if exists "course_categories_read" on public.course_categories;
create policy "course_categories_read" on public.course_categories
  for select to anon, authenticated using (true);
drop policy if exists "course_categories_manage" on public.course_categories;
create policy "course_categories_manage" on public.course_categories
  for all to authenticated
  using (public.is_content_manager()) with check (public.is_content_manager());

drop policy if exists "course_lessons_read" on public.course_lessons;
create policy "course_lessons_read" on public.course_lessons
  for select to anon, authenticated
  using (
    public.is_content_manager()
    or (
      status = 'published'
      and exists (select 1 from public.courses c where c.id = course_id and c.status = 'published')
      and (is_preview or public.is_enrolled(course_id))
    )
  );
drop policy if exists "course_lessons_manage" on public.course_lessons;
create policy "course_lessons_manage" on public.course_lessons
  for all to authenticated
  using (public.is_content_manager()) with check (public.is_content_manager());

drop policy if exists "course_materials_read" on public.course_materials;
create policy "course_materials_read" on public.course_materials
  for select to anon, authenticated
  using (
    public.is_content_manager()
    or (
      exists (select 1 from public.courses c where c.id = course_id and c.status = 'published')
      and (not members_only or public.is_enrolled(course_id))
    )
  );
drop policy if exists "course_materials_manage" on public.course_materials;
create policy "course_materials_manage" on public.course_materials
  for all to authenticated
  using (public.is_content_manager()) with check (public.is_content_manager());

drop policy if exists "course_enrollments_read" on public.course_enrollments;
create policy "course_enrollments_read" on public.course_enrollments
  for select to authenticated
  using (user_id = auth.uid() or public.is_content_manager());
drop policy if exists "course_enrollments_leave" on public.course_enrollments;
create policy "course_enrollments_leave" on public.course_enrollments
  for delete to authenticated
  using (user_id = auth.uid() or public.is_content_manager());
drop policy if exists "course_enrollments_manage" on public.course_enrollments;
create policy "course_enrollments_manage" on public.course_enrollments
  for update to authenticated
  using (public.is_content_manager()) with check (public.is_content_manager());

drop policy if exists "lesson_progress_read" on public.lesson_progress;
create policy "lesson_progress_read" on public.lesson_progress
  for select to authenticated
  using (user_id = auth.uid() or public.is_content_manager());

drop policy if exists "service_requests_submit" on public.service_requests;
create policy "service_requests_submit" on public.service_requests
  for insert to anon, authenticated
  with check (
    status = 'new' and admin_notes is null and handled_at is null and handled_by is null
    and (user_id is null or user_id = auth.uid())
  );
drop policy if exists "service_requests_read" on public.service_requests;
create policy "service_requests_read" on public.service_requests
  for select to authenticated using (public.is_content_manager());
drop policy if exists "service_requests_update" on public.service_requests;
create policy "service_requests_update" on public.service_requests
  for update to authenticated
  using (public.is_content_manager()) with check (public.is_content_manager());
drop policy if exists "service_requests_delete" on public.service_requests;
create policy "service_requests_delete" on public.service_requests
  for delete to authenticated using (public.is_content_manager());

-- 9. RPCs -------------------------------------------------------------------------
-- Enroll (available course) or join the waitlist (coming soon / under development).
create or replace function public.course_enroll(p_course_id uuid)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_availability text;
  v_status text;
begin
  if v_user is null then
    raise exception 'Not signed in';
  end if;
  select availability into v_availability
    from public.courses where id = p_course_id and status = 'published';
  if v_availability is null then
    raise exception 'Course not found';
  end if;
  v_status := case when v_availability = 'available' then 'active' else 'waitlist' end;

  insert into public.course_enrollments (course_id, user_id, status)
  values (p_course_id, v_user, v_status)
  on conflict (course_id, user_id) do update
    set status = case
      when public.course_enrollments.status = 'completed' then 'completed'
      when excluded.status = 'active' then 'active'
      else public.course_enrollments.status
    end;

  select status into v_status from public.course_enrollments
   where course_id = p_course_id and user_id = v_user;
  return v_status;
end;
$$;

-- Mark a lesson done / not done; returns the new progress percentage.
create or replace function public.course_set_lesson_done(p_lesson_id uuid, p_done boolean)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_course uuid;
  v_total integer;
  v_done integer;
  v_percent integer;
begin
  if v_user is null then
    raise exception 'Not signed in';
  end if;
  select course_id into v_course from public.course_lessons
   where id = p_lesson_id and status = 'published';
  if v_course is null then
    raise exception 'Lesson not found';
  end if;
  if not exists (
    select 1 from public.course_enrollments
     where course_id = v_course and user_id = v_user and status in ('active', 'completed')
  ) then
    raise exception 'Enroll in the course first';
  end if;

  if p_done then
    insert into public.lesson_progress (user_id, lesson_id, course_id)
    values (v_user, p_lesson_id, v_course)
    on conflict do nothing;
  else
    delete from public.lesson_progress where user_id = v_user and lesson_id = p_lesson_id;
  end if;

  select count(*) into v_total from public.course_lessons
   where course_id = v_course and status = 'published';
  select count(*) into v_done from public.lesson_progress p
    join public.course_lessons l on l.id = p.lesson_id and l.status = 'published'
   where p.user_id = v_user and p.course_id = v_course;
  v_percent := case when v_total = 0 then 0 else least(100, round(v_done * 100.0 / v_total))::integer end;

  update public.course_enrollments
     set progress_percent = v_percent,
         status = case when v_percent = 100 then 'completed' else 'active' end,
         completed_at = case when v_percent = 100 then coalesce(completed_at, now()) else null end
   where course_id = v_course and user_id = v_user;

  return v_percent;
end;
$$;

revoke execute on function public.course_enroll(uuid) from public, anon;
revoke execute on function public.course_set_lesson_done(uuid, boolean) from public, anon;
grant execute on function public.course_enroll(uuid) to authenticated;
grant execute on function public.course_set_lesson_done(uuid, boolean) to authenticated;
grant execute on function public.is_enrolled(uuid) to anon, authenticated;


-- 10. Seed: course categories ---------------------------------------------------
insert into public.course_categories (slug, code, name, description, track, icon, sort_order) values
  ('digital-office', 'A', 'Digital & Office Skills', 'Ujuzi wa kompyuta ofisini: Excel, Word, PowerPoint, Google Workspace na nyaraka za kidijitali.', 'everyday', 'FileSpreadsheet', 10),
  ('creative-design', 'B', 'Creative & Design Skills', 'Ubunifu wa picha, video na michoro kwa simu na kompyuta.', 'everyday', 'Palette', 20),
  ('business-online', 'C', 'Business & Online Skills', 'Masoko ya kidijitali, mitandao ya kijamii, hesabu za biashara na kazi za mtandaoni.', 'everyday', 'Briefcase', 30),
  ('technology-computer', 'D', 'Technology & Computer Skills', 'Kompyuta, AI, programming na usalama wa mtandaoni kwa kila mtu.', 'everyday', 'Laptop', 40),
  ('personal-professional', 'E', 'Personal & Professional Skills', 'Mawasiliano, CV, kutafuta kazi na usimamizi wa muda.', 'everyday', 'UserRound', 50),
  ('electronics-practical', 'F', 'Electronics & Practical Skills', 'Msingi wa elektroniki kwa vitendo: vipimo, saketi, soldering na utatuzi wa hitilafu.', 'technical', 'CircuitBoard', 60),
  ('arduino-iot', 'G', 'Arduino, Embedded Systems & IoT', 'Microcontrollers, sensa, actuators na vifaa vinavyounganishwa mtandaoni.', 'technical', 'Cpu', 70),
  ('design-simulation', 'H', 'Electronics Design & Simulation', 'Kusoma michoro ya saketi, simulation na usanifu wa PCB.', 'technical', 'PenTool', 80),
  ('power-energy', 'I', 'Electrical, Power & Renewable Energy', 'Power supplies, betri, nishati ya jua na usalama wa umeme.', 'technical', 'Sun', 90),
  ('networking-telecom', 'J', 'Networking & Telecommunications', 'Wi-Fi, LAN, misingi ya mitandao ya kompyuta na fiber optics.', 'technical', 'Network', 100)
on conflict (slug) do update set code = excluded.code, name = excluded.name,
  description = excluded.description, track = excluded.track, icon = excluded.icon,
  sort_order = excluded.sort_order;

-- 11. Seed: courses (published; availability tells visitors what is ready) -------
insert into public.courses (title, slug, summary, description, category, level, duration, status,
  published_at, sort_order, track, availability, skills, topics, exercises, icon, photo_key, featured) values
  ('Microsoft Excel for Beginners', 'microsoft-excel-for-beginners', 'Jifunze kutumia Excel kupanga data, kufanya hesabu na kutengeneza ripoti rahisi.', 'Jifunze kutumia Excel kupanga data, kufanya hesabu na kutengeneza ripoti rahisi. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'digital-office', 'Beginner', 'Saa 10 · Wiki 2', 'published', now(), 10, 'everyday', 'available', '["Kupanga data kwenye jedwali", "Kutumia formulas za msingi", "Kutengeneza chati", "Kuchapisha ripoti safi"]'::jsonb, '["Kiolesura cha Excel na workbook", "Kuingiza na kupanga data", "SUM, AVERAGE, COUNT, IF", "Sort na Filter", "Chati na kuchapisha"]'::jsonb, '["Tengeneza bajeti ya mwezi", "Rekodi ya mauzo ya duka dogo", "Chati ya matumizi"]'::jsonb, 'FileSpreadsheet', null, true),
  ('Microsoft Word & Document Formatting', 'microsoft-word-document-formatting', 'Andika na upange nyaraka za kitaalamu: barua, ripoti na CV kwa Microsoft Word.', 'Andika na upange nyaraka za kitaalamu: barua, ripoti na CV kwa Microsoft Word. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'digital-office', 'Beginner', 'Saa 8 · Wiki 2', 'published', now(), 20, 'everyday', 'coming_soon', '["Kupanga maandishi kitaalamu", "Kutumia Styles na Headings", "Kuweka jedwali na picha", "Table of contents ya moja kwa moja"]'::jsonb, '["Kiolesura cha Word", "Fonts, paragraphs na spacing", "Styles na headings", "Jedwali, picha na page numbers", "Table of contents na kuchapisha"]'::jsonb, '["Andika barua rasmi", "Panga ripoti ya kurasa 5", "Tengeneza CV kwa Word"]'::jsonb, 'FileSpreadsheet', null, false),
  ('PowerPoint Presentation Skills', 'powerpoint-presentation-skills', 'Tengeneza presentations safi na uwasilishe kwa kujiamini darasani au kazini.', 'Tengeneza presentations safi na uwasilishe kwa kujiamini darasani au kazini. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'digital-office', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 30, 'everyday', 'coming_soon', '["Kupanga slaidi kwa mantiki", "Kutumia picha na chati", "Animations kwa kiasi", "Kuwasilisha kwa kujiamini"]'::jsonb, '["Muundo wa presentation nzuri", "Layouts, themes na fonts", "Picha, icons na chati", "Transitions na animations", "Mbinu za kuwasilisha"]'::jsonb, '["Presentation ya mradi wa darasa", "Pitch ya biashara slaidi 8", "Wasilisha kwa dakika 5"]'::jsonb, 'FileSpreadsheet', null, false),
  ('Google Workspace Essentials', 'google-workspace-essentials', 'Tumia Gmail, Google Drive, Docs, Sheets na Forms kufanya kazi na kushirikiana mtandaoni.', 'Tumia Gmail, Google Drive, Docs, Sheets na Forms kufanya kazi na kushirikiana mtandaoni. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'digital-office', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 40, 'everyday', 'coming_soon', '["Kuhifadhi na kushiriki faili", "Kushirikiana kwenye Docs/Sheets", "Kutengeneza Google Forms", "Kupanga barua pepe"]'::jsonb, '["Gmail na labels", "Google Drive na sharing", "Docs na Sheets kwa pamoja", "Google Forms na majibu", "Calendar na Meet"]'::jsonb, '["Fomu ya usajili wa tukio", "Folda ya timu iliyoshirikiwa", "Ratiba ya kikundi kwenye Calendar"]'::jsonb, 'FileSpreadsheet', null, false),
  ('PDF & Digital Document Management', 'pdf-digital-document-management', 'Tengeneza, unganisha, saini na panga nyaraka za PDF na faili za kidijitali kwa usalama.', 'Tengeneza, unganisha, saini na panga nyaraka za PDF na faili za kidijitali kwa usalama. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'digital-office', 'Beginner', 'Saa 4 · Siku 3', 'published', now(), 50, 'everyday', 'coming_soon', '["Kubadilisha faili kuwa PDF", "Kuunganisha na kugawa PDF", "Kusaini nyaraka kidijitali", "Kupanga faili na backups"]'::jsonb, '["Aina za faili na PDF", "Kuunganisha, kugawa na kubana PDF", "Kuscan kwa simu", "Saini za kidijitali", "Mpangilio wa folda na backup"]'::jsonb, '["Scan na unganisha vyeti vyako", "Saini fomu kwa simu", "Panga folda za nyaraka zako"]'::jsonb, 'FileSpreadsheet', null, false),
  ('Canva for Beginners', 'canva-for-beginners', 'Buni posters, flyers na posts za mitandao ya kijamii kwa Canva bila uzoefu wa awali.', 'Buni posters, flyers na posts za mitandao ya kijamii kwa Canva bila uzoefu wa awali. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'creative-design', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 60, 'everyday', 'under_development', '["Kutumia templates za Canva", "Kupanga maandishi na rangi", "Brand kit rahisi", "Ku-export kwa matumizi tofauti"]'::jsonb, '["Kiolesura cha Canva", "Templates na layouts", "Fonts, rangi na picha", "Brand kit", "Export: print na social media"]'::jsonb, '["Poster ya tukio", "Posts 3 za Instagram", "Kadi ya biashara"]'::jsonb, 'Palette', null, false),
  ('Graphic Design Fundamentals', 'graphic-design-fundamentals', 'Elewa kanuni za ubunifu: rangi, typography, mpangilio na utambulisho wa chapa.', 'Elewa kanuni za ubunifu: rangi, typography, mpangilio na utambulisho wa chapa. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'creative-design', 'Beginner', 'Saa 10 · Wiki 2', 'published', now(), 70, 'everyday', 'coming_soon', '["Kanuni za mpangilio (layout)", "Nadharia ya rangi", "Typography", "Misingi ya branding"]'::jsonb, '["Kanuni za design", "Rangi na hisia", "Typography na hierarchy", "Grids na alignment", "Logo na brand identity"]'::jsonb, '["Buni logo rahisi", "Flyer yenye hierarchy nzuri", "Mwongozo mdogo wa brand"]'::jsonb, 'Palette', null, false),
  ('Video Editing with CapCut', 'video-editing-with-capcut', 'Hariri video za kuvutia kwa simu au kompyuta ukitumia CapCut.', 'Hariri video za kuvutia kwa simu au kompyuta ukitumia CapCut. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'creative-design', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 80, 'everyday', 'coming_soon', '["Kukata na kupanga clips", "Kuweka muziki na sauti", "Maandishi na subtitles", "Ku-export kwa TikTok/YouTube"]'::jsonb, '["Kiolesura cha CapCut", "Cutting, trimming na transitions", "Muziki, voiceover na sauti", "Text, captions na effects", "Export na ubora wa video"]'::jsonb, '["Video fupi ya sekunde 30", "Tangazo la bidhaa", "Video yenye subtitles"]'::jsonb, 'Palette', null, false),
  ('Smartphone Photography', 'smartphone-photography', 'Piga picha bora kwa simu yako: mwanga, composition na kuhariri.', 'Piga picha bora kwa simu yako: mwanga, composition na kuhariri. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'creative-design', 'Beginner', 'Saa 4 · Siku 3', 'published', now(), 90, 'everyday', 'coming_soon', '["Kutumia mwanga vizuri", "Composition na angles", "Picha za bidhaa", "Kuhariri picha kwa simu"]'::jsonb, '["Kamera ya simu na settings", "Mwanga wa asili na wa ndani", "Rule of thirds na angles", "Picha za bidhaa na watu", "Kuhariri kwa Snapseed/Lightroom"]'::jsonb, '["Picha 5 za bidhaa", "Portrait kwa mwanga wa dirisha", "Hariri picha kabla na baada"]'::jsonb, 'Palette', null, false),
  ('Digital Marketing Basics', 'digital-marketing-basics', 'Jifunze kutangaza biashara mtandaoni na kuwafikia wateja sahihi.', 'Jifunze kutangaza biashara mtandaoni na kuwafikia wateja sahihi. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'business-online', 'Beginner', 'Saa 8 · Wiki 2', 'published', now(), 100, 'everyday', 'coming_soon', '["Kuelewa mteja wako", "Mpango wa masoko ya kidijitali", "Matangazo ya kulipia (ads) ya msingi", "Kupima matokeo"]'::jsonb, '["Misingi ya digital marketing", "Customer persona", "Content marketing", "Matangazo ya Facebook/Instagram", "Kupima na kuboresha"]'::jsonb, '["Persona ya mteja wako", "Mpango wa masoko wa mwezi 1", "Tangazo la majaribio"]'::jsonb, 'Briefcase', null, false),
  ('Social Media Management', 'social-media-management', 'Simamia kurasa za mitandao ya kijamii za biashara kwa mpango na ubunifu.', 'Simamia kurasa za mitandao ya kijamii za biashara kwa mpango na ubunifu. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'business-online', 'Beginner', 'Saa 8 · Wiki 2', 'published', now(), 110, 'everyday', 'coming_soon', '["Content calendar", "Kuandika captions zinazovutia", "Kujibu wateja kitaalamu", "Kusoma takwimu (insights)"]'::jsonb, '["Kuchagua mitandao sahihi", "Content pillars na calendar", "Captions, hashtags na muda", "Huduma kwa wateja mtandaoni", "Insights na ukuaji"]'::jsonb, '["Calendar ya posts wiki 2", "Captions 10 za bidhaa", "Ripoti ya insights"]'::jsonb, 'Briefcase', null, false),
  ('Basic Bookkeeping with Excel', 'basic-bookkeeping-with-excel', 'Weka kumbukumbu za mapato na matumizi ya biashara ndogo kwa Excel.', 'Weka kumbukumbu za mapato na matumizi ya biashara ndogo kwa Excel. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'business-online', 'Beginner', 'Saa 8 · Wiki 2', 'published', now(), 120, 'everyday', 'coming_soon', '["Kurekodi mapato na matumizi", "Kufuatilia faida", "Stock rahisi", "Ripoti ya mwezi"]'::jsonb, '["Misingi ya uhasibu kwa biashara ndogo", "Cash book kwa Excel", "Stock na mauzo", "Faida na hasara", "Ripoti na chati"]'::jsonb, '["Cash book ya mwezi", "Rekodi ya stock ya duka", "Ripoti ya faida"]'::jsonb, 'Briefcase', null, false),
  ('Introduction to Freelancing', 'introduction-to-freelancing', 'Anza kupata kazi za mtandaoni kwa ujuzi ulionao: profile, portfolio na wateja.', 'Anza kupata kazi za mtandaoni kwa ujuzi ulionao: profile, portfolio na wateja. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'business-online', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 130, 'everyday', 'coming_soon', '["Kuchagua huduma ya kuuza", "Profile na portfolio", "Kuandika proposal", "Kupanga bei na malipo"]'::jsonb, '["Freelancing ni nini", "Majukwaa: Upwork, Fiverr na mengine", "Portfolio na profile", "Proposals na mawasiliano", "Malipo na usalama"]'::jsonb, '["Andika profile yako", "Portfolio ya kazi 3", "Proposal ya majaribio"]'::jsonb, 'Briefcase', null, false),
  ('Basic Computer Skills', 'basic-computer-skills', 'Anza kutumia kompyuta kwa kujiamini: faili, intaneti, barua pepe na usalama wa msingi.', 'Anza kutumia kompyuta kwa kujiamini: faili, intaneti, barua pepe na usalama wa msingi. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'technology-computer', 'Beginner', 'Saa 8 · Wiki 2', 'published', now(), 140, 'everyday', 'available', '["Kutumia Windows/Ubuntu", "Kupanga faili na folda", "Kutumia intaneti na email", "Kutunza kompyuta"]'::jsonb, '["Sehemu za kompyuta", "Desktop, faili na folda", "Kuandika kwa keyboard", "Intaneti, browser na email", "Usalama na matunzo"]'::jsonb, '["Panga folda zako", "Tuma email yenye attachment", "Tafuta taarifa mtandaoni"]'::jsonb, 'Laptop', null, true),
  ('AI Tools for Everyday Productivity', 'ai-tools-for-everyday-productivity', 'Tumia zana za AI kuandika, kutafiti, kupanga kazi na kujifunza haraka zaidi.', 'Tumia zana za AI kuandika, kutafiti, kupanga kazi na kujifunza haraka zaidi. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'technology-computer', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 150, 'everyday', 'coming_soon', '["Kuandika prompts nzuri", "AI kwa uandishi na muhtasari", "AI kwa masomo na utafiti", "Matumizi salama ya AI"]'::jsonb, '["AI ni nini na inavyofanya kazi", "Prompting ya msingi", "Uandishi, tafsiri na muhtasari", "Kupanga kazi na mawazo", "Uadilifu na usalama wa data"]'::jsonb, '["Muhtasari wa makala", "Mpango wa wiki kwa msaada wa AI", "Barua pepe ya kikazi"]'::jsonb, 'Laptop', null, false),
  ('Python Programming for Beginners', 'python-programming-for-beginners', 'Jifunze programming kwa Python kuanzia sifuri hadi kuandika programu ndogo.', 'Jifunze programming kwa Python kuanzia sifuri hadi kuandika programu ndogo. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'technology-computer', 'Beginner', 'Saa 16 · Wiki 4', 'published', now(), 160, 'everyday', 'under_development', '["Kufikiri kama programmer", "Variables, loops na functions", "Kufanya kazi na faili", "Programu ndogo za vitendo"]'::jsonb, '["Kusakinisha Python", "Variables na aina za data", "Masharti na loops", "Functions na lists", "Faili na mradi mdogo"]'::jsonb, '["Kikokotoo rahisi", "Mchezo wa kubahatisha namba", "Programu ya kusoma CSV"]'::jsonb, 'Laptop', null, false),
  ('Internet & Cybersecurity Awareness', 'internet-cybersecurity-awareness', 'Jilinde mtandaoni: nenosiri imara, utapeli wa mtandaoni na usalama wa simu.', 'Jilinde mtandaoni: nenosiri imara, utapeli wa mtandaoni na usalama wa simu. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'technology-computer', 'Beginner', 'Saa 4 · Siku 3', 'published', now(), 170, 'everyday', 'coming_soon', '["Kutambua utapeli (phishing)", "Nenosiri imara na 2FA", "Usalama wa simu na M-Pesa", "Faragha mtandaoni"]'::jsonb, '["Vitisho vya kawaida mtandaoni", "Phishing na utapeli wa SMS", "Nenosiri na 2FA", "Usalama wa simu na mitandao ya kijamii", "Backup na faragha"]'::jsonb, '["Kagua nenosiri zako", "Washa 2FA", "Tambua ujumbe wa utapeli"]'::jsonb, 'Laptop', null, false),
  ('Effective Communication Skills', 'effective-communication-skills', 'Wasiliana kwa uwazi na kujiamini kwa maandishi, mazungumzo na mbele ya watu.', 'Wasiliana kwa uwazi na kujiamini kwa maandishi, mazungumzo na mbele ya watu. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'personal-professional', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 180, 'everyday', 'coming_soon', '["Kusikiliza kwa makini", "Kuandika kwa uwazi", "Kuzungumza mbele ya watu", "Mawasiliano ya kikazi"]'::jsonb, '["Misingi ya mawasiliano", "Kusikiliza na kuuliza", "Uandishi wa kikazi", "Public speaking", "Mawasiliano ya timu"]'::jsonb, '["Hotuba ya dakika 2", "Email ya kikazi", "Mazoezi ya mahojiano"]'::jsonb, 'UserRound', null, false),
  ('CV Writing & Job Application Skills', 'cv-writing-job-application-skills', 'Andika CV na barua ya maombi zinazovutia, na jiandae kwa usaili.', 'Andika CV na barua ya maombi zinazovutia, na jiandae kwa usaili. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'personal-professional', 'Beginner', 'Saa 4 · Siku 3', 'published', now(), 190, 'everyday', 'coming_soon', '["CV ya kitaalamu", "Cover letter", "Profile ya LinkedIn", "Kujiandaa kwa usaili"]'::jsonb, '["CV nzuri inaonekanaje", "Kuandika uzoefu na ujuzi", "Cover letter", "LinkedIn na kutafuta kazi", "Maswali ya usaili"]'::jsonb, '["Andika CV yako", "Cover letter ya kazi halisi", "Mazoezi ya usaili"]'::jsonb, 'UserRound', null, false),
  ('Time Management & Productivity', 'time-management-productivity', 'Panga muda wako vizuri kwa masomo, kazi na maisha binafsi.', 'Panga muda wako vizuri kwa masomo, kazi na maisha binafsi. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'personal-professional', 'Beginner', 'Saa 4 · Siku 3', 'published', now(), 200, 'everyday', 'coming_soon', '["Kuweka malengo (SMART)", "Kupanga vipaumbele", "Kuepuka kuahirisha", "Zana za kupanga kazi"]'::jsonb, '["Malengo ya SMART", "Matrix ya vipaumbele", "Mbinu ya Pomodoro", "Kupanga wiki", "Zana za kidijitali"]'::jsonb, '["Malengo ya mwezi", "Ratiba ya wiki", "Changamoto ya siku 7"]'::jsonb, 'UserRound', null, false),
  ('Introduction to Electronics', 'introduction-to-electronics', 'Elewa voltage, current, resistance na vipengele vya msingi vya elektroniki.', 'Elewa voltage, current, resistance na vipengele vya msingi vya elektroniki. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'electronics-practical', 'Beginner', 'Saa 10 · Wiki 2', 'published', now(), 210, 'technical', 'available', '["Kuelewa sheria ya Ohm", "Kutambua vipengele vya msingi", "Kusoma saketi rahisi", "Usalama wa kazi ya elektroniki"]'::jsonb, '["Voltage, current na resistance", "Sheria ya Ohm na power", "Resistors, capacitors, diodes, LEDs", "Saketi za series na parallel", "Usalama kwenye maabara"]'::jsonb, '["Hesabu za sheria ya Ohm", "Washa LED kwa resistor sahihi", "Linganisha series na parallel"]'::jsonb, 'CircuitBoard', 'componentsKit', true),
  ('Using a Digital Multimeter', 'using-a-digital-multimeter', 'Pima voltage, current, resistance na continuity kwa usahihi na usalama.', 'Pima voltage, current, resistance na continuity kwa usahihi na usalama. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'electronics-practical', 'Beginner', 'Saa 4 · Siku 2', 'published', now(), 220, 'technical', 'available', '["Kuchagua range sahihi", "Kupima voltage na current", "Kupima resistance na continuity", "Kutumia multimeter kwa usalama"]'::jsonb, '["Sehemu za multimeter", "Kupima DC/AC voltage", "Kupima current kwa usalama", "Resistance, continuity na diode test", "Makosa ya kawaida"]'::jsonb, '["Pima betri na adapter", "Pima resistors 5", "Tafuta waya uliokatika"]'::jsonb, 'CircuitBoard', 'multimeter', true),
  ('Breadboard & Basic Circuit Building', 'breadboard-basic-circuit-building', 'Jenga saketi zako za kwanza kwenye breadboard bila soldering.', 'Jenga saketi zako za kwanza kwenye breadboard bila soldering. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'electronics-practical', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 230, 'technical', 'available', '["Kuelewa muundo wa breadboard", "Kujenga saketi kutoka kwenye mchoro", "Kupanga waya kwa unadhifu", "Kujaribu na kurekebisha saketi"]'::jsonb, '["Muundo wa breadboard", "Power rails na jumper wires", "Saketi za LED na switch", "Potentiometer na buzzer", "Kutafuta makosa"]'::jsonb, '["LED na switch", "Dimmer kwa potentiometer", "Saketi ya taa za kuwaka-zima"]'::jsonb, 'CircuitBoard', 'breadboard', true),
  ('Basic Electronics Soldering', 'basic-electronics-soldering', 'Jifunze soldering safi na salama kwa through-hole components na waya.', 'Jifunze soldering safi na salama kwa through-hole components na waya. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'electronics-practical', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 240, 'technical', 'coming_soon', '["Kutumia soldering iron kwa usalama", "Joints safi na imara", "Desoldering", "Kuunganisha waya na headers"]'::jsonb, '["Vifaa vya soldering", "Usalama na moshi", "Mbinu ya joint nzuri", "Through-hole components", "Desoldering na marekebisho"]'::jsonb, '["Solder resistors kwenye perfboard", "Unganisha waya mbili", "Solder headers kwenye moduli"]'::jsonb, 'CircuitBoard', 'solderingIron', false),
  ('Electronic Components Identification & Testing', 'electronic-components-identification-testing', 'Tambua na pima vipengele vya elektroniki ili kujua kama ni vizima.', 'Tambua na pima vipengele vya elektroniki ili kujua kama ni vizima. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'electronics-practical', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 250, 'technical', 'coming_soon', '["Kusoma color code za resistors", "Kutambua capacitors na thamani zake", "Kupima diodes na transistors", "Kusoma datasheets"]'::jsonb, '["Resistors na color code", "Capacitors na alama zake", "Diodes, LEDs na transistors", "ICs na packages", "Kupima kwa multimeter"]'::jsonb, '["Tambua resistors 10", "Pima diodes na LEDs", "Tafuta transistor mbovu"]'::jsonb, 'CircuitBoard', 'resistors', false),
  ('Basic Electronics Troubleshooting', 'basic-electronics-troubleshooting', 'Tafuta na rekebisha hitilafu kwenye saketi na vifaa vya elektroniki kwa mpangilio.', 'Tafuta na rekebisha hitilafu kwenye saketi na vifaa vya elektroniki kwa mpangilio. Inafaa kwa wanaojua misingi na wanaotaka kupanua ujuzi wao kwa mazoezi ya vitendo.', 'electronics-practical', 'Intermediate', 'Saa 8 · Wiki 2', 'published', now(), 260, 'technical', 'coming_soon', '["Mbinu ya hatua kwa hatua", "Kutumia vipimo kutafuta hitilafu", "Kutambua vipengele vilivyoharibika", "Kuandika ripoti ya ukarabati"]'::jsonb, '["Mchakato wa troubleshooting", "Kukagua power supply", "Signal tracing", "Hitilafu za kawaida", "Usalama na kumbukumbu"]'::jsonb, '["Rekebisha saketi yenye hitilafu", "Kagua adapter mbovu", "Ripoti ya ukarabati"]'::jsonb, 'CircuitBoard', 'workbench', false),
  ('Arduino for Beginners', 'arduino-for-beginners', 'Programu Arduino kudhibiti LEDs, sensa na motors kwa miradi yako ya kwanza.', 'Programu Arduino kudhibiti LEDs, sensa na motors kwa miradi yako ya kwanza. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'arduino-iot', 'Beginner', 'Saa 12 · Wiki 3', 'published', now(), 270, 'technical', 'available', '["Kutumia Arduino IDE", "Digital na analog I/O", "Kusoma sensa", "Kujenga mradi kamili"]'::jsonb, '["Arduino Uno na IDE", "Digital output na input", "Analog input na PWM", "Serial monitor", "Mradi mdogo"]'::jsonb, '["Taa za barabarani", "Kipima joto", "Kengele ya mlango"]'::jsonb, 'Cpu', 'arduino', true),
  ('ESP32 for Beginners', 'esp32-for-beginners', 'Tumia ESP32 yenye Wi-Fi na Bluetooth kujenga vifaa vya kisasa.', 'Tumia ESP32 yenye Wi-Fi na Bluetooth kujenga vifaa vya kisasa. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'arduino-iot', 'Beginner', 'Saa 12 · Wiki 3', 'published', now(), 280, 'technical', 'under_development', '["Kusanidi ESP32 kwenye Arduino IDE", "Wi-Fi na web server", "Bluetooth ya msingi", "Kusoma sensa na kuonyesha mtandaoni"]'::jsonb, '["ESP32 na pins zake", "Wi-Fi station na access point", "Web server ndogo", "Bluetooth", "Kuokoa nishati"]'::jsonb, '["Washa LED kupitia simu", "Ukurasa wa joto kwenye Wi-Fi", "Swichi ya Bluetooth"]'::jsonb, 'Cpu', 'esp32', false),
  ('Sensors & Actuators Basics', 'sensors-actuators-basics', 'Elewa sensa na actuators zinazotumika kwenye miradi ya automation.', 'Elewa sensa na actuators zinazotumika kwenye miradi ya automation. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'arduino-iot', 'Beginner', 'Saa 8 · Wiki 2', 'published', now(), 290, 'technical', 'coming_soon', '["Kuchagua sensa sahihi", "Kusoma data ya sensa", "Kudhibiti motors na relays", "Kuunganisha kwa usalama"]'::jsonb, '["Aina za sensa", "Ultrasonic, PIR, DHT na LDR", "Motors, servos na relays", "Drivers na power", "Mradi wa automation"]'::jsonb, '["Kipima umbali", "Taa ya kujiwasha (PIR)", "Feni ya kujiendesha kwa joto"]'::jsonb, 'Cpu', 'ultrasonic', false),
  ('Introduction to IoT', 'introduction-to-iot', 'Unganisha vifaa mtandaoni, tuma data kwenye cloud na dhibiti kwa simu.', 'Unganisha vifaa mtandaoni, tuma data kwenye cloud na dhibiti kwa simu. Inafaa kwa wanaojua misingi na wanaotaka kupanua ujuzi wao kwa mazoezi ya vitendo.', 'arduino-iot', 'Intermediate', 'Saa 10 · Wiki 2', 'published', now(), 300, 'technical', 'under_development', '["Kuelewa mfumo wa IoT", "Kutuma data kwenye cloud", "Dashboards", "Usalama wa vifaa vya IoT"]'::jsonb, '["IoT ni nini", "MQTT na HTTP", "Majukwaa ya cloud (ThingSpeak, Blynk)", "Dashboard na alerts", "Usalama wa IoT"]'::jsonb, '["Kituo cha hali ya hewa", "Dashboard ya sensa", "Taarifa kwa simu"]'::jsonb, 'Cpu', 'esp32', false),
  ('Proteus for Beginners', 'proteus-for-beginners', 'Chora na jaribu saketi na microcontrollers kwenye Proteus kabla ya kuzijenga.', 'Chora na jaribu saketi na microcontrollers kwenye Proteus kabla ya kuzijenga. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'design-simulation', 'Beginner', 'Saa 8 · Wiki 2', 'published', now(), 310, 'technical', 'under_development', '["Kuchora schematic", "Kusimulate saketi", "Kusimulate Arduino", "Kutumia virtual instruments"]'::jsonb, '["Kiolesura cha Proteus", "Kuweka components na wiring", "Simulation ya analog", "Arduino kwenye Proteus", "Virtual oscilloscope na meters"]'::jsonb, '["Simulate saketi ya LED", "Arduino na LCD kwenye Proteus", "Pima signal kwa virtual scope"]'::jsonb, 'PenTool', 'breadboardCircuit', false),
  ('LTspice for Beginners', 'ltspice-for-beginners', 'Changanua saketi za analog kwa simulation ya LTspice.', 'Changanua saketi za analog kwa simulation ya LTspice. Inafaa kwa wanaojua misingi na wanaotaka kupanua ujuzi wao kwa mazoezi ya vitendo.', 'design-simulation', 'Intermediate', 'Saa 8 · Wiki 2', 'published', now(), 320, 'technical', 'coming_soon', '["Kuchora saketi LTspice", "Transient na AC analysis", "Kusoma waveforms", "Kulinganisha nadharia na simulation"]'::jsonb, '["Kiolesura cha LTspice", "DC operating point", "Transient analysis", "AC analysis na filters", "Kusoma matokeo"]'::jsonb, '["RC filter", "Voltage divider na load", "Rectifier ya diode"]'::jsonb, 'PenTool', 'oscilloscope', false),
  ('Introduction to PCB Design', 'introduction-to-pcb-design', 'Kutoka schematic hadi PCB: chora bodi yako ya kwanza tayari kutengenezwa.', 'Kutoka schematic hadi PCB: chora bodi yako ya kwanza tayari kutengenezwa. Inafaa kwa wanaojua misingi na wanaotaka kupanua ujuzi wao kwa mazoezi ya vitendo.', 'design-simulation', 'Intermediate', 'Saa 12 · Wiki 3', 'published', now(), 330, 'technical', 'coming_soon', '["Schematic capture", "PCB layout na routing", "Design rules", "Kuandaa Gerber files"]'::jsonb, '["Mchakato wa PCB", "Schematic kwenye KiCad/EasyEDA", "Footprints na layout", "Routing na DRC", "Gerbers na kuagiza"]'::jsonb, '["PCB ya LED blinker", "Bodi ya sensa ndogo", "Andaa faili za kutengeneza"]'::jsonb, 'PenTool', 'esp32', false),
  ('Reading Electronic Circuit Diagrams', 'reading-electronic-circuit-diagrams', 'Soma na elewa michoro ya saketi, alama na datasheets kwa urahisi.', 'Soma na elewa michoro ya saketi, alama na datasheets kwa urahisi. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'design-simulation', 'Beginner', 'Saa 4 · Siku 3', 'published', now(), 340, 'technical', 'coming_soon', '["Kutambua alama za saketi", "Kufuatilia mtiririko wa saketi", "Kusoma datasheets", "Kutoka mchoro hadi breadboard"]'::jsonb, '["Alama za kawaida", "Power na ground", "Kufuatilia signal", "Blocks za saketi", "Datasheets"]'::jsonb, '["Tambua alama 20", "Eleza saketi ya power supply", "Jenga saketi kutoka kwenye mchoro"]'::jsonb, 'PenTool', 'breadboardCircuit', false),
  ('DC Power Supply Basics', 'dc-power-supply-basics', 'Elewa jinsi power supplies zinavyobadilisha AC kuwa DC na jinsi ya kuchagua sahihi.', 'Elewa jinsi power supplies zinavyobadilisha AC kuwa DC na jinsi ya kuchagua sahihi. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'power-energy', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 350, 'technical', 'coming_soon', '["Transformers na rectifiers", "Regulators za voltage", "Kuchagua adapter sahihi", "Usalama wa power"]'::jsonb, '["AC na DC", "Transformer na rectifier", "Filters na regulators (7805, LM317)", "Buck/boost converters", "Kuchagua na kupima power supply"]'::jsonb, '["Jenga 5V regulator", "Pima ripple", "Chagua adapter ya mradi"]'::jsonb, 'Sun', 'potentiometer', false),
  ('Solar Energy Fundamentals', 'solar-energy-fundamentals', 'Misingi ya mifumo ya jua: paneli, charge controller, betri na inverter.', 'Misingi ya mifumo ya jua: paneli, charge controller, betri na inverter. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'power-energy', 'Beginner', 'Saa 8 · Wiki 2', 'published', now(), 360, 'technical', 'coming_soon', '["Sehemu za mfumo wa jua", "Kukadiria mahitaji ya nishati", "Kuchagua paneli na betri", "Usalama wa ufungaji"]'::jsonb, '["Jinsi paneli zinavyofanya kazi", "Charge controllers (PWM/MPPT)", "Betri na inverters", "Kukadiria mzigo", "Ufungaji na matunzo"]'::jsonb, '["Kadiria mahitaji ya nyumba", "Chagua vifaa vya mfumo mdogo", "Mchoro wa mfumo wa jua"]'::jsonb, 'Sun', null, false),
  ('Batteries & Charging Basics', 'batteries-charging-basics', 'Elewa aina za betri, uwezo wake na jinsi ya kuzichaji kwa usalama.', 'Elewa aina za betri, uwezo wake na jinsi ya kuzichaji kwa usalama. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'power-energy', 'Beginner', 'Saa 4 · Siku 3', 'published', now(), 370, 'technical', 'coming_soon', '["Aina za betri", "Kuelewa mAh, Ah na C-rate", "Kuchaji kwa usalama", "Kutunza betri"]'::jsonb, '["Lead-acid, Li-ion na LiFePO4", "Voltage, uwezo na C-rate", "Chargers na BMS", "Series na parallel", "Usalama na matunzo"]'::jsonb, '["Hesabu muda wa betri", "Pima afya ya betri", "Chagua betri ya mradi"]'::jsonb, 'Sun', null, false),
  ('Basic Electrical Safety & Wiring Awareness', 'basic-electrical-safety-wiring-awareness', 'Jua hatari za umeme na misingi ya wiring ya majumbani ili kujilinda na kulinda wengine.', 'Jua hatari za umeme na misingi ya wiring ya majumbani ili kujilinda na kulinda wengine. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'power-energy', 'Beginner', 'Saa 4 · Siku 3', 'published', now(), 380, 'technical', 'coming_soon', '["Kutambua hatari za umeme", "Kuelewa breakers na earthing", "Misingi ya wiring ya nyumba", "Huduma ya kwanza kwa mshtuko"]'::jsonb, '["Umeme na mwili wa binadamu", "Fuses, breakers na RCD", "Earthing", "Misingi ya wiring ya nyumba", "Huduma ya kwanza"]'::jsonb, '["Kagua usalama wa chumba", "Tambua sehemu za consumer unit", "Mazoezi ya huduma ya kwanza"]'::jsonb, 'Sun', null, false),
  ('Wi-Fi & Router Configuration', 'wifi-router-configuration', 'Sanidi router na Wi-Fi ya nyumbani au ofisini kwa usalama na kasi nzuri.', 'Sanidi router na Wi-Fi ya nyumbani au ofisini kwa usalama na kasi nzuri. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'networking-telecom', 'Beginner', 'Saa 4 · Siku 3', 'published', now(), 390, 'technical', 'coming_soon', '["Kuingia kwenye router", "Kusanidi SSID na nenosiri", "Usalama wa Wi-Fi", "Kutatua matatizo ya mtandao"]'::jsonb, '["Router, modem na access point", "Settings za msingi", "WPA2/WPA3 na guest network", "Coverage na channels", "Troubleshooting"]'::jsonb, '["Sanidi router mpya", "Tengeneza guest network", "Boresha coverage"]'::jsonb, 'Network', 'router', false),
  ('Basic LAN Networking', 'basic-lan-networking', 'Jenga mtandao mdogo wa ofisi: kebo, switch, IP addresses na kushiriki faili.', 'Jenga mtandao mdogo wa ofisi: kebo, switch, IP addresses na kushiriki faili. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'networking-telecom', 'Beginner', 'Saa 8 · Wiki 2', 'published', now(), 400, 'technical', 'coming_soon', '["Kutengeneza kebo za Ethernet", "IP addressing ya msingi", "Kutumia switch", "Kushiriki faili na printer"]'::jsonb, '["Vifaa vya LAN", "Kebo za Cat6 na crimping", "IP, subnet na DHCP", "Switches", "File na printer sharing"]'::jsonb, '["Crimp kebo ya Ethernet", "Unganisha kompyuta 3", "Shiriki printer"]'::jsonb, 'Network', 'cable', false),
  ('Computer Networking Fundamentals', 'computer-networking-fundamentals', 'Elewa jinsi mitandao inavyofanya kazi: OSI, TCP/IP, routing na huduma za mtandao.', 'Elewa jinsi mitandao inavyofanya kazi: OSI, TCP/IP, routing na huduma za mtandao. Inafaa kwa wanaojua misingi na wanaotaka kupanua ujuzi wao kwa mazoezi ya vitendo.', 'networking-telecom', 'Intermediate', 'Saa 12 · Wiki 3', 'published', now(), 410, 'technical', 'coming_soon', '["Kuelewa OSI na TCP/IP", "Subnetting", "Routing ya msingi", "DNS, DHCP na huduma nyingine"]'::jsonb, '["Mifano ya OSI na TCP/IP", "IPv4 na subnetting", "Switching na VLANs", "Routing", "DNS, DHCP na NAT"]'::jsonb, '["Mazoezi ya subnetting", "Mtandao kwenye Packet Tracer", "Tatua tatizo la DNS"]'::jsonb, 'Network', 'rack', false),
  ('Introduction to Fiber Optics', 'introduction-to-fiber-optics', 'Misingi ya fiber optics: jinsi mwanga unavyobeba data, kebo, connectors na vipimo.', 'Misingi ya fiber optics: jinsi mwanga unavyobeba data, kebo, connectors na vipimo. Kozi hii ni fupi na ya vitendo, imeandaliwa kwa wanaoanza na inakupa ujuzi unaoweza kuutumia mara moja kwenye masomo, kazi au biashara.', 'networking-telecom', 'Beginner', 'Saa 6 · Wiki 1', 'published', now(), 420, 'technical', 'coming_soon', '["Kuelewa jinsi fiber inavyofanya kazi", "Aina za kebo na connectors", "Splicing ya msingi", "Vipimo vya fiber"]'::jsonb, '["Kanuni za fiber optics", "Single-mode na multi-mode", "Connectors na patch panels", "Splicing", "Power meter na OTDR"]'::jsonb, '["Tambua connectors", "Safisha na kagua connector", "Hesabu loss ya link"]'::jsonb, 'Network', 'cable', false)
on conflict (slug) do nothing;

-- 12. Seed: the 10 core services ---------------------------------------------------
insert into public.services (title, slug, summary, description, status, published_at, sort_order,
  availability, offerings, icon, photo_key) values
  ('Electronics Design & Simulation', 'electronics-design-simulation', 'Usanifu wa saketi za elektroniki na simulation kabla ya kujenga.', 'Tunasanifu saketi kulingana na mahitaji yako na kuzijaribu kwa simulation (Proteus, LTspice) ili kupunguza gharama na makosa kabla ya utengenezaji.', 'published', now(), 10, 'available', '["Circuit design kwa mahitaji yako", "Simulation kwa Proteus na LTspice", "Uchambuzi wa saketi zilizopo", "Uchaguzi wa vipengele (component selection)", "Michoro na nyaraka za kiufundi"]'::jsonb, 'PenTool', 'breadboardCircuit'),
  ('PCB Design & Fabrication', 'pcb-design-fabrication', 'Kutoka schematic hadi PCB iliyotengenezwa na kuungwa.', 'Tunachora PCB za kitaalamu, tunaandaa faili za utengenezaji na kuratibu fabrication pamoja na assembly kupitia washirika wetu.', 'published', now(), 20, 'by_consultation', '["Schematic capture", "PCB layout na routing", "Design review na DRC", "Gerber na BOM", "Uratibu wa fabrication", "PCB assembly na majaribio"]'::jsonb, 'Microchip', 'esp32'),
  ('Electronics Repair & Troubleshooting', 'electronics-repair-troubleshooting', 'Utatuzi wa hitilafu na ukarabati wa vifaa vya elektroniki.', 'Tunatafuta na kurekebisha hitilafu kwenye vifaa na bodi za elektroniki kwa vipimo sahihi na ripoti ya kazi iliyofanyika.', 'published', now(), 30, 'available', '["Ukarabati wa bodi za elektroniki", "Power supplies na adapters", "Soldering na rework", "Upimaji wa vipengele", "Matengenezo ya kinga (maintenance)", "Ripoti ya ukarabati"]'::jsonb, 'Wrench', 'solderingStation'),
  ('Electronics Components & Equipment Sourcing', 'components-equipment-sourcing', 'Upatikanaji wa vipengele, moduli na vifaa vya kiufundi.', 'Tunakutafutia na kukuletea vipengele vya elektroniki, moduli, zana na vifaa vya mtandao kutoka kwa wasambazaji wanaoaminika, ikiwemo oda maalum.', 'published', now(), 40, 'available', '["Vipengele vya elektroniki", "Arduino, ESP32, Raspberry Pi na sensa", "Zana na vifaa vya vipimo", "Vifaa vya networking", "Kits za mafunzo (STEM)", "Oda maalum na bulk"]'::jsonb, 'PackageSearch', 'componentsKit'),
  ('Engineering Project Development', 'engineering-project-development', 'Kugeuza wazo kuwa prototype inayofanya kazi.', 'Tunashirikiana nawe kuanzia wazo, usanifu, prototype hadi majaribio — kwa wanafunzi, wabunifu na biashara.', 'published', now(), 50, 'by_consultation', '["Ushauri wa wazo la mradi", "Usanifu wa mfumo", "Prototype development", "Firmware na embedded programming", "IoT na automation", "Majaribio na nyaraka za mradi"]'::jsonb, 'Lightbulb', 'workbench'),
  ('Computer & Software Support', 'computer-software-support', 'Msaada wa kompyuta, programu na matengenezo.', 'Tunasaidia kusakinisha, kusanidi na kutunza kompyuta na programu kwa watu binafsi, ofisi na taasisi.', 'published', now(), 60, 'available', '["Kusakinisha Windows/Linux", "Kusakinisha na kusanidi programu", "Kuondoa virusi na usalama", "Backup na kurejesha data", "Kuboresha kasi ya kompyuta", "Msaada wa kiufundi"]'::jsonb, 'Laptop', null),
  ('Networking & Wi-Fi Solutions', 'networking-wifi-solutions', 'Mitandao ya Wi-Fi na LAN kwa nyumba, ofisi na taasisi.', 'Tunasanifu, kufunga na kusanidi mitandao ya waya na Wi-Fi yenye usalama, coverage nzuri na uwezo wa kukua.', 'published', now(), 70, 'by_consultation', '["Usanifu wa mtandao", "Ufungaji wa Wi-Fi na access points", "Structured cabling (LAN)", "Kusanidi routers na switches", "Usalama wa mtandao", "Troubleshooting na matengenezo"]'::jsonb, 'Wifi', 'router'),
  ('Graphic Design & Digital Content Creation', 'graphic-design-digital-content', 'Ubunifu wa michoro na maudhui ya kidijitali.', 'Tunabuni utambulisho wa chapa na maudhui ya kuvutia kwa mitandao ya kijamii, matangazo na nyaraka.', 'published', now(), 80, 'available', '["Logo na brand identity", "Posters, flyers na banners", "Posts za mitandao ya kijamii", "Video fupi na motion", "Presentations za kitaalamu", "Nyaraka na brochures"]'::jsonb, 'Palette', null),
  ('Website Design & Development', 'website-design-development', 'Tovuti za kisasa kwa biashara, taasisi na watu binafsi.', 'Tunasanifu na kujenga tovuti zinazofanya kazi vizuri kwenye simu na kompyuta, pamoja na hosting na matengenezo.', 'published', now(), 90, 'by_consultation', '["Tovuti za biashara", "Portfolio na tovuti binafsi", "Online shop", "Mifumo ya wavuti (web apps)", "Domain na hosting", "Matengenezo na maboresho"]'::jsonb, 'Globe', null),
  ('Technology Training & Digital Skills', 'technology-training-digital-skills', 'Mafunzo ya teknolojia kwa vikundi, shule na taasisi.', 'Tunaandaa mafunzo maalum ya ana kwa ana au mtandaoni kwa timu, shule na taasisi — kozi zetu za Academy zinapatikana kwa mtu mmoja mmoja.', 'published', now(), 100, 'available', '["Mafunzo kwa makampuni na taasisi", "Workshops za shule na vyuo", "Bootcamps za elektroniki na IoT", "Digital skills kwa wafanyakazi", "Mafunzo ya mtandaoni", "Vyeti vya ushiriki"]'::jsonb, 'GraduationCap', 'students')
on conflict (slug) do nothing;

notify pgrst, 'reload schema';
