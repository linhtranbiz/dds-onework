#!/usr/bin/env bash
# DDS OneWork — one-shot VPS deploy script
# Target: Ubuntu 22.04/24.04 on Hostinger, domain onework.ddsgroup.cloud
# Usage (on the VPS, as root or sudo user):
#   sudo bash deploy.sh
#
# Re-run safe: each step is idempotent where possible.

set -euo pipefail

############################################
# Config — edit if needed
############################################
APP_NAME="dds-onework"
APP_DIR="/var/www/${APP_NAME}"
DOMAIN="onework.ddsgroup.cloud"
APP_PORT=3000

DB_NAME="dds_onework"
DB_USER="dds_app"
# Password is generated once and persisted at /root/.dds-onework.dbpass
DB_PASS_FILE="/root/.${APP_NAME}.dbpass"

ADMIN_EMAIL_FOR_CERTBOT="it.helpdesk@ddspetro.com"

############################################
# Helpers
############################################
log()  { printf "\n\033[1;34m[+] %s\033[0m\n" "$*"; }
warn() { printf "\n\033[1;33m[!] %s\033[0m\n" "$*"; }
die()  { printf "\n\033[1;31m[x] %s\033[0m\n" "$*"; exit 1; }

[[ $EUID -eq 0 ]] || die "Run as root: sudo bash deploy.sh"

############################################
# 1. System prep
############################################
log "Updating apt and installing base packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get upgrade -y
apt-get install -y curl git build-essential nginx ufw fail2ban ca-certificates gnupg

if ! command -v node >/dev/null 2>&1 || ! node -v | grep -qE '^v(20|22)\.'; then
  log "Installing Node.js 20 LTS"
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi

if ! command -v pm2 >/dev/null 2>&1; then
  log "Installing pm2"
  npm i -g pm2
fi

if ! command -v psql >/dev/null 2>&1; then
  log "Installing PostgreSQL"
  apt-get install -y postgresql postgresql-contrib
fi
systemctl enable --now postgresql

log "Configuring UFW firewall"
ufw allow OpenSSH >/dev/null
ufw allow "Nginx Full" >/dev/null
yes | ufw enable >/dev/null || true

############################################
# 2. Database
############################################
if [[ -f "$DB_PASS_FILE" ]]; then
  DB_PASS="$(cat "$DB_PASS_FILE")"
  log "Reusing existing DB password from $DB_PASS_FILE"
else
  DB_PASS="$(openssl rand -base64 24 | tr -d '/+=' | cut -c1-28)"
  umask 077
  echo -n "$DB_PASS" > "$DB_PASS_FILE"
  log "Generated new DB password -> $DB_PASS_FILE"
fi

log "Ensuring Postgres role & database exist"
sudo -u postgres psql -tAc "SELECT 1 FROM pg_roles WHERE rolname='${DB_USER}'" | grep -q 1 \
  || sudo -u postgres psql -c "CREATE USER ${DB_USER} WITH PASSWORD '${DB_PASS}';"
sudo -u postgres psql -c "ALTER USER ${DB_USER} WITH PASSWORD '${DB_PASS}';"
sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname='${DB_NAME}'" | grep -q 1 \
  || sudo -u postgres psql -c "CREATE DATABASE ${DB_NAME} OWNER ${DB_USER};"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE ${DB_NAME} TO ${DB_USER};"

############################################
# 3. App directory
############################################
[[ -d "$APP_DIR" ]] || die "App code not found at $APP_DIR — rsync the project there first."
cd "$APP_DIR"

log "Flipping Prisma schema to PostgreSQL"
sed -i 's/provider = "sqlite"/provider = "postgresql"/' prisma/schema.prisma

############################################
# 4. .env (only generated if missing)
############################################
if [[ ! -f .env ]] || ! grep -q "^DATABASE_URL=.*postgresql" .env; then
  log "Writing production .env"
  AUTH_SECRET_VAL="$(openssl rand -base64 48)"
  cat > .env <<EOF
NODE_ENV=production
NEXT_PUBLIC_APP_NAME="DDS OneWork"
NEXT_PUBLIC_APP_URL=https://${DOMAIN}

DATABASE_URL="postgresql://${DB_USER}:${DB_PASS}@127.0.0.1:5432/${DB_NAME}?schema=public"

