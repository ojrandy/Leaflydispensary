# Requirements (v1)

## Storefront
- Age gate, remembered in a cookie
- Home: hero, category tiles, featured products
- Shop: product grid, category filter, search, sort by price
- Product page: images, price, description, strength (THC/CBD), stock state
- Cart (stored in the browser)
- Guest checkout: name, phone, email, delivery or pickup, address, note
- Payment on delivery or pickup
- Order confirmation page with order number
- About, contact, privacy, terms

## Dashboard
- Admin login
- Overview: new orders, today's orders, today's sales, low stock
- Orders: list, filter by status, detail, change status
- Products: create, edit, hide, image upload, stock
- Categories: create, edit

## Email
- New order to the store inbox
- Confirmation to the customer

## Non-functional
- Works from 360px wide
- Lighthouse performance and accessibility 90+ on home and shop
- Page titles, descriptions, sitemap, robots

## Not in v1 (see v2 prompts)
Online payment, customer accounts, reviews, delivery tracking, multiple stores, blog, SMS.

# Requirements (v1.5, build prompt in docs/10)

Status: approved 30 Dec 2026. **Must** ships at launch; **Should** is dropped first if time runs short.

## Must
- Leafly Dispensary brand: design tokens, wordmark, favicon, share image
- Product fields: SKU, brand, strain type, unit label, effects, flavours
- CSV import with preview (match on SKU), CSV export, bulk image upload matched by file name
- Shop: filters for category, strain type, brand and price; pagination; state in the URL
- Category pages `/shop/[category]`
- Product page: potency, effects, flavours, quantity, related products, sticky add to cart on phones
- Cart drawer; loading, error and 404 pages
- Dashboard: sidebar, search and pagination on orders and products, image reorder and alt text
- SEO: canonical and Open Graph metadata, JSON-LD, sitemap with categories
- Scroll reveals and carousels, respecting reduced motion with a pause control

## Should
- Overview KPIs against the previous period, revenue chart, top products
- Order status history and printable slip; bulk hide and show
- Sale price and deals section; THC and effects filters
- Three.js home hero; dark mode

The "Not in v1" list above still applies.

# Requirements (v1.7, requested 31 Dec, awaiting approval of page text)
- Original line icons for all categories
- Pages: how to order, delivery, returns, FAQ, responsible use, about, contact, product directory
- Legal pages: terms, privacy, cookies, age policy, accessibility
- Blog with 50+ articles (in `src/content`), linked to products and categories

# Requirements (v1.6, requested 30 Dec)
- Age dialog with Accept and Decline (21+)
- Christmas offer: 30% off until 31 January 2027 (end of day, US Eastern), popup after the age dialog, applied at checkout
- Waiting list signup (dashboard list) with discount code WELCOME10 (10%)
- Returning customers: 25% off when completed orders (same email and phone) total $1,000 or more
- One discount per order, the best one; delivery is not discounted
- Minimum order $250 in items, counted after the discount (requested 1 Jan)
- Scrolling header notice naming the official domain and warning about scams
- Home: service photos, offer banner, waiting list

# Requirements (v1.9, requested 31 Dec): product reviews
Moves reviews out of "Not in v1".
- Anyone past the age check can review a product (1 to 5 stars, optional comment); all reviews look the same on the store
- Invitation email when an order is marked completed
- Shown after approval in the dashboard; average and count on the product page and cards
- No made-up, imported or copied reviews

# Requirements (v1.8, requested 31 Dec): dashboard redesign
- Branded sign-in screen and dashboard shell: sidebar, top bar, Ctrl+K search
- Overview: periods (7, 30, 90 days, 12 months, drag to choose) compared with the period before; booked and collected sales, orders, customers
- Charts (Chart.js and D3): sales over time, sales by category, order pipeline, follow-up gauge, busiest hours, most ordered, inventory map, price spread
- Items needing action, filtering by clicking charts, activity table with search and CSV
- Animations that respect reduced motion; table view behind the main charts
