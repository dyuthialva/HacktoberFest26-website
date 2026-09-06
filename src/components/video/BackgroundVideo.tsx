'use client';

import React, { useEffect, useRef } from 'react';

interface BackgroundVideoProps {
  progress: number;
  velocity?: number;
  mode?: 'ambient-parallax' | 'scrub-steer';
  blendMode?: string;
  opacity?: number;
  videoSrc: string;
  isVisible?: boolean;
}

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({
  progress,
  velocity = 0,
  mode = 'scrub-steer',
  blendMode = 'normal',
  opacity = 1.0,
  videoSrc,
  isVisible = true,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressRef = useRef(progress);
  const smoothProgressRef = useRef(progress);
  const isSeekingRef = useRef(false);
  const seekPendingRef = useRef(false);
  const animFrameRef = useRef<number | null>(null);
  const seekTimeoutRef = useRef<any>(null);

  // Keep latest target progress without re-triggering the RAF loop
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  // Video setup and continuous 60fps seek-chaining scrub engine
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    const doSeek = () => {
      const vid = videoRef.current;
      if (!vid || !vid.duration || isNaN(vid.duration)) return;

      const duration = vid.duration;
      const targetTime = Math.min(
        Math.max(smoothProgressRef.current * (duration - 0.05), 0.001),
        duration - 0.05
      );

      if (Math.abs(vid.currentTime - targetTime) > 0.012) {
        isSeekingRef.current = true;
        try {
          vid.currentTime = targetTime;
        } catch {
          // ignore seek error
        }

        // Watchdog failsafe timer: clear seek lock if browser delays seeked event
        if (seekTimeoutRef.current) clearTimeout(seekTimeoutRef.current);
        seekTimeoutRef.current = setTimeout(() => {
          isSeekingRef.current = false;
          if (seekPendingRef.current) {
            seekPendingRef.current = false;
            doSeek();
          }
        }, 90);
      }
    };

    const handleLoadedMetadata = () => {
      if (video.duration && !isNaN(video.duration)) {
        const initialTarget = Math.min(
          Math.max(progressRef.current * (video.duration - 0.05), 0.001),
          video.duration - 0.05
        );
        smoothProgressRef.current = progressRef.current;
        try {
          video.currentTime = initialTarget;
        } catch {
          // ignore
        }
      }
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      if (seekTimeoutRef.current) clearTimeout(seekTimeoutRef.current);

      // Instantly chain the next seek if target progress moved while frame was decoding
      const vid = videoRef.current;
      if (vid && vid.duration && !isNaN(vid.duration)) {
        const duration = vid.duration;
        const targetTime = Math.min(
          Math.max(smoothProgressRef.current * (duration - 0.05), 0.001),
          duration - 0.05
        );
        if (Math.abs(vid.currentTime - targetTime) > 0.012) {
          doSeek();
        }
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('seeked', handleSeeked);

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    // Continuous 60fps smoothing loop
    const loop = () => {
      const vid = videoRef.current;
      if (vid && vid.duration && !isNaN(vid.duration)) {
        if (mode === 'ambient-parallax') {
          if (vid.paused) {
            vid.play().catch(() => {});
          }
        } else {
          // Scrub steer mode
          if (!vid.paused) {
            vid.pause();
          }

          // Smooth exponential ease (0.12 gives an ultra-fluid liquid inertia feel)
          const delta = progressRef.current - smoothProgressRef.current;
          if (Math.abs(delta) > 0.0001) {
            smoothProgressRef.current += delta * 0.12;
          } else {
            smoothProgressRef.current = progressRef.current;
          }

          if (!isSeekingRef.current && !vid.seeking) {
            doSeek();
          } else {
            seekPendingRef.current = true;
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (seekTimeoutRef.current) clearTimeout(seekTimeoutRef.current);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, [videoSrc, mode]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#10201D]">
      {/* High-definition native video layer (original pristine quality) */}
      <video
        ref={videoRef}
        src={videoSrc}
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover transition-opacity duration-300"
        style={{
          opacity,
          mixBlendMode: (blendMode as any) || 'normal',
        }}
      />

      {/* Gentle top/bottom gradient only for header text legibility, keeping video center 100% crystal clear */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgba(16, 32, 29, 0.35) 0%, transparent 15%, transparent 85%, rgba(16, 32, 29, 0.45) 100%)',
        }}
      />
    </div>
  );
};

