// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rueger.events',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // The legacy Bootstrap/theme SCSS uses @import and old colour functions.
          // It is replaced in the redesign; until then keep the build log readable.
          quietDeps: true,
          silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function', 'abs-percent', 'slash-div'],
        },
      },
    },
  },
});
