import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const rawBase = process.env.BASE_PATH?.trim();
const normalizedBase =
  rawBase && rawBase !== '/' ? (rawBase.startsWith('/') ? rawBase : `/${rawBase}`) : undefined;

export default defineConfig({
  site: process.env.SITE_URL || 'https://thread478.github.io',
  base: normalizedBase,
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
