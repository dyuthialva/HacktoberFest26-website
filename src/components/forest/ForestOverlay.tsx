
'use client';

import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  Compass,
  ChevronDown,
  Sparkles,
  Trees,
  ArrowRight,
  ShieldCheck,
  GitPullRequest,
  Award,
  Globe,
  CornerDownRight,
} from 'lucide-react';
import { audioManager } from './AudioManager';

interface ForestOverlayProps {
  progress: number;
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

  // =========================================================
  // PROGRESSIVE REVEALS
  // =========================================================

  const entranceOpacity = Math.max(
    0,
    Math.min(1, (0.13 - progress) / 0.07)
  );

  const homeDistance = Math.abs(progress - 0.25);
  const homeOpacity = Math.max(
    0,
    Math.min(1, 1 - homeDistance / 0.09)
  );
  const homeTranslateY = (progress - 0.25) * 110;

  const aboutDistance = Math.abs(progress - 0.49);
  const aboutOpacity = Math.max(
    0,
    Math.min(1, 1 - aboutDistance / 0.10)
  );
  const aboutTranslateY = (progress - 0.49) * 110;

  const timelineDistance = Math.abs(progress - 0.72);
  const timelineOpacity = Math.max(
    0,
    Math.min(1, 1 - timelineDistance / 0.09)
  );
  const timelineTranslateY = (progress - 0.72) * 110;

  const clearingOpacity =
    Math.max(0, Math.min(1, (progress - 0.82) / 0.06)) *
    Math.max(0, Math.min(1, (0.95 - progress) / 0.05));

  const depthMeters = Math.round(progress * 450);

  // =========================================================
  // TRAIL STATUS
  // =========================================================

  const trailStatus =
    progress < 0.14
      ? 'Entering Narrow Forest Opening'
      : progress < 0.20
      ? 'Curving Left around Leaning Pines'
      : progress < 0.36
      ? 'Home Glade · Hacktoberfest 2026'
      : progress < 0.42
      ? 'Descending into Misty Hollow'
      : progress < 0.58
      ? 'Secluded Alcove · 4 Pillars'
      : progress < 0.65
      ? 'Climbing Mossy Ridge'
      : progress < 0.82
      ? 'S-Bend Trail · 2026 Milestones'
      : progress < 0.90
      ? 'Canopy Opening into The Clearing'
      : 'Sanctuary Hub';

  const currentChapter =
    progress < 0.15
      ? 'Entrance'
      : progress < 0.37
      ? 'Home'
      : progress < 0.61
      ? 'About'
      : progress < 0.83
      ? 'Timeline'
      : progress < 0.90
      ? 'The Clearing'
      : 'Sanctuary';

  const isPhase2 = progress >= 0.90;

  // =========================================================
  // TEXT SHADOWS
  // =========================================================

  const headingShadow = {
    textShadow:
      '0 2px 12px rgba(0,0,0,0.95), 0 4px 30px rgba(0,0,0,0.75)',
  };

  const bodyShadow = {
    textShadow:
      '0 2px 8px rgba(0,0,0,0.95), 0 3px 16px rgba(0,0,0,0.65)',
  };

