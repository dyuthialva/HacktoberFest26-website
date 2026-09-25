'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Clock, Radio } from 'lucide-react';
import Parallax from './Parallax';
import Button from './Button';
import { ColorSquares, DecoTopLeft, DecoBottomRight } from './DecoElements';
import PccoeModal from './PccoeModal';

interface EventItem {
  id: string;
  title: string;
  category: 'Flagship Track' | 'Workshop' | 'Hackathon' | string;
  date: string;
  time: string;
  location: string;
  mode: 'Online Stream' | 'In-Person' | 'Hybrid';
  host: string;
  tags: string[];
  description: string;
  featured?: boolean;
  registerUrl?: string;
}

const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Inauguration & Global Kickoff',
    category: 'The Beginning',
    date: 'OCT 01, 2026 (Thursday)',
    time: '12:00 PM - 01:00 PM',
    location: 'Main Auditorium & Global Live Stream',
    mode: 'Hybrid',
    host: 'Hacktoberfest Organizing Committee',
    tags: ['The Beginning', 'Inauguration', 'Kickoff', 'Keynote', 'October 2026'],
    description: 'Official inauguration ceremony for Hacktoberfest 2026. Welcome address, guest keynotes, rules, and overview of all upcoming events and rewards.',
    featured: true,
  },
  {
    id: 'evt-2',
    title: 'Git / Github Workshop',
    category: 'Workshop',
    date: 'OCT 01, 2026 (Thursday)',
    time: '03:00 PM - 04:15 PM',
    location: 'Interactive Dev Lab & Stream',
    mode: 'Hybrid',
    host: 'GitHub Campus Experts & Mentors',
    tags: ['Git', 'GitHub', 'Hands-on', 'Workshop'],
    description: 'Master essential Git version control, branch management, collaborative workflows, and creating high-quality, maintainer-friendly pull requests.',
    featured: true,
  },
  {
    id: 'evt-3',
    title: 'Open Source Contribution Session',
    category: 'Workshop',
    date: 'OCT 01, 2026 (Thursday)',
    time: '04:30 PM - 06:00 PM',
    location: 'Sprint Arena & Discord Hackrooms',
    mode: 'Hybrid',
    host: 'FOSS Guild & Maintainers',
    tags: ['Contribution', 'Open Source', 'Mentorship', 'PR Sprint'],
    description: 'Guided live contribution sprint. Connect with project maintainers, select beginner-friendly issues, and submit your verified pull requests.',
    featured: true,
  },
  {
    id: 'evt-5',
    title: 'Hacktopia Hackathon (24 Hours)',
    category: 'Hackathon',
    date: 'OCT 04 - 05, 2026 (Sun & Mon)',
    time: '09:00 AM (Sun) to 09:00 AM (Mon)',
    location: 'Tech Innovation Hub & Discord',
    mode: 'Hybrid',
    host: 'MLH & Hacktopia Organizing Guild',
    tags: ['Hacktopia', '24H Hackathon', 'Overnight', 'Prizes', 'AI'],
    description: 'The premier 24-hour overnight hackathon. Build innovative AI applications, browser agents, open source tools, and compete for massive prizes.',
    featured: true,
  },
  {
    id: 'evt-4',
    title: 'IPL Auction Strategy Showdown',
    category: 'Flagship Track',
    date: 'OCT 09, 2026 (Friday)',
    time: '09:00 AM - 07:00 PM',
    location: 'Central Arena, Grand Stage',
    mode: 'In-Person',
    host: 'Strategic Gaming & Analytics Club',
    tags: ['IPL Auction', 'Strategy', 'Bidding', 'Flagship'],
    description: 'Full-day simulated IPL Auction. Form your squad, bid strategically under budget constraints, and battle for the ultimate championship roster.',
    featured: true,
  },
  {
    id: 'evt-6',
    title: 'Valedictory & Awards Ceremony',
    category: 'The Conclusion',
    date: 'OCT 12, 2026 (Monday)',
    time: '11:00 AM - 01:00 PM',
    location: 'Main Auditorium & Live Broadcast',
    mode: 'Hybrid',
    host: 'Hacktoberfest Executive Committee',
    tags: ['The Conclusion', 'Valedictory', 'Awards', 'Showcase', 'Celebration'],
    description: 'Grand valedictory celebration, hackathon winner presentations, certificate distributions, tree-planting recognitions, and closing ceremonies.',
    featured: true,
  },
];

