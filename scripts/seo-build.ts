/**
 * Post-build SEO step (runs after `vite build`):
 *  - writes dist/<route>/index.html for every page with its own <title>, description,
 *    canonical, Open Graph tags and JSON-LD, plus crawlable heading/text/links inside #root
 *    (React replaces that markup on load, so users see the normal app)
 *  - writes dist/404.html, dist/sitemap.xml and dist/robots.txt
 * Static hosts (Vercel, Netlify, cPanel/Apache) then serve real HTML for every URL.
 */
import fs from 'node:fs';
import path from 'node:path';
import { COMPANY_INFO, SERVICES_LIST, WORK } from '../src/data/grihoData';
import { AppRoute, allRoutes, pathFor, SITE_URL } from '../src/routes';
import { metaFor, metaForArticle, PageMeta, robotsTxt, sitemapXml } from '../src/seo';
import { fetchCmsPosts, fetchPosts } from '../src/lib/cms';

const DIST = path.resolve(import.meta.dirname, '../dist');
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE_URL}/#business`,
  name: COMPANY_INFO.legalName,
  alternateName: [COMPANY_INFO.tradingName, 'Faguans'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/aistudio/image_fef4aeb9.png`,
  image: `${SITE_URL}${WORK.livingPanorama}`,
  telephone: COMPANY_INFO.phoneHref.replace('tel:', ''),
  email: COMPANY_INFO.email,
  foundingDate: COMPANY_INFO.establishedYear,
  founder: { '@type': 'Person', name: COMPANY_INFO.founderName, jobTitle: COMPANY_INFO.founderTitle },
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY_INFO.addressLine1,
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  areaServed: ['Dubai', 'Sharjah', 'Ajman'].map((name) => ({ '@type': 'City', name })),
  sameAs: [COMPANY_INFO.instagramUrl],
  makesOffer: SERVICES_LIST.map((s) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}/services/${s.id}` },
  })),
};

const CRUMB_PARENT: Partial<Record<AppRoute['view'], [string, string]>> = {
  service: ['Services', '/services'],
  project: ['Our Works', '/works'],
  blog: ['Blog', '/blog'],
};

function jsonLd(route: AppRoute, heading: string, url: string) {
  const blocks: object[] = [ORG];
  if (route.view !== 'home' && route.view !== 'notFound') {
    const items = [{ name: 'Home', item: `${SITE_URL}/` }];
    const parent = CRUMB_PARENT[route.view];
    if (parent) items.push({ name: parent[0], item: `${SITE_URL}${parent[1]}` });
    items.push({ name: heading, item: url });
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, ...it })),
    });
  }
  return blocks
    .map((b) => `<script type="application/ld+json">${JSON.stringify(b).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');
}

const NAV_LINKS: [string, string][] = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Services', '/services'],
  ...SERVICES_LIST.map((s): [string, string] => [s.title, `/services/${s.id}`]),
  ['Our Works', '/works'],
  ['Blog', '/blog'],
  ['Contact', '/contact'],
];

function render(route: AppRoute, override?: PageMeta): string {
  const m = override ?? metaFor(route);
  const heading = m.title.split(' | ')[0];
  const head = `<!--seo-->
    <title>${esc(m.title)}</title>
    <meta name="description" content="${esc(m.description)}" />
    <meta name="robots" content="${m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />
    <link rel="canonical" href="${m.url}" />
    <meta property="og:title" content="${esc(m.title)}" />
    <meta property="og:description" content="${esc(m.description)}" />
    <meta property="og:url" content="${m.url}" />
    <meta property="og:image" content="${m.image}" />
    <meta name="twitter:title" content="${esc(m.title)}" />
    <meta name="twitter:description" content="${esc(m.description)}" />
    <meta name="twitter:image" content="${m.image}" />
    ${jsonLd(route, heading, m.url)}
    <!--/seo-->`;
  const body = `<div id="root"><main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:system-ui,sans-serif">
      <h1>${esc(heading)}</h1>
      <p>${esc(m.description)}</p>
      <nav aria-label="Site"><ul>${NAV_LINKS.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul></nav>
      <p>${esc(COMPANY_INFO.legalName)} · ${esc(COMPANY_INFO.addressLine1)}, Dubai · <a href="${COMPANY_INFO.phoneHref}">${esc(COMPANY_INFO.phoneDisplay)}</a> · <a href="mailto:${COMPANY_INFO.email}">${esc(COMPANY_INFO.email)}</a></p>
    </main></div>`;

  const out = template.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head).replace('<div id="root"></div>', body);
  if (out === template || !out.includes('<!--seo-->')) throw new Error('SEO markers missing from dist/index.html');
  return out;
}

// Blog posts: live from the Milaaj CMS (none published → no blog post pages)
const posts = await fetchPosts();
const cmsCount = (await fetchCmsPosts()).length;
const postMeta = new Map(posts.map((p) => [p.id, metaForArticle(p)]));
const blogSlugs = posts.map((p) => p.id);

const routes = allRoutes(blogSlugs);
for (const route of routes) {
  const p = pathFor(route);
  const file = p === '/' ? path.join(DIST, 'index.html') : path.join(DIST, p.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(route, route.view === 'blog' ? postMeta.get(route.articleId) : undefined));
}
fs.writeFileSync(path.join(DIST, '404.html'), render({ view: 'notFound' }));

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml(blogSlugs));
fs.writeFileSync(path.join(DIST, 'robots.txt'), robotsTxt());

console.log(`SEO: wrote ${routes.length} pages (${posts.length} blog posts, from Milaaj CMS${cmsCount ? '' : ' — none published for this domain yet'}) + 404.html, sitemap.xml, robots.txt`);
