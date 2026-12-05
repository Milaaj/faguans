# faguans

Website for **Faguans Interior Designing & Contracting L.L.C** — https://www.faguans.ae

Vite + React 19 + Tailwind CSS 4 single-page app with real URLs, per-page SEO and a blog powered by the Milaaj CMS.

## Develop

```bash
npm install        # .npmrc sets legacy-peer-deps (vite/esbuild peer conflict)
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build
```

`vite build` then `scripts/seo-build.ts` writes one HTML file per route (title, description, canonical, Open Graph, JSON-LD), plus `404.html`, `sitemap.xml` and `robots.txt` into `dist/`.

## Blog (Milaaj CMS)

Posts come from `https://cms.milaaj.com` for the website domain `faguans.ae` (see `src/lib/cms.ts`). Override with `VITE_CMS_URL` / `VITE_WEBSITE_DOMAIN`. With no published posts the home Journal section is hidden and `/blog` shows an empty state.

## Content

Company data, services, projects and images live in `src/data/grihoData.ts`. Project photos and client logos are in `public/assets/profile/`.
