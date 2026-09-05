'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX, Compass, ChevronDown, Trees, ArrowRight, Sparkles, CornerDownRight } from 'lucide-react';
import { audioManager } from './AudioManager';
import {
  HomeContent,
  ScheduleContent,
  AboutContent,
  GalleryContent,
  LeaderboardContent,
  ContactContent,
  EventRegistrationContent,
} from './waypoints';

interface ForestOverlayProps {
  progress: number; // 0.0 to 1.0
  onJumpToProgress: (target: number) => void;
}

/**
 * WAYPOINT PROGRESS MAP
 * ---------------------
 * The progress value (0→1) maps to a scroll-driven walk through
 * the 3D forest. Each waypoint has a peak visibility position and
 * a fade-in/fade-out radius.
 *
 * Entrance:         0.00 – 0.08
 * Home:             peak 0.13, radius 0.055
 * Schedule:         peak 0.23, radius 0.055
 * About:            peak 0.33, radius 0.055
 * Gallery:          peak 0.43, radius 0.055
 * Leaderboard:      peak 0.53, radius 0.055
 * Contact:          peak 0.63, radius 0.055
 * Event & Reg:      peak 0.73, radius 0.055
 * The Clearing:     0.82 – 0.93
 * Phase 2 takeover: 0.94+
 */

// All 7 waypoints defined as a config array for easy tuning
const WAYPOINTS = [
  { name: 'Home', peak: 0.13, radius: 0.055, navProgress: 0.13 },
  { name: 'Schedule', peak: 0.23, radius: 0.055, navProgress: 0.23 },
  { name: 'About', peak: 0.33, radius: 0.055, navProgress: 0.33 },
  { name: 'Gallery', peak: 0.43, radius: 0.055, navProgress: 0.43 },
  { name: 'Leaderboard', peak: 0.53, radius: 0.055, navProgress: 0.53 },
  { name: 'Contact', peak: 0.63, radius: 0.055, navProgress: 0.63 },
  { name: 'Event & Registration', peak: 0.73, radius: 0.055, navProgress: 0.73 },
] as const;

