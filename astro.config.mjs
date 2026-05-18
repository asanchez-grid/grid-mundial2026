import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://example.com',
  output: 'static',
  integrations: [react(), sitemap(), mdx()],
  vite: {
    css: {
      postcss: {
        plugins: [await import('@tailwindcss/postcss').then((mod) => mod.default())],
      },
    },
    resolve: {
      alias: {
        '@components': '/src/components',
        '@layouts': '/src/layouts',
        '@content': '/src/content',
        '@lib': '/src/lib',
        '@styles': '/src/styles',
      },
    },
  },
});
