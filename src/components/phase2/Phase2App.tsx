'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Trees,
  Compass,
  GitPullRequest,
  Award,
  Sparkles,
  Search,
  ExternalLink,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  Globe,
  Share2,
  X,
  Layers,
  Heart,
  Calendar,
  MessageSquare,
  ArrowUpRight,
  Shield,
  RotateCcw,
  Code
} from 'lucide-react';

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

interface Phase2AppProps {
  onWalkAgain: () => void;
}

export const Phase2App: React.FC<Phase2AppProps> = ({ onWalkAgain }) => {
  // Modal & Tab States
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [leaderboardTab, setLeaderboardTab] = useState<'contributors' | 'maintainers' | 'speed'>('contributors');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  
  // Registration Form State
  const [regRole, setRegRole] = useState<'contributor' | 'maintainer' | 'organization'>('contributor');
  const [githubUser, setGithubUser] = useState('');
  const [email, setEmail] = useState('');
  const [rewardChoice, setRewardChoice] = useState<'tree' | 'badge' | 'both'>('tree');
  const [isRegistered, setIsRegistered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Gallery Item Preview Modal
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<{
    id: number;
    title: string;
    category: string;
    description: string;
    tags: string[];
    author: string;
    stars?: number;
    badgeUrl?: string;
  } | null>(null);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubUser || !email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsRegistered(true);

      // Trigger celebratory confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#8BB2DE', '#E97B77', '#F7F7F2', '#3D5F58'],
      });
    }, 600);
  };

  // Mock Gallery Items
  const galleryItems = [
    {
      id: 1,
      title: 'NextForge / UI Framework',
      category: 'repos',
      description: 'Ultra-lightweight React component library engineered for high-performance spatial interfaces.',
      tags: ['TypeScript', 'Next.js', 'Tailwind'],
      author: '@openforest',
      stars: 4890,
      gradient: 'from-[#3D5F58] to-[#10201D]',
    },
    {
      id: 2,
      title: '2026 Forest Guardian Badge',
      category: 'badges',
      description: 'Limited edition holographic badge awarded to participants planting trees in the 2026 sanctuary.',
      tags: ['Holopin', 'Digital Collectible', 'Tree-Nation'],
      author: 'Hacktoberfest Org',
      gradient: 'from-[#10201D] to-[#3D5F58]',
    },
    {
      id: 3,
      title: 'RustGL Vector Engine',
      category: 'repos',
      description: 'Zero-overhead 3D spatial renderer written in WebAssembly and Rust for WebGPU.',
      tags: ['Rust', 'Wasm', 'WebGPU'],
      author: '@rustcean_dev',
      stars: 3210,
      gradient: 'from-[#3D5F58] to-[#10201D]',
    },
    {
      id: 4,
      title: 'Atmospheric Teal Forest 4K',
      category: 'art',
      description: 'Official Hacktoberfest 2026 high-resolution aesthetic wallpaper pack crafted by community artists.',
      tags: ['Artwork', '4K Wallpaper', 'Aesthetics'],
      author: '@canopy_arts',
      gradient: 'from-[#10201D] to-[#26443E]',
    },
    {
      id: 5,
      title: 'DeepGit PR Analytics Bot',
      category: 'repos',
      description: 'GitHub Action to automatically validate Hacktoberfest PR standards, anti-spam filters, and quality tags.',
      tags: ['GitHub Actions', 'Python', 'AI'],
      author: '@dev_stewards',
      stars: 1850,
      gradient: 'from-[#3D5F58] to-[#10201D]',
    },
    {
      id: 6,
      title: '2026 Grandmaster Patch',
      category: 'badges',
      description: 'Awarded to contributors with 8+ merged PRs across distinct repositories during October.',
      tags: ['Achievement', 'Special Edition'],
      author: 'Hacktoberfest Org',
      gradient: 'from-[#10201D] to-[#3D5F58]',
    },
  ];

  const filteredGallery = galleryItems.filter((item) => {
    if (galleryFilter === 'all') return true;
    return item.category === galleryFilter;
  });

  // Mock Leaderboard Data
  const leaderboardData = [
    { rank: 1, name: 'elena_vasquez', prs: 14, country: '🇪🇸 Spain', tier: 'Grandmaster', time: '18h ago', repo: 'reactjs/core' },
    { rank: 2, name: 'kenji_sato', prs: 12, country: '🇯🇵 Japan', tier: 'Grandmaster', time: '1d ago', repo: 'rust-lang/cargo' },
    { rank: 3, name: 'amara_okonkwo', prs: 9, country: '🇳🇬 Nigeria', tier: 'Champion', time: '2d ago', repo: 'tailwind/postcss' },
    { rank: 4, name: 'lucas_silva', prs: 8, country: '🇧🇷 Brazil', tier: 'Champion', time: '2d ago', repo: 'threejs/webgl' },
    { rank: 5, name: 'sophie_mueller', prs: 6, country: '🇩🇪 Germany', tier: 'Maintainer', time: '3d ago', repo: 'openforest/nextforge' },
    { rank: 6, name: 'aravind_nair', prs: 5, country: '🇮🇳 India', tier: 'Contributor', time: '3d ago', repo: 'python/cpython' },
    { rank: 7, name: 'claire_dubois', prs: 4, country: '🇫🇷 France', tier: 'Contributor', time: '4d ago', repo: 'vuejs/core' },
    { rank: 8, name: 'marcus_vance', prs: 4, country: '🇺🇸 USA', tier: 'Contributor', time: '4d ago', repo: 'denoland/deno' },
  ];

  const filteredLeaderboard = leaderboardData.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.repo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // FAQs
  const faqs = [
    {
      q: 'What counts as a valid Hacktoberfest 2026 Pull Request?',
      a: 'A pull request must be submitted between October 1 and October 31 UTC to a public repository with the `hacktoberfest` topic or labeled `hacktoberfest-accepted`. The PR must be merged, approved by a maintainer, or tagged as accepted.',
    },
    {
      q: 'How does the Tree-Nation tree planting initiative work?',
      a: 'In partnership with Tree-Nation, Hacktoberfest will plant a real tree on behalf of the first 50,000 completers who opt for the tree planting track instead of physical swag. You will receive a unique verifiable digital certificate with your tree’s exact GPS coordinates and species info.',
    },
    {
      q: 'What is the policy regarding AI-generated or spam pull requests?',
      a: 'We strictly enforce anti-spam guidelines. Uncurated AI-generated pull requests, automated typo fixes, and low-effort spam will result in a ban from Hacktoberfest 2026. Maintainers have full discretion to mark invalid PRs with the `spam` or `invalid` label.',
    },
    {
      q: 'Can maintainers participate and earn rewards?',
      a: 'Yes! Maintainers who review and merge Hacktoberfest PRs in registered repositories can register under the Maintainer track to receive exclusive maintainer badges and recognition.',
    },
  ];

  return (
    <div className="relative z-20 w-full min-h-screen bg-[#3D5F58] text-[#F7F7F2]">
      {/* --- TOP STICKY APPLICATION NAVBAR --- */}
      <nav className="sticky top-0 z-50 w-full bg-[#10201D]/85 backdrop-blur-md border-b border-[#8BB2DE]/20 px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8BB2DE] to-[#3D5F58] flex items-center justify-center text-[#10201D] shadow-md">
            <Trees className="w-5 h-5" />
          </div>
          <div>
            <div className="font-extrabold text-base tracking-wide text-[#F7F7F2] flex items-center gap-1.5">
              <span>HACKTOBERFEST</span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-[#8BB2DE]/20 text-[#8BB2DE] border border-[#8BB2DE]/40 font-mono">
                2026
              </span>
            </div>
            <div className="text-[10px] text-[#8BB2DE] uppercase tracking-wider">The Sanctuary Clearing</div>
          </div>
        </div>

        {/* Section Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#showcase" className="text-[#F7F7F2]/80 hover:text-[#8BB2DE] transition-colors">
            Showcase
          </a>
          <a href="#leaderboard" className="text-[#F7F7F2]/80 hover:text-[#8BB2DE] transition-colors">
            Leaderboard
          </a>
          <a href="#faq" className="text-[#F7F7F2]/80 hover:text-[#8BB2DE] transition-colors">
            Rules & FAQ
          </a>
          <a href="#community" className="text-[#F7F7F2]/80 hover:text-[#8BB2DE] transition-colors">
            Community
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={onWalkAgain}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-[#F7F7F2]/80 bg-[#10201D] hover:bg-[#3D5F58]/50 border border-[#8BB2DE]/30 transition-all shadow-sm"
            title="Walk through the forest again"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#8BB2DE]" />
            <span className="hidden sm:inline">Walk Forest</span>
          </button>

          <button
            onClick={() => setIsRegisterOpen(true)}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-[#E97B77] to-[#E53927] text-[#F7F7F2] hover:brightness-110 shadow-lg shadow-[#E97B77]/20 transition-all transform hover:scale-105"
          >
            <Sparkles className="w-4 h-4" />
            <span>Register Now</span>
          </button>
        </div>
      </nav>

      {/* --- HERO / CLEARING WELCOME BANNER --- */}
      <section className="relative px-6 py-14 max-w-7xl mx-auto">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#8BB2DE]/25 relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#8BB2DE]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E97B77]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10201D] border border-[#8BB2DE]/30 text-[#8BB2DE] text-xs font-semibold tracking-wider uppercase mb-4">
              <Compass className="w-3.5 h-3.5" />
              <span>Sanctuary Hub · Edition 13</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black text-[#F7F7F2] tracking-tight leading-tight mb-4">
              Where Open Source Code Meets Environmental Impact.
            </h1>
            
            <p className="text-sm sm:text-base text-[#F7F7F2]/85 leading-relaxed mb-8 max-w-2xl">
              You have completed the forest traversal. Welcome to the central hub where you can track submissions, discover curated repositories, view leaderboard standings, and register your GitHub profile.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setIsRegisterOpen(true)}
                className="px-6 py-3 rounded-full bg-[#E97B77] text-[#10201D] font-bold text-sm hover:bg-[#E97B77]/90 transition-all shadow-md flex items-center gap-2"
              >
                <span>Claim Your Contributor Passport</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="https://github.com/topics/hacktoberfest"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full bg-[#10201D] text-[#F7F7F2] font-semibold text-sm border border-[#8BB2DE]/30 hover:bg-[#3D5F58]/50 transition-all flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4 text-[#8BB2DE]" />
                <span>Explore GitHub Issues</span>
              </a>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-[#8BB2DE]/15">
            <div className="bg-[#10201D]/70 p-4 rounded-2xl border border-[#8BB2DE]/20">
              <div className="text-2xl sm:text-3xl font-black text-[#F7F7F2]">154,290</div>
              <div className="text-xs text-[#8BB2DE] uppercase tracking-wider font-semibold mt-1">Hackers Enrolled</div>
            </div>
            <div className="bg-[#10201D]/70 p-4 rounded-2xl border border-[#8BB2DE]/20">
              <div className="text-2xl sm:text-3xl font-black text-[#F7F7F2]">48,120</div>
              <div className="text-xs text-[#8BB2DE] uppercase tracking-wider font-semibold mt-1">Accepted PRs</div>
            </div>
            <div className="bg-[#10201D]/70 p-4 rounded-2xl border border-[#E97B77]/30">
              <div className="text-2xl sm:text-3xl font-black text-[#E97B77]">24,500</div>
              <div className="text-xs text-[#E97B77] uppercase tracking-wider font-semibold mt-1">Trees Planted</div>
            </div>
            <div className="bg-[#10201D]/70 p-4 rounded-2xl border border-[#8BB2DE]/20">
              <div className="text-2xl sm:text-3xl font-black text-[#F7F7F2]">142</div>
              <div className="text-xs text-[#8BB2DE] uppercase tracking-wider font-semibold mt-1">Countries Active</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 1: SHOWCASE & GALLERY --- */}
      <section id="showcase" className="px-6 py-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#8BB2DE] font-semibold mb-2">
              <Layers className="w-4 h-4" />
              <span>Ecosystem Showcase</span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#F7F7F2]">Curated Repos & Collectibles</h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 bg-[#10201D] p-1.5 rounded-full border border-[#8BB2DE]/20 overflow-x-auto">
            {[
              { id: 'all', label: 'All Artifacts' },
              { id: 'repos', label: 'Featured Repos' },
              { id: 'badges', label: 'Badges' },
              { id: 'art', label: 'Art & Wallpapers' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setGalleryFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  galleryFilter === tab.id
                    ? 'bg-[#8BB2DE] text-[#10201D] font-bold shadow-sm'
                    : 'text-[#F7F7F2]/70 hover:text-[#F7F7F2]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedGalleryItem(item)}
              className="group glass-panel p-6 rounded-2xl border border-[#8BB2DE]/20 hover:border-[#8BB2DE]/60 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 rounded-md bg-[#10201D] text-[#8BB2DE] border border-[#8BB2DE]/30">
                    {item.category}
                  </span>
                  {item.stars && (
                    <span className="flex items-center gap-1 text-xs text-[#E97B77] font-semibold">
                      <Flame className="w-3.5 h-3.5" />
                      {item.stars.toLocaleString()} stars
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-[#F7F7F2] group-hover:text-[#8BB2DE] transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#F7F7F2]/80 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded bg-[#3D5F58]/60 text-[#F7F7F2]/90 border border-[#8BB2DE]/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#8BB2DE]/15 text-xs text-[#F7F7F2]/60">
                  <span>By {item.author}</span>
                  <span className="text-[#8BB2DE] group-hover:translate-x-1 transition-transform flex items-center gap-1 font-medium">
                    View Details →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- SECTION 2: LEADERBOARD & LIVE SPRINT FEED --- */}
      <section id="leaderboard" className="px-6 py-16 max-w-7xl mx-auto">
        <div className="glass-panel p-8 rounded-3xl border border-[#8BB2DE]/25">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#E97B77] font-semibold mb-2">
                <Award className="w-4 h-4" />
                <span>Global Rankings</span>
              </div>
              <h2 className="text-3xl font-extrabold text-[#F7F7F2]">Community Contribution Leaderboard</h2>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8BB2DE]" />
              <input
                type="text"
                placeholder="Search hacker or repo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full bg-[#10201D] border border-[#8BB2DE]/30 text-xs text-[#F7F7F2] placeholder-[#F7F7F2]/40 focus:outline-none focus:border-[#8BB2DE]"
              />
            </div>
          </div>

          {/* Leaderboard Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#8BB2DE]/20 text-[#8BB2DE] uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Hacker</th>
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Progress / PRs</th>
                  <th className="py-3 px-4">Tier</th>
                  <th className="py-3 px-4">Latest Merged Repo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#8BB2DE]/10 text-[#F7F7F2]">
                {filteredLeaderboard.map((row) => (
                  <tr key={row.rank} className="hover:bg-[#10201D]/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-sm text-[#8BB2DE]">
                      #{row.rank}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2 font-medium">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#3D5F58] to-[#8BB2DE] flex items-center justify-center text-[10px] font-bold text-[#10201D]">
                          {row.name.charAt(0).toUpperCase()}
                        </div>
                        <span>@{row.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#F7F7F2]/80">{row.country}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-[#10201D] h-2 rounded-full overflow-hidden border border-[#8BB2DE]/20">
                          <div
                            className="bg-gradient-to-r from-[#8BB2DE] to-[#E97B77] h-full"
                            style={{ width: `${Math.min(100, (row.prs / 4) * 100)}%` }}
                          />
                        </div>
                        <span className="font-mono font-bold text-[#E97B77]">{row.prs} PRs</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#10201D] text-[#8BB2DE] border border-[#8BB2DE]/30 font-semibold text-[10px]">
                        {row.tier}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-[#F7F7F2]/75">{row.repo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: RULES & FAQ --- */}
      <section id="faq" className="px-6 py-16 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#8BB2DE] font-semibold mb-2">
            <Shield className="w-4 h-4" />
            <span>Rules of Engagement</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#F7F7F2]">Frequently Asked Questions</h2>
          <p className="text-xs sm:text-sm text-[#F7F7F2]/80 mt-1 max-w-lg mx-auto">
            Everything you need to know about submissions, verification, and environmental rewards.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = expandedFaq === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl border border-[#8BB2DE]/20 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setExpandedFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#F7F7F2] hover:text-[#8BB2DE] transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#8BB2DE] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#F7F7F2]/60 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#F7F7F2]/80 leading-relaxed border-t border-[#8BB2DE]/10 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* --- SECTION 4: COMMUNITY & SPRINT CALL TO ACTION --- */}
      <section id="community" className="px-6 py-16 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-[#10201D] to-[#3D5F58] p-8 sm:p-12 rounded-3xl border border-[#8BB2DE]/30 text-center relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-[#8BB2DE]/20 border border-[#8BB2DE]/40 flex items-center justify-center text-[#8BB2DE] mx-auto mb-4">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F7F7F2] mb-3">
              Join the Global Forest of Coders
            </h2>
            <p className="text-xs sm:text-sm text-[#F7F7F2]/85 leading-relaxed mb-6">
              Connect on Discord, exchange PR reviews, attend regional virtual meetups, and celebrate open source collaboration with thousands of creators worldwide.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setIsRegisterOpen(true)}
                className="px-6 py-3 rounded-full bg-[#E97B77] text-[#10201D] font-bold text-sm hover:brightness-110 shadow-lg transition-all"
              >
                Register for Hacktoberfest 2026
              </button>
              <a
                href="https://discord.gg/hacktoberfest"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full bg-[#10201D] text-[#8BB2DE] font-semibold text-sm border border-[#8BB2DE]/40 hover:bg-[#3D5F58]/50 transition-all flex items-center gap-2"
              >
                <Globe className="w-4 h-4" />
                <span>Join Official Discord</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="w-full bg-[#10201D] border-t border-[#8BB2DE]/15 py-10 px-6 text-xs text-[#F7F7F2]/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Trees className="w-4 h-4 text-[#8BB2DE]" />
            <span className="font-semibold text-[#F7F7F2]">Hacktoberfest 2026</span>
            <span>· Presented by DigitalOcean & Partners</span>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={onWalkAgain} className="hover:text-[#8BB2DE] transition-colors">
              Walk Forest Journey
            </button>
            <a href="https://hacktoberfest.com" target="_blank" rel="noreferrer" className="hover:text-[#8BB2DE] transition-colors">
              Official Site
            </a>
            <a href="#rules" className="hover:text-[#8BB2DE] transition-colors">
              Code of Conduct
            </a>
          </div>
        </div>
      </footer>

      {/* --- REGISTRATION MODAL --- */}
      {isRegisterOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-[#10201D] border border-[#8BB2DE]/40 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden animate-float">
            <button
              onClick={() => {
                setIsRegisterOpen(false);
                setIsRegistered(false);
              }}
              className="absolute top-4 right-4 text-[#F7F7F2]/60 hover:text-[#F7F7F2] p-1.5 rounded-full hover:bg-[#3D5F58]/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!isRegistered ? (
              <form onSubmit={handleRegisterSubmit}>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#8BB2DE] uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sanctuary Contributor Registration</span>
                </div>
                <h3 className="text-2xl font-bold text-[#F7F7F2] mb-4">
                  Claim Your 2026 Passport
                </h3>

                {/* Role Selector */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { id: 'contributor', label: 'Contributor' },
                    { id: 'maintainer', label: 'Maintainer' },
                    { id: 'organization', label: 'Org / Sponsor' },
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRegRole(r.id as any)}
                      className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                        regRole === r.id
                          ? 'bg-[#8BB2DE] text-[#10201D] border-[#8BB2DE]'
                          : 'bg-[#3D5F58]/30 text-[#F7F7F2]/80 border-[#8BB2DE]/20 hover:border-[#8BB2DE]/40'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>

                {/* Form Inputs */}
                <div className="space-y-3.5 mb-5">
                  <div>
                    <label className="block text-xs font-medium text-[#F7F7F2]/80 mb-1">
                      GitHub Handle *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#8BB2DE]">@</span>
                      <input
                        type="text"
                        required
                        placeholder="your-github-username"
                        value={githubUser}
                        onChange={(e) => setGithubUser(e.target.value)}
                        className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-[#3D5F58]/30 border border-[#8BB2DE]/30 text-xs text-[#F7F7F2] placeholder-[#F7F7F2]/40 focus:outline-none focus:border-[#8BB2DE]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#F7F7F2]/80 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#3D5F58]/30 border border-[#8BB2DE]/30 text-xs text-[#F7F7F2] placeholder-[#F7F7F2]/40 focus:outline-none focus:border-[#8BB2DE]"
                    />
                  </div>

                  {/* Reward Track Preference */}
                  <div>
                    <label className="block text-xs font-medium text-[#F7F7F2]/80 mb-1.5">
                      Reward Track Preference
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRewardChoice('tree')}
                        className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                          rewardChoice === 'tree'
                            ? 'bg-[#3D5F58] border-[#8BB2DE] text-[#F7F7F2]'
                            : 'bg-[#10201D] border-[#8BB2DE]/20 text-[#F7F7F2]/70'
                        }`}
                      >
                        <div className="font-bold flex items-center gap-1.5 text-[#8BB2DE]">
                          <Trees className="w-3.5 h-3.5" />
                          <span>Plant a Real Tree</span>
                        </div>
                        <div className="text-[10px] text-[#F7F7F2]/60 mt-0.5">Via Tree-Nation</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setRewardChoice('badge')}
                        className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                          rewardChoice === 'badge'
                            ? 'bg-[#3D5F58] border-[#E97B77] text-[#F7F7F2]'
                            : 'bg-[#10201D] border-[#8BB2DE]/20 text-[#F7F7F2]/70'
                        }`}
                      >
                        <div className="font-bold flex items-center gap-1.5 text-[#E97B77]">
                          <Award className="w-3.5 h-3.5" />
                          <span>Digital Swag Pack</span>
                        </div>
                        <div className="text-[10px] text-[#F7F7F2]/60 mt-0.5">Holopin 3D Badge</div>
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#E97B77] to-[#E53927] text-[#F7F7F2] font-bold text-sm hover:brightness-110 shadow-lg shadow-[#E97B77]/20 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Authenticating...' : 'Complete 2026 Registration'}
                </button>
              </form>
            ) : (
              /* Success / Passport State */
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-[#8BB2DE]/20 border border-[#8BB2DE]/40 flex items-center justify-center text-[#8BB2DE] mx-auto mb-4 animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-[#F7F7F2] mb-1">
                  Registration Confirmed!
                </h3>
                <p className="text-xs text-[#8BB2DE] font-mono mb-6">
                  TICKET #HF26-{Math.floor(100000 + Math.random() * 900000)}
                </p>

                {/* Contributor Digital Badge Card */}
                <div className="bg-[#3D5F58]/40 border border-[#8BB2DE]/30 p-5 rounded-2xl text-left mb-6 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase font-mono text-[#8BB2DE] font-bold">
                      HACKTOBERFEST 2026 PASSPORT
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#E97B77]/20 text-[#E97B77] font-bold">
                      READY TO SPRINT
                    </span>
                  </div>
                  <div className="text-base font-bold text-[#F7F7F2]">@{githubUser}</div>
                  <div className="text-xs text-[#F7F7F2]/70">{email}</div>
                  <div className="mt-3 text-[11px] text-[#8BB2DE] font-medium flex items-center gap-1">
                    <Trees className="w-3.5 h-3.5" />
                    <span>Track: {rewardChoice === 'tree' ? 'Tree-Nation Planting' : 'Digital Holopin Badge'}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setIsRegisterOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-[#8BB2DE] text-[#10201D] font-bold text-xs hover:brightness-110 transition-all"
                  >
                    Done & Explore Repos
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- GALLERY ITEM MODAL --- */}
      {selectedGalleryItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-[#10201D] border border-[#8BB2DE]/40 rounded-3xl p-6 shadow-2xl">
            <button
              onClick={() => setSelectedGalleryItem(null)}
              className="absolute top-4 right-4 text-[#F7F7F2]/60 hover:text-[#F7F7F2] p-1.5 rounded-full hover:bg-[#3D5F58]/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#3D5F58] text-[#8BB2DE] mb-2 inline-block">
              {selectedGalleryItem.category}
            </span>
            <h3 className="text-xl font-bold text-[#F7F7F2] mb-2">
              {selectedGalleryItem.title}
            </h3>
            <p className="text-xs text-[#F7F7F2]/80 leading-relaxed mb-4">
              {selectedGalleryItem.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {selectedGalleryItem.tags.map((t) => (
                <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-[#3D5F58]/60 text-[#8BB2DE]">
                  {t}
                </span>
              ))}
            </div>
            <a
              href="https://github.com/topics/hacktoberfest"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 rounded-xl bg-[#8BB2DE] text-[#10201D] font-bold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Inspect on GitHub</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
