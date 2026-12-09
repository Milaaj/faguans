import { SERVICES_LIST, PROJECTS_LIST, COMPANY_INFO, WORK, BlogArticle } from './data/grihoData';
import { findLocation, findSub } from './data/serviceTree';
import { allRoutes, AppRoute, pathFor, SITE_URL } from './routes';

export interface PageMeta {
  title: string;
  description: string;
  url: string;
  image: string;
  noindex?: boolean;
}

const clip = (s: string, n = 158) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);
const abs = (p: string) => (p.startsWith('http') ? p : `${SITE_URL}${p}`);

export function metaFor(route: AppRoute): PageMeta {
  const url = abs(pathFor(route) === '/' ? '/' : pathFor(route));
  const base = { url, image: abs(WORK.livingPanorama) };

  switch (route.view) {
    case 'home':
      return { ...base, title: 'Interior Design & Fit-Out Company in Dubai | Faguans',
        description: clip(`${COMPANY_INFO.legalName}: bespoke interior design, commercial and residential fit-outs, joinery, flooring, ceiling and MEP works across Dubai, Sharjah and Ajman since 2017.`) };
    case 'about':
      return { ...base, title: 'About Faguans | Interior Design Company in Dubai',
        description: clip(`Founded by ${COMPANY_INFO.founderName} in 2017, ${COMPANY_INFO.tradingName} designs and builds residential and commercial interiors across Dubai, Sharjah and Ajman.`) };
    case 'services':
      return { ...base, title: 'Interior Design & Fit-Out Services in Dubai | Faguans',
        description: clip('Interior design and contracting, commercial and residential fit-out, joinery, partitions, flooring, ceilings and MEP works for villas, offices, cafes, salons and retail in the UAE.') };
    case 'service': {
      const s = SERVICES_LIST.find((x) => x.id === route.serviceId)!;
      return { ...base, image: abs(s.image), title: `${s.title} in Dubai | Faguans`, description: clip(s.summary) };
    }
    case 'subService': {
      const s = findSub(route.subId)!;
      return { ...base, image: abs(s.image), title: `${s.title} in Dubai | Faguans`, description: clip(s.summary) };
    }
    case 'location': {
      const l = findLocation(route.locationId)!;
      return { ...base, image: abs(l.image), title: `Interior Design & Fit-Out in ${l.name} | Faguans`, description: clip(l.summary) };
    }
    case 'works':
      return { ...base, title: 'Interior Fit-Out Projects in Dubai & UAE | Faguans',
        description: clip('Explore Faguans interior fit-out projects across the UAE — offices, restaurants, cafeterias, salons, gyms, villas and apartments.') };
    case 'project': {
      const p = PROJECTS_LIST.find((x) => x.id === route.projectId)!;
      return { ...base, image: abs(p.image), title: `${p.title} in ${p.location.split(',')[0]} | Faguans`, description: clip(p.overview) };
    }
    case 'blogs':
      return { ...base, title: 'Interior Design & Fit-Out Blog | Faguans',
        description: clip('Ideas, guides and insights on interior design, joinery, MEP coordination and fit-out planning in the UAE from the Faguans team.') };
    case 'blog': {
      // CMS post not loaded yet — the post page calls applyMeta(metaForArticle(post)) once it arrives
      return { ...base, title: 'Journal | Faguans', description: clip('Ideas and guides on interior design and fit-out from Faguans.') };
    }
    case 'contact':
      return { ...base, title: 'Contact Faguans | Interior Design Consultation Dubai',
        description: clip(`Call ${COMPANY_INFO.phoneDisplay} or email ${COMPANY_INFO.email} to book a site visit and fit-out quote. Office in ${COMPANY_INFO.addressLine1}, Dubai.`) };
    case 'notFound':
      return { ...base, title: 'Page Not Found | Faguans', description: 'This page does not exist.', noindex: true };
  }
}

/** Meta for a blog post (local or CMS) */
export function metaForArticle(a: BlogArticle): PageMeta {
  return {
    url: abs(`/blog/${a.id}`),
    image: abs(a.image),
    title: a.seoTitle || `${a.title} | Faguans Blog`,
    description: clip(a.excerpt),
  };
}

/** Update <head> tags in the browser after client-side navigation */
export function applyMeta(meta: PageMeta) {
  document.title = meta.title;
  const set = (selector: string, attr: string, value: string, create: () => HTMLElement) => {
    let el = document.head.querySelector(selector) as HTMLElement | null;
    if (!el) { el = create(); document.head.appendChild(el); }
    el.setAttribute(attr, value);
  };
  const metaTag = (key: 'name' | 'property', k: string) => () => { const m = document.createElement('meta'); m.setAttribute(key, k); return m; };
  set('meta[name="description"]', 'content', meta.description, metaTag('name', 'description'));
  set('meta[name="robots"]', 'content', meta.noindex ? 'noindex, follow' : 'index, follow', metaTag('name', 'robots'));
  set('link[rel="canonical"]', 'href', meta.url, () => { const l = document.createElement('link'); l.rel = 'canonical'; return l; });
  set('meta[property="og:title"]', 'content', meta.title, metaTag('property', 'og:title'));
  set('meta[property="og:description"]', 'content', meta.description, metaTag('property', 'og:description'));
  set('meta[property="og:url"]', 'content', meta.url, metaTag('property', 'og:url'));
  set('meta[property="og:image"]', 'content', meta.image, metaTag('property', 'og:image'));
}

/** sitemap.xml body — shared by the build script and the dev server */
export function sitemapXml(blogSlugs?: string[], lastmod = new Date().toISOString().slice(0, 10)): string {
  const urls = allRoutes(blogSlugs).map((r) => `  <url><loc>${metaFor(r).url}</loc><lastmod>${lastmod}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export function robotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}
