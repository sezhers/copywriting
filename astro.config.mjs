// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://copywriting.ee',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'et',
    locales: ['et', 'en', 'ru'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'et',
        locales: { et: 'et', en: 'en', ru: 'ru' },
      },
    }),
  ],
});
