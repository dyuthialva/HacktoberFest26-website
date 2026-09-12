'use client';

import { useMemo, useState, useEffect } from 'react';
import { Search, Trophy, GitPullRequest, Flame, ShieldCheck, Lock, Clock } from 'lucide-react';
import Parallax from './Parallax';
import { ColorSquares, DecoTopRight, DecoBottomLeft } from './DecoElements';

interface Contributor {
  rank: number;
  name: string;
  username: string;
  prs: number;
  country: string;
  tier: 'Gold' | 'Silver' | 'Bronze' | 'Member';
}

const contributors: Contributor[] = [
  {
    rank: 1,
    name: 'Aarav Sharma',
    username: '@aarav-dev',
    prs: 48,
    country: 'India',
    tier: 'Gold',
  },
  {
    rank: 2,
    name: 'Elena Rostova',
    username: '@elena-codes',
    prs: 41,
    country: 'Germany',
    tier: 'Silver',
  },
  {
    rank: 3,
    name: 'Lucas Silva',
    username: '@lucas-oss',
    prs: 35,
    country: 'Brazil',
    tier: 'Bronze',
  },
  {
    rank: 4,
    name: 'Hana Tanaka',
    username: '@tanaka-hana',
    prs: 29,
    country: 'Japan',
    tier: 'Member',
  },
  {
    rank: 5,
    name: 'Marcus Vance',
    username: '@vance-builds',
    prs: 26,
    country: 'United States',
    tier: 'Member',
  },
  {
    rank: 6,
    name: 'Amara Okafor',
    username: '@amara-tech',
    prs: 22,
    country: 'Nigeria',
    tier: 'Member',
  },
  {
    rank: 7,
    name: 'Sophie Dubois',
    username: '@sophie-d',
    prs: 19,
    country: 'France',
    tier: 'Member',
  },
  {
    rank: 8,
    name: 'Chen Wei',
    username: '@chen-wei',
    prs: 17,
    country: 'Singapore',
    tier: 'Member',
  },
];

