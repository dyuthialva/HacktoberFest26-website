'use client';

import { useMemo, useState } from 'react';
import { Search, Trophy, GitPullRequest, Flame, Star, ShieldCheck, Sparkles } from 'lucide-react';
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

export default function LeaderboardSection() {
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
        {/* Header and Controls */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <ColorSquares />
              <div className="tag-hacktober-gold font-mono text-[10px] uppercase tracking-wider">
                [ 05 // COMMUNITY REGISTRY ]
              </div>
            </div>

            <h2 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl">
              THE FOREST
              <br />
              <span className="text-[#f5b726]">GROWS TOGETHER.</span>
            </h2>

            <p className="mt-6 max-w-lg font-mono text-xs uppercase tracking-widest text-[#8bb2de]">
              // 4 ACCEPTED PRS = 1 TREE PLANTED OR DIGITAL BADGE EARNED
            </p>

            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#f7f7f2]/80">
              Every approved pull request and merged changeset deepens the roots of open
              source infrastructure. Live rankings refresh during the October hacking sprint.
            </p>
          </div>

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
                  placeholder="FILTER NAME OR COUNTRY..."
                  className="w-full border-2 border-[#10201d] bg-white py-2 pl-9 pr-3 font-mono text-xs text-[#10201d] shadow-[3px_3px_0_#10201d] outline-none transition-all placeholder:text-[#10201d]/40 focus:shadow-[3px_3px_0_#8bb2de] focus:border-[#8bb2de]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Blurred Leaderboard Content with Coming Soon Overlay */}
        <div className="relative mt-14">
          {/* Blurred layer */}
          <div className="filter blur-md select-none pointer-events-none opacity-60">
            {/* Podium: Top 3 Contributors */}
            <div className="grid gap-6 md:grid-cols-3">
              {contributors.slice(0, 3).map((person, index) => {
                const isGold = index === 0;
                const isSilver = index === 1;
                const isBronze = index === 2;

                const badgeBg = isGold ? 'bg-[#f5b726]' : isSilver ? 'bg-[#8bb2de]' : 'bg-[#e97b77]';
                const shadowColor = isGold ? '#8a5d13' : isSilver ? '#10201d' : '#671912';

                return (
                  <div
                    key={person.rank}
                    className={`relative flex flex-col justify-between border-2 border-[#10201d] bg-[#f7f7f2] p-6 text-[#10201d] shadow-[7px_7px_0_${shadowColor}]`}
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
                      <tr key={person.rank}>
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
          </div>

          {/* Top of blur: Coming Soon Overlay */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center">
            <div className="border-2 border-[#10201d] bg-[#f7f7f2] px-8 py-10 shadow-[8px_8px_0_#e53927] max-w-xl w-full">
              <div className="inline-flex items-center gap-2 border border-[#10201d] bg-[#f5b726] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#10201d] shadow-[2px_2px_0_#10201d] mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Leaderboard Standings</span>
              </div>
              <h3 className="font-heading text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#10201d]">
                Coming soon
              </h3>
              <p className="mt-3 font-mono text-sm sm:text-base font-semibold text-[#e53927]">
                Participate to be on the leaderboard!
              </p>
              <p className="mt-2 font-sans text-xs text-[#34433f]/80">
                Rankings will go live once the Hacktoberfest contributions commence.
              </p>
            </div>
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
    </section>
  );
}
