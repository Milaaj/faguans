import React, { useRef } from 'react';
import { easeInOut, motion, MotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { PROCESS_STEPS } from '../data/grihoData';
import { StepIcon } from './StrategySection';

type Step = (typeof PROCESS_STEPS)[number];

function StepCard({ step }: { step: Step }) {
  return (
    <article className="w-[300px] sm:w-[380px] lg:w-[420px] min-h-[290px] sm:min-h-[320px] card-dark p-6 sm:p-7 flex flex-col shadow-[0_18px_48px_rgba(20,20,22,0.12)]">
      <span className="w-12 h-12 bg-[#1C1C1E] text-white inline-flex items-center justify-center">
        <StepIcon name={step.iconName} />
      </span>
      <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold text-[#1C1C1E] tracking-[-0.02em]">
        {Number(step.number)}. {step.title}
      </h3>
      <p className="mt-auto pt-10 text-sm sm:text-[15px] text-[#525252] leading-relaxed">{step.description}</p>
    </article>
  );
}

/** One card's slot of the scroll: enter from left → hold at centre → leave right (last card stays) */
function SlidingCard({ step, index, total, progress }: { step: Step; index: number; total: number; progress: MotionValue<number> }) {
  const seg = 1 / total;
  const start = index * seg;
  const isLast = index === total - 1;
  const x = useTransform(
    progress,
    isLast ? [start, start + seg * 0.4] : [start, start + seg * 0.35, start + seg * 0.65, start + seg],
    isLast ? ['-75vw', '0vw'] : ['-75vw', '0vw', '0vw', '75vw'],
    { ease: easeInOut } // glide in, settle, glide out — no linear snapping
  );
  return (
    <motion.div style={{ x }} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 will-change-transform">
      <StepCard step={step} />
    </motion.div>
  );
}

/**
 * Pinned scroll section: giant background title drifts slowly while the step cards
 * pass through one at a time, left → right. After the last card the page scrolls on.
 */
const TICKER = 'Survey · Design · Build · Handover ·';

export function ProcessScroller({ title = 'Our working process' }: { title?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  // Spring-smoothed progress so wheel ticks don't jump the cards (tune stiffness/damping to taste)
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.6, restDelta: 0.0005 });
  // Background text: same direction, short distance → slower than the cards
  const textX = useTransform(smooth, [0, 1], ['-40%', '-10%']);

  if (reduceMotion) {
    return (
      <section aria-label={title} className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-20">
        <h2 className="font-display text-[#1C1C1E] font-semibold tracking-[-0.03em] text-[clamp(2rem,4vw,3.35rem)]">{title}</h2>
        <div className="mt-10 flex flex-wrap gap-6">
          {PROCESS_STEPS.map((s) => <StepCard key={s.number} step={s} />)}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} aria-label={title} style={{ height: `${100 + PROCESS_STEPS.length * 130}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <p className="absolute top-10 sm:top-14 left-4 sm:left-8 lg:left-10 z-20 flex items-center gap-3 text-sm sm:text-[15px] font-medium text-[#525252]">
          <span aria-hidden="true" className="h-px w-8 bg-[#1C1C1E]/50" />
          How we work — {PROCESS_STEPS.length} steps
        </p>
        <motion.h2
          style={{ x: textX }}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-max whitespace-nowrap font-display font-semibold tracking-[-0.04em] leading-none text-[#DCDCDA] text-[clamp(5rem,15vw,15rem)] select-none pointer-events-none will-change-transform"
        >
          {TICKER} {TICKER}
        </motion.h2>
        {PROCESS_STEPS.map((s, i) => (
          <SlidingCard key={s.number} step={s} index={i} total={PROCESS_STEPS.length} progress={smooth} />
        ))}
      </div>
    </section>
  );
}
