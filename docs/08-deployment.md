# Deployment

Target: Linux VPS with Node.js LTS, PostgreSQL, Nginx, PM2, Let's Encrypt.
Confirm the host's terms allow a cannabis business.

## Environment
```
DATABASE_URL=
AUTH_SECRET=
AUTH_URL=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
ORDER_INBOX=
UPLOAD_DIR=
```

## Release
1. `npm ci`
2. `npx prisma migrate deploy`
3. `npm run build`
4. Restart with PM2
5. Place a test order; check dashboard and inbox

Nginx must set `proxy_set_header X-Real-IP $remote_addr;` (checkout rate limit uses it).

## Before going live
- [ ] Licence confirmed
- [ ] Admin account created with a strong password
- [ ] Test data removed
- [ ] DNS pointed, HTTPS working
- [ ] Backups scheduled

## Admin account
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` (12+ characters), then run `npm run create-admin`. Running it again resets the password.
