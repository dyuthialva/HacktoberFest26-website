'use client';

import React from 'react';
import { CornerDownRight } from 'lucide-react';

/**
 * SCHEDULE WAYPOINT — Hacktoberfest 2026 Timeline & Milestones
 *
 * Edit this file to change the schedule/timeline content that
 * appears during the forest walk.
 *
 * ── DATA SOURCE ──────────────────────────────────────────────
 * Migrated from PCCoE ACM Hacktoberfest 2025 event schedule.
 * The 2025 event had a Workshop series and a Hackathon (Hacktopia).
 * Replace with actual 2026 dates/events when confirmed.
 * ─────────────────────────────────────────────────────────────
 */

// ── SCHEDULE DATA ─────────────────────────────────────────────
// Update this array with real 2026 event schedule items.
const milestones = [
  {
    date: 'SEP 15 – 30',
    title: 'Pre-Event Registration & Warmup',
    desc: 'Register on Unstop. Set up your GitHub profile, star beginner-friendly repos, and join the PCCoE ACM community channels.',
    accent: 'border-[#8BB2DE]/30 text-[#8BB2DE]',
    badge: 'WARM-UP',
  },
  {
    date: 'OCT 01',
    title: 'Official Kickoff — Forest Awakens',
    desc: 'Opening ceremony at PCCoE. PR submissions open worldwide at 00:00 UTC. The sprint commences.',
    accent: 'border-[#E97B77]/40 text-[#E97B77]',
    badge: 'KICKOFF',
  },
  {
    date: 'OCT 01 – 15',
    title: 'Git & GitHub Workshop Series',
    desc: 'Hands-on sessions on Git basics, forking workflows, PR etiquette, and contributing to open source — hosted by PCCoE ACM.',
    accent: 'border-[#8BB2DE]/30 text-[#8BB2DE]',
    badge: 'WORKSHOP',
  },
  {
    date: 'OCT 16 – 31',
    title: 'Hacktopia — Internal Hackathon',
    desc: 'PCCoE\'s internal themed hackathon. Build innovative open-source projects, collaborate with peers, and showcase your work.',
    accent: 'border-[#E97B77]/40 text-[#E97B77]',
    badge: 'HACKATHON',
  },
  {
    date: 'NOV 01 – 07',
    title: 'Maintainer Validation Window',
    desc: '7-day cooldown period ensuring all PRs are properly reviewed, quality-checked, and accepted by maintainers.',
    accent: 'border-[#8BB2DE]/30 text-[#8BB2DE]',
    badge: 'REVIEW',
  },
  {
    date: 'NOV 08 ONWARD',
    title: 'Rewards & Certificate Distribution',
    desc: 'Badge issuance, Holopin digital stickers, Tree-Nation certificates, and PCCoE ACM certificates dispatched to all completers.',
    accent: 'border-[#E53927]/40 text-[#E53927]',
    badge: 'CELEBRATION',
  },
];

export const ScheduleContent: React.FC = () => {
  return (
    <>
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10201D]/80 border border-[#8BB2DE]/40 text-[#8BB2DE] text-xs font-semibold tracking-wider uppercase mb-2">
          <span>Event Schedule · 2026 Milestones</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F7F7F2] tracking-tight">
          The Trail of 2026
        </h2>
        <p className="text-xs sm:text-sm text-[#F7F7F2]/80 mt-1">
          Walk through each milestone as the trail winds past mossy boulders:
        </p>
      </div>

      <div className="space-y-2.5">
        {milestones.map((m, idx) => (
          <div
            key={idx}
            className="glass-panel p-3.5 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-[#3D5F58]/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span
                className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${m.accent}`}
              >
                {m.date}
              </span>
              <div>
                <h4 className="text-sm font-bold text-[#F7F7F2]">{m.title}</h4>
                <p className="text-xs text-[#F7F7F2]/75">{m.desc}</p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-[#8BB2DE]/80 bg-[#10201D] px-2 py-1 rounded border border-[#8BB2DE]/20 self-end sm:self-center">
              {m.badge}
            </span>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <div className="inline-flex items-center gap-2 text-xs text-[#8BB2DE] italic">
          <CornerDownRight className="w-3.5 h-3.5 animate-pulse" />
          <span>Continue along the path to learn more about the event...</span>
        </div>
      </div>
    </>
  );
};
