import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://g-seo.github.io',
  trailingSlash: 'always',
  markdown: { shikiConfig: { theme: 'github-dark' } },
});
