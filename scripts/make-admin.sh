#!/usr/bin/env bash
# Make an existing account an admin (sign up on the website first).
# Usage:  bash scripts/make-admin.sh you@example.com
set -euo pipefail
EMAIL="${1:?Usage: bash scripts/make-admin.sh you@example.com}"
DB_URL="postgresql://postgres:postgres@127.0.0.1:54322/postgres"

SQL="insert into public.user_roles (user_id, role)
select id, 'admin'::public.user_role from auth.users where email = :'email'
on conflict (user_id, role) do nothing;
select u.email, r.role from auth.users u join public.user_roles r on r.user_id = u.id
where u.email = :'email';"

if command -v psql >/dev/null; then
  psql "$DB_URL" -v email="$EMAIL" <<<"$SQL"
else
  docker exec -i supabase_db_swift-tech psql -U postgres -v email="$EMAIL" <<<"$SQL"
fi
echo ">> Done. Log out and log in again on the website."
