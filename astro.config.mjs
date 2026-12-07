import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { rehypeEtherloomCode } from './src/plugins/rehype-etherloom-code.mjs';

// Supports both root local dev ('/') and GitHub Organization subpath hosting (e.g. ASTRO_BASE=/learn)
const site = process.env.ASTRO_SITE || 'https://etherloom.github.io';
const rawBase = process.env.ASTRO_BASE || '/';
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ro'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeEtherloomCode],
    }),
    shikiConfig: {
      themes: {
        dark: 'github-dark-default',
        light: 'github-light-default',
      },
      defaultColor: false,
      wrap: false,
    },
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          ro: 'ro',
        },
      },
    }),
  ],
});
