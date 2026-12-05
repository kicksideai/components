#!/usr/bin/env bash
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
mkdir -p .wippy
export PIM_PG_PORT=0
compose=(docker compose -f ../compose.test.yaml --project-name "pim-snapshot-$$")
trap '"${compose[@]}" down -v' EXIT
"${compose[@]}" up -d --wait
"${compose[@]}" exec -T postgres psql -X -v ON_ERROR_STOP=1 -U kickside -d kickside_test_pim \
    -c "ALTER ROLE CURRENT_USER SET log_statement = 'all'"
endpoint=$("${compose[@]}" port postgres 5432)
./run.sh --profile postgres --set vars.pg_host=127.0.0.1 --set "vars.pg_port=${endpoint##*:}" app:portable_snapshot_test
"${compose[@]}" logs --no-color --no-log-prefix postgres >.wippy/snapshot-postgres.log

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
