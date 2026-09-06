'use client';

import React, { useEffect, useRef } from 'react';

interface BackgroundVideoProps {
  progress: number;
  velocity?: number;
  mode?: string;
  blendMode?: string;
  opacity?: number;
  videoSrc: string;
  isVisible?: boolean;
}

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({
  progress,
  opacity = 1.0,
  videoSrc,
  isVisible = true,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const targetTimeRef = useRef(0);
  const currentTimeRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);

  // 1. Load video and freeze auto-play completely
  useEffect(() => {
    const video = document.createElement('video');
    video.src = videoSrc;
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.pause();

    video.addEventListener('loadedmetadata', () => {
      if (canvasRef.current) {
        // Match canvas resolution to video's high definition source
        canvasRef.current.width = video.videoWidth || window.innerWidth;
        canvasRef.current.height = video.videoHeight || window.innerHeight;
      }
    });

    videoRef.current = video;

    return () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [videoSrc]);

  // 2. Update target timestamp smoothly on progress change
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !video.duration) return;

    targetTimeRef.current = progress * video.duration;
  }, [progress]);

  // 3. Smooth Lerp Rendering Loop (HD Canvas Drawing)
  useEffect(() => {
    const renderFrame = () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (video && canvas && video.readyState >= 2) {
        const ctx = canvas.getContext('2d');
        
        // Lerp factor: 0.1 gives an ultra-smooth, fluid inertia response
        const delta = targetTimeRef.current - currentTimeRef.current;
        currentTimeRef.current += delta * 0.1;

        if (Math.abs(delta) > 0.001) {
          video.currentTime = currentTimeRef.current;
        }

        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        }
      }

      animFrameRef.current = requestAnimationFrame(renderFrame);
    };

    animFrameRef.current = requestAnimationFrame(renderFrame);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#10201D]">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover transition-opacity duration-300"
        style={{ opacity }}
      />
    </div>
  );
};
