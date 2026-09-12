import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';
import LeaderboardSection from '@/components/forest/LeaderboardSection';
import { HacktoberfestLogo } from '@/components/forest/DecoElements';

export const metadata = {
  title: 'Leaderboard | Hacktoberfest 2026',
  description: 'Live contributor leaderboard for Hacktoberfest 2026. See who is leading the open source sprint.',
};

export default function LeaderboardPage() {
  return (
    <main className="min-h-screen w-full bg-[#2e4742]">
      {/* Top Header with Back to Home navigation */}
      <header className="fixed top-0 left-0 right-0 z-[100] w-full border-b-2 border-[#10201d] bg-[#3d5f58] text-[#f7f7f2]">
        <div className="mx-auto flex min-h-[68px] max-w-[1600px] items-center justify-between px-4 sm:px-6 md:px-8 xl:px-10 md:min-h-[78px]">
          {/* Logo / Brand linking back to Home */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 sm:gap-3.5 text-left transition hover:opacity-95 focus-visible:outline-none shrink-0"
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
          </Link>

          {/* Back to Home Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 border-2 border-[#10201d] bg-[#f7f7f2] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#10201d] shadow-[3px_3px_0_#10201d] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#8bb2de] hover:shadow-[4px_4px_0_#10201d] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-24 sm:pt-28">
        <LeaderboardSection />
      </div>
    </main>
  );
}
