import { all, ana, REGIONS, WARS, slug } from '../data/lib';
export function GET() {
  const B = 'https://watchfloor.info';
  const u = (p: string, d?: string | null) => `<url><loc>${B}${p}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`;
  const lines = [u('/', all[0].date), u('/analysis/'), u('/archive/'),
    ...REGIONS.map((r) => u(`/region/${slug(r)}/`)), ...WARS.map((w) => u(`/war/${slug(w)}/`)),
    ...ana.map((a) => u(`/analysis/${a.id}/`, a.date)), ...all.map((i) => u(`/news/${i.id}/`, i.date))];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${lines.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
