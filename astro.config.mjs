// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// The canonical origin drives canonical URLs, Open Graph tags, JSON-LD and the sitemap.
// Set SITE_URL in your deploy environment once the production domain is final.
const SITE_URL = process.env.SITE_URL ?? 'https://tytech-1ykr.vercel.app';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'weekly',
      priority: 0.7,
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: { domains: ['images.unsplash.com'] },
});
