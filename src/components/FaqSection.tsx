import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_LIST, IMAGES } from '../data/grihoData';
import { AnimatedCornerArrow } from './Icons';
import { ParallaxImage, RollingText } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface FaqSectionProps {
  onOpenContact: (defaultService?: string) => void;
}

export function FaqSection({ onOpenContact }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_LIST[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="w-full py-20 sm:py-24 lg:py-28 bg-[#F3F3F2] overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <SectionHeading eyebrow='FAQ' title={"Answers before you start your project"} intro='Service areas, scope, timelines and how to book a site visit.' />

        {/* 2-Column Split: Left Support Card Photo, Right 6 FAQ Accordions */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Left Support Visual with Scroll Parallax & Hover Zoom */}
          <Reveal
            variant="curtain"
            className="group lg:col-span-5 relative min-h-[380px] sm:min-h-[460px] overflow-hidden bg-[#18181A]"
          >
            <ParallaxImage
              src={IMAGES.heroLiving}
              alt="Faguans interior design and contracting studio showcase"
              yRange={['-5%', '5%']}
              scaleRange={[1.08, 1.08]}
              className="w-full h-full object-cover object-right grayscale-[20%] contrast-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none"
            />

            {/* Inset Bottom-Left Support Card */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 z-10 card-dark p-6 sm:p-7 sm:w-[310px] shadow-[0_12px_34px_rgba(0,0,0,0.16)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
              <h3 className="font-display text-xl sm:text-[22px] font-semibold text-[#1C1C1E] tracking-[-0.02em]">
                Need Some Help?
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-[#525252] leading-relaxed">
                Speak directly with our Dubai project team for site visits and estimates.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="group/btn griho-btn-dark inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium cursor-pointer min-h-[42px]"
                >
                  <RollingText text="Contact Our Team" />
                  <AnimatedCornerArrow className="relative z-10 w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right FAQ Accordion Stack */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {FAQ_LIST.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <Reveal key={item.id} delay={0.04 * idx} yOffset={24}>
                  <div className="card-dark transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(20,20,22,0.06)]">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      className="w-full px-6 py-5 sm:px-7 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F8F8F7] active:bg-[#EFEFED] transition-colors duration-150"
                    >
                      <span className="font-display text-base sm:text-[17px] font-semibold text-[#1C1C1E] tracking-[-0.015em]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-8 h-8 bg-[#1C1C1E] text-white inline-flex items-center justify-center shrink-0 transition-colors duration-150"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    {/* Smooth CSS grid-row accordion expansion */}
                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 pb-6 sm:px-7 sm:pb-6 pt-0 text-[15px] sm:text-base text-[#525252] leading-relaxed">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
