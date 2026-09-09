'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  Globe,
  ChevronDown,
  ChevronUp,
  Shield,
  CornerDownRight,
} from 'lucide-react';

/**
 * CONTACT WAYPOINT — Community Links, Social & FAQ
 *
 * Edit this file to change the Contact section content that appears
 * during the forest walk. Modify the `faqs` array to update questions,
 * and the social links section for community channels.
 *
 * ── DATA SOURCE ──────────────────────────────────────────────
 * Migrated from PCCoE ACM Hacktoberfest 2025.
 * Known links: Unstop registration, Google Forms, ACM chapter.
 * Social links are [PLACEHOLDER] — replace with real 2026 links.
 * ─────────────────────────────────────────────────────────────
 */

// ── COMMUNITY LINKS ───────────────────────────────────────────
// [PLACEHOLDER] Replace href values with actual 2026 links
const communityLinks = [
  {
    label: 'Register on Unstop',
    href: 'https://unstop.com', // [PLACEHOLDER] replace with actual Unstop event link
    description: 'Official registration portal',
  },
  {
    label: 'PCCoE ACM GitHub',
    href: 'https://github.com', // [PLACEHOLDER] replace with actual PCCoE ACM GitHub org
    description: 'Browse open issues & repos',
  },
  {
    label: 'ACM Chapter Instagram',
    href: 'https://instagram.com', // [PLACEHOLDER] replace with actual Instagram handle
    description: 'Follow for updates',
  },
];

// ── FAQ DATA ──────────────────────────────────────────────────
const faqs = [
  {
    q: 'Who can participate in PCCoE ACM Hacktoberfest 2026?',
    a: 'All students of Pimpri Chinchwad College of Engineering (PCCoE) are welcome to participate. Students from all branches and years can join. Registration is done via Unstop.',
  },
  {
    q: 'What counts as a valid Hacktoberfest Pull Request?',
    a: 'A pull request must be submitted between October 1 and October 31 UTC to a public repository with the `hacktoberfest` topic, or labeled `hacktoberfest-accepted` by a maintainer. The PR must be merged, approved, or tagged as accepted. Spam PRs will be marked invalid.',
  },
  {
    q: 'What rewards will I receive for completing Hacktoberfest?',
    a: 'Completers who submit 4 accepted PRs will receive: (1) the official Hacktoberfest digital badge on Holopin, (2) a Tree-Nation tree-planting certificate, and (3) a PCCoE ACM participation & achievement certificate.',
  },
  {
    q: 'What is "Hacktopia" and how do I join?',
    a: 'Hacktopia is PCCoE ACM\'s internal themed hackathon held during October as part of Hacktoberfest. All registered participants are eligible. Details are announced via the PCCoE ACM Instagram and college notice boards.',
  },
  {
    q: 'What is the policy on AI-generated or spam pull requests?',
    a: 'Uncurated AI-generated pull requests, automated typo fixes, and low-effort spam will be marked invalid by maintainers. Repeated violations may result in disqualification. Focus on genuine, meaningful contributions.',
  },
];

export const ContactContent: React.FC = () => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  return (
    <>
      <div className="text-center mb-5">
        <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#8BB2DE] font-semibold mb-2">
          <MessageSquare className="w-4 h-4" />
          <span>Community & Support</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F7F7F2] tracking-tight">
          Get in Touch
        </h2>
        <p className="text-[10px] text-[#F7F7F2]/60 mt-1">
          PCCoE ACM Student Chapter · Hacktoberfest 2026
        </p>
      </div>

      {/* Community Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {communityLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="glass-panel p-4 rounded-xl border border-[#8BB2DE]/20 hover:border-[#8BB2DE]/50 transition-all text-center group"
          >
            <Globe className="w-5 h-5 text-[#8BB2DE] mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-sm font-bold text-[#F7F7F2] group-hover:text-[#8BB2DE] transition-colors">
              {link.label}
            </div>
            <div className="text-[10px] text-[#F7F7F2]/60 mt-0.5">
              {link.description}
            </div>
          </a>
        ))}
      </div>

      {/* FAQ Accordion */}
      <div className="mb-4">
        <div className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#8BB2DE] font-semibold mb-3">
          <Shield className="w-3.5 h-3.5" />
          <span>Frequently Asked Questions</span>
        </div>
        <div className="space-y-2.5">
          {faqs.map((faq, idx) => {
            const isOpen = expandedFaq === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-xl border border-[#8BB2DE]/20 overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(isOpen ? null : idx)}
                  className="w-full p-3.5 text-left flex items-center justify-between gap-3 font-bold text-xs sm:text-sm text-[#F7F7F2] hover:text-[#8BB2DE] transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 text-[#8BB2DE] shrink-0" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-[#F7F7F2]/60 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-3.5 pb-3.5 text-[10px] sm:text-xs text-[#F7F7F2]/80 leading-relaxed border-t border-[#8BB2DE]/10 pt-2.5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="text-center mt-4">
        <div className="inline-flex items-center gap-2 text-xs text-[#8BB2DE] italic">
          <CornerDownRight className="w-3.5 h-3.5 animate-pulse" />
          <span>Almost there — register ahead at the next bend...</span>
        </div>
      </div>
    </>
  );
};
