import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sugengkurniawan.web.id',
  base: '/blog',
  outDir: '../blog',
  integrations: [sitemap()],
});