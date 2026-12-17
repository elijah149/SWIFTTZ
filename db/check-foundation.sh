#!/bin/bash
# SWIFT TECH — foundation check.
#
# Builds db/foundation.sql on a throwaway Postgres cluster and proves the
# security rules that matter:
#   * the schema builds cleanly (tables, grants, policies, triggers, seed)
#   * a new sign-up becomes a customer, never an employee or an admin
#   * a signed-in customer cannot promote themselves, read other people's
#     data, invite staff or read the audit log
#   * the Super Admin can assign roles and read the audit log
#   * an anonymous visitor cannot read anything
#
# Usage: bash db/check-foundation.sh

set -uo pipefail

ROOT=$(cd "$(dirname "$0")/.." && pwd)
SQL_FILE="$ROOT/db/foundation.sql"
DATA=/tmp/swift-foundation-check
SOCK=/tmp/swift-foundation-sock
LOGS=/tmp/swift-foundation-logs
PORT=5433

ALICE=11111111-1111-1111-1111-111111111111   # the owner, given super_admin
BOBBY=22222222-2222-2222-2222-222222222222   # an ordinary signed-in customer

pass=0
fail=0

# ---------- resolve a working Postgres install ----------
PG=$(nix shell nixpkgs#postgresql -c bash -c 'dirname "$(command -v initdb)"' 2>/dev/null | tail -1)
[ -x "$PG/initdb" ] || PG=$(dirname "$(command -v initdb 2>/dev/null)")
if [ ! -x "$PG/initdb" ]; then
  echo "FAIL: no usable Postgres install found"
  exit 1
fi

# ---------- bring up a scratch cluster ----------
rm -rf "$DATA" "$SOCK" "$LOGS"
mkdir -p "$DATA" "$SOCK" "$LOGS"

as_pg() { # run a command as an unprivileged user when running as root
  if [ "$(id -u)" = "0" ]; then
    chown nobody "$DATA" "$SOCK" "$LOGS"
    su -s /bin/sh nobody -c "$1"
  else
    sh -c "$1"
  fi
}

as_pg "$PG/initdb -D $DATA -U postgres -A trust" > "$LOGS/initdb.log" 2>&1 || {
  echo "FAIL: initdb could not run — see $LOGS/initdb.log"; exit 1; }
as_pg "$PG/pg_ctl -D $DATA -l $LOGS/server.log -o \"-k $SOCK -p $PORT -c listen_addresses=''\" start"
sleep 2

PSQL="$PG/psql -h $SOCK -p $PORT -U postgres"

# ---------- stand in for the pieces Supabase normally provides ----------
$PSQL -c "create database swifttech;" > /dev/null || { echo "FAIL: could not create test database"; exit 1; }
$PSQL -d swifttech -v ON_ERROR_STOP=1 > "$LOGS/stubs.log" 2>&1 <<'SQL'
create role anon nologin;
create role authenticated nologin;
create role service_role nologin;
create schema auth;
create table auth.users (
  id uuid primary key,
  email text,
  raw_user_meta_data jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);
create function auth.uid() returns uuid language sql stable as $$
  select (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub')::uuid
$$;
SQL

# ---------- the file under test ----------
$PSQL -d swifttech -v ON_ERROR_STOP=1 -f "$SQL_FILE" > "$LOGS/migration.log" 2>&1
if [ $? -ne 0 ]; then
  echo "FAIL: db/foundation.sql did not build — see $LOGS/migration.log"
  tail -20 "$LOGS/migration.log"
  exit 1
fi
echo "PASS: schema builds (tables, grants, policies, triggers, seed)"

# ---------- helper: run SQL as a signed-in identity ----------
as_user() { # $1 = db role, $2 = user uuid, $3 = sql
  $PSQL -d swifttech -tA <<SQL 2>&1
set role $1;
select set_config('request.jwt.claims', '{"sub":"$2","role":"$1"}', false);
$3
SQL
}

expect_denied() { # $1 = label, $2 = db role, $3 = uuid, $4 = sql
  local out; out=$(as_user "$2" "$3" "$4")
  if echo "$out" | grep -q "ERROR"; then
    echo "PASS: $1"; pass=$((pass + 1))
  else
    echo "FAIL: $1 — the action was allowed"; echo "$out"; fail=$((fail + 1))
  fi
}

expect_allowed() { # $1 = label, $2 = db role, $3 = uuid, $4 = sql
  local out; out=$(as_user "$2" "$3" "$4")
  if echo "$out" | grep -q "ERROR"; then
    echo "FAIL: $1 — the action was refused"; echo "$out"; fail=$((fail + 1))
  else
    echo "PASS: $1"; pass=$((pass + 1))
  fi
}

expect_value() { # $1 = label, $2 = expected, $3 = db role, $4 = uuid, $5 = sql
  local out; out=$(as_user "$3" "$4" "$5" | tr -d ' ')
  if echo "$out" | grep -q "$2"; then
    echo "PASS: $1"; pass=$((pass + 1))
  else
    echo "FAIL: $1 — expected '$2', got: $out"; fail=$((fail + 1))
  fi
}

# ---------- seed two people: the owner and an ordinary customer ----------
$PSQL -d swifttech -v ON_ERROR_STOP=1 <<SQL > /dev/null
insert into auth.users (id, email, raw_user_meta_data) values
  ('$ALICE', 'owner@swift.tech', '{"full_name":"Swift Tech Owner"}'),
  ('$BOBBY', 'bobby@example.com', '{"full_name":"Bobby Customer"}')
on conflict (id) do nothing;
insert into public.user_roles (user_id, role_id)
  select '$ALICE', id from public.roles where key = 'super_admin'
on conflict do nothing;
SQL

# ---------- the rules ----------
expect_value "sign-up creates a profile automatically" "2" postgres postgres \
  "select count(*) from public.profiles;"

expect_value "a new sign-up is a customer, never an employee" "customer" postgres postgres \
  "select account_type from public.profiles where id = '$BOBBY';"

expect_denied "a customer cannot grant themselves super_admin" authenticated "$BOBBY" \
  "insert into public.user_roles (user_id, role_id) values ('$BOBBY', (select id from public.roles where key = 'super_admin'));"

expect_value "a customer cannot switch their own account to employee" "customer" authenticated "$BOBBY" \
  "update public.profiles set account_type = 'employee' where id = '$BOBBY';
   select account_type from public.profiles where id = '$BOBBY';"

expect_value "a customer cannot read another person's profile" "0" authenticated "$BOBBY" \
  "select count(*) from public.profiles where id = '$ALICE';"

expect_value "a customer cannot read the audit log" "0" authenticated "$BOBBY" \
  "select count(*) from public.activity_logs;"

expect_denied "a customer cannot invite staff" authenticated "$BOBBY" \
  "insert into public.invitations (email, invited_by) values ('intruder@example.com', '$BOBBY');"

expect_allowed "a customer can record their own activity" authenticated "$BOBBY" \
  "insert into public.activity_logs (actor_id, action, entity) values ('$BOBBY', 'viewed_shop', 'page');"

expect_allowed "the Super Admin can assign a role" authenticated "$ALICE" \
  "insert into public.user_roles (user_id, role_id) values ('$BOBBY', (select id from public.roles where key = 'customer_support'))
   on conflict do nothing;"

expect_value "the Super Admin can read the audit log" "1" authenticated "$ALICE" \
  "select count(*) > 0 from public.activity_logs;"

expect_value "the Super Admin can see the staff directory" "2" authenticated "$ALICE" \
  "select count(*) from public.profiles;"

expect_denied "an anonymous visitor cannot read profiles" anon "00000000-0000-0000-0000-000000000000" \
  "select count(*) from public.profiles;"

expect_denied "an anonymous visitor cannot read role assignments" anon "00000000-0000-0000-0000-000000000000" \
  "select count(*) from public.user_roles;"

# ---------- tidy up ----------
as_pg "$PG/pg_ctl -D $DATA stop" > /dev/null 2>&1
rm -rf "$DATA" "$SOCK"

echo
echo "foundation check: $pass passed, $fail failed"
[ "$fail" -eq 0 ]
