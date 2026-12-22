import type { APIRoute } from 'astro';
import { absoluteUrl } from '../data/site';

const pages = [
  { path: '/', changefreq: 'monthly', priority: '1.0' },
  { path: '/politica-de-privacidade/', changefreq: 'yearly', priority: '0.3' },
  { path: '/termos-de-uso/', changefreq: 'yearly', priority: '0.3' },
];

export const GET: APIRoute = () => {
  const urls = pages
    .map(
      (page) => `  <url>
    <loc>${absoluteUrl(page.path)}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
