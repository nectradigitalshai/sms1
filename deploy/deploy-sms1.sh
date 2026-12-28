#!/usr/bin/env bash
set -euo pipefail

# Fast sync script: pulls latest main from GitHub, rebuilds UI, reloads PM2, verifies health.
APP_DIR="/var/www/sms1"
DOMAIN="sms1.aryanexplus.io"

echo "==> Pulling latest main from origin..."
git -C "$APP_DIR" fetch origin main
git -C "$APP_DIR" checkout main
git -C "$APP_DIR" pull --ff-only origin main

echo "==> Installing backend dependencies..."
cd "$APP_DIR/backend"
npm ci --omit=dev
cp "$APP_DIR/deploy/ecosystem.sms1.config.js" "$APP_DIR/backend/ecosystem.sms1.config.js"

echo "==> Building frontend..."
cd "$APP_DIR/frontend"
npm ci
npm run build

echo "==> Reloading PM2 service..."
cd "$APP_DIR/backend"
pm2 startOrReload ecosystem.sms1.config.js --update-env
pm2 save

echo "==> Health check..."
for url in http://127.0.0.1:3001/api/health "https://$DOMAIN/api/health"; do
  curl --retry 5 --retry-connrefused --retry-delay 2 --max-time 10 -fsS "$url" |
    node -e 'const r=JSON.parse(require("fs").readFileSync(0,"utf8")); if(r.ok!==true || r.service!=="nirmaldhara-backend") process.exit(1)'
done
curl -fsS --max-time 15 "https://$DOMAIN/login" | grep -F 'Superbond Micro Services Foundation'
echo "SYNC COMPLETE!"
