# Documents — UI kit

Operational paperwork in the Carbon Chains brand: invoices, packing slips, business cards, and the two-brand email signature.

## Components
- `Invoice.jsx` — `<Invoice>` full A4-style invoice with header rule, bill-to / vessel / PO triplet, line-item table (mono, tabular figures, hairline rows), totals block with ink summary row, certification callout (amber left-border accent), payment terms.
- `Collateral.jsx`:
  - `<PackingSlip>` — same skeleton, smaller, with serial-range column and gross weights.
  - `<BusinessCard>` — 360×210, ink background with 4px amber top rule, mono contact block.
  - `<EmailSignature brand="chains|co">` — table-based HTML signature with the lime tagline strip and a brand toggle between Carbon Chains and Carbon Co.

## Conventions in use
- Numbers always JetBrains Mono with `tabular-nums`.
- Section labels in 11px / 0.14em uppercase.
- Document headers split a 2-4px ink rule between brand mark (left) and document title (right).
- The accent stripe in the signature is the **lime** digital-only accent — never used on print.
- The amber **4px left-border** callout (on the certification block) is the only place we use an asymmetric coloured border — it functions like a working-deck signage strip.

## Note
The email-signature prototype the brief mentions has not been shared. The `<EmailSignature>` here is built from the description ("charcoal + lime, two-brand toggle"). Please share the original and we will mirror it pixel-for-pixel.
