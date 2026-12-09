import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// Real publish/update dates derived from git history (see scripts/gen-guide-dates.mjs). Read as
// JSON rather than imported: this file is loaded by Node, not by the app bundler, so it cannot
// import a .ts module. Resolved against this file's URL so the build's cwd cannot matter.
const guideDates = JSON.parse(
  readFileSync(new URL('./src/utils/guide-dates.json', import.meta.url), 'utf8')
);

// Pages carrying a robots noindex must never be handed to crawlers through the sitemap.
// scripts/check-noindex-sitemap.mjs fails the build if these two lists ever disagree.
const NO_INDEXED = [];

export default defineConfig({
  site: 'https://wanlian911.com',
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !NO_INDEXED.includes(new URL(page).pathname),
      // Guide URLs get a truthful lastmod from their most recent git commit; every other entry is
      // returned untouched. Before this, none of the 1401 sitemap URLs carried a lastmod at all.
      serialize: (item) => {
        const path = (item.url instanceof URL ? item.url : new URL(String(item.url))).pathname;
        const dates = guideDates[path];
        return dates ? { ...item, lastmod: new Date(dates.modified + 'T00:00:00.000Z') } : item;
      },
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
          ru: 'ru',
          fr: 'fr',
          ar: 'ar',
          pt: 'pt',
          de: 'de',
          tr: 'tr',
          id: 'id',
          vi: 'vi',
          th: 'th'
        }
      }
    })
  ],
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory'
  }
});