// Helper: compute opacity and translateY for a waypoint
function waypointStyle(progress: number, peak: number, radius: number) {
  const distance = Math.abs(progress - peak);
  const opacity = Math.max(0, Math.min(1, 1 - distance / radius));
  const translateY = (progress - peak) * 110;
  const scale = 0.94 + opacity * 0.06;
  return { opacity, translateY, scale };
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

  // --- Entrance ---
  const entranceOpacity = Math.max(0, Math.min(1, (0.08 - progress) / 0.05));

  // --- 7 Waypoints ---
  const wp = WAYPOINTS.map((w) => waypointStyle(progress, w.peak, w.radius));

  // --- The Clearing ---
  const clearingOpacity =
    Math.max(0, Math.min(1, (progress - 0.80) / 0.04)) *
    Math.max(0, Math.min(1, (0.94 - progress) / 0.03));

  // Current depth in meters
  const depthMeters = Math.round(progress * 700);

  // Trail status descriptions
  const trailStatus =
    progress < 0.08 ? 'Entering Narrow Forest Opening' :
    progress < 0.18 ? 'Home Glade · Hacktoberfest 2026' :
    progress < 0.28 ? 'Schedule Clearing · 2026 Milestones' :
    progress < 0.38 ? 'Secluded Alcove · About & Values' :
    progress < 0.48 ? 'Gallery Grove · Ecosystem Showcase' :
    progress < 0.58 ? 'Leaderboard Summit · Global Rankings' :
    progress < 0.68 ? 'Community Hearth · Contact & Support' :
    progress < 0.78 ? 'Event Altar · Registration Passport' :
    progress < 0.94 ? 'Canopy Opening · The Clearing' : 'Sanctuary Hub';

  // Current chapter for nav highlighting
  const currentChapter =
    progress < 0.08 ? 'Entrance' :
    progress < 0.18 ? 'Home' :
    progress < 0.28 ? 'Schedule' :
    progress < 0.38 ? 'About' :
    progress < 0.48 ? 'Gallery' :
    progress < 0.58 ? 'Leaderboard' :
    progress < 0.68 ? 'Contact' :
    progress < 0.78 ? 'Event & Registration' :
    progress < 0.94 ? 'The Clearing' : 'Sanctuary';

  const isPhase2 = progress >= 0.94;

  // Navigation chapters for the top bar
  const navChapters = [
    { name: 'Entrance', p: 0.02 },
    ...WAYPOINTS.map((w) => ({ name: w.name, p: w.navProgress })),
    { name: 'The Clearing', p: 0.85 },
  ];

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

        {/* Center: Chapter Trail Navigation */}
        <nav className="hidden lg:flex items-center gap-1 glass-panel px-2 py-1.5 rounded-full pointer-events-auto">
          {navChapters.map((ch) => {
            const isActive = currentChapter === ch.name;
            return (
              <button
                key={ch.name}
                onClick={() => onJumpToProgress(ch.p)}
                className={`px-2.5 py-1 text-[10px] font-medium rounded-full transition-all duration-300 ${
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

        {/* Medium screens: abbreviated nav */}
        <nav className="hidden md:flex lg:hidden items-center gap-1 glass-panel px-2 py-1.5 rounded-full pointer-events-auto">
          {[
            { name: 'Entrance', p: 0.03 },
            { name: 'Home', p: 0.14 },
            { name: 'Schedule', p: 0.23 },
            { name: 'About', p: 0.32 },
            { name: 'Gallery', p: 0.41 },
            { name: 'More ↓', p: 0.50 },
            { name: 'Clearing', p: 0.82 },
          ].map((ch) => {
            const isActive = currentChapter === ch.name;
            return (
              <button
                key={ch.name}
                onClick={() => onJumpToProgress(ch.p)}
                className={`px-2 py-1 text-[10px] font-medium rounded-full transition-all duration-300 ${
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
            onClick={() => onJumpToProgress(0.96)}
            className="hidden sm:flex items-center gap-1 glass-panel px-3.5 py-2 rounded-full text-xs font-medium text-[#E97B77] hover:bg-[#E97B77]/20 border border-[#E97B77]/30 transition-colors"
          >
            <span>Skip to Clearing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* --- SPATIAL REVEALS AROUND SPLINE CURVES --- */}
      <div className="relative flex-1 flex items-center justify-center p-4">
        {/* ENTRANCE */}
        {entranceOpacity > 0.01 && (
          <div
            className="absolute max-w-xl text-center px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: entranceOpacity,
              transform: `scale(${0.95 + entranceOpacity * 0.05}) translateY(${progress * 80}px)`,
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

        {/* WAYPOINT 1: HOME */}
        {wp[0].opacity > 0.01 && (
          <div
            className="absolute max-w-2xl text-center px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: wp[0].opacity,
              transform: `translateY(${wp[0].translateY}px) scale(${wp[0].scale})`,
            }}
          >
            <HomeContent />
          </div>
        )}

        {/* WAYPOINT 2: SCHEDULE */}
        {wp[1].opacity > 0.01 && (
          <div
            className="absolute max-w-3xl w-full px-4 sm:px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: wp[1].opacity,
              transform: `translateY(${wp[1].translateY}px) scale(${wp[1].scale})`,
            }}
          >
            <ScheduleContent />
          </div>
        )}

        {/* WAYPOINT 3: ABOUT */}
        {wp[2].opacity > 0.01 && (
          <div
            className="absolute max-w-3xl px-4 sm:px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: wp[2].opacity,
              transform: `translateY(${wp[2].translateY}px) scale(${wp[2].scale})`,
            }}
          >
            <AboutContent />
          </div>
        )}

        {/* WAYPOINT 4: GALLERY */}
        {wp[3].opacity > 0.01 && (
          <div
            className="absolute max-w-4xl w-full px-4 sm:px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: wp[3].opacity,
              transform: `translateY(${wp[3].translateY}px) scale(${wp[3].scale})`,
            }}
          >
            <GalleryContent />
          </div>
        )}

        {/* WAYPOINT 5: LEADERBOARD */}
        {wp[4].opacity > 0.01 && (
          <div
            className="absolute max-w-4xl w-full px-4 sm:px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: wp[4].opacity,
              transform: `translateY(${wp[4].translateY}px) scale(${wp[4].scale})`,
            }}
          >
            <LeaderboardContent />
          </div>
        )}

        {/* WAYPOINT 6: CONTACT */}
        {wp[5].opacity > 0.01 && (
          <div
            className="absolute max-w-3xl w-full px-4 sm:px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: wp[5].opacity,
              transform: `translateY(${wp[5].translateY}px) scale(${wp[5].scale})`,
            }}
          >
            <ContactContent />
          </div>
        )}

        {/* WAYPOINT 7: EVENT & REGISTRATION */}
        {wp[6].opacity > 0.01 && (
          <div
            className="absolute max-w-2xl w-full px-4 sm:px-6 transition-all duration-300 ease-out pointer-events-auto"
            style={{
              opacity: wp[6].opacity,
              transform: `translateY(${wp[6].translateY}px) scale(${wp[6].scale})`,
            }}
          >
            <EventRegistrationContent />
          </div>
        )}

        {/* THE CLEARING TRANSITION */}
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
              onClick={() => onJumpToProgress(0.96)}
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
          isPhase2 || progress > 0.92 ? 'opacity-0 translate-y-4' : 'opacity-100'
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
