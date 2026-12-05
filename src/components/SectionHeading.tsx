import React from 'react';
import { Reveal } from './Reveal';

/**
 * Faguans section header: hairline rule, dashed eyebrow, left-aligned title, optional intro on the right.
 * Used site-wide so every section shares one editorial rhythm.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'light',
  className = '',
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const dark = tone === 'dark';
  return (
    // Reveal's mask variant wraps children in an inner div, so the grid must live inside it
    <Reveal variant="mask-up" className={className}>
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end border-t pt-6 sm:pt-7 ${dark ? 'border-white/15' : 'border-[#1C1C1E]/15'}`}>
      <div className="lg:col-span-7">
        <p className={`flex items-center gap-3 text-sm sm:text-[15px] font-medium tracking-wide ${dark ? 'text-white/70' : 'text-[#525252]'}`}>
          <span aria-hidden="true" className={`h-px w-8 ${dark ? 'bg-white/50' : 'bg-[#1C1C1E]/50'}`} />
          {eyebrow}
        </p>
        <h2
          className={`mt-4 font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,4vw,3.35rem)] text-balance ${
            dark ? 'text-[#F3F3F2]' : 'text-[#1C1C1E]'
          }`}
        >
          {title}
        </h2>
      </div>
      {intro && (
        <p className={`lg:col-span-5 text-[15px] sm:text-base leading-relaxed lg:pb-1.5 ${dark ? 'text-white/70' : 'text-[#525252]'}`}>
          {intro}
        </p>
      )}
      </div>
    </Reveal>
  );
}
