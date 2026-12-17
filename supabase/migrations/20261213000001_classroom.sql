-- ============================================================================
-- SwiftTech Tz — Course classroom: teachers, announcements, meetings and
-- private student ↔ teacher messages.
--
--   * An admin assigns one or more staff members to a course as its teachers.
--     Only users who hold the staff (or admin) role can be assigned, and an
--     assignment is removed automatically when that role is taken away.
--   * A course's teachers (and admins) post announcements and schedule live
--     meetings (Google Meet, Zoom, Teams or Jitsi). Enrolled students see them.
--   * An enrolled student can open a private conversation with a teacher of
--     that course, and a teacher can open one with an enrolled student. Only
--     the two people in a conversation can read it: not other students, not
--     other staff and not admins.
--
-- Idempotent: safe to run more than once.
-- ============================================================================

-- 1. Teachers -----------------------------------------------------------------
create table if not exists public.course_instructors (
  course_id uuid not null references public.courses (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null default 'instructor' check (role in ('lead', 'instructor', 'assistant')),
  added_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  primary key (course_id, user_id)
);
create index if not exists course_instructors_user_idx on public.course_instructors (user_id);

-- Only staff or admins can teach.
create or replace function public.course_instructors_check()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not (
    public.has_role(new.user_id, 'staff'::public.user_role)
    or public.has_role(new.user_id, 'admin'::public.user_role)
  ) then
    raise exception 'Only staff members can be assigned as course teachers';
  end if;
  return new;
end;
$$;

drop trigger if exists course_instructors_check on public.course_instructors;
create trigger course_instructors_check
  before insert or update on public.course_instructors
  for each row execute function public.course_instructors_check();

-- Taking away someone's staff/admin role also removes their teaching posts.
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
  end if;
  return old;
end;
$$;

drop trigger if exists course_instructors_role_removed on public.user_roles;
create trigger course_instructors_role_removed
  after delete on public.user_roles
  for each row execute function public.course_instructors_role_removed();

-- Is the signed-in user a teacher of this course (or an active admin)?
create or replace function public.is_course_teacher(p_course_id uuid)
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
      select 1 from public.course_instructors i
      where i.course_id = p_course_id and i.user_id = auth.uid()
    )
  );
$$;

revoke execute on function public.is_course_teacher(uuid) from public;
grant execute on function public.is_course_teacher(uuid) to anon, authenticated, service_role;

-- Can the signed-in user see this course's classroom?
create or replace function public.in_course_class(p_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_course_teacher(p_course_id) or public.is_enrolled(p_course_id);
$$;

revoke execute on function public.in_course_class(uuid) from public;
grant execute on function public.in_course_class(uuid) to anon, authenticated, service_role;

alter table public.course_instructors enable row level security;
grant select, insert, update, delete on public.course_instructors to authenticated;
grant all on public.course_instructors to service_role;

drop policy if exists "course_instructors_read" on public.course_instructors;
create policy "course_instructors_read" on public.course_instructors
  for select to authenticated
  using (user_id = auth.uid() or public.is_active_admin());

drop policy if exists "course_instructors_admin" on public.course_instructors;
create policy "course_instructors_admin" on public.course_instructors
  for all to authenticated
  using (public.is_active_admin()) with check (public.is_active_admin());

-- Public list of a course's teachers (name, photo, role only).
create or replace function public.course_teachers(p_course_id uuid)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', i.user_id,
      'role', i.role,
      'full_name', coalesce(nullif(btrim(p.full_name), ''), 'SwiftTech Tz'),
      'avatar_url', p.avatar_url
    ) order by case i.role when 'lead' then 0 when 'instructor' then 1 else 2 end, i.created_at), '[]'::jsonb)
  from public.course_instructors i
  join public.profiles p on p.id = i.user_id
  where i.course_id = p_course_id and p.is_active;
$$;

revoke execute on function public.course_teachers(uuid) from public;
grant execute on function public.course_teachers(uuid) to anon, authenticated, service_role;

