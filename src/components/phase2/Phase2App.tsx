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
  
  // Registration Form State
  const [regRole, setRegRole] = useState<'contributor' | 'maintainer' | 'organization'>('contributor');
  const [githubUser, setGithubUser] = useState('');
  const [email, setEmail] = useState('');
  const [rewardChoice, setRewardChoice] = useState<'tree' | 'badge' | 'both'>('tree');
  const [isRegistered, setIsRegistered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
              You have completed the forest traversal. Welcome to the central hub where you can track submissions and register your GitHub profile.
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

    </div>
  );
};
