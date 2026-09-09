'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Trees,
  Award,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

/**
 * EVENT & REGISTRATION WAYPOINT — PCCoE ACM Hacktoberfest Registration
 *
 * Edit this file to change the registration form content that appears
 * during the forest walk. This is the last waypoint before the clearing.
 *
 * ── DATA SOURCE ──────────────────────────────────────────────
 * Registration for PCCoE ACM Hacktoberfest 2025 was done via Unstop.
 * Update the redirect/form link below with actual 2026 Unstop URL.
 * ─────────────────────────────────────────────────────────────
 */

export const EventRegistrationContent: React.FC = () => {
  const [regRole, setRegRole] = useState<'contributor' | 'maintainer' | 'organization'>('contributor');
  const [githubUser, setGithubUser] = useState('');
  const [email, setEmail] = useState('');
  const [rewardChoice, setRewardChoice] = useState<'tree' | 'badge'>('tree');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubUser || !email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsRegistered(true);
    }, 600);
  };

  return (
    <>
      <div className="text-center mb-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10201D]/80 border border-[#E97B77]/40 text-[#E97B77] text-xs font-semibold tracking-wider uppercase mb-2">
          <Calendar className="w-3.5 h-3.5" />
          <span>Event & Registration</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F7F7F2] tracking-tight">
          Join the Sprint
        </h2>
        <p className="text-xs sm:text-sm text-[#F7F7F2]/80 mt-1">
          Register via Unstop &amp; claim your 2026 PCCoE ACM contributor passport.
        </p>
      </div>

      {!isRegistered ? (
        <form onSubmit={handleSubmit} className="glass-panel p-5 rounded-2xl border border-[#8BB2DE]/25 max-w-md mx-auto">
          {/* Role Selector */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              { id: 'contributor' as const, label: 'Contributor' },
              { id: 'maintainer' as const, label: 'Maintainer' },
              { id: 'organization' as const, label: 'Org / Sponsor' },
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRegRole(r.id)}
                className={`py-1.5 text-[10px] font-semibold rounded-lg border transition-all ${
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
          <div className="space-y-3 mb-4">
            <div>
              <label className="block text-[10px] font-medium text-[#F7F7F2]/80 mb-1">
                GitHub Handle *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] text-[#8BB2DE]">
                  @
                </span>
                <input
                  type="text"
                  required
                  placeholder="your-github-username"
                  value={githubUser}
                  onChange={(e) => setGithubUser(e.target.value)}
                  className="w-full pl-7 pr-3 py-2 rounded-lg bg-[#3D5F58]/30 border border-[#8BB2DE]/30 text-[10px] text-[#F7F7F2] placeholder-[#F7F7F2]/40 focus:outline-none focus:border-[#8BB2DE]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-medium text-[#F7F7F2]/80 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#3D5F58]/30 border border-[#8BB2DE]/30 text-[10px] text-[#F7F7F2] placeholder-[#F7F7F2]/40 focus:outline-none focus:border-[#8BB2DE]"
              />
            </div>

            {/* Reward Track */}
            <div>
              <label className="block text-[10px] font-medium text-[#F7F7F2]/80 mb-1.5">
                Reward Track
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRewardChoice('tree')}
                  className={`p-2 rounded-lg border text-left text-[10px] transition-all ${
                    rewardChoice === 'tree'
                      ? 'bg-[#3D5F58] border-[#8BB2DE] text-[#F7F7F2]'
                      : 'bg-[#10201D] border-[#8BB2DE]/20 text-[#F7F7F2]/70'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1 text-[#8BB2DE]">
                    <Trees className="w-3 h-3" />
                    <span>Plant a Tree</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setRewardChoice('badge')}
                  className={`p-2 rounded-lg border text-left text-[10px] transition-all ${
                    rewardChoice === 'badge'
                      ? 'bg-[#3D5F58] border-[#E97B77] text-[#F7F7F2]'
                      : 'bg-[#10201D] border-[#8BB2DE]/20 text-[#F7F7F2]/70'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1 text-[#E97B77]">
                    <Award className="w-3 h-3" />
                    <span>Digital Badge</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#E97B77] to-[#E53927] text-[#F7F7F2] font-bold text-xs hover:brightness-110 shadow-lg shadow-[#E97B77]/20 transition-all disabled:opacity-50"
          >
            {isSubmitting ? 'Authenticating...' : 'Complete Registration'}
          </button>
        </form>
      ) : (
        /* Success state */
        <div className="glass-panel p-5 rounded-2xl border border-[#8BB2DE]/25 max-w-md mx-auto text-center">
          <div className="w-12 h-12 rounded-full bg-[#8BB2DE]/20 border border-[#8BB2DE]/40 flex items-center justify-center text-[#8BB2DE] mx-auto mb-3 animate-bounce">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-[#F7F7F2] mb-1">
            Registration Confirmed!
          </h3>
          <p className="text-[10px] text-[#8BB2DE] font-mono mb-4">
            TICKET #HF26-PCCoE-{Math.floor(100000 + Math.random() * 900000)}
          </p>

          <div className="bg-[#3D5F58]/40 border border-[#8BB2DE]/30 p-4 rounded-xl text-left">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] uppercase font-mono text-[#8BB2DE] font-bold">
                PCCoE ACM · HACKTOBERFEST 2026
              </span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#E97B77]/20 text-[#E97B77] font-bold">
                READY
              </span>
            </div>
            <div className="text-sm font-bold text-[#F7F7F2]">@{githubUser}</div>
            <div className="text-[10px] text-[#F7F7F2]/70">{email}</div>
            <div className="mt-2 text-[10px] text-[#8BB2DE] font-medium flex items-center gap-1">
              <Trees className="w-3 h-3" />
              <span>
                Track: {rewardChoice === 'tree' ? 'Tree-Nation Planting' : 'Digital Holopin Badge'}
              </span>
            </div>
          </div>

          <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#8BB2DE] italic">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Keep scrolling to reach the clearing...</span>
          </div>
        </div>
      )}
    </>
  );
};
