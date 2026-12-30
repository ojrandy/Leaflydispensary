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
