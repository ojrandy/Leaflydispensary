# CLAUDE.md

Online store and admin dashboard for one licensed dispensary. Deadline: Sunday 3 January 2027.

## Stack
Next.js (App Router), TypeScript strict, Tailwind CSS, shadcn/ui, PostgreSQL, Prisma, Auth.js, Zod, Nodemailer, Vitest. Package manager: npm.

## Commands
`npm run dev` · `npm run build` · `npm run lint` · `npm test` · `npx prisma migrate dev` · `npx prisma db seed`
(Valid after the project is scaffolded.)

## Rules
- Build only what docs/02-requirements.md lists. Anything else goes under "Later" in the tracker.
- Server Components by default. Client components only for interaction.
- Mutations use Server Actions. Validate every input with Zod on the server.
- Every admin action checks the session itself, not only the middleware.
- Money is stored as integers in the smallest currency unit. Prices are recalculated on the server.
- Secrets live in `.env`, never in code. Keep `.env.example` current.
- Store name, contacts, currency and minimum age come from `src/config/store.ts`.
- Original design and client-owned content only. Never copy another company's text, images, logo or branding.
- Update docs/09-project-tracker.md when a task is finished.
- A task is done when lint, tests and build pass and the page works on a phone width.

## Docs
See `docs/` (01 to 09). Read the one that matches the task.
