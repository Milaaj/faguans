import React from 'react';
import { motion } from 'motion/react';
import { ESTEEMED_CLIENTS, WHY_US_PILLARS } from '../data/grihoData';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { CornerArrow } from '../components/Icons';
import { Navbar } from '../components/Navbar';
import { Reveal } from '../components/Reveal';
import { PillarIcon } from '../components/WhyUsSection';

export interface NavProps {
  onNavigateHome: (scrollTo?: string) => void;
  onNavigateContact: (defaultService?: string) => void;
}

export const CONTAINER = 'max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10';
export const IMG_FX = 'w-full h-full object-cover grayscale-[18%] contrast-[1.03]';
export const HOVER_ZOOM =
  'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]';

/** Fades page content in on route change */
export function PageFade({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#F3F3F2]"
    >
      {children}
    </motion.div>
  );
}

/** Light band with navbar + clean centered eyebrow/title (Services, Works, Blog) */
export function PageHeader({ eyebrow, title, nav }: { eyebrow: string; title: string; nav: NavProps }) {
  return (
    <header className="bg-[#E6E6E4]">
      <div className={`${CONTAINER} pt-5 sm:pt-7 pb-20 sm:pb-24 lg:pb-28`}>
        <Navbar onNavigateHome={nav.onNavigateHome} onOpenContact={nav.onNavigateContact} />
        <Reveal variant="mask-up" className="mt-16 sm:mt-20 text-center max-w-6xl mx-auto">
          <p className="text-sm sm:text-[15px] font-medium text-[#1C1C1E] tracking-wide">{eyebrow}</p>
          <h1 className="mt-4 font-display text-[#1C1C1E] font-semibold tracking-[-0.035em] leading-[1.02] text-[clamp(2.6rem,6.4vw,5.6rem)] text-balance">
            {title}
          </h1>
        </Reveal>
      </div>
    </header>
  );
}

export interface Crumb {
  label: string;
  href?: string;
}

/** Full-bleed image hero with navbar overlay and big bottom-left title */
export function ImageHero({
  image,
  title,
  nav,
  aside,
  crumbs,
}: {
  image: string;
  title: string;
  nav: NavProps;
  aside?: React.ReactNode;
  /** Trail after "Home"; last item is the current page */
  crumbs?: Crumb[];
}) {
  return (
    <header className="relative w-full min-h-[560px] lg:min-h-[760px] flex flex-col overflow-hidden bg-[#141416]">
      <ArchitecturalImage
        src={image}
        alt={`${title} by Faguans`}
        loading="eager"
        fetchPriority="high"
        className={`absolute inset-0 ${IMG_FX}`}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#141416]/45 via-[#141416]/35 to-[#141416]/85" />
      <div className={`relative z-10 w-full ${CONTAINER} pt-5 sm:pt-7 pb-12 sm:pb-16 flex-1 flex flex-col`}>
        <Navbar onNavigateHome={nav.onNavigateHome} onOpenContact={nav.onNavigateContact} />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-auto pt-24 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="max-w-4xl">
            {crumbs && (
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/80">
                  {[{ label: 'Home', href: '/' }, ...crumbs].map((c, i) => (
                    <li key={c.label} className="flex items-center gap-2">
                      {i > 0 && <span aria-hidden="true">/</span>}
                      {c.href ? (
                        <a href={c.href} className="hover:text-white hover:underline">{c.label}</a>
                      ) : (
                        <span aria-current="page" className="text-white">{c.label}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <h1 className="font-display text-white font-semibold tracking-[-0.035em] leading-[1.02] text-[clamp(2.6rem,6vw,5.4rem)] text-balance">
              {title}
            </h1>
          </div>
          {aside && <div className="lg:max-w-[440px] shrink-0">{aside}</div>}
        </motion.div>
      </div>
    </header>
  );
}

export { SectionHeading } from '../components/SectionHeading';

/** Square arrow chip shown on image cards */
export function ArrowChip({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 inline-flex items-center justify-center transition-colors duration-200 ${
        light
          ? 'bg-white/20 backdrop-blur-xs text-white group-hover:bg-white group-hover:text-[#1C1C1E]'
          : 'bg-[#1C1C1E]/55 text-white group-hover:bg-[#1C1C1E]'
      }`}
    >
      <CornerArrow className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  );
}

function PillarTile({ index, compact = false }: { index: number; compact?: boolean }) {
  const pillar = WHY_US_PILLARS[index];
  return (
    <article
      className={`group card-dark flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(20,20,22,0.08)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        compact ? 'p-4 flex-row items-center justify-start gap-4' : 'p-6 min-h-[200px] sm:min-h-[245px]'
      }`}
    >
      <div className="w-11 h-11 bg-[#1C1C1E] group-hover:bg-[#3D454B] text-white inline-flex items-center justify-center shrink-0 transition-colors">
        <PillarIcon name={pillar.iconName} />
      </div>
      <h3 className={`font-display font-semibold tracking-[-0.02em] text-[#1C1C1E] leading-snug ${compact ? 'text-[15px]' : 'mt-10 text-lg sm:text-[22px]'}`}>
        {pillar.title}
      </h3>
    </article>
  );
}

/** Bento of the five "why us" pillars + before/after slider (About, Works) */
export function WhyUsGrid() {
  return (
    <section className={`${CONTAINER} py-20 sm:py-24`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        <Reveal variant="scale-fade"><PillarTile index={0} /></Reveal>
        <Reveal variant="scale-fade" delay={0.06}><PillarTile index={1} /></Reveal>
        <Reveal variant="scale-fade" delay={0.12}><PillarTile index={2} /></Reveal>
        <div className="hidden lg:block" />
        <div className="hidden lg:block" />
        <div className="flex flex-col gap-5 sm:gap-6">
          <Reveal variant="scale-fade" delay={0.08}><PillarTile index={3} /></Reveal>
          <Reveal variant="scale-fade" delay={0.14}><PillarTile index={4} /></Reveal>
        </div>
        <Reveal variant="curtain" delay={0.1} className="sm:col-span-2">
          <BeforeAfterSlider className="h-[320px] sm:h-full sm:min-h-[420px]" />
        </Reveal>
      </div>
    </section>
  );
}

/** Compact 2-column pillar list (service detail) */
export function WhyUsCompact() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {WHY_US_PILLARS.map((_, i) => (
        <PillarTile key={i} index={i} compact />
      ))}
    </div>
  );
}

/** Small row of client logos with caption ("Trusted by…") */
export function ClientStrip({ count = 4 }: { count?: number }) {
  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        {ESTEEMED_CLIENTS.slice(0, count).map((c) => (
          <li key={c.name} className="w-16 h-12 bg-white flex items-center justify-center p-1.5">
            <img src={c.logo} alt={c.name} loading="lazy" className="max-w-full max-h-full object-contain" />
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm sm:text-[15px] text-[#525252]">
        Trusted by leading UAE brands since 2017
      </p>
    </div>
  );
}
