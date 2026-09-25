'use client';

import { useEffect, useRef } from 'react';
import { X, GraduationCap, Globe } from 'lucide-react';

interface PccoeModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventTitle: string;
  pccoeUrl: string;
  externalUrl: string;
}

export default function PccoeModal({
  isOpen,
  onClose,
  eventTitle,
  pccoeUrl,
  externalUrl,
}: PccoeModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Escape key handler
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  const handleChoice = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(16,32,29,0.72)', backdropFilter: 'blur(4px)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pccoe-modal-title"
    >
      <div
        className="relative w-full max-w-md border-2 border-[#10201d] bg-[#f7f7f2] shadow-[10px_10px_0_#10201d]"
        style={{ animation: 'pccoeModalIn 0.22s cubic-bezier(0.34,1.56,0.64,1) both' }}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between border-b-2 border-[#10201d] bg-[#10201d] px-6 py-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#f5b726]">
              Registration
            </p>
            <h2
              id="pccoe-modal-title"
              className="font-heading text-lg font-extrabold text-[#f7f7f2]"
            >
              {eventTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center border border-[#f7f7f2]/30 text-[#f7f7f2] transition-colors hover:bg-[#f7f7f2]/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* BODY */}
        <div className="px-6 py-7">
          <p className="font-sans text-sm leading-relaxed text-[#10201d]/80">
            To direct you to the right registration portal, please tell us:
          </p>
          <p className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#10201d]">
            Are you from PCCOE?
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#34433f]">
            Pimpri Chinchwad College of Engineering, Pune
          </p>

          <div className="mt-7 flex flex-col gap-3">
            {/* YES — PCCOE */}
            <button
              type="button"
              onClick={() => handleChoice(pccoeUrl)}
              className="group flex w-full items-center gap-4 border-2 border-[#10201d] bg-[#e53927] px-5 py-4 text-left shadow-[5px_5px_0_#10201d] transition-all hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#10201d] active:translate-y-0 active:shadow-[3px_3px_0_#10201d] cursor-pointer"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#f7f7f2]/40 bg-[#f7f7f2]/15">
                <GraduationCap className="h-5 w-5 text-[#f7f7f2]" />
              </span>
              <div>
                <p className="font-heading text-base font-extrabold text-[#f7f7f2]">
                  Yes, I&apos;m from PCCOE
                </p>
                <p className="font-mono text-[10px] text-[#f7f7f2]/70">
                  Google Form &rarr; College Registration
                </p>
              </div>
              <span className="ml-auto font-mono text-base font-bold text-[#f7f7f2] transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </button>

            {/* NO — External */}
            <button
              type="button"
              onClick={() => handleChoice(externalUrl)}
              className="group flex w-full items-center gap-4 border-2 border-[#10201d] bg-[#f7f7f2] px-5 py-4 text-left shadow-[5px_5px_0_#10201d] transition-all hover:-translate-y-0.5 hover:bg-[#e4e5da] hover:shadow-[7px_7px_0_#10201d] active:translate-y-0 active:shadow-[3px_3px_0_#10201d] cursor-pointer"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#10201d] bg-[#3d5f58]">
                <Globe className="h-5 w-5 text-[#f7f7f2]" />
              </span>
              <div>
                <p className="font-heading text-base font-extrabold text-[#10201d]">
                  No, I&apos;m from outside PCCOE
                </p>
                <p className="font-mono text-[10px] text-[#34433f]">
                  Unstop &rarr; Open Registration
                </p>
              </div>
              <span className="ml-auto font-mono text-base font-bold text-[#10201d] transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </button>
          </div>
        </div>

        {/* FOOTER */}
        <div className="border-t-2 border-[#10201d]/10 px-6 py-3">
          <p className="font-mono text-[10px] text-[#34433f]">
            You will be redirected to the appropriate registration portal in a new tab.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes pccoeModalIn {
          from { opacity: 0; transform: scale(0.9) translateY(12px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
