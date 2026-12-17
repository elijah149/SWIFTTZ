-- ============================================================================
-- SWIFT TECH — Admin panel, content (projects / shop / services / academy),
-- enquiries, community moderation, storage buckets and RLS.
--
-- RUN ORDER:
--   1. db/auth-and-roles.sql   (profiles, user_roles, contact_inquiries, has_role)
--   2. db/admin-and-projects.sql  (this file)
--
-- IMPORTANT: run this in the SQL Editor of the SAME Supabase project that the
-- app uses (`VITE_SUPABASE_URL` / `VITE_SUPABASE_PROJECT_ID`). If you run it on
-- another project, the app still reports "Could not find the table".
--
-- This file is idempotent: it is safe to run more than once.
-- Paste it in Supabase → SQL Editor, or run it with the Supabase CLI.
-- Manual follow-up steps are listed at the bottom of the file.
-- ============================================================================


-- ============================================================================
-- 1. ENUMS
-- ============================================================================
do $$
begin
  create type public.content_status as enum ('draft', 'published');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type public.moderation_status as enum ('visible', 'hidden');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type public.enquiry_status as enum ('new', 'handled');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type public.hub_restriction_kind as enum ('mute', 'ban');
exception when duplicate_object then null;
end $$;


-- ============================================================================
-- 2. PROFILES — email (for the users table) + active flag
-- ============================================================================
alter table public.profiles
  add column if not exists email text;

alter table public.profiles
  add column if not exists is_active boolean not null default true;

alter table public.profiles
  add column if not exists deactivated_at timestamptz;

alter table public.profiles
  add column if not exists deactivated_by uuid references auth.users (id) on delete set null;

create index if not exists profiles_is_active_idx on public.profiles (is_active);

-- Backfill the email of accounts that existed before this file was applied.
update public.profiles p
set email = u.email
from auth.users u
where u.id = p.id
  and p.email is distinct from u.email;

-- Re-create the sign-up trigger so every new profile also stores its email.
create or replace function public.handle_new_user_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(coalesce(new.email,''),'@',1)),
    new.raw_user_meta_data->>'avatar_url',
    new.email
  )
  on conflict (id) do update
    set email = coalesce(public.profiles.email, excluded.email),
        updated_at = now();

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

-- Keep profiles.email in sync when an admin changes an auth email.
create or replace function public.sync_profile_email()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.profiles
  set email = new.email, updated_at = now()
  where id = new.id;
  return new;
end;
$$;

drop trigger if exists on_auth_user_email_changed on auth.users;
create trigger on_auth_user_email_changed
  after update of email on auth.users
  for each row execute function public.sync_profile_email();


-- ============================================================================
-- 3. HELPERS (security definer — safe for anon visitors, no information leak)
-- ============================================================================

-- True only for a signed-in, active admin. Used inside definer functions.
create or replace function public.is_active_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (
      select p.is_active
      from public.profiles p
      where p.id = auth.uid()
    ),
    false
  )
  and public.is_admin(auth.uid())
$$;

-- True for a signed-in, active admin OR staff member.
-- Deactivated accounts lose write access immediately.
create or replace function public.is_content_manager()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (
      select p.is_active
      from public.profiles p
      where p.id = auth.uid()
    ),
    false
  )
  and (
    public.is_admin(auth.uid())
    or public.has_role(auth.uid(), 'staff'::public.user_role)
  )
$$;

revoke execute on function public.is_active_admin() from public;
revoke execute on function public.is_content_manager() from public;
-- anon needs EXECUTE because public read policies may evaluate the helper
-- before the `status = 'published'` branch; for anon auth.uid() is null so it
-- always returns false and never reveals who is an admin.
grant execute on function public.is_active_admin() to anon, authenticated, service_role;
grant execute on function public.is_content_manager() to anon, authenticated, service_role;


-- ============================================================================
-- 4. AUDIT LOG
-- ============================================================================
create table if not exists public.admin_audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users (id) on delete set null,
  action text not null,
  entity text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists admin_audit_log_created_idx on public.admin_audit_log (created_at desc);

