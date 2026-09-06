'use client';

import React, { useState } from 'react';
import { Video, Sliders, Eye, EyeOff, Layers, Sparkles, Settings2, RefreshCw } from 'lucide-react';

export interface VideoControlsState {
  isVisible: boolean;
  mode: 'ambient-parallax' | 'scrub-steer';
  blendMode: string;
  opacity: number;
  videoSrc: string;
}

interface VideoHUDControlsProps {
  controls: VideoControlsState;
  onChange: (updated: Partial<VideoControlsState>) => void;
}

export const VideoHUDControls: React.FC<VideoHUDControlsProps> = ({ controls, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [customSrcInput, setCustomSrcInput] = useState(controls.videoSrc);

  const presets = [
    { name: 'Forest Intro (Local)', url: '/videos/forest-intro.mp4' },
    { name: 'Misty Forest', url: 'https://assets.mixkit.co/videos/preview/mixkit-mist-over-a-forest-41484-large.mp4' },
    { name: 'Waterfall Flow', url: 'https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-2213-large.mp4' },
    { name: 'Starry Canopy', url: 'https://assets.mixkit.co/videos/preview/mixkit-starry-night-sky-over-trees-41551-large.mp4' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-30 pointer-events-auto flex flex-col items-end">
      {/* Expanded Controls Card */}
      {isOpen && (
        <div className="mb-3 w-80 glass-panel p-4 rounded-2xl border border-[#8BB2DE]/30 bg-[#10201D]/90 backdrop-blur-xl shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300 text-[#F7F7F2]">
          <div className="flex items-center justify-between pb-3 border-b border-[#3D5F58]/50">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-[#8BB2DE]" />
              <span className="font-semibold text-sm tracking-wide">Scroll Video Engine</span>
            </div>
            <button
              onClick={() => onChange({ isVisible: !controls.isVisible })}
              className={`p-1.5 rounded-lg text-xs flex items-center gap-1 transition-colors ${
                controls.isVisible
                  ? 'bg-[#8BB2DE]/20 text-[#8BB2DE] border border-[#8BB2DE]/40'
                  : 'bg-red-500/20 text-red-400 border border-red-500/40'
              }`}
            >
              {controls.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {controls.isVisible ? 'ACTIVE' : 'OFF'}
            </button>
          </div>

          {/* Mode Selector */}
          <div className="mt-3">
            <label className="text-xs text-[#8BB2DE] font-mono font-medium block mb-1.5">
              PLAYBACK ENGINE
            </label>
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#10201D] rounded-xl border border-[#3D5F58]/40">
              {[
                { id: 'ambient-parallax', label: 'Ambient Physics' },
                { id: 'scrub-steer', label: 'Scroll Scrub' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => onChange({ mode: m.id as any })}
                  className={`py-1.5 text-[11px] font-medium rounded-lg transition-all ${
                    controls.mode === m.id
                      ? 'bg-[#8BB2DE] text-[#10201D] font-bold shadow-md'
                      : 'text-[#F7F7F2]/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Opacity Slider */}
          <div className="mt-3">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[#8BB2DE] font-mono">OPACITY</span>
              <span className="font-mono text-white/80">{Math.round(controls.opacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={controls.opacity}
              onChange={(e) => onChange({ opacity: parseFloat(e.target.value) })}
              className="w-full h-1.5 bg-[#3D5F58] rounded-lg appearance-none cursor-pointer accent-[#8BB2DE]"
            />
          </div>

          {/* Blend Mode Picker */}
          <div className="mt-3">
            <label className="text-xs text-[#8BB2DE] font-mono block mb-1">
              CSS BLEND MODE
            </label>
            <select
              value={controls.blendMode}
              onChange={(e) => onChange({ blendMode: e.target.value })}
              className="w-full bg-[#10201D] border border-[#3D5F58]/60 text-xs rounded-xl p-2 text-white focus:outline-none focus:border-[#8BB2DE]"
            >
              <option value="normal">Normal (Overlay)</option>
              <option value="screen">Screen (Luminous Glow)</option>
              <option value="overlay">Overlay (Contrast)</option>
              <option value="soft-light">Soft Light (Subtle Ambient)</option>
              <option value="multiply">Multiply (Dark Mood)</option>
            </select>
          </div>

          {/* Preset Video Selector */}
          <div className="mt-3">
            <label className="text-xs text-[#8BB2DE] font-mono block mb-1">
              ATMOSPHERIC PRESETS
            </label>
            <div className="flex flex-wrap gap-1">
              {presets.map((p) => (
                <button
                  key={p.name}
                  onClick={() => {
                    setCustomSrcInput(p.url);
                    onChange({ videoSrc: p.url });
                  }}
                  className={`text-[10px] px-2 py-1 rounded-md border transition-all ${
                    controls.videoSrc === p.url
                      ? 'border-[#8BB2DE] text-[#8BB2DE] bg-[#8BB2DE]/10 font-bold'
                      : 'border-[#3D5F58]/50 text-white/70 hover:border-white/40'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Video URL Input */}
          <div className="mt-3 pt-2 border-t border-[#3D5F58]/40">
            <label className="text-[10px] text-[#8BB2DE] font-mono block mb-1">
              CUSTOM MP4 VIDEO URL
            </label>
            <div className="flex gap-1.5">
              <input
                type="text"
                placeholder="https://example.com/video.mp4"
                value={customSrcInput}
                onChange={(e) => setCustomSrcInput(e.target.value)}
                className="flex-1 bg-[#10201D] border border-[#3D5F58]/60 text-[11px] rounded-lg px-2 py-1 text-white placeholder:text-white/30 focus:outline-none focus:border-[#8BB2DE]"
              />
              <button
                onClick={() => onChange({ videoSrc: customSrcInput })}
                className="px-2 py-1 bg-[#8BB2DE]/20 text-[#8BB2DE] border border-[#8BB2DE]/40 rounded-lg text-[10px] hover:bg-[#8BB2DE]/30 font-semibold"
              >
                APPLY
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HUD Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glass-panel px-4 py-2.5 rounded-full border border-[#8BB2DE]/30 text-white font-medium text-xs flex items-center gap-2.5 shadow-xl hover:scale-105 hover:border-[#8BB2DE] active:scale-95 transition-all bg-[#10201D]/80 backdrop-blur-md"
      >
        <Video className="w-4 h-4 text-[#8BB2DE] animate-pulse" />
        <span>VIDEO SYNC HUD</span>
        <span
          className={`w-2 h-2 rounded-full ${
            controls.isVisible ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-red-400'
          }`}
        />
      </button>
    </div>
  );
};
