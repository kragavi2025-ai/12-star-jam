'use client';

import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Sparkles } from 'lucide-react';
import EnquiryForm from '@/components/EnquiryForm';

export default function FloatingEnquiryDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* Fixed Bottom-Right Floating Enquiry Pill Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Enquire Now"
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2.5 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full bg-gradient-to-r from-[#7E22CE] via-[#C026D3] to-[#FF2A85] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-[0_10px_28px_-4px_rgba(236,72,153,0.55),0_0_18px_rgba(126,34,206,0.45)] hover:shadow-[0_14px_34px_-2px_rgba(255,42,133,0.75),0_0_24px_rgba(147,51,234,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer border border-white/25"
      >
        <span>Enquire Now</span>
        <ArrowRight className="w-4 h-4 text-white cta-arrow-glide" />
      </button>

      {/* Backdrop Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-50 bg-[#150225]/55 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Right-Side Slide-In Enquiry Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="floating-enquiry-title"
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-gradient-to-b from-white via-[#FCF7FC] to-[#FDF2F8] shadow-2xl border-l border-pink-200/70 flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="px-6 py-5 border-b border-pink-100 flex items-start justify-between gap-4 bg-white/80 backdrop-blur-sm">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-100 text-[#7E22CE] text-[10px] font-extrabold uppercase tracking-widest">
              <Sparkles className="w-3 h-3 text-[#FF2A85]" />
              Admissions Open
            </span>
            <h2
              id="floating-enquiry-title"
              className="mt-1.5 text-xl font-bold font-serif text-[#280544]"
            >
              Admission Enquiry
            </h2>
            <p className="text-xs text-[#581C87]/80 mt-0.5">
              Play School (Montessori Education) • Pre-KG • LKG • UKG (ICSE Syllabus)
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close enquiry form"
            className="p-2 rounded-full text-[#280544] hover:bg-pink-100/80 hover:text-[#FF2A85] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <EnquiryForm
            idPrefix="drawer"
            showDoneButton
            onDone={() => setIsOpen(false)}
          />
        </div>
      </aside>
    </>
  );
}
