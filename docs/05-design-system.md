# Design system

Original look. Replace colours with the client's brand if they have one.

| Token | Value | Use |
|---|---|---|
| primary | #3B1F4A (deep plum) | header, buttons |
| accent | #E8A33D (amber) | badges, highlights |
| background | #FAF7F2 | page |
| surface | #FFFFFF | cards |
| text | #1D1A20 | body |
| muted | #6B6570 | secondary text |
| danger | #B3261E | errors |

- Fonts (via `next/font`): Fraunces for headings, Inter for body.
- Radius 12px. Spacing on a 4px scale. Container max 1200px.
- Grid: 2 columns phone, 3 tablet, 4 desktop.
- Components: shadcn/ui first; custom only for ProductCard, CategoryTile, CartDrawer, Hero, AgeGate.
- Accessibility: visible focus, labelled inputs, contrast AA, alt text on images.
- Images: client-owned photos only; neutral placeholder until supplied.

## Leafly Dispensary identity
- Wordmark: leaf mark (`src/app/icon.svg`) plus the name in Fraunces. Name from `src/config/store.ts`.
- Share image: `src/app/opengraph-image.tsx`.
- Type scale: 14, 16, 18, 24, 30, 48px (Tailwind `sm` to `5xl`).
- Shadows: `shadow-card` at rest, `shadow-raised` for hover and drawers.
- Motion: 150ms feedback, 300ms transitions, 600ms reveals, easing `ease-out-soft`.

## Storefront visual language (30 Dec)
- Original SVG artwork in `src/components/art/`: leaf, category illustrations, strain scenes, effect icons.
- Strain colours: indica `#5A3F94`, sativa `#A85512`, hybrid `#2F6B4F`. Leaf green `#2F6B4F`, cream `#F4ECDF`.
- Large radius (24px) on banners and tiles; photography fills product cards.
- Banners auto-rotate every 7s with a pause button; still when reduced motion is set.

## Rebrand: pine and gold (30 Dec, replaces the plum colours above)
- primary `#14301F`, night `#0B1C13` (header, hero, footer), accent `#D9A847`, background `#F7F4EC`.
- Mark: seven-blade leaf in a gold ring (`src/app/icon.svg`).
- Home: full-width photo hero (cross-fade, slow zoom), sliding photo strip with pause, scroll reveals.
- Photos: CC0 placeholders in `public/photos/` (sources in `CREDITS.md`) until the client supplies its own.
