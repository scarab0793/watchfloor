import items from './items.json';
import analyses from './analyses.json';

export type Item = (typeof items)[number] & { image?: { url: string; credit: string; page?: string }; logo?: { url: string; page: string }; r?: string; w?: string };
export const all = items as Item[];
export const ana = analyses as any[];

export const REGIONS = ['USA', 'Europe', 'Far East', 'Middle East', 'Oceania', 'Russia'];
export const WARS = ['Ukraine', 'Iran and Gulf', 'Yemen and Saudi Arabia', 'Gaza'];
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const thumb = (u: string, w = 640) => (u.includes('Special:FilePath') ? `${u}?width=${w}` : u);
export const plain = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
export const fmt = (d: string | null) =>
  d ? new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '';
export const stClass = (st: string) => 'st-' + slug(st);

export const STATUSES = ['Official claim', 'Company claim', 'Reported', 'Unverified', 'Analysis', 'Confirmed'];
export const shortText = (s: string, n = 170) => { const p = plain(s); return p.length > n ? p.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : p; };
export const photo = (i: Item, w = 800) => (i.image ? thumb(i.image.url, w) : null);
