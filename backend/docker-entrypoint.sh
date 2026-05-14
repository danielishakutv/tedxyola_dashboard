#!/bin/sh
# Container entrypoint: prepare the app, then hand off to FrankenPHP.
set -e
cd /app

# 1. Wait for the database to actually accept our connection. The compose
#    `depends_on: condition: service_healthy` already gates on pg_isready;
#    this is a short belt-and-braces retry for the app-level connection.
echo "[entrypoint] waiting for database..."
tries=0
until php artisan db:show >/dev/null 2>&1; do
    tries=$((tries + 1))
    if [ "$tries" -ge 30 ]; then
        echo "[entrypoint] database not reachable after 30 tries — aborting." >&2
        exit 1
    fi
    sleep 2
done
echo "[entrypoint] database is up."

# 2. Generate an APP_KEY only if one isn't already set (writes to .env,
#    which is bind-mounted from the host so it persists across rebuilds).
if ! grep -qE '^APP_KEY=base64:' .env 2>/dev/null; then
    echo "[entrypoint] no APP_KEY found — generating one..."
    php artisan key:generate --force
fi

# 3. Schema + baseline RBAC data. Both are idempotent: `migrate` only runs
#    new migrations, the role/permission seeder uses firstOrCreate.
echo "[entrypoint] running migrations..."
php artisan migrate --force

echo "[entrypoint] seeding roles & permissions..."
php artisan db:seed --class=RolePermissionSeeder --force

# 4. Production caches. Cleared first so a rebuild never serves stale config.
echo "[entrypoint] caching config, routes & events..."
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
php artisan event:cache
php artisan storage:link 2>/dev/null || true

echo "[entrypoint] starting server: $*"
exec "$@"
