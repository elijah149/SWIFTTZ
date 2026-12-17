-- ============================================================================
-- SwiftTech Tz — upload course materials straight from a computer
--   * Private bucket "course-materials" (max 50 MB a file).
--   * course_materials gets file_path / file_name / file_size; url stays for links.
--   * A file can be downloaded by exactly the people who can see its material row
--     (members-only files only by enrolled learners); only admin/staff upload.
-- Idempotent: safe to run more than once.
-- ============================================================================

alter table public.course_materials add column if not exists file_path text;
alter table public.course_materials add column if not exists file_name text;
alter table public.course_materials add column if not exists file_size bigint;
alter table public.course_materials alter column url drop not null;

alter table public.course_materials drop constraint if exists course_materials_source_check;
alter table public.course_materials add constraint course_materials_source_check check (
  (file_path is not null and char_length(file_path) <= 400)
  or (url is not null and url ~* '^https?://')
);

create unique index if not exists course_materials_file_path_key
  on public.course_materials (file_path) where file_path is not null;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'course-materials',
  'course-materials',
  false,
  52428800,
  array[
    'application/pdf',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.oasis.opendocument.text',
    'application/vnd.oasis.opendocument.spreadsheet',
    'application/vnd.oasis.opendocument.presentation',
    'application/zip',
    'application/x-zip-compressed',
    'application/octet-stream',
    'text/plain',
    'text/csv',
    'text/x-python',
    'text/x-c',
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/svg+xml',
    'video/mp4',
    'audio/mpeg'
  ]
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "course_material_files_read" on storage.objects;
create policy "course_material_files_read" on storage.objects
  for select to anon, authenticated
  using (
    bucket_id = 'course-materials'
    and (
      public.is_content_manager()
      -- course_materials' own RLS decides who may see the row, so the file
      -- follows the same rule (published course, members-only => enrolled)
      or exists (select 1 from public.course_materials m where m.file_path = storage.objects.name)
    )
  );

drop policy if exists "course_material_files_insert" on storage.objects;
create policy "course_material_files_insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'course-materials' and public.is_content_manager());

drop policy if exists "course_material_files_update" on storage.objects;
create policy "course_material_files_update" on storage.objects
  for update to authenticated
  using (bucket_id = 'course-materials' and public.is_content_manager())
  with check (bucket_id = 'course-materials' and public.is_content_manager());

drop policy if exists "course_material_files_delete" on storage.objects;
create policy "course_material_files_delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'course-materials' and public.is_content_manager());

notify pgrst, 'reload schema';
