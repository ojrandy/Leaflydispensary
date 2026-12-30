# Architecture

One Next.js app serves the storefront and the dashboard.

```
Browser -> Next.js (pages + Server Actions) -> Prisma -> PostgreSQL
                          |
                          +-> Nodemailer -> client's SMTP (webmail)
```

No third-party APIs.

## Folders
```
src/
  app/(store)/     storefront pages
  app/admin/       dashboard pages
  components/      ui/, store/, admin/
  server/          actions, queries, mail
  lib/             validation, money, auth
  config/store.ts  name, contacts, currency, age, fees
prisma/            schema, migrations, seed
uploads/           product images (outside the build, backed up)
```

## Order flow
1. Checkout sends product IDs, quantities and customer details.
2. Server validates, loads current prices and stock.
3. One transaction creates the order and reduces stock.
4. Emails are sent after commit. A failure is recorded on the order, never rolls it back.
5. Cancelling an order returns the stock.

## Decisions
| Decision | Reason |
|---|---|
| Single app, not separate API | Less code, one deploy |
| PostgreSQL | Transactions for orders and stock |
| Guest checkout | Faster to build and to buy |
| Images on server disk | No external storage service |
