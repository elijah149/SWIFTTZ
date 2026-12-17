-- ============================================================
-- SWIFT TECH — Auth, profiles, roles (admin/staff/student)
-- Paste this into Supabase SQL Editor (run once in order).
-- Do NOT run via app migrations tool here; this file is for manual run.
-- ============================================================

-- 1) Enums
create type public.user_role as enum ('admin', 'staff', 'student');

-- 2) Profiles table (no role column here to avoid privilege escalation)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3) User roles table (separate)
create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.user_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

create index if not exists user_roles_user_id_idx on public.user_roles (user_id);
create index if not exists user_roles_role_idx on public.user_roles (role);

-- 4) Contact inquiries (for contact form)
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists contact_inquiries_created_idx on public.contact_inquiries (created_at desc);

-- 5) Grants
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
-- Only service_role or admin via RPC/policies can manage user_roles (we control via policies below)

grant insert on public.contact_inquiries to anon, authenticated;
grant select on public.contact_inquiries to authenticated;
grant all on public.contact_inquiries to service_role;

-- 6) has_role function (security definer)
create or replace function public.has_role(_user_id uuid, _role public.user_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

revoke execute on function public.has_role(uuid, public.user_role) from public, anon;
grant execute on function public.has_role(uuid, public.user_role) to authenticated, service_role;

-- Helper: is admin
create or replace function public.is_admin(_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.has_role(_user_id, 'admin'::public.user_role)
$$;

revoke execute on function public.is_admin(uuid) from public, anon;
grant execute on function public.is_admin(uuid) to authenticated, service_role;

-- 7) Trigger: create profile + assign student role on signup
create or replace function public.handle_new_user_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(coalesce(new.email,''),'@',1)),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;

  insert into public.user_roles (user_id, role)
  values (new.id, 'student'::public.user_role)
  on conflict (user_id, role) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_roles on auth.users;
create trigger on_auth_user_created_roles
  after insert on auth.users
  for each row execute function public.handle_new_user_role();

-- 8) RLS
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.contact_inquiries enable row level security;

-- profiles policies
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or public.is_admin((select auth.uid())));

drop policy if exists "profiles_update_own_or_admin" on public.profiles;
create policy "profiles_update_own_or_admin"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()) or public.is_admin((select auth.uid())))
  with check (id = (select auth.uid()) or public.is_admin((select auth.uid())));

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert to authenticated
  with check (id = (select auth.uid()));

-- user_roles policies
drop policy if exists "user_roles_select_own_or_admin" on public.user_roles;
create policy "user_roles_select_own_or_admin"
  on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin((select auth.uid())));

-- Only admins can insert/update/delete roles (enforced by policy)
drop policy if exists "user_roles_admin_insert" on public.user_roles;
create policy "user_roles_admin_insert"
  on public.user_roles for insert to authenticated
  with check (public.is_admin((select auth.uid())));

drop policy if exists "user_roles_admin_update" on public.user_roles;
create policy "user_roles_admin_update"
  on public.user_roles for update to authenticated
  using (public.is_admin((select auth.uid())))
  with check (public.is_admin((select auth.uid())));

drop policy if exists "user_roles_admin_delete" on public.user_roles;
create policy "user_roles_admin_delete"
  on public.user_roles for delete to authenticated
  using (public.is_admin((select auth.uid())));

-- contact_inquiries policies
drop policy if exists "contact_inquiries_insert_any" on public.contact_inquiries;
create policy "contact_inquiries_insert_any"
  on public.contact_inquiries for insert to anon, authenticated
  with check (true);

drop policy if exists "contact_inquiries_select_admin_staff" on public.contact_inquiries;
create policy "contact_inquiries_select_admin_staff"
  on public.contact_inquiries for select to authenticated
  using (public.is_admin((select auth.uid())) or public.has_role((select auth.uid()), 'staff'::public.user_role));

-- 9) PROMOTION (run AFTER you sign up, in Supabase SQL Editor)
-- Replace the emails below with real ones, then run.
-- Works also for users who signed up BEFORE this file was applied.
--
-- --- Make YOUR account admin ---
-- insert into public.profiles (id, full_name)
-- select id, coalesce(raw_user_meta_data->>'full_name', split_part(coalesce(email,''),'@',1))
-- from auth.users
-- where email = 'YOUR_EMAIL@example.com'
-- on conflict (id) do nothing;
--
-- delete from public.user_roles
-- where user_id = (select id from auth.users where email = 'YOUR_EMAIL@example.com')
--   and role = 'student'::public.user_role;
--
-- insert into public.user_roles (user_id, role)
-- select id, 'admin'::public.user_role
-- from auth.users
-- where email = 'YOUR_EMAIL@example.com'
-- on conflict (user_id, role) do nothing;
--
-- --- Make another account staff (optional) ---
-- insert into public.profiles (id, full_name)
-- select id, coalesce(raw_user_meta_data->>'full_name', split_part(coalesce(email,''),'@',1))
-- from auth.users
-- where email = 'SOME_STAFF_EMAIL@example.com'
-- on conflict (id) do nothing;
--
-- delete from public.user_roles
-- where user_id = (select id from auth.users where email = 'SOME_STAFF_EMAIL@example.com')
--   and role = 'student'::public.user_role;
--
-- insert into public.user_roles (user_id, role)
-- select id, 'staff'::public.user_role
-- from auth.users
-- where email = 'SOME_STAFF_EMAIL@example.com'
-- on conflict (user_id, role) do nothing;
-- ============================================================