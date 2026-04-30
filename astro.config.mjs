import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://taria.io',
  output: 'static',
  compressHTML: true,
  integrations: [sitemap()],
  build: { assets: '_assets' },
});
