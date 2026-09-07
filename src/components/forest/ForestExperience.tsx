'use client';

import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import ForestScene from './ForestScene';
import Navbar from './Navbar';
import Button from './Button';
import {
  ColorSquares,
  MLHLogo,
  DEVLogo,
  DigitalOceanLogo,
} from './DecoElements';

import AboutSection from './AboutSection';
import EventSection from './EventSection';
import ScheduleSection from './ScheduleSection';
import GallerySection from './GallerySection';
import LeaderboardSection from './LeaderboardSection';
import RegistrationSection from './RegistrationSection';
import ContactSection from './ContactSection';

gsap.registerPlugin(ScrollTrigger);

export default function ForestExperience() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const sceneWrapRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);

  // Checkpoint text refs
  const heroRef = useRef<HTMLDivElement | null>(null);
  const valuesRef = useRef<HTMLDivElement | null>(null);
  const clearingRef = useRef<HTMLDivElement | null>(null);

  const checkpoints = [
    { ref: heroRef, range: [0, 0.02, 0.09, 0.16] as [number, number, number, number] },
    { ref: valuesRef, range: [0.38, 0.44, 0.54, 0.60] as [number, number, number, number] },
    { ref: clearingRef, range: [0.84, 0.90, 0.99, 1.0] as [number, number, number, number] },
  ];

  // Initialize Lenis smooth scroll and connect to GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  // Pin the forest scene for the scroll walk
  useEffect(() => {
    const trigger = wrapperRef.current;
    const scene = sceneWrapRef.current;

    if (!trigger || !scene) return;

    const st = ScrollTrigger.create({
      trigger,
      start: 'top top',
      end: 'bottom bottom',
      pin: scene,
      pinSpacing: false,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      window.clearTimeout(refreshTimer);
      st.kill();
    };
  }, []);

  const scrollToAbout = () => {
    document
      .getElementById('about')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="relative w-full bg-[#f2f2eb]">
      <Navbar />

      {/* =========================================================
          FOREST SCROLL DRIVER
          ========================================================= */}
      <section ref={wrapperRef} id="home" className="relative h-[350vh] w-full">
        <div
          ref={sceneWrapRef}
          className="relative h-screen w-full overflow-hidden bg-[#2e4742]"
        >
          <Canvas
            camera={{ position: [0, 2.4, 26], fov: 55, near: 0.1, far: 200 }}
            dpr={[1, 1.75]}
            gl={{ antialias: true }}
          >
            <ForestScene
              wrapperRef={wrapperRef}
              progressRef={progressRef}
              checkpoints={checkpoints}
            />
          </Canvas>

          {/* =====================================================
              CHECKPOINT — HERO (start of the walk)
              ===================================================== */}
          <div
            ref={heroRef}
            className="pointer-events-none absolute inset-0 z-[25] flex items-center justify-center px-6 text-center"
            style={{ opacity: 0 }}
          >
            <div className="max-w-5xl">
              <ColorSquares className="justify-center mb-5" />

              <p className="font-mono text-[0.74rem] uppercase tracking-[0.1em] text-[#f6c4c1] md:text-[0.82rem]">
                October 2026 · 300+ events · In person and online
              </p>

              <h1 className="font-heading mt-4 text-5xl font-extrabold tracking-[-0.04em] text-[#f7f7f2] md:text-7xl lg:text-8xl leading-[0.92]">
                Hacktoberfest 2026:
                <br />
                <span className="text-[#8bb2de]">AI belongs to everyone.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl font-sans text-sm leading-7 text-[#f7f7f2]/90 md:text-base md:leading-8">
                Bring Hacktoberfest to your city. Host a one-day fest to give your
                community the tools and knowledge to experiment and build with
                open source AI. Snacks and swag, on us.
              </p>

              {/* ACTION BUTTONS */}
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  href="#event"
                  variant="primary"
                  size="md"
                  className="pointer-events-auto"
                >
                  Host a Fest in your city
                </Button>

                <Button
                  href="#schedule"
                  variant="secondary"
                  size="md"
                  className="pointer-events-auto"
                >
                  Explore the Journey
                </Button>
              </div>

              {/* PARTNERS ROW */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
                <div className="flex flex-col items-center gap-2">
                  <span className="font-mono text-[0.68rem] uppercase tracking-wider text-[#f6c4c1]">
                    Powered by
                  </span>
                  <div className="flex items-center gap-3 border-2 border-[#10201d] bg-[#f7f7f2] px-3.5 py-1.5 shadow-[4px_4px_0_#2e4742]">
                    <MLHLogo className="h-5 w-auto" />
                    <span className="font-heading text-base font-bold text-[#10201d]">×</span>
                    <DEVLogo className="h-5 w-auto text-[#10201d]" />
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <span className="font-mono text-[0.68rem] uppercase tracking-wider text-[#f6c4c1]">
                    Presenting partner
                  </span>
                  <div className="flex items-center border-2 border-[#10201d] bg-[#f7f7f2] px-3.5 py-1.5 shadow-[4px_4px_0_#2e4742]">
                    <DigitalOceanLogo className="h-5 w-auto text-[#10201d]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              CHECKPOINT — THE PILLARS (mid-journey)
              ===================================================== */}
          <div
            ref={valuesRef}
            className="pointer-events-none absolute inset-0 z-[26] flex items-center justify-center px-6 text-center"
            style={{ opacity: 0 }}
          >
            <div className="max-w-3xl border-2 border-[#10201d] bg-[#2e4742]/95 p-8 shadow-[7px_7px_0_#671912] backdrop-blur-md md:p-12">
              <ColorSquares className="justify-center mb-4" />

              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8bb2de]">
                The Mission · Sanctuary Values
              </p>

              <h2 className="font-heading mt-3 text-4xl font-extrabold leading-tight text-[#f7f7f2] md:text-6xl">
                The Pillars of
                <br />
                <span className="text-[#f5b726]">Open Innovation.</span>
              </h2>

              <p className="mx-auto mt-6 max-w-lg font-sans text-sm leading-7 text-[#f7f7f2]/85 md:text-base">
                Meaningful learning over PR counters. Hands-on experimentation with
                open-weight models, autonomous agents, and a global developer
                community that welcomes everyone.
              </p>
            </div>
          </div>

          {/* =====================================================
              CHECKPOINT — THE CLEARING (end of journey)
              ===================================================== */}
          <div
            ref={clearingRef}
            className="absolute inset-0 z-[27] flex items-center justify-center px-6 text-center"
            style={{ opacity: 0 }}
          >
            <div className="max-w-2xl border-2 border-[#10201d] bg-[#f7f7f2] p-8 shadow-[7px_7px_0_#671912] md:p-12">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#e53927]">
                Forest Canopy Opens
              </p>

              <h2 className="font-heading mt-3 text-4xl font-extrabold leading-tight text-[#10201d] md:text-6xl">
                You Have Reached
                <br />
                <span className="text-[#3d5f58]">The Clearing.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-md font-sans text-sm leading-7 text-[#10201d]/75">
                The trail opens into the Hacktoberfest sanctuary. Connect with 300+
                events and start building today.
              </p>

              <Button
                variant="primary"
                size="md"
                className="pointer-events-auto mt-8"
                onClick={scrollToAbout}
              >
                Enter Sanctuary Hub →
              </Button>
            </div>
          </div>

          {/* Atmosphere overlay gradients */}
          <div
            className="pointer-events-none absolute inset-0 z-[35]"
            style={{
              background:
                'radial-gradient(circle at center, transparent 40%, rgba(16,32,29,0.4) 100%)',
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[36] h-32 bg-gradient-to-b from-[#2e4742]/70 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[36] h-40 bg-gradient-to-t from-[#2e4742]/90 to-transparent" />
        </div>
      </section>

      {/* =========================================================
          WEBSITE CONTENT
          ========================================================= */}
      <div className="relative z-40 border-t-2 border-[#10201d]">
        <AboutSection />
        <EventSection />
        <ScheduleSection />
        <GallerySection />
        <LeaderboardSection />
        <RegistrationSection />
        <ContactSection />
      </div>
    </main>
  );
}