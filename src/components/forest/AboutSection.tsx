'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Parallax from './Parallax';
import { ColorSquares, DecoTopRight, DecoBottomLeft } from './DecoElements';
import { Cpu, Users, GitBranch, Sparkles } from 'lucide-react';

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.mission-reveal', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen overflow-hidden border-b-2 border-[#10201d] bg-[#2e4742] px-6 py-24 text-[#f7f7f2] md:px-12 md:py-32"
    >
      {/* Decorative Parallax Background Elements */}
      <Parallax speed={0.4} className="pointer-events-none absolute -right-20 top-10 hidden md:block">
        <DecoTopRight className="w-56 opacity-40" />
      </Parallax>

      <Parallax speed={-0.3} className="pointer-events-none absolute -left-20 bottom-10 hidden md:block">
        <DecoBottomLeft className="w-64 opacity-40" />
      </Parallax>

      <div ref={contentRef} className="relative z-10 mx-auto max-w-7xl">
        {/* EYEBROW & TITLE HEADER */}
        <div className="mission-reveal grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ColorSquares />
              <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#8bb2de]">
                The Mission · Hacktoberfest 2026
              </p>
            </div>

            <h2 className="font-heading text-5xl font-extrabold leading-[0.94] tracking-[-0.04em] md:text-7xl lg:text-8xl">
              Why we’re
              <br />
              <em className="text-[#f5b726] not-italic">doing this.</em>
            </h2>
          </div>

          <p className="font-sans text-base leading-relaxed text-[#f7f7f2]/85 md:text-lg">
            Hacktoberfest has always been about empowering people to build open
            software together. For years, energy was measured by pull request
            counters. But open source was never defined by numbers — it is a
            philosophy centered on transparency, collective ownership, and shared
            knowledge.
          </p>
        </div>

        {/* MISSION MANIFESTO GRID */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="mission-reveal border-2 border-[#10201d] bg-[#f7f7f2] p-8 text-[#10201d] shadow-[7px_7px_0_#671912] md:p-10">
            <span className="tag-hacktober">Open Source Shift</span>

            <h3 className="font-heading mt-5 text-2xl font-bold md:text-3xl">
              From PR Counting to Meaningful Learning
            </h3>

            <p className="mt-4 font-sans text-sm leading-7 text-[#10201d]/80 md:text-base">
              In an era where AI tools make low-effort PRs easier than ever to
              generate, maintainers face unprecedented volume and noise. This year,
              Hacktoberfest refocuses on high-value, meaningful learning: giving
              everyone the tools and knowledge to experiment and build with open
              artificial intelligence.
            </p>
          </div>

          <div className="mission-reveal border-2 border-[#10201d] bg-[#f7f7f2] p-8 text-[#10201d] shadow-[7px_7px_0_#671912] md:p-10">
            <span className="tag-hacktober">Open Innovation</span>

            <h3 className="font-heading mt-5 text-2xl font-bold md:text-3xl">
              AI Belongs to Everyone
            </h3>

            <p className="mt-4 font-sans text-sm leading-7 text-[#10201d]/80 md:text-base">
              We believe open innovation must be prioritized alongside proprietary
              tools for an ecosystem to remain healthy and resilient. Instead of
              counting PRs, you will write your first skill definitions, build
              your own open-source agent, fine-tune an open-weight model, and
              explore with fellow builders.
            </p>
          </div>
        </div>

        {/* THREE CORE PILLARS OF CONTRIBUTION */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Cpu,
              num: '01',
              title: 'Build with Open AI',
              description:
                'Experiment with open-weight models, write agent workflows, and plant new seeds of open software.',
              color: 'text-[#e53927]',
            },
            {
              icon: Users,
              num: '02',
              title: 'Host & Connect',
              description:
                'Over 300+ local Fests across the world bring developers and maintainers together under one canopy.',
              color: 'text-[#8bb2de]',
            },
            {
              icon: GitBranch,
              num: '03',
              title: 'Grow the Ecosystem',
              description:
                'Quality contributions and mentorship ensure that developer communities continue to thrive.',
              color: 'text-[#f5b726]',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="mission-reveal border-2 border-[#10201d] bg-[#3d5f58] p-7 shadow-[5px_5px_0_#10201d] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-[3px_3px_0_#10201d]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#f7f7f2]/70">
                    Step {item.num}
                  </span>
                  <Icon className={`h-5 w-5 ${item.color}`} />
                </div>

                <h4 className="font-heading mt-6 text-2xl font-bold text-[#f7f7f2]">
                  {item.title}
                </h4>

                <p className="mt-3 font-sans text-sm leading-6 text-[#f7f7f2]/75">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* HACKTOBERFEST STATS BAR */}
        <div className="mission-reveal mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { number: '300+', label: 'Local Fests Worldwide' },
            { number: '13th', label: 'Annual Tradition' },
            { number: '100k+', label: 'Global Builders' },
            { number: '∞', label: 'Open Possibilities' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border-2 border-[#10201d] bg-[#f7f7f2] p-6 text-[#10201d] shadow-[5px_5px_0_#671912]"
            >
              <p className="font-heading text-4xl font-extrabold tracking-tight md:text-5xl">
                {stat.number}
              </p>
              <p className="font-mono mt-2 text-[0.7rem] uppercase tracking-wider text-[#34433f]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}