-- ============================================================================
-- SwiftTech Tz — Student teams
--   * more teams (hub_interests + one community each)
--   * a student's main team (profiles_extra.primary_interest_id)
--   * the sign-up form can list teams before login (anon read)
--   * the team chosen at sign-up is applied automatically (trigger)
--   * hub_set_primary_team / hub_set_team_membership RPCs for the Student Hub
-- Idempotent: safe to run more than once.
-- ============================================================================

-- 1. More teams ---------------------------------------------------------------
insert into public.hub_interests (slug, name, description, icon, sort_order) values
  ('cybersecurity', 'Cybersecurity', 'Usalama wa mitandao na mifumo, ethical hacking na ulinzi wa data.', 'ShieldCheck', 14),
  ('cloud-devops', 'Cloud/DevOps', 'Seva, Linux, Docker, cloud na kuendesha mifumo kwa uhakika.', 'Cloud', 15),
  ('ui-ux-design', 'UI/UX & Graphic Design', 'Ubunifu wa kiolesura, uzoefu wa mtumiaji, nembo na michoro.', 'Palette', 16),
  ('pcb-design', 'PCB Design', 'Kuchora na kutengeneza printed circuit boards (KiCad, EasyEDA).', 'Microchip', 17),
  ('electrical-installation', 'Electrical Installation', 'Wiring ya majengo, paneli za umeme, usalama na vipimo.', 'Plug', 18),
  ('mechatronics', 'Mechatronics', 'Mchanganyiko wa mitambo, elektroniki na udhibiti wa mashine.', 'Cog', 19),
  ('device-repair', 'Phone & Computer Repair', 'Ukarabati wa simu, laptop na vifaa vya kielektroniki.', 'Wrench', 20),
  ('drones', 'Drones & Aerospace', 'Kujenga na kuendesha drones, flight controllers na ramani za angani.', 'Plane', 21),
  ('automotive-electronics', 'Automotive Electronics', 'Elektroniki za magari, diagnostics na mifumo ya EV.', 'Car', 22),
  ('game-dev', 'Game Development', 'Kutengeneza michezo ya kompyuta na simu (Unity, Godot).', 'Gamepad2', 23),
  ('tech-business', 'Tech Business & Startups', 'Kugeuza mradi kuwa biashara: wazo, soko, pitch na ufadhili.', 'Rocket', 24)
on conflict (slug) do update
  set name = excluded.name,
      description = excluded.description,
      icon = excluded.icon,
      sort_order = excluded.sort_order;

insert into public.communities (interest_id, name, description)
select
  i.id,
  'Timu ya ' || i.name,
  'Mahali pa wanafunzi wa ' || i.name || ' kujadili miradi, maswali na fursa.'
from public.hub_interests i
on conflict (interest_id) do nothing;

-- 2. Main team ---------------------------------------------------------------
alter table public.profiles_extra
  add column if not exists primary_interest_id uuid
  references public.hub_interests (id) on delete set null;

-- 3. Visitors can see the list of teams (sign-up form) ------------------------
grant select on public.hub_interests to anon;
drop policy if exists "hub_interests_read_anon" on public.hub_interests;
create policy "hub_interests_read_anon"
  on public.hub_interests for select to anon
  using (true);

-- 4. Apply the team chosen on the sign-up form -------------------------------
create or replace function public.hub_apply_signup_team()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  v_slug text := nullif(btrim(meta->>'team'), '');
  v_level text := meta->>'skill_level';
  v_interest uuid;
begin
  if v_slug is null then
    return new;
  end if;

  select id into v_interest from public.hub_interests where slug = v_slug;
  if v_interest is null then
    return new;
  end if;

  insert into public.profiles_extra
    (user_id, institution, year_of_study, skill_level, onboarding_completed, primary_interest_id)
  values (
    new.id,
    left(nullif(btrim(meta->>'institution'), ''), 120),
    left(nullif(btrim(meta->>'year_of_study'), ''), 40),
    case when v_level in ('mwanzo', 'kati', 'juu')
      then v_level::public.hub_skill_level else 'mwanzo'::public.hub_skill_level end,
    true,
    v_interest
  )
  on conflict (user_id) do update
    set primary_interest_id = excluded.primary_interest_id,
        onboarding_completed = true;

  insert into public.student_interests (user_id, interest_id)
  values (new.id, v_interest)
  on conflict do nothing;

  insert into public.community_members (community_id, user_id)
  select c.id, new.id from public.communities c where c.interest_id = v_interest
  on conflict do nothing;

  update public.profiles
     set phone = coalesce(phone, left(nullif(btrim(meta->>'phone'), ''), 30))
   where id = new.id;

  return new;
exception when others then
  -- Never block an account from being created because of the team step.
  raise warning 'hub_apply_signup_team: %', sqlerrm;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_team on auth.users;
create trigger on_auth_user_created_team
  after insert on auth.users
  for each row execute function public.hub_apply_signup_team();

-- 5. Choose / change the main team from the Student Hub ----------------------
create or replace function public.hub_set_primary_team(p_interest_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then
    raise exception 'Not signed in';
  end if;
  if not public.can_post_in_hub() then
    raise exception 'Account cannot join teams';
  end if;
  if not exists (select 1 from public.hub_interests where id = p_interest_id) then
    raise exception 'Unknown team';
  end if;

  insert into public.profiles_extra (user_id, onboarding_completed, primary_interest_id)
  values (v_user, true, p_interest_id)
  on conflict (user_id) do update
    set primary_interest_id = excluded.primary_interest_id,
        onboarding_completed = true;

  insert into public.student_interests (user_id, interest_id)
  values (v_user, p_interest_id)
  on conflict do nothing;

  insert into public.community_members (community_id, user_id)
  select c.id, v_user from public.communities c where c.interest_id = p_interest_id
  on conflict do nothing;
end;
$$;

-- 6. Join / leave extra teams --------------------------------------------------
create or replace function public.hub_set_team_membership(p_interest_id uuid, p_join boolean)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then
    raise exception 'Not signed in';
  end if;

  if p_join then
    if not public.can_post_in_hub() then
      raise exception 'Account cannot join teams';
    end if;
    insert into public.student_interests (user_id, interest_id)
    values (v_user, p_interest_id)
    on conflict do nothing;
    insert into public.community_members (community_id, user_id)
    select c.id, v_user from public.communities c where c.interest_id = p_interest_id
    on conflict do nothing;
    insert into public.profiles_extra (user_id, onboarding_completed)
    values (v_user, true)
    on conflict (user_id) do update set onboarding_completed = true;
  else
    if exists (
      select 1 from public.profiles_extra
      where user_id = v_user and primary_interest_id = p_interest_id
    ) then
      raise exception 'Cannot leave your main team. Choose another main team first.';
    end if;
    delete from public.student_interests
     where user_id = v_user and interest_id = p_interest_id;
    delete from public.community_members m
     using public.communities c
     where c.id = m.community_id and c.interest_id = p_interest_id and m.user_id = v_user;
  end if;
end;
$$;

revoke execute on function public.hub_set_primary_team(uuid) from public, anon;
revoke execute on function public.hub_set_team_membership(uuid, boolean) from public, anon;
grant execute on function public.hub_set_primary_team(uuid) to authenticated;
grant execute on function public.hub_set_team_membership(uuid, boolean) to authenticated;

notify pgrst, 'reload schema';
