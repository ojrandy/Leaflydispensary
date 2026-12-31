# Deployment: leaflydispensary.com on Namecheap

## Before you pay for hosting
- **Get the host's written approval.** Namecheap's [hosting acceptable use policy](https://www.namecheap.com/legal/hosting/aup/) restricts selling controlled substances without permits shown in advance, and bans illegal use. Cannabis is controlled under US federal law. Ask support before launch; a breach can end the account and forfeit payment.
- Licence confirmed.

## Which plan
| | cPanel shared hosting (Stellar) | VPS |
|---|---|---|
| Server work | little | you maintain it |
| Needs | "Setup Node.js App" (Node 22+) and "PostgreSQL Databases" in cPanel | Ubuntu 24.04, 2 GB RAM or more |
| Builds | on GitHub (upload a zip) | on the server |

Check that both cPanel icons exist before choosing shared hosting.

## Environment variables
All of them are listed, with comments, in `deploy/env.production.example`.

## Launch data
On the development PC, with the database container running:

    node scripts/export-launch-data.mjs

This writes `deploy-data/database.sql` (tables and the client's catalogue) and `deploy-data/uploads.zip` (its pictures). Orders, the waiting list and admin accounts are never included. Registry and demo products are left out because their prices are invented; `--all` includes them. The folder is not in git.

Admin account, as SQL to run on the server after the import (PowerShell):

    $env:ADMIN_EMAIL="info@leaflydispensary.com"; $env:ADMIN_PASSWORD="<12+ characters>"
    npm run -s create-admin -- --sql

## Email
1. Create the mailbox `info@leaflydispensary.com` (Namecheap Private Email, or cPanel > Email Accounts).
2. Use port 465. Host: `mail.privateemail.com` for Private Email, or the server's hostname for cPanel email.
3. Add the SPF and DKIM records the provider shows, so order emails are not marked as spam.

## A. cPanel shared hosting
1. Point the domain at the hosting account (Namecheap > Domain List > Nameservers) and run SSL (AutoSSL).
2. GitHub > Actions > Build > latest run > download `leaflydispensary-site`. It holds `leaflydispensary-site.zip`.
3. File Manager: create `~/leaflydispensary` (outside `public_html`), upload the zip there and extract it.
4. Upload `uploads.zip` to the home folder and extract it, giving `~/uploads`.
5. PostgreSQL Databases: create a database and a user, and grant the user all privileges.
6. Import the data (Terminal or SSH), then paste the admin statement into the same `psql`:

       psql -h localhost -U DB_USER -d DB_NAME -f database.sql

7. Setup Node.js App > Create: Node 22 or newer, mode Production, application root `leaflydispensary`, URL `leaflydispensary.com`, startup file `app.js`.
8. Add each variable from `deploy/env.production.example` there. Set `UPLOAD_DIR=/home/CPANEL_USER/uploads` and `CLIENT_IP_HEADER=x-forwarded-for`.
9. Do **not** press "Run NPM Install": the zip already holds everything. Press Restart.
10. Add the lines in `deploy/cpanel/htaccess.txt` to `public_html/.htaccess`.

### Releases through GitHub
Used instead of steps 2, 3 and the zip upload above. Each push to `main` publishes the built site to the `cpanel` branch.

1. Git Version Control > Create: clone the repository to `repositories/Leaflydispensary`, then Manage > Checked-Out Branch > `cpanel`.
2. Pull or Deploy > Deploy HEAD Commit. `deploy/cpanel/cpanel.yml` copies the site into `~/leaflydispensary` and restarts it.
3. Cron Jobs, every 5 minutes, to deploy new releases by itself:

       cd /home/leafbqwu/repositories/Leaflydispensary && git fetch -q origin cpanel && [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/cpanel)" ] && git merge -q --ff-only origin/cpanel && /usr/bin/uapi VersionControlDeployment create repository_root="$PWD" > /dev/null

The database and uploads are not in git; they are uploaded once.

## B. VPS (Ubuntu)
1. Install Node 22, PostgreSQL, Nginx, PM2 and Certbot. Allow only ports 22, 80 and 443.
2. Point the domain's A records (`@` and `www`) at the server.
3. Create the database and user. Clone the repository to `/var/www/leaflydispensary`.
4. Copy `deploy/env.production.example` to `.env`, fill it in, and set `UPLOAD_DIR=/var/lib/leaflydispensary/uploads`.
5. Unzip the pictures there, owned by the user that runs the app.
6. Import the data: `psql "$DATABASE_URL" -f database.sql`, then run the admin statement.
7. `npm ci && npx prisma migrate deploy && npm run build`
8. `pm2 start deploy/vps/ecosystem.config.cjs && pm2 save && pm2 startup`
9. Install `deploy/vps/nginx.conf`, then run `certbot --nginx -d leaflydispensary.com -d www.leaflydispensary.com`.

**New release:** `git pull && npm ci && npx prisma migrate deploy && npm run build && pm2 restart leaflydispensary`

## Database changes after launch
On cPanel, run each new `prisma/migrations/*/migration.sql` with `psql` before uploading the new zip, then add it to Prisma's history (`npx prisma migrate resolve --applied NAME`) if the database is reachable from your PC.

## Backups (daily, keep a copy off the server)
    pg_dump "$DATABASE_URL" > backup-$(date +%F).sql
    tar -czf uploads-$(date +%F).tar.gz -C "$UPLOAD_DIR" .

## After going live
- [ ] `https://leaflydispensary.com` loads; `http` and `www` redirect to it
- [ ] Admin login works
- [ ] Test order: it shows in the dashboard and both emails arrive; then cancel it
- [ ] Upload a picture in the dashboard and see it on the product page
- [ ] After six quick test orders from one network, a different network can still order (rate limit reads the right address)
- [ ] Backups scheduled

## Neon database
The shared host blocks port 5432. When `DATABASE_URL` points at `*.neon.tech`, the site connects over WebSockets on port 443 (`src/lib/db.ts`).
