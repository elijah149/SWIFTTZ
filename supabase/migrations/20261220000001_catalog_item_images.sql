-- ============================================================================
-- Equipment Sourcing: one picture per catalogue item (e.g. "Resistors"),
-- uploaded by admins/staff so buyers see what they are ordering.
-- Files live in the existing public product-images bucket.
-- ============================================================================

create table if not exists public.catalog_item_images (
  category text not null check (char_length(category) between 2 and 60),
  item text not null check (char_length(item) between 1 and 80),
  image_path text not null check (char_length(image_path) between 3 and 300),
  updated_by uuid references auth.users (id) on delete set null default auth.uid(),
  updated_at timestamptz not null default now(),
  primary key (category, item)
);

create or replace function public.catalog_item_images_touch()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  new.updated_by := coalesce(auth.uid(), new.updated_by);
  return new;
end;
$$;

drop trigger if exists catalog_item_images_touch on public.catalog_item_images;
create trigger catalog_item_images_touch
  before insert or update on public.catalog_item_images
  for each row execute function public.catalog_item_images_touch();

alter table public.catalog_item_images enable row level security;

grant select on public.catalog_item_images to anon, authenticated;
grant insert, update, delete on public.catalog_item_images to authenticated;

drop policy if exists "catalog_item_images_read" on public.catalog_item_images;
create policy "catalog_item_images_read"
  on public.catalog_item_images for select to anon, authenticated
  using (true);

drop policy if exists "catalog_item_images_manager_insert" on public.catalog_item_images;
create policy "catalog_item_images_manager_insert"
  on public.catalog_item_images for insert to authenticated
  with check (public.is_content_manager());

drop policy if exists "catalog_item_images_manager_update" on public.catalog_item_images;
create policy "catalog_item_images_manager_update"
  on public.catalog_item_images for update to authenticated
  using (public.is_content_manager())
  with check (public.is_content_manager());

drop policy if exists "catalog_item_images_manager_delete" on public.catalog_item_images;
create policy "catalog_item_images_manager_delete"
  on public.catalog_item_images for delete to authenticated
  using (public.is_content_manager());

notify pgrst, 'reload schema';
