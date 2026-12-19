#!/usr/bin/env bash
# Pull-based deploy for private repos, where GitHub Actions is not available. Cron runs this every few minutes; for each
# line of scripts/deploy-watch.list (target repo branch) it fetches the repo in $SRC_ROOT and, when origin has a commit
# the checkout does not, runs deploy-trigger.sh with that target (pull, build, up, health check, rollback).
# Nothing connects to the server and no GitHub secret is needed. Tests do not run before such a deploy.
#
#   cron (deploy user):  */5 * * * * /srv/src/love-site/deploy/vds/scripts/deploy-watch.sh >> $HOME/deploy-logs/watch.log 2>&1
#
# A commit whose deploy failed is not retried every tick (deploy-trigger.sh went back to the previous commit, so the
# checkout is behind again): the next commit on the branch is deployed as usual. To retry the same commit, delete
# ~/.deploy-watch/<target>.failed. Silent when there is nothing new, so the cron log only holds deploys.
set -euo pipefail
cd "$(dirname "$0")/.."

SRC_ROOT=${SRC_ROOT:-/srv/src}
LIST=scripts/deploy-watch.list
STATE_DIR="$HOME/.deploy-watch"

# a deploy can take longer than the cron interval: the next tick leaves it alone
exec 8> "$HOME/.deploy-watch.lock"
flock -n 8 || exit 0
mkdir -p "$STATE_DIR"

status=0
while read -r target repo branch _; do
  if [ -z "$target" ] || [ "${target:0:1}" = "#" ]; then
    continue
  fi
  dir="$SRC_ROOT/$repo"
  if ! git -C "$dir" fetch -q origin "$branch" < /dev/null; then
    echo "== $(date '+%F %T') $target: fetch failed for $repo" >&2
    status=1
    continue
  fi
  current=$(git -C "$dir" rev-parse HEAD)
  wanted=$(git -C "$dir" rev-parse "origin/$branch")
  if [ "$current" = "$wanted" ]; then
    continue
  fi
  failed_file="$STATE_DIR/$target.failed"
  if [ -f "$failed_file" ] && [ "$(cat "$failed_file")" = "$wanted" ]; then
    continue
  fi
  echo "== $(date '+%F %T') $target: ${current:0:7} -> ${wanted:0:7}"
  if SSH_ORIGINAL_COMMAND="$target" scripts/deploy-trigger.sh < /dev/null; then
    rm -f "$failed_file"
  else
    echo "$wanted" > "$failed_file"
    echo "== $(date '+%F %T') $target: deploy of ${wanted:0:7} failed; it is not retried until a newer commit" >&2
    status=1
  fi
done < "$LIST"
exit $status
