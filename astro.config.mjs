// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://maxjustships.dev',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // esbuild keeps animation-timeline as its own declaration; Lightning CSS
      // folds it into the `animation` shorthand, which Chromium rejects.
      cssMinify: 'esbuild'
    },
    preview: {
      allowedHosts: ['.ts.net']
    }
  }
});