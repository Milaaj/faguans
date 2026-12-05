import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, MotionValue } from 'motion/react';
import { PROJECTS_LIST, ProjectItem } from '../data/grihoData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { AnimatedCornerArrow } from './Icons';
import { AnimatedCounter, RollingText } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  /** Works page already has its own page title */
  hideHeader?: boolean;
}

interface StackProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

function StackProjectCard({
  project,
  index,
  total,
  progress,
  onSelectProject,
}: StackProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Entrance scroll progress as this card enters viewport before sticking
  const { scrollYProgress: cardScroll } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const enterScale = useTransform(
    cardScroll,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.94, 1]
  );
  const imageParallaxY = useTransform(
    cardScroll,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-5%', '0%']
  );

  // Each card scales down subtly as subsequent cards stack over it
  const rangeStart = index / total;
  const targetScale = prefersReducedMotion ? 1 : 1 - (total - 1 - index) * 0.035;
  const stackScale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  // Combine entrance scale and sticky stack compression smoothly
  const combinedScale = useTransform(
    [enterScale, stackScale],
    ([e, s]: number[]) => e * s
  );

  // Subtle depth scrim on underlying cards so stacked edges read cleanly
  const dimEnd = index === total - 1 ? 0 : 0.28;
  const dimOpacity = useTransform(
    progress,
    [rangeStart, Math.min(1, rangeStart + 0.35)],
    [0, dimEnd]
  );

  // Progressive sticky top offset creates the stacked edge cadence
  const stickyTopOffset = `calc(clamp(2.5rem, 6vh, 4.5rem) + ${index * 18}px)`;

  return (
    <div
      ref={cardRef}
      style={{
        top: stickyTopOffset,
        zIndex: index + 1,
      }}
      className="sticky w-full"
    >
      <motion.article
        style={{
          scale: combinedScale,
          transformOrigin: 'top center',
        }}
        className="group relative w-full h-[410px] sm:h-[500px] lg:h-[min(76vh,640px)] overflow-hidden bg-[#18181A] shadow-[0_18px_48px_rgba(20,20,22,0.18)] will-change-transform"
      >
        {/* Clicking the card image also opens the case study page smoothly */}
        <a
          href={`/works/${project.id}`}
          aria-label={`Open ${project.title} project page`}
          className="block w-full h-full text-left cursor-pointer focus-visible:outline-2 overflow-hidden"
        >
          <motion.div
            style={{ y: imageParallaxY }}
            className="w-full h-[108%] -top-[4%] relative will-change-transform"
          >
            <ArchitecturalImage
              src={project.image}
              alt={`${project.title} — ${project.subtitle}`}
              className={`w-full h-full object-cover grayscale-[18%] contrast-[1.03] ${project.imagePosition ?? 'object-center'} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]`}
            />
          </motion.div>
        </a>

        {/* Subtle bottom gradient for edge polish */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none"
        />

        {/* Scroll-driven depth scrim as newer cards stack over this card */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="absolute inset-0 bg-[#141416] pointer-events-none"
        />

        {/* Inset Bottom-Right White Project Card */}
        <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8 card-dark p-5 sm:p-7 sm:w-[340px] shadow-[0_12px_36px_rgba(0,0,0,0.16)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-lg sm:text-[20px] font-semibold text-[#1C1C1E] tracking-[-0.02em]">
              {project.title}
            </h3>
            <span className="text-sm font-medium text-[#525252] shrink-0">
              <AnimatedCounter value={`0${index + 1}`} duration={0.75} />
            </span>
          </div>
          <p className="mt-1.5 text-sm sm:text-[15px] text-[#525252]">
            {project.subtitle}
          </p>

          <div className="mt-5 sm:mt-6">
            <a
              href={`/works/${project.id}`}
              className="group/btn griho-btn-dark inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium cursor-pointer min-h-[42px]"
            >
              <RollingText text="View project" />
              <AnimatedCornerArrow className="relative z-10 w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection({ onSelectProject, hideHeader = false }: ProjectsSectionProps) {
  const stackContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section id="projects" className="w-full py-20 sm:py-24 lg:py-28 bg-[#F3F3F2]">
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Centered Header */}
        {!hideHeader && (
        <SectionHeading eyebrow='Featured Projects' title={"Recent interior fit-out projects across the UAE"} intro='A closer look at villas, offices and hospitality interiors delivered by our team in Dubai, Sharjah and Ajman.' />
        )}

        {/* Scroll-Based Sticky Card Stack (never wrap in overflow-hidden so position:sticky works) */}
        <div
          ref={stackContainerRef}
          className={`${hideHeader ? '' : 'mt-12 sm:mt-16'} flex flex-col gap-12 sm:gap-16 lg:gap-24 pb-8 sm:pb-12`}
        >
          {PROJECTS_LIST.map((project, index) => (
            <StackProjectCard
              key={project.id}
              project={project}
              index={index}
              total={PROJECTS_LIST.length}
              progress={scrollYProgress}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
