---
name: carbon-chains-design
description: Use this skill to generate well-branded interfaces and assets for Carbon Chains — supplier of marine anchor chains and anchors — either for production or for throwaway prototypes, mocks, marketing pages, invoices, spec sheets, decals, and email signatures. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping in the Carbon Chains brand.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, marketing pages, invoices, etc), copy assets out of `assets/` and create static HTML files for the user to view; link `colors_and_type.css` at the top so all tokens and type are wired up automatically. Prefer the components in `ui_kits/marketing-site/` and `ui_kits/documents/` over hand-rolling — they encode the system's casing, rules, badge stamps, spec tables, and CTA conventions.

If working on production code, copy `assets/icons.svg`, `assets/logo-*.svg`, and `fonts/ArchivoBlack-Regular.ttf`, and lift the CSS custom properties from `colors_and_type.css` into your build. The README's CONTENT FUNDAMENTALS, VISUAL FOUNDATIONS, and ICONOGRAPHY sections are the rules — follow them. The brand is industrial, heavy, utilitarian; never use rounded corners over 4 px, never use emoji, never soften the tone.

If the user invokes this skill without any other guidance, ask them what they want to build or design (marketing page? invoice? spec sheet? decal? email signature?), ask a few focused questions about audience and scope, and then act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
