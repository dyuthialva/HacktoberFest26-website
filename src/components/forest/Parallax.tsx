'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type ParallaxProps = {
  children: React.ReactNode;
  /**
   * Relative vertical drift. Positive = drifts down, Negative = drifts up.
   */
  speed?: number;
  /**
   * Relative horizontal drift. Positive = drifts right, Negative = drifts left.
   */
  speedX?: number;
  /**
   * Rotation drift degrees (e.g. 5, -8).
   */
  rotate?: number;
  className?: string;
};

/**
 * Parallax
 * ------------------------------------------------------------------
 * Scoped GSAP ScrollTrigger element moving decorative elements (geometric
 * pixels, floating badges, stipple panels) with parallax depth.
 * ------------------------------------------------------------------
 */
export default function Parallax({
  children,
  speed = 0.3,
  speedX = 0,
  rotate = 0,
  className = '',
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const distanceY = 140 * speed;
    const distanceX = 80 * speedX;
    const scopeEl = el.parentElement ?? el;

    const ctx = gsap.context(() => {
      const varsFrom: gsap.TweenVars = {};
      const varsTo: gsap.TweenVars = {
        ease: 'none',
        scrollTrigger: {
          trigger: scopeEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      };

      if (speed !== 0) {
        varsFrom.y = -distanceY;
        varsTo.y = distanceY;
      }

      if (speedX !== 0) {
        varsFrom.x = -distanceX;
        varsTo.x = distanceX;
      }

      if (rotate !== 0) {
        varsFrom.rotation = -rotate;
        varsTo.rotation = rotate;
      }

      gsap.fromTo(el, varsFrom, varsTo);
    });

    return () => ctx.revert();
  }, [speed, speedX, rotate]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}