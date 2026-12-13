import { all, shortText, thumb } from '../data/lib';
export function GET() {
  const rows = all.map((i) => ({
    id: i.id, t: i.t, s: shortText(i.s, 150), d: i.date, r: i.r || null, w: i.w || null, st: i.st,
    img: i.image ? thumb(i.image.url, 480) : i.logo ? thumb(i.logo.url, 300) : null, lg: !i.image && !!i.logo,
  }));
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json' } });
}
