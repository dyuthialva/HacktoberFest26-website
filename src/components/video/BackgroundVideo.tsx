'use client';

import React, { useEffect, useRef } from 'react';

export interface BackgroundVideoProps {
  progress: number; // 0.0 to 1.0
  velocity: number;
  mode: 'ambient-parallax' | 'scrub-steer';
  blendMode: string;
  opacity: number; // 0.0 to 1.0
  videoSrc?: string;
  isVisible: boolean;
}

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({
  progress,
  velocity,
  mode,
  blendMode,
  opacity,
  videoSrc,
  isVisible,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const animFrameRef = useRef<number | null>(null);

  // Default video path inside public folder
  const effectiveSrc = videoSrc || '/videos/forest-intro.mp4';

  // --- SEAMLESS HARDWARE-ACCELERATED VIDEO PLAYBACK LOOP ---
  useEffect(() => {
    if (!isVisible) return;

    const video = videoRef.current;
    if (!video) return;

    // Ensure continuous hardware-accelerated playback
    video.play().catch(() => {});

    const updateVideoFrame = () => {
      if (video.duration && !isNaN(video.duration) && video.readyState >= 2) {
        if (mode === 'ambient-parallax') {
          // Smooth 60fps video playback scaling with scroll speed
          const velBoost = Math.min(Math.max(Math.abs(velocity) * 3.5, 0), 2.5);
          video.playbackRate = 1.0 + velBoost;
          if (video.paused) video.play().catch(() => {});
        } else if (mode === 'scrub-steer') {
          // Non-blocking playback rate steering for scroll scrubbing
          const targetTime = progress * video.duration;
          const current = video.currentTime;
          const diff = targetTime - current;

          if (Math.abs(diff) > 1.2) {
            if (!video.seeking) {
              video.currentTime = Math.min(Math.max(targetTime, 0), video.duration - 0.05);
            }
          } else if (Math.abs(diff) > 0.02) {
            if (diff > 0) {
              const rate = Math.min(Math.max(1.0 + diff * 2.2, 0.5), 3.5);
              video.playbackRate = rate;
              if (video.paused) video.play().catch(() => {});
            } else {
              if (!video.seeking) {
                video.currentTime = Math.max(0, current + diff * 0.15);
              }
            }
          } else {
            video.playbackRate = 1.0;
          }
        }
      }
      animFrameRef.current = requestAnimationFrame(updateVideoFrame);
    };

    animFrameRef.current = requestAnimationFrame(updateVideoFrame);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [progress, velocity, mode, isVisible]);

  // Force video playback trigger on source or visibility change
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, [effectiveSrc, isVisible]);

  if (!isVisible) return null;

  // UI/UX Physics Calculations
  const translateY = mode === 'ambient-parallax' ? (progress - 0.5) * -60 : 0;
  const scaleZoom = mode === 'ambient-parallax' ? 1.04 + progress * 0.10 : 1.0;
  const motionBlurPx = Math.min(Math.abs(velocity) * 10, 5);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[1] overflow-hidden transition-opacity duration-500"
      style={{
        opacity: opacity,
        mixBlendMode: blendMode as any,
        transform: `translate3d(0, ${translateY}px, 0) scale(${scaleZoom})`,
        filter: motionBlurPx > 0.5 ? `blur(${motionBlurPx.toFixed(1)}px)` : 'none',
        transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1), filter 0.2s ease-out',
      }}
    >
      {/* Dedicated HTML5 Background Video Layer Only */}
      <video
        ref={videoRef}
        src={effectiveSrc}
        muted
        playsInline
        autoPlay
        loop
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover opacity-100"
        onLoadedData={() => {
          if (videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        }}
        onCanPlay={() => {
          if (videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        }}
      />
    </div>
  );
};
