-- ============================================================================
-- News: posts with text, photos and videos, written by admins / content staff.
-- Public visitors read published posts; managers (admin or staff) write them.
-- ============================================================================

create table if not exists public.news_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 3 and 200),
  title_en text,
  slug text not null unique,
  summary text check (summary is null or char_length(summary) <= 400),
  summary_en text,
  body text,
  body_en text,
  category text not null default 'habari'
    check (category in ('habari', 'matukio', 'matangazo', 'mafanikio')),
  event_date date,
  location text,
  cover_image text,
  images jsonb not null default '[]'::jsonb,
  -- [{ "kind": "upload", "path": "...", "title": "..." }
  --  { "kind": "link",   "url": "https://youtube.com/...", "title": "..." }]
  videos jsonb not null default '[]'::jsonb,
  status public.content_status not null default 'draft',
  featured boolean not null default false,
  created_by uuid references auth.users (id) on delete set null default auth.uid(),
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint news_images_is_array check (jsonb_typeof(images) = 'array'),
  constraint news_videos_is_array check (jsonb_typeof(videos) = 'array'),
  constraint news_videos_max check (jsonb_array_length(videos) <= 6),
  constraint news_images_max check (jsonb_array_length(images) <= 12)
);

create index if not exists news_posts_status_idx on public.news_posts (status, published_at desc);
create index if not exists news_posts_category_idx on public.news_posts (category);

-- Set published_at when first published on insert too (touch_admin_content covers updates).
create or replace function public.news_set_published_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.status = 'published'::public.content_status and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;

drop trigger if exists news_posts_insert_published on public.news_posts;
create trigger news_posts_insert_published
  before insert on public.news_posts
  for each row execute function public.news_set_published_at();

drop trigger if exists news_posts_touch on public.news_posts;
create trigger news_posts_touch
  before update on public.news_posts
  for each row execute function public.touch_admin_content();

alter table public.news_posts enable row level security;

grant select on public.news_posts to anon, authenticated;
grant insert, update, delete on public.news_posts to authenticated;

drop policy if exists "news_read_published_or_manager" on public.news_posts;
create policy "news_read_published_or_manager"
  on public.news_posts for select to anon, authenticated
  using (
    status = 'published'::public.content_status
    or public.is_content_manager()
  );

drop policy if exists "news_manager_insert" on public.news_posts;
create policy "news_manager_insert"
  on public.news_posts for insert to authenticated
  with check (public.is_content_manager());

drop policy if exists "news_manager_update" on public.news_posts;
create policy "news_manager_update"
  on public.news_posts for update to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "news_manager_delete" on public.news_posts;
create policy "news_manager_delete"
  on public.news_posts for delete to authenticated
  using (public.is_content_manager());

-- ----------------------------------------------------------------------------
-- Storage: one public bucket for news photos and videos (50 MB per file).
-- ----------------------------------------------------------------------------
do $$
begin
  insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values (
    'news-media',
    'news-media',
    true,
    52428800,
    array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm', 'video/quicktime']
  )
  on conflict (id) do update
    set public = excluded.public,
        file_size_limit = excluded.file_size_limit,
        allowed_mime_types = excluded.allowed_mime_types;
exception
  when insufficient_privilege or undefined_table then
    raise notice 'Create the news-media bucket in Dashboard → Storage (public, 50 MB, images and mp4/webm/mov videos).';
end $$;

do $$
begin
  drop policy if exists "news_media_public_read" on storage.objects;
  create policy "news_media_public_read"
    on storage.objects for select to anon, authenticated
    using (bucket_id = 'news-media');

  drop policy if exists "news_media_manager_insert" on storage.objects;
  create policy "news_media_manager_insert"
    on storage.objects for insert to authenticated
    with check (bucket_id = 'news-media' and public.is_content_manager());

  drop policy if exists "news_media_manager_update" on storage.objects;
  create policy "news_media_manager_update"
    on storage.objects for update to authenticated
    using (bucket_id = 'news-media' and public.is_content_manager())
    with check (bucket_id = 'news-media' and public.is_content_manager());

  drop policy if exists "news_media_manager_delete" on storage.objects;
  create policy "news_media_manager_delete"
    on storage.objects for delete to authenticated
    using (bucket_id = 'news-media' and public.is_content_manager());
exception
  when insufficient_privilege or undefined_table then
    raise notice 'Storage policies for news-media could not be created automatically.';
end $$;

notify pgrst, 'reload schema';
