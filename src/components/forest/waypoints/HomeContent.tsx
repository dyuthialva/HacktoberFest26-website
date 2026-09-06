'use client';

import React from 'react';
import { Sparkles, CornerDownRight } from 'lucide-react';

/**
 * HOME WAYPOINT — Hacktoberfest 2026 Hero
 *
 * Edit this file to change the Home section content that appears
 * during the forest walk. This is the first major waypoint after
 * the entrance.
 *
 * ── DATA SOURCE ──────────────────────────────────────────────
 * Placeholder data migrated from PCCoE ACM Hacktoberfest 2025
 * website: https://pccoe-acm-hacktoberfest-2025.vercel.app/
 * Replace with actual 2026 event details when available.
 * ─────────────────────────────────────────────────────────────
 */

// ── EVENT META (update these when 2026 details are confirmed) ──
const eventMeta = {
  name: 'Hacktoberfest',
  edition: '2026 EDITION',
  dates: 'October 1 – 31, 2026',
  tagline:
    "Join PCCoE ACM's celebration of open source contributions. Explore projects, learn Git & GitHub, and connect with the global developer community.",
  organizer: 'PCCoE ACM Student Chapter',
  registrationLink: 'https://unstop.com', // [PLACEHOLDER] replace with actual 2026 link
};

// ── STATS (sourced from HF 2025 global stats; update for 2026) ──
const stats = [
  { value: '4 PRs', label: 'Goal Required' },
  { value: '150k+', label: 'Participants', color: undefined },
  { value: '1 Tree', label: 'Or Digital Badge', variant: 'accent' as const },
];

export const HomeContent: React.FC = () => {
  return (
    <>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10201D]/80 border border-[#8BB2DE]/40 text-[#8BB2DE] text-xs font-semibold tracking-wider uppercase mb-3">
        <Sparkles className="w-3.5 h-3.5" />
        <span>{eventMeta.dates}</span>
      </div>

      <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#F7F7F2] tracking-tight glow-powder-blue mb-4 uppercase">
        {eventMeta.name}
        <span className="block text-2xl sm:text-3xl font-mono text-[#8BB2DE] tracking-widest mt-1">
          {eventMeta.edition}
        </span>
      </h2>

      <p className="text-sm sm:text-lg text-[#F7F7F2]/90 leading-relaxed max-w-lg mx-auto mb-6">
        {eventMeta.tagline}
      </p>

      <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-6">
        {stats.map((stat) =>
          stat.variant === 'accent' ? (
            <div
              key={stat.label}
              className="glass-panel p-3 rounded-xl border border-[#E97B77]/30 text-center"
            >
              <div className="text-xl sm:text-2xl font-bold text-[#E97B77]">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs text-[#E97B77] uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ) : (
            <div
              key={stat.label}
              className="glass-panel p-3 rounded-xl border border-[#8BB2DE]/20 text-center"
            >
              <div className="text-xl sm:text-2xl font-bold text-[#F7F7F2]">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs text-[#8BB2DE] uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          )
        )}
      </div>

      <div className="inline-flex items-center gap-2 text-xs text-[#8BB2DE] italic">
        <CornerDownRight className="w-3.5 h-3.5 animate-pulse" />
        <span>Walk deeper to discover the schedule...</span>
      </div>
    </>
  );
};
