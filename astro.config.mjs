import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

export default defineConfig({
  // Update 'site' to your GitHub Pages URL
  // Update 'base' to match your repo name (e.g. '/portfolio-new')
  // If your repo IS username.github.io, remove the 'base' line entirely
  site: 'https://gauthamys.github.io',
  base: '/portfolio-new',
  integrations: [tailwind(), mdx()],
});
