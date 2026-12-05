import React from 'react';
import type { BlogArticle } from '../data/grihoData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { BlogCard, BlogCardSkeleton } from '../pages/ListPages';
import { useBlogPosts } from '../lib/useBlogPosts';

interface BlogSectionProps {
  onSelectArticle: (article: BlogArticle) => void;
}

export function BlogSection({ onSelectArticle }: BlogSectionProps) {
  const posts = useBlogPosts();
  if (posts?.length === 0) return null; // no CMS posts yet → no Journal section on home
  return (
    <section id="blog" className="w-full py-20 sm:py-24 bg-[#F3F3F2]">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <SectionHeading eyebrow='Journal' title={"Ideas on design, materials and fit-out"} intro='Practical notes from our designers and site team.' />

        {/* 3-Column Editorial Article Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts
            ? posts.slice(0, 3).map((article, index) => (
                <Reveal key={article.id} variant="curtain" delay={0.08 * index}>
                  <BlogCard article={article} onSelect={() => onSelectArticle(article)} />
                </Reveal>
              ))
            : [0, 1, 2].map((i) => <BlogCardSkeleton key={i} />)}
        </div>
      </div>
    </section>
  );
}
