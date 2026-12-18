# AGENTS.md — Hurûf

## Purpose
Historically grounded Turkish web prototype for **Ebced-i Kebîr** calculation, **Anâsır-ı Erbaa** (Four Elements) temperament analysis, **Yıldızname** name sign (`mod 12`), and **Esmâü'l-Hüsnâ** resonance, styled in a **Midnight Ink & Gold Leaf** (`Koyu Gece & Altın Varak`) aesthetic.

## Architecture
- `app/`: Next.js App Router (`layout.tsx`, `page.tsx`, `not-found.tsx`, `globals.css`) — Server Components by default, with `@vercel/analytics/next` (`<Analytics />`).
- `src/data/`: Single source of truth for `ebcedAlphabet.ts` (28 classical letters + Ottoman extensions `پ چ ژ گ ڭ`), `nameDictionary.ts` (~130+ curated Turkish/Arabic/Persian names), `elementsAndSigns.ts`, and `esmaulHusna.ts`.
- `src/lib/`: `ebcedEngine.ts` (pure calculation engine), `fonts.ts` (`Cormorant_Garamond`, `Plus_Jakarta_Sans`, `Amiri`), `metadata.ts`.
- `src/hooks/`: `useEbcedAnalysis.ts` (client state + memoized calculations).
- `src/components/`: Modular UI components (`HeroHeader.tsx`, `EbcedWorkspace.tsx`, `NameAnalyzerForm.tsx`, `AnalysisResultPanel.tsx`, `LetterBreakdownStrip.tsx`, `ElementBalanceCard.tsx`, `EsmaResonanceCard.tsx`, `CompatibilityPanel.tsx`, `EbcedReferenceSection.tsx`) with feature-scoped `as const` style dictionaries (`ebcedStyles.ts`, `heroStyles.ts`, `analysisStyles.ts`, `compatibilityStyles.ts`, `referenceStyles.ts`).
- Infra & Deploy: `.vercelignore` (excludes `AGENTS.md`), `vercel.json` (`ignoreCommand` skips `[skip ci]` on non-`main` branches), `postcss.config.mjs` (`@tailwindcss/postcss` for Webpack fallback alongside `@tailwindcss/turbopack`).

## Ebced Orthography Rules
- Calculations strictly follow **Ebced-i Kebîr** (1–1000) based on **Ottoman/Arabic orthography**, never arbitrary Latin letter values.
- Ottoman extensions map to their closest classical Arabic counterparts: `پ` (2), `چ` (3), `ژ` (7), `گ/ڭ` (20).
- Arabic diacritics (harekeler) and tatweel are stripped; `آ/أ/إ/ء` normalize to `ا` (1), `ة` to `ه` (5), `ى/ی/ئ` to `ي` (10), `ک` to `ك` (20).

## Gotchas
- On Windows environments with Application Control blocking native `.node` SWC binaries (`@next/swc-win32-x64-msvc`), Turbopack cannot run with WASM bindings and Next.js 16.5.3's bare `@next/swc-wasm-nodejs` fallback hits a `pathToFileURL` resolution bug. Use `npm run dev:webpack` (sets `NEXT_TEST_WASM_DIR` to `node_modules/@next/swc-wasm-nodejs` and runs `next dev --webpack` with `postcss.config.mjs`).

## Next Steps
- Expand `nameDictionary.ts` with additional regional Turkish names if needed.
- Add `proxy.ts`, `app/sitemap.ts`, `app/robots.ts`, and `public/llms.txt` before public production deployment.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
