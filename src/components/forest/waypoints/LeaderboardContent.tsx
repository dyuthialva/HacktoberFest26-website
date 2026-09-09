'use client';

import React, { useState } from 'react';
import { Award, Search, CornerDownRight } from 'lucide-react';

/**
 * LEADERBOARD WAYPOINT — PCCoE ACM Hacktoberfest Rankings
 *
 * Edit this file to change the Leaderboard section content.
 * Modify the `leaderboardData` array to update with real rankings.
 *
 * ── DATA SOURCE ──────────────────────────────────────────────
 * Placeholder rankings based on PCCoE ACM Hacktoberfest 2025.
 * The actual participant leaderboard was tracked on Unstop.
 * Replace these entries with real 2025 or 2026 participant data.
 *
 * IMPORTANT: These are PLACEHOLDER entries — replace with real
 * GitHub usernames and PR counts from the actual event.
 * ─────────────────────────────────────────────────────────────
 */

// ── LEADERBOARD DATA ──────────────────────────────────────────
// [PLACEHOLDER] Replace with actual participant data from the event
const leaderboardData = [
  {
    rank: 1,
    name: '[PLACEHOLDER_USER_1]',
    prs: 12,
    branch: '🌿 PCCoE ACM',
    tier: 'Champion',
    repo: '[repo/placeholder]',
  },
  {
    rank: 2,
    name: '[PLACEHOLDER_USER_2]',
    prs: 10,
    branch: '🌿 PCCoE ACM',
    tier: 'Champion',
    repo: '[repo/placeholder]',
  },
  {
    rank: 3,
    name: '[PLACEHOLDER_USER_3]',
    prs: 8,
    branch: '🌿 PCCoE ACM',
    tier: 'Contributor',
    repo: '[repo/placeholder]',
  },
  {
    rank: 4,
    name: '[PLACEHOLDER_USER_4]',
    prs: 7,
    branch: '🌿 PCCoE ACM',
    tier: 'Contributor',
    repo: '[repo/placeholder]',
  },
  {
    rank: 5,
    name: '[PLACEHOLDER_USER_5]',
    prs: 6,
    branch: '🌿 PCCoE ACM',
    tier: 'Contributor',
    repo: '[repo/placeholder]',
  },
  {
    rank: 6,
    name: '[PLACEHOLDER_USER_6]',
    prs: 5,
    branch: '🌿 PCCoE ACM',
    tier: 'Contributor',
    repo: '[repo/placeholder]',
  },
  {
    rank: 7,
    name: '[PLACEHOLDER_USER_7]',
    prs: 4,
    branch: '🌿 PCCoE ACM',
    tier: 'Contributor',
    repo: '[repo/placeholder]',
  },
  {
    rank: 8,
    name: '[PLACEHOLDER_USER_8]',
    prs: 4,
    branch: '🌿 PCCoE ACM',
    tier: 'Contributor',
    repo: '[repo/placeholder]',
  },
];

export const LeaderboardContent: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = leaderboardData.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.repo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="text-center mb-5">
        <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#E97B77] font-semibold mb-2">
          <Award className="w-4 h-4" />
          <span>PCCoE ACM Rankings</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F7F7F2] tracking-tight">
          Leaderboard
        </h2>
        <p className="text-[10px] text-[#F7F7F2]/60 mt-1 italic">
          Placeholder data — will be updated with real participant rankings
        </p>
      </div>

      {/* Search */}
      <div className="relative w-full max-w-xs mx-auto mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8BB2DE]" />
        <input
          type="text"
          placeholder="Search participant or repo..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-8 pr-4 py-2 rounded-full bg-[#10201D] border border-[#8BB2DE]/30 text-[10px] text-[#F7F7F2] placeholder-[#F7F7F2]/40 focus:outline-none focus:border-[#8BB2DE]"
        />
      </div>

      {/* Table */}
      <div className="glass-panel rounded-xl border border-[#8BB2DE]/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[10px] sm:text-xs">
            <thead>
              <tr className="border-b border-[#8BB2DE]/20 text-[#8BB2DE] uppercase tracking-wider font-semibold">
                <th className="py-2.5 px-3">#</th>
                <th className="py-2.5 px-3">Participant</th>
                <th className="py-2.5 px-3 hidden sm:table-cell">Branch</th>
                <th className="py-2.5 px-3">PRs</th>
                <th className="py-2.5 px-3 hidden sm:table-cell">Tier</th>
                <th className="py-2.5 px-3 hidden md:table-cell">Top Repo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#8BB2DE]/10 text-[#F7F7F2]">
              {filtered.map((row) => (
                <tr key={row.rank} className="hover:bg-[#10201D]/60 transition-colors">
                  <td className="py-2 px-3 font-mono font-bold text-[#8BB2DE]">
                    {row.rank}
                  </td>
                  <td className="py-2 px-3">
                    <div className="flex items-center gap-1.5 font-medium">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#3D5F58] to-[#8BB2DE] flex items-center justify-center text-[8px] font-bold text-[#10201D]">
                        {row.name.charAt(0).toUpperCase()}
                      </div>
                      <span>@{row.name}</span>
                    </div>
                  </td>
                  <td className="py-2 px-3 text-[#F7F7F2]/80 hidden sm:table-cell">
                    {row.branch}
                  </td>
                  <td className="py-2 px-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-12 bg-[#10201D] h-1.5 rounded-full overflow-hidden border border-[#8BB2DE]/20">
                        <div
                          className="bg-gradient-to-r from-[#8BB2DE] to-[#E97B77] h-full"
                          style={{ width: `${Math.min(100, (row.prs / 4) * 100)}%` }}
                        />
                      </div>
                      <span className="font-mono font-bold text-[#E97B77]">
                        {row.prs}
                      </span>
                    </div>
                  </td>
                  <td className="py-2 px-3 hidden sm:table-cell">
                    <span className="px-2 py-0.5 rounded-full bg-[#10201D] text-[#8BB2DE] border border-[#8BB2DE]/30 font-semibold text-[9px]">
                      {row.tier}
                    </span>
                  </td>
                  <td className="py-2 px-3 font-mono text-[#F7F7F2]/70 hidden md:table-cell">
                    {row.repo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center mt-5">
        <div className="inline-flex items-center gap-2 text-xs text-[#8BB2DE] italic">
          <CornerDownRight className="w-3.5 h-3.5 animate-pulse" />
          <span>Walk deeper to find ways to connect...</span>
        </div>
      </div>
    </>
  );
};
