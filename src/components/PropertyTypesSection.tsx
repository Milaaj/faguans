import React from 'react';
import { PROPERTY_TYPES, subPath } from '../data/serviceTree';
import { ArchitecturalImage } from './ArchitecturalImage';
import { AnimatedCornerArrow } from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

/** Home: links the six property-type pages with keyword anchor text */
export function PropertyTypesSection() {
  return (
    <section id="spaces" className="w-full py-16 sm:py-24 bg-[#F3F3F2]">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <SectionHeading
          eyebrow="Spaces We Fit Out"
          title="Fit-out and renovation for homes and businesses"
          intro="Villas, apartments, offices, restaurants, salons and shops across Dubai, Sharjah and Ajman."
        />
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PROPERTY_TYPES.map((s, i) => (
            <Reveal key={s.id} variant="curtain" delay={0.05 * (i % 3)}>
              <a href={subPath(s)} className="group relative block aspect-[4/3] overflow-hidden bg-[#18181A]">
                <ArchitecturalImage
                  src={s.image}
                  alt={`${s.label} by Faguans`}
                  className="w-full h-full object-cover grayscale-[20%] contrast-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#141416]/80 via-[#141416]/10 to-transparent" />
                <span className="absolute left-5 right-5 bottom-5 flex items-end justify-between gap-4">
                  <span className="font-display text-xl sm:text-2xl font-semibold text-white tracking-[-0.02em]">{s.label}</span>
                  <span aria-hidden="true" className="w-10 h-10 shrink-0 bg-white/20 text-white inline-flex items-center justify-center group-hover:bg-white group-hover:text-[#1C1C1E] transition-colors">
                    <AnimatedCornerArrow className="w-4 h-4" />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
