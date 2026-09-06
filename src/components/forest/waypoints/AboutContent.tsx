'use client';

import React from 'react';
import {
  ShieldCheck,
  GitPullRequest,
  Award,
  Globe,
  Users,
  CornerDownRight,
} from 'lucide-react';

/**
 * ABOUT WAYPOINT — About PCCoE ACM Hacktoberfest
 *
 * Edit this file to change the About section content that appears
 * during the forest walk. Contains key pillars and event description.
 *
 * ── DATA SOURCE ──────────────────────────────────────────────
 * Migrated from PCCoE ACM Hacktoberfest 2025.
 * Meta description: "Join PCCoE ACM's celebration of open source
 * contributions. Explore projects, learn Git & GitHub, and connect
 * with the global developer community."
 * Replace with actual 2026 details when confirmed.
 * ─────────────────────────────────────────────────────────────
 */

// ── ABOUT PILLARS ─────────────────────────────────────────────
const pillars = [
  {
    icon: GitPullRequest,
    title: '4 Valid Pull Requests',
    description:
      'Submit 4 pull/merge requests between October 1 and 31 in any registered open source repository on GitHub or GitLab to complete the challenge.',
    accentBorder: 'border-[#8BB2DE]/20 hover:border-[#8BB2DE]/50',
    iconColor: 'text-[#8BB2DE]',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Over Quantity',
    description:
      'Spam, typo fixes, or low-effort submissions are flagged by maintainers. Focus on genuine bugfixes, features, docs, or meaningful improvements.',
    accentBorder: 'border-[#E97B77]/25 hover:border-[#E97B77]/50',
    iconColor: 'text-[#E97B77]',
  },
  {
    icon: Users,
    title: 'PCCoE ACM Community',
    description:
      'Organised by the PCCoE ACM Student Chapter. Get mentored, join workshops, collaborate on Hacktopia — the internal themed hackathon — and grow together.',
    accentBorder: 'border-[#8BB2DE]/20 hover:border-[#8BB2DE]/50',
    iconColor: 'text-[#8BB2DE]',
  },
  {
    icon: Award,
    title: 'Earn Real Rewards',
    description:
      'Completers receive a Hacktoberfest digital badge, Holopin stickers, a Tree-Nation certificate, and a PCCoE ACM participation certificate.',
    accentBorder: 'border-[#8BB2DE]/20 hover:border-[#8BB2DE]/50',
    iconColor: 'text-[#8BB2DE]',
  },
  {
    icon: Globe,
    title: 'Global + Local Impact',
    description:
      'Contribute to the global open source movement while building local connections at PCCoE. Welcoming developers of all skill levels — from first commit to seasoned contributor.',
    accentBorder: 'border-[#8BB2DE]/20 hover:border-[#8BB2DE]/50',
    iconColor: 'text-[#8BB2DE]',
  },
];

export const AboutContent: React.FC = () => {
  return (
    <>
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10201D]/80 border border-[#E97B77]/40 text-[#E97B77] text-xs font-semibold tracking-wider uppercase mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>About · PCCoE ACM Hacktoberfest</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F7F7F2] tracking-tight">
          The Pillars of Contribution
        </h2>
        <p className="text-xs sm:text-sm text-[#F7F7F2]/80 mt-1">
          Embedded deep within the secluded woods are timeless principles of open source:
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className={`glass-panel p-4 rounded-xl border ${pillar.accentBorder} transition-all`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={`w-8 h-8 rounded-lg bg-[#3D5F58]/60 flex items-center justify-center ${pillar.iconColor}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#F7F7F2]">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-xs text-[#F7F7F2]/75 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-5">
        <div className="inline-flex items-center gap-2 text-xs text-[#8BB2DE] italic">
          <CornerDownRight className="w-3.5 h-3.5 animate-pulse" />
          <span>Venture further to explore the project gallery...</span>
        </div>
      </div>
    </>
  );
};