function LeaderboardHeroIllustration({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 380 290"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Soft Background Glow */}
        <circle cx="190" cy="145" r="120" fill="#f5b726" fillOpacity="0.07" />

        {/* Ambient Floating Sparkles & Accents */}
        <path d="M105 75L108 83L116 86L108 89L105 97L102 89L94 86L102 83L105 75Z" fill="#8bb2de" opacity="0.85" />
        <path d="M295 110L297 115L302 117L297 119L295 124L293 119L288 117L293 115L295 110Z" fill="#f5b726" opacity="0.9" />
        <circle cx="75" cy="160" r="3" fill="#8bb2de" opacity="0.6" />
        <circle cx="315" cy="175" r="3.5" fill="#e97b77" opacity="0.6" />
        <path d="M90 115L96 105M285 90L293 82M70 130L78 130" stroke="#8bb2de" strokeWidth="2" strokeLinecap="round" opacity="0.45" />

        {/* Forest Leaves Behind Podium */}
        {/* Left Leaves */}
        <g transform="translate(60, 125) rotate(-22)">
          <path d="M0 38C-18 19 -18 -9 0 -28C18 -9 18 19 0 38Z" fill="#36544c" stroke="#10201d" strokeWidth="2.5" />
          <path d="M0 33V-23" stroke="#10201d" strokeWidth="1.5" />
        </g>

        {/* Right Leaves */}
        <g transform="translate(320, 130) rotate(22)">
          <path d="M0 38C-18 19 -18 -9 0 -28C18 -9 18 19 0 38Z" fill="#36544c" stroke="#10201d" strokeWidth="2.5" />
          <path d="M0 33V-23" stroke="#10201d" strokeWidth="1.5" />
        </g>

        {/* Podium Base Line */}
        <line x1="30" y1="240" x2="350" y2="240" stroke="#10201d" strokeWidth="4" strokeLinecap="round" opacity="0.4" />

        {/* Podium Blocks */}
        {/* Rank 2 Podium (Left) */}
        <rect x="80" y="150" width="68" height="90" rx="4" fill="#233a36" stroke="#10201d" strokeWidth="3" />
        <rect x="84" y="154" width="60" height="8" rx="2" fill="#34544b" />
        <text x="114" y="208" textAnchor="middle" fill="#8bb2de" fontFamily="monospace" fontSize="32" fontWeight="900">2</text>

        {/* Rank 3 Podium (Right) */}
        <rect x="232" y="170" width="68" height="70" rx="4" fill="#233a36" stroke="#10201d" strokeWidth="3" />
        <rect x="236" y="174" width="60" height="8" rx="2" fill="#34544b" />
        <text x="266" y="220" textAnchor="middle" fill="#e97b77" fontFamily="monospace" fontSize="32" fontWeight="900">3</text>

        {/* Rank 1 Podium (Center, Tallest) */}
        <rect x="150" y="120" width="80" height="120" rx="4" fill="#1b2e2b" stroke="#10201d" strokeWidth="3" />
        <rect x="154" y="124" width="72" height="10" rx="2" fill="#f5b726" opacity="0.9" />
        <text x="190" y="190" textAnchor="middle" fill="#f5b726" fontFamily="monospace" fontSize="42" fontWeight="900">1</text>

        {/* Trophy Cup on Center Podium */}
        <g transform="translate(155, 38)">
          {/* Trophy Base */}
          <rect x="20" y="70" width="30" height="8" rx="2" fill="#f5b726" stroke="#10201d" strokeWidth="2.5" />
          <rect x="26" y="62" width="18" height="10" fill="#d99d1a" stroke="#10201d" strokeWidth="2.5" />

          {/* Trophy Handles */}
          <path d="M12 22C3 22 1 34 12 42C18 46 22 46 22 46" stroke="#f5b726" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M58 22C67 22 69 34 58 42C52 46 48 46 48 46" stroke="#f5b726" strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* Trophy Bowl */}
          <path d="M17 16H53V38C53 48 44 56 35 56C26 56 17 48 17 38V16Z" fill="#f5b726" stroke="#10201d" strokeWidth="3" />
          {/* Trophy Rim */}
          <rect x="14" y="12" width="42" height="6" rx="3" fill="#fbd36d" stroke="#10201d" strokeWidth="2" />

          {/* Star on Trophy */}
          <path
            d="M35 24L37.5 29.5L43.5 30L39 34L40.5 40L35 37L29.5 40L31 34L26.5 30L32.5 29.5L35 24Z"
            fill="#10201d"
          />
        </g>
      </svg>
    </div>
  );
}

interface LeaderboardSectionProps {
  /**
   * Set `isEventLive` to `true` when Hacktoberfest concludes to publish live rankings.
   * Defaults to `false` to display the "Coming Soon" overlay.
   */
  isEventLive?: boolean;
}

