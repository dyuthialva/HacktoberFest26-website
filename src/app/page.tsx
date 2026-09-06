'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ForestOverlay } from '@/components/forest/ForestOverlay';
import { Phase2App } from '@/components/phase2/Phase2App';
import { BackgroundVideo } from '@/components/video/BackgroundVideo';
import { VideoHUDControls, VideoControlsState } from '@/components/video/VideoHUDControls';

export default function Home() {
  const [progress, setProgress] = useState(0);

  const [videoControls, setVideoControls] = useState<VideoControlsState>({
    isVisible: true,
    mode: 'scroll-sync',
    blendMode: 'normal',
    opacity: 1.0,
    videoSrc: '/videos/forest-intro.mp4',
  });

  //const scrollRef = useRef<HTMLDivElement>(null);

const phase1Ref = useRef<HTMLDivElement>(null);

const handleScroll = useCallback(() => {
  if (!phase1Ref.current) return;

  const phase1Top = phase1Ref.current.offsetTop;
  const phase1Height = phase1Ref.current.offsetHeight;

  const phase1ScrollDistance =
    phase1Height - window.innerHeight;

  const currentScroll =
    window.scrollY - phase1Top;

  const rawProgress =
    currentScroll / phase1ScrollDistance;

  setProgress(
    Math.min(Math.max(rawProgress, 0), 1)
  );
}, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowDown', 'KeyS', 'Space'].includes(e.code)) {
        window.scrollBy({ top: 180, behavior: 'smooth' });
      } else if (['ArrowUp', 'KeyW'].includes(e.code)) {
        window.scrollBy({ top: -180, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleScroll]);

const jumpToProgress = (targetP: number) => {
  if (!phase1Ref.current) return;

  const phase1Top =
    phase1Ref.current.offsetTop;

  const phase1Height =
    phase1Ref.current.offsetHeight;

  const phase1ScrollDistance =
    phase1Height - window.innerHeight;

  window.scrollTo({
    top:
      phase1Top +
      targetP * phase1ScrollDistance,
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
<main className="relative w-full bg-[#10201D]">

  {/* PHASE 1 */}
  <section
    ref={phase1Ref}
    className="relative w-full h-[500vh]"
  >

    <div className="fixed inset-0 z-0">

      <BackgroundVideo
        progress={progress}
        mode={videoControls.mode}
        blendMode={videoControls.blendMode}
        opacity={videoControls.opacity}
        videoSrc={videoControls.videoSrc}
        isVisible={videoControls.isVisible}
      />

      <ForestOverlay
        progress={progress}
        onJumpToProgress={jumpToProgress}
      />

      <VideoHUDControls
        controls={videoControls}
        onChange={handleVideoControlsChange}
      />

    </div>

  </section>


  {/* PHASE 2 */}
  <section className="relative z-20 w-full">

    <Phase2App
      onWalkAgain={handleWalkAgain}
    />

  </section>

</main>);
};