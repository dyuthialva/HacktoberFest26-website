'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  Clock3,
  GitPullRequest,
  Users,
  Code2,
  Cpu,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import Parallax from './Parallax';
import { ColorSquares, DecoTopLeft, DecoBottomRight } from './DecoElements';

const historyMilestones = [
  {
    year: '2014',
    title: 'A challenge is born.',
    description:
      'DigitalOcean launches Hacktoberfest: open four pull requests in October, earn an iconic limited-edition t-shirt.',
    isHighlight: false,
  },
  {
    year: '2015–2025',
    title: 'A generation joins open source.',
    description:
      'Thousands of developers made their first contribution and discovered the power of community! As the ecosystem grew, maintainers faced unprecedented floods of PR activity.',
    isHighlight: false,
  },
  {
    year: '2026',
    title: 'A new chapter.',
    description:
      'Under the stewardship of MLH and DEV with DigitalOcean, Hacktoberfest refocuses on high-value, meaningful learning. Online and local events (Fests) worldwide all about building with open source AI.',
    isHighlight: true,
  },
];

const schedule = [
  {
    time: '09:00 AM',
    title: 'Opening & Sanctuary Welcome',
    description:
      'Keynote broadcast from the global hub, kickoff across 300+ local Fests, and orientation into open AI tools.',
    icon: Users,
    tag: 'Global Stream',
  },
  {
    time: '10:30 AM',
    title: 'Open Source AI Workshop',
    description:
      'Hands-on session on running open weights locally, setting up API tooling, and writing skills and agent definitions.',
    icon: Code2,
    tag: 'Hands-on Lab',
  },
  {
    time: '01:00 PM',
    title: 'Collaborative Sprint & PR Lab',
    description:
      'Sprint on tagged Hacktoberfest repositories. Fix bugs, document model evaluations, and pair program with mentors.',
    icon: GitPullRequest,
    tag: 'Contribution Sprint',
  },
  {
    time: '04:00 PM',
    title: 'Agent Demos & Community Showcase',
    description:
      'Live demos of community-built tools, autonomous browser helpers, and creative open-source models.',
    icon: Cpu,
    tag: 'Live Showcase',
  },
  {
    time: '05:30 PM',
    title: 'Celebration & Tree Planting',
    description:
      'Recognizing contributors, distributing attendee swag packs, and dedicating planted trees across the globe.',
    icon: Sparkles,
    tag: 'Recognition',
  },
];

export default function ScheduleSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const items = sectionRef.current.querySelectorAll('.schedule-item');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          gsap.to(entry.target, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          });

          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="schedule"
      ref={sectionRef}
      className="relative overflow-hidden border-b-2 border-[#10201d] bg-[#f2f2eb] px-6 py-24 text-[#10201d] md:px-12 md:py-32"
    >
      {/* Decorative Parallax Accents */}
      <Parallax speed={0.35} className="pointer-events-none absolute -left-20 top-20 hidden md:block">
        <DecoTopLeft className="w-52 opacity-35" />
      </Parallax>
      <Parallax speed={-0.3} className="pointer-events-none absolute -right-20 bottom-20 hidden md:block">
        <DecoBottomRight className="w-64 opacity-35" />
      </Parallax>

      <div className="relative mx-auto max-w-7xl">
        {/* =========================================================
            PART 1: THE STORY SO FAR (HISTORY MILESTONES)
            ========================================================= */}
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ColorSquares />
              <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#10201d]">
                The Story So Far · 2014 – 2026
              </p>
            </div>

            <h2 className="font-heading text-5xl font-extrabold leading-[0.94] tracking-[-0.04em] text-[#10201d] md:text-7xl lg:text-8xl">
              From four PRs to
              <br />
              <em className="text-[#e53927] not-italic">300+ events.</em>
            </h2>
          </div>

          <p className="font-sans text-base leading-relaxed text-[#34433f] md:text-lg">
            What began as a simple pull-request challenge has grown into one of
            the largest developer traditions in the world. Here’s how we got here
            and where we go next in the AI era.
          </p>
        </div>

        {/* 3 MILESTONE CARDS */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {historyMilestones.map((milestone) => (
            <article
              key={milestone.year}
              className={`flex flex-col border-2 border-[#10201d] p-8 ${
                milestone.isHighlight
                  ? 'bg-[#f5b726] text-[#10201d] shadow-[7px_7px_0_#8a5d13]'
                  : 'bg-[#f7f7f2] text-[#10201d] shadow-[7px_7px_0_#671912]'
              }`}
            >
              <span className="font-heading text-4xl font-extrabold tracking-tight md:text-5xl">
                {milestone.year}
              </span>

              <h3 className="font-heading mt-5 text-2xl font-bold tracking-tight">
                {milestone.title}
              </h3>

              <p className="mt-3 font-sans text-sm leading-6 text-inherit opacity-90">
                {milestone.description}
              </p>
            </article>
          ))}
        </div>

        {/* =========================================================
            PART 2: ROOTS EVENT SCHEDULE
            ========================================================= */}
        <div className="mt-28 border-t-2 border-[#10201d] pt-20">
          <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end mb-16">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#e53927]">
                Roots · Fest Day Agenda
              </p>
              <h3 className="font-heading mt-3 text-4xl font-extrabold text-[#10201d] md:text-6xl">
                Follow the trail.
              </h3>
            </div>
            <p className="font-sans text-sm text-[#34433f] md:text-base">
              Every activity connects developers with real repositories, mentors,
              and AI builders. Here is what a typical official Fest schedule
              looks like.
            </p>
          </div>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-[20px] top-0 h-full w-0.5 border-l-2 border-dashed border-[#10201d]/30 md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-10 md:space-y-16">
              {schedule.map((item, index) => {
                const Icon = item.icon;
                const isLeft = index % 2 === 0;

                return (
                  <div
                    key={item.title}
                    className="schedule-item relative grid items-center md:grid-cols-2"
                    style={{
                      opacity: 0,
                      transform: 'translateY(30px)',
                    }}
                  >
                    {/* Circle marker */}
                    <div className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center border-2 border-[#10201d] bg-[#e97b77] text-[#10201d] shadow-[3px_3px_0_#671912] md:left-1/2 md:-translate-x-1/2">
                      <Icon className="h-4 w-4" />
                    </div>

                    <div
                      className={`pl-14 md:pl-0 ${
                        isLeft ? 'md:pr-16 md:text-right' : 'md:col-start-2 md:pl-16'
                      }`}
                    >
                      <div
                        className={`border-2 border-[#10201d] bg-[#f7f7f2] p-7 shadow-[6px_6px_0_#671912] transition-transform duration-200 hover:-translate-y-1 hover:translate-x-1 ${
                          isLeft ? 'md:ml-auto' : ''
                        }`}
                      >
                        <div
                          className={`flex items-center gap-3 ${
                            isLeft ? 'md:justify-end' : ''
                          }`}
                        >
                          <span className="tag-hacktober !text-[0.68rem]">
                            {item.tag}
                          </span>
                          <span className="font-mono text-xs font-bold text-[#10201d]">
                            {item.time}
                          </span>
                        </div>

                        <h4 className="font-heading mt-3 text-2xl font-bold tracking-tight text-[#10201d]">
                          {item.title}
                        </h4>

                        <p className="mt-2 font-sans text-sm leading-relaxed text-[#34433f]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}