'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

type ForestStopProps = {
  number: string;
  label: string;
  title: string;
  description: string;
  side?: 'left' | 'right';
};

export default function ForestStop({
  number,
  label,
  title,
  description,
  side = 'left',
}: ForestStopProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || !contentRef.current) {
      return;
    }

    const element = containerRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.to(contentRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
          });

          observer.unobserve(element);
        }
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[80vh] items-center px-6 md:px-16"
    >
      {/* Vertical connection line */}

      <div
        className="
          absolute
          left-1/2
          top-0
          h-full
          w-px
          -translate-x-1/2
          bg-[#D9E4D4]/20
        "
      />

      {/* Central marker */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          z-20
          h-4
          w-4
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#D9E4D4]
        "
        style={{
          boxShadow:
            '0 0 25px rgba(217,228,212,0.65)',
        }}
      />

      {/* Content */}

      <div
        ref={contentRef}
        className={`
          relative
          z-10
          w-full
          max-w-md
          ${side === 'left'
            ? 'mr-auto md:pr-20'
            : 'ml-auto md:pl-20'}
        `}
        style={{
          opacity: 0,
          transform: 'translateY(35px)',
        }}
      >
        {/* Number */}

        <p
          className="
            mb-3
            text-[10px]
            uppercase
            tracking-[0.35em]
            text-[#B8C8BE]
          "
        >
          {number}
        </p>

        {/* Label */}

        <p
          className="
            mb-4
            text-xs
            font-medium
            uppercase
            tracking-[0.28em]
            text-[#D9E4D4]
          "
        >
          {label}
        </p>

        {/* Title */}

        <h2
          className="
            text-4xl
            font-semibold
            tracking-tight
            text-[#F4F1E8]
            md:text-6xl
          "
        >
          {title}
        </h2>

        {/* Description */}

        <p
          className="
            mt-6
            max-w-sm
            text-sm
            leading-7
            text-[#E9E5D8]/70
            md:text-base
          "
        >
          {description}
        </p>

        {/* Small indicator */}

        <div className="mt-8 flex items-center gap-3">
          <span className="h-px w-10 bg-[#D9E4D4]/40" />

          <span
            className="
              text-[9px]
              uppercase
              tracking-[0.25em]
              text-[#D9E4D4]/60
            "
          >
            Discover
          </span>
        </div>
      </div>
    </div>
  );
}