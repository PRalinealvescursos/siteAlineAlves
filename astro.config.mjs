// @ts-check
import { defineConfig } from 'astro/config';

/**
 * O mesmo código atende a três cenários:
 *
 * 1. Domínio oficial (padrão): site https://alinealves.com.br e base "/".
 *    No GitHub Pages, o workflow .github/workflows/deploy.yml define SITE_URL
 *    e BASE_PATH explicitamente, pois o domínio próprio é servido na raiz.
 * 2. Outra hospedagem ou simulação de subpasta: defina SITE_URL e BASE_PATH
 *    (ex.: https://usuario.github.io e /siteAlineAlves) antes do build.
 * 3. Desenvolvimento local: sem variáveis, usa o padrão e base "/".
 *
 * Todas as URLs internas do projeto passam pelos helpers de src/data/site.ts
 * (withBase, stripBase, absoluteUrl), por isso funcionam em qualquer base.
 */

/** @param {string | undefined} value */
function normalizeSite(value) {
  const raw = (value || 'https://alinealves.com.br').trim();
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
