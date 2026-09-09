'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX, Compass, ChevronDown, Sparkles, Trees, ArrowRight, ShieldCheck, GitPullRequest, Award, Globe, CornerDownRight } from 'lucide-react';
import { audioManager } from './AudioManager';

interface ForestOverlayProps {
  progress: number; // 0.0 to 1.0
  onJumpToProgress: (target: number) => void;
}

export const ForestOverlay: React.FC<ForestOverlayProps> = ({
  progress,
  onJumpToProgress,
}) => {
  const [isAudioActive, setIsAudioActive] = useState(false);

  const handleToggleAudio = () => {
    const unmuted = audioManager.toggleMute();
    setIsAudioActive(unmuted);
  };

  // Progressive reveals timed to the winding spline curve bends
  // Entrance: 0.00 - 0.14
  const entranceOpacity = Math.max(0, Math.min(1, (0.13 - progress) / 0.07));
  
  // Destination 1: Home (0.17 - 0.36, peak at 0.25 after rounding the left bend)
  const homeDistance = Math.abs(progress - 0.25);
  const homeOpacity = Math.max(0, Math.min(1, 1 - homeDistance / 0.09));
  const homeTranslateY = (progress - 0.25) * 110;

  // Destination 2: About (0.40 - 0.58, peak at 0.49 deep inside the secluded right-hand glade)
  const aboutDistance = Math.abs(progress - 0.49);
  const aboutOpacity = Math.max(0, Math.min(1, 1 - aboutDistance / 0.10));
  const aboutTranslateY = (progress - 0.49) * 110;

  // Destination 3: Timeline (0.63 - 0.82, peak at 0.72 along the S-bend milestone trail)
  const timelineDistance = Math.abs(progress - 0.72);
  const timelineOpacity = Math.max(0, Math.min(1, 1 - timelineDistance / 0.09));
  const timelineTranslateY = (progress - 0.72) * 110;

  // The Clearing: 0.83 - 0.93 (exiting the final tree bend)
  const clearingOpacity = Math.max(0, Math.min(1, (progress - 0.82) / 0.06)) * Math.max(0, Math.min(1, (0.95 - progress) / 0.05));

  // Current human trail distance in meters
  const depthMeters = Math.round(progress * 450);

  // Organic trail status indicator
  const trailStatus =
    progress < 0.14 ? 'Entering Narrow Forest Opening' :
    progress < 0.20 ? 'Curving Left around Leaning Pines' :
    progress < 0.36 ? 'Home Glade · Hacktoberfest 2026' :
    progress < 0.42 ? 'Descending into Misty Hollow' :
    progress < 0.58 ? 'Secluded Alcove · 4 Pillars' :
    progress < 0.65 ? 'Climbing Mossy Ridge' :
    progress < 0.82 ? 'S-Bend Trail · 2026 Milestones' :
    progress < 0.90 ? 'Canopy Opening into The Clearing' : 'Sanctuary Hub';

  const currentChapter =
    progress < 0.15 ? 'Entrance' :
    progress < 0.37 ? 'Home' :
    progress < 0.61 ? 'About' :
    progress < 0.83 ? 'Timeline' :
    progress < 0.90 ? 'The Clearing' : 'Sanctuary';

  const isPhase2 = progress >= 0.90;

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between overflow-hidden">
      {/* --- TOP MINIMAL HUD & WAYPOINTS --- */}
      <header
        className={`w-full px-6 py-4 flex items-center justify-between transition-all duration-700 ${
          isPhase2 ? 'opacity-0 -translate-y-6 pointer-events-none' : 'opacity-100'
        }`}
      >
        {/* Left: Trail Compass & Dynamic Organic Terrain Guide */}
        <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-full pointer-events-auto border border-[#8BB2DE]/25">
          <Compass className="w-4 h-4 text-[#8BB2DE] animate-spin" style={{ animationDuration: '24s' }} />
          <div className="text-xs tracking-wider">
            <span className="text-[#8BB2DE] font-semibold">TRAIL:</span>{' '}
            <span className="text-[#F7F7F2] font-mono">{depthMeters}m</span>
            <span className="hidden sm:inline text-[#F7F7F2]/60 ml-2">· {trailStatus}</span>
          </div>
          <div className="w-14 h-1.5 bg-[#10201D] rounded-full overflow-hidden border border-[#3D5F58]/50">
            <div
              className="h-full bg-gradient-to-r from-[#8BB2DE] to-[#E97B77] transition-all duration-150"
              style={{ width: `${Math.min(100, (progress / 0.88) * 100)}%` }}
            />
          </div>
        </div>

        {/* Center: Minimal Chapter Trail */}
        <nav className="hidden md:flex items-center gap-1.5 glass-panel px-3 py-1.5 rounded-full pointer-events-auto">
          {[
            { name: 'Entrance', p: 0.05 },
            { name: 'Home', p: 0.25 },
            { name: 'About', p: 0.49 },
            { name: 'Timeline', p: 0.72 },
            { name: 'The Clearing', p: 0.88 },
          ].map((ch) => {
            const isActive = currentChapter === ch.name;
            return (
              <button
                key={ch.name}
                onClick={() => onJumpToProgress(ch.p)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-[#8BB2DE] text-[#10201D] shadow-sm font-semibold'
                    : 'text-[#F7F7F2]/70 hover:text-[#F7F7F2] hover:bg-[#3D5F58]/40'
                }`}
              >
                {ch.name}
              </button>
            );
          })}
        </nav>

        {/* Right: Audio FX & Skip to Clearing */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={handleToggleAudio}
            className="flex items-center gap-1.5 glass-panel px-3 py-2 rounded-full text-xs font-medium text-[#F7F7F2] hover:bg-[#3D5F58]/50 transition-colors border border-[#8BB2DE]/20"
            title="Toggle procedural forest soundscape"
          >
            {isAudioActive ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#8BB2DE] animate-pulse" />
                <span className="hidden sm:inline text-[#8BB2DE]">Forest Audio ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#F7F7F2]/60" />
                <span className="hidden sm:inline text-[#F7F7F2]/60">Sound FX</span>
              </>
            )}
          </button>

          <button
            onClick={() => onJumpToProgress(0.92)}
            className="hidden sm:flex items-center gap-1 glass-panel px-3.5 py-2 rounded-full text-xs font-medium text-[#E97B77] hover:bg-[#E97B77]/20 border border-[#E97B77]/30 transition-colors"
          >
            <span>Skip to Clearing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* --- SPATIAL REVEALS AROUND SPLINE CURVES --- */}
      <div className="relative flex-1 flex items-center justify-center p-4">
        {/* WAYPOINT 0: ENTRANCE */}
        {entranceOpacity > 0.01 && (
          <div
            className="absolute max-w-xl text-center px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: entranceOpacity,
              transform: `scale(${0.95 + entranceOpacity * 0.05}) translateY(${progress * 60}px)`,
            }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10201D]/80 border border-[#8BB2DE]/30 text-[#8BB2DE] text-xs uppercase tracking-widest mb-4">
              <Trees className="w-3.5 h-3.5" />
              <span>Sanctuary of Open Source</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F7F7F2] tracking-tight mb-4">
              Step Into The Forest
            </h1>
            <p className="text-sm sm:text-base text-[#F7F7F2]/80 leading-relaxed max-w-md mx-auto mb-8">
              The camera is your eyes. Follow the winding organic trail through the fog to uncover the story, rules, and milestones around every bend.
            </p>
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-panel border border-[#8BB2DE]/40 text-[#F7F7F2] text-xs sm:text-sm font-medium animate-bounce">
              <ChevronDown className="w-4 h-4 text-[#8BB2DE]" />
              <span>Scroll to walk along the winding trail</span>
            </div>
          </div>
        )}

        {/* WAYPOINT 1: HOME (REVEALED AROUND BEND 1) */}
        {homeOpacity > 0.01 && (
          <div
            className="absolute max-w-2xl text-center px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: homeOpacity,
              transform: `translateY(${homeTranslateY}px) scale(${0.9 + homeOpacity * 0.1})`,
            }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10201D]/80 border border-[#8BB2DE]/40 text-[#8BB2DE] text-xs font-semibold tracking-wider uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>October 1 – 31, 2026</span>
            </div>
            
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#F7F7F2] tracking-tight glow-powder-blue mb-4 uppercase">
              Hacktoberfest
              <span className="block text-2xl sm:text-3xl font-mono text-[#8BB2DE] tracking-widest mt-1">
                2026 EDITION
              </span>
            </h2>

            <p className="text-sm sm:text-lg text-[#F7F7F2]/90 leading-relaxed max-w-lg mx-auto mb-6">
              The 13th annual global celebration bringing developers, designers, and open-source stewards together under the digital canopy.
            </p>

            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-6">
              <div className="glass-panel p-3 rounded-xl border border-[#8BB2DE]/20 text-center">
                <div className="text-xl sm:text-2xl font-bold text-[#F7F7F2]">4 PRs</div>
                <div className="text-[10px] sm:text-xs text-[#8BB2DE] uppercase tracking-wider">Goal Required</div>
              </div>
              <div className="glass-panel p-3 rounded-xl border border-[#8BB2DE]/20 text-center">
                <div className="text-xl sm:text-2xl font-bold text-[#F7F7F2]">150k+</div>
                <div className="text-[10px] sm:text-xs text-[#8BB2DE] uppercase tracking-wider">Participants</div>
              </div>
              <div className="glass-panel p-3 rounded-xl border border-[#E97B77]/30 text-center">
                <div className="text-xl sm:text-2xl font-bold text-[#E97B77]">1 Tree</div>
                <div className="text-[10px] sm:text-xs text-[#E97B77] uppercase tracking-wider">Or Digital Badge</div>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-xs text-[#8BB2DE] italic">
              <CornerDownRight className="w-3.5 h-3.5 animate-pulse" />
              <span>Walk deeper down the right bend to discover the core pillars...</span>
            </div>
          </div>
        )}

        {/* WAYPOINT 2: ABOUT (DISCOVERED IN SECLUDED MISTY ALCOVE) */}
        {aboutOpacity > 0.01 && (
          <div
            className="absolute max-w-3xl px-4 sm:px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: aboutOpacity,
              transform: `translateY(${aboutTranslateY}px) scale(${0.92 + aboutOpacity * 0.08})`,
            }}
          >
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10201D]/80 border border-[#E97B77]/40 text-[#E97B77] text-xs font-semibold tracking-wider uppercase mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Destination 2 · Sanctuary Values</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F7F7F2] tracking-tight">
                The Pillars of Contribution
              </h2>
              <p className="text-xs sm:text-sm text-[#F7F7F2]/80 mt-1">
                Embedded deep within the secluded woods are four timeless principles:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="glass-panel p-4 rounded-xl border border-[#8BB2DE]/20 hover:border-[#8BB2DE]/50 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#3D5F58]/60 flex items-center justify-center text-[#8BB2DE]">
                    <GitPullRequest className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#F7F7F2]">4 Valid Pull Requests</h3>
                </div>
                <p className="text-xs text-[#F7F7F2]/75 leading-relaxed">
                  Submit 4 pull/merge requests between October 1 and 31 in any registered open source repository on GitHub or GitLab.
                </p>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-[#E97B77]/25 hover:border-[#E97B77]/50 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#3D5F58]/60 flex items-center justify-center text-[#E97B77]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#F7F7F2]">Quality Over Quantity</h3>
                </div>
                <p className="text-xs text-[#F7F7F2]/75 leading-relaxed">
                  Spam, typo fixes, or low-effort submissions are pruned by maintainers. Focus on genuine bugfixes, features, or documentation.
                </p>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-[#8BB2DE]/20 hover:border-[#8BB2DE]/50 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#3D5F58]/60 flex items-center justify-center text-[#8BB2DE]">
                    <Award className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#F7F7F2]">Plant Real Trees</h3>
                </div>
                <p className="text-xs text-[#F7F7F2]/75 leading-relaxed">
                  Completers can elect to have a real tree planted in the Hacktoberfest forest canopy via Tree-Nation, or claim digital badges.
                </p>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-[#8BB2DE]/20 hover:border-[#8BB2DE]/50 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#3D5F58]/60 flex items-center justify-center text-[#8BB2DE]">
                    <Globe className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#F7F7F2]">Global Inclusivity</h3>
                </div>
                <p className="text-xs text-[#F7F7F2]/75 leading-relaxed">
                  Welcoming coders of all skill levels, from first-time committers to seasoned maintainers across 150+ nations.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* WAYPOINT 3: TIMELINE (ALONG THE S-BEND TRAIL) */}
        {timelineOpacity > 0.01 && (
          <div
            className="absolute max-w-3xl w-full px-4 sm:px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: timelineOpacity,
              transform: `translateY(${timelineTranslateY}px) scale(${0.92 + timelineOpacity * 0.08})`,
            }}
          >
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10201D]/80 border border-[#8BB2DE]/40 text-[#8BB2DE] text-xs font-semibold tracking-wider uppercase mb-2">
                <span>Destination 3 · The Journey Milestones</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F7F7F2] tracking-tight">
                The Trail of 2026
              </h2>
              <p className="text-xs sm:text-sm text-[#F7F7F2]/80 mt-1">
                Walk through each milestone as the trail winds past mossy boulders:
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  date: 'SEP 15 – 30',
                  title: 'Pre-Event Warmup & Registration',
                  desc: 'Register GitHub account, browse participating open issues with `hacktoberfest` topic.',
                  accent: 'border-[#8BB2DE]/30 text-[#8BB2DE]',
                  badge: 'WARM-UP',
                },
                {
                  date: 'OCT 01',
                  title: 'The Forest Awakens · Official Kickoff',
                  desc: 'PR submissions open worldwide at 00:00 UTC. The sprint commences.',
                  accent: 'border-[#E97B77]/40 text-[#E97B77]',
                  badge: 'KICKOFF',
                },
                {
                  date: 'OCT 01 – 31',
                  title: 'The Contribution Sprint',
                  desc: 'Author 4 accepted PRs. Maintainers review for standards and quality tags.',
                  accent: 'border-[#8BB2DE]/30 text-[#8BB2DE]',
                  badge: 'SPRINT',
                },
                {
                  date: 'NOV 01 – 07',
                  title: 'Maintainer Validation Window',
                  desc: '7-day cooldown period ensuring all PRs are properly reviewed and accepted.',
                  accent: 'border-[#8BB2DE]/30 text-[#8BB2DE]',
                  badge: 'REVIEW',
                },
                {
                  date: 'NOV 08 ONWARD',
                  title: 'Rewards & Tree Planting Distribution',
                  desc: 'Badge issuance, Holopin digital stickers, and Tree-Nation certificates dispatched.',
                  accent: 'border-[#E53927]/40 text-[#E53927]',
                  badge: 'CELEBRATION',
                },
              ].map((m, idx) => (
                <div
                  key={idx}
                  className="glass-panel p-3.5 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-[#3D5F58]/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${m.accent}`}>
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
          </div>
        )}

        {/* WAYPOINT 4: THE CLEARING TRANSITION */}
        {clearingOpacity > 0.01 && (
          <div
            className="absolute max-w-xl text-center px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: clearingOpacity,
              transform: `scale(${0.95 + clearingOpacity * 0.05})`,
            }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3D5F58]/60 border border-[#8BB2DE]/40 text-[#8BB2DE] text-xs font-semibold tracking-wider uppercase mb-4 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Forest Canopy Opens</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#F7F7F2] tracking-tight glow-powder-blue mb-4">
              You Have Reached The Clearing
            </h2>
            <p className="text-sm sm:text-base text-[#F7F7F2]/90 leading-relaxed mb-6">
              The trail opens into warm cream sunlight. Welcome to the central Hacktoberfest 2026 sanctuary hub.
            </p>
            <button
              onClick={() => onJumpToProgress(0.93)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8BB2DE] to-[#E97B77] text-[#10201D] font-bold text-sm shadow-lg hover:brightness-110 transition-all"
            >
              <span>Enter Sanctuary Hub</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* --- BOTTOM SCROLL INVITATION INDICATOR --- */}
      <footer
        className={`w-full py-4 text-center transition-all duration-700 pointer-events-none ${
          isPhase2 || progress > 0.88 ? 'opacity-0 translate-y-4' : 'opacity-100'
        }`}
      >
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F7F7F2]/60 tracking-wider">
          <span className="w-2 h-2 rounded-full bg-[#8BB2DE] animate-ping" />
          <span>Keep scrolling to follow the winding forest trail</span>
        </div>
      </footer>
    </div>
  );
};
