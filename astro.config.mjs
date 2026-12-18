// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://ar-hakim.com',
  // Indonesian is served unprefixed (`/`), English under `/en/`.
  i18n: {
    defaultLocale: 'id',
    locales: ['id', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [react(), sitemap()],
  // Keep HTML-aware whitespace handling (Astro 7 defaults to JSX rules, which
  // strips spaces between adjacent inline elements).
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
