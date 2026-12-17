#!/usr/bin/env bash
# Tests for deploy-trigger.sh with stub git / docker / curl. Needs Linux (flock, setsid): run it in a container:
#
#   docker run --rm -v "$PWD/deploy/vds:/vds:ro" ubuntu:24.04 bash /vds/scripts/test-deploy-trigger.sh
set -uo pipefail

SRC_DIR=$(cd "$(dirname "$0")/.." && pwd)
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
fails=0

# a copy of the stack folder with a minimal .env, and stubs that log every call
mkdir -p "$WORK/vds/scripts" "$WORK/bin" "$WORK/src" "$WORK/home"
cp "$SRC_DIR/scripts/deploy-trigger.sh" "$WORK/vds/scripts/" 2>/dev/null
printf 'LOVE_DOMAIN="love.test"\nFC_DOMAIN=fc.test\nTF_DOMAIN="tf.test, www.tf.test, tf.duckdns.test"\n' > "$WORK/vds/.env"
# the Tunc Fitness backup before a backend deploy; FAIL_BACKUP makes it fail
cat > "$WORK/vds/scripts/backup-tf.sh" <<EOF
#!/bin/sh
echo "backup-tf" >> "$WORK/calls"
[ -n "\${FAIL_BACKUP:-}" ] && exit 1
exit 0
EOF
chmod +x "$WORK/vds/scripts/backup-tf.sh"
cat > "$WORK/bin/git" <<EOF
#!/bin/sh
echo "git \$*" >> "$WORK/calls"
case "\$*" in *"rev-parse HEAD"*) echo prev123 ;; esac
case "\$*" in *pull*) [ -n "\${FAIL_GIT:-}" ] && exit 1 ;; esac
exit 0
EOF
cat > "$WORK/bin/docker" <<EOF
#!/bin/sh
echo "docker \$*" >> "$WORK/calls"
# only the first build fails, so the rollback build succeeds
case "\$*" in "compose build"*) [ -n "\${FAIL_BUILD:-}" ] && [ ! -e "$WORK/built" ] && { touch "$WORK/built"; exit 1; } ;; esac
case "\$*" in *"exec -T fc-backend"*|*"exec -T tf-backend"*) [ -n "\${FAIL_HEALTH:-}" ] && exit 1 ;; esac
# only the first up fails (a stack config the new commit broke), so the rollback up succeeds
case "\$*" in "compose up"*) [ -n "\${FAIL_UP:-}" ] && [ ! -e "$WORK/upped" ] && { touch "$WORK/upped"; exit 1; } ;; esac
# a Caddyfile Caddy refuses: the reload fails and Caddy keeps the config it runs
case "\$*" in *"exec -T caddy caddy reload"*) [ -n "\${FAIL_RELOAD:-}" ] && exit 1 ;; esac
exit 0
EOF
cat > "$WORK/bin/curl" <<EOF
#!/bin/sh
echo "curl \$*" >> "$WORK/calls"
[ -n "\${FAIL_HEALTH:-}" ] && exit 1
exit 0
EOF
chmod +x "$WORK/bin/git" "$WORK/bin/docker" "$WORK/bin/curl"

run() { # run <SSH_ORIGINAL_COMMAND>; sets $status and $calls
  : > "$WORK/calls"
  rm -f "$WORK/built" "$WORK/upped"
  SSH_ORIGINAL_COMMAND="$1" PATH="$WORK/bin:$PATH" HOME="$WORK/home" SRC_ROOT="$WORK/src" HEALTH_TIMEOUT=2 \
    bash "$WORK/vds/scripts/deploy-trigger.sh" > "$WORK/out" 2>&1
  status=$?
  calls=$(cat "$WORK/calls")
}
check() { # check <name> <condition result 0/1>
  if [ "$2" = 0 ]; then echo "ok   $1"; else echo "FAIL $1"; sed 's/^/     /' "$WORK/out"; echo "     calls:"; sed 's/^/     /' "$WORK/calls"; fails=$((fails + 1)); fi
}

RELOAD="docker compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile"

for bad in "" "rm -rf /" "love; id" "love && id" "../love" "LOVE" "fc-backend extra" "tf-web extra" "tf"; do
  run "$bad"
  [ "$status" = 2 ] && [ -z "$calls" ]; check "rejects '$bad' without running anything" $?
done

run love
[ "$status" = 0 ] \
  && grep -qx "git -C $WORK/src/love-site pull --ff-only" <<< "$calls" \
  && grep -qx "docker compose build love-web" <<< "$calls" \
  && grep -qx "docker compose up -d" <<< "$calls" \
  && grep -q "curl .*https://love.test/actuator/health" <<< "$calls" \
  && grep -qx "$RELOAD" <<< "$calls" \
  && grep -q "deploy love done" "$WORK/out"
check "love: pulls love-site, builds love-web, applies the stack, checks health (quoted .env value), reloads Caddy, streams the log" $?

run fc-backend
[ "$status" = 0 ] \
  && grep -qx "git -C $WORK/src/FCarrierTacticBuilderBackend pull --ff-only" <<< "$calls" \
  && grep -qx "docker compose build fc-backend" <<< "$calls" \
  && grep -qx "docker compose up -d --no-deps fc-backend" <<< "$calls" \
  && grep -q "docker compose exec -T fc-backend curl -sf .*localhost:8080/actuator/health" <<< "$calls" \
  && ! grep -q "build love-web" <<< "$calls" \
  && ! grep -q "caddy reload" <<< "$calls"
check "fc-backend: builds and restarts only fc-backend, checks the backend itself, leaves Caddy alone" $?

