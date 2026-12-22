import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://g-seo.github.io',
  trailingSlash: 'always',
  // Keep each page self-contained so cached HTML never loses its styles after redeployment.
  build: { inlineStylesheets: 'always' },
  markdown: { shikiConfig: { theme: 'github-dark' } },
});
