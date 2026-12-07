"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  end: number;
  start?: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

/** Smoothly counts up a numeric metric once when scrolled into view. */
export function CountUp({
  end,
  start = 0,
  duration = 1100,
  suffix = "",
  prefix = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(end);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          observer.disconnect();

          const t0 = performance.now();
          const range = end - start;

          const tick = (now: number) => {
            const elapsed = Math.min((now - t0) / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setValue(Math.round(start + range * eased));
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            }
          };
          setValue(start);
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, start, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
