'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Terminal, 
  Camera, 
  FolderArchive, 
  Layers, 
  CheckCircle2, 
  BellRing 
} from 'lucide-react';
import { 
  ColorSquares, 
  HacktoberfestLogo, 
  DecoTopLeft, 
  DecoBottomRight 
} from '@/components/forest/DecoElements';
import Button from '@/components/forest/Button';

export default function ComingSoonPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#f2f2eb] text-[#10201d] overflow-x-hidden selection:bg-[#e97b77] selection:text-[#10201d]">
      {/* Stepped Pixel Graphic Accents in background corners */}
      <div className="pointer-events-none absolute -left-12 -top-10 w-48 opacity-15 md:w-64">
        <DecoTopLeft />
      </div>
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-64 opacity-15 md:w-80">
        <DecoBottomRight />
      </div>

      {/* Top Navigation Header */}
      <header className="relative z-20 border-b-2 border-[#10201d] bg-[#3d5f58] text-[#f7f7f2]">
        <div className="mx-auto flex min-h-[62px] max-w-7xl items-center justify-between px-3 sm:px-8 md:min-h-[72px] gap-2">
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2 sm:gap-3 transition-opacity hover:opacity-90 mr-auto sm:mr-0"
          >
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center border-2 border-[#10201d] bg-[#f7f7f2] p-1 sm:p-1.5 shadow-[2px_2px_0_#10201d] transition-transform duration-150 group-hover:-translate-y-0.5">
              <img
                src="/pccoe-acm-logo.png"
                alt="PCCOE ACM Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="hidden sm:block h-6 w-px bg-[#f7f7f2]/30 shrink-0" />
            <HacktoberfestLogo className="h-5 min-[360px]:h-5.5 min-[400px]:h-6 md:h-7 w-auto max-w-[calc(100vw-160px)] sm:max-w-none shrink object-contain text-[#f7f7f2]" />
          </Link>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-1.5 border-2 border-[#10201d] bg-[#f7f7f2] px-2.5 py-1.5 sm:px-3.5 font-mono text-xs font-bold text-[#10201d] shadow-[3px_3px_0_#10201d] transition-all hover:bg-[#e53927] hover:text-white active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#10201d]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden min-[380px]:inline">RETURN HOME</span>
              <span className="min-[380px]:hidden">HOME</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
        {/* Retro Terminal Window */}
        <div className="border-2 border-[#10201d] bg-[#f7f7f2] shadow-[8px_8px_0_#671912] sm:shadow-[12px_12px_0_#671912]">
          {/* Retro Window Titlebar */}
          <div className="flex items-center justify-between border-b-2 border-[#10201d] bg-[#10201d] px-4 py-3 text-[#f7f7f2]">
            <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider">
              <span className="inline-block h-2.5 w-2.5 bg-[#e53927]" />
              <span className="inline-block h-2.5 w-2.5 bg-[#f5b726]" />
              <span className="inline-block h-2.5 w-2.5 bg-[#8bb2de]" />
              <span className="ml-2 font-mono text-[11px] text-[#f7f7f2]/90 truncate">
                ARCHIVE_VAULT.SYS // COMING_SOON
              </span>
            </div>
            <div className="font-mono text-[10px] text-[#f7f7f2]/60 hidden sm:block">
              [STATUS: UNDER_CONSTRUCTION]
            </div>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-10 md:p-14">
            {/* Tag / Eyebrow */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <ColorSquares />
              <span className="tag-hacktober font-mono text-[11px] uppercase tracking-wider">
                [ UPCOMING RELEASE // V2.6 ]
              </span>
              <span className="border-2 border-[#10201d] bg-[#f5b726] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#10201d] shadow-[2px_2px_0_#10201d]">
                OCTOBER 2026
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-tight text-[#10201d] sm:text-6xl md:text-7xl">
              SOMETHING BIG IS
              <br />
              <span className="text-[#e53927] underline decoration-4 decoration-[#f5b726]">
                COMING SOON...
              </span>
            </h1>

            {/* Subtitle / Description */}
            <p className="mt-6 max-w-2xl font-mono text-sm leading-relaxed text-[#2e4742] md:text-base">
              We are assembling a full visual archive, digital memorabilia vault, 
              interactive contributor wall, and workshop recordings for 
              Hacktoberfest 2026. Stay tuned as we compile the open source digital commons!
            </p>

            {/* Compilation Progress Bar */}
            <div className="mt-8 border-2 border-[#10201d] bg-[#10201d] p-4 text-[#f7f7f2] shadow-[4px_4px_0_#10201d]">
              <div className="mb-2 flex items-center justify-between font-mono text-xs">
                <span className="flex items-center gap-2 text-[#f5b726]">
                  <Terminal className="h-3.5 w-3.5" />
                  BUILDING ARCHIVE REPOSITORY
                </span>
                <span className="font-bold text-[#8bb2de]">74% COMPILED</span>
              </div>
              <div className="h-4 w-full border border-[#f7f7f2]/30 bg-[#2e4742] p-0.5">
                <div 
                  className="h-full bg-gradient-to-r from-[#e53927] via-[#f5b726] to-[#8bb2de] transition-all duration-1000"
                  style={{ width: '74%' }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[#f7f7f2]/60">
                <span>ESTIMATED UNLOCK: HACKTOBERFEST SPRINT</span>
                <span>PACKAGES: 48/65 VERIFIED</span>
              </div>
            </div>

            {/* Feature Teasers */}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="border-2 border-[#10201d] bg-[#f2f2eb] p-4 shadow-[4px_4px_0_#10201d] transition-transform hover:-translate-y-0.5">
                <div className="mb-2 flex h-8 w-8 items-center justify-center border-2 border-[#10201d] bg-[#e53927] text-white shadow-[2px_2px_0_#10201d]">
                  <Camera className="h-4 w-4" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase text-[#10201d]">
                  Full Photo Vault
                </h3>
                <p className="mt-1 font-mono text-xs text-[#2e4742]">
                  Unfiltered high-res photos & memories across 13 years of Hacktoberfest fests.
                </p>
              </div>

              <div className="border-2 border-[#10201d] bg-[#f2f2eb] p-4 shadow-[4px_4px_0_#10201d] transition-transform hover:-translate-y-0.5">
                <div className="mb-2 flex h-8 w-8 items-center justify-center border-2 border-[#10201d] bg-[#f5b726] text-[#10201d] shadow-[2px_2px_0_#10201d]">
                  <FolderArchive className="h-4 w-4" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase text-[#10201d]">
                  Workshop Recaps
                </h3>
                <p className="mt-1 font-mono text-xs text-[#2e4742]">
                  Slide decks, GitHub sprint repos, mentor notes, and video replays.
                </p>
              </div>

              <div className="border-2 border-[#10201d] bg-[#f2f2eb] p-4 shadow-[4px_4px_0_#10201d] transition-transform hover:-translate-y-0.5">
                <div className="mb-2 flex h-8 w-8 items-center justify-center border-2 border-[#10201d] bg-[#8bb2de] text-[#10201d] shadow-[2px_2px_0_#10201d]">
                  <Layers className="h-4 w-4" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase text-[#10201d]">
                  Contributor Wall
                </h3>
                <p className="mt-1 font-mono text-xs text-[#2e4742]">
                  Digital badges, PR rankings, and spotlights for every participant.
                </p>
              </div>
            </div>

            {/* Newsletter / Get Notified Form */}
            <div className="mt-12 border-2 border-[#10201d] bg-[#3d5f58] p-6 text-[#f7f7f2] shadow-[6px_6px_0_#10201d] sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs text-[#f5b726]">
                <BellRing className="h-4 w-4" />
                <span>EARLY ACCESS DISPATCH</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase sm:text-3xl">
                Be notified when the vault unlocks
              </h2>
              <p className="mt-1 font-mono text-xs text-[#f7f7f2]/80">
                Drop your email to receive direct notification and early access to the media gallery.
              </p>

              {isSubmitted ? (
                <div className="mt-4 flex items-center gap-3 border-2 border-[#10201d] bg-[#f7f7f2] p-4 text-[#10201d] shadow-[3px_3px_0_#10201d]">
                  <CheckCircle2 className="h-5 w-5 text-[#3d5f58] shrink-0" />
                  <div className="font-mono text-xs">
                    <span className="font-bold">STATUS: SUBSCRIBED!</span> You are registered for archive notification updates.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="dev@github.com"
                    className="flex-1 border-2 border-[#10201d] bg-[#f7f7f2] px-4 py-3 font-mono text-xs text-[#10201d] placeholder-[#10201d]/50 shadow-[3px_3px_0_#10201d] focus:outline-none focus:ring-2 focus:ring-[#f5b726]"
                  />
                  <Button
                    type="submit"
                    variant="gold"
                    size="md"
                    isLoading={isSubmitting}
                    className="shrink-0"
                  >
                    GET NOTIFIED →
                  </Button>
                </form>
              )}
            </div>

            {/* Back Navigation Bar */}
            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t-2 border-[#10201d] pt-6 sm:flex-row">
              <Link
                href="/"
                className="group inline-flex items-center gap-2 font-mono text-xs font-bold text-[#10201d] hover:text-[#e53927]"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                <span>← BACK TO HACKTOBERFEST HOME</span>
              </Link>

              <div className="flex items-center gap-4 font-mono text-xs text-[#10201d]/70">
                <span>PCCOE ACM STUDENT CHAPTER</span>
                <span>//</span>
                <span>2026 EDITION</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
