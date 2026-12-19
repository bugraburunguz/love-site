#!/usr/bin/env bash
# Tests for deploy-watch.sh with a stub git and a stub deploy-trigger.sh. Needs Linux (flock): run it in a container:
#
#   docker run --rm -v "$PWD/deploy/vds:/vds:ro" ubuntu:24.04 bash /vds/scripts/test-deploy-watch.sh
set -uo pipefail

SRC_DIR=$(cd "$(dirname "$0")/.." && pwd)
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
fails=0

mkdir -p "$WORK/vds/scripts" "$WORK/bin" "$WORK/src/Back" "$WORK/src/Web" "$WORK/home"
cp "$SRC_DIR/scripts/deploy-watch.sh" "$WORK/vds/scripts/" 2>/dev/null
cat > "$WORK/vds/scripts/deploy-watch.list" <<'EOF'
# target   repo   branch

back-target Back main
web-target  Web  main
EOF
# each repo folder holds its checked-out commit (.head) and the commit on origin (.remote)
cat > "$WORK/bin/git" <<EOF
#!/bin/sh
echo "git \$*" >> "$WORK/calls"
dir=\$2
case "\$*" in
  *" fetch "*) [ "\${FAIL_FETCH:-}" = "\$dir" ] && exit 1; exit 0 ;;
  *"rev-parse HEAD"*) cat "\$dir/.head" ;;
  *"rev-parse origin/main"*) cat "\$dir/.remote" ;;
esac
exit 0
EOF
# the stub deploy moves the checkout to origin, like deploy-trigger.sh's pull, unless FAIL_TARGET names it
cat > "$WORK/vds/scripts/deploy-trigger.sh" <<EOF
#!/bin/sh
echo "deploy \$SSH_ORIGINAL_COMMAND" >> "$WORK/calls"
[ "\${FAIL_TARGET:-}" = "\$SSH_ORIGINAL_COMMAND" ] && exit 1
case "\$SSH_ORIGINAL_COMMAND" in back-target) d=$WORK/src/Back ;; web-target) d=$WORK/src/Web ;; esac
cp "\$d/.remote" "\$d/.head"
exit 0
EOF
chmod +x "$WORK/bin/git" "$WORK/vds/scripts/deploy-trigger.sh"

at() { # at <repo> <head> <remote>
  echo "$2" > "$WORK/src/$1/.head"
  echo "$3" > "$WORK/src/$1/.remote"
}
run() { # sets $status, $deploys (deploy lines in order) and $out
  : > "$WORK/calls"
  PATH="$WORK/bin:$PATH" HOME="$WORK/home" SRC_ROOT="$WORK/src" \
    bash "$WORK/vds/scripts/deploy-watch.sh" > "$WORK/out" 2>&1
  status=$?
  deploys=$(grep '^deploy ' "$WORK/calls" | tr '\n' ' ')
  out=$(cat "$WORK/out")
}
check() { # check <name> <condition result 0/1>
  if [ "$2" = 0 ]; then echo "ok   $1"; else echo "FAIL $1 (status=$status deploys='$deploys')"; sed 's/^/     /' "$WORK/out"; fails=$((fails + 1)); fi
}

at Back a1 a1; at Web b1 b1
run
[ "$status" = 0 ] && [ -z "$deploys" ] && [ -z "$out" ]
check "nothing new: no deploy and no log line (cron log stays quiet)" $?

at Back a1 a2
run
[ "$status" = 0 ] && [ "$deploys" = "deploy back-target " ] && grep -q "back-target" <<< "$out"
check "a new commit deploys only that target and logs it" $?

at Back a2 a3; at Web b1 b2
run
[ "$status" = 0 ] && [ "$deploys" = "deploy back-target deploy web-target " ]
check "two new commits deploy in list order (backend before web); comments and blank lines are skipped" $?

at Back a3 a4; at Web b2 b2
FAIL_TARGET=back-target run
[ "$status" = 1 ] && [ "$deploys" = "deploy back-target " ]
check "a failed deploy fails the run" $?

FAIL_TARGET=back-target run
[ "$status" = 0 ] && [ -z "$deploys" ]
check "the same failed commit is not retried every tick" $?

at Back a3 a5
run
[ "$status" = 0 ] && [ "$deploys" = "deploy back-target " ]
check "a newer commit after a failure is deployed again" $?

at Back a5 a6; at Web b2 b3
FAIL_FETCH="$WORK/src/Back" run
[ "$status" = 1 ] && [ "$deploys" = "deploy web-target " ]
check "a failed fetch skips that repo, the others are still deployed" $?

at Back a6 a7
( flock 8; touch "$WORK/locked"; sleep 2 ) 8> "$WORK/home/.deploy-watch.lock" &
until [ -e "$WORK/locked" ]; do sleep 0.1; done
run
wait
[ "$status" = 0 ] && [ -z "$deploys" ]
check "a tick while the previous watch still runs does nothing" $?

[ $fails = 0 ] && echo "all passed" || { echo "$fails failed"; exit 1; }
