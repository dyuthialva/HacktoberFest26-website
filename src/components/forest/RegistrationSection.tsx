'use client';

import { FormEvent, useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Sparkles, Terminal, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import Parallax from './Parallax';
import Button from './Button';
import { ColorSquares, DecoTopRight, DecoBottomLeft } from './DecoElements';

export default function RegistrationSection() {
  const [submitted, setSubmitted] = useState(false);
  const [role, setRole] = useState<'Contributor' | 'Maintainer' | 'Event Host'>('Contributor');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    github: '',
    track: 'Web & Frontend',
  });
  const [passId, setPassId] = useState('');

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#e53927', '#8bb2de', '#f5b726', '#e97b77', '#2e4742'],
      });
    } catch {
      // safe fallback if canvas is not initialized
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      const generatedPass = `HKTB-${Math.floor(100000 + Math.random() * 900000)}`;
      setPassId(generatedPass);
      setSubmitted(true);
      triggerConfetti();
    }, 600);
  };

  return (
    <section
      id="register"
      className="relative overflow-hidden bg-[#f7f7f2] px-6 py-28 text-[#10201d] md:px-16"
    >
      {/* Decorative Parallax Accents */}
      <Parallax speed={0.25} className="pointer-events-none absolute -right-10 -top-10 w-52 opacity-15">
        <DecoTopRight />
      </Parallax>
      <Parallax speed={-0.2} className="pointer-events-none absolute -bottom-16 -left-12 w-56 opacity-15">
        <DecoBottomLeft />
      </Parallax>

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          {/* Left Column: Heading and Info */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <ColorSquares />
              <div className="tag-hacktober-red font-mono text-[10px] uppercase tracking-wider">
                [ 06 // REGISTRATION ]
              </div>
            </div>

            <h2 className="font-display text-6xl font-black uppercase leading-[0.88] tracking-tight md:text-8xl">
              PLANT
              <br />
              YOUR SEED.
              <br />
              <span className="text-[#e53927]">JOIN THE FEST.</span>
            </h2>

            <p className="mt-8 max-w-lg font-mono text-xs uppercase tracking-widest text-[#2e4742]/70">
              // PREPTEMBER IS OPEN • OCTOBER HACKING BEGINS IN DAYS
            </p>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#10201d]/85">
              Your open source journey starts with showing up. Register to track your pull requests,
              qualify for the 2026 digital Holopin badge, or have a tree planted in the Hacktoberfest
              community forest.
            </p>

            {/* Protocol Alert Box */}
            <div className="mt-8 border-2 border-[#10201d] bg-[#f5b726]/20 p-5 shadow-[5px_5px_0_#8a5d13]">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#10201d]">
                <Terminal className="h-4 w-4 text-[#e53927]" />
                <span>OFFICIAL 2026 PARTICIPATION CRITERIA</span>
              </div>
              <ul className="mt-3 space-y-2 font-mono text-xs text-[#10201d]/80">
                <li className="flex items-center gap-2">
                  <span className="text-[#e53927] font-bold">[✓]</span>
                  <span>Register anytime between Sep 18 and Oct 31</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#e53927] font-bold">[✓]</span>
                  <span>Submit 4 valid PRs/MRs to opt-in public repos</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#e53927] font-bold">[✓]</span>
                  <span>Unlock your 2026 Holopin badge or plant a real tree</span>
                </li>
              </ul>
            </div>

            {/* Micro Badge Indicators */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#10201d] bg-[#10201d] text-2xl text-[#f7f7f2] shadow-[3px_3px_0_#671912]">
                🌱
              </div>
              <p className="font-mono text-xs text-[#10201d]/70">
                Partnered with <span className="font-bold text-[#10201d]">Tree-Nation</span> &amp;{' '}
                <span className="font-bold text-[#10201d]">Holopin</span> for verified eco and digital rewards.
              </p>
            </div>
          </div>

          {/* Right Column: Registration Card or Pass */}
          <div className="relative border-2 border-[#10201d] bg-white p-7 shadow-[9px_9px_0_#671912] md:p-10">
            {!submitted ? (
              <form onSubmit={handleSubmit}>
                {/* Form Header */}
                <div className="mb-6 flex items-center justify-between border-b-2 border-[#10201d] pb-4">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#e53927]">
                      PRE-REGISTRATION DESK
                    </span>
                    <h3 className="font-display text-3xl font-black uppercase tracking-tight text-[#10201d]">
                      START GROWING.
                    </h3>
                  </div>
                  <Sparkles className="h-6 w-6 text-[#f5b726]" />
                </div>

                {/* Role Selector Tabs */}
                <div className="mb-6">
                  <label className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#10201d]">
                    SELECT YOUR ROLE:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Contributor', 'Maintainer', 'Event Host'] as const).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setRole(item)}
                        className={`border-2 border-[#10201d] py-2.5 px-2 font-mono text-xs font-bold uppercase transition-all duration-150 ${
                          role === item
                            ? 'bg-[#10201d] text-[#f7f7f2] shadow-[3px_3px_0_#e53927] -translate-y-0.5'
                            : 'bg-[#f7f7f2] text-[#10201d] shadow-[2px_2px_0_#10201d] hover:bg-[#e97b77]/20'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#10201d]"
                    >
                      FULL NAME:
                    </label>
                    <input
                      id="name"
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Linus Torvalds"
                      className="w-full border-2 border-[#10201d] bg-[#f7f7f2] px-4 py-2.5 font-mono text-xs text-[#10201d] shadow-[3px_3px_0_#10201d] outline-none transition-all placeholder:text-[#10201d]/40 focus:border-[#e53927] focus:shadow-[3px_3px_0_#e53927]"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#10201d]"
                    >
                      EMAIL ADDRESS:
                    </label>
                    <input
                      id="email"
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="dev@hacktoberfest.org"
                      className="w-full border-2 border-[#10201d] bg-[#f7f7f2] px-4 py-2.5 font-mono text-xs text-[#10201d] shadow-[3px_3px_0_#10201d] outline-none transition-all placeholder:text-[#10201d]/40 focus:border-[#e53927] focus:shadow-[3px_3px_0_#e53927]"
                    />
                  </div>

                  {/* GitHub Handle */}
                  <div>
                    <label
                      htmlFor="github"
                      className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#10201d]"
                    >
                      GITHUB / GITLAB HANDLE:
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-xs font-bold text-[#e53927]">
                        @
                      </span>
                      <input
                        id="github"
                        required
                        type="text"
                        value={formData.github}
                        onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                        placeholder="your-username"
                        className="w-full border-2 border-[#10201d] bg-[#f7f7f2] py-2.5 pl-8 pr-4 font-mono text-xs text-[#10201d] shadow-[3px_3px_0_#10201d] outline-none transition-all placeholder:text-[#10201d]/40 focus:border-[#e53927] focus:shadow-[3px_3px_0_#e53927]"
                      />
                    </div>
                  </div>

                  {/* Focus Track */}
                  <div>
                    <label
                      htmlFor="track"
                      className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#10201d]"
                    >
                      PREFERRED HACK TRACK:
                    </label>
                    <select
                      id="track"
                      value={formData.track}
                      onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                      className="w-full border-2 border-[#10201d] bg-[#f7f7f2] px-3 py-2.5 font-mono text-xs text-[#10201d] shadow-[3px_3px_0_#10201d] outline-none transition-all focus:border-[#e53927] focus:shadow-[3px_3px_0_#e53927]"
                    >
                      <option value="Web & Frontend">Web &amp; Frontend (React, Next.js, Vue)</option>
                      <option value="Systems & Cloud">Systems &amp; Cloud (Go, Rust, Docker)</option>
                      <option value="AI & Agents">AI Models &amp; Agent Tooling</option>
                      <option value="Docs & Design">Docs, Localization &amp; UX</option>
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-8">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    isLoading={isSubmitting}
                    icon={<ArrowRight className="h-4 w-4" />}
                  >
                    {isSubmitting ? 'REGISTERING SEED…' : 'CONFIRM REGISTRATION →'}
                  </Button>
                </div>

                <p className="mt-4 text-center font-mono text-[10px] text-[#10201d]/60">
                  By registering you agree to the Hacktoberfest Code of Conduct and Participation Values.
                </p>
              </form>
            ) : (
              /* Success State: Festival Access Pass */
              <div className="flex flex-col justify-between text-left">
                <div className="border-b-2 border-dashed border-[#10201d] pb-6">
                  <div className="flex items-center justify-between">
                    <span className="border-2 border-[#10201d] bg-[#f5b726] px-2.5 py-1 font-mono text-xs font-black uppercase shadow-[2px_2px_0_#10201d]">
                      OFFICIAL FESTIVAL PASS
                    </span>
                    <CheckCircle2 className="h-6 w-6 text-[#2e4742]" />
                  </div>

                  <h3 className="font-display mt-4 text-4xl font-black uppercase leading-tight tracking-tight text-[#10201d]">
                    YOU&apos;RE IN FOR 2026.
                  </h3>

                  <p className="mt-2 font-mono text-xs text-[#2e4742]">
                    Your seed has been planted. Get your git remotes ready for October 1.
                  </p>
                </div>

                {/* Pass Ticket Stub */}
                <div className="my-6 border-2 border-[#10201d] bg-[#f7f7f2] p-5 shadow-[4px_4px_0_#10201d]">
                  <div className="flex items-center justify-between border-b border-[#10201d]/20 pb-3 font-mono text-xs">
                    <span className="font-bold text-[#e53927]">PASS IDENTIFIER</span>
                    <span className="font-bold">{passId}</span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs">
                    <div>
                      <span className="block text-[10px] text-[#10201d]/60">REGISTERED CONTRIBUTOR</span>
                      <span className="font-bold text-[#10201d]">{formData.name || 'Anonymous Contributor'}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#10201d]/60">GITHUB HANDLE</span>
                      <span className="font-bold text-[#10201d]">@{formData.github || 'contributor'}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#10201d]/60">ASSIGNED ROLE</span>
                      <span className="font-bold text-[#e53927]">{role}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#10201d]/60">FOCUS TRACK</span>
                      <span className="font-bold text-[#10201d]">{formData.track}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center gap-2 text-[#2e4742]">
                    <ShieldCheck className="h-4 w-4 text-[#8bb2de]" />
                    <span>Holopin profile connected for digital rewards</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#2e4742]">
                    <UserCheck className="h-4 w-4 text-[#f5b726]" />
                    <span>Welcome pack sent to {formData.email || 'your email'}</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={triggerConfetti}
                    className="flex-1 border-2 border-[#10201d] bg-[#f5b726] py-3 font-mono text-xs font-black uppercase text-[#10201d] shadow-[3px_3px_0_#10201d] hover:bg-[#e53927] hover:text-white transition-colors"
                  >
                    🎉 CELEBRATE AGAIN
                  </button>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="flex-1 border-2 border-[#10201d] bg-[#f7f7f2] py-3 font-mono text-xs font-black uppercase text-[#10201d] shadow-[3px_3px_0_#10201d] hover:bg-[#10201d] hover:text-white transition-colors"
                  >
                    REGISTER ANOTHER
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}