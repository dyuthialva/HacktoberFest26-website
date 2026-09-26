'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Sparkles,
  GitPullRequest,
  Code2,
  Trophy,
  Zap,
  Award,
  Clock,
  Calendar,
  Table as TableIcon,
  GitCommit,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import Parallax from './Parallax';
import { ColorSquares, DecoTopLeft, DecoBottomRight } from './DecoElements';
import Button from './Button';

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
      'Under the stewardship of MLH and DEV with DigitalOcean, Hacktoberfest refocuses on high-value, meaningful learning. Online and local events worldwide all about building with open source AI.',
    isHighlight: true,
  },
];

export interface TimelineEventItem {
  id: string;
  date: string;
  day: string;
  eventName: string;
  time: string;
  tag: string;
  description: string;
  icon: typeof Sparkles;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  highlight?: boolean;
}

export const TIMELINE_EVENTS: TimelineEventItem[] = [
  {
    id: 'evt-inauguration',
    date: '01/10/2026',
    day: 'Thursday',
    eventName: 'Inauguration',
    time: '12 PM to 1 PM',
    tag: 'The Beginning',
    description:
      'Grand opening ceremony and official kickoff of Hacktoberfest 2026. Global orientation, keynote addresses, and unveiling of tracks & rewards.',
    icon: Sparkles,
    accentColor: '#e53927',
    badgeBg: 'bg-[#e53927]',
    badgeText: 'text-[#f7f7f2]',
  },
  {
    id: 'evt-git-workshop',
    date: '01/10/2026',
    day: 'Thursday',
    eventName: 'Git / Github Workshop',
    time: '3 PM to 4.15 PM',
    tag: 'Hands-on Lab',
    description:
      'Comprehensive hands-on workshop covering Git version control, branching strategies, collaborative workflows, and creating high-quality Pull Requests.',
    icon: GitPullRequest,
    accentColor: '#8bb2de',
    badgeBg: 'bg-[#8bb2de]',
    badgeText: 'text-[#10201d]',
  },
  {
    id: 'evt-oss-contribution',
    date: '01/10/2026',
    day: 'Thursday',
    eventName: 'Open Source Contribution Session',
    time: '4.30 to 6 PM',
    tag: 'Live Contribution Sprint',
    description:
      'Guided open source sprint with dedicated mentors. Find tagged good-first-issues, resolve real-world bugs, and submit your verified contributions.',
    icon: Code2,
    accentColor: '#3d5f58',
    badgeBg: 'bg-[#3d5f58]',
    badgeText: 'text-[#f7f7f2]',
  },
  {
    id: 'evt-hacktopia',
    date: '4/10/2026 - 5/10/2026',
    day: 'Sunday & Monday',
    eventName: 'Hacktopia Hackathon',
    time: '9 AM(Sunday) to 9 AM(Monday)',
    tag: '24-Hour Hackathon',
    description:
      'The flagship 24-hour overnight hackathon. Build next-gen AI applications, browser agents, developer tooling, and sustainable open source solutions with 24h mentor support.',
    icon: Zap,
    accentColor: '#e53927',
    badgeBg: 'bg-[#e53927]',
    badgeText: 'text-[#f7f7f2]',
    highlight: true,
  },
  {
    id: 'evt-ipl-auction',
    date: '09/10/2026',
    day: 'Friday',
    eventName: 'IPL Auction',
    time: '9 AM to 7 PM',
    tag: 'Flagship Event',
    description:
      'High-stakes strategic IPL Auction competition. Bidding dynamics, team budget optimization, resource allocation, and analytics showdown.',
    icon: Trophy,
    accentColor: '#f5b726',
    badgeBg: 'bg-[#f5b726]',
    badgeText: 'text-[#10201d]',
  },
  {
    id: 'evt-valedictory',
    date: '12/10/2026',
    day: 'Monday',
    eventName: 'Valedictory',
    time: '11 AM to 1 PM',
    tag: 'The Conclusion',
    description:
      'Grand valedictory celebration, hackathon winner presentations, certificate distribution, contributor recognition, and closing community address.',
    icon: Award,
    accentColor: '#e97b77',
    badgeBg: 'bg-[#e97b77]',
    badgeText: 'text-[#10201d]',

  },
];

