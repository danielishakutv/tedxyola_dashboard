#!/usr/bin/env bash
# Find the Apache vhost for dashboard.tedxyola.com and inject the
# reverse-proxy directives into its <VirtualHost ...:443> block:
#
#   /api/      -> Laravel API container   (127.0.0.1:8001)
#   /sanctum/  -> Laravel API container   (Sanctum CSRF-cookie route)
#   /          -> Next.js dashboard       (127.0.0.1:3200)
#
# Safe to re-run: it backs up the file, removes any previously injected
# block, re-injects the current set, runs `apachectl configtest`, and
# only reloads on success — restoring the backup if the test fails.
#
# Usage (on the VPS, as root):
#   sudo bash deploy/wire-apache.sh
#
# Override defaults if needed:
#   sudo WEB_PORT=3200 API_PORT=8001 bash deploy/wire-apache.sh
set -euo pipefail

DOMAIN="${DOMAIN:-dashboard.tedxyola.com}"
WEB_PORT="${WEB_PORT:-3200}"
API_PORT="${API_PORT:-8001}"
MARKER="# >>> tedxyola reverse proxy >>>"
END_MARKER="# <<< tedxyola reverse proxy <<<"

if [ "$(id -u)" -ne 0 ]; then
  echo "ERROR: run as root (sudo bash deploy/wire-apache.sh)" >&2
  exit 1
fi

# --- 1. Locate the vhost file -------------------------------------------
DOMAIN_RE="${DOMAIN//./\\.}"
mapfile -t CANDIDATES < <(
  grep -rlE "ServerName[[:space:]]+(www\.)?${DOMAIN_RE}\b" /etc/apache2/ 2>/dev/null \
    | xargs -r -n1 readlink -f | sort -u
)

if [ "${#CANDIDATES[@]}" -eq 0 ]; then
  echo "ERROR: no file under /etc/apache2/ has 'ServerName ${DOMAIN}'." >&2
  echo "       Has the virtual server been created in Virtualmin yet?" >&2
  exit 1
fi

VHOST_FILE=""
for f in "${CANDIDATES[@]}"; do
  if grep -qE '<VirtualHost[^>]*:443' "$f" || grep -qiE 'SSLEngine[[:space:]]+on' "$f"; then
    VHOST_FILE="$f"
    break
  fi
done

if [ -z "$VHOST_FILE" ]; then
  echo "ERROR: found vhost file(s) for ${DOMAIN} but none with a :443 / SSL block:" >&2
  printf '   %s\n' "${CANDIDATES[@]}" >&2
  echo "       Enable SSL for this domain in Virtualmin first." >&2
  exit 1
fi

echo "==> Target vhost file: $VHOST_FILE"

# --- 2. Back up ---------------------------------------------------------
BACKUP="${VHOST_FILE}.bak-$(date +%Y%m%d%H%M%S)"
cp -p "$VHOST_FILE" "$BACKUP"
echo "==> Backup saved: $BACKUP"

# --- 3. Drop any previous block, then inject the current set -----------
#     ProxyPass order matters: Apache matches the first rule that wins,
#     so the specific /api/ and /sanctum/ rules must precede the / catch-all.
set +e
awk -v web="$WEB_PORT" -v api="$API_PORT" -v marker="$MARKER" -v endmarker="$END_MARKER" '
  BEGIN { in_vh = 0; is_443 = 0; injected = 0; skipping = 0 }

  # Drop lines from a previously injected block (idempotent re-wire).
  index($0, marker)    { skipping = 1; next }
  index($0, endmarker) { skipping = 0; next }
  skipping { next }

  /<VirtualHost/ {
    in_vh = 1
    is_443 = ($0 ~ /:443/) ? 1 : 0
    print; next
  }
  in_vh && /SSLEngine[[:space:]]+on/ { is_443 = 1 }
  in_vh && /<\/VirtualHost>/ {
    if (is_443 && !injected) {
      print "    " marker
      print "    ProxyRequests Off"
      print "    ProxyPreserveHost On"
      print "    # Laravel API + Sanctum CSRF-cookie route"
      print "    ProxyPass        /api/      http://127.0.0.1:" api "/api/"
      print "    ProxyPassReverse /api/      http://127.0.0.1:" api "/api/"
      print "    ProxyPass        /sanctum/  http://127.0.0.1:" api "/sanctum/"
      print "    ProxyPassReverse /sanctum/  http://127.0.0.1:" api "/sanctum/"
      print "    # Everything else -> Next.js dashboard"
      print "    ProxyPass        /          http://127.0.0.1:" web "/"
      print "    ProxyPassReverse /          http://127.0.0.1:" web "/"
      print "    RequestHeader set X-Forwarded-Proto \"https\""
      print "    ProxyTimeout 60"
      print "    " endmarker
      injected = 1
    }
    in_vh = 0; is_443 = 0
    print; next
  }
  { print }
  END { exit (injected ? 0 : 3) }
' "$VHOST_FILE" > "${VHOST_FILE}.new"
AWK_RC=$?
set -e

if [ "$AWK_RC" -ne 0 ]; then
  rm -f "${VHOST_FILE}.new"
  echo "ERROR: could not find a <VirtualHost ...:443> block to edit (awk exit $AWK_RC)." >&2
  exit 1
fi

cat "${VHOST_FILE}.new" > "$VHOST_FILE"
rm -f "${VHOST_FILE}.new"
echo "==> Injected reverse-proxy directives:"
echo "      /api/      -> 127.0.0.1:${API_PORT}"
echo "      /sanctum/  -> 127.0.0.1:${API_PORT}"
echo "      /          -> 127.0.0.1:${WEB_PORT}"

# --- 4. Validate, then reload (or roll back) ----------------------------
if apachectl configtest; then
  systemctl reload apache2
  echo "==> Apache reloaded."
  echo "    Verify:  curl -I https://${DOMAIN}        (dashboard)"
  echo "             curl -I https://${DOMAIN}/api/me  (API -> expect 401 JSON)"
else
  echo "ERROR: 'apachectl configtest' failed — restoring backup." >&2
  cp -p "$BACKUP" "$VHOST_FILE"
  echo "       Restored $VHOST_FILE from $BACKUP. Apache not reloaded." >&2
  exit 1
fi
