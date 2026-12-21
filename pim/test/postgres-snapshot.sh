#!/usr/bin/env bash
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
mkdir -p .wippy
if [[ -n ${TEST_POSTGRES_SERVICE_PORT:-} ]]; then
    # The CI job's PostgreSQL service (logging collector on, see ci.yml): a fresh database there, and the server log the test
    # produced, read through the server itself from the byte where the log stood before the test.
    export PGHOST=127.0.0.1 PGPORT=$TEST_POSTGRES_SERVICE_PORT PGUSER=kickside PGPASSWORD=kickside
    sql() { psql -XAt -v ON_ERROR_STOP=1 -d postgres -c "$1"; }
    sql "DROP DATABASE IF EXISTS kickside_test_pim" >/dev/null
    sql "CREATE DATABASE kickside_test_pim" >/dev/null
    trap 'sql "DROP DATABASE IF EXISTS kickside_test_pim WITH (FORCE)" >/dev/null' EXIT
    sql "ALTER ROLE CURRENT_USER SET log_statement = 'all'" >/dev/null
    offset=$(sql "SELECT size FROM pg_stat_file(pg_current_logfile())")
    ./run.sh --profile postgres --set vars.pg_host=127.0.0.1 --set "vars.pg_port=$PGPORT" app:portable_snapshot_test
    sql "SELECT pg_read_file(pg_current_logfile(), $offset, (SELECT size FROM pg_stat_file(pg_current_logfile())) - $offset)" \
        >.wippy/snapshot-postgres.log
else
    export PIM_PG_PORT=0
    compose=(docker compose -f ../compose.test.yaml --project-name "pim-snapshot-$$")
    trap '"${compose[@]}" down -v' EXIT
    "${compose[@]}" up -d --wait
    "${compose[@]}" exec -T postgres psql -X -v ON_ERROR_STOP=1 -U kickside -d kickside_test_pim \
        -c "ALTER ROLE CURRENT_USER SET log_statement = 'all'"
    endpoint=$("${compose[@]}" port postgres 5432)
    ./run.sh --profile postgres --set vars.pg_host=127.0.0.1 --set "vars.pg_port=${endpoint##*:}" app:portable_snapshot_test
    "${compose[@]}" logs --no-color --no-log-prefix postgres >.wippy/snapshot-postgres.log
fi

# The pinned server prefixes each statement with its backend PID.
awk '
    $4 !~ /^\[[0-9]+\]$/ || $5 != "LOG:" { next }
    { pid = $4; line = tolower($0) }
    line ~ /statement: begin/ {
        snapshot[pid] = line ~ /begin isolation level repeatable read read only/
        delete declaration[pid]
    }
    line ~ /statement: (commit|rollback)/ {
        delete snapshot[pid]
        delete declaration[pid]
    }
    snapshot[pid] && line ~ /select declaration, compiled from kickside_pim_generation/ {
        declaration[pid] = 1
    }
    declaration[pid] && line ~ /select p.product_id, p.sku, p.family, p.level, p.status, p.document/ {
        print "Export reads its declaration and products in one PostgreSQL read-only repeatable-read transaction"
        found = 1
        exit
    }
    END { exit !found }
' "$PWD/.wippy/snapshot-postgres.log"
