import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://erdurgroup.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // /markalar ve gizli link sayfası /erdurhirdavat sitemap'e girmez.
  integrations: [sitemap({ filter: (page) => !page.includes('/markalar') && !/\/erdurhirdavat(\.html)?\/?$/.test(page) })],
  devToolbar: { enabled: false },
});
