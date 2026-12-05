import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { MessageSquareText, ShieldCheck, Zap, Users, BadgeDollarSign } from 'lucide-react';
import { WHY_US_PILLARS, IMAGES, WhyUsPillar } from '../data/grihoData';
import { ParallaxImage } from './MotionPrimitives';
import { Reveal } from './Reveal';

export function PillarIcon({ name }: { name: WhyUsPillar['iconName'] }) {
  switch (name) {
    case 'chat':
      return <MessageSquareText className="w-5 h-5" strokeWidth={1.6} />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5" strokeWidth={1.6} />;
    case 'speed':
      return <Zap className="w-5 h-5" strokeWidth={1.6} />;
    case 'team':
      return <Users className="w-5 h-5" strokeWidth={1.6} />;
    case 'budget':
      return <BadgeDollarSign className="w-5 h-5" strokeWidth={1.6} />;
  }
}

function PillarCard({ pillar, delay = 0 }: { pillar: WhyUsPillar; delay?: number }) {
  return (
    <Reveal variant="scale-fade" delay={delay}>
      <article className="group card-dark p-6 sm:p-7 min-h-[210px] sm:min-h-[225px] flex flex-col justify-between shadow-[0_12px_34px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 hover:shadow-[0_22px_46px_rgba(0,0,0,0.28)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
        <div className="w-11 h-11 bg-[#1C1C1E] group-hover:bg-[#3D454B] text-white inline-flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105">
          <PillarIcon name={pillar.iconName} />
        </div>
        <div className="mt-8">
          <h3 className="font-display text-lg sm:text-[19px] font-semibold tracking-[-0.02em] text-[#1C1C1E] leading-snug">
            {pillar.title}
          </h3>
          <p className="mt-1.5 text-sm sm:text-[15px] text-[#525252] leading-relaxed">
            {pillar.description}
          </p>
        </div>
      </article>
    </Reveal>
  );
}

export function WhyUsSection() {
  const [personalized, quality, delivery, expertise, attention] = WHY_US_PILLARS;
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const col1Y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [28, -24]
  );
  const col2Y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-18, 22]
  );
  const col3Y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [36, -28]
  );
  const col4Y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-12, 26]
  );

  return (
    <section
      ref={sectionRef}
      id="why-us"
      aria-label="Why Clients Choose Faguans"
      className="relative w-full py-16 sm:py-24 lg:py-28 overflow-hidden bg-[#141416]"
    >
      {/* Full-bleed Architectural Backdrop with Scroll Parallax */}
      <ParallaxImage
        src={IMAGES.aboutChair}
        alt="Architectural interior craftsmanship by Faguans"
        yRange={['-8%', '8%']}
        scaleRange={[1.12, 1.12]}
        className="w-full h-full object-cover object-center grayscale-[30%] contrast-[1.05]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#141416]/65"
      />

      {/* Asymmetric Staggered 5-Card Mosaic with Differential Scroll Depth */}
      <div className="relative z-10 max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {/* Column 1: Guaranteed Quality (mid offset) */}
          <motion.div style={{ y: col1Y }} className="lg:mt-32 will-change-transform">
            <PillarCard pillar={quality} delay={0.05} />
          </motion.div>

          {/* Column 2: Personalized Solutions + Timely Delivery */}
          <motion.div style={{ y: col2Y }} className="flex flex-col gap-6 lg:gap-12 will-change-transform">
            <PillarCard pillar={personalized} delay={0.12} />
            <PillarCard pillar={delivery} delay={0.22} />
          </motion.div>

          {/* Column 3: Attention to Detail (lower offset) */}
          <motion.div style={{ y: col3Y }} className="lg:mt-80 will-change-transform">
            <PillarCard pillar={attention} delay={0.28} />
          </motion.div>

          {/* Column 4: Creative Expertise (mid-lower offset) */}
          <motion.div style={{ y: col4Y }} className="sm:col-span-2 lg:col-span-1 lg:mt-48 will-change-transform">
            <PillarCard pillar={expertise} delay={0.18} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
