# Project tracker

Status: `[ ]` to do · `[~]` doing · `[x]` done

## Wed 30 Dec: plan
- [x] Docs and prompts
- [ ] Send the client the open items (01-project-brief)

## Thu 31 Dec: foundation and storefront
- [x] Scaffold, dependencies, database (Docker `dispensary-db`, port 5434), seed
- [x] Layout, age gate, home
- [x] Shop, product page

## Fri 1 Jan: ordering
- [x] Cart, checkout, order creation
- [x] Emails (tested with Mailpit; real SMTP details still needed)

## Sat 2 Jan: dashboard
- [~] Login, overview, orders (built; click-through and phone check left)
- [~] Products, categories, uploads (built; click-through and phone check left)

## Sun 3 Jan: release (afternoon at latest)
- [~] Real content, static pages, SEO (placeholders and SEO files in; client content needed)
- [ ] Security checklist
- [ ] Deploy and test order

## V1.5 (docs/10)
- [x] Phase 0: analysis and requirements (approved 30 Dec)
- [~] Phase 1: brand, data, CSV import (built; click-through and phone check left)
- [x] Phase 2: storefront (Must; phone order flow checked 30 Dec)
- [~] Phase 3: dashboard (sidebar, search, pagination, charts, top products done; image reorder and alt text, order history, printable slip, bulk hide left)
- [x] Phase 4: motion (rebrand, photo hero, sliding gallery 30 Dec; directional GSAP scroll reveals, Swiper product rows 31 Dec; Three.js hero leaves tried and removed at client request, hero no longer pauses on hover; Lighthouse scores not yet taken)
- [ ] Phase 5: SEO, security, release (Must)

## V1.6 (30 Dec)
- [x] Age accept/decline, Christmas offer, waiting list and code, returning-customer discount, notice bar, service photos
- [x] $250 minimum order after discount (cart, checkout and server)
- [ ] Privacy policy must cover waiting list emails before launch

- [~] v1.7: icons, footer, information and legal pages, 56 blog articles (built; page text awaiting approval)
- [x] 31 Dec: hero controls removed, larger photos, picture compositions on home, alternating section colours

- [x] 31 Dec: 119 catalogue products imported from the client's WordPress store (docs/premiuminsane-products.csv, scripts/import-premium.ts). Stock is a placeholder of 20; sizes collapsed to the smallest; brand-name items need rights check

- [x] 31 Dec: hosting preparation for leaflydispensary.com on Namecheap (docs/08): real email, standalone build workflow, cPanel and VPS configs, launch data export
- [ ] Get Namecheap approval for a cannabis business before launch
- [ ] Choose catalogue for empty categories (Pre-rolls, Vapes, Edibles, Concentrates, Topicals); phone and address for the store

- [x] 31 Dec: product sizes (price and stock per size, size picker, cart, checkout, dashboard, CSV sizes column); photos normalised to 1000x1000; shop product count removed; site name set to Leafly Dispensary
- [x] 31 Dec: Smartsupp live chat on store pages (after the age check); privacy and cookie text updated, awaiting approval

## Risks
| Risk | Mitigation |
|---|---|
| Client content late | Placeholders; client edits in dashboard |
| SMTP details late | Orders still land in dashboard |
| Licence unconfirmed | Do not go live |
- [x] 31 Dec: v1.8 dashboard redesign (sign-in, shell, charts, order and product tables); checked on desktop and at 390px with sample data

- [x] 31 Dec: verified-buyer product reviews (invite email, order page form, dashboard approval, stars on product page and cards)

## Later
- Registry catalogue at /products (CT public data, read-only, added 30 Dec, not linked from the header). Before launch: decide keep or hide; photo permission


- 31 Dec: client logo and favicon, licence number, five-slide hero with product photos, gentler animation, more wording on contact, about, FAQ and policy pages. Before launch: replace hero stock photos with the client's own if available; the "concentrates-explained" blog photo shows an ointment, not a concentrate

- [x] 31 Dec: online payments (57 options toggled in Admin > Payments, details and logo per option, screenshot and reference upload, accept only after proof). Before launch: switch on and fill in the real options; admin screens to be checked signed in
- [x] 31 Dec: footer phone layout (compact category links, accordion menu); FDA statement and link above the licence number (not an "FDA Approved" claim)
