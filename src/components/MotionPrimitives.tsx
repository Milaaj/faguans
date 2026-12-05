import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArchitecturalImage } from './ArchitecturalImage';

interface RollingTextProps {
  text: string;
  className?: string;
}

/**
 * Dual-layer vertical rolling label inside buttons:
 * existing text exits upward while fresh text slides up from below.
 */
export function RollingText({ text, className = '' }: RollingTextProps) {
  return (
    <span className={`btn-roll-clip ${className}`}>
      <span className="btn-roll-primary">{text}</span>
      <span aria-hidden="true" className="btn-roll-clone">
        {text}
      </span>
    </span>
  );
}

interface AnimatedCounterProps {
  value: string | number;
  duration?: number;
  delay?: number;
  className?: string;
}

/**
 * Scroll-triggered numeric counter supporting prefixes, suffixes (%, °),
 * and zero-padded architectural numerals (01, 02, 03, 04).
 */
export function AnimatedCounter({
  value,
  duration = 1.45,
  delay = 0.08,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  const parsed = useMemo(() => {
    const raw = String(value);
    const match = raw.match(/^([^0-9]*)([0-9]+)(.*)$/);
    if (!match) {
      return { prefix: '', target: 0, padLength: 0, suffix: raw, isNumeric: false };
    }
    const [, prefix, digits, suffix] = match;
    const padLength = digits.length > 1 && digits.startsWith('0') ? digits.length : 0;
    return {
      prefix,
      target: parseInt(digits, 10),
      padLength,
      suffix,
      isNumeric: true,
    };
  }, [value]);

  const [displayNum, setDisplayNum] = useState<number>(() =>
    prefersReducedMotion ? parsed.target : 0
  );

  useEffect(() => {
    if (!parsed.isNumeric) return;
    if (prefersReducedMotion) {
      setDisplayNum(parsed.target);
      return;
    }
    if (!isInView) return;

    const controls = animate(0, parsed.target, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayNum(Math.round(latest));
      },
    });

    return () => {
      controls.stop();
    };
  }, [isInView, parsed.isNumeric, parsed.target, duration, delay, prefersReducedMotion]);

  if (!parsed.isNumeric) {
    return <span className={className}>{value}</span>;
  }

  const formattedDigits =
    parsed.padLength > 0
      ? String(displayNum).padStart(parsed.padLength, '0')
      : String(displayNum);

  return (
    <span ref={ref} className={`tabular-nums inline-block ${className}`}>
      {parsed.prefix}
      {formattedDigits}
      {parsed.suffix}
    </span>
  );
}

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  yRange?: [string, string];
  scaleRange?: [number, number];
}

/**
 * Scroll-linked parallax architectural photograph frame.
 * Must live inside a clipping parent (overflow-hidden).
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  wrapperClassName = 'absolute inset-0 w-full h-full',
  loading = 'lazy',
  fetchPriority = 'auto',
  yRange = ['-6%', '6%'],
  scaleRange = [1.08, 1.08],
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : yRange
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : scaleRange
  );

  return (
    <div ref={ref} className={`${wrapperClassName} overflow-hidden pointer-events-none`}>
      <motion.div
        style={{ y, scale }}
        className="w-full h-full will-change-transform"
      >
        <ArchitecturalImage
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          className={className}
        />
      </motion.div>
    </div>
  );
}
