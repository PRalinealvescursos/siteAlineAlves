// @ts-check
import { defineConfig } from 'astro/config';

/**
 * O mesmo código atende a três cenários:
 *
 * 1. Domínio próprio (padrão): site https://mulheresplenas.com.br e base "/".
 * 2. GitHub Pages (site de projeto): o workflow .github/workflows/deploy.yml
 *    define automaticamente SITE_URL (ex.: https://usuario.github.io) e
 *    BASE_PATH (ex.: /siteAlineAlves), lidos do próprio GitHub Pages.
 * 3. Desenvolvimento local: sem variáveis, usa o padrão e base "/".
 *
 * Todas as URLs internas do projeto passam pelos helpers de src/data/site.ts
 * (withBase, stripBase, absoluteUrl), por isso funcionam em qualquer base.
 */

/** @param {string | undefined} value */
function normalizeSite(value) {
  const raw = (value || 'https://mulheresplenas.com.br').trim();
  return raw.replace(/\/+$/, '');
}

/** @param {string | undefined} value */
function normalizeBase(value) {
  const raw = (value || '/').trim();
  if (!raw || raw === '/') return '/';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

const site = normalizeSite(process.env.SITE_URL);
const base = normalizeBase(process.env.BASE_PATH);

export default defineConfig({
  site,
  base,
  output: 'static',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
