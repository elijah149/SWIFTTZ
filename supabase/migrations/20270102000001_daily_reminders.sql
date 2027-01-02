-- Daily study reminders (web push), sent at 08:00 East Africa Time.
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- One row of server-only settings. The edge function fills in the keys and its URL.
create table if not exists public.push_config (
  id boolean primary key default true check (id),
  cron_secret text not null default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
  public_key text,
  private_key text,
  function_url text
);
insert into public.push_config (id) values (true) on conflict do nothing;

create table if not exists public.push_subscriptions (
  endpoint text primary key check (
    length(endpoint) < 1000 and endpoint ~
    '^https://(fcm\.googleapis\.com|[a-z0-9.-]+\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)/'
  ),
  user_id uuid not null references auth.users (id) on delete cascade,
  p256dh text not null,
  auth text not null,
  last_sent date,
  created_at timestamptz not null default now()
);

-- No policies: the browser can only go through the two functions below.
alter table public.push_config enable row level security;
alter table public.push_subscriptions enable row level security;
revoke all on public.push_config, public.push_subscriptions from anon, authenticated;
grant all on public.push_config, public.push_subscriptions to service_role;

create or replace function public.save_push_subscription(p_endpoint text, p_p256dh text, p_auth text)
returns void language sql security definer set search_path = public as $$
  insert into public.push_subscriptions (endpoint, user_id, p256dh, auth)
  select p_endpoint, auth.uid(), p_p256dh, p_auth where auth.uid() is not null
  on conflict (endpoint) do update
    set user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth;
$$;

create or replace function public.remove_push_subscription(p_endpoint text)
returns void language sql security definer set search_path = public as $$
  delete from public.push_subscriptions where endpoint = p_endpoint and user_id = auth.uid();
$$;

revoke all on function public.save_push_subscription(text, text, text) from public, anon;
revoke all on function public.remove_push_subscription(text) from public, anon;
grant execute on function public.save_push_subscription(text, text, text) to authenticated;
grant execute on function public.remove_push_subscription(text) to authenticated;

-- Called by the schedule; also handy for testing from the SQL editor.
create or replace function public.send_daily_reminder()
returns bigint language sql security definer set search_path = public as $$
  select net.http_post(
    url := c.function_url,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', c.cron_secret),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000
  )
  from public.push_config c
  where c.function_url is not null;
$$;
revoke all on function public.send_daily_reminder() from public, anon, authenticated;

-- 05:00 UTC is 08:00 in Dar es Salaam (saa 2 asubuhi).
select cron.schedule('daily-study-reminder', '0 5 * * *', 'select public.send_daily_reminder()');
