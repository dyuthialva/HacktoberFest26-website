'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Button from './Button';
import { HacktoberfestLogo } from './DecoElements';
import { Menu, X } from 'lucide-react';

const navItems: { label: string; target: string; href?: string }[] = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Upcoming Events', target: 'upcoming-events' },
  { label: 'Timeline', target: 'schedule' },
  { label: 'Gallery', target: 'gallery' },
  { label: 'Leaderboard', target: 'leaderboard', href: '/leaderboard' },
  { label: 'FAQs and Contact Us', target: 'contact' },
];

export default function Navbar() {
  const [showBanner, setShowBanner] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.target))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] w-full">
      {/* =========================================================
          PREPTEMBER ANNOUNCEMENT BANNER
          ========================================================= */}
      {showBanner && (
        <div className="relative z-[11] border-b-2 border-[#10201d] bg-[#8bb2de] text-[#10201d] transition-all">
          <div className="mx-auto flex min-h-[40px] max-w-7xl items-center justify-center px-6 py-2 text-center md:min-h-[44px]">
            <a
              href="#upcoming-events"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('upcoming-events');
              }}
              className="group font-mono text-[0.74rem] font-medium tracking-wide no-underline md:text-[0.78rem]"
            >
              Registration is live! Explore upcoming events &amp; workshops.
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-1 ml-1.5"
              >
                →
              </span>
            </a>
            <button
              type="button"
              aria-label="Close banner"
              onClick={() => setShowBanner(false)}
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center p-0 text-[#10201d] transition hover:opacity-60 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* =========================================================
          MAIN NAVIGATION BAR
          ========================================================= */}
      <nav
        aria-label="Main navigation"
        className="w-full border-b-2 border-[#10201d] bg-[#3d5f58] text-[#f7f7f2]"
      >
        <div className="mx-auto flex min-h-[68px] max-w-[1600px] items-center justify-between px-4 sm:px-6 md:px-8 xl:px-10 md:min-h-[78px]">
          {/* BRAND: ACM PCCOE & HACKTOBERFEST WORDMARK */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            aria-label="Hacktoberfest 2026 Home"
            className="group flex items-center gap-2.5 sm:gap-3.5 text-left transition hover:opacity-95 focus-visible:outline-none cursor-pointer shrink-0 mr-4 lg:mr-8"
          >
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 md:h-[52px] md:w-[52px] items-center justify-center border-2 border-[#10201d] bg-[#f7f7f2] p-1.5 shadow-[2.5px_2.5px_0_#10201d] transition-transform duration-150 group-hover:-translate-y-0.5">
              <img
                src="/pccoe-acm-logo.png"
                alt="PCCOE ACM Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="hidden sm:block h-7 w-px bg-[#f7f7f2]/30" />
            <HacktoberfestLogo className="h-6 md:h-8 w-auto text-[#f7f7f2]" />
          </button>

          {/* DESKTOP NAV LINKS */}
          <div className="hidden items-center gap-4 xl:gap-7 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.target;
              const cls = `font-mono text-[0.78rem] tracking-wide transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'text-[#f7f7f2] underline decoration-2 underline-offset-4'
                  : 'text-[#f7f7f2]/80 hover:text-[#f7f7f2] hover:underline decoration-1 underline-offset-4'
              }`;
              if (item.href) {
                return (
                  <Link key={item.target} href={item.href} className={cls}>
                    {item.label}
                  </Link>
                );
              }
              return (
                <button
                  key={item.target}
                  onClick={() => scrollToSection(item.target)}
                  className={cls}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* RIGHT ACTION: REGISTER / HOST CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0 ml-4">
            <Button
              variant="primary"
              size="sm"
              onClick={() => scrollToSection('register')}
            >
              Register Now
            </Button>
          </div>

          {/* MOBILE MENU TOGGLE BUTTON */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center border-2 border-[#10201d] bg-[#f7f7f2] text-[#10201d] shadow-[3px_3px_0_#671912] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* MOBILE MENU ACCORDION */}
        {mobileMenuOpen && (
          <div className="border-t-2 border-[#10201d] bg-[#3d5f58] px-6 py-6 lg:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => {
                const mobileCls = "text-left font-mono text-sm font-semibold tracking-wide text-[#f7f7f2] hover:underline";
                if (item.href) {
                  return (
                    <Link
                      key={item.target}
                      href={item.href}
                      className={mobileCls}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <button
                    key={item.target}
                    onClick={() => scrollToSection(item.target)}
                    className={mobileCls}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-3">
                <Button
                  variant="primary"
                  fullWidth
                  size="md"
                  onClick={() => scrollToSection('register')}
                >
                  Register Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
