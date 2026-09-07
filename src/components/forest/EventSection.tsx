'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Sparkles, MapPin, Users, Code2, Globe2 } from 'lucide-react';
import Parallax from './Parallax';
import Button from './Button';
import { ColorSquares, DecoTopRight, DecoBottomLeft } from './DecoElements';

export default function EventSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.involved-card', {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="event"
      ref={sectionRef}
      className="relative overflow-hidden border-b-2 border-[#10201d] bg-[#e4e5da] px-6 py-24 text-[#10201d] md:px-12 md:py-32"
    >
      {/* Parallax Stepped Pixel Accents */}
      <Parallax speed={0.35} className="pointer-events-none absolute -right-24 top-16 hidden md:block">
        <DecoTopRight className="w-52 opacity-35" />
      </Parallax>

      <Parallax speed={-0.3} className="pointer-events-none absolute -left-20 bottom-10 hidden md:block">
        <DecoBottomLeft className="w-60 opacity-35" />
      </Parallax>

      <div className="relative mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ColorSquares />
              <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#10201d]">
                Get Involved · Hacktoberfest 2026
              </p>
            </div>

            <h2 className="font-heading text-5xl font-extrabold leading-[0.94] tracking-[-0.04em] text-[#10201d] md:text-7xl lg:text-8xl">
              Bring Hacktoberfest to
              <br />
              <em className="text-[#e53927] not-italic">your city.</em>
            </h2>
          </div>

          <p className="font-sans text-base leading-relaxed text-[#34433f] md:text-lg">
            Whether you’re organizing a local gathering, exploring projects as a
            participant, or open-sourcing a machine learning model, there is a place
            for you in the forest. 300+ events are happening in-person and online
            throughout October.
          </p>
        </div>

        {/* 4 GET INVOLVED CARDS */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {/* Card 1: For Organizers */}
          <div className="involved-card flex flex-col border-2 border-[#10201d] bg-[#f7f7f2] p-8 shadow-[7px_7px_0_#671912] md:p-10">
            <span className="tag-hacktober">For Organizers</span>

            <h3 className="font-heading mt-6 text-3xl font-bold tracking-tight text-[#10201d] md:text-4xl">
              Host a Fest
            </h3>

            <p className="mt-4 font-sans text-sm leading-7 text-[#10201d]/80 md:text-base">
              Run a one-day in-person Fest for up to 12 hours in your college,
              co-working space, or tech hub. We supply event curriculum, organizer
              guides, mentor toolkits, and participant swag packs.
            </p>

            <div className="mt-8 pt-4 border-t border-[#10201d]/15 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs text-[#34433f]">
                <MapPin className="h-4 w-4 text-[#e53927]" />
                In-person local events
              </div>

              <Button variant="primary" size="sm" href="#register">
                Apply to Host →
              </Button>
            </div>
          </div>

          {/* Card 2: For Participants */}
          <div className="involved-card flex flex-col border-2 border-[#10201d] bg-[#f7f7f2] p-8 shadow-[7px_7px_0_#671912] md:p-10">
            <span className="tag-hacktober">For Participants</span>

            <h3 className="font-heading mt-6 text-3xl font-bold tracking-tight text-[#10201d] md:text-4xl">
              Find a Fest
            </h3>

            <p className="mt-4 font-sans text-sm leading-7 text-[#10201d]/80 md:text-base">
              Attend a local Fest near you or participate in our global online
              gatherings. Collaborate with fellow developers, build with open
              AI tools, and earn digital badges and physical swag.
            </p>

            <div className="mt-8 pt-4 border-t border-[#10201d]/15 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs text-[#34433f]">
                <Globe2 className="h-4 w-4 text-[#8bb2de]" />
                300+ cities worldwide
              </div>

              <Button variant="primary" size="sm" href="#register">
                Find Your Fest →
              </Button>
            </div>
          </div>

          {/* Card 3: For Maintainers */}
          <div className="involved-card flex flex-col border-2 border-[#10201d] bg-[#f7f7f2] p-8 shadow-[7px_7px_0_#671912] md:p-10">
            <span className="tag-hacktober">For Maintainers</span>

            <h3 className="font-heading mt-6 text-3xl font-bold tracking-tight text-[#10201d] md:text-4xl">
              Prep Your Project
            </h3>

            <p className="mt-4 font-sans text-sm leading-7 text-[#10201d]/80 md:text-base">
              Add the &apos;hacktoberfest&apos; topic to your repositories. Create welcoming
              issues, define good first tasks for new contributors, and mentor
              the next generation of open-source builders.
            </p>

            <div className="mt-8 pt-4 border-t border-[#10201d]/15 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs text-[#34433f]">
                <Code2 className="h-4 w-4 text-[#f5b726]" />
                GitHub & GitLab projects
              </div>

              <Button variant="secondary" onLight size="sm" href="#about">
                Project Guide →
              </Button>
            </div>
          </div>

          {/* Card 4: Global AI Sprints */}
          <div className="involved-card flex flex-col border-2 border-[#10201d] bg-[#f7f7f2] p-8 shadow-[7px_7px_0_#671912] md:p-10">
            <span className="tag-hacktober">Open AI Sprints</span>

            <h3 className="font-heading mt-6 text-3xl font-bold tracking-tight text-[#10201d] md:text-4xl">
              Agents & Weights
            </h3>

            <p className="mt-4 font-sans text-sm leading-7 text-[#10201d]/80 md:text-base">
              Dive into open-weight models, browser agents, local inference, and
              evaluations. Join hands-on hack sprints that push the boundaries of
              open software in the intelligence era.
            </p>

            <div className="mt-8 pt-4 border-t border-[#10201d]/15 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs text-[#34433f]">
                <Sparkles className="h-4 w-4 text-[#e53927]" />
                Hands-on AI challenges
              </div>

              <Button variant="secondary" onLight size="sm" href="#schedule">
                View Schedule →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}