AUTH_SECRET="${AUTH_SECRET_VAL}"
SESSION_MAX_AGE_SECONDS=28800
SESSION_IDLE_TIMEOUT_SECONDS=3600

ODOO_BASE_URL=https://odoo19.ddspetro.com
ODOO_WEB_URL=https://odoo19.ddspetro.com/odoo
ODOO_DB=
ODOO_USERNAME=
ODOO_PASSWORD=
ODOO_API_KEY=

NEXT_PUBLIC_COMPANY_SITE=https://duongdong.com.vn
NEXT_PUBLIC_HELPDESK_EMAIL=it.helpdesk@ddspetro.com
NEXT_PUBLIC_HELPDESK_PHONE=+84-000-000-0000

RATE_LIMIT_LOGIN_PER_MIN=5
ALLOWED_ORIGINS=https://${DOMAIN}
EOF
  chmod 600 .env
else
  log ".env already exists with postgres URL — leaving alone"
fi

############################################
# 5. Build
############################################
log "Installing npm deps"
npm ci

log "Generating Prisma client + applying schema"
npx prisma generate
# First-time: use db push (no migrations dir for prod yet). Idempotent.
npx prisma db push

if [[ -f prisma/seed.ts ]]; then
  log "Seeding database (safe if seed is idempotent)"
  npm run prisma:seed || warn "Seed failed or already applied — continuing"
fi

log "Building Next.js"
npm run build

############################################
# 6. pm2
############################################
log "Starting app under pm2"
if pm2 describe "$APP_NAME" >/dev/null 2>&1; then
  pm2 restart "$APP_NAME" --update-env
else
  pm2 start npm --name "$APP_NAME" -- start
fi
pm2 save
pm2 startup systemd -u root --hp /root | tail -n 1 | bash || true

############################################
# 7. Nginx
############################################
log "Writing Nginx site"
cat > /etc/nginx/sites-available/${APP_NAME} <<NGINX
server {
    listen 80;
    server_name ${DOMAIN};

    location ~ /\.(?!well-known) { deny all; }
    client_max_body_size 16M;
    server_tokens off;

    location / {
        proxy_pass         http://127.0.0.1:${APP_PORT};
        proxy_http_version 1.1;
        proxy_set_header   Upgrade \$http_upgrade;
        proxy_set_header   Connection "upgrade";
        proxy_set_header   Host \$host;
        proxy_set_header   X-Real-IP \$remote_addr;
        proxy_set_header   X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto \$scheme;
        proxy_read_timeout 60s;
    }
}
NGINX

ln -sf /etc/nginx/sites-available/${APP_NAME} /etc/nginx/sites-enabled/${APP_NAME}
[[ -f /etc/nginx/sites-enabled/default ]] && rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

############################################
# 8. HTTPS via Let's Encrypt (only if DNS resolves to this host)
############################################
SERVER_IP="$(curl -fsS https://api.ipify.org || true)"
DOMAIN_IP="$(getent hosts "$DOMAIN" | awk '{print $1}' | head -n1 || true)"

if [[ -n "$SERVER_IP" && "$SERVER_IP" == "$DOMAIN_IP" ]]; then
  log "DNS for ${DOMAIN} -> ${DOMAIN_IP} matches server. Requesting certificate."
  apt-get install -y certbot python3-certbot-nginx
  certbot --nginx -d "${DOMAIN}" --non-interactive --agree-tos -m "${ADMIN_EMAIL_FOR_CERTBOT}" --redirect || warn "Certbot failed — fix DNS then run: certbot --nginx -d ${DOMAIN}"
else
  warn "Skipping HTTPS: DNS ${DOMAIN} -> '${DOMAIN_IP:-unset}' does not match server IP '${SERVER_IP}'."
  warn "Point an A-record for ${DOMAIN} at ${SERVER_IP}, then re-run: certbot --nginx -d ${DOMAIN}"
fi

############################################
# 9. Summary
############################################
log "Deploy complete."
echo
echo "  App dir : ${APP_DIR}"
echo "  URL     : https://${DOMAIN}  (HTTP fallback: http://${SERVER_IP})"
echo "  DB pass : ${DB_PASS_FILE}"
echo "  Logs    : pm2 logs ${APP_NAME}"
echo "  Health  : curl -k https://${DOMAIN}/api/health"
echo
warn "Reminder: rotate the seeded admin password (DDS@OneWork2025) immediately."
