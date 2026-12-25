# AGENTS.md

Personal portfolio site for maxjustships.dev.

## Stack

- Astro 7 (static output, no adapter, no server functions)
- Tailwind CSS v4 via `@tailwindcss/vite` (no `@tailwindcss/typography`; article prose is hand-rolled in `src/styles/global.css` under `.prose`)
- Content Collections for the blog (`src/content/blog/*.md`, schema in `src/content.config.ts`; `draft: true` posts are excluded from all output)
- Integrations: `@astrojs/rss` (`/rss.xml`), `@astrojs/sitemap`
- pnpm 10, Node >= 22.12

## Commands

- `pnpm install` — install deps
- `pnpm dev` — dev server
- `pnpm build` — static build to `dist/` (must exit 0 before committing)
- `pnpm preview` — serve the built site locally

## Deploy

Static `dist/` uploaded to Cloudflare Pages. No adapter, no SSR. Do not add server-side features.

## Design conventions — The software shop

- Use `src/layouts/Layout.astro` on every page. It owns navigation, the pre-paint theme script and the full-bleed colophon. Keep the identity and metadata location-free. No modals or click interception.
- `src/styles/global.css` defines warm stock (#f2f0e9) and ink (#141411), deep ink (#191916) in dark mode. Use `--stock`, `--ink`, `--muted`, `--rule` and `--tint` via `light-dark()`. System by default; the header toggle saves explicit `light` or `dark` in localStorage (`theme`) and sets `html[data-theme]`. Keep motion opt-in via `prefers-reduced-motion: no-preference`.
- Self-host Anton for display type and Caveat 600 for pen marks (`public/fonts`, SIL OFL). Use the system sans stack for labels and prose. The folded paper boat in `Ship.astro` has a simplified, system-aware counterpart in `public/favicon.svg`.
- The catalogue uses `.page` (1800px maximum, container units), `.inset`, numbered direct links, editorial rules and a staggered shelf. Keep artwork colors independent of the theme. The old wasm lens and cards are retired. The portrait is an alpha mask in `Colophon.astro`, not an image panel.
- `src/data/projects.ts` is the single source: `SELECTED` (title, line, href, art), `INVENTORY` (title, line, href, meta) and `CONTACT`. Numbers follow array order. Map each selected art key to a static Astro illustration in `src/components/art/` via `src/pages/index.astro`.
- `Writing.astro` lists published posts on the homepage and blog. The article template supports optional `dek` and `hero` frontmatter.

## Content authoring

Add a markdown file to `src/content/blog/` with frontmatter: `title`, `description`, `pubDate` (date), `tags` (array), optional `draft: true`. The file name becomes the slug. Posts appear on `/blog`, `/rss.xml`, and the sitemap automatically.
