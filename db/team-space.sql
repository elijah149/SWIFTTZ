-- ============================================================================
-- SwiftTech Tz — Team space
--   Every team (hub_interests) gets a page where its members see what is
--   happening: team projects and discussions (hub_posts, already there) plus
--   updates posted by admin/staff:
--     tangazo    = announcement
--     tukio      = event (meeting, workshop, session) with a date
--     fursa      = opportunity (competition, internship, call) with a deadline
--     rasilimali = resource (link, guide, file)
--   Members of a team read its updates; admin/staff write them.
-- Idempotent: safe to run more than once.
-- ============================================================================

create table if not exists public.team_updates (
  id uuid primary key default gen_random_uuid(),
  interest_id uuid not null references public.hub_interests (id) on delete cascade,
  kind text not null default 'tangazo'
    check (kind in ('tangazo', 'tukio', 'fursa', 'rasilimali')),
  title text not null check (char_length(btrim(title)) between 3 and 160),
  body text not null check (char_length(btrim(body)) between 1 and 4000),
  title_en text check (title_en is null or char_length(title_en) <= 160),
  body_en text check (body_en is null or char_length(body_en) <= 4000),
  event_at timestamptz,
  location text check (location is null or char_length(location) <= 160),
  link_url text check (link_url is null or link_url ~* '^https?://'),
  is_pinned boolean not null default false,
  is_published boolean not null default true,
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists team_updates_team_idx
  on public.team_updates (interest_id, is_pinned desc, created_at desc);
create index if not exists team_updates_event_idx
  on public.team_updates (interest_id, event_at)
  where event_at is not null;

-- Is the signed-in user in this team (main team or an extra team)?
create or replace function public.is_team_member(_interest_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.student_interests s
    where s.interest_id = _interest_id and s.user_id = auth.uid()
  )
$$;

revoke execute on function public.is_team_member(uuid) from public, anon;
grant execute on function public.is_team_member(uuid) to authenticated, service_role;

create or replace function public.team_updates_touch()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists team_updates_touch on public.team_updates;
create trigger team_updates_touch
  before update on public.team_updates
  for each row execute function public.team_updates_touch();

alter table public.team_updates enable row level security;

grant select on public.team_updates to authenticated;
grant insert, update, delete on public.team_updates to authenticated;

drop policy if exists "team_updates_read" on public.team_updates;
create policy "team_updates_read"
  on public.team_updates for select to authenticated
  using (
    (is_published and public.is_team_member(interest_id))
    or public.is_content_manager()
  );

drop policy if exists "team_updates_manager_insert" on public.team_updates;
create policy "team_updates_manager_insert"
  on public.team_updates for insert to authenticated
  with check (public.is_content_manager());

drop policy if exists "team_updates_manager_update" on public.team_updates;
create policy "team_updates_manager_update"
  on public.team_updates for update to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "team_updates_manager_delete" on public.team_updates;
create policy "team_updates_manager_delete"
  on public.team_updates for delete to authenticated
  using (public.is_content_manager());

-- A pinned welcome note for every team, so a new member never lands on an
-- empty page. Added once per team; admins can edit or delete it.
insert into public.team_updates (interest_id, kind, title, body, title_en, body_en, is_pinned, created_by)
select
  i.id,
  'tangazo',
  'Karibu kwenye timu yako!',
  'Hapa utaona matangazo, matukio, fursa na rasilimali za timu yako, pamoja na miradi na majadiliano ya wanachama. '
    || 'Anza kwa kujitambulisha kwenye Majadiliano au jiunge na mradi unaoendelea.',
  'Welcome to your team!',
  'This is where you will find your team''s announcements, events, opportunities and resources, plus members'' projects and discussions. '
    || 'Start by introducing yourself in Discussions or join a project that is under way.',
  true,
  null
from public.hub_interests i
where not exists (
  select 1 from public.team_updates u
  where u.interest_id = i.id and u.created_by is null and u.is_pinned and u.kind = 'tangazo'
);

notify pgrst, 'reload schema';