-- Staff and admins an admin can pick from when assigning teachers.
create or replace function public.staff_directory()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_active_admin() then
    raise exception 'Only admins can see the staff list';
  end if;
  return (
    select coalesce(jsonb_agg(jsonb_build_object(
        'user_id', p.id,
        'full_name', coalesce(nullif(btrim(p.full_name), ''), p.email, 'SwiftTech Tz'),
        'email', p.email,
        'avatar_url', p.avatar_url,
        'is_admin', public.is_admin(p.id)
      ) order by p.full_name), '[]'::jsonb)
    from public.profiles p
    where p.is_active
      and exists (select 1 from public.user_roles r where r.user_id = p.id and r.role in ('staff', 'admin'))
  );
end;
$$;

-- 2. Announcements ------------------------------------------------------------
create table if not exists public.course_announcements (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 3 and 140),
  body text not null check (char_length(btrim(body)) between 1 and 4000),
  pinned boolean not null default false,
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists course_announcements_course_idx
  on public.course_announcements (course_id, pinned desc, created_at desc);

drop trigger if exists course_announcements_touch on public.course_announcements;
create trigger course_announcements_touch
  before update on public.course_announcements
  for each row execute function public.touch_updated_at();

alter table public.course_announcements enable row level security;
grant select, insert, update, delete on public.course_announcements to authenticated;
grant all on public.course_announcements to service_role;

drop policy if exists "course_announcements_read" on public.course_announcements;
create policy "course_announcements_read" on public.course_announcements
  for select to authenticated
  using (public.in_course_class(course_id));

drop policy if exists "course_announcements_insert" on public.course_announcements;
create policy "course_announcements_insert" on public.course_announcements
  for insert to authenticated
  with check (created_by = auth.uid() and public.is_course_teacher(course_id));

drop policy if exists "course_announcements_update" on public.course_announcements;
create policy "course_announcements_update" on public.course_announcements
  for update to authenticated
  using (public.is_course_teacher(course_id)) with check (public.is_course_teacher(course_id));

drop policy if exists "course_announcements_delete" on public.course_announcements;
create policy "course_announcements_delete" on public.course_announcements
  for delete to authenticated
  using (public.is_course_teacher(course_id));

-- 3. Meetings -----------------------------------------------------------------
create table if not exists public.course_meetings (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 3 and 120),
  description text check (description is null or char_length(description) <= 1000),
  meet_url text not null check (
    meet_url ~* '^https://(meet\.google\.com|([a-z0-9-]+\.)?zoom\.us|teams\.microsoft\.com|teams\.live\.com|meet\.jit\.si)/'
  ),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled', 'cancelled')),
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint course_meetings_window check (ends_at > starts_at and ends_at - starts_at <= interval '8 hours')
);
create index if not exists course_meetings_course_idx on public.course_meetings (course_id, starts_at);

drop trigger if exists course_meetings_touch on public.course_meetings;
create trigger course_meetings_touch
  before update on public.course_meetings
  for each row execute function public.touch_updated_at();

alter table public.course_meetings enable row level security;
grant select, insert, update, delete on public.course_meetings to authenticated;
grant all on public.course_meetings to service_role;

drop policy if exists "course_meetings_read" on public.course_meetings;
create policy "course_meetings_read" on public.course_meetings
  for select to authenticated
  using (public.in_course_class(course_id));

drop policy if exists "course_meetings_insert" on public.course_meetings;
create policy "course_meetings_insert" on public.course_meetings
  for insert to authenticated
  with check (
    created_by = auth.uid() and status = 'scheduled' and ends_at > now()
    and public.is_course_teacher(course_id)
  );

drop policy if exists "course_meetings_update" on public.course_meetings;
create policy "course_meetings_update" on public.course_meetings
  for update to authenticated
  using (public.is_course_teacher(course_id)) with check (public.is_course_teacher(course_id));

drop policy if exists "course_meetings_delete" on public.course_meetings;
create policy "course_meetings_delete" on public.course_meetings
  for delete to authenticated
  using (public.is_course_teacher(course_id));

-- 4. Private conversations ----------------------------------------------------
create table if not exists public.course_threads (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  student_id uuid not null references auth.users (id) on delete cascade,
  teacher_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  last_message_at timestamptz,
  last_message_preview text,
  last_sender_id uuid,
  student_read_at timestamptz,
  teacher_read_at timestamptz,
  unique (course_id, student_id, teacher_id),
  check (student_id <> teacher_id)
);
create index if not exists course_threads_student_idx on public.course_threads (student_id, last_message_at desc);
create index if not exists course_threads_teacher_idx on public.course_threads (teacher_id, last_message_at desc);

