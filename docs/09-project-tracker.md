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
- [ ] Phase 3: dashboard (Must; charts and history are Should)
- [~] Phase 4: motion (rebrand, photo hero, reveals and sliding gallery done 30 Dec; Three.js Should)
- [ ] Phase 5: SEO, security, release (Must)

## Risks
| Risk | Mitigation |
|---|---|
| Client content late | Placeholders; client edits in dashboard |
| SMTP details late | Orders still land in dashboard |
| Licence unconfirmed | Do not go live |

## Later
- Registry catalogue at /products (CT public data, read-only, added 30 Dec, not linked from the header). Before launch: decide keep or hide; photo permission
