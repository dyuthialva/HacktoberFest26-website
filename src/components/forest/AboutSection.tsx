'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Parallax from './Parallax';
import { ColorSquares, DecoTopRight, DecoBottomLeft } from './DecoElements';
import {
  Users,
  Calendar,
  Sparkles,
  GitBranch,
  Terminal,
  Globe,
  Rocket,
  Award,
  ShieldCheck,
  Heart,
  CheckCircle2,
  Check,
  ArrowRight,
  Code2,
  GitPullRequest,
  Target,
  HelpCircle,
} from 'lucide-react';
import Button from './Button';

interface Sponsor {
  name: string;
  logo: string;
  category: string;
}

const sponsors: Sponsor[] = [
  {
    name: 'ELEVATE X TURF',
    logo: '/sponsors/ELEVATE X TURF.png',
    category: 'Event Partner',
  },
  {
    name: 'LOKMAT',
    logo: '/sponsors/Lokmat.png',
    category: 'Media Partner',
  },
  {
    name: 'TFF',
    logo: '/sponsors/TFF.png',
    category: 'Dessert Partner',
  },
];



export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.mission-reveal', {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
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
        <DecoTopRight className="w-56 opacity-35" />
      </Parallax>

      <Parallax speed={-0.3} className="pointer-events-none absolute -left-20 bottom-10 hidden md:block">
        <DecoBottomLeft className="w-64 opacity-35" />
      </Parallax>

      <div ref={contentRef} className="relative z-10 mx-auto max-w-7xl">
        {/* =========================================================
            EYEBROW & TITLE HEADER (About Hacktoberfest)
            ========================================================= */}
        <div className="mission-reveal grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end pb-12 border-b-2 border-[#f7f7f2]/15">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ColorSquares />
              <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#8bb2de]">
                The Mission · Hacktoberfest 2026
              </p>
            </div>

            <h2 className="font-heading text-5xl font-extrabold leading-[0.94] tracking-[-0.04em] text-[#f7f7f2] md:text-7xl lg:text-8xl">
              About
              <br />
              <span className="text-[#f5b726]">Hacktoberfest.</span>
            </h2>
          </div>

          <div>
            <p className="font-sans text-lg leading-relaxed text-[#f7f7f2] md:text-xl font-medium">
              A month-long celebration of open source, bringing students together to{' '}
              <strong className="text-[#f5b726] font-bold">contribute, collaborate, and grow</strong>{' '}
              through technology and community.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs text-[#8bb2de]">
              <span className="inline-flex items-center gap-1.5 border border-[#8bb2de]/40 bg-[#10201d]/60 px-3 py-1">
                <Terminal className="h-3.5 w-3.5 text-[#f5b726]" />
                Open to all skill levels
              </span>
              <span className="inline-flex items-center gap-1.5 border border-[#8bb2de]/40 bg-[#10201d]/60 px-3 py-1">
                <Globe className="h-3.5 w-3.5 text-[#e97b77]" />
                Global Open Source Movement
              </span>
            </div>
          </div>
        </div>

        {/* =========================================================
            KEY STATS & HIGHLIGHT CARDS (300+ Participants & 10+ Events)
            ========================================================= */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {/* 300+ Participants Card */}
          <div className="mission-reveal border-2 border-[#10201d] bg-[#f7f7f2] p-8 text-[#10201d] shadow-[7px_7px_0_#10201d] transition-transform hover:-translate-y-1 md:p-10">
            <div className="flex items-center justify-between">
              <span className="tag-hacktober">Community Strength</span>
              <Users className="h-7 w-7 text-[#e53927]" />
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <h3 className="font-heading text-5xl font-extrabold tracking-tight text-[#10201d] md:text-6xl">
                300+
              </h3>
              <span className="font-heading text-2xl font-bold text-[#e53927]">
                Participants
              </span>
            </div>

            <p className="mt-4 font-sans text-base leading-relaxed text-[#34433f] md:text-lg">
              Students from multiple clubs and communities joining forces to explore repositories, submit pull requests, and celebrate open source collaboration.
            </p>

            <div className="mt-6 pt-4 border-t border-[#10201d]/15 flex items-center gap-2 font-mono text-xs text-[#2e4742]">
              <ShieldCheck className="h-4 w-4 text-[#3d5f58]" />
              <span>Welcoming first-time contributors &amp; experienced builders</span>
            </div>
          </div>

          {/* 10+ Events Card */}
          <div className="mission-reveal border-2 border-[#10201d] bg-[#f7f7f2] p-8 text-[#10201d] shadow-[7px_7px_0_#10201d] transition-transform hover:-translate-y-1 md:p-10">
            <div className="flex items-center justify-between">
              <span className="tag-hacktober-red">Full Month Schedule</span>
              <Sparkles className="h-7 w-7 text-[#f5b726]" />
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <h3 className="font-heading text-5xl font-extrabold tracking-tight text-[#10201d] md:text-6xl">
                10+
              </h3>
              <span className="font-heading text-2xl font-bold text-[#e53927]">
                Events
              </span>
            </div>

            <p className="mt-4 font-sans text-base leading-relaxed text-[#34433f] md:text-lg">
              Workshops, sessions, competitions, and more — packed with hands-on labs, git masterclasses, strategic auctions, and 24-hour hackathons.
            </p>

            <div className="mt-6 pt-4 border-t border-[#10201d]/15 flex items-center gap-2 font-mono text-xs text-[#2e4742]">
              <Rocket className="h-4 w-4 text-[#e53927]" />
              <span>Inauguration, Git Labs, IPL Auction &amp; Hacktopia</span>
            </div>
          </div>
        </div>

        {/* =========================================================
            PCCOE ACM CHAPTER SHOWCASE CARD
            ========================================================= */}
        <div className="mission-reveal mt-14 border-2 border-[#10201d] bg-[#f7f7f2] p-8 text-[#10201d] shadow-[8px_8px_0_#671912] md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="border border-[#10201d] bg-[#004e7c] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Organizing Chapter
                </span>
                <span className="border border-[#10201d] bg-[#0099e6] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Student Community
                </span>
              </div>

              <h3 className="font-heading text-3xl font-extrabold tracking-tight text-[#10201d] md:text-5xl">
                PCCOE ACM Chapter
              </h3>

              <p className="mt-5 font-sans text-base leading-relaxed text-[#10201d]/90 md:text-lg">
                The <strong className="font-bold text-[#004e7c]">PCCOE ACM Student Chapter</strong> fosters a culture of innovation, learning, and community engagement. We provide students with opportunities to explore <strong className="font-bold text-[#004e7c]">open source and emerging technologies</strong> through workshops, meetups, mentorship, and collaborative projects.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  'Hands-on Workshops',
                  'Open Source Culture',
                  'Mentorship & Guidance',
                  'Hackathons & Competitions',
                  'Peer-to-Peer Learning',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#10201d]/30 bg-[#e4e5da] px-3 py-1 font-mono text-xs font-bold text-[#10201d]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Logo Badge Container */}
            <div className="flex flex-col items-center justify-center border-2 border-[#10201d] bg-white p-8 text-center shadow-[5px_5px_0_#004e7c]">
              <img
                src="/pccoe-acm-logo.png"
                alt="PCCOE ACM Chapter Logo"
                className="h-44 w-44 object-contain drop-shadow-sm transition-transform hover:scale-105"
              />
              <h4 className="font-heading mt-4 text-xl font-bold text-[#004e7c]">
                Empowering Students
              </h4>
              <p className="font-mono text-xs text-[#34433f] mt-1">
                PCCOE ACM Student Chapter
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================
            SPONSORED BY
            ========================================================= */}
        <div className="mission-reveal mt-12">
          <h3 className="font-heading text-2xl font-extrabold tracking-tight text-[#f7f7f2] md:text-3xl">
            Sponsored by
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor.name}
                className="flex flex-col items-center justify-center border-2 border-[#10201d] bg-white p-6 text-center shadow-[5px_5px_0_#10201d] transition-all duration-200 hover:-translate-y-1 hover:shadow-[7px_7px_0_#10201d]"
              >
                <span className="self-stretch border-b-2 border-[#10201d] bg-[#10201d] py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#f5b726]">
                  {sponsor.category}
                </span>
                <div className="flex h-24 w-full items-center justify-center p-4">
                  <img
                    src={sponsor.logo}
                    alt={`${sponsor.name} Logo`}
                    className="max-h-full max-w-full object-contain drop-shadow-sm transition-transform hover:scale-105"
                  />
                </div>
                <h4 className="font-heading mt-1 pb-3 text-base font-bold text-[#10201d]">
                  {sponsor.name}
                </h4>
              </div>
            ))}
          </div>
        </div>


        {/* =========================================================
            GOALS SECTION
            ========================================================= */}
        <div className="mission-reveal mt-20 border-t-2 border-[#f7f7f2]/15 pt-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="font-heading text-4xl font-extrabold tracking-tight text-[#f7f7f2] md:text-5xl">
              Goals
            </h3>
            <p className="font-mono text-xs uppercase tracking-widest text-[#8bb2de] mt-2">
              // Core Objectives for Hacktoberfest 2026
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { text: 'Contribute to open source projects', icon: GitPullRequest },
              { text: 'Learn GitHub workflow', icon: GitBranch },
              { text: 'Enhance coding skills', icon: Code2 },
              { text: 'Network with global developers', icon: Globe },
            ].map((goal, idx) => {
              const Icon = goal.icon;
              return (
                <div
                  key={goal.text}
                  className="group border-2 border-[#10201d] bg-[#10201d]/85 p-6 shadow-[5px_5px_0_#f5b726] transition-all duration-200 hover:-translate-y-1 hover:bg-[#10201d]"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#f5b726] bg-[#f5b726] text-[#10201d]">
                      <Check className="h-4 w-4 stroke-[3]" />
                    </div>
                    <div>
                      <p className="font-mono text-sm font-bold leading-snug text-[#f7f7f2]">
                        {goal.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================
            WHY PARTICIPATE? SECTION
            ========================================================= */}
        <div className="mission-reveal mt-16 border-2 border-[#10201d] bg-[#10201d]/90 p-8 shadow-[8px_8px_0_#8bb2de] md:p-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="font-heading text-4xl font-extrabold tracking-tight text-[#f7f7f2] md:text-5xl">
              Why Participate?
            </h3>
            <p className="font-mono text-xs uppercase tracking-widest text-[#f5b726] mt-2">
              // What you will gain from the festival
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              'Hands-on experience contributing to real projects.',
              'Improve your Git/GitHub workflow and teamwork.',
              'Build a stronger portfolio with meaningful PRs.',
              'Network with mentors and peers across clubs.',
            ].map((reason, idx) => (
              <div
                key={reason}
                className="flex items-center gap-4 border border-[#f7f7f2]/15 bg-[#2e4742]/70 p-4 transition-all hover:border-[#8bb2de] hover:bg-[#2e4742]"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#8bb2de] bg-[#8bb2de] text-[#10201d]">
                  <Check className="h-4 w-4 stroke-[3]" />
                </div>
                <p className="font-mono text-sm font-semibold text-[#f7f7f2] md:text-base">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================
            READY TO GET INVOLVED? CALLOUT BANNER
            ========================================================= */}
        <div className="mission-reveal mt-20 border-2 border-[#10201d] bg-[#111d1a] px-6 py-14 text-center shadow-[14px_14px_0_#e97b77] sm:px-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h3 className="font-heading text-4xl font-extrabold tracking-tight text-[#f7f7f2] sm:text-5xl md:text-6xl lg:text-7xl">
              Ready to get involved?
            </h3>
            <p className="mt-4 font-mono text-sm font-medium text-[#f7f7f2]/80 sm:text-base md:text-lg">
              Start by making your first PR this October.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center">
              <Button
                variant="primary"
                size="md"
                href="https://hacktoberfest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 text-xs font-bold tracking-wider sm:text-sm"
              >
                LEARN MORE →
              </Button>
              <p className="mt-3 font-mono text-xs uppercase tracking-widest text-[#8bb2de]">
                // REDIRECTS TO HACKTOBERFEST&apos;S GLOBAL WEBSITE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

