-- SWIFT TECH — Foundation draft: authentication, profiles, roles, permissions,
-- employees, invitations and audit logs.
--
-- This is a REVIEW DRAFT, not an applied migration. It is applied through the
-- database migration tool once a Supabase project is connected to this Lovable
-- project (see roadmap.md, Stage 2). Products, orders, academy and storage
-- buckets are deliberately left for later stages.

-- ============================================================
-- 1. ENUMS
-- ============================================================
create type public.account_type as enum ('employee', 'customer');
create type public.account_status as enum ('active', 'suspended', 'pending');
create type public.invitation_status as enum ('pending', 'accepted', 'revoked', 'expired');

-- ============================================================
-- 2. ACCESS CONTROL TABLES
-- ============================================================
create table public.roles (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  name text not null,
  description text,
  is_system boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.permissions (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table public.role_permissions (
  role_id uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  primary key (role_id, permission_id)
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete cascade,
  granted_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (user_id, role_id)
);

create index user_roles_user_id_idx on public.user_roles (user_id);
create index user_roles_role_id_idx on public.user_roles (role_id);

-- ============================================================
-- 3. PEOPLE TABLES
-- ============================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  phone text,
  account_type public.account_type not null default 'customer',
  status public.account_status not null default 'active',
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index profiles_account_type_idx on public.profiles (account_type);
create index profiles_status_idx on public.profiles (status);

create table public.employee_departments (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now()
);

create table public.employee_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  employee_code text not null unique,
  department_id uuid references public.employee_departments(id) on delete set null,
  job_title text,
  hired_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index employee_profiles_department_idx on public.employee_profiles (department_id);

create table public.invitations (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  role_id uuid references public.roles(id) on delete set null,
  department_id uuid references public.employee_departments(id) on delete set null,
  job_title text,
  token uuid not null default gen_random_uuid(),
  status public.invitation_status not null default 'pending',
  invited_by uuid references auth.users(id) on delete set null,
  accepted_by uuid references auth.users(id) on delete set null,
  expires_at timestamptz not null default (now() + interval '14 days'),
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);

create index invitations_email_idx on public.invitations (email);
create index invitations_status_idx on public.invitations (status);
create unique index invitations_active_token_idx on public.invitations (token)
  where status = 'pending';

create table public.activity_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index activity_logs_actor_idx on public.activity_logs (actor_id);
create index activity_logs_created_idx on public.activity_logs (created_at desc);

-- ============================================================
-- 4. GRANTS (required — Supabase does not grant public-schema access by default)
--    Write access is granted broadly here and narrowed by the RLS policies below:
--    a signed-in user can only ever change rows their role is allowed to change.
-- ============================================================
grant select, insert, update, delete on public.roles to authenticated;
grant all on public.roles to service_role;

grant select, insert, update, delete on public.permissions to authenticated;
grant all on public.permissions to service_role;

grant select, insert, update, delete on public.role_permissions to authenticated;
grant all on public.role_permissions to service_role;

grant select, insert, update, delete on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

grant select on public.profiles to authenticated;
grant update on public.profiles to authenticated;
grant all on public.profiles to service_role;

grant select, insert, update, delete on public.employee_departments to authenticated;
grant all on public.employee_departments to service_role;

grant select, insert, update, delete on public.employee_profiles to authenticated;
grant all on public.employee_profiles to service_role;

grant select, insert, update on public.invitations to authenticated;
grant all on public.invitations to service_role;

grant select, insert on public.activity_logs to authenticated;
grant all on public.activity_logs to service_role;

-- ============================================================
-- 5. SECURITY DEFINER HELPERS
--    Read role/permission data regardless of RLS so policies never recurse.
-- ============================================================
create or replace function public.has_role(_user_id uuid, _role_key text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles ur
    join public.roles r on r.id = ur.role_id
    where ur.user_id = _user_id
      and r.key = _role_key
  )
$$;

create or replace function public.has_permission(_user_id uuid, _permission_key text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles ur
    join public.role_permissions rp on rp.role_id = ur.role_id
    join public.permissions p on p.id = rp.permission_id
    where ur.user_id = _user_id
      and p.key = _permission_key
  )
$$;

create or replace function public.is_service_role()
returns boolean
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  return coalesce(
    (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role'),
    ''
  ) = 'service_role';
exception
  when others then
    return false;
end;
$$;

revoke execute on function public.has_role(uuid, text) from public, anon;
revoke execute on function public.has_permission(uuid, text) from public, anon;
revoke execute on function public.is_service_role() from public, anon;

grant execute on function public.has_role(uuid, text) to authenticated, service_role;
grant execute on function public.has_permission(uuid, text) to authenticated, service_role;
grant execute on function public.is_service_role() to authenticated, service_role;

-- ============================================================
-- 6. ROW LEVEL SECURITY
-- ============================================================
alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.user_roles enable row level security;
alter table public.profiles enable row level security;
alter table public.employee_departments enable row level security;
alter table public.employee_profiles enable row level security;
alter table public.invitations enable row level security;
alter table public.activity_logs enable row level security;

-- roles: everyone signed in can see the list; only Super Admin changes it
create policy "Signed in users can view roles"
  on public.roles for select to authenticated
  using (true);

create policy "Super admin manages roles"
  on public.roles for all to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin')))
  with check ((select public.has_role((select auth.uid()), 'super_admin')));

-- permissions: read-only for the app; Super Admin maintains them
create policy "Signed in users can view permissions"
  on public.permissions for select to authenticated
  using (true);

create policy "Super admin manages permissions"
  on public.permissions for all to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin')))
  with check ((select public.has_role((select auth.uid()), 'super_admin')));

create policy "Signed in users can view role permissions"
  on public.role_permissions for select to authenticated
  using (true);

create policy "Super admin manages role permissions"
  on public.role_permissions for all to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin')))
  with check ((select public.has_role((select auth.uid()), 'super_admin')));

-- user_roles: a user sees their own assignments; only Super Admin changes anyone's
create policy "Users see own role assignments"
  on public.user_roles for select to authenticated
  using ((select auth.uid()) = user_id or (select public.has_role((select auth.uid()), 'super_admin')));

create policy "Super admin assigns roles"
  on public.user_roles for insert to authenticated
  with check ((select public.has_role((select auth.uid()), 'super_admin')));

create policy "Super admin removes roles"
  on public.user_roles for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin')));

create policy "Super admin updates roles"
  on public.user_roles for update to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin')))
  with check ((select public.has_role((select auth.uid()), 'super_admin')));

-- profiles: own row always; staff directory for those who manage people
create policy "Users read own or managed profiles"
  on public.profiles for select to authenticated
  using (
    (select auth.uid()) = id
    or (select public.has_role((select auth.uid()), 'super_admin'))
    or (select public.has_permission((select auth.uid()), 'manage_users'))
  );

create policy "Users update own profile"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- employee_departments: readable by staff, maintained by Super Admin
create policy "Signed in users can view departments"
  on public.employee_departments for select to authenticated
  using (true);

create policy "Super admin manages departments"
  on public.employee_departments for all to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin')))
  with check ((select public.has_role((select auth.uid()), 'super_admin')));

-- employee_profiles: own record; managers see and edit the rest
create policy "Staff read own or managed employee records"
  on public.employee_profiles for select to authenticated
  using (
    (select auth.uid()) = user_id
    or (select public.has_role((select auth.uid()), 'super_admin'))
    or (select public.has_permission((select auth.uid()), 'manage_users'))
  );

create policy "Managers create employee records"
  on public.employee_profiles for insert to authenticated
  with check (
    (select public.has_role((select auth.uid()), 'super_admin'))
    or (select public.has_permission((select auth.uid()), 'manage_users'))
  );

create policy "Managers update employee records"
  on public.employee_profiles for update to authenticated
  using (
    (select auth.uid()) = user_id
    or (select public.has_role((select auth.uid()), 'super_admin'))
    or (select public.has_permission((select auth.uid()), 'manage_users'))
  )
  with check (
    (select auth.uid()) = user_id
    or (select public.has_role((select auth.uid()), 'super_admin'))
    or (select public.has_permission((select auth.uid()), 'manage_users'))
  );

create policy "Super admin deletes employee records"
  on public.employee_profiles for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin')));

-- invitations: the inviter and Super Admin can see them; only Super Admin manages them
create policy "Inviters see their invitations"
  on public.invitations for select to authenticated
  using (
    (select auth.uid()) = invited_by
    or (select public.has_role((select auth.uid()), 'super_admin'))
  );

create policy "Managers create invitations"
  on public.invitations for insert to authenticated
  with check (
    (select public.has_role((select auth.uid()), 'super_admin'))
    or (select public.has_permission((select auth.uid()), 'manage_users'))
  );

create policy "Managers update invitations"
  on public.invitations for update to authenticated
  using (
    (select auth.uid()) = invited_by
    or (select public.has_role((select auth.uid()), 'super_admin'))
  )
  with check (
    (select auth.uid()) = invited_by
    or (select public.has_role((select auth.uid()), 'super_admin'))
  );

-- activity_logs: anyone signed in can record their own actions; only Super Admin reads them
create policy "Users log own activity"
  on public.activity_logs for insert to authenticated
  with check ((select auth.uid()) = actor_id);

create policy "Super admin reads activity logs"
  on public.activity_logs for select to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin')));

-- ============================================================
-- 7. TRIGGERS
-- ============================================================
-- A profile is created for every new auth user, always as a customer.
-- No public sign-up path can ever produce an employee or an admin.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url, account_type)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      split_part(coalesce(new.email, ''), '@', 1)
    ),
    new.raw_user_meta_data->>'avatar_url',
    'customer'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Keep account_type and status out of a user's own hands.
create or replace function public.protect_profile_privileged_columns()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (
    new.account_type is distinct from old.account_type
    or new.status is distinct from old.status
  ) and not (
    (select public.is_service_role())
    or (select public.has_role((select auth.uid()), 'super_admin'))
  ) then
    new.account_type := old.account_type;
    new.status := old.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_privileged_columns_guard
  before update on public.profiles
  for each row execute function public.protect_profile_privileged_columns();

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger employee_profiles_set_updated_at
  before update on public.employee_profiles
  for each row execute function public.set_updated_at();

-- ============================================================
-- 8. SEED: permissions, roles and the Super Admin's permission set
-- ============================================================
insert into public.permissions (key, description) values
  ('view', 'View information'),
  ('create', 'Create records'),
  ('edit', 'Edit records'),
  ('delete', 'Delete records'),
  ('approve', 'Approve or reject requests'),
  ('export', 'Export data and reports'),
  ('manage_users', 'Invite and manage people'),
  ('manage_settings', 'Change company settings')
on conflict (key) do nothing;

insert into public.roles (key, name, description, is_system) values
  ('super_admin', 'Super Admin', 'Complete system control', true),
  ('operations_manager', 'Operations Manager', 'Operational management', false),
  ('sales_manager', 'Sales Manager', 'Sales and customer management', false),
  ('inventory_manager', 'Inventory Manager', 'Products, stock and suppliers', false),
  ('finance_officer', 'Finance Officer', 'Financial records and payment reports', false),
  ('engineering_lead', 'Engineering Lead', 'Engineering services and projects', false),
  ('engineer_technician', 'Engineer / Technician', 'Assigned engineering projects', false),
  ('academy_manager', 'Academy Manager', 'Courses and learning content', false),
  ('content_manager', 'Content Manager', 'Website content and media', false),
  ('customer_support', 'Customer Support', 'Customer enquiries and support', false)
on conflict (key) do nothing;

-- Super Admin holds every permission.
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
cross join public.permissions p
where r.key = 'super_admin'
on conflict do nothing;

-- Starting point for the other roles; the Super Admin can change any of it.
insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
join public.permissions p on p.key in ('view', 'create', 'edit', 'approve', 'export')
where r.key in ('operations_manager', 'sales_manager')
on conflict do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
join public.permissions p on p.key in ('view', 'create', 'edit', 'delete', 'export')
where r.key = 'inventory_manager'
on conflict do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
join public.permissions p on p.key in ('view', 'export', 'approve')
where r.key = 'finance_officer'
on conflict do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
join public.permissions p on p.key in ('view', 'create', 'edit', 'delete', 'approve')
where r.key = 'engineering_lead'
on conflict do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
join public.permissions p on p.key in ('view', 'create', 'edit')
where r.key = 'engineer_technician'
on conflict do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
join public.permissions p on p.key in ('view', 'create', 'edit', 'delete')
where r.key in ('academy_manager', 'content_manager')
on conflict do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
join public.permissions p on p.key in ('view', 'create', 'edit')
where r.key = 'customer_support'
on conflict do nothing;

insert into public.employee_departments (name) values
  ('Operations'),
  ('Sales'),
  ('Inventory'),
  ('Finance'),
  ('Engineering'),
  ('Academy'),
  ('Content'),
  ('Customer Support')
on conflict (name) do nothing;
