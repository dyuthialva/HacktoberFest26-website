'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import gsap from 'gsap';
import {
  Calendar,
  MapPin,
  Globe,
  Users,
  Search,
  ArrowUpRight,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Filter,
  Tag,
  Clock,
  Radio,
} from 'lucide-react';
import Parallax from './Parallax';
import Button from './Button';
import { ColorSquares, DecoTopLeft, DecoBottomRight } from './DecoElements';

interface EventItem {
  id: string;
  title: string;
  category: 'Virtual' | 'Americas' | 'Europe' | 'Asia & Pacific' | 'AI Hackathon' | 'Flagship Track';
  date: string;
  time: string;
  location: string;
  mode: 'Online Stream' | 'In-Person' | 'Hybrid';
  host: string;
  spotsLeft: number;
  totalSpots: number;
  tags: string[];
  description: string;
  featured?: boolean;
}

const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Inauguration & Global Kickoff',
    category: 'Virtual',
    date: 'OCT 01, 2026 (Thursday)',
    time: '12:00 PM – 01:00 PM',
    location: 'Main Auditorium & Global Live Stream',
    mode: 'Hybrid',
    host: 'Hacktoberfest Organizing Committee',
    spotsLeft: 450,
    totalSpots: 1000,
    tags: ['Inauguration', 'Kickoff', 'Keynote', 'October 2026'],
    description:
      'Official inauguration ceremony for Hacktoberfest 2026. Welcome address, guest keynotes, rules, and overview of all upcoming events and rewards.',
    featured: true,
  },
  {
    id: 'evt-2',
    title: 'Git / Github Workshop',
    category: 'Virtual',
    date: 'OCT 01, 2026 (Thursday)',
    time: '03:00 PM – 04:15 PM',
    location: 'Interactive Dev Lab & Stream',
    mode: 'Hybrid',
    host: 'GitHub Campus Experts & Mentors',
    spotsLeft: 120,
    totalSpots: 300,
    tags: ['Git', 'GitHub', 'Hands-on', 'Workshop'],
    description:
      'Master essential Git version control, branch management, collaborative workflows, and creating high-quality, maintainer-friendly pull requests.',
    featured: true,
  },
  {
    id: 'evt-3',
    title: 'Open Source Contribution Session',
    category: 'Virtual',
    date: 'OCT 01, 2026 (Thursday)',
    time: '04:30 PM – 06:00 PM',
    location: 'Sprint Arena & Discord Hackrooms',
    mode: 'Hybrid',
    host: 'FOSS Guild & Maintainers',
    spotsLeft: 85,
    totalSpots: 250,
    tags: ['Contribution', 'Open Source', 'Mentorship', 'PR Sprint'],
    description:
      'Guided live contribution sprint. Connect with project maintainers, select beginner-friendly issues, and submit your verified pull requests.',
    featured: true,
  },
  {
    id: 'evt-4',
    title: 'IPL Auction Strategy Showdown',
    category: 'Flagship Track',
    date: 'OCT 09, 2026 (Friday)',
    time: '09:00 AM – 07:00 PM',
    location: 'Central Arena, Grand Stage',
    mode: 'In-Person',
    host: 'Strategic Gaming & Analytics Club',
    spotsLeft: 18,
    totalSpots: 120,
    tags: ['IPL Auction', 'Strategy', 'Bidding', 'Flagship'],
    description:
      'Full-day simulated IPL Auction. Form your squad, bid strategically under budget constraints, and battle for the ultimate championship roster.',
    featured: true,
  },
  {
    id: 'evt-5',
    title: 'Hacktopia Hackathon (24 Hours)',
    category: 'AI Hackathon',
    date: 'OCT 11 – 12, 2026 (Sun & Mon)',
    time: '09:00 AM (Sun) to 09:00 AM (Mon)',
    location: 'Tech Innovation Hub & Discord',
    mode: 'Hybrid',
    host: 'MLH & Hacktopia Organizing Guild',
    spotsLeft: 45,
    totalSpots: 500,
    tags: ['Hacktopia', '24H Hackathon', 'Overnight', 'Prizes', 'AI'],
    description:
      'The premier 24-hour overnight hackathon. Build innovative AI applications, browser agents, open source tools, and compete for massive prizes.',
    featured: true,
  },
  {
    id: 'evt-6',
    title: 'Valedictory & Awards Ceremony',
    category: 'Flagship Track',
    date: 'OCT 12, 2026 (Monday)',
    time: '11:00 AM – 01:00 PM',
    location: 'Main Auditorium & Live Broadcast',
    mode: 'Hybrid',
    host: 'Hacktoberfest Executive Committee',
    spotsLeft: 200,
    totalSpots: 800,
    tags: ['Valedictory', 'Awards', 'Showcase', 'Celebration'],
    description:
      'Grand valedictory celebration, hackathon winner presentations, certificate distributions, tree-planting recognitions, and closing ceremonies.',
    featured: true,
  },
];

