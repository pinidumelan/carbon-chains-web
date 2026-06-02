# Carbon Chains — Design System

> Supplier of marine anchor chains and anchors for vessels of every scale — recreational boats through commercial shipping. The brand is **industrial, heavy, utilitarian**. It feels like a shipyard, drydock, or marine engineering catalogue. Closer to Caterpillar, Maersk, or a Lloyd's Register certificate than to a yacht‑club or eco‑tech startup.

This repository powers Carbon Chains' marketing site, brand collateral, invoices, packing slips, and email signatures. It is also designed to be used as a Claude **skill** (see `SKILL.md`) so a designer or agent can prototype on‑brand in seconds.

## Sources & inputs

| Source | Status | Path |
|---|---|---|
| Carbon Chains wordmark logo (SVG) | ✅ provided by user | `uploads/Carbon Chains Logo.svg` → `assets/logo-carbon-chains.svg` |
| Brand brief (palette, type direction, components to prioritise) | ✅ provided in chat | n/a |
| Email signature prototype (charcoal + lime, two‑brand toggle) | 🚫 not attached | — |
| Existing site, catalogue, photography | 🚫 not attached | — |

> **Caveat — font substitutions.** Aktiv Grotesk / Söhne / Neue Haas Grotesk and Druk / Founders Grotesk Condensed are licensed faces. We substituted the closest free Google Fonts so the system is immediately usable:
>
> - Display → **Archivo Black** (≈ Druk / Founders Grotesk Cond.)
> - Display condensed → **Archivo Narrow**
> - Body / UI → **Archivo** (≈ Aktiv Grotesk / Söhne)
> - Mono / numerals → **JetBrains Mono** (tabular figures for invoices & spec sheets)
>
> Drop licensed `.woff2` files into `fonts/` and swap the `@import` at the top of `colors_and_type.css` for `@font-face` rules when the licences are in place.

---

## Index

| File / folder | Purpose |
|---|---|
| `README.md` | This file. High‑level brand context, content fundamentals, visual foundations, iconography. |
| `SKILL.md` | Claude / Agent Skill manifest. Tells an agent how to use this folder. |
| `colors_and_type.css` | All colour, type, spacing, radius, border, shadow and motion tokens — both raw and semantic. Drop‑in for any HTML output. |
| `assets/` | Logos, primary marks, iconography sources. |
| `fonts/` | Reserved for licensed font files (currently empty; fonts loaded from Google Fonts). |
| `preview/` | The cards that populate the Design System tab — tokens, type specimens, components. |
| `ui_kits/marketing-site/` | Marketing website UI kit — product pages, spec tables, hero blocks. |
| `ui_kits/documents/` | Invoice, quote, packing slip, business card, spec sheet. |

---

## Content fundamentals

Carbon Chains writes the way an engineering catalogue or a marine surveyor's certificate reads: **declarative, technical, unsentimental, and proud of the load it can carry.** It is not chatty. It does not soften.

### Tone

- **Authoritative, never giddy.** We sell tonnage that holds ships. The copy reflects that responsibility.
- **Precise.** Every claim is paired with a number, a grade, a standard. *"Grade R4 stud‑link, MBL 1,820 kN, fully certified to IACS W22."* Not *"Strong chain you can rely on."*
- **Working language.** Drydock, shackle, kenter link, breaking load, proof tested, galvanised, ABS / DNV / Lloyd's. Don't translate jargon out — the audience speaks it.
- **No sales‑deck adjectives.** Avoid *innovative, seamless, revolutionary, journey, transform, unlock.* Avoid *eco, sustainable, green* unless we explicitly extend a sub‑brand.
- **Built, not made.** Verbs are concrete: *forged, welded, proof‑tested, galvanised, certified, delivered.*

### Voice — pronouns

- **"We"** when speaking as the company (we forge, we certify, we ship).
- **"You"** is sparing — used in instructional / spec contexts ("you specify the grade; we supply the certificate").
- **No first person singular.** No "I".

### Casing & punctuation

- Headlines are **UPPERCASE** in the display face, set tight (‑0.015em to ‑0.02em).
- Body & UI is **Sentence case**, never Title Case For Everything.
- Buttons are **UPPERCASE** at 0.08–0.12em tracking, like a metal stamp.
- Numerals are **tabular** everywhere. Never mix proportional and tabular figures in a spec table.
- Units always abbreviated and spaced: `1,820 kN`, `Ø 76 mm`, `12 t SWL`.
- Em‑dashes — used freely, no surrounding spaces in body; spaced in heads if it improves readability.

### Emoji & symbols

- **No emoji.** Ever. Not in product, not in marketing.
- **Unicode symbols** are allowed where they're typographically correct: `Ø` (diameter), `±`, `°`, `×`, `→` for flow.
- Status uses **stamped glyphs** — check, cross, hex — in the icon set, not coloured circles.

