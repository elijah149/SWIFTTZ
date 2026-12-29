-- Customers can list their own requests. A function (not an RLS policy) so that
-- internal columns such as admin_notes are never sent to the customer.
create or replace function public.my_orders()
returns table (
  id uuid, service_title text, request_type text, message text,
  budget text, timeline text, status text, created_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select r.id, r.service_title, r.request_type, r.message,
         r.budget, r.timeline, r.status::text, r.created_at
  from public.service_requests r
  where r.user_id = auth.uid()
  order by r.created_at desc;
$$;

revoke all on function public.my_orders() from public, anon;
grant execute on function public.my_orders() to authenticated;
