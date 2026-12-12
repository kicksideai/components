#!/usr/bin/env bash
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
mkdir -p .wippy
exec 9>.wippy/harness.lock
flock -n 9 || { echo 'A Mail harness is already running' >&2; exit 1; }

# The template projection repository owns writes to the library table.
if grep -Eil '(INSERT[[:space:]]+INTO|UPDATE|DELETE[[:space:]]+FROM)[[:space:]]+kickside_mail_library([[:space:]]|$)'     ../src/{command,persist,read,render,jobs}/*.lua | grep -Fvx '../src/persist/library_repo.lua'; then
  echo 'Mail template table writes must go through the projection repository' >&2
  exit 1
fi

export TMPDIR="${TMPDIR:-$PWD/.wippy/tmp}"
mkdir -p "$TMPDIR"

postgres=false
upgrade=true
option=
for arg in "$@"; do
  case "$option:$arg" in
    --profile:postgres|:--profile=postgres) postgres=true ;;
    --set:*|:--set=*) ;;
    :--profile|:--set) option=$arg; continue ;;
    :--) upgrade=false; break ;;
    *) upgrade=false ;;
  esac
  option=
done
if ! "$postgres"; then
  rm -f .wippy/mail-test.sqlite{,-wal,-shm}
fi

relay_port=$(python3 - <<'PY'
import socket

with socket.socket() as listener:
    listener.bind(("127.0.0.1", 0))
    print(listener.getsockname()[1])
PY
)
tls=$(mktemp -d .wippy/relay-tls.XXXXXXXX)
upgrade_db=

pg_database_command() {
  python3 -c '
import json
import os
import subprocess
import sys

settings = json.load(sys.stdin)["data"]
env = dict(os.environ, PGHOST=settings["host"], PGPORT=str(settings["port"]),
           PGUSER=settings["username"], PGPASSWORD=settings["password"],
           PGSSLMODE=settings["options"]["sslmode"])
sys.exit(subprocess.call([sys.argv[1], "--maintenance-db", settings["database"], *sys.argv[2:]], env=env))
' "$@" <<<"$pg_config"
}

cleanup() {
  local status=$?
  if [[ -n $upgrade_db ]]; then
    pg_database_command dropdb -- "$upgrade_db" || status=1
  fi
  rm -rf -- "$tls"
  exit "$status"
}
trap cleanup EXIT
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=localhost \
    -addext 'subjectAltName=IP:127.0.0.1' -keyout "$tls/key.pem" -out "$tls/cert.pem" \
    2>"$tls/openssl.log" || { cat "$tls/openssl.log" >&2; exit 1; }
{
    printf 'version: "1.0"\noverride:\n  app.mail_harness:relay_gateway:tls:\n    mode: manual\n    cert: |\n'
    sed 's/^/      /' "$tls/cert.pem"
    printf '    key: |\n'
    sed 's/^/      /' "$tls/key.pem"
} > "$tls/fixture.yaml"

run_tests() {
  local log=$1
  shift
  SSL_CERT_FILE="$PWD/$tls/cert.pem" WIPPY_TEST_REQUIRE_CASES=1 "${WIPPY:-wippy}" test \
      --config .wippy.yaml --config "$tls/fixture.yaml" --set "vars.relay_port=$relay_port" "$@" 2>&1 | tee -- "$log"
  LC_ALL=C sed -E 's/\x1B\[[0-?]*[ -/]*[@-~]//g' "$log" | tr '\r' '\n' | awk '
    /No tests found|No tests match/ { empty = 1 }
    /^[[:space:]]*FAILED([[:space:]]|$)/ { failed = 1 }
    /^[[:space:]]*PASSED([[:space:]]|$)/ { passed = 1 }
    END { exit(empty || failed || !passed) }
  '
}

run_tests "${WIPPY_TEST_LOG:-.wippy/test.log}" "$@"
if "$upgrade"; then
  if "$postgres"; then
    pg_config=$("${WIPPY:-wippy}" registry show app:db --json --config .wippy.yaml "$@")
    database="kickside_mail_upgrade_${tls##*.}"
    pg_database_command createdb -- "$database"
    upgrade_db=$database
    set -- "$@" --set "override.app:db:database=$upgrade_db"
  else
    rm -f .wippy/mail-upgrade.sqlite{,-wal,-shm}
    set -- "$@" --profile upgrade-library-sqlite
  fi
  for phase in released upgraded reconverged; do
    run_tests ".wippy/$phase-library.log" "$@" --profile upgrade-library --profile "$phase-library" \
        -- "app.mail_api:${phase}_library_test"
  done
fi
