import { useEffect, useState } from 'react';
import type { BlogArticle } from '../data/grihoData';
import { fetchPost, fetchPosts } from './cms';

/** null while loading, then CMS posts (or local fallback) */
export function useBlogPosts(): BlogArticle[] | null {
  const [posts, setPosts] = useState<BlogArticle[] | null>(null);
  useEffect(() => {
    let live = true;
    fetchPosts().then((p) => live && setPosts(p));
    return () => {
      live = false;
    };
  }, []);
  return posts;
}

/** undefined while loading, null if not found */
export function useBlogPost(slug: string): BlogArticle | null | undefined {
  const [post, setPost] = useState<BlogArticle | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    setPost(undefined);
    fetchPost(slug).then((p) => live && setPost(p));
    return () => {
      live = false;
    };
  }, [slug]);
  return post;
}
