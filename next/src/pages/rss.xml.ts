import rss from '@astrojs/rss';
import { all, plain } from '../data/lib';
export function GET(context: any) {
  return rss({
    title: 'Watchfloor', description: 'Defence and military news from open sources', site: context.site,
    items: all.slice(0, 50).map((i) => ({ title: plain(i.t), description: plain(i.s), link: `/news/${i.id}/`, pubDate: new Date((i.date || '2026-01-01') + 'T12:00:00Z') })),
  });
}
