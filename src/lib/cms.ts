/**
 * Milaaj CMS (Payload, https://cms.milaaj.com) blog client — same API the sibling Milaaj sites use.
 * Works in the browser (Vite) and in Node (scripts/seo-build.ts via tsx).
 * CMS is the only blog source: no posts (or CMS down) → empty list, and the site shows no blog cards.
 */
import { WORK, type BlogArticle } from '../data/grihoData';

const env = (typeof import.meta !== 'undefined' && (import.meta as { env?: Record<string, string> }).env) || {};
const nodeEnv = (typeof process !== 'undefined' && process.env) || {};

export const CMS_URL = env.VITE_CMS_URL ?? nodeEnv.VITE_CMS_URL ?? 'https://cms.milaaj.com';
export const CMS_DOMAIN = env.VITE_WEBSITE_DOMAIN ?? nodeEnv.VITE_WEBSITE_DOMAIN ?? 'faguans.ae';

/** Lexical JSON tree as stored by Payload */
export type LexicalContent = { root: { children: LexicalNode[] } };
export type LexicalNode = { type: string; children?: LexicalNode[]; [k: string]: unknown };

interface RawPost {
  id: string;
  title: string;
  slug: string;
  content?: LexicalContent;
  featuredImage?: { url?: string; alt?: string } | string | null;
  seo?: { metaTitle?: string; metaDescription?: string };
  publishedAt?: string;
}

/** Plain text of a Lexical tree (excerpt + read time) */
function plainText(nodes: LexicalNode[] = []): string {
  return nodes
    .map((n) => (typeof n.text === 'string' ? n.text : plainText(n.children)) + (n.type === 'paragraph' || n.type === 'heading' ? '\n' : ''))
    .join('');
}

export function mediaUrl(url?: string): string {
  if (!url) return '';
  return url.startsWith('http') ? url : `${CMS_URL}${url}`;
}

function normalize(raw: RawPost): BlogArticle {
  const text = plainText(raw.content?.root?.children);
  const firstPara = text.split('\n').map((s) => s.trim()).find((s) => s.length > 40) ?? '';
  const words = text.split(/\s+/).filter(Boolean).length;
  const img = typeof raw.featuredImage === 'object' && raw.featuredImage ? raw.featuredImage.url : undefined;
  return {
    id: raw.slug,
    title: raw.title,
    date: raw.publishedAt
      ? new Date(raw.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
      : '',
    readTime: `${Math.max(1, Math.round(words / 220))} min read`,
    category: 'Journal',
    excerpt: raw.seo?.metaDescription || firstPara,
    image: mediaUrl(img) || WORK.livingPanorama,
    imagePosition: 'object-center',
    paragraphs: [],
    content: raw.content,
    seoTitle: raw.seo?.metaTitle,
  };
}

let listPromise: Promise<BlogArticle[]> | null = null;

/** All published posts for this domain (cached per page load). Empty array if the CMS has none / is down. */
export function fetchCmsPosts(): Promise<BlogArticle[]> {
  // Cache only in the browser; Node (dev server / build) refetches so new posts show up
  if (typeof window === 'undefined') listPromise = null;
  listPromise ??= (async () => {
    try {
      const res = await fetch(`${CMS_URL}/api/blog-posts/by-website/${encodeURIComponent(CMS_DOMAIN)}?depth=1&draft=false&limit=100`);
      if (!res.ok) return [];
      const data = await res.json();
      return ((data?.blogPosts?.docs ?? []) as RawPost[]).map(normalize);
    } catch {
      return [];
    }
  })();
  return listPromise;
}

/** Posts to show (CMS only) */
export const fetchPosts = fetchCmsPosts;

/** One post by slug from the CMS. null → 404. */
export async function fetchPost(slug: string): Promise<BlogArticle | null> {
  const fromList = (await fetchCmsPosts()).find((p) => p.id === slug);
  if (fromList?.content) return fromList;
  try {
    const res = await fetch(`${CMS_URL}/api/blog-posts/by-slug/${encodeURIComponent(CMS_DOMAIN)}/${encodeURIComponent(slug)}?depth=2&draft=false`);
    if (res.ok) {
      const raw = (await res.json()) as RawPost;
      if (raw?.id) return normalize(raw);
    }
  } catch {
    /* CMS down → treat as not found */
  }
  return null;
}
