# MUSTASHAR LAND Engineering Consultancy — Project Rules

This document persists the Identity Lock, Design System, and Design Lock across all tasks.

## 0. Identity Lock

- MUSTASHAR LAND is an engineering CONSULTANCY: engineering design, supervision of works, project management, urban planning, and addressing-systems support.
- It is NOT a general contractor, NOT a construction or turnkey delivery company, NOT property management or maintenance.
- Never write or imply "general contracting", "contractor", "turnkey", "fit-out", "facade works", "brief builder", or any service, scope, project, process stage, statistic, or certification that is not in `src/content`.
- The company itself is not stated to be ISO certified; never claim it.
- Brand: a double green chevron check-mark with the wordmark "MUSTASHAR LAND" and Arabic "مستشار لاند".
- Tagline: "World-class quality with a local Emirati flavour" / "جودة عالمية بنكهة إماراتية محلية".
- Established: 2019 in Abu Dhabi, UAE.
- Always start from the provided content and logo slot. Never reuse another project's palette, copy, or illustrations.

## 6. Design System: "Lime & Charcoal, engineering editorial"

- Themes: light and dark, switched by a toggle, default from `prefers-color-scheme`, persisted in `localStorage`, applied before first paint via inline script, 300ms color transition.
- Light tokens:
  - `--bg: #FFFFFF`
  - `--surface: #F5F6F2`
  - `--ink: #111111`
  - `--muted: #5C5C5C`
  - `--border: rgba(17,17,17,0.12)`
  - `--brand: #5DE200` (fills, chips, underlines, focus rings; NEVER as text on light)
  - `--brand-ink: #2F7D00` (green text on light, >= 4.5:1 on white)
  - `--on-brand: #111111`
  - `--dark-section: #141A15`
  - `--glass-bg: rgba(255,255,255,0.5)`
- Dark tokens:
  - `--bg: #0F1411`
  - `--surface: #171E19`
  - `--ink: #F2F5F0`
  - `--muted: #A3AAA4`
  - `--border: rgba(242,245,240,0.14)`
  - `--brand: #5DE200` (usable as text on dark)
  - `--brand-ink: #5DE200`
  - `--on-brand: #0F1411`
  - `--dark-section: #0A0E0B`
  - `--glass-bg: rgba(15,20,17,0.55)`
- Typography:
  - Latin: Hanken Grotesk (300–700) + Instrument Serif italic accent line (English only).
  - Arabic: IBM Plex Sans Arabic (300–700, line-height 1.8, no letter-spacing, no italics, no uppercase) + Noto Naskh Arabic 500 accent line in `--brand-ink` (never slanted).
  - Nav: 12.8px UPPERCASE in English (`letter-spacing: 0.04em`); Arabic nav 14px, not uppercase.
- Radii:
  - Pills: `999px`
  - Cards/images: `24px`–`32px`
  - Hero/showcase & glass sections: `60px` on two opposite corners (`border-start-start-radius` & `border-end-end-radius`), `0` on the others.
  - Footer: `60px` on both top corners.
- Motion:
  - 150ms for color/border/transform; 250–600ms for cards, panels, reveals; `cubic-bezier(.4, 0, .2, 1)`.
  - Respect `prefers-reduced-motion` globally.
- Visuals:
  - Original inline SVG/CSS engineering blueprint line-art in brand greens and neutrals.
  - No photographs unless a local path is added to `src/config/media.ts`. No third-party logos.

## Design Lock (Banned Everywhere)

- Cream, beige, sand, or any warm-tinted off-white background.
- Terracotta, burnt orange, rust, copper, brown, or any orange/red hue.
- Fonts: Plus Jakarta Sans, Inter, Poppins, DM Sans, Manrope, Outfit.
- Arch-topped or capsule-topped masks and arch motifs.
- Left-aligned hero with a large image on the right.
- Floating rounded-pill header container (must be full-width bar).
- Square-bullet eyebrows, "01 — Name" labels, and "01/02/03" numbering on section titles (numbers only inside expanding service panels).
- CTA labels: "Start a Project", "Start a Brief", "View Projects", "Explore Services".
- A "scroll to explore" bar.
- Stock imagery or third-party logos.
