import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Production domain. Keep this as the canonical host for dogtur.com.
  site: 'https://dogtur.com',
  // Keep the spaces around inline links: Astro 7's default drops a line break
  // before a tag, which glued words together ("See theeditorial policy").
  compressHTML: true,
  integrations: [
    sitemap({
      // Only index published (non-draft) URLs; planned briefs stay out of the sitemap.
      filter: (page) => !page.includes('/planned/'),
    }),
  ],
});
