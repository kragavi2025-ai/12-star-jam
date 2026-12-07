'use client';

import React from 'react';
import { Phone } from 'lucide-react';

const SCHOOL_PHONE = '+917010585486';
const WHATSAPP_URL =
  'https://wa.me/917010585486?text=Hello%2012%20Star%20Jam%20School%2C%20I%20would%20like%20to%20enquire%20about%20admissions.';

/**
 * Floating Call and WhatsApp quick-action buttons stacked above the bottom-right scroll indicator.
 */
export default function FloatingActions() {
  return (
    <div className="fixed bottom-22 right-6 sm:bottom-24 sm:right-8 z-50 flex flex-col items-center gap-3">
      {/* WhatsApp Floating Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white border-2 border-white/85 flex items-center justify-center shadow-2xl shadow-emerald-950/30 transition-all duration-300 hover:scale-110 active:scale-90"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.592 4.46 1.716 6.404L3.1 28.8l6.564-1.724A12.744 12.744 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8Zm0 23.436a10.6 10.6 0 0 1-5.404-1.476l-.388-.232-3.896 1.024 1.04-3.796-.252-.4a10.59 10.59 0 0 1-1.628-5.656c0-5.864 4.772-10.636 10.636-10.636 5.864 0 10.636 4.772 10.636 10.636 0 5.864-4.772 10.636-10.744 10.636Zm5.836-7.968c-.32-.16-1.892-.932-2.184-1.04-.292-.108-.504-.16-.716.16-.212.32-.824 1.04-1.012 1.252-.184.212-.372.24-.692.08-.32-.16-1.352-.5-2.576-1.592-.952-.848-1.596-1.896-1.784-2.216-.184-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.184.212-.32.32-.532.108-.212.052-.4-.028-.56-.08-.16-.716-1.728-.984-2.368-.256-.62-.52-.536-.716-.544l-.612-.012c-.212 0-.56.08-.852.4-.292.32-1.116 1.092-1.116 2.66 0 1.568 1.144 3.084 1.304 3.296.16.212 2.252 3.436 5.456 4.82.764.328 1.36.524 1.824.672.764.244 1.46.208 2.008.128.612-.092 1.892-.772 2.16-1.52.268-.744.268-1.384.188-1.516-.08-.132-.292-.212-.612-.372Z" />
        </svg>
        <span className="absolute right-15 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-[#180327] text-white text-[10px] font-black uppercase tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none border border-emerald-400/40 shadow-lg">
          Chat on WhatsApp
        </span>
      </a>

      {/* Call Floating Button */}
      <a
        href={`tel:${SCHOOL_PHONE}`}
        aria-label="Call 12 * JAM School PRV LTD"
        className="group relative w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-gradient-pink-purple text-white border-2 border-white/85 flex items-center justify-center shadow-2xl shadow-pink-950/30 transition-all duration-300 hover:scale-110 active:scale-90"
      >
        <Phone className="w-5 h-5" />
        <span className="absolute right-15 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-[#180327] text-white text-[10px] font-black uppercase tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none border border-pink-400/40 shadow-lg">
          Call +91 70105 85486
        </span>
      </a>
    </div>
  );
}