export default function UpcomingEventsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [registeredEventId, setRegisteredEventId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const categories = ['All', 'Virtual', 'Flagship Track', 'AI Hackathon'];

  const filteredEvents = useMemo(() => {
    return UPCOMING_EVENTS.filter((evt) => {
      const matchesCategory = selectedCategory === 'All' || evt.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        evt.location.toLowerCase().includes(q) ||
        evt.host.toLowerCase().includes(q) ||
        evt.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleRegisterEvent = (evt: EventItem) => {
    setRegisteredEventId(evt.id);
    // Smooth scroll to register section and pre-fill or show feedback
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
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
      }
    );
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="upcoming-events"
      ref={sectionRef}
      className="relative overflow-hidden border-b-2 border-[#10201d] bg-[#f2f2eb] px-6 py-24 text-[#10201d] md:px-12 md:py-32"
    >
      {/* Target anchor alias so #events works too */}
      <div id="events" className="absolute -top-24 left-0" />

      {/* Decorative Parallax Accents */}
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
                [ 03 // CALENDAR & GATHERINGS ]
              </div>
            </div>

            <h2 className="font-heading text-5xl font-extrabold leading-[0.92] tracking-[-0.04em] text-[#10201d] md:text-7xl lg:text-8xl">
              Upcoming
              <br />
              <span className="text-[#e53927]">Events & Fests.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-sans text-base leading-relaxed text-[#34433f] md:text-lg">
              Find your local city gathering, join worldwide virtual hackathons, or
              connect with fellow maintainers. Over 300+ events are scheduled
              throughout October 2026.
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-[#2e4742]">
              <Radio className="h-3.5 w-3.5 text-[#e53927] animate-pulse" />
              <span>Live registration open for all tracks</span>
            </div>
          </div>
        </div>

        {/* SEARCH & FILTER CONTROLS */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`border-2 px-4 py-2 font-mono text-xs font-bold uppercase transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'border-[#10201d] bg-[#10201d] text-[#f7f7f2] shadow-[3px_3px_0_#e53927]'
                      : 'border-[#10201d] bg-[#f7f7f2] text-[#10201d] hover:bg-[#e4e5da] shadow-[3px_3px_0_#10201d]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[280px] max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#10201d]/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city, topic, or host..."
              className="w-full border-2 border-[#10201d] bg-[#f7f7f2] py-2.5 pl-10 pr-4 font-mono text-xs text-[#10201d] placeholder-[#10201d]/40 shadow-[3px_3px_0_#10201d] focus:border-[#e53927] focus:outline-none"
            />
          </div>
        </div>

        {/* EVENTS LIST GRID */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredEvents.length === 0 ? (
            <div className="col-span-full border-2 border-dashed border-[#10201d]/30 bg-[#f7f7f2]/50 p-12 text-center">
              <p className="font-mono text-sm text-[#34433f]">
                No events found matching &ldquo;{searchQuery}&rdquo;. Try another search term or filter!
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 font-mono text-xs font-bold uppercase text-[#e53927] underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            filteredEvents.map((evt) => {
              const isSelected = registeredEventId === evt.id;
              return (
                <div
                  key={evt.id}
                  className={`event-schedule-card flex flex-col justify-between border-2 border-[#10201d] bg-[#f7f7f2] p-6 shadow-[6px_6px_0_#10201d] transition-all hover:-translate-y-0.5 hover:shadow-[8px_8px_0_#671912] md:p-8 ${
                    evt.featured ? 'ring-2 ring-[#e53927]/60' : ''
                  }`}
                >
                  <div>
                    {/* TOP BADGES */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="border border-[#10201d] bg-[#3d5f58] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f7f7f2]">
                          {evt.category}
                        </span>
                        <span
                          className={`border border-[#10201d] px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                            evt.mode === 'In-Person'
                              ? 'bg-[#8bb2de] text-[#10201d]'
                              : evt.mode === 'Hybrid'
                              ? 'bg-[#f5b726] text-[#10201d]'
                              : 'bg-[#e97b77] text-[#10201d]'
                          }`}
                        >
                          {evt.mode}
                        </span>
                      </div>

                      <span className="font-mono text-xs font-bold text-[#e53927]">
                        {evt.date}
                      </span>
                    </div>

                    {/* TITLE */}
                    <h3 className="font-heading mt-4 text-2xl font-bold tracking-tight text-[#10201d] md:text-3xl">
                      {evt.title}
                    </h3>

                    {/* TIME & LOCATION */}
                    <div className="mt-4 space-y-1.5 border-y border-[#10201d]/10 py-3 font-mono text-xs text-[#34433f]">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-[#e53927] shrink-0" />
                        <span>{evt.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[#3d5f58] shrink-0" />
                        <span className="truncate">{evt.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-[#8bb2de] shrink-0" />
                        <span>Hosted by {evt.host}</span>
                      </div>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="mt-4 font-sans text-sm leading-relaxed text-[#10201d]/80">
                      {evt.description}
                    </p>

                    {/* TAGS */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {evt.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-[#e4e5da] px-2 py-0.5 font-mono text-[10px] text-[#2e4742]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* BOTTOM ACTION BAR */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#10201d]/15 pt-4">
                    <div className="font-mono text-[11px] text-[#34433f]">
                      <span className="font-bold text-[#10201d]">{evt.spotsLeft}</span> spots remaining
                    </div>

                    <Button
                      variant={evt.featured ? 'primary' : 'secondary'}
                      onLight
                      size="sm"
                      onClick={() => handleRegisterEvent(evt)}
                    >
                      {isSelected ? 'Spot Selected ✓' : 'Register for Event →'}
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* HOST A FEST CALLOUT BANNER */}
        <div className="mt-14 border-2 border-[#10201d] bg-[#3d5f58] p-8 text-[#f7f7f2] shadow-[7px_7px_0_#10201d] md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#8bb2de]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Bring the Fest to your region</span>
              </div>
              <h3 className="font-heading mt-2 text-3xl font-extrabold tracking-tight md:text-4xl text-[#f7f7f2]">
                Don&apos;t see your city on the list?
              </h3>
              <p className="mt-2 max-w-xl font-sans text-sm text-[#f7f7f2]/85 md:text-base">
                You can organize an official Hacktoberfest Fest in your college, co-working space, or meetup. We supply the complete curriculum, organizer badges, and participant swag box.
              </p>
            </div>

            <div className="shrink-0">
              <Button variant="gold" size="md" href="#register">
                Apply to Host a Fest →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
