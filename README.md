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

- `src/pages/index.astro` — single page: hero (with the portrait lens), How I work, Selected work, More projects, Small tools, About, contact
- `src/data/projects.ts` — all project content: `FEATURED_PROJECTS` (three showcase cards), `MORE_PROJECTS`, `SMALL_TOOLS`, `CONTACT`
- `src/scripts/hero-engraving.js` — pointer lens over the hero portrait (canvas + WebAssembly)
- `wasm/engraving/` — Rust `no_std` crate compiled to `public/wasm/engraving.wasm` (~0.7 KB)
- `scripts/build-engraving.py` — samples `public/assets/photo-lines.png` into the glyph field `public/assets/portrait-field.bin`
- `src/styles/global.css` — design system (neo-brutalism cards, Fraunces display + Inter body) and the scroll-driven flourishes
- `public/assets/` — images and screenshots

## Hero portrait lens

The line drawing is the base layer. A canvas above it only shows inside a masked
circle that follows the pointer: the wasm module brightens the glyph field sampled
from the drawing near the cursor, makes the closest marks orange and swaps a few for
`×`. Inside the lens the field is drawn 2× (a loupe); the CSS mask fades the canvas
at the rim and a CSS ring marks the boundary.

Everything degrades: no JS, no wasm, a coarse pointer (touch) or
`prefers-reduced-motion: reduce` leaves the plain drawing.

Rebuild the two committed artifacts after editing `scripts/build-engraving.py` or
`wasm/engraving/src/lib.rs`:

```bash
/usr/bin/python3 scripts/build-engraving.py     # needs numpy + Pillow
(cd wasm/engraving && cargo build --release --target wasm32-unknown-unknown && \
  cp target/wasm32-unknown-unknown/release/engraving.wasm ../../public/wasm/engraving.wasm)
```

The field is `cols × rows` (104 × 74) bytes of `glyph_id | tier << 4`; the wasm
buffers hold up to 12 × 1024 cells.

## Adding a project

Edit `src/data/projects.ts`: a showcase card goes in `FEATURED_PROJECTS`, a smaller
card in `MORE_PROJECTS`, a one-liner in `SMALL_TOOLS`. No markup changes needed.

## License

[MIT](LICENSE)