run fc-web
[ "$status" = 0 ] \
  && grep -qx "git -C $WORK/src/FCarrierTacticBuilderWeb pull --ff-only" <<< "$calls" \
  && grep -qx "docker compose build fc-web" <<< "$calls" \
  && grep -qx "docker compose up -d --no-deps fc-web" <<< "$calls" \
  && grep -q "curl .*https://fc.test/" <<< "$calls" \
  && ! grep -q "caddy reload" <<< "$calls"
check "fc-web: builds and restarts only fc-web, checks the site, leaves Caddy alone" $?

run tf-web
[ "$status" = 0 ] \
  && grep -qx "git -C $WORK/src/ClubSaaSystemWeb pull --ff-only" <<< "$calls" \
  && grep -qx "docker compose build tf-web" <<< "$calls" \
  && grep -qx "docker compose up -d --no-deps tf-web" <<< "$calls" \
  && grep -q "curl .*https://tf.test/" <<< "$calls" \
  && ! grep -q "backup-tf" <<< "$calls" \
  && ! grep -q "caddy reload" <<< "$calls"
check "tf-web: builds and restarts only tf-web, checks the first name in TF_DOMAIN, no backup, leaves Caddy alone" $?

run tf-backend
[ "$status" = 0 ] \
  && grep -qx "git -C $WORK/src/ClubSaaSystemBackend pull --ff-only" <<< "$calls" \
  && grep -qx "docker compose build tf-backend" <<< "$calls" \
  && grep -qx "docker compose up -d --no-deps tf-backend" <<< "$calls" \
  && grep -q "docker compose exec -T tf-backend wget -q -O /dev/null .*127.0.0.1:8080/actuator/health" <<< "$calls" \
  && [ "$(grep -n 'backup-tf' <<< "$calls" | cut -d: -f1)" -lt "$(grep -n '^docker compose up' <<< "$calls" | cut -d: -f1)" ] \
  && ! grep -q "caddy reload" <<< "$calls"
check "tf-backend: backs up the database before restarting, checks the backend itself (wget), leaves Caddy alone" $?

FAIL_BACKUP=1 run tf-backend
[ "$status" = 1 ] \
  && [ "$(grep -c '^docker compose up' <<< "$calls")" = 0 ] \
  && grep -qx "git -C $WORK/src/ClubSaaSystemBackend reset --hard prev123" <<< "$calls"
check "a failed backup restarts nothing and goes back to the previous commit (Flyway never runs unbacked)" $?

FAIL_HEALTH=1 run tf-backend
[ "$status" = 1 ] \
  && grep -qx "git -C $WORK/src/ClubSaaSystemBackend reset --hard prev123" <<< "$calls" \
  && [ "$(grep -c '^docker compose up -d --no-deps tf-backend' <<< "$calls")" = 2 ]
check "tf-backend: a failed health check restarts the previous commit" $?

FAIL_GIT=1 run love
[ "$status" != 0 ] && ! grep -q "^docker" <<< "$calls"; check "a failed pull stops before any build" $?

FAIL_BUILD=1 run love
[ "$status" = 1 ] \
  && grep -qx "git -C $WORK/src/love-site reset --hard prev123" <<< "$calls" \
  && [ "$(grep -c '^docker compose up' <<< "$calls")" = 0 ]
check "a failed build goes back to the previous commit and restarts nothing (the old image keeps running)" $?

FAIL_HEALTH=1 run fc-backend
[ "$status" = 1 ] \
  && grep -qx "git -C $WORK/src/FCarrierTacticBuilderBackend reset --hard prev123" <<< "$calls" \
  && [ "$(grep -c '^docker compose build fc-backend' <<< "$calls")" = 2 ] \
  && [ "$(grep -c '^docker compose up -d --no-deps fc-backend' <<< "$calls")" = 2 ]
check "a failed health check rebuilds and restarts the previous commit" $?

FAIL_UP=1 run love
[ "$status" = 1 ] \
  && grep -qx "git -C $WORK/src/love-site reset --hard prev123" <<< "$calls" \
  && [ "$(grep -c '^docker compose up -d$' <<< "$calls")" = 2 ] \
  && [ "$(grep -cx "$RELOAD" <<< "$calls")" = 1 ]
check "a failed up goes back to the previous commit, applies it again and reloads its Caddyfile" $?

FAIL_RELOAD=1 run love
[ "$status" = 1 ] \
  && ! grep -q "reset --hard" <<< "$calls" \
  && grep -q "Caddy keeps the config it was running" "$WORK/out"
check "a Caddyfile Caddy refuses fails the job but keeps the healthy app (Caddy keeps its running config)" $?

# another deploy holds the lock for a moment: the log says so instead of staying silent
( flock 8; touch "$WORK/locked"; sleep 2 ) 8> "$WORK/home/.vds-deploy.lock" &
until [ -e "$WORK/locked" ]; do sleep 0.1; done
run love
wait
[ "$status" = 0 ] && grep -q "waiting for another deploy" "$WORK/out"
check "a deploy that waits for the lock says so" $?

# Caddy sees the folder, not a single bind-mounted file: a pulled Caddyfile is a new file (new inode), which a file
# mount would never show to the running container, so a reload would read the old one
grep -q '\./caddy:/etc/caddy:ro' "$SRC_DIR/compose.yml" && [ -f "$SRC_DIR/caddy/Caddyfile" ] && [ ! -e "$SRC_DIR/Caddyfile" ]
check "compose mounts the caddy folder (deploy/vds/caddy/Caddyfile)" $?

printf 'LOVE_DOMAIN=\nFC_DOMAIN=fc.test\n' > "$WORK/vds/.env"
run love
[ "$status" = 2 ] && [ -z "$calls" ]; check "an empty domain in .env stops before pulling" $?

[ $fails = 0 ] && echo "all passed" || { echo "$fails failed"; exit 1; }
