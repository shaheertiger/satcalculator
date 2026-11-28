import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Real per-page lastmod: when each page's content last changed (YYYY-MM-DD, or a UTC timestamp
// YYYY-MM-DDTHH:MM:SSZ when a page changes twice in one day). See the file's _comment.
const pageLastmod = JSON.parse(fs.readFileSync('./src/data/page-lastmod.json', 'utf8'));

export default defineConfig({
  site: 'https://satcalculator.co',
  integrations: [
    react(),
    tailwind(),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        const path = new URL(item.url).pathname;
        const lastmod = pageLastmod[path];
        if (!lastmod) {
          throw new Error(`src/data/page-lastmod.json has no date for ${path}. Add the date its content last changed.`);
        }
        item.lastmod = new Date(lastmod.includes('T') ? lastmod : `${lastmod}T00:00:00Z`).toISOString();
        if (item.url === 'https://satcalculator.co/') {
          item.changefreq = 'daily';
          item.priority = 1.0;
        } else if (item.url.includes('/blog/')) {
          item.changefreq = 'monthly';
          item.priority = 0.8;
        } else if (item.url.includes('/about/')) {
          item.changefreq = 'monthly';
          item.priority = 0.5;
        } else if (
          item.url.includes('/privacy-policy/') ||
          item.url.includes('/terms-of-service/') ||
          item.url.includes('/disclaimer/')
        ) {
          item.changefreq = 'yearly';
          item.priority = 0.3;
        }
        return item;
      },
    }),
  ],
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  vite: {
    define: {
      'process.env.API_KEY': JSON.stringify(process.env.GEMINI_API_KEY || ''),
      'process.env.GEMINI_API_KEY': JSON.stringify(process.env.GEMINI_API_KEY || ''),
    },
  },
});
