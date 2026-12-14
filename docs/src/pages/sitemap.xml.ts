import type { APIRoute } from 'astro';
import { COMPONENT_DOCS } from '../data/components';

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://ui.garudabase.dev')).toString().replace(/\/$/, '');
  const urls = [
    '/',
    '/blocks/',
    '/showcase/',
    '/tokens/',
    ...COMPONENT_DOCS.map((d) => `/components/${d.id}/`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${base}${u}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
