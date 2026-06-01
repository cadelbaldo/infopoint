// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Deployed to GitHub Pages project site: https://cadelbaldo.github.io/infopoint
  site: 'https://cadelbaldo.github.io',
  base: '/infopoint',
  // `format: 'file'` emits flat files (restaurants.html) instead of folders
  // (restaurants/index.html), preserving the existing /infopoint/*.html URLs.
  build: { format: 'file' },
});
