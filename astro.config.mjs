// @ts-check
import { defineConfig } from 'astro/config';

// Served from GitHub Pages at the custom domain in public/CNAME, so no `base`.
export default defineConfig({
  site: 'https://ushabti.io',
  trailingSlash: 'ignore',
});
