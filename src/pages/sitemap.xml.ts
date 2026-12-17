import type { APIRoute } from 'astro';

const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/research/', priority: '0.9', changefreq: 'monthly' },
  { path: '/members/', priority: '0.8', changefreq: 'monthly' },
  { path: '/publications/', priority: '0.9', changefreq: 'weekly' },
  { path: '/gallery/', priority: '0.8', changefreq: 'monthly' },
  { path: '/reviews/', priority: '0.8', changefreq: 'weekly' },
];

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.origin ?? 'https://www.agtechlab.kr').replace(
    /\/$/,
    ''
  );
  const lastmod = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Seoul',
  }).format(new Date());
  const urls = ROUTES.map(
    (r) => `  <url>
    <loc>${baseUrl}${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  ).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
