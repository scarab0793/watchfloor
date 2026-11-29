#!/usr/bin/env python3
"""Generate sitemap.xml for watchfloor.info (English only).

Lists the home page and every share page a/<id>.html except the old
a/hu-*.html redirects. Known URLs keep their previous lastmod; new URLs
and the home page get today's date. Run from anywhere, after gen_share.py.
"""
import datetime
import pathlib
import re

BASE = "https://watchfloor.info"
root = pathlib.Path(__file__).resolve().parent.parent
today = datetime.date.today().isoformat()
sm = root / "sitemap.xml"

old = {}
if sm.exists():
    for loc, lm in re.findall(r"<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>",
                              sm.read_text(encoding="utf-8")):
        old[loc] = lm

entries = [(f"{BASE}/", today)]
for p in sorted((root / "a").glob("*.html")):
    if p.name.startswith("hu-"):
        continue
    loc = f"{BASE}/a/{p.name}"
    entries.append((loc, old.get(loc, today)))

lines = ['<?xml version="1.0" encoding="UTF-8"?>',
         '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
lines += [f"<url><loc>{l}</loc><lastmod>{m}</lastmod></url>" for l, m in entries]
lines.append("</urlset>")
sm.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"sitemap.xml: {len(entries)} URLs")
