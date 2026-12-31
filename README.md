# Leafly Dispensary

Online store and admin dashboard for [leaflydispensary.com](https://leaflydispensary.com).

Next.js (App Router), TypeScript, Tailwind CSS, PostgreSQL with Prisma, Auth.js, Nodemailer.

## Run locally
Needs Node 22.12 or newer and PostgreSQL.

    npm ci
    cp .env.example .env      # fill in DATABASE_URL and AUTH_SECRET
    npx prisma migrate dev
    npx prisma db seed        # demo products
    npm run create-admin      # needs ADMIN_EMAIL and ADMIN_PASSWORD
    npm run dev

## Check
    npm run lint && npm test && npm run build

## Deploy
See [docs/08-deployment.md](docs/08-deployment.md). Store details (name, contacts, currency, minimum age, offers) are in `src/config/store.ts`.
