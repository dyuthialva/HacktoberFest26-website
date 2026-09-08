'use client';

import { Plus, MessageSquare, Mail, ExternalLink } from 'lucide-react';
import Parallax from './Parallax';
import { ColorSquares, HacktoberfestLogo, DecoTopLeft, DecoBottomRight } from './DecoElements';

function GithubIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function TwitterIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const faqs = [
  {
    question: 'WHAT IS HACKTOBERFEST?',
    answer:
      'Hacktoberfest is DigitalOcean’s annual month-long celebration of open-source software. Now entering its 13th edition in 2026, it brings together developers, students, open-source maintainers, and community leaders worldwide to collaborate, learn, and contribute to public codebases.',
  },
  {
    question: 'HOW DO I PARTICIPATE AND EARN REWARDS?',
    answer:
      'Register for Hacktoberfest anytime between September 18 and October 31. Then, submit 4 valid pull/merge requests between October 1 and October 31 to participating GitHub or GitLab repositories. Once verified, you can choose between an official 2026 Holopin digital badge or sponsoring a real tree planted in the Hacktoberfest forest.',
  },
  {
    question: 'CAN I CONTRIBUTE USING AI TOOLS IN 2026?',
    answer:
      'Yes, thoughtful AI-assisted coding is embraced, provided that human judgment, comprehension, and code correctness are applied. Unchecked boilerplate code, automated spam bots, and non-functional hallucinations will be immediately marked as spam/invalid and result in disqualification. Quality contributions always matter most.',
  },
  {
    question: 'HOW CAN PROJECT MAINTAINERS OPT IN?',
    answer:
      'Maintainers can opt into Hacktoberfest by adding the "hacktoberfest" topic to their GitHub or GitLab repositories. Label beginner-friendly issues with "good first issue" or "hacktoberfest". PRs can also be accepted by adding the "hacktoberfest-accepted" label or by approving and merging them.',
  },
  {
    question: 'WHAT COUNTS AS SPAM OR AN INVALID PULL REQUEST?',
    answer:
      'PRs that simply fix typos in README files, reformat spacing without substance, create useless automated commits, or fail to follow project contribution guidelines will be marked as "spam" or "invalid" by maintainers. Two spam flags disqualify an account from Hacktoberfest permanently.',
  },
  {
    question: 'CAN NON-CODERS PARTICIPATE?',
    answer:
      'Absolutely! Technical writing, translation and localization, UI/UX audits, bug triage, and creating reproduction steps are all vital open source contributions. Many projects welcome documentation improvements and issue reproductions as qualifying pull requests.',
  },
];

const partners = [
  {
    name: 'DigitalOcean',
    role: 'FOUNDING PARTNER',
    description: 'Cloud infrastructure designed for developers, startups, and growing tech ecosystems.',
    link: 'https://www.digitalocean.com',
    badge: 'FOUNDING HOST',
  },
  {
    name: 'Cloudflare',
    role: 'GLOBAL INFRASTRUCTURE',
    description: 'Empowering open source tools with global edge networking and security.',
    link: 'https://cloudflare.com',
    badge: 'SPONSOR',
  },
  {
    name: 'DEV Community',
    role: 'DEVELOPER NETWORK',
    description: 'The constructive and inclusive social network for software developers.',
    link: 'https://dev.to',
    badge: 'MEDIA PARTNER',
  },
  {
    name: 'Major League Hacking',
    role: 'STUDENT COMMUNITY',
    description: 'The official student hackathon league empowering the next generation of builders.',
    link: 'https://mlh.io',
    badge: 'STUDENT PARTNER',
  },
];

