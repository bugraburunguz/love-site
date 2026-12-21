# deploy

The shared VDS stack that used to live in `deploy/vds/` (compose, Caddy, Postgres, Garage, deploy and backup scripts,
runbook) moved to the private `btech-infra` repository (INF-6, 2026-12-22). On the server it is `/srv/src/btech-infra/deploy/vds`.

love-site still deploys the same way: a push to `master` runs `.github/workflows/deploy.yml`, which asks the server for
the `love` target. That target now rebuilds and restarts only `love-web` and `love-worker`; stack changes are applied
from btech-infra with the `infra` target.
