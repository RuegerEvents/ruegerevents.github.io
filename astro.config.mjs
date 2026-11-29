// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rueger.events',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
