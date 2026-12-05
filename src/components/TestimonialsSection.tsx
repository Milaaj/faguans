import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS_LIST, ESTEEMED_CLIENTS, TestimonialItem } from '../data/grihoData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="shrink-0 w-[82vw] sm:w-[410px] lg:w-[445px] card-dark p-7 sm:p-8 min-h-[300px] sm:min-h-[330px] flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(20,20,22,0.09)]">
      {/* Top Row: Name + Role on left, Monogram square on right */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-semibold text-[#1C1C1E]">
            {item.name}
          </h3>
          <p className="mt-0.5 text-sm text-[#525252]">{item.role}</p>
        </div>

        <div
          aria-hidden="true"
          className="w-12 h-12 bg-[#F3F3F2] text-[#1C1C1E] font-display text-sm font-semibold flex items-center justify-center shrink-0"
        >
          {item.initials}
        </div>
      </div>

      {/* Bottom Quote & Rating */}
      <div className="mt-10">
        <blockquote className="text-[#1C1C1E] text-base sm:text-[18px] leading-[1.48] font-normal">
          {item.quote}
        </blockquote>

        <div
          className="mt-5 flex items-center gap-1"
          aria-label={`${item.rating} out of 5 stars`}
        >
          {Array.from({ length: item.rating }).map((_, idx) => (
            <Star
              key={idx}
              className="w-4 h-4 fill-[#1C1C1E] text-[#1C1C1E]"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-20 sm:py-24 bg-[#F3F3F2] overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <SectionHeading eyebrow='Client Feedback' title={"Why clients keep coming back to Faguans"} intro='Long-term partnerships with brands and homeowners across the UAE since 2017.' />
      </div>

      {/* Seamless Infinite Horizontal Marquee (pauses on hover/focus) */}
      <Reveal variant="scale-fade" delay={0.1}>
        <div
          className="group relative mt-12 sm:mt-16 w-full overflow-hidden"
          aria-label="Client reviews marquee"
        >
          <div className="flex w-max animate-griho-marquee">
            {/* Track Set 1 */}
            <div className="flex shrink-0 gap-5 sm:gap-6 pr-5 sm:pr-6">
              {TESTIMONIALS_LIST.map((item) => (
                <TestimonialCard key={`primary-${item.id}`} item={item} />
              ))}
            </div>

            {/* Track Set 2 (duplicate for seamless -50% infinite loop) */}
            <div
              aria-hidden="true"
              className="flex shrink-0 gap-5 sm:gap-6 pr-5 sm:pr-6"
            >
              {TESTIMONIALS_LIST.map((item) => (
                <TestimonialCard key={`duplicate-${item.id}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Esteemed UAE Clients Logo Grid */}
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 mt-14 sm:mt-16">
        <p className="text-center text-sm sm:text-[15px] font-medium text-[#1C1C1E] tracking-wide">
          Our Esteemed Clients
        </p>
        <ul className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#E2E2E0]">
          {ESTEEMED_CLIENTS.map((client) => (
            <li key={client.name} className="bg-white h-28 sm:h-32 flex items-center justify-center p-5">
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                className="max-h-full max-w-[85%] object-contain grayscale contrast-125 transition duration-300 hover:grayscale-0 hover:contrast-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
