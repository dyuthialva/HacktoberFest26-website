'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Trees,
  Compass,
  Award,
  Sparkles,
  Search,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  Globe,
  X,
  Layers,
  MessageSquare,
  ArrowUpRight,
  Shield,
  RotateCcw,
} from 'lucide-react';

const GithubIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

interface Phase2AppProps {
  onWalkAgain: () => void;
}

export const Phase2App: React.FC<Phase2AppProps> = ({ onWalkAgain }) => {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const [regRole, setRegRole] = useState<
    'contributor' | 'maintainer' | 'organization'
  >('contributor');

  const [githubUser, setGithubUser] = useState('');
  const [email, setEmail] = useState('');
  const [rewardChoice, setRewardChoice] = useState<'tree' | 'badge'>('tree');
  const [isRegistered, setIsRegistered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [selectedGalleryItem, setSelectedGalleryItem] = useState<{
    id: number;
    title: string;
    category: string;
    description: string;
    tags: string[];
    author: string;
    stars?: number;
  } | null>(null);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!githubUser || !email) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsRegistered(true);

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#2F5D50', '#6F9F7A', '#F4F1E6', '#1E3A32'],
      });
    }, 600);
  };

  const galleryItems = [
    {
      id: 1,
      title: 'NextForge / UI Framework',
      category: 'repos',
      description:
        'Ultra-lightweight React component library engineered for high-performance spatial interfaces.',
      tags: ['TypeScript', 'Next.js', 'Tailwind'],
      author: '@openforest',
      stars: 4890,
    },
    {
      id: 2,
      title: '2026 Forest Guardian Badge',
      category: 'badges',
      description:
        'Limited edition holographic badge awarded to participants planting trees in the 2026 sanctuary.',
      tags: ['Holopin', 'Digital Collectible', 'Tree-Nation'],
      author: 'Hacktoberfest Org',
    },
    {
      id: 3,
      title: 'RustGL Vector Engine',
      category: 'repos',
      description:
        'Zero-overhead 3D spatial renderer written in WebAssembly and Rust for WebGPU.',
      tags: ['Rust', 'Wasm', 'WebGPU'],
      author: '@rustcean_dev',
      stars: 3210,
    },
    {
      id: 4,
      title: 'Atmospheric Teal Forest 4K',
      category: 'art',
      description:
        'Official Hacktoberfest 2026 high-resolution aesthetic wallpaper pack crafted by community artists.',
      tags: ['Artwork', '4K Wallpaper', 'Aesthetics'],
      author: '@canopy_arts',
    },
    {
      id: 5,
      title: 'DeepGit PR Analytics Bot',
      category: 'repos',
      description:
        'GitHub Action to automatically validate Hacktoberfest PR standards, anti-spam filters, and quality tags.',
      tags: ['GitHub Actions', 'Python', 'AI'],
      author: '@dev_stewards',
      stars: 1850,
    },
    {
      id: 6,
      title: '2026 Grandmaster Patch',
      category: 'badges',
      description:
        'Awarded to contributors with 8+ merged PRs across distinct repositories during October.',
      tags: ['Achievement', 'Special Edition'],
      author: 'Hacktoberfest Org',
    },
  ];

  const filteredGallery = galleryItems.filter((item) => {
    if (galleryFilter === 'all') return true;
    return item.category === galleryFilter;
  });

  const leaderboardData = [
    {
      rank: 1,
      name: 'elena_vasquez',
      prs: 14,
      country: '🇪🇸 Spain',
      tier: 'Grandmaster',
      repo: 'reactjs/core',
    },
    {
      rank: 2,
      name: 'kenji_sato',
      prs: 12,
      country: '🇯🇵 Japan',
      tier: 'Grandmaster',
      repo: 'rust-lang/cargo',
    },
    {
      rank: 3,
      name: 'amara_okonkwo',
      prs: 9,
      country: '🇳🇬 Nigeria',
      tier: 'Champion',
      repo: 'tailwind/postcss',
    },
    {
      rank: 4,
      name: 'lucas_silva',
      prs: 8,
      country: '🇧🇷 Brazil',
      tier: 'Champion',
      repo: 'threejs/webgl',
    },
    {
      rank: 5,
      name: 'sophie_mueller',
      prs: 6,
      country: '🇩🇪 Germany',
      tier: 'Maintainer',
      repo: 'openforest/nextforge',
    },
    {
      rank: 6,
      name: 'aravind_nair',
      prs: 5,
      country: '🇮🇳 India',
      tier: 'Contributor',
      repo: 'python/cpython',
    },
    {
      rank: 7,
      name: 'claire_dubois',
      prs: 4,
      country: '🇫🇷 France',
      tier: 'Contributor',
      repo: 'vuejs/core',
    },
    {
      rank: 8,
      name: 'marcus_vance',
      prs: 4,
      country: '🇺🇸 USA',
      tier: 'Contributor',
      repo: 'denoland/deno',
    },
  ];

  const filteredLeaderboard = leaderboardData.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.repo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const faqs = [
    {
      q: 'What counts as a valid Hacktoberfest 2026 Pull Request?',
      a: 'A pull request must be submitted between October 1 and October 31 UTC to a public repository with the hacktoberfest topic or labeled hacktoberfest-accepted. The PR must be merged, approved by a maintainer, or tagged as accepted.',
    },
    {
      q: 'How does the Tree-Nation tree planting initiative work?',
      a: 'In partnership with Tree-Nation, Hacktoberfest will plant a real tree on behalf of eligible completers who opt for the tree planting track instead of physical swag.',
    },
    {
      q: 'What is the policy regarding AI-generated or spam pull requests?',
      a: 'We strictly enforce anti-spam guidelines. Uncurated AI-generated pull requests, automated typo fixes, and low-effort spam may be marked invalid.',
    },
    {
      q: 'Can maintainers participate and earn rewards?',
      a: 'Yes. Maintainers who review and merge Hacktoberfest PRs in registered repositories can participate under the Maintainer track.',
    },
  ];

  return (
    <div className="relative z-20 w-full min-h-screen bg-[#F4F1E6] text-[#1F2D27]">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 w-full bg-[#FFFDF7]/95 backdrop-blur-md border-b border-[#2F5D50]/15 px-6 py-4 flex items-center justify-between shadow-sm">

        <div className="flex items-center gap-3">

          <div className="w-9 h-9 rounded-xl bg-[#2F5D50] flex items-center justify-center text-[#FFFDF7] shadow-md">
            <Trees className="w-5 h-5" />
          </div>

          <div>
            <div className="font-extrabold text-base tracking-wide text-[#1E3A32] flex items-center gap-1.5">
              <span>HACKTOBERFEST</span>

              <span className="text-xs px-1.5 py-0.5 rounded bg-[#DCE8DF] text-[#2F5D50] border border-[#2F5D50]/20 font-mono">
                2026
              </span>
            </div>

            <div className="text-[10px] text-[#527461] uppercase tracking-wider">
              The Sanctuary Clearing
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <a
            href="#showcase"
            className="text-[#34473F] hover:text-[#2F5D50] transition-colors"
          >
            Showcase
          </a>

          <a
            href="#leaderboard"
            className="text-[#34473F] hover:text-[#2F5D50] transition-colors"
          >
            Leaderboard
          </a>

          <a
            href="#faq"
            className="text-[#34473F] hover:text-[#2F5D50] transition-colors"
          >
            Rules & FAQ
          </a>

          <a
            href="#community"
            className="text-[#34473F] hover:text-[#2F5D50] transition-colors"
          >
            Community
          </a>
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={onWalkAgain}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#2F5D50] bg-[#E7EFE8] hover:bg-[#DCE8DF] border border-[#2F5D50]/20 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Walk Forest</span>
          </button>

          <button
            onClick={() => setIsRegisterOpen(true)}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold bg-[#2F5D50] text-[#FFFDF7] hover:bg-[#244B40] shadow-lg transition-all transform hover:scale-105"
          >
            <Sparkles className="w-4 h-4" />
            <span>Register Now</span>
          </button>

        </div>
      </nav>

      {/* HERO */}
      <section className="relative px-6 py-14 max-w-7xl mx-auto">

        <div className="bg-[#FFFDF7] p-8 sm:p-12 rounded-3xl border border-[#2F5D50]/15 relative overflow-hidden shadow-sm">

          <div className="absolute top-0 right-0 w-96 h-96 bg-[#DCE8DF] rounded-full blur-3xl opacity-70 pointer-events-none" />

          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E7EFE8] rounded-full blur-3xl opacity-70 pointer-events-none" />

          <div className="relative z-10 max-w-3xl">

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7EFE8] border border-[#2F5D50]/20 text-[#2F5D50] text-xs font-bold tracking-wider uppercase mb-4">
              <Compass className="w-3.5 h-3.5" />
              <span>Sanctuary Hub · Edition 13</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-[#1E3A32] tracking-tight leading-tight mb-4">
              Where Open Source Code Meets Environmental Impact.
            </h1>

            <p className="text-sm sm:text-base text-[#465850] leading-relaxed mb-8 max-w-2xl">
              You have completed the forest traversal. Welcome to the central
              hub where you can track submissions, discover curated
              repositories, view leaderboard standings, and register your
              GitHub profile.
            </p>

            <div className="flex flex-wrap items-center gap-4">

              <button
                onClick={() => setIsRegisterOpen(true)}
                className="px-6 py-3 rounded-full bg-[#2F5D50] text-[#FFFDF7] font-bold text-sm hover:bg-[#244B40] transition-all shadow-md flex items-center gap-2"
              >
                <span>Claim Your Contributor Passport</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="https://github.com/topics/hacktoberfest"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full bg-[#E7EFE8] text-[#1E3A32] font-semibold text-sm border border-[#2F5D50]/20 hover:bg-[#DCE8DF] transition-all flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4 text-[#2F5D50]" />
                <span>Explore GitHub Issues</span>
              </a>

            </div>
          </div>

          {/* METRICS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-[#2F5D50]/10">

            {[
              ['154,290', 'Hackers Enrolled'],
              ['48,120', 'Accepted PRs'],
              ['24,500', 'Trees Planted'],
              ['142', 'Countries Active'],
            ].map(([value, label], index) => (
              <div
                key={label}
                className="bg-[#F4F1E6] p-4 rounded-2xl border border-[#2F5D50]/10"
              >
                <div
                  className={`text-2xl sm:text-3xl font-black ${
                    index === 2 ? 'text-[#527A5F]' : 'text-[#1E3A32]'
                  }`}
                >
                  {value}
                </div>

                <div className="text-xs text-[#527461] uppercase tracking-wider font-bold mt-1">
                  {label}
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section
        id="showcase"
        className="px-6 py-16 max-w-7xl mx-auto"
      >

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">

          <div>

            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#527A5F] font-bold mb-2">
              <Layers className="w-4 h-4" />
              <span>Ecosystem Showcase</span>
            </div>

            <h2 className="text-3xl font-extrabold text-[#1E3A32]">
              Curated Repos & Collectibles
            </h2>

          </div>

          <div className="flex items-center gap-2 bg-[#FFFDF7] p-1.5 rounded-full border border-[#2F5D50]/15 overflow-x-auto">

            {[
              { id: 'all', label: 'All Artifacts' },
              { id: 'repos', label: 'Featured Repos' },
              { id: 'badges', label: 'Badges' },
              { id: 'art', label: 'Art & Wallpapers' },
            ].map((tab) => (

              <button
                key={tab.id}
                onClick={() => setGalleryFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  galleryFilter === tab.id
                    ? 'bg-[#2F5D50] text-[#FFFDF7] shadow-sm'
                    : 'text-[#53645C] hover:text-[#1E3A32]'
                }`}
              >
                {tab.label}
              </button>

            ))}

          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredGallery.map((item) => (

            <div
              key={item.id}
              onClick={() => setSelectedGalleryItem(item)}
              className="group bg-[#FFFDF7] p-6 rounded-2xl border border-[#2F5D50]/15 hover:border-[#2F5D50]/40 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-xl"
            >

              <div>

                <div className="flex items-center justify-between mb-4">

                  <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 rounded-md bg-[#E7EFE8] text-[#2F5D50] border border-[#2F5D50]/15">
                    {item.category}
                  </span>

                  {item.stars && (
                    <span className="flex items-center gap-1 text-xs text-[#527A5F] font-bold">
                      <Flame className="w-3.5 h-3.5" />
                      {item.stars.toLocaleString()} stars
                    </span>
                  )}

                </div>

                <h3 className="text-lg font-bold text-[#1E3A32] group-hover:text-[#2F5D50] transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-[#52625A] leading-relaxed mb-6">
                  {item.description}
                </p>

              </div>

              <div>

                <div className="flex flex-wrap gap-1.5 mb-4">

                  {item.tags.map((tag) => (

                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded bg-[#F0F4ED] text-[#43564C] border border-[#2F5D50]/10"
                    >
                      {tag}
                    </span>

                  ))}

                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#2F5D50]/10 text-xs text-[#63736B]">

                  <span>By {item.author}</span>

                  <span className="text-[#2F5D50] group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold">
                    View Details →
                  </span>

                </div>

              </div>
            </div>

          ))}

        </div>
      </section>

      {/* LEADERBOARD */}
      <section
        id="leaderboard"
        className="px-6 py-16 max-w-7xl mx-auto"
      >

        <div className="bg-[#FFFDF7] p-8 rounded-3xl border border-[#2F5D50]/15 shadow-sm">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">

            <div>

              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#527A5F] font-bold mb-2">
                <Award className="w-4 h-4" />
                <span>Global Rankings</span>
              </div>

              <h2 className="text-3xl font-extrabold text-[#1E3A32]">
                Community Contribution Leaderboard
              </h2>

            </div>

            <div className="relative w-full md:w-72">

              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#527A5F]" />

              <input
                type="text"
                placeholder="Search hacker or repo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full bg-[#F4F1E6] border border-[#2F5D50]/20 text-sm text-[#1F2D27] placeholder-[#69766F] focus:outline-none focus:border-[#2F5D50]"
              />

            </div>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left text-xs">

              <thead>

                <tr className="border-b border-[#2F5D50]/15 text-[#527A5F] uppercase tracking-wider font-bold">

                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Hacker</th>
                  <th className="py-3 px-4">Country</th>
                  <th className="py-3 px-4">Progress / PRs</th>
                  <th className="py-3 px-4">Tier</th>
                  <th className="py-3 px-4">Latest Merged Repo</th>

                </tr>

              </thead>

              <tbody className="divide-y divide-[#2F5D50]/10 text-[#34463E]">

                {filteredLeaderboard.map((row) => (

                  <tr
                    key={row.rank}
                    className="hover:bg-[#F0F4ED] transition-colors"
                  >

                    <td className="py-3 px-4 font-mono font-bold text-sm text-[#2F5D50]">
                      #{row.rank}
                    </td>

                    <td className="py-3 px-4">

                      <div className="flex items-center gap-2 font-semibold">

                        <div className="w-6 h-6 rounded-full bg-[#DCE8DF] flex items-center justify-center text-[10px] font-bold text-[#2F5D50]">
                          {row.name.charAt(0).toUpperCase()}
                        </div>

                        <span>@{row.name}</span>

                      </div>

                    </td>

                    <td className="py-3 px-4 text-[#52625A]">
                      {row.country}
                    </td>

                    <td className="py-3 px-4">

                      <div className="flex items-center gap-2">

                        <div className="w-20 bg-[#E4EBE4] h-2 rounded-full overflow-hidden">

                          <div
                            className="bg-[#527A5F] h-full"
                            style={{
                              width: `${Math.min(
                                100,
                                (row.prs / 4) * 100
                              )}%`,
                            }}
                          />

                        </div>

                        <span className="font-mono font-bold text-[#2F5D50]">
                          {row.prs} PRs
                        </span>

                      </div>

                    </td>

                    <td className="py-3 px-4">

                      <span className="px-2.5 py-0.5 rounded-full bg-[#E7EFE8] text-[#2F5D50] border border-[#2F5D50]/15 font-bold text-[10px]">
                        {row.tier}
                      </span>

                    </td>

                    <td className="py-3 px-4 font-mono text-[#53645C]">
                      {row.repo}
                    </td>

                  </tr>

                ))}

              </tbody>
            </table>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="px-6 py-16 max-w-5xl mx-auto"
      >

        <div className="text-center mb-10">

          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#527A5F] font-bold mb-2">
            <Shield className="w-4 h-4" />
            <span>Rules of Engagement</span>
          </div>

          <h2 className="text-3xl font-extrabold text-[#1E3A32]">
            Frequently Asked Questions
          </h2>

          <p className="text-xs sm:text-sm text-[#596A61] mt-1 max-w-lg mx-auto">
            Everything you need to know about submissions, verification, and
            environmental rewards.
          </p>

        </div>

        <div className="space-y-4">

          {faqs.map((faq, idx) => {

            const isOpen = expandedFaq === idx;

            return (

              <div
                key={idx}
                className="bg-[#FFFDF7] rounded-2xl border border-[#2F5D50]/15 overflow-hidden"
              >

                <button
                  onClick={() =>
                    setExpandedFaq(isOpen ? null : idx)
                  }
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#1E3A32] hover:text-[#2F5D50] transition-colors"
                >

                  <span>{faq.q}</span>

                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#2F5D50] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#69776F] shrink-0" />
                  )}

                </button>

                {isOpen && (

                  <div className="px-5 pb-5 text-xs sm:text-sm text-[#52625A] leading-relaxed border-t border-[#2F5D50]/10 pt-3">
                    {faq.a}
                  </div>

                )}

              </div>

            );
          })}

        </div>
      </section>

      {/* COMMUNITY */}
      <section
        id="community"
        className="px-6 py-16 max-w-7xl mx-auto"
      >

        <div className="bg-[#2F5D50] p-8 sm:p-12 rounded-3xl border border-[#1E3A32]/20 text-center relative overflow-hidden shadow-xl">

          <div className="absolute top-0 right-0 w-80 h-80 bg-[#6F9F7A]/20 rounded-full blur-3xl" />

          <div className="max-w-2xl mx-auto relative z-10">

            <div className="w-12 h-12 rounded-2xl bg-[#FFFDF7]/10 border border-[#FFFDF7]/20 flex items-center justify-center text-[#E7EFE8] mx-auto mb-4">
              <MessageSquare className="w-6 h-6" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FFFDF7] mb-3">
              Join the Global Forest of Coders
            </h2>

            <p className="text-xs sm:text-sm text-[#E5EEE7] leading-relaxed mb-6">
              Connect on Discord, exchange PR reviews, attend regional virtual
              meetups, and celebrate open source collaboration with thousands
              of creators worldwide.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">

              <button
                onClick={() => setIsRegisterOpen(true)}
                className="px-6 py-3 rounded-full bg-[#FFFDF7] text-[#2F5D50] font-bold text-sm hover:bg-[#F4F1E6] shadow-lg transition-all"
              >
                Register for Hacktoberfest 2026
              </button>

              <a
                href="https://discord.gg/hacktoberfest"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full bg-[#244B40] text-[#FFFDF7] font-semibold text-sm border border-[#FFFDF7]/20 hover:bg-[#1E3A32] transition-all flex items-center gap-2"
              >
                <Globe className="w-4 h-4" />
                <span>Join Official Discord</span>
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-[#1E3A32] border-t border-[#2F5D50] py-10 px-6 text-xs text-[#C9D8CE]">

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2">

            <Trees className="w-4 h-4 text-[#A8C6AD]" />

            <span className="font-semibold text-[#FFFDF7]">
              Hacktoberfest 2026
            </span>

            <span>· Presented by DigitalOcean & Partners</span>

          </div>

          <div className="flex items-center gap-6">

            <button
              onClick={onWalkAgain}
              className="hover:text-[#FFFDF7] transition-colors"
            >
              Walk Forest Journey
            </button>

            <a
              href="https://hacktoberfest.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FFFDF7] transition-colors"
            >
              Official Site
            </a>

            <a
              href="#rules"
              className="hover:text-[#FFFDF7] transition-colors"
            >
              Code of Conduct
            </a>

          </div>
        </div>
      </footer>

      {/* REGISTRATION MODAL */}
      {isRegisterOpen && (

        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E3A32]/50 backdrop-blur-md">

          <div className="relative w-full max-w-lg bg-[#FFFDF7] border border-[#2F5D50]/20 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden">

            <button
              onClick={() => {
                setIsRegisterOpen(false);
                setIsRegistered(false);
              }}
              className="absolute top-4 right-4 text-[#64736B] hover:text-[#1E3A32] p-1.5 rounded-full hover:bg-[#E7EFE8] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!isRegistered ? (

              <form onSubmit={handleRegisterSubmit}>

                <div className="flex items-center gap-2 text-xs font-bold text-[#527A5F] uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sanctuary Contributor Registration</span>
                </div>

                <h3 className="text-2xl font-bold text-[#1E3A32] mb-4">
                  Claim Your 2026 Passport
                </h3>

                {/* ROLE */}

                <div className="grid grid-cols-3 gap-2 mb-4">

                  {[
                    { id: 'contributor', label: 'Contributor' },
                    { id: 'maintainer', label: 'Maintainer' },
                    { id: 'organization', label: 'Org / Sponsor' },
                  ].map((r) => (

                    <button
                      key={r.id}
                      type="button"
                      onClick={() =>
                        setRegRole(r.id as typeof regRole)
                      }
                      className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                        regRole === r.id
                          ? 'bg-[#2F5D50] text-[#FFFDF7] border-[#2F5D50]'
                          : 'bg-[#F4F1E6] text-[#52625A] border-[#2F5D50]/15 hover:border-[#2F5D50]/40'
                      }`}
                    >
                      {r.label}
                    </button>

                  ))}

                </div>

                {/* FORM */}

                <div className="space-y-3.5 mb-5">

                  <div>

                    <label className="block text-xs font-semibold text-[#34463E] mb-1">
                      GitHub Handle *
                    </label>

                    <div className="relative">

                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#527A5F]">
                        @
                      </span>

                      <input
                        type="text"
                        required
                        placeholder="your-github-username"
                        value={githubUser}
                        onChange={(e) =>
                          setGithubUser(e.target.value)
                        }
                        className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-[#F4F1E6] border border-[#2F5D50]/20 text-sm text-[#1F2D27] placeholder-[#77847D] focus:outline-none focus:border-[#2F5D50]"
                      />

                    </div>
                  </div>

                  <div>

                    <label className="block text-xs font-semibold text-[#34463E] mb-1">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={email}
                      onChange={(e) =>
                        setEmail(e.target.value)
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F4F1E6] border border-[#2F5D50]/20 text-sm text-[#1F2D27] placeholder-[#77847D] focus:outline-none focus:border-[#2F5D50]"
                    />

                  </div>

                  {/* REWARD */}

                  <div>

                    <label className="block text-xs font-semibold text-[#34463E] mb-1.5">
                      Reward Track Preference
                    </label>

                    <div className="grid grid-cols-2 gap-2">

                      <button
                        type="button"
                        onClick={() => setRewardChoice('tree')}
                        className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                          rewardChoice === 'tree'
                            ? 'bg-[#E7EFE8] border-[#2F5D50] text-[#1E3A32]'
                            : 'bg-[#F4F1E6] border-[#2F5D50]/15 text-[#65736C]'
                        }`}
                      >

                        <div className="font-bold flex items-center gap-1.5 text-[#2F5D50]">
                          <Trees className="w-3.5 h-3.5" />
                          <span>Plant a Real Tree</span>
                        </div>

                        <div className="text-[10px] text-[#68776F] mt-0.5">
                          Via Tree-Nation
                        </div>

                      </button>

                      <button
                        type="button"
                        onClick={() => setRewardChoice('badge')}
                        className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                          rewardChoice === 'badge'
                            ? 'bg-[#E7EFE8] border-[#527A5F] text-[#1E3A32]'
                            : 'bg-[#F4F1E6] border-[#2F5D50]/15 text-[#65736C]'
                        }`}
                      >

                        <div className="font-bold flex items-center gap-1.5 text-[#527A5F]">
                          <Award className="w-3.5 h-3.5" />
                          <span>Digital Swag Pack</span>
                        </div>

                        <div className="text-[10px] text-[#68776F] mt-0.5">
                          Holopin 3D Badge
                        </div>

                      </button>

                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-[#2F5D50] text-[#FFFDF7] font-bold text-sm hover:bg-[#244B40] shadow-lg transition-all disabled:opacity-50"
                >
                  {isSubmitting
                    ? 'Authenticating...'
                    : 'Complete 2026 Registration'}
                </button>

              </form>

            ) : (

              <div className="text-center py-4">

                <div className="w-16 h-16 rounded-full bg-[#E7EFE8] border border-[#2F5D50]/20 flex items-center justify-center text-[#2F5D50] mx-auto mb-4 animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <h3 className="text-2xl font-black text-[#1E3A32] mb-1">
                  Registration Confirmed!
                </h3>

                <p className="text-xs text-[#527A5F] font-mono mb-6">
                  TICKET #HF26-{Math.floor(
                    100000 + Math.random() * 900000
                  )}
                </p>

                <div className="bg-[#E7EFE8] border border-[#2F5D50]/15 p-5 rounded-2xl text-left mb-6">

                  <div className="flex items-center justify-between mb-3">

                    <span className="text-[10px] uppercase font-mono text-[#2F5D50] font-bold">
                      HACKTOBERFEST 2026 PASSPORT
                    </span>

                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#2F5D50] text-[#FFFDF7] font-bold">
                      READY TO SPRINT
                    </span>

                  </div>

                  <div className="text-base font-bold text-[#1E3A32]">
                    @{githubUser}
                  </div>

                  <div className="text-xs text-[#5B6A63]">
                    {email}
                  </div>

                  <div className="mt-3 text-[11px] text-[#2F5D50] font-semibold flex items-center gap-1">
                    <Trees className="w-3.5 h-3.5" />

                    <span>
                      Track:{' '}
                      {rewardChoice === 'tree'
                        ? 'Tree-Nation Planting'
                        : 'Digital Holopin Badge'}
                    </span>

                  </div>
                </div>

                <button
                  onClick={() => setIsRegisterOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-[#2F5D50] text-[#FFFDF7] font-bold text-xs hover:bg-[#244B40] transition-all"
                >
                  Done & Explore Repos
                </button>

              </div>

            )}

          </div>
        </div>
      )}

      {/* GALLERY MODAL */}
      {selectedGalleryItem && (

        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E3A32]/50 backdrop-blur-md">

          <div className="relative w-full max-w-md bg-[#FFFDF7] border border-[#2F5D50]/20 rounded-3xl p-6 shadow-2xl">

            <button
              onClick={() => setSelectedGalleryItem(null)}
              className="absolute top-4 right-4 text-[#64736B] hover:text-[#1E3A32] p-1.5 rounded-full hover:bg-[#E7EFE8] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#E7EFE8] text-[#2F5D50] mb-2 inline-block">
              {selectedGalleryItem.category}
            </span>

            <h3 className="text-xl font-bold text-[#1E3A32] mb-2">
              {selectedGalleryItem.title}
            </h3>

            <p className="text-sm text-[#52625A] leading-relaxed mb-4">
              {selectedGalleryItem.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">

              {selectedGalleryItem.tags.map((t) => (

                <span
                  key={t}
                  className="text-[10px] px-2 py-0.5 rounded bg-[#E7EFE8] text-[#2F5D50]"
                >
                  {t}
                </span>

              ))}

            </div>

            <a
              href="https://github.com/topics/hacktoberfest"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 rounded-xl bg-[#2F5D50] text-[#FFFDF7] font-bold text-xs flex items-center justify-center gap-2 hover:bg-[#244B40] transition-all"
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

