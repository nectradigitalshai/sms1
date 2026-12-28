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
sleep 2
curl -fsS http://127.0.0.1:3001/api/health && echo ""
curl -fsS -H "Host: $DOMAIN" http://127.0.0.1/api/health && echo ""
echo "SYNC COMPLETE!"
