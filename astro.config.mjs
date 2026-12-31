// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { paths } from './src/i18n/ui.ts';

const SITE_URL = 'https://copywriting.ee';

// @astrojs/sitemap's built-in i18n auto-detection only matches alternates by
// URL path, which fails here because each locale uses a fully translated
// slug (e.g. /seo-copywriting/ vs /en/seo-copy/ vs /ru/seo/). Build an
// explicit path -> pageKey lookup from the same `paths` map the rest of the
// site uses, so every page (not just the three homepages) gets hreflang
// alternates in the sitemap.
/** @type {Map<string, keyof typeof paths.et>} */
const pathToPageKey = new Map();
for (const locale of /** @type {(keyof typeof paths)[]} */ (Object.keys(paths))) {
  for (const [key, path] of Object.entries(paths[locale])) {
    if (key === 'base') continue;
    pathToPageKey.set(path, /** @type {keyof typeof paths.et} */ (key));
  }
}

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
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
      serialize(item) {
        const path = new URL(item.url).pathname;
        const pageKey = pathToPageKey.get(path);
        if (!pageKey) return item;

        const links = Object.entries(paths).map(([locale, localePaths]) => ({
          lang: locale,
          url: new URL(localePaths[pageKey], SITE_URL).toString(),
        }));
        links.push({ lang: 'x-default', url: new URL(paths.et[pageKey], SITE_URL).toString() });

        return { ...item, links };
      },
    }),
  ],
});
