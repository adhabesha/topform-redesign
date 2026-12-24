#!/usr/bin/env bash
# install-linux.sh - installs (or updates) the Topform website on a Linux server (Ubuntu/Debian recommended).
# Run from INSIDE the unpacked topform-release folder:   sudo bash install-linux.sh
set -euo pipefail
[ "$(id -u)" -eq 0 ] || { echo "Please run with sudo:  sudo bash install-linux.sh"; exit 1; }
HERE="$(cd "$(dirname "$0")" && pwd)"
DIR=/opt/topform
[ -f "$HERE/app" ] || { echo "ERROR: 'app' was not found next to this script. Run it from inside the unpacked topform-release folder."; exit 1; }

id topform >/dev/null 2>&1 || useradd --system --home "$DIR" --shell /usr/sbin/nologin topform
mkdir -p "$DIR/backups"
UPDATE=0; [ -f "$DIR/config.env" ] && UPDATE=1
systemctl stop topform 2>/dev/null || true
[ -f "$DIR/app" ] && cp -f "$DIR/app" "$DIR/app.previous"
install -m 755 "$HERE/app" "$DIR/app"
DOMAIN=""

if [ "$UPDATE" -eq 1 ]; then
  echo "Existing installation found: updating the program only. Your settings and data are untouched."
else
  echo "First-time installation into $DIR"
  if [ -d "$HERE/data" ]; then cp -a "$HERE/data" "$DIR/data"; else mkdir -p "$DIR/data/uploads"; fi
  echo
  echo "Question 1 of 2: the website address"
  echo "  Type the domain name people will use, e.g. www.yourcompany.com (several names: separate with a space)."
  echo "  Press Enter if the site is only for your internal network."
  read -r -p "Domain name: " DOMAIN
  echo
  echo "Question 2 of 2: the ADMIN password (used to log in at /admin to edit the website)"
  while true; do
    read -r -s -p "Choose an admin password (at least 10 characters): " P1; echo
    read -r -s -p "Type it again: " P2; echo
    if [ "$P1" != "$P2" ]; then echo "The two passwords are different. Try again."; continue; fi
    if [ "${#P1}" -lt 10 ]; then echo "Too short. Use at least 10 characters."; continue; fi
    break
  done
  PORT=80; [ -n "$DOMAIN" ] && PORT=8080
  umask 077
  cat > "$DIR/config.env" <<CFG
# Topform settings. After changing a value, restart the website:  sudo systemctl restart topform
ADMIN_PASSWORD=$P1
PORT=$PORT
DATA_DIR=data
MAX_UPLOAD_MB=40
HOME_PAGE=home-9.html
CFG
fi

chown -R topform:topform "$DIR"
chmod 600 "$DIR/config.env"
install -m 644 "$HERE/topform.service" /etc/systemd/system/topform.service
systemctl daemon-reload
systemctl enable --now topform

# nightly backup at 03:00, kept 30 days
cat > /etc/cron.d/topform-backup <<'CRON'
0 3 * * * root tar czf /opt/topform/backups/topform-data-$(date +\%F).tgz -C /opt/topform data && find /opt/topform/backups -name 'topform-data-*.tgz' -mtime +30 -delete
CRON

# HTTPS front door (Caddy) when a domain name was given
if [ -n "$DOMAIN" ]; then
  if ! command -v caddy >/dev/null 2>&1; then
    echo "Installing Caddy (free program that provides HTTPS)..."
    apt-get update -y
    apt-get install -y debian-keyring debian-archive-keyring apt-transport-https curl gpg
    curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
    curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | tee /etc/apt/sources.list.d/caddy-stable.list >/dev/null
    apt-get update -y
    apt-get install -y caddy
  fi
  NAMES="$(echo "$DOMAIN" | tr -s ' ' | sed 's/ /, /g')"
  cat > /etc/caddy/Caddyfile <<CADDY
$NAMES {
	request_body {
		max_size 45MB
	}
	reverse_proxy 127.0.0.1:8080
}
CADDY
  systemctl enable --now caddy
  systemctl reload caddy || systemctl restart caddy
fi
if command -v ufw >/dev/null 2>&1 && ufw status | grep -q "Status: active"; then ufw allow 80/tcp; ufw allow 443/tcp; fi

sleep 4
PORT_NOW="$(grep -E '^PORT=' "$DIR/config.env" | head -1 | cut -d= -f2)"
if curl -fsS "http://127.0.0.1:${PORT_NOW:-80}/healthz" >/dev/null; then
  echo; echo "The website is running."
  if [ -n "$DOMAIN" ]; then echo "Next: make sure '$DOMAIN' points to this server (guide Part 5), then open https://$DOMAIN"; else echo "Open  http://$(hostname -I | awk '{print $1}')/  in a browser on your network (admin at /admin)."; fi
  echo "Then follow guide Part 6 to log in and set up email."
else
  echo; echo "The health check did not answer. Last log lines:"; journalctl -u topform -n 20 --no-pager || true
  echo "See the guide, Part 9 (Troubleshooting)."; exit 1
fi
