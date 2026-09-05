'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ForestCanvas } from '@/components/forest/ForestCanvas';
import { ForestOverlay } from '@/components/forest/ForestOverlay';
import { Phase2App } from '@/components/phase2/Phase2App';

// Virtual scroll track height for Phase 1 Forest Trail
const FOREST_TRACK_VH = 700; // 700vh gives ample, well-paced walking time for all 7 waypoints

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const animFrameRef = useRef<number | null>(null);
  const lastScrollY = useRef(0);
  const lastTime = useRef(performance.now());

  // Handle smooth scroll listening
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const now = performance.now();
    const dt = Math.max((now - lastTime.current) / 1000, 0.001);

    // Calculate forest track pixel height
    const forestTrackPx = (window.innerHeight * FOREST_TRACK_VH) / 100;
    if (forestTrackPx > 0) {
      // Calculate progress between 0.0 and 1.0 specifically for the forest traversal
      const rawProgress = Math.min(Math.max(currentScrollY / forestTrackPx, 0), 1);
      setProgress(rawProgress);

      const deltaY = currentScrollY - lastScrollY.current;
      const rawVel = (deltaY / dt) / 1000;
      setVelocity(rawVel);
    }

    lastScrollY.current = currentScrollY;
    lastTime.current = now;
  }, []);

  useEffect(() => {
    // Initial sync
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Handle mouse move for subtle parallax gaze
    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x: normX * 0.5, y: normY * 0.5 });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Keyboard walking controls (W/S/ArrowUp/ArrowDown)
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

    // Velocity decay loop
    const decayLoop = () => {
      setVelocity((prev) => prev * 0.88);
      animFrameRef.current = requestAnimationFrame(decayLoop);
    };
    animFrameRef.current = requestAnimationFrame(decayLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [handleScroll]);

  const jumpToProgress = (targetP: number) => {
    const forestTrackPx = (window.innerHeight * FOREST_TRACK_VH) / 100;
    const targetY = targetP * forestTrackPx;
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

  return (
    <div className="relative w-full bg-[#10201D]">
      {/* 3D WebGL Forest Canvas (stays fixed behind scroll viewport) */}
      <ForestCanvas progress={progress} velocity={velocity} mousePos={mousePos} />

      {/* Phase 1: Spatial HTML Overlay & Waypoints */}
      <ForestOverlay progress={progress} onJumpToProgress={jumpToProgress} />

      {/* Virtual Scroll Spacer for Phase 1 Forest Walking (Human traversal track) */}
      <div
        style={{ height: `${FOREST_TRACK_VH}vh` }}
        className="relative w-full pointer-events-none"
      />

      {/* Phase 2: High-Usability Modern Web Application */}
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
