import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES_LIST, ServiceItem } from '../data/grihoData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { AnimatedCornerArrow } from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: 'prev' | 'next') => {
    if (!trackRef.current) return;
    const container = trackRef.current;
    const step = Math.min(container.clientWidth * 0.72, 420);
    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="services" className="w-full py-16 sm:py-24 bg-[#F3F3F2] overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <SectionHeading eyebrow='What We Do' title={"Interior design, fit-out and contracting under one roof"} intro='From concept drawings to joinery, ceilings and MEP, one Faguans team handles every stage for homes and businesses across the UAE.' />

        {/* Scroll Controls aligned right on desktop */}
        <Reveal delay={0.08} className="mt-8 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            aria-label="Scroll services left"
            className="w-10 h-10 bg-white text-[#1C1C1E] border border-[#1C1C1E]/12 inline-flex items-center justify-center hover:bg-[#1C1C1E] hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all duration-150 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack('next')}
            aria-label="Scroll services right"
            className="w-10 h-10 bg-white text-[#1C1C1E] border border-[#1C1C1E]/12 inline-flex items-center justify-center hover:bg-[#1C1C1E] hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all duration-150 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </Reveal>
      </div>

      {/* Horizontal Showcase Track (shows 3 full + 1 peeking on desktop, swipeable on mobile) */}
      <div className="max-w-[1640px] mx-auto pl-4 sm:pl-6 lg:pl-8 xl:pl-10 pr-4 sm:pr-6 lg:pr-0 mt-6">
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-7 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {SERVICES_LIST.map((service, index) => (
            <Reveal
              key={service.id}
              variant="curtain"
              delay={0.07 * index}
              className="shrink-0 snap-start w-[82vw] sm:w-[46vw] lg:w-[30.5%]"
            >
              <article className="group w-full flex flex-col">
                <a
                  href={`/services/${service.id}`}
                  className="inline-block relative w-full aspect-[4/4.6] overflow-hidden bg-[#E2E2E0] text-left cursor-pointer focus-visible:outline-2 active:scale-[0.985] transition-transform duration-150"
                >
                  <ArchitecturalImage
                    src={service.image}
                    alt={service.title}
                    className={`w-full h-full object-cover grayscale-[20%] contrast-[1.03] ${service.imagePosition ?? 'object-center'} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]`}
                  />
                  {/* Top-right square action icon */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-10 h-10 bg-[#1C1C1E]/80 text-white inline-flex items-center justify-center group-hover:bg-[#3D454B] transition-colors duration-200"
                  >
                    <AnimatedCornerArrow className="w-4 h-4" />
                  </span>
                </a>

                <a
                  href={`/services/${service.id}`}
                  className="inline-block mt-4 text-left cursor-pointer group-hover:opacity-80 transition-opacity"
                >
                  <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#1C1C1E]">
                    {service.title}
                  </h3>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
