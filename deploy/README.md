# Deploy to the VPS

Target: Contabo VPS, Ubuntu/Debian, Apache + Webmin, domain `dashboard.tedxyola.com`.

The stack is three containers behind Apache:

| Container | What | Host bind |
|---|---|---|
| `tedx-web` | Next.js dashboard | `127.0.0.1:3200` |
| `tedx-api` | Laravel API (FrankenPHP) | `127.0.0.1:8001` |
| `tedx-postgres` | PostgreSQL 17 | internal only |

Apache reverse-proxies `/api/` + `/sanctum/` → `tedx-api`, everything else → `tedx-web`.

## 1. One-time server prep

SSH in as root (or a user with sudo):

```bash
ssh root@dashboard.tedxyola.com
```

### Install Docker + Compose plugin (skip if already installed)

```bash
apt-get update
apt-get install -y ca-certificates curl gnupg git
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/debian/gpg \
  | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg

. /etc/os-release
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
https://download.docker.com/linux/$ID $VERSION_CODENAME stable" \
  > /etc/apt/sources.list.d/docker.list

apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
systemctl enable --now docker

docker --version
docker compose version
```

### Enable Apache modules for reverse-proxying

```bash
a2enmod proxy proxy_http rewrite headers ssl
systemctl reload apache2
```

## 2. Clone the repo

```bash
mkdir -p /opt
cd /opt
git clone https://github.com/danielishakutv/tedxyola_dashboard.git tedxyola
cd tedxyola
```

## 3. Configure environment

Two `.env` files are needed — both are `.gitignore`'d and live only on the server.

### a. Root `.env` (Postgres + compose)

```bash
cp .env.production.example .env
openssl rand -base64 32          # generate a strong DB password
nano .env                        # paste it into POSTGRES_PASSWORD=
```

### b. Backend `.env` (Laravel)

```bash
cp backend/.env.example backend/.env
nano backend/.env
```

In `backend/.env` set:

- `APP_KEY=` — leave **blank**; the container generates one on first boot
  and writes it back to this file.
- `DB_PASSWORD=` — the **same** value you put in the root `.env`'s
  `POSTGRES_PASSWORD`.
- `DB_HOST=postgres` — already the default; it's the compose service name.

Everything else (`SESSION_DOMAIN`, `SANCTUM_STATEFUL_DOMAINS`,
`FRONTEND_URL`) is already set for `dashboard.tedxyola.com`.

## 4. Build + start the stack

```bash
docker compose up -d --build
docker compose ps                       # web, api, postgres all "running"
docker compose logs --tail=40 api        # should end with FrankenPHP starting
docker compose logs --tail=20 web        # should end with Next.js "Ready"
```

First `api` boot runs migrations and seeds the role/permission catalog
automatically (see `backend/docker-entrypoint.sh`).

### Create the first admin account

The entrypoint seeds roles & permissions but **not** users. Seed the
starter accounts (one per role, password `password` — change them after
first login):

```bash
docker compose exec api php artisan db:seed --class=UserSeeder --force
```

That creates `admin@tedxyola.com` (Super Admin) among others.

## 5. Wire Apache to reverse-proxy

```bash
sudo bash deploy/wire-apache.sh
```

It locates the real vhost file, backs it up, injects the `/api/`,
`/sanctum/`, and `/` proxy rules into the `:443` block, runs
`apachectl configtest`, and reloads — rolling back on any error. Re-running
it is safe: it replaces its own previously injected block.

Then verify:

```bash
curl -I https://dashboard.tedxyola.com           # dashboard -> 200
curl -i https://dashboard.tedxyola.com/api/me    # API -> 401 JSON (not logged in)
```

## 6. Day-to-day deploys

Locally:

```bash
git add -A && git commit -m "your change" && git push
```

On the VPS:

```bash
cd /opt/tedxyola
bash deploy/deploy.sh
```

That pulls, rebuilds the images, and rolls the containers. The `api`
entrypoint re-runs migrations (idempotent) on every boot, so schema
changes ship with a normal deploy.

## Common operations

| Task | Command (from `/opt/tedxyola`) |
|---|---|
| Tail web / api / db logs | `docker compose logs -f web` (or `api`, `postgres`) |
| Restart one service | `docker compose restart api` |
| Artisan command | `docker compose exec api php artisan <cmd>` |
| Open psql | `docker compose exec postgres psql -U tedxyola -d tedxyola` |
| Re-seed roles/permissions | `docker compose exec api php artisan db:seed --class=RolePermissionSeeder --force` |
| Back up Postgres | `docker compose exec postgres pg_dump -U tedxyola tedxyola > backup-$(date +%F).sql` |
| Tear down (keep data) | `docker compose down` |
| Tear down + wipe data | `docker compose down -v` (⚠️ drops Postgres + storage) |

## Notes

- **Postgres is internal-only.** No host port is published; `web` and
  `api` reach it as `postgres:5432` on the `tedx_net` network. To connect
  from your laptop, temporarily add `ports: ["127.0.0.1:5432:5432"]` to the
  `postgres` service and SSH-tunnel it:
  `ssh -N -L 5433:127.0.0.1:5432 root@dashboard.tedxyola.com`.
- **TLS** is terminated by Apache (Let's Encrypt via Webmin). Containers
  speak plain HTTP on the loopback interface; `X-Forwarded-Proto: https`
  tells Laravel/Next.js the original scheme.
- **Secrets** (`.env`, `backend/.env`) live only on the server. The
  `.example` files are the committed templates.
- **APP_KEY** is generated on first `api` boot and written back to
  `backend/.env` (bind-mounted), so it survives rebuilds.
