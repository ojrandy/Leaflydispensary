# Pages and routes

| Route | Page |
|---|---|
| `/` | Home |
| `/shop` | All products, search, filter (`?q=&category=&sort=`) |
| `/product/[slug]` | Product |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/order/[number]` | Confirmation (only for the browser that placed it) |
| `/about`, `/contact`, `/privacy`, `/terms` | Static |
| `/admin/login` | Login |
| `/admin` | Overview |
| `/admin/orders`, `/admin/orders/[id]` | Orders |
| `/admin/products`, `/admin/products/new`, `/admin/products/[id]` | Products |
| `/admin/categories` | Categories |

Store header: logo, search, Shop, About, Contact, cart.
Store footer: contacts, hours, policies, age and licence notice.

## Added in v1.5

| Route | Page |
|---|---|
| `/shop/[category]` | Category page |
| `/shop?strain=&brand=&effect=&thc=&min=&max=&deals=1&sort=&page=` | Shop filters (also on category pages) |
| `/admin/products/import` | CSV import, export and bulk images |

Header adds categories and a cart drawer. Home adds a carousel, strain type tiles, new arrivals, deals (when active), how ordering works, hours and contact.

Home (30 Dec rebrand) also has: photo hero, perks strip, why-order section, ordering guidance, sliding photo gallery and FAQ.

## Added in v1.7
`/blog`, `/blog/[slug]`, `/faq`, `/directory`, and from `src/content/pages.ts`: `/how-to-order`, `/delivery`, `/returns`, `/terms`, `/privacy`, `/cookies`, `/age-policy`, `/responsible-use`, `/accessibility`.
