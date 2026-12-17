-- ============================================================================
-- SwiftTech Tz — Teachers for student teams (groups)
--
--   * An admin assigns staff members to a team (hub_interests) as its
--     teachers. Only staff or admins can be assigned; taking away someone's
--     staff role removes them from every team automatically.
--   * Team meetings are now staff-only: students can no longer schedule them.
--     (Team updates / announcements were already staff-only.)
--   * A team member can send a private message to a teacher of the team, and
--     the teacher can reply or start a conversation with a member. It uses the
--     same private conversations as courses (course_threads / course_messages):
--     only the two people in a conversation can read it.
--
-- Needs 20261213000001_classroom.sql first. Idempotent: safe to run again.
-- ============================================================================

-- 1. Team teachers -----------------------------------------------------------
create table if not exists public.team_teachers (
  interest_id uuid not null references public.hub_interests (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null default 'instructor' check (role in ('lead', 'instructor', 'assistant')),
  added_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  primary key (interest_id, user_id)
);
create index if not exists team_teachers_user_idx on public.team_teachers (user_id);

drop trigger if exists team_teachers_check on public.team_teachers;
create trigger team_teachers_check
  before insert or update on public.team_teachers
  for each row execute function public.course_instructors_check();

-- Removing the staff/admin role removes course AND team teaching posts.
create or replace function public.course_instructors_role_removed()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if old.role in ('staff', 'admin') and not exists (
    select 1 from public.user_roles r
    where r.user_id = old.user_id and r.role in ('staff', 'admin') and r.id <> old.id
  ) then
    delete from public.course_instructors where user_id = old.user_id;
    delete from public.team_teachers where user_id = old.user_id;
  end if;
  return old;
end;
$$;

create or replace function public.is_team_teacher(p_interest_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select p.is_active from public.profiles p where p.id = auth.uid()), false)
  and (
    public.is_admin(auth.uid())
    or exists (
      select 1 from public.team_teachers tt
      where tt.interest_id = p_interest_id and tt.user_id = auth.uid()
    )
  );
$$;

revoke execute on function public.is_team_teacher(uuid) from public;
grant execute on function public.is_team_teacher(uuid) to anon, authenticated, service_role;

alter table public.team_teachers enable row level security;
grant select, insert, update, delete on public.team_teachers to authenticated;
grant all on public.team_teachers to service_role;

drop policy if exists "team_teachers_read" on public.team_teachers;
create policy "team_teachers_read" on public.team_teachers
  for select to authenticated
  using (user_id = auth.uid() or public.is_active_admin());

drop policy if exists "team_teachers_admin" on public.team_teachers;
create policy "team_teachers_admin" on public.team_teachers
  for all to authenticated
  using (public.is_active_admin()) with check (public.is_active_admin());

-- Public list of a team's teachers (name, photo, role only).
create or replace function public.team_teacher_list(p_interest_id uuid)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', tt.user_id,
      'role', tt.role,
      'full_name', coalesce(nullif(btrim(p.full_name), ''), 'SwiftTech Tz'),
      'avatar_url', p.avatar_url
    ) order by case tt.role when 'lead' then 0 when 'instructor' then 1 else 2 end, tt.created_at), '[]'::jsonb)
  from public.team_teachers tt
  join public.profiles p on p.id = tt.user_id
  where tt.interest_id = p_interest_id and p.is_active;
$$;

revoke execute on function public.team_teacher_list(uuid) from public;
grant execute on function public.team_teacher_list(uuid) to anon, authenticated, service_role;

-- 2. Meetings: staff only ------------------------------------------------------
drop policy if exists "team_meetings_insert" on public.team_meetings;
create policy "team_meetings_insert"
  on public.team_meetings for insert to authenticated
  with check (
    created_by = auth.uid()
    and status = 'scheduled'
    and ends_at > now()
    and (public.is_content_manager() or public.is_team_teacher(interest_id))
  );

drop policy if exists "team_meetings_update" on public.team_meetings;
create policy "team_meetings_update"
  on public.team_meetings for update to authenticated
  using (public.is_content_manager() or public.is_team_teacher(interest_id))
  with check (public.is_content_manager() or public.is_team_teacher(interest_id));

drop policy if exists "team_meetings_delete" on public.team_meetings;
create policy "team_meetings_delete"
  on public.team_meetings for delete to authenticated
  using (public.is_content_manager() or public.is_team_teacher(interest_id));

-- 3. Private conversations inside a team ---------------------------------------
alter table public.course_threads
  add column if not exists interest_id uuid references public.hub_interests (id) on delete cascade;
alter table public.course_threads alter column course_id drop not null;

alter table public.course_threads drop constraint if exists course_threads_one_place;
alter table public.course_threads add constraint course_threads_one_place
  check ((course_id is null) <> (interest_id is null));

create unique index if not exists course_threads_team_unique
  on public.course_threads (interest_id, student_id, teacher_id)
  where interest_id is not null;

