# Prompts

Run one at a time, in order. Check the result before the next. CLAUDE.md is loaded automatically.

## V1

**1. Foundation**
> Read docs/02, 03, 04 and 05. Scaffold Next.js in this folder with TypeScript, Tailwind and shadcn/ui, keeping the existing docs. Add Prisma, Auth.js, Zod, Nodemailer and Vitest. Create the schema, first migration, a seed with clearly fake sample products, `src/config/store.ts`, design tokens and `.env.example`. Ask me how I want to run PostgreSQL locally if it is not available. Finish when lint and build pass.

**2. Storefront**
> Read docs/05 and 06. Build the store layout, age gate, home, shop (search, category filter, price sort) and product page from the database. Mobile first. Check each page in the browser at 360px and 1280px.

**3. Cart and checkout**
> Read docs/03, 04 and 07. Build the cart, guest checkout, the order transaction and the confirmation page. Add tests for totals, stock limits and invalid input.

**4. Emails**
> Send the store and customer order emails over SMTP after the order is saved. A mail failure must be recorded on the order and must not fail checkout. Test both cases.

**5. Dashboard**
> Read docs/02, 06 and 07. Build admin login, overview, orders with status changes (cancel returns stock), products with image upload, and categories. Add a script to create an admin user. Test that admin actions reject signed-out requests.

**6. Release check**
> Go through docs/07 and 08. Add metadata, sitemap, robots and the static pages with placeholders where the client has not supplied text. Run lint, tests, build and npm audit. Report what passes, what fails and what still needs the client.

## V1.5: marketplace-style features (original design)

Run after V1 prompt 5. Each is independent, so stop wherever the deadline requires.

Put this at the top of every prompt below:
> Act as a senior developer and system analyst. Keep our design system (docs/05). Do not copy any other site's text, images, icons, layout artwork or branding. Use only client-supplied content, otherwise clearly marked placeholders. First add the feature to docs/02 and docs/06, then build it, check it at 360px and 1280px, and run lint, tests and build.

**A. Richer home**
> Add promotional banners managed in the dashboard (image, heading, link, order, active), category tiles with client images, and a new arrivals row. A banner rotation must be pausable and keyboard accessible.

**B. Deals**
> Add an optional sale price with start and end dates to products, a `/deals` page and a sale badge. Checkout must charge the price valid on the server at order time. Add tests for start and end boundaries.

**C. Better filtering**
> Add brand, type (indica, sativa, hybrid) and price range to products, the dashboard form and the shop filters. Filters live in the URL.

**D. Learn section**
> Add articles managed in the dashboard with `/learn` and `/learn/[slug]`. Store plain text or Markdown and render it without raw HTML. Publish no health claims the client has not supplied and approved.

**E. Trust and finding the store**
> Add an about page, contact details, opening hours and delivery areas from the dashboard, a licence number in the footer, and structured data for the business and products.

## V2 (after launch, only what the client asks for)

**1. Delivery**
> Add delivery zones with fees, editable in the dashboard, and a status history on each order.

**2. Customer accounts**
> Add optional accounts with order history and reorder. Keep guest checkout.

**3. Promotions**
> Add discount codes with expiry and usage limit, applied and verified on the server.

**4. Reports and staff**
> Add sales reports by date and product with CSV export, and a staff role that cannot edit products or users.

**5. Online payment**
> First list payment providers that legally accept this business in its region, with sources. Wait for my choice before writing code.