### Example copy

> **Grade R4 Stud‑Link Anchor Chain**
> Forged from quenched & tempered alloy steel. Hot‑dip galvanised. Proof tested and individually serialised. Supplied with full IACS W22 certification.
>
> Sizes 26 mm – 162 mm. MBL up to 19,860 kN.

> **CTA strip** — *"Spec your chain. Get a certificate, not a brochure."*

---

## Visual foundations

The system is built on three materials: **the chain (ink‑black), the steel (cool greys), and the chart paper (warm bone).** Everything else is restraint and a single shot of hi‑vis amber.

### Palette

- **Primary ink** `#0F1115` — the chain itself. Used for text, rules, and dark hero blocks.
- **Steel** `#2A3036 → #5C6670 → #B3B9C0` — galvanised metal surfaces, secondary text, hairlines.
- **Paper** `#F4F1EA` (base) / `#FBF9F4` / `#ECE7DC` — the page. Slightly warm, like marine chart paper.
- **Hi‑vis amber** `#E07A1F` — *single* accent. Working‑deck signage. Used on CTAs, grade stamps, the accent bar under the wordmark. Use sparingly — one amber thing per screen, rarely two.
- **Navy** `#0E2A47` — secondary accent for nautical context (about pages, depth charts, dealer‑locator markers). Never a CTA.
- **Lime** `#A6E22E` — **digital‑only** tertiary accent. Email signatures, terminal/log surfaces. Never printed. Never on photography.

### Typography

- Display face: **Archivo Black** (substitute for Druk / Founders Grotesk Condensed). All‑caps, ‑0.02em tracking, line‑height 0.92–0.95. Used for H1/H2 and chain‑grade callouts.
- Display condensed: **Archivo Narrow Bold** — for H3 and tall spec callouts where horizontal space is tight.
- Body / UI: **Archivo** 500/600/700. Sentence case. Line‑height 1.4–1.5.
- Mono: **JetBrains Mono** — every numeric value in tables, every part number, every certificate ID. Tabular figures are on by default at the `body` level.

### Layout

- **12‑column grid, 80 px gutters at desktop**, 16 px page padding at mobile.
- Wide, generous **whitespace at the top and bottom of sections** (`--s-16` to `--s-24`), tight within blocks. Density inside spec tables; air around them.
- **Heavy horizontal rules** (`2px` ink) divide major sections. Hairlines (`1px` steel‑200) divide table rows. Rules feel architectural, like a drawing border.
- A persistent **2‑column "label / value" rhythm** is used for spec sheets and dealer cards.

### Backgrounds & textures

- Default is flat **paper** `#F4F1EA`. No gradients on body backgrounds — ever.
- Dark blocks are **flat ink** `#0F1115`. No glow, no inner shadow, no radial fade.
- **Imagery** is the texture: macro shots of galvanised steel, weld beads, chain links under tension, working decks, vessels at anchor. Used full‑bleed, never with rounded corners, never with a coloured tint. Allowed treatment: a thin `2px` ink rule under the photo.
- Two optional repeating textures (see `assets/`): a **load‑direction arrow stripe** and a **dot grid** (8 px) for blueprint‑style backdrops.

### Animation & motion

- **Mechanical, not springy.** Ease `cubic-bezier(.2,.0,.0,1)`, durations 120 / 180 / 280 ms.
- No bounce, no overshoot, no parallax.
- Fades cross at 180 ms. Hovers shift colour, not position.
- Page‑load animations: rules **draw in** left‑to‑right, type **wipes up** (clip‑path) — like an engineering drawing rendering. Optional, used at most once per page.

### States

- **Hover (interactive surface):** background shifts one step darker, OR text decoration colour goes amber. No translation, no scale.
- **Press:** `inset 0 2px 0 rgba(0,0,0,0.18)` (the press‑shadow token). Buttons feel stamped.
- **Focus:** `2px` amber outline at `2px` offset. No blur halo.
- **Disabled:** opacity 0.45 + `cursor: not-allowed`. No colour shift.

### Borders, corners & shadows

- **Corners are sharp.** `--r-0` (0 px) is the default. Maximum allowed radius anywhere is `--r-2` (4 px), and only for small chips. No 8 / 12 / 16 px rounded buttons — ever.
- **Borders carry the design.** `1px` hairlines on paper, `2px` strong rules for section dividers, `4px` heavy rules for the accent bar that anchors hero blocks (mirrors the email‑signature tagline strip).
- **Shadows are nearly absent.** No soft drop shadows. The two allowed shadows are: `shadow-card` (a single 1 px ink line + ring at 6% opacity, for paper cards on paper) and `shadow-lift` (a hard 2 px ink offset, no blur — used on the primary CTA button only).

