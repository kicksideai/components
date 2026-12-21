#!/usr/bin/env bash
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
# Run a command with a fresh, disk-backed PostgreSQL test server: a container of its own, or the server the CI job runs as a
# service container when TEST_POSTGRES_SERVICE_PORT names its port on 127.0.0.1 (jobs on the kickside-k3s runners reach
# PostgreSQL as a service container).
set -euo pipefail

if (( $# < 2 )); then
  echo "Usage: $0 <database> <command> [args...]" >&2
  exit 2
fi
export PGDATABASE=$1 PGHOST=127.0.0.1 PGUSER=kickside PGPASSWORD=kickside
shift
service_port=${TEST_POSTGRES_SERVICE_PORT:-}
name=${TEST_POSTGRES_CONTAINER:-components-test-pg-$$-$RANDOM}
image=pgvector/pgvector:pg17@sha256:b513c48566e4777cd3370451400000c78eda6a08131d68f4c31d4a76f27bd8fd
# Size WAL for a full suite so write volume does not force repeated checkpoints.
settings=(max_wal_size=6GB checkpoint_timeout=5min checkpoint_completion_target=0.9
  fsync=on synchronous_commit=on full_page_writes=on wal_sync_method=fdatasync
  log_checkpoints=on track_wal_io_timing=on log_min_duration_statement=150)

sql() { # <statement>: runs as the superuser in database postgres
  if [[ -n $service_port ]]; then
    psql -XAt -v ON_ERROR_STOP=1 -h "$PGHOST" -p "$service_port" -U "$PGUSER" -d postgres -c "$1"
  else
    docker exec "$name" psql -XAt -U "$PGUSER" -d postgres -c "$1"
  fi
}

if [[ -n $service_port ]]; then
  name="service $PGHOST:$service_port"
else
  args=(); for setting in "${settings[@]}"; do args+=(-c "$setting"); done
  id=$(docker create --name "$name" --publish "$PGHOST:${PGPORT:-}:5432" \
    --env POSTGRES_USER="$PGUSER" --env POSTGRES_PASSWORD="$PGPASSWORD" --env POSTGRES_DB="$PGDATABASE" \
    "$image" "${args[@]}")
fi
ready=false

cleanup() {
  local status=$? databases sessions
  trap - EXIT
  if [[ -z $service_port && $(docker container inspect --format '{{.Id}}' "$name") != "$id" ]]; then
    exit 1
  fi
  if [[ -z $service_port && -n ${TEST_POSTGRES_LOG:-} ]]; then
    docker logs "$name" > "$TEST_POSTGRES_LOG" 2>&1 || status=1
  fi
  if $ready; then
    databases=$(sql "SELECT datname FROM pg_database WHERE NOT datistemplate AND datname <> 'postgres' ORDER BY datname") || exit 1
    sessions=$(sql "SELECT count(*) FROM pg_stat_activity WHERE backend_type = 'client backend' AND pid <> pg_backend_pid()") || exit 1
    printf 'PostgreSQL %s cleanup: databases [postgres%s], client sessions %s\n' "$name" "${databases:+, $databases}" "$sessions"
    if [[ "$sessions" != 0 || (-n "$databases" && "$databases" != "$PGDATABASE") ]]; then
      echo "PostgreSQL $name has unexpected databases or clients" >&2
      exit 1
    fi
  fi
  [[ -n $service_port ]] || docker rm -f -v "$name" || exit 1
  exit "$status"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

if [[ -n $service_port ]]; then
  for ((attempt=0; attempt<60; attempt++)); do
    if pg_isready -q -h "$PGHOST" -p "$service_port" -U "$PGUSER" -d postgres; then ready=true; break; fi
    sleep 1
  done
  $ready || { echo "PostgreSQL $name did not answer" >&2; exit 1; }
  for setting in "${settings[@]}"; do sql "ALTER SYSTEM SET ${setting%%=*} = '${setting#*=}'" >/dev/null; done
  sql "SELECT pg_reload_conf()" >/dev/null
  if [[ $PGDATABASE != postgres && -z $(sql "SELECT 1 FROM pg_database WHERE datname = '$PGDATABASE'") ]]; then
    createdb -h "$PGHOST" -p "$service_port" "$PGDATABASE"
  fi
  export PGPORT=$service_port
else
  docker start "$name" >/dev/null
  for ((attempt=0; attempt<60; attempt++)); do
    # TCP reaches the final server, after the image's socket-only setup finishes.
    if docker exec "$name" pg_isready -q -h "$PGHOST" -U "$PGUSER" -d "$PGDATABASE"; then
      ready=true
      break
    fi
    sleep 1
  done
  if ! $ready; then
    docker logs "$name" >&2
    exit 1
  fi
  PGPORT=$(docker port "$name" 5432/tcp)
  export PGPORT=${PGPORT##*:}
fi
printf 'PostgreSQL %s listening on %s:%s\n' "$name" "$PGHOST" "$PGPORT"
"$@"
