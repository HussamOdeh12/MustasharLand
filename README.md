# MUSTASHAR LAND Engineering Consultancy

Bilingual (English LTR / Arabic RTL) corporate website foundation for **MUSTASHAR LAND Engineering Consultancy** (`مستشار لاند للاستشارات الهندسية`), Abu Dhabi, UAE (established 2019).

## Stack

- **Next.js App Router** + **TypeScript** + **Tailwind CSS v4**
- **next-intl** (`en` at root paths `/`, `/about`, `/services`, `/projects`, `/contact`; `ar` under `/ar/...`; no automatic browser-language redirect)
- **next/font/google** (zero cost: `Hanken Grotesk`, `Instrument Serif`, `IBM Plex Sans Arabic`, `Noto Naskh Arabic`)
- **motion** for restrained page transitions and menu reveals
- **lucide-react** for interface icons

## Project Structure

- `app/[locale]/` — statically generated bilingual routes (`page.tsx`, `about`, `services`, `projects`, `contact`, and internal `design-check`)
- `app/globals.css` — CSS custom properties for light & dark themes, typography scale, pill CTAs, logical radii, glass surfaces, and reduced-motion rules
- `app/sitemap.ts` & `app/robots.ts` — bilingual sitemap & robots (excludes `/design-check` and `/ar/design-check`)
- `src/config/site.ts` — brand name, city, established year, explicit contact placeholders, and feature flags
- `src/config/media.ts` — optional local image override map (defaults to original engineering blueprint SVG line art)
- `src/config/theme.ts` — theme storage key, cookie name, pre-paint init script, and typed token map
- `src/content.ts` — single source of truth for all official bilingual company data, services, capabilities, portfolio focus, key figures, projects & achievements, team, contact details, and UI strings
- `src/data/services.ts` — typed re-export of `coreServices` and `additionalCapabilities` from `src/content.ts`
- `src/components/` — `Logo`, `Header`, `ServicesMegaMenu`, `MobileMenuOverlay`, `Footer`, `ThemeProvider`, `MediaSlot`, `DesignCheckView`, `PlaceholderPageView`
- `src/components/illustrations/BlueprintSlot.tsx` — original inline SVG blueprint line-art illustrations
- `src/lib/` — pure i18n helpers, WCAG contrast checker, Metadata API helper, and `node:test` unit tests
- `docs/PROJECT_RULES.md` — persistent Identity Lock, Design System, and Design Lock rules

## Editing Content, Data & Flags

1. **Copy & Official Data**: Edit `src/content.ts` (keep `en` and `ar` UI keys identical; unit tests enforce parity, counts, and banned-term compliance).
2. **Email & P.O. Box Placeholders**: Update `EMAIL_PLACEHOLDER` and `POBOX_PLACEHOLDER` at the top of `src/content.ts` (one-line change).
3. **Services**: Edit `coreServices` and `additionalCapabilities` inside `src/content.ts`.
4. **Logo**: Replace the inline SVG mark inside `src/components/Logo.tsx` when official logo files are provided.
5. **Images**: Add local assets under `public/images/` and map slot IDs in `src/config/media.ts`. Until mapped, `MediaSlot` renders the blueprint SVG line art.

## Important Notes

- **Arabic Review**: The Modern Standard Arabic text in `src/content/ar.ts` is structured naturally but should be reviewed by a native Arabic editor before production launch.
- **Internal QA Route**: `/design-check` and `/ar/design-check` are marked `noindex` and excluded from `sitemap.ts`. Delete `app/[locale]/design-check` before launching to production.
- **Zero-Cost Policy**: No paid APIs, databases, authentication, analytics, or external image hosts are used.

## Verification Commands

- Unit tests: `npx --yes tsx --test src/lib/i18n.test.ts src/lib/contrast.test.ts`
- Typecheck: `npx tsc --noEmit`
- Lint: `npm run lint`
- Production build: `npm run build`
