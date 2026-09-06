'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ForestOverlay } from '@/components/forest/ForestOverlay';
import { Phase2App } from '@/components/phase2/Phase2App';
import { BackgroundVideo } from '@/components/video/BackgroundVideo';
import { VideoHUDControls, VideoControlsState } from '@/components/video/VideoHUDControls';

// Virtual scroll track height for Phase 1 Forest Trail
const FOREST_TRACK_VH = 700; // 700vh gives ample, well-paced walking time for all 7 waypoints

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const [videoControls, setVideoControls] = useState<VideoControlsState>({
    isVisible: true,
    mode: 'scrub-steer',
    blendMode: 'normal',
    opacity: 1.0,
    videoSrc: '/videos/forest-intro.mp4',
  });

  const animFrameRef = useRef<number | null>(null);
  const lastScrollY = useRef(0);
  const lastTime = useRef(performance.now());

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const now = performance.now();
    const dt = Math.max((now - lastTime.current) / 1000, 0.001);

    // Calculate forest track pixel height
    const forestTrackPx = (window.innerHeight * FOREST_TRACK_VH) / 100;
    if (forestTrackPx > 0) {
      // Calculate progress between 0.0 and 1.0 specifically for the forest traversal
      const rawProgress = Math.min(Math.max(currentScrollY / forestTrackPx, 0), 1);
      const rawVelocity = (currentScrollY - lastScrollY.current) / (forestTrackPx * dt);
      setProgress(rawProgress);
      setVelocity(rawVelocity);
    }

    lastScrollY.current = currentScrollY;
    lastTime.current = now;
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
    });
  }, []);

  useEffect(() => {
    // Initial sync
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't scroll if user is typing into an input, textarea, or select
      const activeTag = (document.activeElement as HTMLElement)?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) {
        return;
      }

      if (['ArrowDown', 'KeyS', 'Space'].includes(e.code)) {
        window.scrollBy({ top: 160, behavior: 'smooth' });
      } else if (['ArrowUp', 'KeyW'].includes(e.code)) {
        window.scrollBy({ top: -160, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleScroll, handleMouseMove]);

  const jumpToProgress = (targetP: number) => {
    const forestTrackPx = (window.innerHeight * FOREST_TRACK_VH) / 100;
    const targetY = targetP * forestTrackPx;
    window.scrollTo({
      top: targetY,
      behavior: 'smooth',
    });
  };

  const handleWalkAgain = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVideoControlsChange = (updated: Partial<VideoControlsState>) => {
    setVideoControls((prev) => ({ ...prev, ...updated }));
  };

  return (
    <div className="relative w-full bg-[#10201D]">
      {/* Background Video Layer */}
      <BackgroundVideo
        progress={progress}
        mode={videoControls.mode}
        blendMode={videoControls.blendMode}
        opacity={videoControls.opacity}
        videoSrc={videoControls.videoSrc}
        isVisible={videoControls.isVisible}
      />

      <ForestOverlay progress={progress} onJumpToProgress={jumpToProgress} />

      <VideoHUDControls controls={videoControls} onChange={handleVideoControlsChange} />

      {/* Virtual Scroll Spacer for Phase 1 Forest Walking (Human traversal track) */}
      <div
        style={{ height: `${FOREST_TRACK_VH}vh` }}
        className="relative w-full pointer-events-none"
      />

      <div
        className={`relative z-20 w-full transition-opacity duration-700 ${
          progress >= 0.94 ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <Phase2App onWalkAgain={handleWalkAgain} />
      </div>
    </div>
  );
}
