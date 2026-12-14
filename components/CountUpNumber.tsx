'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { formatCountUpDisplay } from '@/lib/translations';

interface CountUpNumberProps {
  target: number;
  prefix?: string;
  suffix?: string;
  formatThousands?: boolean;
  duration?: number;
  className?: string;
}

export function CountUpNumber({
  target,
  prefix = '',
  suffix = '',
  formatThousands = false,
  duration = 1.15,
  className = '',
}: CountUpNumberProps) {
  const prefersReducedMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState<number>(0);
  const hasAnimatedRef = useRef(false);
  const elementRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || target <= 0) {
      return;
    }

    const el = elementRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    let controls: { stop: () => void } | null = null;

    const triggerAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      controls = animate(0, target, {
        duration,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          setAnimatedValue(Math.round(latest));
        },
        onComplete: () => {
          setAnimatedValue(target);
        },
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        triggerAnimation();
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      controls?.stop();
    };
  }, [target, duration, prefersReducedMotion]);

  const currentNumber =
    prefersReducedMotion || target <= 0 ? target : animatedValue;

  const formattedText = formatCountUpDisplay(currentNumber, {
    prefix,
    suffix,
    formatThousands,
  });

  const finalLabel = formatCountUpDisplay(target, {
    prefix,
    suffix,
    formatThousands,
  });

  return (
    <span
      ref={elementRef}
      aria-label={finalLabel}
      className={`tabular-nums ${className}`.trim()}
    >
      {formattedText}
    </span>
  );
}
