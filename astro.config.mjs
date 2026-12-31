import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeMathRefs from './src/utils/rehype-math-refs.mjs';

const rawBase = process.env.BASE_PATH?.trim();
const normalizedBase =
  rawBase && rawBase !== '/' ? (rawBase.startsWith('/') ? rawBase : `/${rawBase}`) : undefined;

const mathMacros = {
  // Cohomology & standard notations
  '\\H': '\\mathrm{H}',
  '\\dR': '\\mathrm{dR}',
  '\\et': '\\text{ét}',

  // Blackboard bold
  '\\A': '\\mathbb{A}',
  '\\C': '\\mathbb{C}',
  '\\F': '\\mathbb{F}',
  '\\G': '\\mathbb{G}',
  '\\N': '\\mathbb{N}',
  '\\P': '\\mathbb{P}',
  '\\Q': '\\mathbb{Q}',
  '\\R': '\\mathbb{R}',
  '\\Z': '\\mathbb{Z}',

  // Calligraphic sheaves
  '\\cE': '\\mathcal{E}',
  '\\cF': '\\mathcal{F}',
  '\\cI': '\\mathcal{I}',
  '\\cK': '\\mathcal{K}',
  '\\cL': '\\mathcal{L}',
  '\\cO': '\\mathcal{O}',

  // Algebraic geometry & number theory operators
  '\\Spec': '\\operatorname{Spec}',
  '\\Proj': '\\operatorname{Proj}',
  '\\Hom': '\\operatorname{Hom}',
  '\\Ext': '\\operatorname{Ext}',
  '\\Tor': '\\operatorname{Tor}',
  '\\End': '\\operatorname{End}',
  '\\Aut': '\\operatorname{Aut}',
  '\\Gal': '\\operatorname{Gal}',
  '\\Pic': '\\operatorname{Pic}',
  '\\Div': '\\operatorname{Div}',
  '\\Cl': '\\operatorname{Cl}',
  '\\CaCl': '\\operatorname{CaCl}',
  '\\Num': '\\operatorname{Num}',
  '\\Frob': '\\operatorname{Frob}',
  '\\ord': '\\operatorname{ord}',
  '\\im': '\\operatorname{im}',
  '\\coker': '\\operatorname{coker}',
  '\\Supp': '\\operatorname{Supp}',
  '\\codim': '\\operatorname{codim}',
  '\\length': '\\operatorname{length}',
};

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
    rehypePlugins: [[rehypeKatex, { macros: mathMacros }], rehypeMathRefs],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
