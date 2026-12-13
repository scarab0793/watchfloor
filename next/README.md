# Watchfloor – redesign prototype (Astro)

Static site with real URLs (`/news/<id>/`, `/region/<name>/`, `/war/<name>/`, `/analysis/<id>/`),
Pagefind search, RSS, sitemap and dark mode. Data comes from the legacy `../index.html`:

    npm install
    npm run extract   # ../index.html -> src/data/*.json, public/analysis-img/
    npm run build     # astro build + pagefind index -> dist/
    npm run dev

Prototype only: the live site (`../index.html`) and the GitHub Actions updater are unchanged.
