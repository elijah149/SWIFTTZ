-- ============================================================================
-- SwiftTech Tz — Newsletter sign-ups
--   Visitors leave an email on the home page to hear about new equipment,
--   kits and courses. Anyone can sign up; only admins can read or remove the
--   list. Signing up twice with the same email is not an error.
-- Idempotent: safe to run more than once.
-- ============================================================================

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 255),
  language text not null default 'sw' check (language in ('sw', 'en')),
  source text check (source is null or char_length(source) <= 40),
  created_at timestamptz not null default now()
);

create unique index if not exists newsletter_subscribers_email_key
  on public.newsletter_subscribers (lower(email));

alter table public.newsletter_subscribers enable row level security;

grant insert on public.newsletter_subscribers to anon, authenticated;
grant select, delete on public.newsletter_subscribers to authenticated;

drop policy if exists "newsletter_insert_any" on public.newsletter_subscribers;
create policy "newsletter_insert_any"
  on public.newsletter_subscribers for insert to anon, authenticated
  with check (true);

drop policy if exists "newsletter_admin_read" on public.newsletter_subscribers;
create policy "newsletter_admin_read"
  on public.newsletter_subscribers for select to authenticated
  using (public.is_active_admin());

drop policy if exists "newsletter_admin_delete" on public.newsletter_subscribers;
create policy "newsletter_admin_delete"
  on public.newsletter_subscribers for delete to authenticated
  using (public.is_active_admin());

-- Sign up without revealing whether the email was already on the list.
create or replace function public.newsletter_subscribe(p_email text, p_language text default 'sw', p_source text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
begin
  if v_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' or char_length(v_email) > 255 then
    raise exception 'Invalid email';
  end if;
  insert into public.newsletter_subscribers (email, language, source)
  values (
    v_email,
    case when p_language in ('sw', 'en') then p_language else 'sw' end,
    left(nullif(btrim(coalesce(p_source, '')), ''), 40)
  )
  on conflict ((lower(email))) do nothing;
end;
$$;

revoke execute on function public.newsletter_subscribe(text, text, text) from public;
grant execute on function public.newsletter_subscribe(text, text, text) to anon, authenticated;

notify pgrst, 'reload schema';
