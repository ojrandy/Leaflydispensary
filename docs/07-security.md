# Security checklist

- [ ] Admin passwords hashed (argon2 or bcrypt); no default password in production
- [ ] Session cookie HttpOnly, Secure, SameSite
- [ ] Every admin action and query checks the session
- [ ] Rate limit on login and checkout
- [ ] Zod validation on all server input
- [ ] Prices and stock computed on the server
- [ ] Uploads: images only, size limit, checked content, random file names
- [ ] Order confirmation not reachable by guessing the number
- [ ] Customer text escaped in emails
- [ ] HTTPS and security headers
- [ ] `.env` not committed
- [ ] Daily backup of database and uploads, restore tested once
- [ ] `npm audit` reviewed before release
