// Pulls the data out of the legacy single-file index.html into JSON + image files.
import fs from 'node:fs';
import path from 'node:path';
const src = process.argv[2] || '../index.html';
const s = fs.readFileSync(src, 'utf8');
const grab = (re, what) => { const m = s.match(re); if (!m) throw new Error('missing ' + what); return JSON.parse(m[1]); };
const items = grab(/const items=(\[[\s\S]*?\n\]);/, 'items');
const IMG = grab(/const IMG=(\{.*?\});/, 'IMG');
const LOGO = grab(/const LOGO=(\{.*?\});/, 'LOGO');
const ana = grab(/id="ana-data">(.*?)<\/script>/, 'ana-data');
const anaImg = grab(/id="ana-img">(.*?)<\/script>/, 'ana-img');

const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const now = new Date();
function iso(t) {
  const m = String(t).match(/(\d{1,2})\s+([A-Za-z]{3})/);
  if (!m || MON[m[2]] === undefined) return null;
  let y = now.getUTCFullYear();
  let d = new Date(Date.UTC(y, MON[m[2]], +m[1]));
  if (d > new Date(now.getTime() + 86400000)) d = new Date(Date.UTC(y - 1, MON[m[2]], +m[1]));
  return d.toISOString().slice(0, 10);
}
const fp = (f) => 'https://commons.wikimedia.org/wiki/Special:FilePath/' +
  encodeURIComponent(f.replace(/ /g, '_')).replace(/%28/g, '(').replace(/%29/g, ')');
const fileUrl = (f) => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f.replace(/ /g, '_'));

const out = items.map((i, k) => {
  const o = { id: i.id, c: i.c, st: i.st, time: i.time, date: iso(i.time), t: i.t, s: i.s, p: i.p || [], src: i.src || [], order: k };
  if (i.r) o.r = i.r;
  if (i.w) o.w = i.w;
  if (IMG[i.id]) o.image = { url: fp(IMG[i.id]), credit: IMG[i.id].replace(/\.[A-Za-z]+$/, ''), page: fileUrl(IMG[i.id]) };
  else if (i.img) o.image = { url: i.img, credit: i.cr || '' };
  else if (LOGO[i.id]) o.logo = { url: fp(LOGO[i.id]), page: fileUrl(LOGO[i.id]) };
  return o;
});
// stable sort, newest first (same rule as the legacy page)
out.sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.order - b.order);
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/items.json', JSON.stringify(out));

fs.mkdirSync('public/analysis-img', { recursive: true });
const anaOut = Object.entries(ana).map(([id, a]) => {
  let cover = null;
  const data = anaImg[a.cover];
  if (data && data.startsWith('data:image')) {
    const ext = data.startsWith('data:image/png') ? 'png' : 'jpg';
    fs.writeFileSync(`public/analysis-img/${a.cover}.${ext}`, Buffer.from(data.split(',')[1], 'base64'));
    cover = `/analysis-img/${a.cover}.${ext}`;
  }
  return { id, r: a.r, time: a.time, date: iso(a.time), cover, cap: a.cap || '', t: a.en.t, s: a.en.s, h: a.en.h };
});
fs.writeFileSync('src/data/analyses.json', JSON.stringify(anaOut));
console.log(out.length, 'items,', anaOut.length, 'analyses');
