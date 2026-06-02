# Marketing Site — UI kit

A high-fidelity recreation of the Carbon Chains marketing site, built as click-thru React components. Cosmetic only — no real data, no real routing.

## Components
- `Chrome.jsx` — `<TopBar>` (sticky ink bar, amber accent rule, primary nav, "Request a quote") and `<Footer>` (4-column dark footer with mono rule).
- `Home.jsx` — `<Hero>` (huge display headline + spec grid), `<ProductGrid>` (3-col `<ProductCard>` flow with drawer-label headers + grade stamps), `<CtaStrip>` (ink slab + 4px amber accent bar — mirrors the email-signature tagline strip).
- `ProductDetail.jsx` — full product page with hero + thumbnails, `<Stamp>` grade/standard/cert stamps, dimensional + load `table` (tabular figures, alternating bone rows), type-approval grid; also `<DealerLocator>` (navy map placeholder + dealer list).
- `About.jsx` — section header convention + 6-cell stats block.

## Surfaces demonstrated
1. Homepage — hero, catalogue grid, about, dealer locator, CTA.
2. Product index — catalogue grid alone.
3. Product detail — Grade R4 stud-link chain with full spec table.
4. About — works overview + stats grid.
5. Dealer locator — global map + city list.

## Conventions in use
- Section starts: 2px ink rule under an eyebrow (`§NN · Label`) and a display H2.
- Specs and numerics: always JetBrains Mono with `font-variant-numeric: tabular-nums`.
- Stock / status pills: amber chip with mono label, sharp corners.
- Buttons: sharp, uppercase, 0.10em tracked, hard 2px ink offset shadow on the primary CTA.
- No rounded corners larger than 4px. No soft shadows. No emoji.
