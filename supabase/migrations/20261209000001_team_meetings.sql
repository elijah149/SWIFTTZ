-- ============================================================================
-- SwiftTech Tz — Team meetings (Google Meet)
--   Any member of a team (or admin/staff) schedules a meeting with a fixed
--   start and end time and a Google Meet link. Members see it on the team
--   page; the join button works only around the meeting window. The person
--   who scheduled it, or admin/staff, can change or cancel it.
-- Idempotent: safe to run more than once.
-- ============================================================================

create table if not exists public.team_meetings (
  id uuid primary key default gen_random_uuid(),
  interest_id uuid not null references public.hub_interests (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 3 and 120),
  description text check (description is null or char_length(description) <= 1000),
  meet_url text not null check (meet_url ~* '^https://meet\.google\.com/[a-z0-9-]+(\?.*)?$'),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled', 'cancelled')),
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint team_meetings_window check (
    ends_at > starts_at and ends_at - starts_at <= interval '8 hours'
  )
);

create index if not exists team_meetings_team_idx on public.team_meetings (interest_id, starts_at);

drop trigger if exists team_meetings_touch on public.team_meetings;
create trigger team_meetings_touch
  before update on public.team_meetings
  for each row execute function public.team_updates_touch();

-- Organiser name for display, without exposing anything else from profiles.
create or replace view public.team_meeting_feed
with (security_invoker = false)
as
select
  m.*,
  coalesce(nullif(btrim(p.full_name), ''), 'SwiftTech Tz') as organizer_name,
  p.avatar_url as organizer_avatar
from public.team_meetings m
left join public.profiles p on p.id = m.created_by
where public.is_team_member(m.interest_id) or public.is_content_manager();

revoke all on public.team_meeting_feed from public, anon;
grant select on public.team_meeting_feed to authenticated;

alter table public.team_meetings enable row level security;

grant select, insert, update, delete on public.team_meetings to authenticated;

drop policy if exists "team_meetings_read" on public.team_meetings;
create policy "team_meetings_read"
  on public.team_meetings for select to authenticated
  using (public.is_team_member(interest_id) or public.is_content_manager());

drop policy if exists "team_meetings_insert" on public.team_meetings;
create policy "team_meetings_insert"
  on public.team_meetings for insert to authenticated
  with check (
    created_by = auth.uid()
    and status = 'scheduled'
    and ends_at > now()
    and (public.is_team_member(interest_id) or public.is_content_manager())
  );

drop policy if exists "team_meetings_update" on public.team_meetings;
create policy "team_meetings_update"
  on public.team_meetings for update to authenticated
  using (created_by = auth.uid() or public.is_content_manager())
  with check (
    (created_by = auth.uid() or public.is_content_manager())
    and (public.is_team_member(interest_id) or public.is_content_manager())
  );

drop policy if exists "team_meetings_delete" on public.team_meetings;
create policy "team_meetings_delete"
  on public.team_meetings for delete to authenticated
  using (created_by = auth.uid() or public.is_content_manager());

notify pgrst, 'reload schema';
