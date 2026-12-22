import type { APIRoute } from 'astro';
import { absoluteUrl } from '../data/site';

/**
 * Gerado no build para acompanhar automaticamente o domínio e a base
 * (domínio próprio ou GitHub Pages). Em GitHub Pages de projeto o arquivo
 * fica em /<repositorio>/robots.txt, apontando para o sitemap correto.
 */
export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /

Sitemap: ${absoluteUrl('/sitemap.xml')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
