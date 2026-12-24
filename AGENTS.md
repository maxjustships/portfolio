# AGENTS.md

Personal portfolio site for maxjustships.dev.

## Stack

- Astro 7 (static output, no adapter, no server functions)
- Tailwind CSS v4 via `@tailwindcss/vite` (no `@tailwindcss/typography`; article prose is hand-rolled in `src/styles/global.css` under `.prose`)
- Content Collections for the blog (`src/content/blog/*.md`, schema in `src/content.config.ts`; `draft: true` posts are excluded from all output)
- Integrations: `@astrojs/rss` (`/rss.xml`), `@astrojs/sitemap`
- pnpm 10, Node >= 22

## Commands

- `pnpm install` — install deps
- `pnpm dev` — dev server
- `pnpm build` — static build to `dist/` (must exit 0 before committing)
- `pnpm preview` — serve the built site locally

## Deploy

Static `dist/` uploaded to Cloudflare Pages. No adapter, no SSR. Do not add server-side features.

## Design conventions

- Dark theme: black background, white text; accents `brand-orange` (#f97316) and `brand-blue` (#0ea5e9) defined in `@theme` in `src/styles/global.css`
- Fonts: Fraunces (`font-display`) for headings, Inter for body
- Container: `mx-auto max-w-5xl px-6` site-wide; blog articles use `max-w-3xl`
- Neo-brutalist components: `.brutal-card`, `.brutal-button` (white borders + hard offset shadows)
- Section dividers: `border-t-2 border-white/15`; tag chips: bordered uppercase microcopy
- New pages must reuse `src/layouts/Layout.astro` and these conventions — do not introduce new palettes or component styles

## Hero portrait lens (wasm)

- Base layer: `public/assets/photo-lines.png` (762×1000 line art) inside `.hero-portrait`; a `<canvas class="hero-portrait-glyphs">` sits above it and a `.hero-portrait-ring` span marks the lens boundary.
- `src/scripts/hero-engraving.js` fetches `/wasm/engraving.wasm` + `/assets/portrait-field.bin`, copies the field into wasm memory and drives a pointer lens. The JS sets `--lens-x`, `--lens-y`, `--lens-r` on the `.hero-portrait` stage (custom props are registered `inherits: true` for `--lens-r`); CSS does the radial mask + ring.
- Guards: returns early with no `[data-engraving]` figure, hidden figure (`getClientRects().length === 0`), coarse pointer, `prefers-reduced-motion: reduce`, or failed fetch. Never make the canvas the only presentation of the portrait.
- The field is `104 × 74` bytes (`glyph | tier << 4`) in `public/assets/portrait-field.bin`, built by `/usr/bin/python3 scripts/build-engraving.py` (needs numpy + Pillow; the default `python3` here has neither). wasm crate `wasm/engraving` is `no_std`, buffers cap at `12 * 1024` cells — keep `cols * rows` under that.
- Rebuild wasm: `cd wasm/engraving && cargo build --release --target wasm32-unknown-unknown && cp target/wasm32-unknown-unknown/release/engraving.wasm ../../public/wasm/engraving.wasm`. Both artifacts are committed.

## Scroll effects

- Pure CSS scroll-driven animations in `global.css` (`.scroll-progress`, `.rule-accent`, `.featured-item`, `.hero-art`), wrapped in `@media (prefers-reduced-motion: no-preference)` + `@supports (animation-timeline: …)`. Keep no-JS fallback = fully visible static page.
- `astro.config.mjs` sets `vite.build.cssMinify: 'esbuild'` on purpose: Lightning CSS folds `animation-timeline` into the `animation` shorthand (`animation: … scroll(root)`), which Chromium rejects — the effects silently die. Don't remove it.

## Content authoring

Add a markdown file to `src/content/blog/` with frontmatter: `title`, `description`, `pubDate` (date), `tags` (array), optional `draft: true`. The file name becomes the slug. Posts appear on `/blog`, `/rss.xml`, and the sitemap automatically.