create table if not exists public.course_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.course_threads (id) on delete cascade,
  sender_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists course_messages_thread_idx on public.course_messages (thread_id, created_at);

create or replace function public.is_thread_member(p_thread_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.course_threads t
    where t.id = p_thread_id and auth.uid() in (t.student_id, t.teacher_id)
  );
$$;

revoke execute on function public.is_thread_member(uuid) from public;
grant execute on function public.is_thread_member(uuid) to authenticated, service_role;

-- Can the signed-in user still write in this conversation? The student must
-- still be enrolled and the teacher must still teach the course.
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
      and exists (select 1 from public.course_instructors i
                  where i.course_id = t.course_id and i.user_id = t.teacher_id)
      and exists (select 1 from public.course_enrollments e
                  where e.course_id = t.course_id and e.user_id = t.student_id
                    and e.status in ('active', 'completed'))
  );
$$;

revoke execute on function public.can_write_thread(uuid) from public;
grant execute on function public.can_write_thread(uuid) to authenticated, service_role;

alter table public.course_threads enable row level security;
alter table public.course_messages enable row level security;
grant select on public.course_threads to authenticated;
grant select, insert on public.course_messages to authenticated;
grant all on public.course_threads, public.course_messages to service_role;

-- Only the two people in a conversation can see it. Admins included: no.
drop policy if exists "course_threads_read" on public.course_threads;
create policy "course_threads_read" on public.course_threads
  for select to authenticated
  using (auth.uid() in (student_id, teacher_id));

drop policy if exists "course_messages_read" on public.course_messages;
create policy "course_messages_read" on public.course_messages
  for select to authenticated
  using (public.is_thread_member(thread_id));

drop policy if exists "course_messages_send" on public.course_messages;
create policy "course_messages_send" on public.course_messages
  for insert to authenticated
  with check (sender_id = auth.uid() and public.can_write_thread(thread_id));

-- After a message: update the conversation summary, mark it read for the
-- sender, and stop floods (at most 20 messages a minute per person).
create or replace function public.course_messages_after()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select count(*) from public.course_messages
      where sender_id = new.sender_id and created_at > now() - interval '1 minute') > 20 then
    raise exception 'Too many messages. Wait a moment and try again.';
  end if;
  update public.course_threads t
  set last_message_at = new.created_at,
      last_message_preview = left(regexp_replace(new.body, '\s+', ' ', 'g'), 140),
      last_sender_id = new.sender_id,
      student_read_at = case when new.sender_id = t.student_id then new.created_at else t.student_read_at end,
      teacher_read_at = case when new.sender_id = t.teacher_id then new.created_at else t.teacher_read_at end
  where t.id = new.thread_id;
  return new;
end;
$$;

drop trigger if exists course_messages_after on public.course_messages;
create trigger course_messages_after
  after insert on public.course_messages
  for each row execute function public.course_messages_after();

-- Open (or find) a conversation. A student passes a teacher of the course;
-- a teacher passes an enrolled student. Returns the conversation id.
create or replace function public.open_course_thread(p_course_id uuid, p_other uuid)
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

  if exists (select 1 from public.course_instructors where course_id = p_course_id and user_id = p_other)
     and public.is_enrolled(p_course_id) then
    v_student := v_me;
    v_teacher := p_other;
  elsif exists (select 1 from public.course_instructors where course_id = p_course_id and user_id = v_me)
     and exists (select 1 from public.course_enrollments
                 where course_id = p_course_id and user_id = p_other and status in ('active', 'completed')) then
    v_student := p_other;
    v_teacher := v_me;
  else
    raise exception 'Messages are only between enrolled students and the teachers of the course';
  end if;

  insert into public.course_threads (course_id, student_id, teacher_id)
  values (p_course_id, v_student, v_teacher)
  on conflict (course_id, student_id, teacher_id) do nothing;

  select id into v_id from public.course_threads
  where course_id = p_course_id and student_id = v_student and teacher_id = v_teacher;
  return v_id;
end;
$$;

