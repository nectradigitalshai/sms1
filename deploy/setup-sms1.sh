#!/usr/bin/env bash
set -euo pipefail

# One-time setup & deploy script for https://sms1.aryanexplus.io
# Isolated in /var/www/sms1 on port 3001 with separate DB (does not touch aryanexplus.io)

APP_DIR="/var/www/sms1"
REPO_URL="https://github.com/nectradigitalshai/sms1.git"
DOMAIN="sms1.aryanexplus.io"
LOG_DIR="/var/log/superbond-sms1"
NGINX_SITE="/etc/nginx/sites-available/sms1.aryanexplus.io"

echo "==> [1/6] Checking required tools..."
for cmd in git node npm nginx; do
  command -v "$cmd" >/dev/null 2>&1 || { echo "ERROR: $cmd not installed. See deploy/DEPLOY.md"; exit 1; }
done
if ! command -v pm2 >/dev/null 2>&1; then
  echo "Installing pm2 globally..."
  sudo npm install -g pm2
fi

echo "==> [2/6] Cloning/updating repository in $APP_DIR..."
if [ ! -d "$APP_DIR/.git" ]; then
  sudo mkdir -p "$APP_DIR"
  sudo chown -R "$USER:$USER" "$APP_DIR"
  git clone -b main "$REPO_URL" "$APP_DIR"
else
  git -C "$APP_DIR" fetch origin main
  git -C "$APP_DIR" reset --hard origin/main
fi

sudo mkdir -p "$LOG_DIR" "$APP_DIR/backend/uploads/DocumentUpload" "$APP_DIR/backend/uploads/EmployeePhoto"
sudo chown -R "$USER:$USER" "$LOG_DIR" "$APP_DIR/backend/uploads"

echo "==> [3/6] Checking backend/.env..."
if [ ! -f "$APP_DIR/backend/.env" ]; then
  cp "$APP_DIR/deploy/.env.sms1.example" "$APP_DIR/backend/.env"
  RAND_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
  sed -i "s/REPLACE_WITH_64_CHAR_RANDOM_HEX/$RAND_SECRET/" "$APP_DIR/backend/.env"
  echo "IMPORTANT: Edit $APP_DIR/backend/.env with DB_USER, DB_PASSWORD, DB_NAME=superbond_sms1, then re-run this script."
  echo "Example: nano $APP_DIR/backend/.env"
  exit 0
fi

echo "==> [4/6] Installing dependencies & building frontend..."
cd "$APP_DIR/backend"
npm ci --omit=dev
cp "$APP_DIR/deploy/ecosystem.sms1.config.js" "$APP_DIR/backend/ecosystem.sms1.config.js"

cd "$APP_DIR/frontend"
npm ci
npm run build

echo "==> [5/6] Starting/reloading PM2 & configuring Nginx..."
cd "$APP_DIR/backend"
pm2 startOrReload ecosystem.sms1.config.js --update-env
pm2 save

sudo cp "$APP_DIR/deploy/nginx-sms1.conf" "$NGINX_SITE"
sudo ln -sf "$NGINX_SITE" "/etc/nginx/sites-enabled/sms1.aryanexplus.io"
sudo nginx -t
sudo systemctl reload nginx

if [ "${ENABLE_SSL:-0}" = "1" ]; then
  echo "Issuing Let's Encrypt SSL certificate for $DOMAIN..."
  sudo certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos --redirect || echo "Certbot failed — run manually: sudo certbot --nginx -d $DOMAIN"
fi

echo "==> [6/6] Running health checks..."
sleep 2
curl -fsS http://127.0.0.1:3001/api/health && echo ""
curl -fsS -H "Host: $DOMAIN" http://127.0.0.1/api/health && echo ""
curl -fsS -H "Host: $DOMAIN" http://127.0.0.1/CallBackSubscriptionWebhook.aspx && echo ""
echo "DONE! Deployed on http://$DOMAIN (run with ENABLE_SSL=1 or certbot for HTTPS)."
