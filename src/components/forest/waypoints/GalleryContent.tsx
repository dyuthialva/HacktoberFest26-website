'use client';

import React, { useState } from 'react';
import { Layers, Flame, CornerDownRight } from 'lucide-react';

/**
 * GALLERY WAYPOINT — PCCoE ACM Hacktoberfest Event Highlights
 *
 * Edit this file to change the Gallery section content that appears
 * during the forest walk. Modify the `galleryItems` array to update
 * the showcase items with actual 2026 project highlights.
 *
 * ── DATA SOURCE ──────────────────────────────────────────────
 * Placeholder gallery based on PCCoE ACM Hacktoberfest 2025.
 * The 2025 event featured:
 *   - An internal hackathon called "Hacktopia"
 *   - An "Escape Room" themed game event
 *   - Git & GitHub Workshop sessions
 *   - Open source contribution projects
 * Replace galleryItems with real 2026 project highlights.
 * ─────────────────────────────────────────────────────────────
 */

// ── GALLERY ITEMS ─────────────────────────────────────────────
// Update with real 2026 highlighted projects / achievements
const galleryItems = [
  {
    id: 1,
    title: 'Hacktopia — Internal Hackathon',
    category: 'events',
    description:
      'PCCoE ACM\'s themed internal hackathon where participants build innovative open-source projects and showcase them to the community.',
    tags: ['Hackathon', 'Open Source', 'Team Event'],
    author: 'PCCoE ACM',
  },
  {
    id: 2,
    title: 'Escape Room Challenge',
    category: 'events',
    description:
      'An exciting escape-room themed coding challenge that tests participants on Git workflows, debugging, and collaborative problem solving.',
    tags: ['Git', 'Puzzle', 'Team'],
    author: 'PCCoE ACM',
  },
  {
    id: 3,
    title: 'Git & GitHub Workshop',
    category: 'workshops',
    description:
      'Hands-on beginner-to-intermediate workshop covering Git fundamentals, branching, PR workflows, and open source contribution etiquette.',
    tags: ['Git', 'GitHub', 'Beginner Friendly'],
    author: 'PCCoE ACM',
  },
  {
    id: 4,
    title: 'Open Source Contributions',
    category: 'repos',
    description:
      'Student contributions to real open source repositories — bugfixes, documentation improvements, and new feature additions.',
    tags: ['Open Source', 'PRs', 'GitHub'],
    author: 'PCCoE ACM Students',
    stars: 50, // [PLACEHOLDER] replace with actual 2025 PR count
  },
  {
    id: 5,
    title: 'HF 2026 Digital Badge',
    category: 'badges',
    description:
      'The official Hacktoberfest 2026 digital badge awarded to all participants who complete 4 accepted pull requests during October.',
    tags: ['Holopin', 'Digital Collectible', 'Achievement'],
    author: 'Hacktoberfest Org',
  },
  {
    id: 6,
    title: 'PCCoE ACM Certificate',
    category: 'badges',
    description:
      'Exclusive PCCoE ACM participation certificate for all students who complete the Hacktoberfest challenge through the college chapter.',
    tags: ['Certificate', 'Achievement', 'PCCoE ACM'],
    author: 'PCCoE ACM Chapter',
  },
];

const filterTabs = [
  { id: 'all', label: 'All' },
  { id: 'events', label: 'Events' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'repos', label: 'Repos' },
  { id: 'badges', label: 'Badges' },
];

export const GalleryContent: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const filtered = galleryItems.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  return (
    <>
      <div className="text-center mb-5">
        <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#8BB2DE] font-semibold mb-2">
          <Layers className="w-4 h-4" />
          <span>Event Highlights</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F7F7F2] tracking-tight">
          Featured Gallery
        </h2>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center justify-center gap-2 mb-5">
        <div className="flex items-center gap-1.5 bg-[#10201D] p-1 rounded-full border border-[#8BB2DE]/20">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1 rounded-full text-[10px] font-medium transition-all ${
                filter === tab.id
                  ? 'bg-[#8BB2DE] text-[#10201D] font-bold shadow-sm'
                  : 'text-[#F7F7F2]/70 hover:text-[#F7F7F2]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="group glass-panel p-4 rounded-xl border border-[#8BB2DE]/20 hover:border-[#8BB2DE]/50 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[9px] uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-[#10201D] text-[#8BB2DE] border border-[#8BB2DE]/30">
                {item.category}
              </span>
              {item.stars && (
                <span className="flex items-center gap-1 text-[10px] text-[#E97B77] font-semibold">
                  <Flame className="w-3 h-3" />
                  {item.stars.toLocaleString()}
                </span>
              )}
            </div>
            <h3 className="text-sm font-bold text-[#F7F7F2] group-hover:text-[#8BB2DE] transition-colors mb-1.5">
              {item.title}
            </h3>
            <p className="text-[10px] text-[#F7F7F2]/75 leading-relaxed mb-3">
              {item.description}
            </p>
            <div className="flex flex-wrap gap-1">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] px-1.5 py-0.5 rounded bg-[#3D5F58]/60 text-[#F7F7F2]/80 border border-[#8BB2DE]/15"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="text-[10px] text-[#F7F7F2]/50 mt-2.5">
              By {item.author}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <div className="inline-flex items-center gap-2 text-xs text-[#8BB2DE] italic">
          <CornerDownRight className="w-3.5 h-3.5 animate-pulse" />
          <span>Keep walking to see the leaderboard...</span>
        </div>
      </div>
    </>
  );
};
