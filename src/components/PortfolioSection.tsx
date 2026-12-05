import React, { useState } from 'react';
import { PORTFOLIO_GALLERY } from '../data/grihoData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const FILTERS = ['All', 'Commercial', 'Residential'] as const;

export function PortfolioSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const items =
    filter === 'All' ? PORTFOLIO_GALLERY : PORTFOLIO_GALLERY.filter((i) => i.group === filter);

  return (
    <section id="portfolio" className="w-full py-20 sm:py-24 bg-[#1C1C1E] text-[#F3F3F2]">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <SectionHeading eyebrow='Portfolio' title={"A gallery of commercial and residential work"} intro='Offices, restaurants, salons, gyms and homes — filter by sector below.' tone="dark" />

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter portfolio">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                filter === f ? 'bg-[#F3F3F2] text-[#1C1C1E]' : 'bg-white/10 text-[#F3F3F2] hover:bg-white/20'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="mt-10 columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4">
          {items.map((item) => (
            <li key={item.src} className="group relative mb-3 sm:mb-4 break-inside-avoid overflow-hidden">
              <img
                src={item.src}
                alt={`${item.label} interior by Faguans`}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <span className="absolute left-0 bottom-0 bg-[#1C1C1E]/80 px-3 py-1.5 text-xs sm:text-sm font-medium tracking-wide">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