export default function ScheduleSection() {
  const [viewMode, setViewMode] = useState<'trail' | 'table'>('trail');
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
            duration: 0.75,
            ease: 'power3.out',
          });

          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [viewMode]);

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
              className={`flex flex-col border-2 border-[#10201d] p-8 ${milestone.isHighlight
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
            PART 2: DURATION (DATES AND TIMES) - TIMELINE & TABLE
            ========================================================= */}
        <div className="mt-28 border-t-2 border-[#10201d] pt-20">
          {/* HEADER & CONTROLS */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#e53927]">
                <span>➤</span>
                <span>Duration (Dates and Times):</span>
              </div>
              <h3 className="font-heading mt-3 text-4xl font-extrabold text-[#10201d] md:text-6xl">
                Event Timeline.
              </h3>
              <p className="mt-2 max-w-xl font-sans text-sm text-[#34433f] md:text-base">
                Join our curated workshops, strategic auctions, the 24-hour Hacktopia hackathon, and celebrations across October 2026.
              </p>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 self-start md:self-end">
              <button
                type="button"
                onClick={() => setViewMode('trail')}
                className={`flex items-center gap-2 border-2 border-[#10201d] px-4 py-2 font-mono text-xs font-bold uppercase transition-all cursor-pointer ${viewMode === 'trail'
                    ? 'bg-[#10201d] text-[#f7f7f2] shadow-[3px_3px_0_#e53927]'
                    : 'bg-[#f7f7f2] text-[#10201d] hover:bg-[#e4e5da] shadow-[3px_3px_0_#10201d]'
                  }`}
              >
                <GitCommit className="h-3.5 w-3.5" />
                <span>Trail View</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`flex items-center gap-2 border-2 border-[#10201d] px-4 py-2 font-mono text-xs font-bold uppercase transition-all cursor-pointer ${viewMode === 'table'
                    ? 'bg-[#10201d] text-[#f7f7f2] shadow-[3px_3px_0_#e53927]'
                    : 'bg-[#f7f7f2] text-[#10201d] hover:bg-[#e4e5da] shadow-[3px_3px_0_#10201d]'
                  }`}
              >
                <TableIcon className="h-3.5 w-3.5" />
                <span>Table View</span>
              </button>
            </div>
          </div>

          {/* =========================================================
              VIEW A: TIMELINE TRAIL (Neo-brutalist Interactive)
              ========================================================= */}
          {viewMode === 'trail' ? (
            <div className="relative">
              {/* Center vertical dashed line */}
              <div className="absolute left-[20px] top-0 h-full w-0.5 border-l-2 border-dashed border-[#10201d]/30 md:left-1/2 md:-translate-x-1/2" />

              <div className="space-y-10 md:space-y-14">
                {TIMELINE_EVENTS.map((item, index) => {
                  const Icon = item.icon;
                  const isLeft = index % 2 === 0;

                  return (
                    <div
                      key={item.id}
                      className="schedule-item relative grid items-center md:grid-cols-2"
                      style={{
                        opacity: 0,
                        transform: 'translateY(25px)',
                      }}
                    >
                      {/* Circle marker on spine */}
                      <div
                        className="absolute left-0 top-6 z-10 flex h-11 w-11 items-center justify-center border-2 border-[#10201d] text-[#10201d] shadow-[3px_3px_0_#10201d] md:left-1/2 md:-translate-x-1/2"
                        style={{ backgroundColor: item.accentColor }}
                      >
                        <Icon className="h-5 w-5 text-[#f7f7f2]" />
                      </div>

                      {/* Content Card */}
                      <div
                        className={`pl-16 md:pl-0 ${isLeft ? 'md:pr-14 md:text-right' : 'md:col-start-2 md:pl-14'
                          }`}
                      >
                        <div
                          className={`border-2 border-[#10201d] p-7 transition-all duration-200 hover:-translate-y-1 ${item.highlight
                              ? 'bg-[#f5b726]/25 shadow-[7px_7px_0_#e53927] ring-2 ring-[#e53927]'
                              : 'bg-[#f7f7f2] shadow-[6px_6px_0_#671912]'
                            } ${isLeft ? 'md:ml-auto' : ''}`}
                        >
                          {/* Date, Day & Tag Header */}
                          <div
                            className={`flex flex-wrap items-center gap-2 ${isLeft ? 'md:justify-end' : ''
                              }`}
                          >
                            {/* Date Badge */}
                            <span className="inline-flex items-center gap-1.5 border border-[#10201d] bg-[#10201d] px-2.5 py-1 font-mono text-[11px] font-bold text-[#f7f7f2]">
                              <Calendar className="h-3 w-3 text-[#f5b726]" />
                              {item.date}
                            </span>

                            {/* Day Badge */}
                            <span className="border border-[#10201d] bg-[#f7f7f2] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#10201d]">
                              {item.day}
                            </span>

                            {/* Tag */}
                            <span
                              className={`border border-[#10201d] px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${item.badgeBg} ${item.badgeText}`}
                            >
                              {item.tag}
                            </span>
                          </div>

                          {/* Event Title */}
                          <h4 className="font-heading mt-4 text-2xl font-extrabold tracking-tight text-[#10201d] md:text-3xl">
                            {item.eventName}
                          </h4>

                          {/* Time Pill */}
                          <div
                            className={`mt-2.5 inline-flex items-center gap-1.5 border border-[#10201d]/30 bg-[#e4e5da]/60 px-3 py-1 font-mono text-xs font-bold text-[#10201d] ${isLeft ? 'md:ml-auto' : ''
                              }`}
                          >
                            <Clock className="h-3.5 w-3.5 text-[#e53927]" />
                            <span>{item.time}</span>
                          </div>

                          {/* Description */}
                          <p className="mt-3 font-sans text-sm leading-relaxed text-[#34433f]">
                            {item.description}
                          </p>

                          {item.id === 'evt-hacktopia' && (
                            <div className={`mt-5 pt-3 border-t border-[#10201d]/15 flex ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => {
                                  document.getElementById('upcoming-events')?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start',
                                  });
                                }}
                              >
                                REGISTER NOW →
                              </Button>
                            </div>
                          )}

                          {item.id === 'evt-ipl-auction' && (
                            <div className={`mt-5 pt-3 border-t border-[#10201d]/15 flex ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={() => {
                                  document.getElementById('upcoming-events')?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start',
                                  });
                                }}
                              >
                                REGISTER NOW →
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* =========================================================
                VIEW B: OFFICIAL DURATION DATA TABLE (Matching image)
                ========================================================= */
            <div className="overflow-x-auto border-2 border-[#10201d] bg-[#f7f7f2] shadow-[8px_8px_0_#10201d]">
              <div className="border-b-2 border-[#10201d] bg-[#3d5f58] px-6 py-4 text-[#f7f7f2]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider">
                    <span className="text-[#f5b726]">➤</span>
                    <span>Duration (Dates and Times)</span>
                  </div>
                  <span className="font-mono text-xs opacity-80">Official Schedule · October 2026</span>
                </div>
              </div>

              <table className="w-full text-left font-sans text-sm">
                <thead>
                  <tr className="border-b-2 border-[#10201d] bg-[#e4e5da] font-mono text-xs font-bold uppercase tracking-wider text-[#10201d]">
                    <th className="border-r-2 border-[#10201d] px-6 py-4 w-[18%]">Date</th>
                    <th className="border-r-2 border-[#10201d] px-6 py-4 w-[18%]">Day</th>
                    <th className="border-r-2 border-[#10201d] px-6 py-4 w-[38%]">Event Name</th>
                    <th className="px-6 py-4 w-[26%]">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-[#10201d]/15 font-mono text-xs">
                  {TIMELINE_EVENTS.map((item, idx) => (
                    <tr
                      key={item.id}
                      className={`transition-colors hover:bg-[#8bb2de]/15 ${item.highlight ? 'bg-[#f5b726]/15 font-semibold' : idx % 2 === 0 ? 'bg-[#f7f7f2]' : 'bg-[#f2f2eb]'
                        }`}
                    >
                      {/* Date */}
                      <td className="border-r-2 border-[#10201d] px-6 py-4.5 font-bold text-[#10201d]">
                        {item.date}
                      </td>

                      {/* Day */}
                      <td className="border-r-2 border-[#10201d] px-6 py-4.5 text-[#34433f]">
                        {item.day}
                      </td>

                      {/* Event Name */}
                      <td className="border-r-2 border-[#10201d] px-6 py-4.5">
                        <div className="font-heading text-base font-bold text-[#10201d]">
                          {item.eventName}
                        </div>
                        <div className="mt-1 font-sans text-[11px] text-[#34433f]/90 leading-tight">
                          {item.description}
                        </div>
                        {item.id === 'evt-hacktopia' && (
                          <div className="mt-2.5">
                            <a
                              href="https://unstop.com/p/hacktopia-pimpri-chinchwad-college-of-engineering-pccoe-pune-1749928"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#e53927] hover:underline"
                            >
                              Register on Unstop →
                            </a>
                          </div>
                        )}
                      </td>

                      {/* Time */}
                      <td className="px-6 py-4.5 font-bold text-[#e53927]">
                        <div className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#e53927] shrink-0" />
                          <span>{item.time}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Table Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#10201d] bg-[#f7f7f2] p-5 font-mono text-xs text-[#34433f]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#3d5f58]" />
                  <span>All times are subject to standard fest local schedule guidelines.</span>
                </div>
                <Button size="sm" variant="primary" href="#register">
                  Register Now →
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
