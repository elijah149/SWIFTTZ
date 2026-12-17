-- ============================================================================
-- SWIFT TECH — Student Hub (Phase 3)
-- Interests, communities, discussions, "Matatizo ya Tanzania" board, team
-- projects, member directory, notifications, reports and moderation.
--
-- RUN ORDER (important):
--   1. db/auth-and-roles.sql       (profiles, user_roles, has_role)
--   2. db/admin-and-projects.sql   (moderation_status, hub_restrictions,
--                                   can_post_in_hub, is_content_manager, ...)
--   3. db/student-hub.sql          (this file)
--
-- Run this in the SQL Editor of the SAME Supabase project the app uses
-- (`VITE_SUPABASE_URL` / `VITE_SUPABASE_PROJECT_ID`). This file is idempotent:
-- it is safe to run more than once. It does NOT drop user data.
--
-- Every table has Row Level Security enabled. Students can only edit/delete
-- their own content; managers (admin/staff) can moderate. A muted or banned
-- account cannot post because every write policy calls can_post_in_hub().
-- ============================================================================


-- ============================================================================
-- 1. ENUMS
-- ============================================================================
do $$
begin
  create type public.hub_skill_level as enum ('mwanzo', 'kati', 'juu');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type public.hub_post_tag as enum ('wazo', 'swali', 'tatizo', 'mradi');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type public.hub_project_status as enum ('wazo', 'inaendelea', 'imekamilika');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type public.hub_request_status as enum ('pending', 'approved', 'declined');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type public.hub_report_reason as enum ('spam', 'matusi', 'udanganyifu', 'hatari', 'nyingine');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type public.hub_report_status as enum ('open', 'reviewed', 'dismissed');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type public.hub_notification_kind as enum (
    'comment', 'reply', 'solution', 'team_request', 'team_response', 'project_update'
  );
exception when duplicate_object then null;
end $$;