  const accentShadow = {
    textShadow:
      '0 2px 8px rgba(0,0,0,0.9), 0 0 14px rgba(182,227,136,0.25)',
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between overflow-hidden">

      {/* =========================================================
          TOP HUD
      ========================================================= */}

      <header
        className={`w-full px-6 py-4 flex items-center justify-between transition-all duration-700 ${
          isPhase2
            ? 'opacity-0 -translate-y-6 pointer-events-none'
            : 'opacity-100'
        }`}
      >

        {/* TRAIL HUD */}

        <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-full pointer-events-auto border border-[#8EDB72]/30 bg-[#071A12]/70">

          <Compass
            className="w-4 h-4 text-[#8EDB72] animate-spin"
            style={{ animationDuration: '24s' }}
          />

          <div className="text-xs tracking-wider">

            <span
              className="text-[#B6E388] font-semibold"
              style={accentShadow}
            >
              TRAIL:
            </span>{' '}

            <span className="text-[#FFFBEA] font-mono">
              {depthMeters}m
            </span>

            <span
              className="hidden sm:inline text-[#F1F4DC]/80 ml-2"
              style={bodyShadow}
            >
              · {trailStatus}
            </span>

          </div>

          <div className="w-14 h-1.5 bg-[#071A12] rounded-full overflow-hidden border border-[#4FAF68]/60">

            <div
              className="h-full bg-gradient-to-r from-[#8EDB72] to-[#B6E388] transition-all duration-150"
              style={{
                width: `${Math.min(
                  100,
                  (progress / 0.88) * 100
                )}%`,
              }}
            />

          </div>

        </div>


        {/* CHAPTER NAVIGATION */}

        <nav className="hidden md:flex items-center gap-1.5 glass-panel px-3 py-1.5 rounded-full pointer-events-auto bg-[#071A12]/70">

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
                    ? 'bg-[#8EDB72] text-[#071A12] shadow-sm font-semibold'
                    : 'text-[#DDF5C8] hover:text-[#FFFBEA] hover:bg-[#285C3B]/70'
                }`}
              >
                {ch.name}
              </button>
            );

          })}

        </nav>


        {/* AUDIO / CLEARING */}

        <div className="flex items-center gap-2 pointer-events-auto">

          <button
            onClick={handleToggleAudio}
            className="flex items-center gap-1.5 glass-panel px-3 py-2 rounded-full text-xs font-medium text-[#FFFBEA] hover:bg-[#285C3B]/70 transition-colors border border-[#8EDB72]/30 bg-[#071A12]/70"
            title="Toggle procedural forest soundscape"
          >

            {isAudioActive ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#8EDB72] animate-pulse" />

                <span className="hidden sm:inline text-[#B6E388]">
                  Forest Audio ON
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#F1F4DC]/70" />

                <span className="hidden sm:inline text-[#F1F4DC]/80">
                  Sound FX
                </span>
              </>
            )}

          </button>


          <button
            onClick={() => onJumpToProgress(0.92)}
            className="hidden sm:flex items-center gap-1 glass-panel px-3.5 py-2 rounded-full text-xs font-medium text-[#E97B77] hover:bg-[#E97B77]/20 border border-[#E97B77]/40 bg-[#071A12]/70 transition-colors"
          >
            <span>Skip to Clearing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

        </div>

      </header>


      {/* =========================================================
          SPATIAL CONTENT
      ========================================================= */}

      <div className="relative flex-1 flex items-center justify-center p-4">


        {/* =====================================================
            ENTRANCE
        ===================================================== */}

        {entranceOpacity > 0.01 && (
          <div
            className="absolute max-w-xl text-center px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: entranceOpacity,
              transform: `
                scale(${0.95 + entranceOpacity * 0.05})
                translateY(${progress * 60}px)
              `,
            }}
          >

            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071A12]/90 border border-[#8EDB72]/40 text-[#B6E388] text-xs uppercase tracking-widest mb-4"
              style={accentShadow}
            >
              <Trees className="w-3.5 h-3.5" />

              <span>
                Sanctuary of Open Source
              </span>

            </div>


            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#FFFBEA] tracking-tight mb-4"
              style={headingShadow}
            >
              Step Into The Forest
            </h1>


            <p
              className="text-sm sm:text-base text-[#F1F4DC] leading-relaxed max-w-md mx-auto mb-8"
              style={bodyShadow}
            >
              The camera is your eyes. Follow the winding organic trail
              through the fog to uncover the story, rules, and milestones
              around every bend.
            </p>


            <div
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-panel border border-[#8EDB72]/50 bg-[#071A12]/75 text-[#FFFBEA] text-xs sm:text-sm font-medium animate-bounce"
              style={bodyShadow}
            >

              <ChevronDown className="w-4 h-4 text-[#8EDB72]" />

              <span>
                Scroll to walk along the winding trail
              </span>

            </div>

          </div>
        )}


        {/* =====================================================
            HOME
        ===================================================== */}

        {homeOpacity > 0.01 && (
          <div
            className="absolute max-w-2xl text-center px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: homeOpacity,
              transform: `
                translateY(${homeTranslateY}px)
                scale(${0.9 + homeOpacity * 0.1})
              `,
            }}
          >

            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071A12]/90 border border-[#8EDB72]/40 text-[#FFFBEA] text-xs font-semibold tracking-wider uppercase mb-3"
              style={accentShadow}
            >

              <Sparkles className="w-3.5 h-3.5" />

              <span>
                October 1 – 31, 2026
              </span>

            </div>


            <h2
              className="text-4xl sm:text-6xl md:text-7xl font-black text-[#FFFBEA] tracking-tight glow-powder-blue mb-4 uppercase"
              style={headingShadow}
            >

              Hacktoberfest

              <span
                className="block text-2xl sm:text-3xl font-mono text-[#FFFBEA] tracking-widest mt-1"
                style={accentShadow}
              >
                2026 EDITION
              </span>

            </h2>


            <p
              className="text-sm sm:text-lg text-[#F1F4DC] leading-relaxed max-w-lg mx-auto mb-6"
              style={bodyShadow}
            >
              The 13th annual global celebration bringing developers,
              designers, and open-source stewards together under the
              digital canopy.
            </p>


            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-6">

              <div className="glass-panel p-3 rounded-xl border border-[#8EDB72]/30 bg-[#071A12]/75 text-center">

                <div
                  className="text-xl sm:text-2xl font-bold text-[#FFFBEA]"
                  style={headingShadow}
                >
                  4 PRs
                </div>

                <div className="text-[10px] sm:text-xs text-[#8EDB72] uppercase tracking-wider">
                  Goal Required
                </div>

              </div>


              <div className="glass-panel p-3 rounded-xl border border-[#8EDB72]/30 bg-[#071A12]/75 text-center">

                <div
                  className="text-xl sm:text-2xl font-bold text-[#FFFBEA]"
                  style={headingShadow}
                >
                  150k+
                </div>

                <div className="text-[10px] sm:text-xs text-[#B6E388] uppercase tracking-wider">
                  Participants
                </div>

              </div>


              <div className="glass-panel p-3 rounded-xl border border-[#E97B77]/40 bg-[#071A12]/75 text-center">

                <div
                  className="text-xl sm:text-2xl font-bold text-[#E97B77]"
                  style={headingShadow}
                >
                  1 Tree
                </div>

                <div className="text-[10px] sm:text-xs text-[#E97B77] uppercase tracking-wider">
                  Or Digital Badge
                </div>

              </div>

            </div>


            <div
              className="inline-flex items-center gap-2 text-xs text-[#B6E388] italic"
              style={accentShadow}
            >

              <CornerDownRight className="w-3.5 h-3.5 animate-pulse" />

              <span>
                Walk deeper down the right bend to discover the core pillars...
              </span>

            </div>

          </div>
        )}


        {/* =====================================================
            ABOUT
        ===================================================== */}

        {aboutOpacity > 0.01 && (
          <div
            className="absolute max-w-3xl px-4 sm:px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: aboutOpacity,
              transform: `
                translateY(${aboutTranslateY}px)
                scale(${0.92 + aboutOpacity * 0.08})
              `,
            }}
          >

            <div className="text-center mb-6">

              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071A12]/90 border border-[#E97B77]/50 text-[#E97B77] text-xs font-semibold tracking-wider uppercase mb-2"
                style={accentShadow}
              >

                <ShieldCheck className="w-3.5 h-3.5" />

                <span>
                  Destination 2 · Sanctuary Values
                </span>

              </div>


              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FFFBEA] tracking-tight"
                style={headingShadow}
              >
                The Pillars of Contribution
              </h2>


              <p
                className="text-xs sm:text-sm text-[#F1F4DC] mt-1"
                style={bodyShadow}
              >
                Embedded deep within the secluded woods are four timeless principles:
              </p>

            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">

              {/* CARD 1 */}

              <div className="glass-panel p-4 rounded-xl border border-[#8EDB72]/30 bg-[#071A12]/75 hover:border-[#8EDB72]/60 transition-all">

                <div className="flex items-center gap-3 mb-2">

                  <div className="w-8 h-8 rounded-lg bg-[#285C3B]/80 flex items-center justify-center text-[#8EDB72]">

                    <GitPullRequest className="w-4 h-4" />

                  </div>

                  <h3
                    className="text-sm sm:text-base font-bold text-[#FFFBEA]"
                    style={headingShadow}
                  >
                    4 Valid Pull Requests
                  </h3>

                </div>

                <p
                  className="text-xs text-[#F1F4DC] leading-relaxed"
                  style={bodyShadow}
                >
                  Submit 4 pull/merge requests between October 1 and 31
                  in any registered open source repository on GitHub or GitLab.
                </p>

              </div>


              {/* CARD 2 */}

              <div className="glass-panel p-4 rounded-xl border border-[#E97B77]/30 bg-[#071A12]/75 hover:border-[#E97B77]/60 transition-all">

                <div className="flex items-center gap-3 mb-2">

                  <div className="w-8 h-8 rounded-lg bg-[#285C3B]/80 flex items-center justify-center text-[#E97B77]">

                    <ShieldCheck className="w-4 h-4" />

                  </div>

                  <h3
                    className="text-sm sm:text-base font-bold text-[#FFFBEA]"
                    style={headingShadow}
                  >
                    Quality Over Quantity
                  </h3>

                </div>

                <p
                  className="text-xs text-[#F1F4DC] leading-relaxed"
                  style={bodyShadow}
                >
                  Spam, typo fixes, or low-effort submissions are pruned
                  by maintainers. Focus on genuine bugfixes, features, or documentation.
                </p>

              </div>


              {/* CARD 3 */}

              <div className="glass-panel p-4 rounded-xl border border-[#8EDB72]/30 bg-[#071A12]/75 hover:border-[#8EDB72]/60 transition-all">

                <div className="flex items-center gap-3 mb-2">

                  <div className="w-8 h-8 rounded-lg bg-[#285C3B]/80 flex items-center justify-center text-[#8EDB72]">

                    <Award className="w-4 h-4" />

                  </div>

                  <h3
                    className="text-sm sm:text-base font-bold text-[#FFFBEA]"
                    style={headingShadow}
                  >
                    Plant Real Trees
                  </h3>

                </div>

                <p
                  className="text-xs text-[#F1F4DC] leading-relaxed"
                  style={bodyShadow}
                >
                  Completers can elect to have a real tree planted in
                  the Hacktoberfest forest canopy via Tree-Nation,
                  or claim digital badges.
                </p>

              </div>


              {/* CARD 4 */}

              <div className="glass-panel p-4 rounded-xl border border-[#8EDB72]/30 bg-[#071A12]/75 hover:border-[#8EDB72]/60 transition-all">

                <div className="flex items-center gap-3 mb-2">

                  <div className="w-8 h-8 rounded-lg bg-[#285C3B]/80 flex items-center justify-center text-[#8EDB72]">

                    <Globe className="w-4 h-4" />

                  </div>

                  <h3
                    className="text-sm sm:text-base font-bold text-[#FFFBEA]"
                    style={headingShadow}
                  >
                    Global Inclusivity
                  </h3>

                </div>

                <p
                  className="text-xs text-[#F1F4DC] leading-relaxed"
                  style={bodyShadow}
                >
                  Welcoming coders of all skill levels, from first-time
                  committers to seasoned maintainers across 150+ nations.
                </p>

              </div>

            </div>

          </div>
        )}


        {/* =====================================================
            TIMELINE
        ===================================================== */}

        {timelineOpacity > 0.01 && (
          <div
            className="absolute max-w-3xl w-full px-4 sm:px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: timelineOpacity,
              transform: `
                translateY(${timelineTranslateY}px)
                scale(${0.92 + timelineOpacity * 0.08})
              `,
            }}
          >

            <div className="text-center mb-6">

              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071A12]/90 border border-[#8EDB72]/50 text-[#8EDB72] text-xs font-semibold tracking-wider uppercase mb-2"
                style={accentShadow}
              >

                <span>
                  Destination 3 · The Journey Milestones
                </span>

              </div>


              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FFFBEA] tracking-tight"
                style={headingShadow}
              >
                The Trail of 2026
              </h2>


              <p
                className="text-xs sm:text-sm text-[#F1F4DC] mt-1"
                style={bodyShadow}
              >
                Walk through each milestone as the trail winds past mossy boulders:
              </p>

            </div>


            <div className="space-y-2.5">

              {[
                {
                  date: 'SEP 15 – 30',
                  title: 'Pre-Event Warmup & Registration',
                  desc: 'Register GitHub account, browse participating open issues with `hacktoberfest` topic.',
                  accent: 'border-[#8EDB72]/40 text-[#8EDB72]',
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
                  accent: 'border-[#8EDB72]/40 text-[#8EDB72]',
                  badge: 'SPRINT',
                },
                {
                  date: 'NOV 01 – 07',
                  title: 'Maintainer Validation Window',
                  desc: '7-day cooldown period ensuring all PRs are properly reviewed and accepted.',
                  accent: 'border-[#B6E388]/40 text-[#B6E388]',
                  badge: 'REVIEW',
                },
                {
                  date: 'NOV 08 ONWARD',
                  title: 'Rewards & Tree Planting Distribution',
                  desc: 'Badge issuance, Holopin digital stickers, and Tree-Nation certificates dispatched.',
                  accent: 'border-[#E97B77]/40 text-[#E97B77]',
                  badge: 'CELEBRATION',
                },
              ].map((m, idx) => (

                <div
                  key={idx}
                  className="glass-panel p-3.5 rounded-xl border bg-[#071A12]/75 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-[#285C3B]/50 transition-colors"
                >

                  <div className="flex items-center gap-3">

                    <span
                      className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${m.accent}`}
                    >
                      {m.date}
                    </span>

