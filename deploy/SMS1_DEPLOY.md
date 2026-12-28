# Superbond Micro Services Foundation — `sms1.aryanexplus.io` Deployment Guide

DNS check confirmed: `sms1.aryanexplus.io` already resolves to **`200.97.181.227`** (same VPS as `aryanexplus.io`).
This setup keeps `sms1.aryanexplus.io` **100% isolated** from `aryanexplus.io`:
- **Directory**: `/var/www/sms1`
- **Backend Port**: `127.0.0.1:3001` (PM2 name: `superbond-sms1-backend`)
- **Database**: `superbond_sms1` (separate from `nirmaldharadb`)
- **GitHub Repo**: `https://github.com/nectradigitalshai/sms1.git` (`main`)

---

## 1. Create Separate Database (on Hostinger VPS)

```bash
sudo mysql -e "
CREATE DATABASE IF NOT EXISTS superbond_sms1 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'sms1_app'@'127.0.0.1' IDENTIFIED BY 'STRONG_PASSWORD_HERE';
GRANT ALL PRIVILEGES ON superbond_sms1.* TO 'sms1_app'@'127.0.0.1';
FLUSH PRIVILEGES;
"
```

### Import your local database (optional — keeps exact schema, menus, 5 demo apps & `superadmin` login)
On your **local Windows PC** (PowerShell):
```powershell
& "C:\xampp\mysql\bin\mysqldump.exe" -u root nirmaldharadb_dev > superbond_sms1.sql
scp superbond_sms1.sql root@200.97.181.227:/tmp/
```
On the **VPS**:
```bash
sudo mysql superbond_sms1 < /tmp/superbond_sms1.sql
rm -f /tmp/superbond_sms1.sql
```
*(Delete the local `.sql` file afterwards; never commit it to Git.)*

---

## 2. First-Time Deploy on VPS

```bash
curl -fsSL https://raw.githubusercontent.com/nectradigitalshai/sms1/main/deploy/setup-sms1.sh -o /tmp/setup-sms1.sh
bash /tmp/setup-sms1.sh
# Fill DB_PASSWORD in /var/www/sms1/backend/.env:
nano /var/www/sms1/backend/.env
# Re-run with SSL enabled:
ENABLE_SSL=1 bash /var/www/sms1/deploy/setup-sms1.sh
```

After SSL succeeds, update `COOKIE_SECURE=true` in `/var/www/sms1/backend/.env` and run `pm2 reload superbond-sms1-backend --update-env`.

---

## 3. Automatic Sync (Local -> GitHub -> `sms1.aryanexplus.io`)

Add these **Actions Secrets** in `https://github.com/nectradigitalshai/sms1/settings/secrets/actions`:
- `VPS_HOST` = `200.97.181.227`
- `VPS_USER` = your SSH user (e.g. `root` or dedicated deploy user)
- `VPS_SSH_KEY` = private SSH key (matching `~/.ssh/authorized_keys` on the VPS)
- `VPS_PORT` = `22` *(optional)*

Once set, every `git push origin main` automatically triggers `.github/workflows/deploy-sms1.yml`, runs `/var/www/sms1/deploy/deploy-sms1.sh`, rebuilds the frontend, reloads PM2, and checks `/api/health`.

---

## 4. Verify After Deploy

```bash
curl -fsS https://sms1.aryanexplus.io/api/health
curl -fsS https://sms1.aryanexplus.io/CallBackSubscriptionWebhook.aspx
pm2 status superbond-sms1-backend
pm2 logs superbond-sms1-backend --lines 40
```
