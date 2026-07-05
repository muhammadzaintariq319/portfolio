import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';







export function MetricCounter({ value, label, description }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : '0');

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      if (prefersReducedMotion) setDisplayValue(value);
      return;
    }

    // Parse the numeric part from the value string
    const numericMatch = value.match(/(\d+)/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const targetNum = parseInt(numericMatch[1], 10);
    const prefix = value.substring(0, value.indexOf(numericMatch[1]));
    const suffix = value.substring(value.indexOf(numericMatch[1]) + numericMatch[1].length);

    const duration = 1500; // ms
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentNum = Math.round(easedProgress * targetNum);
      setDisplayValue(`${prefix}${currentNum}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value, prefersReducedMotion]);

  return (
    <div ref={ref} className="text-center group">
      <div className="text-5xl md:text-6xl lg:text-[5rem] font-display font-black text-[var(--color-text-primary)] tracking-tight leading-none">
        {displayValue}
      </div>
      <div className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-text-secondary)] mt-6">
        {label}
      </div>
      <div className="w-8 h-[2px] bg-[#B07255] mx-auto mt-4"></div>
    </div>);

}