// Informative sessions — no registration button shown
const INFORMATIVE_IDS = new Set(['evt-1', 'evt-2', 'evt-3', 'evt-6']);

// Events that require the PCCOE / Non-PCCOE selection modal
const PCCOE_REGISTER_CONFIG: Record<string, { pccoeUrl: string; externalUrl: string }> = {
  'evt-4': {
    pccoeUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSck6Helrc_LKP1E2nvmr6MBAom5bGMu70aLRUjFO7xgw08SjQ/viewform',
    externalUrl:
      'https://unstop.com/p/ipl-auction-pimpri-chinchwad-college-of-engineering-pccoe-pune-1760443',
  },
  'evt-5': {
    pccoeUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSciwwv3Qu581kCcWCsgfRn-UP8vTCwGT9_4GAO0HUXQjlsZrg/viewform?usp=sharing&ouid=104935399555858047812',
    externalUrl:
      'https://unstop.com/hackathons/hacktopia-2026-pimpri-chinchwad-college-of-engineering-pccoe-pune-1749928',
  },
};

export default function UpcomingEventsSection() {
  const [registeredEventId, setRegisteredEventId] = useState<string | null>(null);
  const [modalEvt, setModalEvt] = useState<EventItem | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const informativeSessions = UPCOMING_EVENTS.filter((e) => INFORMATIVE_IDS.has(e.id));
  const competitiveEvents = UPCOMING_EVENTS.filter((e) => !INFORMATIVE_IDS.has(e.id));

  const handleRegisterEvent = (evt: EventItem) => {
    setRegisteredEventId(evt.id);
    const regSection = document.getElementById('register');
    if (regSection) {
      regSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll('.event-schedule-card');
    gsap.fromTo(
      cards,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
    );
  }, []);

  const renderCard = (evt: EventItem, showRegister: boolean) => {
    const isSelected = registeredEventId === evt.id;
    const hasPccoeModal = !!PCCOE_REGISTER_CONFIG[evt.id];

    return (
      <div
        key={evt.id}
        className={`event-schedule-card flex flex-col justify-between border-2 border-[#10201d] bg-[#f7f7f2] p-6 shadow-[6px_6px_0_#10201d] transition-all hover:-translate-y-0.5 hover:shadow-[8px_8px_0_#671912] md:p-8 ${evt.featured ? 'ring-2 ring-[#e53927]/60' : ''}`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="border border-[#10201d] bg-[#3d5f58] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f7f7f2]">
              {evt.category}
            </span>
            <span className="font-mono text-xs font-bold text-[#e53927]">{evt.date}</span>
          </div>

          <h3 className="font-heading mt-4 text-2xl font-bold tracking-tight text-[#10201d] md:text-3xl">
            {evt.title}
          </h3>

          <div className="mt-4 border-y border-[#10201d]/10 py-3 font-mono text-xs text-[#34433f]">
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#e53927] shrink-0" />
              <span>{evt.time}</span>
            </div>
          </div>

          <p className="mt-4 font-sans text-sm leading-relaxed text-[#10201d]/80">{evt.description}</p>
        </div>

        {showRegister && (
          <div className="mt-6 flex items-center justify-end border-t border-[#10201d]/15 pt-4">
            {hasPccoeModal ? (
              <Button
                variant={evt.featured ? 'primary' : 'secondary'}
                onLight
                size="sm"
                onClick={() => setModalEvt(evt)}
              >
                Register for Event &rarr;
              </Button>
            ) : (
              <Button
                variant={evt.featured ? 'primary' : 'secondary'}
                onLight
                size="sm"
                href={evt.registerUrl}
                target={evt.registerUrl ? '_blank' : undefined}
                rel={evt.registerUrl ? 'noopener noreferrer' : undefined}
                onClick={evt.registerUrl ? undefined : () => handleRegisterEvent(evt)}
              >
                {evt.registerUrl
                  ? 'Register on Unstop \u2192'
                  : isSelected
                    ? 'Event Selected \u2713'
                    : 'Register for Event \u2192'}
              </Button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      id="upcoming-events"
      ref={sectionRef}
      className="relative overflow-hidden border-b-2 border-[#10201d] bg-[#f2f2eb] px-6 py-24 text-[#10201d] md:px-12 md:py-32"
    >
      <div id="events" className="absolute -top-24 left-0" />

      <Parallax speed={0.25} className="pointer-events-none absolute -right-20 top-20 hidden md:block">
        <DecoTopLeft className="w-56 opacity-25" />
      </Parallax>
      <Parallax speed={-0.25} className="pointer-events-none absolute -left-16 bottom-20 hidden md:block">
        <DecoBottomRight className="w-56 opacity-25" />
      </Parallax>

      <div className="relative mx-auto max-w-7xl">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b-2 border-[#10201d]/15">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ColorSquares />
              <div className="tag-hacktober-red font-mono text-[10px] uppercase tracking-wider">
                [ 03 // CALENDAR &amp; GATHERINGS ]
              </div>
            </div>
            <h2 className="font-heading text-5xl font-extrabold leading-[0.92] tracking-[-0.04em] text-[#10201d] md:text-7xl lg:text-8xl">
              Upcoming
              <br />
              <span className="text-[#e53927]">Events &amp; Sessions.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="font-sans text-base leading-relaxed text-[#34433f] md:text-lg">
              Find your local city gathering, join worldwide hackathons, or connect with fellow maintainers. Over 300+ events are scheduled throughout October 2026.
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-[#2e4742]">
              <Radio className="h-3.5 w-3.5 text-[#e53927] animate-pulse" />
              <span>Live registration open for all tracks</span>
            </div>
          </div>
        </div>

        {/* INFORMATIVE SESSIONS */}
        <div className="mt-16">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#10201d]/20" />
            <h3 className="font-heading whitespace-nowrap text-2xl font-extrabold uppercase tracking-widest text-[#10201d] md:text-3xl">
              Informative Sessions
            </h3>
            <div className="h-px flex-1 bg-[#10201d]/20" />
          </div>
          <p className="mb-8 font-sans text-sm text-[#34433f] md:text-base">
            Attend these sessions to learn, get inspired, and celebrate together. No registration required &mdash; just show up!
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {informativeSessions.map((evt) => renderCard(evt, false))}
          </div>
        </div>

        {/* EVENTS */}
        <div id="register" className="mt-20 scroll-mt-28">
          <div id="events" className="scroll-mt-28" />
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#10201d]/20" />
            <h3 className="font-heading whitespace-nowrap text-2xl font-extrabold uppercase tracking-widest text-[#10201d] md:text-3xl">
              Events
            </h3>
            <div className="h-px flex-1 bg-[#10201d]/20" />
          </div>
          <p className="mb-8 font-sans text-sm text-[#34433f] md:text-base">
            Competitive events &mdash; register early to secure your place!
          </p>
          <div className={`grid gap-6 ${competitiveEvents.length === 1 ? 'max-w-2xl' : 'md:grid-cols-2'}`}>
            {competitiveEvents.map((evt) => renderCard(evt, true))}
          </div>
        </div>
      </div>

      {/* PCCOE Registration Modal */}
      {modalEvt && PCCOE_REGISTER_CONFIG[modalEvt.id] && (
        <PccoeModal
          isOpen={!!modalEvt}
          onClose={() => setModalEvt(null)}
          eventTitle={modalEvt.title}
          pccoeUrl={PCCOE_REGISTER_CONFIG[modalEvt.id].pccoeUrl}
          externalUrl={PCCOE_REGISTER_CONFIG[modalEvt.id].externalUrl}
        />
      )}
    </section>
  );
}
