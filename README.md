# maxjustships.dev

Personal portfolio site — [maxjustships.dev](https://maxjustships.dev)

Built with Astro + Tailwind CSS v4, deployed on Cloudflare Pages.

## Develop

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build    # outputs static site to dist/
pnpm preview  # serve the production build locally
```

## Structure

- `src/pages/index.astro` — wordmark, selected works, inventory and writing.
- `src/data/projects.ts` — projects (`SELECTED`, `INVENTORY`) and `CONTACT`. Add a row to the inventory with a title, one-line description (`line`), destination (`href`) and platform (`meta`).
- `src/components/art/` — static shelf illustrations keyed by `art` on selected projects.
- `src/layouts/Layout.astro` and `src/styles/global.css` — shared navigation, theme, typography and article styles.
- `src/content/blog/` — Markdown for the homepage writing list, blog and RSS feed.

## License

[MIT](LICENSE). Anton and Caveat are distributed under the SIL Open Font License; see `public/fonts/`.
