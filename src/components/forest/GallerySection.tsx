'use client';

import { useState } from 'react';
import { ArrowUpRight, X, MapPin, Calendar, Sparkles } from 'lucide-react';
import Parallax from './Parallax';
import Button from './Button';
import { ColorSquares, DecoTopLeft, DecoBottomRight } from './DecoElements';

interface GalleryItem {
  id: number;
  title: string;
  subtitle: string;
  tag: string;
  tagColor: 'red' | 'blue' | 'gold';
  date: string;
  location: string;
  size: 'large' | 'medium' | 'small';
  image: string;
  description: string;
  objectPosition?: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: 'GITHUB WORKSHOP SPRINT',
    subtitle: 'Hands-on Git & open source contribution session',
    tag: 'GITHUB SPRINT',
    tagColor: 'red',
    date: 'OCT 2025',
    location: 'Computer Lab',
    size: 'large',
    image: '/GITHUB.jpg',
    objectPosition: 'object-center',
    description:
      'Developers and students participating in hands-on GitHub workshops, learning open source workflows, creating pull requests, and building software together.',
  },
  {
    id: 2,
    title: 'Profile Building Session',
    subtitle: 'Elevate Your Academic & Career Profile',
    tag: 'Profile Building',
    tagColor: 'blue',
    date: 'OCT 2025',
    location: 'Seminar Hall',
    size: 'medium',
    image:
      '/profile.png',
    description:
      'An interactive hands-on workshop guiding developers on optimizing GitHub profiles, showcasing open-source contributions, and crafting a standout professional digital identity.',
  },
  {
    id: 3,
    title: 'HacktoberFest Website Launch',
    subtitle: 'The official launch of our community website.',
    tag: 'Digital Platform Unveiling',
    tagColor: 'gold',
    date: 'OCT 2025',
    location: 'HOD Conference Hall',
    size: 'medium',
    image: '/WEBSITE_LAUNCH2.JPG',
    objectPosition: 'object-center',
    description:
      'The ceremonial launch event unveiling the brand new interactive platform and forest experience for Hacktoberfest 2025.',
  },
  {
    id: 4,
    title: 'Grand Valedictory & Award Ceremony',
    subtitle: 'Reflecting on the Journey, Celebrating Success',
    tag: 'Valedictory Session',
    tagColor: 'blue',
    date: ' OCT 2025',
    location: 'Seminar Hall',
    size: 'medium',
    image: '/VALEDICTORY.jpg',
    objectPosition: 'object-center',
    description:
      'Recognizing and honoring outstanding open source contributions, maintainers, and community members during the grand valedictory ceremony.',
  },
  {
    id: 5,
    title: '24-Hour Hackathon',
    subtitle: 'Brainstorm, Prototype, and Ship Real-World Solutions',
    tag: 'Hacktopia',
    tagColor: 'red',
    date: 'OCT 2025',
    location: 'Central Library',
    size: 'medium',
    image:
      '/hactopia.png',
    description:
      'A flagship coding sprint designed for creators of all skill levels to collaborate, build impactful projects, and push the boundaries of technology in a fast-paced environment',
  },
];