alter table public.admin_audit_log enable row level security;

drop policy if exists "admin_audit_log_admin_read" on public.admin_audit_log;
create policy "admin_audit_log_admin_read"
  on public.admin_audit_log for select to authenticated
  using (public.is_active_admin());

revoke all on public.admin_audit_log from anon, authenticated;
grant select on public.admin_audit_log to authenticated;
grant all on public.admin_audit_log to service_role;


-- ============================================================================
-- 5. ROLE + ACTIVATION RPCs
--    Roles are ONLY changed through these security-definer functions.
--    Direct writes to public.user_roles are revoked from clients.
-- ============================================================================

-- Replace every role of a user with one role. Admin only.
-- An admin can never remove their own admin role.
create or replace function public.admin_set_user_role(
  _user_id uuid,
  _role public.user_role
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  actor uuid := auth.uid();
begin
  if actor is null or not public.is_active_admin() then
    raise exception 'Ni admin pekee anayeweza kubadilisha majukumu.'
      using errcode = '42501';
  end if;

  if _user_id = actor and _role <> 'admin'::public.user_role then
    raise exception 'Hauwezi kuondoa jukumu lako mwenyewe la admin.'
      using errcode = '42501';
  end if;

  if not exists (select 1 from public.profiles p where p.id = _user_id) then
    raise exception 'Mtumiaji huyu hapatikani.' using errcode = 'P0002';
  end if;

  delete from public.user_roles where user_id = _user_id;

  insert into public.user_roles (user_id, role)
  values (_user_id, _role)
  on conflict (user_id, role) do nothing;

  insert into public.admin_audit_log (actor_id, action, entity, entity_id, details)
  values (
    actor,
    'user.role_changed',
    'user_roles',
    _user_id::text,
    jsonb_build_object('role', _role)
  );
end;
$$;

-- Activate or deactivate an account. Admin only. Cannot deactivate self.
create or replace function public.admin_set_user_active(
  _user_id uuid,
  _active boolean
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  actor uuid := auth.uid();
begin
  if actor is null or not public.is_active_admin() then
    raise exception 'Ni admin pekee anayeweza kuzima au kuwasha akaunti.'
      using errcode = '42501';
  end if;

  if _user_id = actor and not _active then
    raise exception 'Hauwezi kuzima akaunti yako mwenyewe.'
      using errcode = '42501';
  end if;

  update public.profiles
  set is_active = _active,
      deactivated_at = case when _active then null else now() end,
      deactivated_by = case when _active then null else actor end,
      updated_at = now()
  where id = _user_id;

  if not found then
    raise exception 'Mtumiaji huyu hapatikani.' using errcode = 'P0002';
  end if;

  insert into public.admin_audit_log (actor_id, action, entity, entity_id, details)
  values (
    actor,
    case when _active then 'user.activated' else 'user.deactivated' end,
    'profiles',
    _user_id::text,
    '{}'::jsonb
  );
end;
$$;

revoke execute on function public.admin_set_user_role(uuid, public.user_role) from public, anon;
revoke execute on function public.admin_set_user_active(uuid, boolean) from public, anon;
grant execute on function public.admin_set_user_role(uuid, public.user_role) to authenticated, service_role;
grant execute on function public.admin_set_user_active(uuid, boolean) to authenticated, service_role;

-- No client-side role writes: only SELECT stays available to signed-in users.
revoke insert, update, delete on public.user_roles from anon, authenticated;
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;


-- ============================================================================
-- 6. CONTENT TABLES
--    Shared shape so the admin UI can reuse one editor:
--    title, slug, summary, description, category, status, featured, images,
--    cover_image, audit columns.
-- ============================================================================
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text,
  description text,
  category text,
  difficulty text,
  components jsonb not null default '[]'::jsonb,
  status public.content_status not null default 'draft',
  featured boolean not null default false,
  cover_image text,
  images jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint projects_components_is_array check (jsonb_typeof(components) = 'array'),
  constraint projects_images_is_array check (jsonb_typeof(images) = 'array')
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text,
  description text,
  category text,
  level text,
  duration text,
  price numeric(12, 2),
  stock integer,
  status public.content_status not null default 'draft',
  featured boolean not null default false,
  cover_image text,
  images jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint products_images_is_array check (jsonb_typeof(images) = 'array')
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text,
  description text,
  category text,
  level text,
  duration text,
  price numeric(12, 2),
  stock integer,
  status public.content_status not null default 'draft',
  featured boolean not null default false,
  cover_image text,
  images jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint services_images_is_array check (jsonb_typeof(images) = 'array')
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text,
  description text,
  category text,
  level text,
  duration text,
  price numeric(12, 2),
  stock integer,
  status public.content_status not null default 'draft',
  featured boolean not null default false,
  cover_image text,
  images jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint courses_images_is_array check (jsonb_typeof(images) = 'array')
);

create index if not exists projects_status_idx on public.projects (status);
create index if not exists projects_featured_idx on public.projects (featured);
create index if not exists products_status_idx on public.products (status);
create index if not exists services_status_idx on public.services (status);
create index if not exists courses_status_idx on public.courses (status);

-- updated_at / updated_by are always written by the database, never by the client.
create or replace function public.touch_admin_content()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  if new.status = 'published'::public.content_status
     and (old.status is distinct from 'published'::public.content_status)
     and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;

drop trigger if exists projects_touch on public.projects;
create trigger projects_touch
  before update on public.projects
  for each row execute function public.touch_admin_content();

drop trigger if exists products_touch on public.products;
create trigger products_touch
  before update on public.products
  for each row execute function public.touch_admin_content();

drop trigger if exists services_touch on public.services;
create trigger services_touch
  before update on public.services
  for each row execute function public.touch_admin_content();

drop trigger if exists courses_touch on public.courses;
create trigger courses_touch
  before update on public.courses
  for each row execute function public.touch_admin_content();


-- ============================================================================
-- 7. ENQUIRIES — handled flag + audit
-- ============================================================================
alter table public.contact_inquiries
  add column if not exists status public.enquiry_status not null default 'new';

alter table public.contact_inquiries
  add column if not exists handled_at timestamptz;

alter table public.contact_inquiries
  add column if not exists handled_by uuid references auth.users (id) on delete set null;

alter table public.contact_inquiries
  add column if not exists admin_notes text;

create index if not exists contact_inquiries_status_idx on public.contact_inquiries (status);


-- ============================================================================
-- 8. COMMUNITY MODERATION
-- ============================================================================
create table if not exists public.discussions (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  body text,
  status public.moderation_status not null default 'visible',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

create table if not exists public.discussion_comments (
  id uuid primary key default gen_random_uuid(),
  discussion_id uuid not null references public.discussions (id) on delete cascade,
  author_id uuid not null references auth.users (id) on delete cascade,
  body text not null,
  status public.moderation_status not null default 'visible',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

create index if not exists discussions_status_idx on public.discussions (status);
create index if not exists discussions_author_idx on public.discussions (author_id);
create index if not exists discussion_comments_discussion_idx on public.discussion_comments (discussion_id);
create index if not exists discussion_comments_status_idx on public.discussion_comments (status);

create table if not exists public.hub_restrictions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind public.hub_restriction_kind not null,
  reason text,
  expires_at timestamptz,
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);

create unique index if not exists hub_restrictions_one_active
  on public.hub_restrictions (user_id, kind)
  where revoked_at is null;

create index if not exists hub_restrictions_user_idx on public.hub_restrictions (user_id);

-- A muted/banned student cannot post while an active restriction exists.
create or replace function public.can_post_in_hub()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select not exists (
    select 1
    from public.hub_restrictions r
    where r.user_id = auth.uid()
      and r.revoked_at is null
      and (r.expires_at is null or r.expires_at > now())
  )
$$;

revoke execute on function public.can_post_in_hub() from public;
grant execute on function public.can_post_in_hub() to authenticated, service_role;

-- Discussion helpers keep the moderation page simple.
create or replace function public.touch_discussion()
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

drop trigger if exists discussions_touch on public.discussions;
create trigger discussions_touch
  before update on public.discussions
  for each row execute function public.touch_discussion();

drop trigger if exists discussion_comments_touch on public.discussion_comments;
create trigger discussion_comments_touch
  before update on public.discussion_comments
  for each row execute function public.touch_discussion();


-- ============================================================================
-- 9. GRANTS
--    Write access is granted broadly, then narrowed by RLS below.
-- ============================================================================
grant select on public.projects, public.products, public.services, public.courses
  to anon, authenticated;
grant insert, update, delete on public.projects, public.products, public.services, public.courses
  to authenticated;
grant all on public.projects, public.products, public.services, public.courses
  to service_role;

grant select on public.discussions, public.discussion_comments to authenticated;
grant insert, update, delete on public.discussions, public.discussion_comments to authenticated;
grant all on public.discussions, public.discussion_comments to service_role;

grant select, insert, update, delete on public.hub_restrictions to authenticated;
grant all on public.hub_restrictions to service_role;

grant update, delete on public.contact_inquiries to authenticated;
grant all on public.contact_inquiries to service_role;

-- Keep the auth tables usable even if a previous policy edit removed a grant.
-- (auth-and-roles.sql already grants these; repeating them is harmless.)
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select on public.user_roles to authenticated;
grant insert on public.contact_inquiries to anon, authenticated;
grant select, update, delete on public.contact_inquiries to authenticated;
grant all on public.profiles, public.user_roles, public.contact_inquiries to service_role;


-- ============================================================================
-- 10. ROW LEVEL SECURITY
-- ============================================================================
alter table public.projects enable row level security;
alter table public.products enable row level security;
alter table public.services enable row level security;
alter table public.courses enable row level security;
alter table public.discussions enable row level security;
alter table public.discussion_comments enable row level security;
alter table public.hub_restrictions enable row level security;

-- Projects ------------------------------------------------------------------
drop policy if exists "projects_read_published_or_manager" on public.projects;
create policy "projects_read_published_or_manager"
  on public.projects for select to anon, authenticated
  using (
    status = 'published'::public.content_status
    or public.is_content_manager()
  );

drop policy if exists "projects_manager_insert" on public.projects;
create policy "projects_manager_insert"
  on public.projects for insert to authenticated
  with check (public.is_content_manager());

drop policy if exists "projects_manager_update" on public.projects;
create policy "projects_manager_update"
  on public.projects for update to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "projects_manager_delete" on public.projects;
create policy "projects_manager_delete"
  on public.projects for delete to authenticated
  using (public.is_content_manager());

-- Products ------------------------------------------------------------------
drop policy if exists "products_read_published_or_manager" on public.products;
create policy "products_read_published_or_manager"
  on public.products for select to anon, authenticated
  using (
    status = 'published'::public.content_status
    or public.is_content_manager()
  );

drop policy if exists "products_manager_insert" on public.products;
create policy "products_manager_insert"
  on public.products for insert to authenticated
  with check (public.is_content_manager());

drop policy if exists "products_manager_update" on public.products;
create policy "products_manager_update"
  on public.products for update to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "products_manager_delete" on public.products;
create policy "products_manager_delete"
  on public.products for delete to authenticated
  using (public.is_content_manager());

-- Services ------------------------------------------------------------------
drop policy if exists "services_read_published_or_manager" on public.services;
create policy "services_read_published_or_manager"
  on public.services for select to anon, authenticated
  using (
    status = 'published'::public.content_status
    or public.is_content_manager()
  );

drop policy if exists "services_manager_insert" on public.services;
create policy "services_manager_insert"
  on public.services for insert to authenticated
  with check (public.is_content_manager());

drop policy if exists "services_manager_update" on public.services;
create policy "services_manager_update"
  on public.services for update to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "services_manager_delete" on public.services;
create policy "services_manager_delete"
  on public.services for delete to authenticated
  using (public.is_content_manager());

-- Courses (Academy) ---------------------------------------------------------
drop policy if exists "courses_read_published_or_manager" on public.courses;
create policy "courses_read_published_or_manager"
  on public.courses for select to anon, authenticated
  using (
    status = 'published'::public.content_status
    or public.is_content_manager()
  );

drop policy if exists "courses_manager_insert" on public.courses;
create policy "courses_manager_insert"
  on public.courses for insert to authenticated
  with check (public.is_content_manager());

drop policy if exists "courses_manager_update" on public.courses;
create policy "courses_manager_update"
  on public.courses for update to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "courses_manager_delete" on public.courses;
create policy "courses_manager_delete"
  on public.courses for delete to authenticated
  using (public.is_content_manager());

-- Profiles: staff need the directory for moderation -------------------------
drop policy if exists "profiles_select_staff" on public.profiles;
create policy "profiles_select_staff"
  on public.profiles for select to authenticated
  using (
    public.is_admin((select auth.uid()))
    or public.has_role((select auth.uid()), 'staff'::public.user_role)
  );

-- Enquiries: admin and staff can handle and delete -------------------------
drop policy if exists "contact_inquiries_update_admin_staff" on public.contact_inquiries;
create policy "contact_inquiries_update_admin_staff"
  on public.contact_inquiries for update to authenticated
  using (
    public.is_admin((select auth.uid()))
    or public.has_role((select auth.uid()), 'staff'::public.user_role)
  )
  with check (
    public.is_admin((select auth.uid()))
    or public.has_role((select auth.uid()), 'staff'::public.user_role)
  );

drop policy if exists "contact_inquiries_delete_admin" on public.contact_inquiries;
create policy "contact_inquiries_delete_admin"
  on public.contact_inquiries for delete to authenticated
  using (public.is_admin((select auth.uid())));

-- Discussions ---------------------------------------------------------------
drop policy if exists "discussions_read" on public.discussions;
create policy "discussions_read"
  on public.discussions for select to authenticated
  using (
    status = 'visible'::public.moderation_status
    or public.is_content_manager()
  );

drop policy if exists "discussions_insert" on public.discussions;
create policy "discussions_insert"
  on public.discussions for insert to authenticated
  with check (
    author_id = (select auth.uid())
    and public.can_post_in_hub()
  );

drop policy if exists "discussions_update_manager" on public.discussions;
create policy "discussions_update_manager"
  on public.discussions for update to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "discussions_delete" on public.discussions;
create policy "discussions_delete"
  on public.discussions for delete to authenticated
  using (
    public.is_content_manager()
    or (author_id = (select auth.uid()) and status = 'visible'::public.moderation_status)
  );

-- Comments ------------------------------------------------------------------
drop policy if exists "comments_read" on public.discussion_comments;
create policy "comments_read"
  on public.discussion_comments for select to authenticated
  using (
    status = 'visible'::public.moderation_status
    or public.is_content_manager()
  );

drop policy if exists "comments_insert" on public.discussion_comments;
create policy "comments_insert"
  on public.discussion_comments for insert to authenticated
  with check (
    author_id = (select auth.uid())
    and public.can_post_in_hub()
  );

drop policy if exists "comments_update_manager" on public.discussion_comments;
create policy "comments_update_manager"
  on public.discussion_comments for update to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "comments_delete" on public.discussion_comments;
create policy "comments_delete"
  on public.discussion_comments for delete to authenticated
  using (public.is_content_manager());

-- Restrictions --------------------------------------------------------------
drop policy if exists "hub_restrictions_read" on public.hub_restrictions;
create policy "hub_restrictions_read"
  on public.hub_restrictions for select to authenticated
  using (
    user_id = (select auth.uid())
    or public.is_content_manager()
  );

drop policy if exists "hub_restrictions_manager_write" on public.hub_restrictions;
create policy "hub_restrictions_manager_write"
  on public.hub_restrictions for all to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());


-- ============================================================================
-- 11. STORAGE BUCKETS
--     One public-read bucket per content type. Public can read images;
--     only active admins/staff can upload, replace or delete.
-- ============================================================================
do $$
begin
  insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values
    ('project-images', 'project-images', true, 5242880, array['image/jpeg','image/png','image/webp']),
    ('product-images', 'product-images', true, 5242880, array['image/jpeg','image/png','image/webp']),
    ('service-images', 'service-images', true, 5242880, array['image/jpeg','image/png','image/webp']),
    ('course-images', 'course-images', true, 5242880, array['image/jpeg','image/png','image/webp'])
  on conflict (id) do update
    set public = excluded.public,
        file_size_limit = excluded.file_size_limit,
        allowed_mime_types = excluded.allowed_mime_types;
exception
  when insufficient_privilege or undefined_table then
    raise notice 'Storage buckets could not be created automatically. Create them in Dashboard → Storage: project-images, product-images, service-images, course-images (public, 5 MB, image/jpeg, image/png, image/webp).';
end $$;

drop policy if exists "swift_media_public_read" on storage.objects;
create policy "swift_media_public_read"
  on storage.objects for select to anon, authenticated
  using (
    bucket_id in ('project-images', 'product-images', 'service-images', 'course-images')
  );

drop policy if exists "swift_media_manager_insert" on storage.objects;
create policy "swift_media_manager_insert"
  on storage.objects for insert to authenticated
  with check (
    bucket_id in ('project-images', 'product-images', 'service-images', 'course-images')
    and public.is_content_manager()
  );

drop policy if exists "swift_media_manager_update" on storage.objects;
create policy "swift_media_manager_update"
  on storage.objects for update to authenticated
  using (
    bucket_id in ('project-images', 'product-images', 'service-images', 'course-images')
    and public.is_content_manager()
  )
  with check (
    bucket_id in ('project-images', 'product-images', 'service-images', 'course-images')
    and public.is_content_manager()
  );

drop policy if exists "swift_media_manager_delete" on storage.objects;
create policy "swift_media_manager_delete"
  on storage.objects for delete to authenticated
  using (
    bucket_id in ('project-images', 'product-images', 'service-images', 'course-images')
    and public.is_content_manager()
  );


-- ============================================================================
-- 12. REFRESH THE API SCHEMA CACHE
--     Without this, PostgREST can keep returning PGRST205 ("Could not find the
--     table") for a short while after the tables are created.
-- ============================================================================
notify pgrst, 'reload schema';


-- ============================================================================
-- 13. VERIFY (optional — run these to confirm the setup)
-- ============================================================================
-- select tablename, policyname, cmd, roles from pg_policies
--   where schemaname = 'public'
--     and tablename in ('projects','products','services','courses','discussions',
--                       'discussion_comments','hub_restrictions','contact_inquiries')
--   order by tablename, policyname;
--
-- select id, public, file_size_limit from storage.buckets
--   where id like '%images';
--
-- ============================================================================
-- MANUAL STEPS AFTER RUNNING THIS FILE
-- ============================================================================
-- 1. Storage buckets.
--    This file inserts the buckets directly. If the SQL editor rejects writes to
--    the `storage` schema, create them by hand:
--      Dashboard → Storage → New bucket → name exactly:
--        project-images, product-images, service-images, course-images
--      For each: enable "Public bucket", set file size limit 5 MB and allowed
--      MIME types image/jpeg, image/png, image/webp.
--    The bucket policies in section 11 are still required and are safe to re-run.
--
-- 2. Promote your own account (run AFTER you sign up):
--      update public.user_roles set role = 'admin'::public.user_role
--      where user_id = (select id from auth.users where email = 'YOUR_EMAIL');
--      -- If you have no role row yet:
--      insert into public.user_roles (user_id, role)
--      select id, 'admin'::public.user_role from auth.users
--      where email = 'YOUR_EMAIL'
--      on conflict (user_id, role) do nothing;
--
-- 3. Table Editor check.
--    Confirm that profiles now has `email` and `is_active`, and that the new
--    projects / products / services / courses tables exist.
--
-- 4. Realtime (optional).
--    Not enabled by this file; the admin panel reloads data after every action.
-- ============================================================================
