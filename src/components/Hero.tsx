import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HERO_SERVICE_TAGS, IMAGES } from '../data/grihoData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { AnimatedCornerArrow } from './Icons';
import { RollingText } from './MotionPrimitives';
import { Navbar } from './Navbar';
import { QuickContact } from './ContactActions';

interface HeroProps {
  onNavigateHome: (scrollTo?: string) => void;
  onOpenContact: (defaultService?: string) => void;
  onSelectService: (serviceId: string) => void;
}

export function Hero({ onNavigateHome, onOpenContact, onSelectService }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['0%', '14%']
  );
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 1.07]
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 36]
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.78],
    prefersReducedMotion ? [1, 1] : [1, 0.35]
  );

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative w-full min-h-[680px] lg:min-h-[880px] flex flex-col justify-between overflow-hidden bg-[#141416]"
    >
      {/* Full-bleed Architectural Backdrop with Scroll Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 w-full h-full will-change-transform pointer-events-none"
      >
        <ArchitecturalImage
          src={IMAGES.heroLiving}
          alt="Bespoke UAE architectural living room and interior contracting finish by Faguans"
          loading="eager"
          fetchPriority="high"
          className="w-full h-full object-cover object-center grayscale-[20%] contrast-[1.04]"
        />
      </motion.div>

      {/* Measured contrast scrim for 4.5:1+ WCAG AA text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#141416]/55 via-[#141416]/40 to-[#141416]/80"
      />

      {/* Inner Hero Container */}
      <div className="relative z-10 w-full max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-5 sm:pt-7 pb-8 sm:pb-12 flex-1 flex flex-col justify-between">
        {/* Top Floating Navigation Bar */}
        <Navbar onNavigateHome={onNavigateHome} onOpenContact={onOpenContact} />

        {/* Main Focal Headline & Primary CTA */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="my-auto py-14 sm:py-20 lg:py-24 max-w-3xl will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm sm:text-[15px] font-medium text-white/85 tracking-wide mb-4">
              Faguans Interior Designing &amp; Contracting L.L.C &middot; Since 2017
            </p>

            <h1 className="font-display text-white font-semibold tracking-[-0.03em] leading-[1.06] text-[clamp(2.5rem,5.4vw,4.75rem)] text-balance">
              We shape spaces that inspire living
            </h1>

            <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="group griho-btn-light inline-flex items-center gap-3 px-6 py-3.5 sm:px-7 sm:py-4 text-sm sm:text-[15px] font-medium cursor-pointer min-h-[44px]"
              >
                <RollingText text="Book Consultation" />
                <AnimatedCornerArrow className="relative z-10 w-4 h-4" />
              </button>
              <QuickContact tone="dark" />
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Anchor Strip: Quick Service Links + Value Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4"
        >
          <div className="flex flex-wrap gap-2.5 max-w-[560px]">
            {HERO_SERVICE_TAGS.map((tag) => (
              <a
                key={tag.id}
                href={`/services/${tag.id}`}
                className="inline-block btn-roll-trigger px-4 py-2.5 text-sm font-medium text-white bg-[#141416]/50 backdrop-blur-sm border border-white/15 hover:bg-white hover:text-[#1C1C1E] hover:border-white hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                <RollingText text={tag.label} />
              </a>
            ))}
          </div>

          <p className="text-white/90 text-[15px] sm:text-base leading-relaxed max-w-[440px] lg:text-left">
            Delivering bespoke interior design, commercial and residential fit-outs, custom joinery,
            and MEP contracting across Dubai, Sharjah, and Ajman.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
