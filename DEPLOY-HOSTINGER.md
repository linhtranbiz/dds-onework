# DDS OneWork — Hostinger VPS Deployment Guide

This guide deploys DDS OneWork to a Hostinger Cloud VPS (Ubuntu 22.04 LTS recommended), behind Nginx with HTTPS via Let's Encrypt, using PostgreSQL.

## 0. Prerequisites

- A Hostinger VPS (Cloud or KVM), Ubuntu 22.04
- A DNS A-record pointing to the VPS (e.g. `onework.ddspetro.com`)
- SSH access as a sudo user
- The DDS OneWork repository pushed to a Git remote you can pull on the VPS

## 1. Server prep

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git build-essential nginx ufw fail2ban

# Node.js 20 LTS (Next.js 14 requires Node 18.17+)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# pm2 for keeping the app running
sudo npm i -g pm2

# PostgreSQL
sudo apt install -y postgresql postgresql-contrib
sudo systemctl enable --now postgresql

# Firewall
sudo ufw allow OpenSSH
sudo ufw allow "Nginx Full"
sudo ufw --force enable
```

## 2. Create the database

```bash
sudo -u postgres psql <<SQL
CREATE USER dds_app WITH PASSWORD 'CHANGE_ME_STRONG';
CREATE DATABASE dds_onework OWNER dds_app;
GRANT ALL PRIVILEGES ON DATABASE dds_onework TO dds_app;
SQL
```

## 3. Pull the app

```bash
sudo mkdir -p /var/www/dds-onework && sudo chown -R $USER:$USER /var/www/dds-onework
cd /var/www/dds-onework
git clone <YOUR_GIT_REMOTE> .
npm ci
```

## 4. Configure env

```bash
cp .env.example .env
nano .env
```

Required production values:

```ini
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://onework.ddspetro.com

DATABASE_URL="postgresql://dds_app:CHANGE_ME_STRONG@127.0.0.1:5432/dds_onework?schema=public"

AUTH_SECRET="$(openssl rand -base64 48)"
SESSION_MAX_AGE_SECONDS=28800
SESSION_IDLE_TIMEOUT_SECONDS=3600

ODOO_BASE_URL=https://odoo19.ddspetro.com
ODOO_WEB_URL=https://odoo19.ddspetro.com/odoo
# Fill these when wiring Phase 2 Odoo API:
ODOO_DB=
ODOO_USERNAME=
ODOO_API_KEY=

NEXT_PUBLIC_HELPDESK_EMAIL=it.helpdesk@ddspetro.com
NEXT_PUBLIC_HELPDESK_PHONE=+84-000-000-0000
```

Switch Prisma to PostgreSQL by editing `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

## 5. Build, migrate, seed

```bash
npx prisma migrate deploy   # or: npx prisma db push
npm run prisma:seed
npm run build
```

> **After seeding, immediately reset the seeded admin password through Prisma Studio or a dedicated admin tool. Never leave `DDS@OneWork2025` in a production DB.**

## 6. Start with pm2

```bash
pm2 start npm --name dds-onework -- start
pm2 save
pm2 startup systemd          # follow the printed command
```

Useful:
```bash
pm2 logs dds-onework
pm2 restart dds-onework
pm2 stop dds-onework
```

## 7. Nginx reverse proxy

`/etc/nginx/sites-available/dds-onework`:

```nginx
server {
    listen 80;
    server_name onework.ddspetro.com;

    # Block hidden files / common bad paths
    location ~ /\.(?!well-known) { deny all; }

    # Reasonable body limit for ticket attachments
    client_max_body_size 16M;

    # Hide server header
    server_tokens off;

    location / {
        proxy_pass         http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header   Upgrade $http_upgrade;
        proxy_set_header   Connection "upgrade";
        proxy_set_header   Host $host;
        proxy_set_header   X-Real-IP $remote_addr;
        proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
    }
}
```

Enable:
```bash
sudo ln -s /etc/nginx/sites-available/dds-onework /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

## 8. HTTPS (Let's Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d onework.ddspetro.com
sudo systemctl status certbot.timer   # auto-renew
```

## 9. Hardening

- **OS**: `sudo fail2ban-client status sshd` should be running.
- **Postgres**: `pg_hba.conf` should use `scram-sha-256`; only listen on `127.0.0.1`.
- **App**: see [`SECURITY-CHECKLIST.md`](./SECURITY-CHECKLIST.md).
- **Backups**: schedule `pg_dump dds_onework | gzip > /backups/$(date +%F).sql.gz` via cron + offsite copy.
- **Updates**: `unattended-upgrades` enabled for security patches.

## 10. Health checks

```bash
curl https://onework.ddspetro.com/api/health
```

Should return `{"ok":true,"db":"up",...}`.

## 11. Updating the app

```bash
cd /var/www/dds-onework
git pull
npm ci
npx prisma migrate deploy
npm run build
pm2 restart dds-onework
```

---

### Docker alternative (optional)

If you prefer containers, a minimal `Dockerfile` would:
1. `node:20-alpine` base, copy `package*.json`, `npm ci`.
2. Copy source, run `npx prisma generate && npm run build`.
3. `CMD ["npm", "start"]`.

Run with `docker run -e DATABASE_URL=... -e AUTH_SECRET=... -p 3000:3000`. Use Compose to ship Postgres + app together.
