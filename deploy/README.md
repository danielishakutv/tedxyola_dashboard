# Deploy to the VPS

Target: Contabo VPS, Ubuntu/Debian, Apache + Webmin, domain `dashboard.tedxyola.com`.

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

## 3. Configure `.env`

```bash
cp .env.production.example .env
# generate a strong Postgres password
openssl rand -base64 32
# paste it into .env on the POSTGRES_PASSWORD= line
nano .env
```

> Keep `.env` on the server only. It is `.gitignore`'d and never committed.

## 4. Build + start the stack

```bash
docker compose up -d --build
docker compose ps                  # both services should be "running"
docker compose logs --tail=50 web  # should end with `Ready` from Next.js
```

The Next.js container is now listening on `127.0.0.1:3200` and Postgres
is on the internal Docker network only.

## 5. Wire Apache to reverse-proxy

Open Webmin → Virtual Server for `dashboard.tedxyola.com` → Edit Directives
(or edit `/etc/apache2/sites-available/dashboard.tedxyola.com.conf`
directly), and paste the directives from
[`apache-vhost.conf.example`](apache-vhost.conf.example) into the `:443`
vhost. Keep Webmin's existing `SSLCertificateFile` lines.

Then:

```bash
apachectl configtest && systemctl reload apache2
```

Visit https://dashboard.tedxyola.com — it should serve the Next.js app.

## 6. Day-to-day deploys

Locally:

```bash
git add -A
git commit -m "your change"
git push
```

On the VPS:

```bash
cd /opt/tedxyola
bash deploy/deploy.sh
```

That pulls, rebuilds the image, and rolls the container. Zero
configuration changes needed for ordinary code changes.

## Common operations

| Task | Command (from `/opt/tedxyola`) |
|---|---|
| Tail web logs | `docker compose logs -f web` |
| Tail DB logs | `docker compose logs -f postgres` |
| Restart web only | `docker compose restart web` |
| Open psql in the DB | `docker compose exec postgres psql -U tedxyola -d tedxyola` |
| Back up Postgres | `docker compose exec postgres pg_dump -U tedxyola tedxyola > backup-$(date +%F).sql` |
| Tear it down | `docker compose down` (volume `tedx_pgdata` is preserved) |
| Tear it down + drop data | `docker compose down -v` (⚠️ wipes Postgres) |

## Notes

- **Postgres is internal-only.** No host port is published. The web (and
  future Laravel) containers reach it as `postgres:5432` on the internal
  Docker network. To connect from your laptop, SSH-tunnel and `docker exec`
  into it, or temporarily add a `127.0.0.1:5432:5432` port mapping.
- **TLS** is terminated by Apache (Let's Encrypt via Webmin). The
  container itself speaks plain HTTP on the loopback interface.
- **Phase 2 backend.** When the Laravel API service is added to
  `docker-compose.yml`, this same Apache vhost will need an extra
  `ProxyPass /api/  http://127.0.0.1:8000/` directive — that change is
  staged for when the backend exists.