export default function LeaderboardSection({ isEventLive = false }: LeaderboardSectionProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return contributors.filter(
      (person) =>
        person.name.toLowerCase().includes(query.toLowerCase()) ||
        person.username.toLowerCase().includes(query.toLowerCase()) ||
        person.country.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <section
      id="leaderboard"
      className="relative overflow-hidden bg-[#2e4742] px-6 py-28 text-[#f7f7f2] md:px-16"
    >
      {/* Decorative Parallax Accents */}
      <Parallax speed={0.25} className="pointer-events-none absolute -right-12 -top-10 w-56 opacity-15">
        <DecoTopRight />
      </Parallax>
      <Parallax speed={-0.2} className="pointer-events-none absolute -bottom-16 -left-16 w-64 opacity-15">
        <DecoBottomLeft />
      </Parallax>

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-16 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <ColorSquares />
              <div className="tag-hacktober-gold font-mono text-[10px] uppercase tracking-wider">
                [ 06 // LEADERBOARD ]
              </div>
            </div>

            <h2 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl lg:text-8xl">
              <span className="text-[#f5b726]">LEADERBOARD.</span>
            </h2>

            <p className="mt-6 max-w-xl font-mono text-xs uppercase tracking-widest text-[#8bb2de]">
              // RANKINGS, RECOGNITION, AND OPEN SOURCE IMPACT
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#f7f7f2]/80 md:text-base">
              Track the contributors who are making the biggest impact during Hacktoberfest.
              The leaderboard highlights participation, accepted contributions,
              and the top contributors throughout the event.
            </p>
          </div>

          {/* Right-side Trophy & Podium Vector Illustration */}
          <div className="flex justify-center lg:justify-end">
            <LeaderboardHeroIllustration className="w-full max-w-[340px]" />
          </div>
        </div>

        {/* Wrapper for Leaderboard Content + Coming Soon Overlay */}
        <div className="relative min-h-[500px]">
          {/* Underlying Leaderboard Content (Blurred & Disabled when !isEventLive) */}
          <div
            className={
              !isEventLive
                ? 'pointer-events-none select-none blur-md opacity-35 transition-all duration-300 aria-hidden="true"'
                : ''
            }
          >
            {/* Search Card */}
            <div className="border-2 border-[#10201d] bg-[#f7f7f2] p-5 text-[#10201d] shadow-[7px_7px_0_#671912]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#10201d] bg-[#f5b726] shadow-[2px_2px_0_#10201d]">
                    <Trophy className="h-5 w-5 text-[#10201d]" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold uppercase tracking-wide">
                      CONTRIBUTOR INDEX
                    </p>
                    <p className="font-mono text-[10px] text-[#10201d]/60">
                      REAL-TIME LEADERBOARD REGISTRY
                    </p>
                  </div>
                </div>

                <div className="relative w-full sm:w-60">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#10201d]/60" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={!isEventLive}
                    placeholder="FILTER NAME OR COUNTRY..."
                    className="w-full border-2 border-[#10201d] bg-white py-2 pl-9 pr-3 font-mono text-xs text-[#10201d] shadow-[3px_3px_0_#10201d] outline-none transition-all placeholder:text-[#10201d]/40 focus:shadow-[3px_3px_0_#8bb2de] focus:border-[#8bb2de]"
                  />
                </div>
              </div>
            </div>

            {/* Podium: Top 3 Contributors */}
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {contributors.slice(0, 3).map((person, index) => {
                const isGold = index === 0;
                const isSilver = index === 1;

                const badgeBg = isGold ? 'bg-[#f5b726]' : isSilver ? 'bg-[#8bb2de]' : 'bg-[#e97b77]';
                const shadowColor = isGold ? '#8a5d13' : isSilver ? '#10201d' : '#671912';

                return (
                  <div
                    key={person.rank}
                    className={`relative flex flex-col justify-between border-2 border-[#10201d] bg-[#f7f7f2] p-6 text-[#10201d] shadow-[7px_7px_0_${shadowColor}] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_${shadowColor}]`}
                  >
                    {/* Top Rank Badge */}
                    <div className="flex items-center justify-between border-b-2 border-[#10201d] pb-3">
                      <span className={`border-2 border-[#10201d] px-3 py-1 font-mono text-xs font-bold uppercase shadow-[2px_2px_0_#10201d] ${badgeBg}`}>
                        ★ RANK #{String(person.rank).padStart(2, '0')}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-xs font-bold text-[#10201d]/70">
                        <Flame className="h-4 w-4 text-[#e53927]" /> TOP TIER
                      </span>
                    </div>

                    {/* Contributor Profile */}
                    <div className="my-6">
                      <h3 className="font-display text-2xl font-black uppercase tracking-tight text-[#10201d]">
                        {person.name}
                      </h3>
                      <p className="font-mono text-xs text-[#10201d]/70">
                        {person.username}
                      </p>
                      <div className="mt-2 inline-block border border-[#10201d] bg-white px-2 py-0.5 font-mono text-[10px] uppercase">
                        {person.country}
                      </div>
                    </div>

                    {/* PR Meter & Count */}
                    <div className="border-t-2 border-[#10201d] pt-4">
                      <div className="mb-2 flex items-center justify-between font-mono text-xs">
                        <span className="text-[#10201d]/70">PR VELOCITY</span>
                        <span className="font-bold text-[#e53927]">{person.prs} PRS ACCEPTED</span>
                      </div>
                      <div className="h-4 w-full border-2 border-[#10201d] bg-white p-0.5">
                        <div
                          className={`h-full ${badgeBg}`}
                          style={{ width: `${Math.min(100, (person.prs / 50) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Full Table */}
            <div className="mt-10 overflow-hidden border-2 border-[#10201d] bg-[#f7f7f2] text-[#10201d] shadow-[9px_9px_0_#671912]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead>
                    <tr className="border-b-2 border-[#10201d] bg-[#10201d] font-mono text-xs uppercase tracking-wider text-[#f7f7f2]">
                      <th className="px-6 py-4">RANK</th>
                      <th className="px-6 py-4">CONTRIBUTOR</th>
                      <th className="px-6 py-4">TERRITORY</th>
                      <th className="px-6 py-4">PROGRESSION</th>
                      <th className="px-6 py-4 text-right">TOTAL PRS</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y-2 divide-[#10201d]/15 font-mono text-xs">
                    {filtered.map((person) => (
                      <tr
                        key={person.rank}
                        className="transition-colors hover:bg-[#f5b726]/15"
                      >
                        <td className="px-6 py-4 font-bold">
                          <span className="inline-flex h-6 w-6 items-center justify-center border border-[#10201d] bg-white text-[11px]">
                            #{person.rank}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <p className="font-display font-bold text-sm tracking-tight text-[#10201d]">
                            {person.name}
                          </p>
                          <p className="text-[11px] text-[#10201d]/60">
                            {person.username}
                          </p>
                        </td>

                        <td className="px-6 py-4">
                          <span className="border border-[#10201d] bg-white px-2 py-0.5 text-[11px]">
                            {person.country}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-3.5 w-32 border-2 border-[#10201d] bg-white p-0.5">
                              <div
                                className="h-full bg-[#e53927]"
                                style={{
                                  width: `${Math.min(100, (person.prs / 50) * 100)}%`,
                                }}
                              />
                            </div>
                            <span className="text-[10px] text-[#10201d]/60">
                              {Math.round((person.prs / 50) * 100)}%
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-right font-bold text-[#e53927]">
                          <span className="inline-flex items-center gap-1.5 border border-[#10201d] bg-white px-2.5 py-1">
                            <GitPullRequest className="h-3.5 w-3.5" />
                            {person.prs}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer Note */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 font-mono text-xs text-[#f7f7f2]/70 sm:flex-row">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#8bb2de]" />
                <span>COMMITS VERIFIED AGAINST OFFICIAL HACKTOBERFEST RULES</span>
              </div>
              <span className="uppercase tracking-widest text-[#f5b726]">
                DATA PIPELINE READY FOR GITHUB GRAPHQL API
              </span>
            </div>
          </div>

          {/* =========================================================
              COMING SOON OVERLAY LAYER (Active when !isEventLive)
          ========================================================== */}
          {!isEventLive && (
            <div className="absolute inset-0 z-20 flex items-center justify-center p-4">
              <div className="w-full max-w-xl border-4 border-[#10201d] bg-[#10201d] p-8 text-center text-[#f7f7f2] shadow-[10px_10px_0_#e53927] md:p-10">
                {/* Heading */}
                <h3 className="font-display text-4xl font-black uppercase tracking-tight text-[#f7f7f2] sm:text-5xl md:text-6xl">
                  COMING <span className="text-[#f5b726]">SOON</span>
                </h3>

                {/* Subtext */}
                <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider text-[#8bb2de] sm:text-sm">
                  Leaderboard will be live once Hacktoberfest 2026 concludes
                </p>

                {/* Motivational Line */}
                <p className="mt-5 border-t-2 border-[#f7f7f2]/15 pt-5 font-mono text-xs font-bold uppercase tracking-wider text-[#f5b726] sm:text-sm">
                  ★ Your participation can put you on the leaderboard.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
