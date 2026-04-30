import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://taria.io',
  output: 'static',
  compressHTML: true,
  build: { assets: '_assets' },
});
