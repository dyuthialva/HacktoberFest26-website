'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ForestOverlay } from '@/components/forest/ForestOverlay';
import { Phase2App } from '@/components/phase2/Phase2App';
import { BackgroundVideo } from '@/components/video/BackgroundVideo';
import { VideoHUDControls, VideoControlsState } from '@/components/video/VideoHUDControls';

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Scroll Video Engine Controls State (Sole Background Component)
  const [videoControls, setVideoControls] = useState<VideoControlsState>({
    isVisible: true,
    mode: 'ambient-parallax',
    blendMode: 'normal',
    opacity: 1.0,
    videoSrc: '/videos/forest-intro.mp4',
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const lastScrollY = useRef(0);
  const lastTime = useRef(performance.now());

  // Handle smooth scroll listening
  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const currentScrollY = window.scrollY;
    const now = performance.now();
    const dt = Math.max((now - lastTime.current) / 1000, 0.001);

    const totalHeight = scrollRef.current.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      // Calculate progress between 0 and 1 for the entire experience
      const rawProgress = Math.min(Math.max(currentScrollY / totalHeight, 0), 1);
      setProgress(rawProgress);

      const deltaY = currentScrollY - lastScrollY.current;
      const rawVel = (deltaY / dt) / 1000;
      setVelocity(rawVel);
    }

    lastScrollY.current = currentScrollY;
    lastTime.current = now;
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Handle mouse move for subtle parallax gaze
    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x: normX * 0.5, y: normY * 0.5 });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Keyboard walking controls (W/S/ArrowUp/ArrowDown)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowDown', 'KeyS', 'Space'].includes(e.code)) {
        window.scrollBy({ top: 180, behavior: 'smooth' });
      } else if (['ArrowUp', 'KeyW'].includes(e.code)) {
        window.scrollBy({ top: -180, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Velocity decay loop
    const decayLoop = () => {
      setVelocity((prev) => prev * 0.88);
      animFrameRef.current = requestAnimationFrame(decayLoop);
    };
    animFrameRef.current = requestAnimationFrame(decayLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [handleScroll]);

  const jumpToProgress = (targetP: number) => {
    if (!scrollRef.current) return;
    const totalHeight = scrollRef.current.scrollHeight - window.innerHeight;
    const targetY = targetP * totalHeight;
    window.scrollTo({
      top: targetY,
      behavior: 'smooth',
    });
  };

  const handleWalkAgain = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleVideoControlsChange = (updated: Partial<VideoControlsState>) => {
    setVideoControls((prev) => ({ ...prev, ...updated }));
  };

  return (
    <div ref={scrollRef} className="relative w-full bg-[#10201D]">
      {/* Primary Background: Dedicated Scroll-Synced Video Layer */}
      <BackgroundVideo
        progress={progress}
        velocity={velocity}
        mode={videoControls.mode}
        blendMode={videoControls.blendMode}
        opacity={videoControls.opacity}
        videoSrc={videoControls.videoSrc}
        isVisible={videoControls.isVisible}
      />

      {/* Phase 1: Spatial HTML Overlay & Waypoints */}
      <ForestOverlay progress={progress} onJumpToProgress={jumpToProgress} />

      {/* Interactive Video Control Widget (Floating HUD) */}
      <VideoHUDControls controls={videoControls} onChange={handleVideoControlsChange} />

      {/* Virtual Scroll Spacer for Phase 1 Walking Track */}
      <div className="relative w-full h-[450vh] pointer-events-none" />

      {/* Phase 2: High-Usability Modern Web Application */}
      <div
        className={`relative z-20 w-full transition-opacity duration-1000 ${
          progress >= 0.88 ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <Phase2App onWalkAgain={handleWalkAgain} />
      </div>
    </div>
  );
}
