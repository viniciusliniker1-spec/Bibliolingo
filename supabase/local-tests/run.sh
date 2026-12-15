#!/usr/bin/env bash
# Fica fora de supabase/tests para não ser executado por `supabase test db` (pgTAP).
# Executa supabase/local-tests/*.check.sql em um PostgreSQL local descartável.
# Requer os binários do PostgreSQL (initdb, pg_ctl, psql); defina PG_BIN se
# eles não estiverem no PATH (ex.: PG_BIN=/usr/lib/postgresql/16/bin).
# Nunca toca em um banco remoto.
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/../.." && pwd)"
bin="${PG_BIN:-$(dirname "$(command -v initdb || echo /usr/lib/postgresql/16/bin/initdb)")}"
tmp="$(mktemp -d)"
port="${PG_TEST_PORT:-54329}"

as_owner() {
  if [ "$(id -u)" = "0" ]; then runuser -u postgres -- "$@"; else "$@"; fi
}

cleanup() {
  as_owner "$bin/pg_ctl" -D "$tmp/data" -m immediate stop >/dev/null 2>&1 || true
  rm -rf "$tmp"
}
trap cleanup EXIT

[ "$(id -u)" = "0" ] && chown postgres "$tmp"
as_owner "$bin/initdb" -D "$tmp/data" -U postgres --auth=trust >/dev/null
as_owner "$bin/pg_ctl" -D "$tmp/data" -o "-k $tmp -p $port -c listen_addresses=''" -l "$tmp/log" -w start >/dev/null

psql_run() { "$bin/psql" -h "$tmp" -p "$port" -U postgres -d postgres -v ON_ERROR_STOP=1 -q "$@"; }

psql_run -f "$here/auth_stub.sql"
for migration in "$root"/supabase/migrations/*.sql; do
  PGOPTIONS='-c client_min_messages=warning' psql_run -f "$migration"
done
for test in "$here"/*.check.sql; do
  psql_run -f "$test"
done