-- Can the signed-in user still write here? (course or team)
create or replace function public.can_write_thread(p_thread_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.course_threads t
    join public.profiles me on me.id = auth.uid() and me.is_active
    where t.id = p_thread_id
      and auth.uid() in (t.student_id, t.teacher_id)
      and (
        (t.course_id is not null
          and exists (select 1 from public.course_instructors i
                      where i.course_id = t.course_id and i.user_id = t.teacher_id)
          and exists (select 1 from public.course_enrollments e
                      where e.course_id = t.course_id and e.user_id = t.student_id
                        and e.status in ('active', 'completed')))
        or
        (t.interest_id is not null
          and exists (select 1 from public.team_teachers tt
                      where tt.interest_id = t.interest_id and tt.user_id = t.teacher_id)
          and exists (select 1 from public.student_interests s
                      where s.interest_id = t.interest_id and s.user_id = t.student_id))
      )
  );
$$;

-- Open (or find) a conversation in a team. A member passes a teacher of the
-- team; a teacher passes a member. Returns the conversation id.
create or replace function public.open_team_thread(p_interest_id uuid, p_other uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_me uuid := auth.uid();
  v_student uuid;
  v_teacher uuid;
  v_id uuid;
begin
  if v_me is null then
    raise exception 'Sign in first';
  end if;
  if not coalesce((select is_active from public.profiles where id = v_me), false) then
    raise exception 'Your account is not active';
  end if;
  if v_me = p_other then
    raise exception 'You cannot message yourself';
  end if;

  if exists (select 1 from public.team_teachers where interest_id = p_interest_id and user_id = p_other)
     and exists (select 1 from public.student_interests where interest_id = p_interest_id and user_id = v_me) then
    v_student := v_me;
    v_teacher := p_other;
  elsif exists (select 1 from public.team_teachers where interest_id = p_interest_id and user_id = v_me)
     and exists (select 1 from public.student_interests where interest_id = p_interest_id and user_id = p_other) then
    v_student := p_other;
    v_teacher := v_me;
  else
    raise exception 'Messages in a team are only between its members and its teachers';
  end if;

  select id into v_id from public.course_threads
  where interest_id = p_interest_id and student_id = v_student and teacher_id = v_teacher;
  if v_id is null then
    insert into public.course_threads (interest_id, student_id, teacher_id)
    values (p_interest_id, v_student, v_teacher)
    on conflict do nothing
    returning id into v_id;
    if v_id is null then
      select id into v_id from public.course_threads
      where interest_id = p_interest_id and student_id = v_student and teacher_id = v_teacher;
    end if;
  end if;
  return v_id;
end;
$$;

-- Conversation list now covers courses and teams.
create or replace function public.my_course_threads()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(jsonb_agg(x order by x.sort_at desc), '[]'::jsonb)
  from (
    select
      t.id,
      t.course_id,
      t.interest_id,
      case when t.course_id is not null then 'course' else 'team' end as place,
      coalesce(c.slug, h.slug) as course_slug,
      coalesce(c.title, h.name) as course_title,
      c.title_en as course_title_en,
      case when t.student_id = auth.uid() then 'student' else 'teacher' end as my_side,
      case when t.student_id = auth.uid() then t.teacher_id else t.student_id end as other_id,
      coalesce(nullif(btrim(o.full_name), ''), 'SwiftTech Tz') as other_name,
      o.avatar_url as other_avatar,
      t.last_message_at,
      t.last_message_preview,
      t.last_sender_id,
      coalesce(t.last_message_at, t.created_at) as sort_at,
      public.can_write_thread(t.id) as can_write,
      (select count(*) from public.course_messages m
       where m.thread_id = t.id and m.sender_id <> auth.uid()
         and m.created_at > coalesce(
           case when t.student_id = auth.uid() then t.student_read_at else t.teacher_read_at end,
           '-infinity'::timestamptz)) as unread
    from public.course_threads t
    left join public.courses c on c.id = t.course_id
    left join public.hub_interests h on h.id = t.interest_id
    left join public.profiles o
      on o.id = case when t.student_id = auth.uid() then t.teacher_id else t.student_id end
    where auth.uid() in (t.student_id, t.teacher_id)
  ) x;
$$;

-- Teams the signed-in user teaches.
create or replace function public.my_teaching_teams()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'interest_id', h.id,
      'slug', h.slug,
      'name', h.name,
      'role', tt.role,
      'members', (select count(*) from public.student_interests s where s.interest_id = h.id),
      'next_meeting', (select min(m.starts_at) from public.team_meetings m
                       where m.interest_id = h.id and m.status = 'scheduled' and m.ends_at > now()),
      'unread', (select count(*) from public.course_threads t
                 join public.course_messages msg on msg.thread_id = t.id
                 where t.interest_id = h.id and t.teacher_id = auth.uid()
                   and msg.sender_id <> auth.uid()
                   and msg.created_at > coalesce(t.teacher_read_at, '-infinity'::timestamptz))
    ) order by h.sort_order, h.name), '[]'::jsonb)
  from public.team_teachers tt
  join public.hub_interests h on h.id = tt.interest_id
  where tt.user_id = auth.uid();
$$;

revoke execute on function public.open_team_thread(uuid, uuid) from public, anon;
revoke execute on function public.my_teaching_teams() from public, anon;
grant execute on function public.open_team_thread(uuid, uuid) to authenticated, service_role;
grant execute on function public.my_teaching_teams() to authenticated, service_role;

notify pgrst, 'reload schema';
