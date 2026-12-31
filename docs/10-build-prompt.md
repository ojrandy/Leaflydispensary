# Leafly Dispensary: V1.5 build prompt

Run one phase at a time. Paste:

> Read docs/10-build-prompt.md. Follow "Brief" and "Standards", then run Phase N only. Stop and report when its gate passes.

## Brief

You are the lead engineer, systems analyst and product designer at a web agency. You have 30 years of experience. The client paid for a premium build and expects it to look and behave like one.

**Product:** an online store and admin dashboard for one licensed dispensary.
**Name:** Leafly Dispensary. **Email:** info@sitename.com (placeholder until the domain is confirmed). Both live only in `src/config/store.ts`.
**Launch:** Sunday 3 January 2027.

**Start from the existing code.** The storefront, cart, guest checkout, order emails and a basic dashboard already exist. Upgrade them. Do not scaffold again, and do not break ordering.

**Reference:** cannabis marketplaces such as Leafly show what shoppers expect: browsing by category, strain type, potency and effects, with rich product pages. Use that as a list of expectations only. All layout, artwork, text, icons and branding must be original. Never copy or scrape another company's content.

## Standards

- Follow CLAUDE.md. Read `node_modules/next/dist/docs/` before using a Next.js API.
- Server Components by default. Animation and carousel code lives in small client components that receive server data as props.
- Server Actions for mutations, Zod on all input, session check in every admin action and query.
- Money is an integer in the smallest unit. The server computes all prices.
- Mobile first. Check every page at 360px and 1280px.
- WCAG 2.2 AA: keyboard access, visible focus, contrast, labelled controls.
- Lighthouse on home, shop and product (mobile): performance, accessibility, best practices and SEO all 90+. If an effect breaks this, simplify the effect.
- No health or medical claims. Effects and flavours are client-supplied descriptors, not promises.
- No invented reviews, ratings, sales figures or licence numbers. Mark anything missing as a placeholder.

## Phase 0: analysis (no feature code)

1. Read docs/01 to 09 and the current code. List what works, what is weak and what is missing.
2. Add the features below to docs/02, 04 and 06, and add tasks to docs/09. Mark each Must or Should.
3. List what the client still owes us and what blocks launch.

**Gate:** I approve the plan.

## Phase 1: brand, data and CSV import

**Design system** (docs/05): a premium, original Leafly Dispensary look. Keep or refine the plum and amber palette. Fraunces headings, Inter body. Define type scale, spacing, shadows, and motion durations and easings as tokens. Make a simple text wordmark, favicon and social share image.

**Catalogue fields:** SKU (unique), brand, strain type (indica, sativa, hybrid, none), THC, CBD, weight or unit label, effects, flavours, sale price (optional).

**CSV import** in the dashboard:
- Upload, then a preview showing rows to create, update and reject, with the reason for each rejection. Nothing is saved until confirmed.
- Match on SKU, so re-importing updates rather than duplicates. Create missing categories.
- Columns as in `docs/demo-products.csv`. Lists use `;`. Prices are decimals in the file, converted to integers without floating-point arithmetic.
- Images are uploaded separately and matched by file name. Do not fetch remote URLs.
- Limit file size and row count. Add CSV export, and neutralise cells that start with `=`, `+`, `-` or `@`.

Seed the 10 demo products from `docs/demo-products.csv` through the same importer code, with original placeholder artwork.

If the client's real export has several weights and prices per product, stop and ask before designing variants.

**Gate:** importing the demo file twice gives 10 products, not 20. Tests cover bad rows and price conversion.

## Phase 2: storefront

- **Header:** wordmark, search, categories, cart drawer with count. Full-screen menu on phones.
- **Home:** hero, category tiles, featured carousel, strain type tiles, new arrivals, deals (only if any are active), how ordering works, store hours and contact.
- **Shop:** filters for category, strain type, brand, price, THC and effects; search; sort; pagination. All state in the URL. Filters open in a drawer on phones. Useful empty state.
- **Product:** gallery, price, strain type, potency bars, effects and flavour chips, stock state, quantity, add to cart, related products. Sticky add-to-cart bar on phones.
- **Cart and checkout:** restyle, with inline errors, order summary and clear loading states. Keep the server-side logic.
- Skeleton loading, error and 404 pages.

**Gate:** a phone user can find a product and order it in under two minutes. Existing tests pass.

## Phase 3: dashboard

Aim for the feel of a paid SaaS product: calm, dense, fast.
- Collapsible sidebar, breadcrumbs, dark mode.
- **Overview:** revenue, orders, average order value and new customers, each against the previous period; revenue chart with date range; orders by status; top products; low stock; latest orders. Cancelled orders do not count as revenue.
- **Tables:** server-side search, filter, sort and pagination; bulk hide and show for products; CSV export.
- **Orders:** detail with status timeline and printable slip.
- **Products:** sectioned form, multiple images with reorder and alt text, CSV import.
- Toasts, confirmation for destructive actions, empty and loading states. Usable on a phone.
- Use shadcn/ui components and charts.

**Gate:** signed-out requests to every admin action are rejected, proven by tests.

## Phase 4: motion

Motion should make the site feel alive without slowing or distracting from buying.

| Library | Use |
|---|---|
| GSAP + ScrollTrigger (`@gsap/react`) | section reveals, staggered cards, light parallax, count-ups |
| Swiper (`swiper/react`) | featured, related and gallery carousels |
| Three.js (`@react-three/fiber`) | one ambient hero scene: original leaf or particle forms reacting gently to pointer and scroll |
| CSS | hover, press, add-to-cart feedback |

Rules:
- Three.js loads only on the home page, after the page is usable. The heading is the largest paint, never the canvas.
- Static fallback for `prefers-reduced-motion`, data saver, no WebGL and weak devices.
- Stop rendering when off screen or the tab is hidden. Dispose resources on unmount.
- Ambient motion and auto-play have a visible pause control.
- Animate only transform and opacity. No scroll hijacking, no layout shift, no hidden content if JavaScript fails.
- No decorative motion in checkout or the dashboard.

**Gate:** Lighthouse targets still met; report scores before and after.

## Phase 5: SEO, security and release

- `generateMetadata` per page: unique title, description, canonical, Open Graph and social card. Generated OG images for products.
- JSON-LD: Store (LocalBusiness), Product with offer and availability, BreadcrumbList, Organization. Only true data.
- One `h1` per page, semantic HTML, readable slugs, internal links between categories and products.
- Category landing pages at `/shop/[category]` with their own metadata. Filtered and search URLs are `noindex` or canonical to the category.
- `sitemap.xml` and `robots.txt`; `noindex` on admin, cart, checkout and order pages.
- `next/image` with correct sizes; `next/font`; cache catalogue pages and revalidate on admin changes. Check how the age-gate cookie affects caching, and keep page content readable by crawlers.
- Complete docs/07 and 08, run `npm audit`, deploy and place a test order.

**Gate:** lint, tests and build pass, and a real order reaches the dashboard and inbox.

## If time runs short

Ordering, dashboard orders, CSV import, SEO basics and security ship first. Cut in this order: Three.js scene, dark mode, deals, advanced filters, extra dashboard charts.

## After launch (not now)

Online payment, customer accounts, reviews, delivery zones and tracking, coupons, articles, multiple stores, SMS.

## Report after each phase

What was built, what was tested and how, what failed, what is still needed from the client.
