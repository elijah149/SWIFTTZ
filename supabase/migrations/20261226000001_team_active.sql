-- ============================================================================
-- Student teams: admins mark each team Active or Inactive.
-- Inactive teams stay visible (with their members and history) but nobody new
-- can join them until an admin opens them again.
-- ============================================================================

alter table public.hub_interests
  add column if not exists is_active boolean not null default true;

comment on column public.hub_interests.is_active is
  'Active teams accept new members. Inactive teams are shown as closed and reject new joins.';

create or replace function public.block_join_inactive_team()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  team_active boolean;
begin
  select is_active into team_active from public.hub_interests where id = new.interest_id;
  -- Admins and content managers may still add people, e.g. to move a member.
  if team_active is false and not public.is_content_manager() then
    raise exception 'TEAM_INACTIVE: this team is not accepting new members right now'
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;

drop trigger if exists student_interests_block_inactive on public.student_interests;
create trigger student_interests_block_inactive
  before insert on public.student_interests
  for each row execute function public.block_join_inactive_team();

notify pgrst, 'reload schema';
