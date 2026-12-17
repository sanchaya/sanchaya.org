import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://sanchaya.org', output: 'static', integrations: [sitemap()], trailingSlash: 'always' });
