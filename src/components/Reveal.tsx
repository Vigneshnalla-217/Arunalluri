import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

type RevealTag = 'div' | 'li' | 'section' | 'article' | 'header';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
  as?: RevealTag;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 18,
  duration = 0.48,
  className = '',
  immediate = false,
  as = 'div',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motion[as];
  const combinedClassName = className
    ? `reveal-motion-item ${className}`
    : 'reveal-motion-item';

  if (shouldReduceMotion) {
    return <MotionTag className={combinedClassName}>{children}</MotionTag>;
  }

  if (immediate) {
    return (
      <MotionTag
        className={combinedClassName}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={combinedClassName}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </MotionTag>
  );
};

interface CountUpProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const CountUp: React.FC<CountUpProps> = ({
  end,
  duration = 850,
  prefix = '',
  suffix = '',
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(end);

  useEffect(() => {
    if (shouldReduceMotion || !isInView) {
      setDisplayValue(end);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(end * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    setDisplayValue(0);
    rafId = requestAnimationFrame(step);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [duration, end, isInView, shouldReduceMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};

export const ScrollProgress: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="no-print fixed top-0 left-0 right-0 h-[2px] bg-[#B5945B] origin-left z-50 pointer-events-none"
    />
  );
};