### Transparency & blur

- **Avoid both.** No frosted glass, no translucent overlays. The only allowed transparency is `rgba(0,0,0,0.18)` for the inset press shadow.

### Cards

- Cards are **flat paper on paper** with a `1px` hairline border, sharp corners, and `--s-6` interior padding. They have a top edge that is often a `2px` ink rule with a label, like a drawer label on a parts cabinet.
- Product cards have a full‑bleed photo top half, a `2px` ink rule across, and a label / spec block below.
- Spec tables sit inside cards without their own border — the card carries the frame.

### Imagery direction

- **Warm‑cool, low saturation, slight grain.** Photography leans toward cool blue‑grey for steel and warm amber for working lights. Lots of black, lots of contrast. No filters that mimic Instagram presets.
- People are workers — gloved hands, hi‑vis vests, hard hats — not models. Never "people pointing at laptops."
- B&W is acceptable for archival shots (founding story, heritage spreads).

### Fixed UI elements

- The marketing site has a **persistent top bar** (64 px desktop, 56 px mobile) on flat ink with the wordmark, primary nav, and a single amber "Request a quote" button.
- A **footer rule** (2 px ink) sits above the footer block.
- No floating chat widgets, no sticky CTAs on scroll.

---

## Iconography

Carbon Chains uses **technical / engineering line icons** — the visual register of a parts catalogue or a Lloyd's drawing, not a SaaS dashboard.

- **Style:** monoline, **2 px** stroke, **0** corner radius, square caps and joins. Icons sit on a **24 × 24** grid with a 1 px optical inset.
- **Subjects we own:** anchor (various types — Danforth, stockless, plough), chain link, stud‑link section, shackle, kenter link, swivel, vessel silhouette (workboat, OSV, tanker), load‑test stamp, certificate, gauge / calliper, weld bead, mooring bollard, fairlead.
- **What we do NOT use:** Lucide / Heroicons rounded variants, filled glyphs with friendly proportions, emoji, gradient or duotone icons, "outline‑plus‑filled‑accent" dual‑style sets.
- **Format:** SVG. All icons are inline SVG with `currentColor` strokes so they tint with the surrounding text colour. See `assets/icons/`.
- **CDN fallback:** when an icon is missing from the Carbon Chains set, we fall back to **Lucide** at 2 px stroke (https://lucide.dev) — the metric is closest. Flag the substitution in code with `<!-- icon: lucide fallback -->`.
- **Unicode:** the following typographic symbols are part of the system and should be used directly: `Ø  ±  °  ×  →  ↗  ✕  ✓  §  ‡`. They behave like icons in dense spec text.

Logos:

- `assets/logo-carbon-chains.svg` — full wordmark, ink black, monochrome. Use on paper backgrounds.
- `assets/logo-carbon-chains-reverse.svg` — paper white wordmark for use on ink black.
- `assets/logo-mark.svg` — the "C/C" pictogram mark for favicons, app icons, decals.

---

## Components to prioritise (per brief)

1. **Spec table** — technical data, label / value columns, tabular figures, hairline rows. See `ui_kits/marketing-site/SpecTable.jsx`.
2. **Grade / certification badge** — square stamp, ink outline + amber accent, all‑caps grade code, secondary line for standard (e.g. IACS W22). See `ui_kits/marketing-site/GradeBadge.jsx`.
3. **Product card** — hero photo + 2 px rule + key specs. See `ui_kits/marketing-site/ProductCard.jsx`.
4. **CTA strip** — full‑bleed ink block, amber accent bar, single uppercase CTA. Mirrors the email‑signature tagline strip. See `ui_kits/marketing-site/CtaStrip.jsx`.
5. **Invoice line‑item table** — header block, line items, totals, certificate IDs. See `ui_kits/documents/Invoice.jsx`.

---

## Open questions for the user

Please review the Design System tab and let us know:

1. **Logo lockups.** We only received the horizontal wordmark — do you have a stacked mark, a pictogram (just "C/C" or the "C" with a chain link), or a vessel‑decal version? We've drawn placeholders.
2. **Email signature prototype** — please share the file; the charcoal + lime two‑brand toggle should be honoured exactly.
3. **Photography** — do you have a shot library? We've used placeholders. The system is opinionated about treatment (warm‑cool, slight grain, no soft filters).
4. **"Carbon Co." sister brand** — the brief mentions a two‑brand toggle. What's the relationship? Sub‑brand, holding company, sister product line?
5. **Fonts** — confirm which of Aktiv / Söhne / Neue Haas / Druk / Founders Grotesk Condensed you actually licence. We'll wire `@font-face` accordingly.
