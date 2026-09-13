'use client';

import { useState, FormEvent } from 'react';
import { Plus, MessageSquare, Mail, Send, CheckCircle2, Heart, MapPin, Globe } from 'lucide-react';
import Parallax from './Parallax';
import { ColorSquares, HacktoberfestLogo, DecoTopLeft, DecoBottomRight } from './DecoElements';

function GithubIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function XIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.54a1.6 1.6 0 1 0 1.6 1.6 1.6 1.6 0 0 0-1.6-1.6Z" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const faqs = [
  {
    question: 'WHAT IS HACKTOBERFEST?',
    answer:
      'Hacktoberfest is an annual month-long celebration of open-source software. It brings together developers, students, open-source maintainers, and community leaders worldwide to collaborate, learn, and contribute to public codebases.',
  },
  {
    question: 'HOW DO I PARTICIPATE AND EARN REWARDS?',
    answer:
      'Register for Hacktoberfest anytime between September 18 and October 31. Then, submit valid pull/merge requests to participating repositories. Once verified, you earn official digital badges, certificates, and community recognition.',
  },
  {
    question: 'CAN BEGINNERS AND FIRST-TIME CONTRIBUTORS PARTICIPATE?',
    answer:
      'Absolutely! We provide dedicated beginner workshops, Git & GitHub labs, and curated good-first-issues with hands-on mentor tables.',
  },
  {
    question: 'HOW CAN PROJECT MAINTAINERS OPT IN?',
    answer:
      'Maintainers can opt in by adding the "hacktoberfest" topic to their GitHub repositories and labeling beginner-friendly issues with "good first issue".',
  },
  {
    question: 'WHAT COUNTS AS SPAM OR AN INVALID PULL REQUEST?',
    answer:
      'PRs that simply fix typos in README files, reformat spacing without substance, or create non-functional automated commits will be marked as invalid. Quality, thoughtful contributions are always rewarded.',
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message.');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
      <div className="relative mx-auto max-w-5xl px-6 pt-28 pb-16 md:px-16">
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
          CONTACT US / GET IN TOUCH SECTION (Hacktoberfest Neo-brutalist Theme)
      ========================================================== */}
      <div id="contact-form" className="relative border-t-2 border-[#10201d] bg-[#f7f7f2] px-6 py-24 text-[#10201d] md:px-12 lg:px-16">
        {/* Parallax accents */}
        <Parallax speed={0.15} className="pointer-events-none absolute right-6 top-8 w-44 opacity-20">
          <DecoTopLeft />
        </Parallax>

        <div className="relative mx-auto max-w-6xl">
          {/* Section Eyebrow & Title */}
          <div className="mb-12">
            <div className="mb-3 flex items-center gap-3">
              <ColorSquares />
              <div className="tag-hacktober-red font-mono text-[10px] uppercase tracking-wider">
                [ 08 // CONTACT &amp; SUPPORT ]
              </div>
            </div>

            <h2 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl">
              HAVE A QUESTION?
              <br />
              <span className="text-[#e53927]">GET IN TOUCH.</span>
            </h2>

            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-[#2e4742]/70">
              // DROP US A LINE • PCCOE ACM CORE TEAM IS READY TO HELP
            </p>
          </div>

          {/* Main Grid: Info + Contact Form */}
          <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:items-start">
            {/* LEFT COLUMN: GET IN TOUCH CARD */}
            <div className="border-2 border-[#10201d] bg-[#2e4742] p-8 text-[#f7f7f2] shadow-[8px_8px_0_#10201d] md:p-10">
              <div className="inline-flex items-center gap-2 border border-[#f7f7f2]/20 bg-[#10201d] px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#f5b726]">
                <Mail className="h-3.5 w-3.5 text-[#e53927]" />
                <span>DIRECT REACHOUT</span>
              </div>

              <h3 className="font-display mt-5 text-3xl font-black uppercase tracking-tight text-[#f7f7f2] md:text-4xl">
                Get in Touch
              </h3>

              <p className="mt-4 font-mono text-xs leading-relaxed text-[#f7f7f2]/85 md:text-sm">
                We&apos;d love to hear from you. Whether you have a question, a suggestion, sponsorship inquiry, or just want to say hi, drop us a line!
              </p>

              {/* Email Direct Box */}
              <div className="mt-8 border-2 border-[#10201d] bg-[#10201d] p-5 shadow-[4px_4px_0_#e53927]">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8bb2de]">
                  OFFICIAL INBOX
                </span>
                <a
                  href="mailto:acm@pccoepune.org"
                  className="mt-1 inline-block font-mono text-base font-bold text-[#f5b726] transition-colors hover:text-[#e97b77] md:text-lg"
                >
                  acm@pccoepune.org
                </a>
              </div>

              {/* Organization & Location details */}
              <div className="mt-8 space-y-4 border-t border-[#f7f7f2]/20 pt-6 font-mono text-xs text-[#f7f7f2]/80">
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#f5b726]">[ORG]</span>
                  <span>PCCOE ACM Student Chapter · Pune, India</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#e53927]">[VENUE]</span>
                  <span>Pimpri Chinchwad College of Engineering (PCCOE)</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#8bb2de]">[REPLY]</span>
                  <span>Quick response within 24 business hours</span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: CONTACT FORM */}
            <div className="border-2 border-[#10201d] bg-white p-8 text-[#10201d] shadow-[8px_8px_0_#671912] md:p-10">
              <div className="flex items-center justify-between border-b-2 border-[#10201d] pb-4">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#e53927]">
                    MESSAGE DESK
                  </span>
                  <h3 className="font-display text-3xl font-black uppercase tracking-tight text-[#10201d]">
                    Contact Us
                  </h3>
                </div>
                <Send className="h-6 w-6 text-[#2e4742]" />
              </div>

              {submitted ? (
                <div className="my-8 border-2 border-[#10201d] bg-[#f7f7f2] p-8 text-center shadow-[4px_4px_0_#10201d]">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#2e4742]" />
                  <h4 className="font-display mt-4 text-2xl font-black uppercase text-[#10201d]">
                    Message Sent!
                  </h4>
                  <p className="font-mono mt-2 text-xs text-[#10201d]/80">
                    Thank you for reaching out. The PCCOE ACM team will get back to you soon.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 border-2 border-[#10201d] bg-[#10201d] px-6 py-2.5 font-mono text-xs font-bold uppercase text-[#f7f7f2] shadow-[3px_3px_0_#e53927] transition-all hover:bg-[#e53927] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {/* Error Banner */}
                  {error && (
                    <div className="border-2 border-[#e53927] bg-[#e53927]/10 px-4 py-3 font-mono text-xs text-[#e53927] shadow-[3px_3px_0_#e53927]">
                      ⚠ {error}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#10201d]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full border-2 border-[#10201d] bg-[#f7f7f2] px-4 py-3 font-mono text-xs text-[#10201d] shadow-[3px_3px_0_#10201d] outline-none transition-all placeholder:text-[#10201d]/40 focus:border-[#e53927] focus:shadow-[3px_3px_0_#e53927]"
                    />
                  </div>

                  {/* Your Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#10201d]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter your email"
                      className="w-full border-2 border-[#10201d] bg-[#f7f7f2] px-4 py-3 font-mono text-xs text-[#10201d] shadow-[3px_3px_0_#10201d] outline-none transition-all placeholder:text-[#10201d]/40 focus:border-[#e53927] focus:shadow-[3px_3px_0_#e53927]"
                    />
                  </div>

                  {/* Your Message or Suggestion */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-[#10201d]"
                    >
                      Your Message or Suggestion
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Type your suggestion..."
                      className="w-full border-2 border-[#10201d] bg-[#f7f7f2] px-4 py-3 font-mono text-xs text-[#10201d] shadow-[3px_3px_0_#10201d] outline-none transition-all placeholder:text-[#10201d]/40 focus:border-[#e53927] focus:shadow-[3px_3px_0_#e53927] resize-y"
                    />
                  </div>

                  {/* Send Message Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full border-2 border-[#10201d] bg-[#e53927] py-3.5 px-6 font-mono text-xs font-black uppercase tracking-wider text-white shadow-[4px_4px_0_#10201d] transition-all hover:-translate-y-0.5 hover:bg-[#f5b726] hover:text-[#10201d] hover:shadow-[6px_6px_0_#10201d] active:translate-y-0 active:shadow-[2px_2px_0_#10201d] disabled:opacity-50 cursor-pointer md:w-auto"
                    >
                      {isSubmitting ? 'Sending Message…' : 'Send Message →'}
                    </button>
                  </div>
                </form>
              )}
            </div>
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
                Hacktoberfest is the month-long festival of open-source
                contributions organized by PCCOE ACM Student Chapter.
              </p>

              <div className="mt-6 flex items-center gap-2">
                <ColorSquares />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#8bb2de]">
                  PCCOE ACM STUDENT CHAPTER · PUNE
                </span>
              </div>
            </div>

            {/* Resources */}
            <div>
              <p className="border-b border-[#f7f7f2]/20 pb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#f5b726]">
                EXPLORE
              </p>
              <ul className="mt-4 space-y-2.5 font-mono text-xs text-[#f7f7f2]/80">
                <li>
                  <a href="#about" className="hover:text-[#f5b726] transition-colors">
                    → About Hacktoberfest
                  </a>
                </li>
                <li>
                  <a href="#upcoming-events" className="hover:text-[#f5b726] transition-colors">
                    → Events &amp; Workshops
                  </a>
                </li>
                <li>
                  <a href="#schedule" className="hover:text-[#f5b726] transition-colors">
                    → Event Timeline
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
                CONNECT
              </p>
              <ul className="mt-4 space-y-2.5 font-mono text-xs text-[#f7f7f2]/80">
                <li>
                  <a
                    href="https://instagram.com/pccoeacm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#8bb2de] transition-colors"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/company/pccoe-acm-student-chapter"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#8bb2de] transition-colors"
                  >
                    <LinkedinIcon className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com/pccoe.acm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#8bb2de] transition-colors"
                  >
                    <FacebookIcon className="h-3.5 w-3.5" />
                    <span>Facebook</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/pccoeacm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#8bb2de] transition-colors"
                  >
                    <XIcon className="h-3.5 w-3.5" />
                    <span>X</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="border-b border-[#f7f7f2]/20 pb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#f5b726]">
                CONTACT
              </p>
              <ul className="mt-4 space-y-2.5 font-mono text-xs text-[#f7f7f2]/80">
                <li className="flex items-start gap-2">
                  <Globe className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#8bb2de]" />
                  <a
                    href="https://pccoe.acm.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#f5b726] transition-colors"
                  >
                    pccoe.acm.org
                  </a>
                </li>
              <li className="flex items-start gap-2">
                <Mail className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#8bb2de]" />
                <span>acm@pccoepune.org</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#8bb2de]" />
                <span>
                  Near Akurdi Railway Station <br />
                  Rd,Sector No. 26, Pradhikaran,<br />
                  Nigdi, Pimpri-Chinchwad,<br />
                  Maharashtra 411044
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* Bottom ASCII & Copyright Banner */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t-2 border-[#f7f7f2]/20 pt-8 font-mono text-xs text-[#f7f7f2]/60 md:flex-row">
          <div className="flex items-center gap-2 text-center md:text-left">
            <span>© 2026 PCCOE ACM STUDENT CHAPTER. ALL RIGHTS RESERVED.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="border-2 border-[#f7f7f2] bg-[#e53927] px-3 py-1.5 font-mono text-xs font-bold uppercase text-[#f7f7f2] shadow-[3px_3px_0_#671912] transition-all hover:bg-white hover:text-[#10201d] cursor-pointer"
          >
            [ ↑ BACK TO TOP ]
          </button>
        </div>
      </div>
    </footer>
    </section >
  );
}
