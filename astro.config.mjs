// @ts-check
import { defineConfig } from 'astro/config';
import pagefind from 'astro-pagefind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://enogtyve.org',
  integrations: [
    pagefind(),
    sitemap({
      // Keep out /tools (unlisted), the root (it only redirects to /da/) and the English 404 page.
      // No i18n block: the hreflang links live in the HTML of each page. Without it the
      // integration no longer skips /en/404/ by itself, hence the 404 check.
      filter: (page) =>
        !page.includes('/tools') && page !== 'https://enogtyve.org/' && !page.endsWith('/404/'),
    }),
  ],
});