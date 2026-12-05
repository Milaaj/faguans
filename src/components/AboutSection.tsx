import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ABOUT_STATS, COMPANY_INFO, IMAGES } from '../data/grihoData';
import { AnimatedCornerArrow } from './Icons';
import { AnimatedCounter, ParallaxImage, RollingText } from './MotionPrimitives';
import { Reveal } from './Reveal';

export function AboutSection() {
  const statsGridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: statsGridRef,
    offset: ['start end', 'end start'],
  });

  const middleCardY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [22, -16]
  );
  const rightCardY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-12, 22]
  );

  const scrollToProcess = () => {
    const el = document.querySelector('#process');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="w-full py-20 sm:py-24 lg:py-32 bg-[#F3F3F2] overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Top Split: Kicker left, Architectural Statement + CTA right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <Reveal variant="mask-up" className="lg:col-span-4 space-y-2">
            <p className="text-sm sm:text-[15px] font-medium text-[#1C1C1E] tracking-wide">
              About Company
            </p>
            <p className="text-sm text-[#525252]">
              {COMPANY_INFO.tradingName} &middot; {COMPANY_INFO.credo}
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal variant="mask-up" delay={0.05}>
              <h2 className="font-display text-[#1C1C1E] font-medium tracking-[-0.03em] leading-[1.15] text-[clamp(1.75rem,3.3vw,2.85rem)] text-balance">
                Founded in 2017 and led by CEO {COMPANY_INFO.founderName}, we are an interior design
                and contracting company delivering excellence across Dubai, Sharjah, and Ajman.
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-5 text-base sm:text-[17px] text-[#525252] leading-relaxed max-w-2xl">
                {COMPANY_INFO.vision}
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={scrollToProcess}
                  className="group griho-btn-dark inline-flex items-center gap-3 px-6 py-3.5 text-sm font-medium cursor-pointer min-h-[44px]"
                >
                  <RollingText text="Explore Our Process" />
                  <AnimatedCornerArrow className="relative z-10 w-4 h-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom Asymmetric Photo + 3 Counter Stat Cards */}
        <div
          ref={statsGridRef}
          className="mt-14 sm:mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch"
        >
          {/* Left Architectural Photo with inset top-left 2017 counter stat card */}
          <Reveal
            variant="curtain"
            delay={0.05}
            className="group md:col-span-2 lg:col-span-6 relative min-h-[340px] sm:min-h-[420px] lg:min-h-[450px] overflow-hidden bg-[#E2E2E0]"
          >
            <ParallaxImage
              src={IMAGES.aboutChair}
              alt="Custom joinery and curated architectural seating crafted by Faguans"
              yRange={['-5%', '5%']}
              scaleRange={[1.08, 1.08]}
              className="w-full h-full object-cover grayscale-[20%] contrast-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
            />
            <div className="relative z-10 m-4 sm:m-6 card-dark p-5 sm:p-6 w-[210px] sm:w-[240px] min-h-[168px] sm:min-h-[192px] flex flex-col justify-between shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
              <p className="text-sm sm:text-[15px] text-[#1C1C1E] leading-snug whitespace-pre-line">
                {ABOUT_STATS[0].label}
              </p>
              <AnimatedCounter
                value={ABOUT_STATS[0].value}
                duration={1.55}
                className="font-display text-4xl sm:text-[48px] font-medium tracking-[-0.03em] text-[#1C1C1E] leading-none"
              />
            </div>
          </Reveal>

          {/* Middle Bottom-aligned 100% counter stat card */}
          <Reveal delay={0.12} className="lg:col-span-3 flex flex-col justify-end">
            <motion.div
              style={{ y: middleCardY }}
              className="card-dark p-6 sm:p-7 min-h-[190px] lg:min-h-[215px] flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(20,20,22,0.08)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            >
              <p className="text-sm sm:text-[15px] text-[#1C1C1E] leading-snug whitespace-pre-line">
                {ABOUT_STATS[1].label}
              </p>
              <AnimatedCounter
                value={ABOUT_STATS[1].value}
                duration={1.45}
                delay={0.1}
                className="font-display text-4xl sm:text-[48px] font-medium tracking-[-0.03em] text-[#1C1C1E] leading-none"
              />
            </motion.div>
          </Reveal>

          {/* Right Top-aligned 360° counter stat card */}
          <Reveal delay={0.18} className="lg:col-span-3 flex flex-col justify-start">
            <motion.div
              style={{ y: rightCardY }}
              className="card-dark p-6 sm:p-7 min-h-[190px] lg:min-h-[215px] flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(20,20,22,0.08)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            >
              <p className="text-sm sm:text-[15px] text-[#1C1C1E] leading-snug whitespace-pre-line">
                {ABOUT_STATS[2].label}
              </p>
              <AnimatedCounter
                value={ABOUT_STATS[2].value}
                duration={1.5}
                delay={0.18}
                className="font-display text-4xl sm:text-[48px] font-medium tracking-[-0.03em] text-[#1C1C1E] leading-none"
              />
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
