# AGENTS.md — Hurûf

## Purpose
Historically grounded bilingual (**TR / EN**) web application for **Ebced-i Kebîr** (Abjad al-Kabīr) calculation, **Ebced-i Sağîr**, **Anâsır-ı Erbaa** (Four Elements) temperament analysis, **Hüsn-i İsim** moral reflection, and **Esmâü'l-Hüsnâ** resonance, styled in a **Midnight Ink & Gold Leaf** (`Koyu Gece & Altın Varak`) aesthetic. Strictly cultural/literary — no Yıldızname, astrology, or fortune-telling.

## Architecture
- `next.config.ts`: Static export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`) with automatic `basePath: "/huruf"` on GitHub Actions (`NEXT_PUBLIC_BASE_PATH` overrideable for custom domains).
- `app/`: Next.js App Router (`layout.tsx`, `page.tsx`, `not-found.tsx`, `globals.css`) wrapped in `<LanguageProvider>`.
- `src/data/`: Single source of truth for `ebcedAlphabet.ts` (28 classical letters + Ottoman extensions `پ چ ژ گ ڭ`), `nameDictionary.ts` (~225 compact curated TR/AR/EN names), `nameInspirations.ts` (locale-specific TR/EN curated single/double name pools with bilingual meanings & gender-aware balancing), `elementsAndSigns.ts` (localized `tr`/`en` element profiles & classical moral notes), `esmaulHusna.ts` (localized `tr`/`en`), and `translations.ts` (`tr`/`en` UI dictionary).
- `src/lib/`: `ebcedEngine.ts` (pure calculation engine with `sourceIndex` tracking & `lang` support), `ottomanTransliteration.ts` (2-tier canonicalizer + TR/EN phonetic engine + `AMBIGUOUS_LETTER_GROUPS`), `i18n.tsx` (`localStorage` -> `sessionStorage` client IP country via `api.country.is` -> `navigator.language`), `fonts.ts`, `metadata.ts`.
- `src/hooks/`: `useEbcedAnalysis.ts` (client state + memoized localized calculations).
- `src/components/`: Modular UI components (`HeroHeader.tsx`, `LanguageSwitcher.tsx`, `EbcedWorkspace.tsx`, `InspirationStudio.tsx`, `NameAnalyzerForm.tsx`, `AnalysisResultPanel.tsx`, `LetterBreakdownStrip.tsx` with 1-click ambiguous letter picker, `ElementBalanceCard.tsx`, `EsmaResonanceCard.tsx`, `CompatibilityPanel.tsx`, `EbcedReferenceSection.tsx`, `SiteFooter.tsx`) with feature-scoped `as const` style dictionaries.
- `scripts/benchmark-transliteration.mjs`: 74-case TR/EN/EU accuracy & performance benchmark.
- Infra & Deploy: `.github/workflows/deploy-pages.yml` (deploys static `./out` to GitHub Pages on `main`), `public/.nojekyll` (preserves `_next/` static assets on GitHub Pages), `postcss.config.mjs` (`@tailwindcss/postcss` for Webpack fallback alongside `@tailwindcss/turbopack`).

## Ebced Orthography Rules
- Calculations strictly follow **Ebced-i Kebîr** (1–1000) based on **Ottoman/Arabic orthography**, never arbitrary Latin letter values.
- Ottoman extensions map to their closest classical Arabic counterparts: `پ` (2), `چ` (3), `ژ` (7), `گ/ڭ` (20).
- Arabic diacritics (harekeler) and tatweel are stripped; `آ/أ/إ/ء` normalize to `ا` (1), `ة` to `ه` (5), `ى/ی/ئ` to `ي` (10), `ک` to `ك` (20).

## Gotchas
- On Windows environments with Application Control blocking native `.node` SWC binaries (`@next/swc-win32-x64-msvc`), Turbopack cannot run with WASM bindings and Next.js 16.5.3's bare `@next/swc-wasm-nodejs` fallback hits a `pathToFileURL` resolution bug. Use `npm run dev:webpack` (sets `NEXT_TEST_WASM_DIR` to `node_modules/@next/swc-wasm-nodejs` and runs `next dev --webpack` with `postcss.config.mjs`).

## Next Steps
- Expand `nameDictionary.ts` with additional regional Turkish names if needed.
- Add `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, and `public/llms.txt` when ready for SEO/GEO setup.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
