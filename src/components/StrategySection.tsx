import React from 'react';
import { CalendarDays, Brain, Compass, Handshake } from 'lucide-react';
import { PROCESS_STEPS, ProcessStep } from '../data/grihoData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { AnimatedCounter } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function StepIcon({ name }: { name: ProcessStep['iconName'] }) {
  switch (name) {
    case 'calendar':
      return <CalendarDays className="w-5 h-5" strokeWidth={1.6} />;
    case 'brain':
      return <Brain className="w-5 h-5" strokeWidth={1.6} />;
    case 'plan':
      return <Compass className="w-5 h-5" strokeWidth={1.6} />;
    case 'handshake':
      return <Handshake className="w-5 h-5" strokeWidth={1.6} />;
  }
}

export function StrategySection() {
  return (
    <section id="process" className="w-full py-20 sm:py-24 lg:py-28 bg-[#F3F3F2]">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Top-left Kicker & Heading */}
        <SectionHeading eyebrow='How We Work' title={"Four steps from site visit to handover"} intro='A clear, supervised process keeps design intent, budget and schedule aligned on every project.' />

        {/* Staggered 3-Column Step Grid (01+02 top left/center, 03+04 bottom center/right) */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Step 01 */}
          <Reveal variant="scale-fade" delay={0.04}>
            <article className="relative card-dark p-6 sm:p-7 min-h-[240px] h-full flex flex-col justify-between overflow-hidden group hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(20,20,22,0.08)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 bg-[#1C1C1E] group-hover:bg-[#3D454B] text-white inline-flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105">
                  <StepIcon name={PROCESS_STEPS[0].iconName} />
                </div>
                <span
                  aria-hidden="true"
                  className="font-display text-6xl sm:text-7xl font-medium tracking-[-0.04em] text-[#EAEAEA] leading-[0.8] select-none -mr-2 -mt-1"
                >
                  <AnimatedCounter value={PROCESS_STEPS[0].number} duration={0.85} />
                </span>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-lg sm:text-[19px] font-semibold text-[#1C1C1E] tracking-[-0.02em]">
                  {PROCESS_STEPS[0].title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-[#525252] leading-relaxed">
                  {PROCESS_STEPS[0].description}
                </p>
              </div>
            </article>
          </Reveal>

          {/* Step 02 */}
          <Reveal variant="scale-fade" delay={0.1}>
            <article className="relative card-dark p-6 sm:p-7 min-h-[240px] h-full flex flex-col justify-between overflow-hidden group hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(20,20,22,0.08)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 bg-[#1C1C1E] group-hover:bg-[#3D454B] text-white inline-flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105">
                  <StepIcon name={PROCESS_STEPS[1].iconName} />
                </div>
                <span
                  aria-hidden="true"
                  className="font-display text-6xl sm:text-7xl font-medium tracking-[-0.04em] text-[#EAEAEA] leading-[0.8] select-none -mr-2 -mt-1"
                >
                  <AnimatedCounter value={PROCESS_STEPS[1].number} duration={0.95} delay={0.12} />
                </span>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-lg sm:text-[19px] font-semibold text-[#1C1C1E] tracking-[-0.02em]">
                  {PROCESS_STEPS[1].title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-[#525252] leading-relaxed">
                  {PROCESS_STEPS[1].description}
                </p>
              </div>
            </article>
          </Reveal>

          {/* Empty Spacer Column on lg desktop Row 1 */}
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Empty Spacer Column on lg desktop Row 2 */}
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Step 03 */}
          <Reveal variant="scale-fade" delay={0.14}>
            <article className="relative card-dark p-6 sm:p-7 min-h-[240px] h-full flex flex-col justify-between overflow-hidden group hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(20,20,22,0.08)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 bg-[#1C1C1E] group-hover:bg-[#3D454B] text-white inline-flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105">
                  <StepIcon name={PROCESS_STEPS[2].iconName} />
                </div>
                <span
                  aria-hidden="true"
                  className="font-display text-6xl sm:text-7xl font-medium tracking-[-0.04em] text-[#EAEAEA] leading-[0.8] select-none -mr-2 -mt-1"
                >
                  <AnimatedCounter value={PROCESS_STEPS[2].number} duration={1.05} delay={0.16} />
                </span>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-lg sm:text-[19px] font-semibold text-[#1C1C1E] tracking-[-0.02em]">
                  {PROCESS_STEPS[2].title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-[#525252] leading-relaxed">
                  {PROCESS_STEPS[2].description}
                </p>
              </div>
            </article>
          </Reveal>

          {/* Step 04 */}
          <Reveal variant="scale-fade" delay={0.2}>
            <article className="relative card-dark p-6 sm:p-7 min-h-[240px] h-full flex flex-col justify-between overflow-hidden group hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(20,20,22,0.08)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 bg-[#1C1C1E] group-hover:bg-[#3D454B] text-white inline-flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105">
                  <StepIcon name={PROCESS_STEPS[3].iconName} />
                </div>
                <span
                  aria-hidden="true"
                  className="font-display text-6xl sm:text-7xl font-medium tracking-[-0.04em] text-[#EAEAEA] leading-[0.8] select-none -mr-2 -mt-1"
                >
                  <AnimatedCounter value={PROCESS_STEPS[3].number} duration={1.15} delay={0.2} />
                </span>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-lg sm:text-[19px] font-semibold text-[#1C1C1E] tracking-[-0.02em]">
                  {PROCESS_STEPS[3].title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-[#525252] leading-relaxed">
                  {PROCESS_STEPS[3].description}
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Interactive Before / After Transformation Comparison Slider */}
        <Reveal variant="curtain" delay={0.1}>
          <div className="mt-14 sm:mt-16">
            <BeforeAfterSlider />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
