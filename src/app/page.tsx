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

  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const currentScrollY = window.scrollY;
    const totalHeight = scrollRef.current.scrollHeight - window.innerHeight;
    
    if (totalHeight > 0) {
      const rawProgress = Math.min(Math.max(currentScrollY / totalHeight, 0), 1);
      setProgress(rawProgress);
    }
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
    if (!scrollRef.current) return;
    const totalHeight = scrollRef.current.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: targetP * totalHeight,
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
    <div ref={scrollRef} className="relative w-full bg-[#10201D]">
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

      <div className="relative w-full h-[500vh] pointer-events-none" />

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
