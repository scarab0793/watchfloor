import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://watchfloor.info',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