                    <div>

                      <h4
                        className="text-sm font-bold text-[#FFFBEA]"
                        style={headingShadow}
                      >
                        {m.title}
                      </h4>

                      <p
                        className="text-xs text-[#F1F4DC]"
                        style={bodyShadow}
                      >
                        {m.desc}
                      </p>

                    </div>

                  </div>


                  <span className="text-[10px] font-mono text-[#B6E388] bg-[#071A12] px-2 py-1 rounded border border-[#8EDB72]/30 self-end sm:self-center">
                    {m.badge}
                  </span>

                </div>

              ))}

            </div>

          </div>
        )}


        {/* =====================================================
            CLEARING
        ===================================================== */}

        {clearingOpacity > 0.01 && (
          <div
            className="absolute max-w-xl text-center px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: clearingOpacity,
              transform: `scale(${0.95 + clearingOpacity * 0.05})`,
            }}
          >

            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#285C3B]/80 border border-[#B6E388]/50 text-[#B6E388] text-xs font-semibold tracking-wider uppercase mb-4 animate-pulse"
              style={accentShadow}
            >

              <Sparkles className="w-3.5 h-3.5" />

              <span>
                Forest Canopy Opens
              </span>

            </div>


            <h2
              className="text-3xl sm:text-5xl font-black text-[#FFFBEA] tracking-tight glow-powder-blue mb-4"
              style={headingShadow}
            >
              You Have Reached The Clearing
            </h2>


            <p
              className="text-sm sm:text-base text-[#F1F4DC] leading-relaxed mb-6"
              style={bodyShadow}
            >
              The trail opens into warm cream sunlight. Welcome to
              the central Hacktoberfest 2026 sanctuary hub.
            </p>


            <button
              onClick={() => onJumpToProgress(0.93)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8EDB72] to-[#B6E388] text-[#071A12] font-bold text-sm shadow-lg hover:brightness-110 transition-all"
            >

              <span>
                Enter Sanctuary Hub
              </span>

              <ArrowRight className="w-4 h-4" />

            </button>

          </div>
        )}

      </div>


      {/* =========================================================
          BOTTOM SCROLL INDICATOR
      ========================================================= */}

      <footer
        className={`w-full py-4 text-center transition-all duration-700 pointer-events-none ${
          isPhase2 || progress > 0.88
            ? 'opacity-0 translate-y-4'
            : 'opacity-100'
        }`}
      >

        <div
          className="inline-flex items-center gap-2 text-xs font-mono text-[#F1F4DC]/80 tracking-wider"
          style={bodyShadow}
        >

          <span className="w-2 h-2 rounded-full bg-[#8EDB72] animate-ping" />

          <span>
            Keep scrolling to follow the winding forest trail
          </span>

        </div>

      </footer>

    </div>
  );
};