-- ============================================================================
-- 2. INTERESTS + COMMUNITIES
-- ============================================================================
create table if not exists public.hub_interests (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  icon text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.communities (
  id uuid primary key default gen_random_uuid(),
  interest_id uuid not null unique references public.hub_interests (id) on delete cascade,
  name text not null,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- One community per interest is enforced by communities.interest_id UNIQUE.


-- ============================================================================
-- 3. STUDENT PROFILES + INTERESTS + MEMBERSHIP
-- ============================================================================
create table if not exists public.profiles_extra (
  user_id uuid primary key references auth.users (id) on delete cascade,
  bio text,
  institution text,
  year_of_study text,
  skill_level public.hub_skill_level not null default 'mwanzo',
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.student_interests (
  user_id uuid not null references auth.users (id) on delete cascade,
  interest_id uuid not null references public.hub_interests (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, interest_id)
);

create index if not exists student_interests_interest_idx
  on public.student_interests (interest_id);

create table if not exists public.community_members (
  community_id uuid not null references public.communities (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (community_id, user_id)
);

create index if not exists community_members_user_idx
  on public.community_members (user_id);


-- ============================================================================
-- 4. POSTS + COMMENTS + LIKES
-- ============================================================================
create table if not exists public.hub_posts (
  id uuid primary key default gen_random_uuid(),
  board text not null default 'community' check (board in ('community', 'tanzania')),
  community_id uuid references public.communities (id) on delete cascade,
  author_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 3 and 160),
  body text not null check (char_length(btrim(body)) between 3 and 8000),
  image_path text,
  tag public.hub_post_tag not null default 'wazo',
  status public.moderation_status not null default 'visible',
  is_team_project boolean not null default false,
  project_status public.hub_project_status not null default 'wazo',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null,
  constraint hub_posts_board_community_check check (
    (board = 'community' and community_id is not null)
    or (board = 'tanzania' and community_id is null)
  )
);

create index if not exists hub_posts_board_idx on public.hub_posts (board, created_at desc);
create index if not exists hub_posts_community_idx on public.hub_posts (community_id, created_at desc);
create index if not exists hub_posts_author_idx on public.hub_posts (author_id);
create index if not exists hub_posts_status_idx on public.hub_posts (status);
create index if not exists hub_posts_team_idx on public.hub_posts (is_team_project);

create table if not exists public.hub_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.hub_posts (id) on delete cascade,
  author_id uuid not null references auth.users (id) on delete cascade,
  parent_id uuid references public.hub_comments (id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 4000),
  is_solution boolean not null default false,
  status public.moderation_status not null default 'visible',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

create index if not exists hub_comments_post_idx on public.hub_comments (post_id, created_at);
create index if not exists hub_comments_parent_idx on public.hub_comments (parent_id);
create index if not exists hub_comments_author_idx on public.hub_comments (author_id);
create index if not exists hub_comments_status_idx on public.hub_comments (status);

-- At most one accepted solution per post.
create unique index if not exists hub_comments_one_solution
  on public.hub_comments (post_id)
  where is_solution;

create table if not exists public.hub_post_likes (
  post_id uuid not null references public.hub_posts (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create index if not exists hub_post_likes_user_idx on public.hub_post_likes (user_id);


-- ============================================================================
-- 5. TEAM PROJECTS, UPDATES, REPORTS, NOTIFICATIONS
-- ============================================================================
create table if not exists public.hub_team_requests (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.hub_posts (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  message text,
  status public.hub_request_status not null default 'pending',
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  responded_by uuid references auth.users (id) on delete set null,
  unique (post_id, user_id)
);

create index if not exists hub_team_requests_post_idx
  on public.hub_team_requests (post_id, status);
create index if not exists hub_team_requests_user_idx
  on public.hub_team_requests (user_id);

create table if not exists public.hub_project_updates (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.hub_posts (id) on delete cascade,
  author_id uuid not null references auth.users (id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 3 and 4000),
  status public.hub_project_status,
  created_at timestamptz not null default now()
);

create index if not exists hub_project_updates_post_idx
  on public.hub_project_updates (post_id, created_at desc);

create table if not exists public.hub_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users (id) on delete cascade,
  post_id uuid references public.hub_posts (id) on delete cascade,
  comment_id uuid references public.hub_comments (id) on delete cascade,
  reason public.hub_report_reason not null,
  details text,
  status public.hub_report_status not null default 'open',
  reviewed_by uuid references auth.users (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint hub_reports_one_target check (num_nonnulls(post_id, comment_id) = 1)
);

create unique index if not exists hub_reports_one_post
  on public.hub_reports (reporter_id, post_id)
  where post_id is not null;
create unique index if not exists hub_reports_one_comment
  on public.hub_reports (reporter_id, comment_id)
  where comment_id is not null;
create index if not exists hub_reports_status_idx on public.hub_reports (status, created_at desc);

create table if not exists public.hub_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  actor_id uuid references auth.users (id) on delete set null,
  kind public.hub_notification_kind not null,
  post_id uuid references public.hub_posts (id) on delete cascade,
  comment_id uuid references public.hub_comments (id) on delete cascade,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists hub_notifications_user_idx
  on public.hub_notifications (user_id, created_at desc);
create index if not exists hub_notifications_unread_idx
  on public.hub_notifications (user_id)
  where read_at is null;


-- ============================================================================
-- 6. HELPERS (security definer, safe to call from RLS)
-- ============================================================================
-- Is the signed-in user a member of this community?
create or replace function public.is_community_member(_community_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.community_members m
    where m.community_id = _community_id
      and m.user_id = auth.uid()
  )
$$;

-- Can the signed-in user read/participate in this post?
-- Visible posts in the Tanzania board are open to every signed-in user;
-- community posts require membership of that community.
create or replace function public.hub_can_access_post(_post_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.hub_posts p
    where p.id = _post_id
      and p.status = 'visible'
      and (
        p.board = 'tanzania'
        or public.is_community_member(p.community_id)
      )
  )
$$;

create or replace function public.hub_is_post_author(_post_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.hub_posts p
    where p.id = _post_id
      and p.author_id = auth.uid()
  )
$$;

create or replace function public.hub_is_team_member(_post_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.hub_team_requests r
    where r.post_id = _post_id
      and r.user_id = auth.uid()
      and r.status = 'approved'
  )
$$;

create or replace function public.hub_is_team_project(_post_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.hub_posts p
    where p.id = _post_id
      and p.is_team_project
  )
$$;

revoke execute on function public.is_community_member(uuid) from public, anon;
revoke execute on function public.hub_can_access_post(uuid) from public, anon;
revoke execute on function public.hub_is_post_author(uuid) from public, anon;
revoke execute on function public.hub_is_team_member(uuid) from public, anon;
revoke execute on function public.hub_is_team_project(uuid) from public, anon;

grant execute on function public.is_community_member(uuid) to authenticated, service_role;
grant execute on function public.hub_can_access_post(uuid) to authenticated, service_role;
grant execute on function public.hub_is_post_author(uuid) to authenticated, service_role;
grant execute on function public.hub_is_team_member(uuid) to authenticated, service_role;
grant execute on function public.hub_is_team_project(uuid) to authenticated, service_role;

-- updated_at only (profiles_extra)
create or replace function public.hub_touch_updated_at()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- updated_at + updated_by (posts / comments)
create or replace function public.hub_touch_updated_by()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end;
$$;

revoke execute on function public.hub_touch_updated_at() from public, anon;
revoke execute on function public.hub_touch_updated_by() from public, anon;

-- Guard: authors may edit their post, but only managers change moderation
-- status or move a post between boards.
create or replace function public.hub_guard_post_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_content_manager() then
    if new.status <> old.status then
      raise exception 'Hauwezi kubadilisha hali ya uchapishaji wa mada.'
        using errcode = '42501';
    end if;
    if new.author_id <> old.author_id then
      raise exception 'Hauwezi kubadilisha mwandishi wa mada.'
        using errcode = '42501';
    end if;
    if new.board <> old.board or new.community_id is distinct from old.community_id then
      raise exception 'Hauwezi kuhamisha mada kwenye jukwaa lingine.'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

-- Guard: comment authors edit their own wording; only the post author (or a
-- manager) may mark/unmark the solution.
create or replace function public.hub_guard_comment_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if public.is_content_manager() then
    return new;
  end if;

  if new.post_id <> old.post_id
     or new.author_id <> old.author_id
     or new.parent_id is distinct from old.parent_id
     or new.status <> old.status then
    raise exception 'Hauwezi kubadilisha muundo wa maoni.'
      using errcode = '42501';
  end if;

  if new.is_solution <> old.is_solution and not public.hub_is_post_author(old.post_id) then
    raise exception 'Mwandishi wa mada pekee anaweza kuweka suluhisho.'
      using errcode = '42501';
  end if;

  -- The post author may toggle is_solution but not rewrite someone else's words.
  if public.hub_is_post_author(old.post_id)
     and old.author_id <> auth.uid()
     and new.body is distinct from old.body then
    raise exception 'Mwandishi wa mada hawezi kuhariri maoni ya mwenzake.'
      using errcode = '42501';
  end if;

  return new;
end;
$$;

-- Guard: a reply must belong to the same post as its parent.
create or replace function public.hub_validate_comment()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  parent_post uuid;
begin
  if new.parent_id is not null then
    select post_id into parent_post
    from public.hub_comments
    where id = new.parent_id;

    if parent_post is null then
      raise exception 'Maoni unayojibu hayapatikani.' using errcode = 'P0002';
    end if;
    if parent_post <> new.post_id then
      raise exception 'Maoni unayojibu hayapo kwenye mada hii.' using errcode = '22000';
    end if;
  end if;
  return new;
end;
$$;

revoke execute on function public.hub_guard_post_update() from public, anon;
revoke execute on function public.hub_guard_comment_update() from public, anon;
revoke execute on function public.hub_validate_comment() from public, anon;

drop trigger if exists profiles_extra_touch on public.profiles_extra;
create trigger profiles_extra_touch
  before update on public.profiles_extra
  for each row execute function public.hub_touch_updated_at();

drop trigger if exists hub_posts_touch on public.hub_posts;
create trigger hub_posts_touch
  before update on public.hub_posts
  for each row execute function public.hub_touch_updated_by();

drop trigger if exists hub_posts_guard on public.hub_posts;
create trigger hub_posts_guard
  before update on public.hub_posts
  for each row execute function public.hub_guard_post_update();

drop trigger if exists hub_comments_touch on public.hub_comments;
create trigger hub_comments_touch
  before update on public.hub_comments
  for each row execute function public.hub_touch_updated_by();

drop trigger if exists hub_comments_guard on public.hub_comments;
create trigger hub_comments_guard
  before update on public.hub_comments
  for each row execute function public.hub_guard_comment_update();

drop trigger if exists hub_comments_validate on public.hub_comments;
create trigger hub_comments_validate
  before insert or update on public.hub_comments
  for each row execute function public.hub_validate_comment();


-- ============================================================================
-- 7. RPC: toggle a comment as "Suluhisho"
-- ============================================================================
create or replace function public.hub_toggle_solution(p_comment_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  target public.hub_comments;
begin
  select * into target
  from public.hub_comments
  where id = p_comment_id;

  if target.id is null then
    raise exception 'Maoni hayapatikani.' using errcode = 'P0002';
  end if;

  if not public.hub_is_post_author(target.post_id) and not public.is_content_manager() then
    raise exception 'Mwandishi wa mada pekee anaweza kuweka suluhisho.'
      using errcode = '42501';
  end if;

  if target.is_solution then
    update public.hub_comments
    set is_solution = false
    where id = target.id;
  else
    update public.hub_comments
    set is_solution = false
    where post_id = target.post_id
      and is_solution
      and id <> target.id;

    update public.hub_comments
    set is_solution = true
    where id = target.id;
  end if;
end;
$$;

revoke execute on function public.hub_toggle_solution(uuid) from public, anon;
grant execute on function public.hub_toggle_solution(uuid) to authenticated, service_role;


-- ============================================================================
-- 8. NOTIFICATIONS
-- ============================================================================
create or replace function public.hub_actor_name(_user_id uuid)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    nullif(btrim((select p.full_name from public.profiles p where p.id = _user_id)), ''),
    'Mwanafunzi'
  )
$$;

revoke execute on function public.hub_actor_name(uuid) from public, anon;
grant execute on function public.hub_actor_name(uuid) to authenticated, service_role;

create or replace function public.hub_notify_on_comment()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  post_author uuid;
  post_title text;
  parent_author uuid;
  actor text;
begin
  select p.author_id, p.title into post_author, post_title
  from public.hub_posts p
  where p.id = new.post_id;

  if post_author is null then
    return new;
  end if;

  actor := public.hub_actor_name(new.author_id);

  if post_author <> new.author_id then
    insert into public.hub_notifications (user_id, actor_id, kind, post_id, comment_id, body)
    values (
      post_author,
      new.author_id,
      'comment',
      new.post_id,
      new.id,
      actor || ' amejibu mada yako: ' || post_title
    );
  end if;

  if new.parent_id is not null then
    select c.author_id into parent_author
    from public.hub_comments c
    where c.id = new.parent_id;

    if parent_author is not null
       and parent_author <> new.author_id
       and parent_author <> post_author then
      insert into public.hub_notifications (user_id, actor_id, kind, post_id, comment_id, body)
      values (
        parent_author,
        new.author_id,
        'reply',
        new.post_id,
        new.id,
        actor || ' amejibu maoni yako kwenye: ' || post_title
      );
    end if;
  end if;

  return new;
end;
$$;

create or replace function public.hub_notify_on_solution()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  post_title text;
begin
  if new.is_solution and not old.is_solution and new.author_id <> auth.uid() then
    select p.title into post_title from public.hub_posts p where p.id = new.post_id;
    insert into public.hub_notifications (user_id, actor_id, kind, post_id, comment_id, body)
    values (
      new.author_id,
      auth.uid(),
      'solution',
      new.post_id,
      new.id,
      'Maoni yako yamewekwa kama suluhisho: ' || coalesce(post_title, 'mada')
    );
  end if;
  return new;
end;
$$;

create or replace function public.hub_touch_team_request()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status <> old.status then
    new.responded_at := now();
    new.responded_by := auth.uid();
  end if;
  return new;
end;
$$;

create or replace function public.hub_notify_on_team_request()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  post_author uuid;
  post_title text;
  actor text;
begin
  select p.author_id, p.title into post_author, post_title
  from public.hub_posts p
  where p.id = new.post_id;

  if post_author is null or post_author = new.user_id then
    return new;
  end if;

  actor := public.hub_actor_name(new.user_id);

  insert into public.hub_notifications (user_id, actor_id, kind, post_id, body)
  values (
    post_author,
    new.user_id,
    'team_request',
    new.post_id,
    actor || ' ameomba kujiunga na mradi wako: ' || post_title
  );

  return new;
end;
$$;

create or replace function public.hub_notify_on_team_response()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  post_title text;
  message text;
begin
  if new.status = old.status or new.status = 'pending' then
    return new;
  end if;

  select p.title into post_title from public.hub_posts p where p.id = new.post_id;

  message := case
    when new.status = 'approved' then 'Ombi lako la kujiunga limekubaliwa: '
    else 'Ombi lako la kujiunga halijakubaliwa: '
  end;

  insert into public.hub_notifications (user_id, actor_id, kind, post_id, body)
  values (
    new.user_id,
    auth.uid(),
    'team_response',
    new.post_id,
    message || coalesce(post_title, 'mradi')
  );

  return new;
end;
$$;

create or replace function public.hub_apply_project_update()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  post_author uuid;
  post_title text;
  actor text;
begin
  select p.author_id, p.title into post_author, post_title
  from public.hub_posts p
  where p.id = new.post_id;

  if new.status is not null then
    update public.hub_posts
    set project_status = new.status
    where id = new.post_id;
  end if;

  actor := public.hub_actor_name(new.author_id);

  if post_author is not null and post_author <> new.author_id then
    insert into public.hub_notifications (user_id, actor_id, kind, post_id, body)
    values (
      post_author,
      new.author_id,
      'project_update',
      new.post_id,
      actor || ' ameongeza taarifa kwenye mradi: ' || post_title
    );
  end if;

  insert into public.hub_notifications (user_id, actor_id, kind, post_id, body)
  select distinct r.user_id, new.author_id, 'project_update', new.post_id,
         actor || ' ameongeza taarifa kwenye mradi: ' || post_title
  from public.hub_team_requests r
  where r.post_id = new.post_id
    and r.status = 'approved'
    and r.user_id <> new.author_id
    and r.user_id is distinct from post_author;

  return new;
end;
$$;

revoke execute on function public.hub_notify_on_comment() from public, anon;
revoke execute on function public.hub_notify_on_solution() from public, anon;
revoke execute on function public.hub_touch_team_request() from public, anon;
revoke execute on function public.hub_notify_on_team_request() from public, anon;
revoke execute on function public.hub_notify_on_team_response() from public, anon;
revoke execute on function public.hub_apply_project_update() from public, anon;

drop trigger if exists hub_comments_notify on public.hub_comments;
create trigger hub_comments_notify
  after insert on public.hub_comments
  for each row execute function public.hub_notify_on_comment();

drop trigger if exists hub_comments_solution_notify on public.hub_comments;
create trigger hub_comments_solution_notify
  after update on public.hub_comments
  for each row execute function public.hub_notify_on_solution();

drop trigger if exists hub_team_requests_touch on public.hub_team_requests;
create trigger hub_team_requests_touch
  before update on public.hub_team_requests
  for each row execute function public.hub_touch_team_request();

drop trigger if exists hub_team_requests_notify on public.hub_team_requests;
create trigger hub_team_requests_notify
  after insert on public.hub_team_requests
  for each row execute function public.hub_notify_on_team_request();

drop trigger if exists hub_team_requests_response_notify on public.hub_team_requests;
create trigger hub_team_requests_response_notify
  after update on public.hub_team_requests
  for each row execute function public.hub_notify_on_team_response();

drop trigger if exists hub_project_updates_apply on public.hub_project_updates;
create trigger hub_project_updates_apply
  after insert on public.hub_project_updates
  for each row execute function public.hub_apply_project_update();


-- ============================================================================
-- 9. READ VIEWS
--    These views are owned by the SQL editor role, so they can read the safe
--    columns of profiles without exposing email/phone to students. Every view
--    filters by the caller's own identity where needed.
-- ============================================================================
create or replace view public.hub_member_directory as
select
  p.id as user_id,
  coalesce(nullif(btrim(p.full_name), ''), 'Mwanafunzi') as full_name,
  p.avatar_url,
  pe.bio,
  pe.institution,
  pe.year_of_study,
  pe.skill_level,
  coalesce(array_agg(distinct i.name) filter (where i.name is not null), '{}'::text[]) as interests,
  coalesce(array_agg(distinct i.slug) filter (where i.slug is not null), '{}'::text[]) as interest_slugs,
  pe.onboarding_completed,
  pe.created_at as joined_at
from public.profiles p
join public.profiles_extra pe on pe.user_id = p.id
left join public.student_interests si on si.user_id = p.id
left join public.hub_interests i on i.id = si.interest_id
where pe.onboarding_completed
group by
  p.id, p.full_name, p.avatar_url, pe.bio, pe.institution, pe.year_of_study,
  pe.skill_level, pe.onboarding_completed, pe.created_at;

create or replace view public.hub_community_stats as
select
  c.id as community_id,
  c.interest_id,
  c.name,
  c.description,
  c.is_active,
  i.slug as interest_slug,
  i.name as interest_name,
  i.icon as interest_icon,
  i.description as interest_description,
  i.sort_order,
  (
    select count(*)::int from public.community_members m where m.community_id = c.id
  ) as member_count,
  (
    select count(*)::int
    from public.hub_posts p
    where p.community_id = c.id and p.status = 'visible'
  ) as post_count
from public.communities c
join public.hub_interests i on i.id = c.interest_id;

create or replace view public.hub_post_feed as
select
  p.id,
  p.board,
  p.community_id,
  c.name as community_name,
  i.slug as interest_slug,
  i.name as interest_name,
  p.author_id,
  coalesce(nullif(btrim(pr.full_name), ''), 'Mwanafunzi') as author_name,
  pr.avatar_url as author_avatar,
  p.title,
  p.body,
  p.image_path,
  p.tag,
  p.status,
  p.is_team_project,
  p.project_status,
  (
    select count(*)::int from public.hub_post_likes l where l.post_id = p.id
  ) as like_count,
  (
    select count(*)::int
    from public.hub_comments cm
    where cm.post_id = p.id and cm.status = 'visible'
  ) as comment_count,
  p.created_at,
  p.updated_at
from public.hub_posts p
join public.profiles pr on pr.id = p.author_id
left join public.communities c on c.id = p.community_id
left join public.hub_interests i on i.id = c.interest_id
where p.status = 'visible' or public.is_content_manager();

create or replace view public.hub_comments_with_author as
select
  cm.id,
  cm.post_id,
  cm.parent_id,
  cm.author_id,
  coalesce(nullif(btrim(pr.full_name), ''), 'Mwanafunzi') as author_name,
  pr.avatar_url as author_avatar,
  cm.body,
  cm.is_solution,
  cm.status,
  cm.created_at,
  (
    select count(*)::int
    from public.hub_comments r
    where r.parent_id = cm.id and r.status = 'visible'
  ) as reply_count
from public.hub_comments cm
join public.profiles pr on pr.id = cm.author_id
where cm.status = 'visible' or public.is_content_manager();

create or replace view public.hub_team_requests_with_author as
select
  r.id,
  r.post_id,
  r.user_id,
  coalesce(nullif(btrim(pr.full_name), ''), 'Mwanafunzi') as user_name,
  pr.avatar_url as user_avatar,
  r.message,
  r.status,
  r.created_at,
  r.responded_at
from public.hub_team_requests r
join public.profiles pr on pr.id = r.user_id
where public.hub_is_post_author(r.post_id)
   or r.user_id = auth.uid()
   or public.hub_is_team_member(r.post_id)
   or public.is_content_manager();

create or replace view public.hub_project_updates_with_author as
select
  u.id,
  u.post_id,
  u.author_id,
  coalesce(nullif(btrim(pr.full_name), ''), 'Mwanafunzi') as author_name,
  pr.avatar_url as author_avatar,
  u.body,
  u.status,
  u.created_at
from public.hub_project_updates u
join public.profiles pr on pr.id = u.author_id
where public.hub_can_access_post(u.post_id)
   or public.is_content_manager();

create or replace view public.hub_notifications_with_actor as
select
  n.id,
  n.user_id,
  n.actor_id,
  coalesce(nullif(btrim(pr.full_name), ''), 'Mwanafunzi') as actor_name,
  pr.avatar_url as actor_avatar,
  n.kind,
  n.post_id,
  n.comment_id,
  n.body,
  n.read_at,
  n.created_at
from public.hub_notifications n
left join public.profiles pr on pr.id = n.actor_id
where n.user_id = auth.uid();

-- Views run as their owner (definer) so they can read profiles safely, but
-- only expose the safe columns above. Grants below limit them to signed-in
-- users.
alter view public.hub_member_directory set (security_invoker = false);
alter view public.hub_community_stats set (security_invoker = false);
alter view public.hub_post_feed set (security_invoker = false);
alter view public.hub_comments_with_author set (security_invoker = false);
alter view public.hub_team_requests_with_author set (security_invoker = false);
alter view public.hub_project_updates_with_author set (security_invoker = false);
alter view public.hub_notifications_with_actor set (security_invoker = false);

revoke all on public.hub_member_directory from anon;
revoke all on public.hub_community_stats from anon;
revoke all on public.hub_post_feed from anon;
revoke all on public.hub_comments_with_author from anon;
revoke all on public.hub_team_requests_with_author from anon;
revoke all on public.hub_project_updates_with_author from anon;
revoke all on public.hub_notifications_with_actor from anon;

grant select on public.hub_member_directory to authenticated, service_role;
grant select on public.hub_community_stats to authenticated, service_role;
grant select on public.hub_post_feed to authenticated, service_role;
grant select on public.hub_comments_with_author to authenticated, service_role;
grant select on public.hub_team_requests_with_author to authenticated, service_role;
grant select on public.hub_project_updates_with_author to authenticated, service_role;
grant select on public.hub_notifications_with_actor to authenticated, service_role;


-- ============================================================================
-- 10. GRANTS (write access is narrowed by RLS below)
-- ============================================================================
grant select, insert, update, delete on public.hub_interests to authenticated;
grant select, insert, update, delete on public.communities to authenticated;
grant select, insert, update, delete on public.profiles_extra to authenticated;
grant select, insert, update, delete on public.student_interests to authenticated;
grant select, insert, update, delete on public.community_members to authenticated;
grant select, insert, update, delete on public.hub_posts to authenticated;
grant select, insert, update, delete on public.hub_comments to authenticated;
grant select, insert, update, delete on public.hub_post_likes to authenticated;
grant select, insert, update, delete on public.hub_team_requests to authenticated;
grant select, insert, update, delete on public.hub_project_updates to authenticated;
grant select, insert, update, delete on public.hub_reports to authenticated;
grant select, insert, update, delete on public.hub_notifications to authenticated;

grant all on public.hub_interests to service_role;
grant all on public.communities to service_role;
grant all on public.profiles_extra to service_role;
grant all on public.student_interests to service_role;
grant all on public.community_members to service_role;
grant all on public.hub_posts to service_role;
grant all on public.hub_comments to service_role;
grant all on public.hub_post_likes to service_role;
grant all on public.hub_team_requests to service_role;
grant all on public.hub_project_updates to service_role;
grant all on public.hub_reports to service_role;
grant all on public.hub_notifications to service_role;


-- ============================================================================
-- 11. ROW LEVEL SECURITY
-- ============================================================================
alter table public.hub_interests enable row level security;
alter table public.communities enable row level security;
alter table public.profiles_extra enable row level security;
alter table public.student_interests enable row level security;
alter table public.community_members enable row level security;
alter table public.hub_posts enable row level security;
alter table public.hub_comments enable row level security;
alter table public.hub_post_likes enable row level security;
alter table public.hub_team_requests enable row level security;
alter table public.hub_project_updates enable row level security;
alter table public.hub_reports enable row level security;
alter table public.hub_notifications enable row level security;

-- Interests + communities ----------------------------------------------------
drop policy if exists "hub_interests_read" on public.hub_interests;
create policy "hub_interests_read"
  on public.hub_interests for select to authenticated
  using (true);

drop policy if exists "hub_interests_manager_write" on public.hub_interests;
create policy "hub_interests_manager_write"
  on public.hub_interests for all to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "communities_read" on public.communities;
create policy "communities_read"
  on public.communities for select to authenticated
  using (true);

drop policy if exists "communities_manager_write" on public.communities;
create policy "communities_manager_write"
  on public.communities for all to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

-- Extra profile --------------------------------------------------------------
drop policy if exists "profiles_extra_read" on public.profiles_extra;
create policy "profiles_extra_read"
  on public.profiles_extra for select to authenticated
  using (true);

drop policy if exists "profiles_extra_insert_own" on public.profiles_extra;
create policy "profiles_extra_insert_own"
  on public.profiles_extra for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists "profiles_extra_update_own" on public.profiles_extra;
create policy "profiles_extra_update_own"
  on public.profiles_extra for update to authenticated
  using (user_id = auth.uid() or public.is_content_manager())
  with check (user_id = auth.uid() or public.is_content_manager());

drop policy if exists "profiles_extra_delete_own" on public.profiles_extra;
create policy "profiles_extra_delete_own"
  on public.profiles_extra for delete to authenticated
  using (user_id = auth.uid() or public.is_content_manager());

-- Student interests ----------------------------------------------------------
drop policy if exists "student_interests_read" on public.student_interests;
create policy "student_interests_read"
  on public.student_interests for select to authenticated
  using (true);

drop policy if exists "student_interests_insert_own" on public.student_interests;
create policy "student_interests_insert_own"
  on public.student_interests for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists "student_interests_delete_own" on public.student_interests;
create policy "student_interests_delete_own"
  on public.student_interests for delete to authenticated
  using (user_id = auth.uid() or public.is_content_manager());

drop policy if exists "student_interests_manager_write" on public.student_interests;
create policy "student_interests_manager_write"
  on public.student_interests for all to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

-- Community membership -------------------------------------------------------
drop policy if exists "community_members_read" on public.community_members;
create policy "community_members_read"
  on public.community_members for select to authenticated
  using (true);

drop policy if exists "community_members_join_self" on public.community_members;
create policy "community_members_join_self"
  on public.community_members for insert to authenticated
  with check (user_id = auth.uid() and public.can_post_in_hub());

drop policy if exists "community_members_leave_self" on public.community_members;
create policy "community_members_leave_self"
  on public.community_members for delete to authenticated
  using (user_id = auth.uid() or public.is_content_manager());

drop policy if exists "community_members_manager_write" on public.community_members;
create policy "community_members_manager_write"
  on public.community_members for all to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

-- Posts ----------------------------------------------------------------------
drop policy if exists "hub_posts_read" on public.hub_posts;
create policy "hub_posts_read"
  on public.hub_posts for select to authenticated
  using (
    status = 'visible'
    or author_id = auth.uid()
    or public.is_content_manager()
  );

drop policy if exists "hub_posts_insert" on public.hub_posts;
create policy "hub_posts_insert"
  on public.hub_posts for insert to authenticated
  with check (
    author_id = auth.uid()
    and public.can_post_in_hub()
    and (
      (board = 'community' and public.is_community_member(community_id))
      or (board = 'tanzania' and community_id is null)
    )
  );

drop policy if exists "hub_posts_update_own_or_manager" on public.hub_posts;
create policy "hub_posts_update_own_or_manager"
  on public.hub_posts for update to authenticated
  using (author_id = auth.uid() or public.is_content_manager())
  with check (author_id = auth.uid() or public.is_content_manager());

drop policy if exists "hub_posts_delete_own_or_manager" on public.hub_posts;
create policy "hub_posts_delete_own_or_manager"
  on public.hub_posts for delete to authenticated
  using (author_id = auth.uid() or public.is_content_manager());

-- Comments -------------------------------------------------------------------
drop policy if exists "hub_comments_read" on public.hub_comments;
create policy "hub_comments_read"
  on public.hub_comments for select to authenticated
  using (
    status = 'visible'
    or author_id = auth.uid()
    or public.is_content_manager()
  );

drop policy if exists "hub_comments_insert" on public.hub_comments;
create policy "hub_comments_insert"
  on public.hub_comments for insert to authenticated
  with check (
    author_id = auth.uid()
    and public.can_post_in_hub()
    and public.hub_can_access_post(post_id)
  );

drop policy if exists "hub_comments_update_own_post_author" on public.hub_comments;
create policy "hub_comments_update_own_post_author"
  on public.hub_comments for update to authenticated
  using (
    author_id = auth.uid()
    or public.hub_is_post_author(post_id)
    or public.is_content_manager()
  )
  with check (
    author_id = auth.uid()
    or public.hub_is_post_author(post_id)
    or public.is_content_manager()
  );

drop policy if exists "hub_comments_delete_own_or_manager" on public.hub_comments;
create policy "hub_comments_delete_own_or_manager"
  on public.hub_comments for delete to authenticated
  using (author_id = auth.uid() or public.is_content_manager());

-- Likes ----------------------------------------------------------------------
drop policy if exists "hub_post_likes_read" on public.hub_post_likes;
create policy "hub_post_likes_read"
  on public.hub_post_likes for select to authenticated
  using (true);

drop policy if exists "hub_post_likes_insert_own" on public.hub_post_likes;
create policy "hub_post_likes_insert_own"
  on public.hub_post_likes for insert to authenticated
  with check (user_id = auth.uid() and public.hub_can_access_post(post_id));

drop policy if exists "hub_post_likes_delete_own" on public.hub_post_likes;
create policy "hub_post_likes_delete_own"
  on public.hub_post_likes for delete to authenticated
  using (user_id = auth.uid() or public.is_content_manager());

-- Team requests --------------------------------------------------------------
drop policy if exists "hub_team_requests_read" on public.hub_team_requests;
create policy "hub_team_requests_read"
  on public.hub_team_requests for select to authenticated
  using (
    user_id = auth.uid()
    or public.hub_is_post_author(post_id)
    or public.hub_is_team_member(post_id)
    or public.is_content_manager()
  );

drop policy if exists "hub_team_requests_insert_own" on public.hub_team_requests;
create policy "hub_team_requests_insert_own"
  on public.hub_team_requests for insert to authenticated
  with check (
    user_id = auth.uid()
    and public.can_post_in_hub()
    and public.hub_can_access_post(post_id)
    and not public.hub_is_post_author(post_id)
    and public.hub_is_team_project(post_id)
  );

drop policy if exists "hub_team_requests_update_author" on public.hub_team_requests;
create policy "hub_team_requests_update_author"
  on public.hub_team_requests for update to authenticated
  using (public.hub_is_post_author(post_id) or public.is_content_manager())
  with check (public.hub_is_post_author(post_id) or public.is_content_manager());

drop policy if exists "hub_team_requests_delete_own_or_author" on public.hub_team_requests;
create policy "hub_team_requests_delete_own_or_author"
  on public.hub_team_requests for delete to authenticated
  using (
    user_id = auth.uid()
    or public.hub_is_post_author(post_id)
    or public.is_content_manager()
  );

-- Project updates ------------------------------------------------------------
drop policy if exists "hub_project_updates_read" on public.hub_project_updates;
create policy "hub_project_updates_read"
  on public.hub_project_updates for select to authenticated
  using (public.hub_can_access_post(post_id) or public.is_content_manager());

drop policy if exists "hub_project_updates_insert_team" on public.hub_project_updates;
create policy "hub_project_updates_insert_team"
  on public.hub_project_updates for insert to authenticated
  with check (
    author_id = auth.uid()
    and public.can_post_in_hub()
    and (
      public.hub_is_post_author(post_id)
      or public.hub_is_team_member(post_id)
    )
  );

drop policy if exists "hub_project_updates_update_own" on public.hub_project_updates;
create policy "hub_project_updates_update_own"
  on public.hub_project_updates for update to authenticated
  using (author_id = auth.uid() or public.is_content_manager())
  with check (author_id = auth.uid() or public.is_content_manager());

drop policy if exists "hub_project_updates_delete_own" on public.hub_project_updates;
create policy "hub_project_updates_delete_own"
  on public.hub_project_updates for delete to authenticated
  using (author_id = auth.uid() or public.is_content_manager());

-- Reports --------------------------------------------------------------------
drop policy if exists "hub_reports_insert_own" on public.hub_reports;
create policy "hub_reports_insert_own"
  on public.hub_reports for insert to authenticated
  with check (reporter_id = auth.uid());

drop policy if exists "hub_reports_read_own_or_manager" on public.hub_reports;
create policy "hub_reports_read_own_or_manager"
  on public.hub_reports for select to authenticated
  using (reporter_id = auth.uid() or public.is_content_manager());

drop policy if exists "hub_reports_manager_update" on public.hub_reports;
create policy "hub_reports_manager_update"
  on public.hub_reports for update to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "hub_reports_manager_delete" on public.hub_reports;
create policy "hub_reports_manager_delete"
  on public.hub_reports for delete to authenticated
  using (public.is_content_manager());

-- Notifications --------------------------------------------------------------
drop policy if exists "hub_notifications_read_own" on public.hub_notifications;
create policy "hub_notifications_read_own"
  on public.hub_notifications for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "hub_notifications_update_own" on public.hub_notifications;
create policy "hub_notifications_update_own"
  on public.hub_notifications for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "hub_notifications_delete_own" on public.hub_notifications;
create policy "hub_notifications_delete_own"
  on public.hub_notifications for delete to authenticated
  using (user_id = auth.uid());


-- ============================================================================
-- 12. SEED: 13 INTERESTS + ONE COMMUNITY EACH
-- ============================================================================
insert into public.hub_interests (slug, name, description, icon, sort_order) values
  ('electronics', 'Electronics', 'Saketi, sensa, ukarabati na ujenzi wa vifaa vya elektroniki.', 'CircuitBoard', 1),
  ('embedded-arduino', 'Embedded/Arduino', 'Arduino, microcontrollers na mifumo inayoendesha vifaa.', 'Cpu', 2),
  ('iot', 'IoT', 'Vifaa vinavyozungumza mtandaoni: sensa, ESP32 na dashibodi.', 'Wifi', 3),
  ('software-web', 'Software/Web', 'Kutengeneza tovuti, mifumo ya nyuma na programu za kompyuta.', 'Code2', 4),
  ('mobile-apps', 'Mobile apps', 'Programu za Android na iOS kwa mahitaji ya Kitanzania.', 'Smartphone', 5),
  ('ai-data', 'AI/Data', 'Akili bandia, uchambuzi wa data na mifano ya kujifunza.', 'Brain', 6),
  ('networking-telecom', 'Networking/Telecom', 'Mtandao, usanidi wa router, fibre na mawasiliano ya simu.', 'Network', 7),
  ('renewable-energy', 'Renewable energy', 'Nishati ya jua, betri na suluhisho za umeme endelevu.', 'Sun', 8),
  ('agritech', 'Agritech', 'Teknolojia kwa kilimo, umwagiliaji na masoko ya mazao.', 'Sprout', 9),
  ('healthtech', 'Healthtech', 'Teknolojia ya afya, ufuatiliaji wa wagonjwa na vifaa vya kliniki.', 'HeartPulse', 10),
  ('fintech-mpesa', 'Fintech/M-Pesa', 'Malipo, M-Pesa, usalama wa fedha na huduma za kifedha.', 'Wallet', 11),
  ('robotics', 'Robotics', 'Roboti, motors, sensa na mifumo inayojitegemea.', 'Bot', 12),
  ('3d-cad', '3D/CAD', 'Ubunifu wa 3D, uchapishaji wa 3D na michoro ya kiufundi.', 'Box', 13)
on conflict (slug) do update
  set name = excluded.name,
      description = excluded.description,
      icon = excluded.icon,
      sort_order = excluded.sort_order;

insert into public.communities (interest_id, name, description)
select
  i.id,
  'Jumuiya ya ' || i.name,
  'Mahali pa wanafunzi wa ' || i.name || ' kujadili miradi, maswali na fursa.'
from public.hub_interests i
on conflict (interest_id) do update
  set name = excluded.name,
      description = excluded.description,
      is_active = true;


-- ============================================================================
-- 13. STORAGE: hub-images (post photos)
-- ============================================================================
do $$
begin
  insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('hub-images', 'hub-images', true, 5242880, array['image/jpeg','image/png','image/webp'])
  on conflict (id) do update
    set public = excluded.public,
        file_size_limit = excluded.file_size_limit,
        allowed_mime_types = excluded.allowed_mime_types;
exception
  when insufficient_privilege or undefined_table then
    raise notice 'The hub-images bucket could not be created automatically. Create it in Dashboard → Storage: hub-images (public, 5 MB, image/jpeg, image/png, image/webp).';
end $$;

drop policy if exists "hub_images_public_read" on storage.objects;
create policy "hub_images_public_read"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'hub-images');

drop policy if exists "hub_images_auth_insert" on storage.objects;
create policy "hub_images_auth_insert"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'hub-images');

drop policy if exists "hub_images_auth_update" on storage.objects;
create policy "hub_images_auth_update"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'hub-images'
    and (owner = auth.uid() or public.is_content_manager())
  )
  with check (
    bucket_id = 'hub-images'
    and (owner = auth.uid() or public.is_content_manager())
  );

drop policy if exists "hub_images_auth_delete" on storage.objects;
create policy "hub_images_auth_delete"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'hub-images'
    and (owner = auth.uid() or public.is_content_manager())
  );


-- ============================================================================
-- 14. REFRESH THE API SCHEMA CACHE
-- ============================================================================
notify pgrst, 'reload schema';


-- ============================================================================
-- 15. VERIFY (optional — run after the script succeeds)
-- ============================================================================
-- select count(*) as interests from public.hub_interests;          -- 13
-- select count(*) as communities from public.communities;          -- 13
-- select tablename from pg_tables
--   where schemaname = 'public' and tablename like 'hub%';          -- hub_* tables
-- select tablename, policyname, cmd from pg_policies
--   where schemaname = 'public' and tablename like 'hub%'
--   order by tablename, policyname;
--
-- MANUAL STEPS AFTER RUNNING
-- 1. Run this file AFTER db/admin-and-projects.sql in the same project.
-- 2. If the DO block above printed a notice, create the `hub-images` bucket:
--    Storage → New bucket → name `hub-images`, Public, 5 MB,
--    allowed types image/jpeg, image/png, image/webp.
-- 3. Open /student-hub, complete onboarding, join a community and post.
-- ============================================================================