export default function ContactSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#2e4742] text-[#f7f7f2]"
    >
      {/* Decorative Parallax Accents */}
      <Parallax speed={0.25} className="pointer-events-none absolute -left-12 top-10 w-52 opacity-15">
        <DecoTopLeft />
      </Parallax>
      <Parallax speed={-0.2} className="pointer-events-none absolute right-4 top-1/3 w-64 opacity-15">
        <DecoBottomRight />
      </Parallax>

      {/* =========================================================
          FAQ SECTION
      ========================================================== */}
      <div className="relative mx-auto max-w-5xl px-6 pt-28 pb-20 md:px-16">
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-3">
            <ColorSquares />
            <div className="tag-hacktober-red font-mono text-[10px] uppercase tracking-wider">
              [ 07 // FREQUENTLY ASKED QUESTIONS ]
            </div>
          </div>

          <h2 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl">
            FREQUENTLY ASKED
            <br />
            <span className="text-[#f5b726]">QUESTIONS.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-mono text-xs uppercase tracking-widest text-[#8bb2de]">
            // EVERYTHING YOU NEED TO KNOW ABOUT HACKTOBERFEST 2026
          </p>
        </div>

        {/* Neo-brutalist Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group border-2 border-[#10201d] bg-[#f7f7f2] text-[#10201d] shadow-[5px_5px_0_#671912] transition-all duration-150 open:shadow-[7px_7px_0_#671912]"
            >
              <summary className="flex cursor-pointer items-center justify-between p-5 font-mono select-none outline-none focus-visible:bg-[#f5b726]/20">
                <div className="flex items-center gap-3 pr-4">
                  <span className="border border-[#10201d] bg-white px-2 py-0.5 text-[11px] font-bold text-[#e53927]">
                    0{index + 1}
                  </span>
                  <span className="font-display text-lg font-bold uppercase tracking-tight text-[#10201d] group-hover:text-[#e53927] transition-colors">
                    {faq.question}
                  </span>
                </div>

                <div className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#10201d] bg-[#f5b726] shadow-[2px_2px_0_#10201d] transition-transform duration-200 group-open:rotate-45 group-open:bg-[#e53927] group-open:text-white">
                  <Plus className="h-4 w-4" />
                </div>
              </summary>

              <div className="border-t-2 border-[#10201d] bg-white p-5 font-mono text-xs leading-relaxed text-[#10201d]/85">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* =========================================================
          PARTNERS & SPONSORS GRID
      ========================================================== */}
      <div className="relative border-y-2 border-[#10201d] bg-[#10201d] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <ColorSquares />
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#f5b726]">
                  COMMUNITY BACKING
                </span>
              </div>
              <h3 className="font-display text-4xl font-black uppercase tracking-tight text-[#f7f7f2] md:text-5xl">
                PRESENTED BY PARTNERS.
              </h3>
            </div>
            <p className="max-w-md font-mono text-xs text-[#f7f7f2]/70">
              Hacktoberfest is made possible by mission-aligned organizations
              investing in the sustainable future of open source software.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((partner) => (
              <a
                key={partner.name}
                href={partner.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border-2 border-[#10201d] bg-[#f7f7f2] p-5 text-[#10201d] shadow-[5px_5px_0_#8a5d13] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#8a5d13] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#8a5d13]"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="border border-[#10201d] bg-[#f5b726] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#10201d]">
                      {partner.badge}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#10201d]/60 group-hover:text-[#e53927] transition-colors" />
                  </div>
                  <h4 className="font-display text-xl font-black uppercase text-[#10201d]">
                    {partner.name}
                  </h4>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[#10201d]/75">
                    {partner.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#10201d]/20 pt-2 font-mono text-[10px] font-bold text-[#e53927] uppercase">
                  VISIT SITE ↗
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================
          RETRO TERMINAL FOOTER
      ========================================================== */}
      <footer className="relative bg-[#10201d] px-6 pt-16 pb-12 text-[#f7f7f2] md:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            {/* Logo and About */}
            <div>
              <div className="text-[#f7f7f2]">
                <HacktoberfestLogo className="h-7 w-auto" />
              </div>
              <p className="mt-4 max-w-sm font-mono text-xs leading-relaxed text-[#f7f7f2]/70">
                Hacktoberfest is the month-long virtual festival of open-source
                contributions. 13 years of connecting developers, writing code,
                and planting forests.
              </p>

              <div className="mt-6 flex items-center gap-2">
                <ColorSquares />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#8bb2de]">
                  DIGITALOCEAN × DEV × MLH
                </span>
              </div>
            </div>

            {/* Resources */}
            <div>
              <p className="border-b border-[#f7f7f2]/20 pb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#f5b726]">
                RESOURCES
              </p>
              <ul className="mt-4 space-y-2.5 font-mono text-xs text-[#f7f7f2]/80">
                <li>
                  <a href="#about" className="hover:text-[#f5b726] transition-colors">
                    → Participation Values
                  </a>
                </li>
                <li>
                  <a href="#events" className="hover:text-[#f5b726] transition-colors">
                    → Host an Event Kit
                  </a>
                </li>
                <li>
                  <a href="#schedule" className="hover:text-[#f5b726] transition-colors">
                    → 2014-2026 Timeline
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#f5b726] transition-colors">
                    → Visual Archive
                  </a>
                </li>
              </ul>
            </div>

            {/* Channels */}
            <div>
              <p className="border-b border-[#f7f7f2]/20 pb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#f5b726]">
                CHANNELS
              </p>
              <ul className="mt-4 space-y-2.5 font-mono text-xs text-[#f7f7f2]/80">
                <li>
                  <a
                    href="https://discord.gg/hacktoberfest"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#8bb2de] transition-colors"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Official Discord</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#8bb2de] transition-colors"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>GitHub Repos</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/hacktoberfest"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#8bb2de] transition-colors"
                  >
                    <TwitterIcon className="h-3.5 w-3.5" />
                    <span>Twitter / X</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hacktoberfest@digitalocean.com"
                    className="flex items-center gap-2 hover:text-[#8bb2de] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Contact Team</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <p className="border-b border-[#f7f7f2]/20 pb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#f5b726]">
                GOVERNANCE
              </p>
              <ul className="mt-4 space-y-2.5 font-mono text-xs text-[#f7f7f2]/80">
                <li>
                  <a href="#" className="hover:text-[#e97b77] transition-colors">
                    Code of Conduct
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e97b77] transition-colors">
                    Terms &amp; Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e97b77] transition-colors">
                    Report Spam / Abuse
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e97b77] transition-colors">
                    Brand Guidelines
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom ASCII & Copyright Banner */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t-2 border-[#f7f7f2]/20 pt-8 font-mono text-xs text-[#f7f7f2]/60 md:flex-row">
            <div className="flex items-center gap-2 text-center md:text-left">
              <span>© 2014 – 2026 DIGITALOCEAN, LLC. ALL RIGHTS RESERVED.</span>
            </div>

            <button
              onClick={scrollToTop}
              className="border-2 border-[#f7f7f2] bg-[#e53927] px-3 py-1.5 font-mono text-xs font-bold uppercase text-[#f7f7f2] shadow-[3px_3px_0_#671912] transition-all hover:bg-white hover:text-[#10201d]"
            >
              [ ↑ BACK TO CANOPY ]
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}