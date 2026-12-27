import { defineConfig } from 'astro/config';

// GitHub Pages supplies the actual project URL, including its subpath.
const url = new URL(process.env.SITE_URL || 'https://pocketaloud.com/');

export default defineConfig({
  site: url.origin,
  base: url.pathname,
  trailingSlash: 'always',
  output: 'static',
  build: { inlineStylesheets: 'always' },
});