-- Mark a conversation read for the signed-in user.
create or replace function public.mark_course_thread_read(p_thread_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.course_threads
  set student_read_at = case when student_id = auth.uid() then now() else student_read_at end,
      teacher_read_at = case when teacher_id = auth.uid() then now() else teacher_read_at end
  where id = p_thread_id and auth.uid() in (student_id, teacher_id);
$$;

-- The signed-in user's conversations, newest first, with the other person,
-- the course and the number of unread messages.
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
      c.slug as course_slug,
      c.title as course_title,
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
    join public.courses c on c.id = t.course_id
    left join public.profiles o
      on o.id = case when t.student_id = auth.uid() then t.teacher_id else t.student_id end
    where auth.uid() in (t.student_id, t.teacher_id)
  ) x;
$$;

-- Total unread messages, for the header badge.
create or replace function public.my_unread_messages()
returns integer
language sql
stable
security definer
set search_path = public
as $$
  select count(*)::integer
  from public.course_threads t
  join public.course_messages m on m.thread_id = t.id
  where auth.uid() in (t.student_id, t.teacher_id)
    and m.sender_id <> auth.uid()
    and m.created_at > coalesce(
      case when t.student_id = auth.uid() then t.student_read_at else t.teacher_read_at end,
      '-infinity'::timestamptz);
$$;

-- 5. Class list for teachers ------------------------------------------------------
create or replace function public.course_roster(p_course_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_course_teacher(p_course_id) then
    raise exception 'Only the teachers of this course can see its students';
  end if;
  return (
    select coalesce(jsonb_agg(jsonb_build_object(
        'user_id', e.user_id,
        'full_name', coalesce(nullif(btrim(p.full_name), ''), 'SwiftTech Tz'),
        'avatar_url', p.avatar_url,
        'status', e.status,
        'progress_percent', e.progress_percent,
        'enrolled_at', e.created_at,
        'completed_at', e.completed_at
      ) order by e.created_at desc), '[]'::jsonb)
    from public.course_enrollments e
    left join public.profiles p on p.id = e.user_id
    where e.course_id = p_course_id
  );
end;
$$;

-- Courses the signed-in user teaches, with class numbers.
create or replace function public.my_teaching_courses()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'course_id', c.id,
      'slug', c.slug,
      'title', c.title,
      'title_en', c.title_en,
      'role', i.role,
      'students', (select count(*) from public.course_enrollments e
                   where e.course_id = c.id and e.status in ('active', 'completed')),
      'next_meeting', (select min(m.starts_at) from public.course_meetings m
                       where m.course_id = c.id and m.status = 'scheduled' and m.ends_at > now()),
      'unread', (select count(*) from public.course_threads t
                 join public.course_messages msg on msg.thread_id = t.id
                 where t.course_id = c.id and t.teacher_id = auth.uid()
                   and msg.sender_id <> auth.uid()
                   and msg.created_at > coalesce(t.teacher_read_at, '-infinity'::timestamptz))
    ) order by c.sort_order, c.title), '[]'::jsonb)
  from public.course_instructors i
  join public.courses c on c.id = i.course_id
  where i.user_id = auth.uid();
$$;

-- 6. Function grants ------------------------------------------------------------
revoke execute on function public.my_teaching_courses() from public, anon;
revoke execute on function public.staff_directory() from public, anon;
revoke execute on function public.open_course_thread(uuid, uuid) from public, anon;
revoke execute on function public.mark_course_thread_read(uuid) from public, anon;
revoke execute on function public.my_course_threads() from public, anon;
revoke execute on function public.my_unread_messages() from public, anon;
revoke execute on function public.course_roster(uuid) from public, anon;
grant execute on function public.my_teaching_courses() to authenticated, service_role;
grant execute on function public.staff_directory() to authenticated, service_role;
grant execute on function public.open_course_thread(uuid, uuid) to authenticated, service_role;
grant execute on function public.mark_course_thread_read(uuid) to authenticated, service_role;
grant execute on function public.my_course_threads() to authenticated, service_role;
grant execute on function public.my_unread_messages() to authenticated, service_role;
grant execute on function public.course_roster(uuid) to authenticated, service_role;

notify pgrst, 'reload schema';
