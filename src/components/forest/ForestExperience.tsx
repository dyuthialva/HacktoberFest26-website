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
import UpcomingEventsSection from './UpcomingEventsSection';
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
                  href="#upcoming-events"
                  variant="primary"
                  size="md"
                  className="pointer-events-auto"
                >
                  Register Now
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
                    Founded by
                  </span>
                  <div className="flex items-center border-2 border-[#10201d] bg-[#f7f7f2] px-3.5 py-1.5 shadow-[4px_4px_0_#2e4742]">
                    <DigitalOceanLogo className="h-5 w-auto" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              CHECKPOINT — VALUES (around bend 2)
              ===================================================== */}
          <div
            ref={valuesRef}
            className="pointer-events-none absolute inset-0 z-[25] flex items-center justify-center px-6 text-center"
            style={{ opacity: 0 }}
          >
            <div className="max-w-4xl">
              <ColorSquares className="justify-center mb-5" />

              <p className="font-mono text-[0.74rem] uppercase tracking-[0.1em] text-[#f6c4c1] md:text-[0.82rem]">
                Four Timeless Pillars
              </p>

              <h2 className="font-heading mt-4 text-4xl font-extrabold tracking-[-0.04em] text-[#f7f7f2] md:text-6xl lg:text-7xl leading-[0.94]">
                Quality over quantity.
                <br />
                <span className="text-[#e97b77]">Community above all.</span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl font-sans text-sm leading-7 text-[#f7f7f2]/90 md:text-base md:leading-8">
                Whether you’re writing documentation, fine-tuning an open-weight
                model, or squashing your first bug — every meaningful contribution
                nurtures the open-source forest.
              </p>
            </div>
          </div>

          {/* =====================================================
              CHECKPOINT — CLEARING (trail exit)
              ===================================================== */}
          <div
            ref={clearingRef}
            className="pointer-events-none absolute inset-0 z-[25] flex items-center justify-center px-6 text-center"
            style={{ opacity: 0 }}
          >
            <div className="max-w-3xl border-2 border-[#10201d] bg-[#f7f7f2] p-8 shadow-[9px_9px_0_#671912] md:p-12">
              <ColorSquares className="justify-center mb-4" />

              <span className="tag-hacktober-red">Sanctuary Entrance</span>

              <h2 className="font-heading mt-5 text-4xl font-extrabold tracking-[-0.04em] text-[#10201d] md:text-6xl leading-[0.94]">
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
        <UpcomingEventsSection />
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