export default function GallerySection() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const getTagClass = (color: 'red' | 'blue' | 'gold') => {
    switch (color) {
      case 'red':
        return 'tag-hacktober-red';
      case 'blue':
        return 'tag-hacktober-blue';
      case 'gold':
        return 'tag-hacktober-gold';
      default:
        return 'tag-hacktober-red';
    }
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#f7f7f2] px-6 py-28 text-[#10201d] md:px-16"
    >
      {/* Decorative Stepped Pixels in background */}
      <Parallax speed={0.25} className="pointer-events-none absolute -left-12 -top-10 w-48 opacity-15">
        <DecoTopLeft />
      </Parallax>
      <Parallax speed={-0.2} className="pointer-events-none absolute -bottom-16 -right-16 w-64 opacity-15">
        <DecoBottomRight />
      </Parallax>

      <div className="relative mx-auto max-w-7xl">
        {/* Header Bar */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <ColorSquares />
              <div className="tag-hacktober-red font-mono text-[10px] uppercase tracking-wider">
                [ 04 // VISUAL ARCHIVE ]
              </div>
            </div>

            <h2 className="font-display max-w-3xl text-5xl font-extrabold uppercase leading-[0.9] tracking-tight md:text-7xl">
              MOMENTS FROM
              <br />
              <span className="text-[#e53927]">THE COMMONS.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-mono text-xs uppercase tracking-widest text-[#2e4742]/70 mb-2">
              // 13 YEARS OF OPEN SOURCE CULTURE
            </p>
            <p className="text-sm leading-relaxed text-[#10201d]/80">
              A curated photographic log of community fests, maintainer sprints,
              project launches, and contributors who keep the digital commons flourishing.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid auto-rows-[280px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.map((item, index) => {
            const isLarge = item.size === 'large';
            const isMedium = item.size === 'medium';

            return (
              <button
                key={item.id}
                onClick={() => setSelected(item)}
                className={`group relative flex flex-col justify-between overflow-hidden border-2 border-[#10201d] bg-[#f7f7f2] p-3 text-left shadow-[6px_6px_0_#671912] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_#671912] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#671912] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e53927] ${isLarge
                  ? 'sm:col-span-2 sm:row-span-2'
                  : isMedium
                    ? 'lg:col-span-2'
                    : ''
                  }`}
              >
                {/* Card Top Meta */}
                <div className="mb-2 flex items-center justify-between border-b-2 border-[#10201d] pb-2 font-mono text-[10px]">
                  <span className={getTagClass(item.tagColor)}>
                    {item.tag}
                  </span>
                  <span className="font-semibold text-[#10201d]/60">
                    #{String(item.id).padStart(2, '0')} // {item.date}
                  </span>
                </div>

                {/* Card Image Frame */}
                <div className="relative flex-1 overflow-hidden border-2 border-[#10201d] bg-[#10201d]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    className={`h-full w-full object-cover ${item.objectPosition || 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  />
                  {/* Subtle hover accent tint */}
                  <div className="absolute inset-0 bg-[#3d5f58]/10 transition-opacity duration-300 group-hover:opacity-0 pointer-events-none" />
                </div>

                {/* Card Caption Bar */}
                <div className="mt-3 flex items-center justify-between gap-3 pt-1">
                  <div className="overflow-hidden">
                    <h3 className="font-display truncate text-lg font-bold uppercase tracking-tight text-[#10201d] group-hover:text-[#e53927] transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-mono truncate text-[11px] text-[#10201d]/70">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#10201d] bg-[#f5b726] shadow-[2px_2px_0_#10201d] transition-all group-hover:bg-[#e53927] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Explore Full Archive / More Memories CTA - Community Vault hidden for now */}
        {/*
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-2 border-[#10201d] bg-[#f2f2eb] p-6 shadow-[6px_6px_0_#671912] md:flex-row md:p-8">
          <div className="max-w-xl">
            <div className="mb-2 flex items-center gap-2 font-mono text-xs font-bold text-[#e53927]">
              <span className="inline-block h-2 w-2 bg-[#e53927]" />
              <span>COMMUNITY VAULT // 40+ ARCHIVES PENDING</span>
            </div>
            <h3 className="font-display text-2xl font-black uppercase tracking-tight text-[#10201d] md:text-3xl">
              WANT TO EXPLORE MORE MEMORIES?
            </h3>
            <p className="mt-1 font-mono text-xs text-[#2e4742]">
              Access extended high-resolution galleries, sprint highlights, contributor logs, and valedictory moments.
            </p>
          </div>

          <div className="shrink-0">
            <Button
              variant="primary"
              size="lg"
              href="/coming-soon"
              target="_blank"
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              EXPLORE FULL ARCHIVE
            </Button>
          </div>
        </div>
        */}
      </div>

      {/* Retro OS Window Preview Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#10201d]/85 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative flex flex-col w-full max-w-4xl max-h-[90vh] border-2 border-[#10201d] bg-[#f7f7f2] shadow-[12px_12px_0_#e53927] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Retro OS Titlebar */}
            <div className="flex shrink-0 items-center justify-between border-b-2 border-[#10201d] bg-[#10201d] px-4 py-2.5 text-[#f7f7f2]">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider">
                <span className="inline-block h-2.5 w-2.5 bg-[#e53927]" />
                <span>ARCHIVE_VIEWER.EXE // {selected.tag}</span>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="flex h-6 w-6 items-center justify-center border border-[#f7f7f2] bg-[#e53927] text-white hover:bg-white hover:text-[#10201d] font-bold text-xs transition-colors"
                aria-label="Close modal"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="grid md:grid-cols-2 overflow-y-auto">
              {/* Photo Frame */}
              <div className="relative flex items-center justify-center border-b-2 border-[#10201d] md:border-b-0 md:border-r-2 bg-[#0d1816] p-4 sm:p-6 min-h-[260px] md:min-h-[380px] overflow-hidden">
                <div className="relative flex h-full max-h-[320px] md:max-h-[420px] w-full items-center justify-center overflow-hidden border-2 border-[#10201d] bg-[#08100e] shadow-[4px_4px_0_#10201d]">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="h-full max-h-[320px] md:max-h-[420px] w-full object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 md:p-8">
                <div>
                  <div className="flex items-center gap-2 mb-4 font-mono text-[10px]">
                    <span className={getTagClass(selected.tagColor)}>
                      {selected.tag}
                    </span>
                    <span className="text-[#10201d]/60">#{String(selected.id).padStart(2, '0')}</span>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-black uppercase leading-tight tracking-tight text-[#10201d]">
                    {selected.title}
                  </h3>

                  <p className="mt-4 font-mono text-xs text-[#2e4742] leading-relaxed">
                    {selected.description}
                  </p>
                </div>

                <div className="mt-6 border-t-2 border-[#10201d] pt-4 font-mono text-xs text-[#10201d]/80 space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#e53927]" />
                    <span>TIMEFRAME: {selected.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#e53927]" />
                    <span>VENUE: {selected.location}</span>
                  </div>
                  <div className="mt-4 pt-3 flex justify-end">
                    <button
                      onClick={() => setSelected(null)}
                      className="border-2 border-[#10201d] bg-[#f5b726] px-4 py-2 font-mono text-xs font-bold uppercase shadow-[3px_3px_0_#10201d] hover:bg-[#e53927] hover:text-white transition-colors"
                    >
                      [ CLOSE RECORD ]
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}