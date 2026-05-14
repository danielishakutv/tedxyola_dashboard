#!/usr/bin/env bash
# Find the Apache vhost for dashboard.tedxyola.com and inject the
# reverse-proxy directives into its <VirtualHost ...:443> block.
#
# Safe to re-run: it backs up the file, only edits the :443 block,
# is idempotent (won't double-insert), and runs `apachectl configtest`
# before reloading — restoring the backup if the test fails.
#
# Usage (on the VPS, as root):
#   sudo bash deploy/wire-apache.sh
#
# Override defaults if needed:
#   sudo DOMAIN=dashboard.tedxyola.com PROXY_PORT=3200 bash deploy/wire-apache.sh
set -euo pipefail

DOMAIN="${DOMAIN:-dashboard.tedxyola.com}"
PROXY_PORT="${PROXY_PORT:-3200}"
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

# --- 2. Idempotency -----------------------------------------------------
if grep -qF "$MARKER" "$VHOST_FILE"; then
  echo "==> Reverse-proxy block already present — nothing to do."
  echo "    (To re-wire, delete the marked block in $VHOST_FILE and re-run.)"
  exit 0
fi

# --- 3. Back up ---------------------------------------------------------
BACKUP="${VHOST_FILE}.bak-$(date +%Y%m%d%H%M%S)"
cp -p "$VHOST_FILE" "$BACKUP"
echo "==> Backup saved: $BACKUP"

# --- 4. Inject before the </VirtualHost> of the first :443 block --------
set +e
awk -v port="$PROXY_PORT" -v marker="$MARKER" -v endmarker="$END_MARKER" '
  BEGIN { in_vh = 0; is_443 = 0; injected = 0 }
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
      print "    ProxyPass        /  http://127.0.0.1:" port "/"
      print "    ProxyPassReverse /  http://127.0.0.1:" port "/"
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
echo "==> Injected reverse-proxy directives (-> 127.0.0.1:${PROXY_PORT})"

# --- 5. Validate, then reload (or roll back) ----------------------------
if apachectl configtest; then
  systemctl reload apache2
  echo "==> Apache reloaded."
  echo "    Verify:  curl -I https://${DOMAIN}"
else
  echo "ERROR: 'apachectl configtest' failed — restoring backup." >&2
  cp -p "$BACKUP" "$VHOST_FILE"
  echo "       Restored $VHOST_FILE from $BACKUP. Apache not reloaded." >&2
  exit 1
fi
