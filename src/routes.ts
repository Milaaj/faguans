import { SERVICES_LIST, PROJECTS_LIST } from './data/grihoData';
import { LOCATIONS, SUB_SERVICES, findLocation, findSub } from './data/serviceTree';

/** Production origin — used for canonical URLs, Open Graph and the sitemap. */
export const SITE_URL = 'https://www.faguans.ae';

export type AppRoute =
  | { view: 'home' }
  | { view: 'about' }
  | { view: 'services' }
  | { view: 'service'; serviceId: string }
  | { view: 'subService'; subId: string }
  | { view: 'location'; locationId: string }
  | { view: 'works' }
  | { view: 'project'; projectId: string }
  | { view: 'blogs' }
  | { view: 'blog'; articleId: string }
  | { view: 'contact'; defaultService?: string }
  | { view: 'notFound' };

export function pathFor(route: AppRoute): string {
  switch (route.view) {
    case 'home': return '/';
    case 'about': return '/about';
    case 'services': return '/services';
    case 'service': return `/services/${route.serviceId}`;
    case 'subService': { const s = findSub(route.subId)!; return `/services/${s.parentId}/${s.id}`; }
    case 'location': return `/locations/${route.locationId}`;
    case 'works': return '/works';
    case 'project': return `/works/${route.projectId}`;
    case 'blogs': return '/blog';
    case 'blog': return `/blog/${route.articleId}`;
    case 'contact': return '/contact';
    case 'notFound': return '/404';
  }
}

export function parsePath(pathname: string): AppRoute {
  const parts = pathname.replace(/\/+$/, '').split('/').filter(Boolean);
  const [section, slug] = parts;
  if (parts.length === 0) return { view: 'home' };
  if (parts.length === 1) {
    if (section === 'about') return { view: 'about' };
    if (section === 'services') return { view: 'services' };
    if (section === 'works') return { view: 'works' };
    if (section === 'blog') return { view: 'blogs' };
    if (section === 'contact') return { view: 'contact' };
  }
  if (parts.length === 2) {
    if (section === 'services' && SERVICES_LIST.some((s) => s.id === slug)) return { view: 'service', serviceId: slug };
    if (section === 'works' && PROJECTS_LIST.some((p) => p.id === slug)) return { view: 'project', projectId: slug };
    // Blog slugs come from the CMS at runtime; the post page shows a 404 if the slug doesn't exist
    if (section === 'blog' && /^[\w-]+$/.test(slug)) return { view: 'blog', articleId: slug };
    if (section === 'locations' && findLocation(slug)) return { view: 'location', locationId: slug };
  }
  if (parts.length === 3 && section === 'services') {
    const sub = findSub(parts[2]);
    if (sub && sub.parentId === slug) return { view: 'subService', subId: sub.id };
  }
  return { view: 'notFound' };
}

/** Old hash links (#/about, #/service/x …) from before real URLs */
export function legacyHashToPath(hash: string): string | null {
  const m = hash.match(/^#\/(about|services|works|blogs|contact|service|project|blog)(?:\/([\w-]+))?$/);
  if (!m) return null;
  const [, key, slug] = m;
  const map: Record<string, string> = { blogs: 'blog', service: 'services', project: 'works' };
  return `/${map[key] ?? key}${slug ? `/${slug}` : ''}`;
}

/** Every indexable URL — feeds the sitemap and the per-route HTML files. Pass CMS post slugs when known. */
export function allRoutes(blogSlugs: string[] = []): AppRoute[] {
  return [
    { view: 'home' },
    { view: 'about' },
    { view: 'services' },
    ...SERVICES_LIST.map((s) => ({ view: 'service' as const, serviceId: s.id })),
    ...SUB_SERVICES.map((s) => ({ view: 'subService' as const, subId: s.id })),
    ...LOCATIONS.map((l) => ({ view: 'location' as const, locationId: l.id })),
    { view: 'works' },
    ...PROJECTS_LIST.map((p) => ({ view: 'project' as const, projectId: p.id })),
    { view: 'blogs' },
    ...blogSlugs.map((slug) => ({ view: 'blog' as const, articleId: slug })),
    { view: 'contact' },
  ];
}
