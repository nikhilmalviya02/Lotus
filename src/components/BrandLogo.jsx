import React from 'react';

export function LotusMotif({ className = 'w-8 h-8', strokeWidth = 1.5 }) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center petal */}
      <path
        d="M32 6C27.5 14 27.5 26 32 34C36.5 26 36.5 14 32 6Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* Inner left & right petals */}
      <path
        d="M32 34C24.5 29 20 19 21 11C26 14.5 29.5 22 32 34Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M32 34C39.5 29 44 19 43 11C38 14.5 34.5 22 32 34Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* Outer left & right petals */}
      <path
        d="M32 35C22 34 12.5 27.5 10 19C17 19.5 25 25 32 35Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M32 35C42 34 51.5 27.5 54 19C47 19.5 39 25 32 35Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* Base stem / arc */}
      <path
        d="M16 39C24 41.5 40 41.5 48 39"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({ compact = false }) {
  return (
    <a href="#home" className="inline-flex items-center gap-3 group focus:outline-none">
      {/* LE Monogram Emblem */}
      <div className="relative flex items-center justify-center w-11 h-11 rounded-lg border border-[#C89B4B]/50 bg-[#0B1C36] shadow-md group-hover:border-[#E2BC6B] transition-colors">
        <svg viewBox="0 0 44 44" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="leGold" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3DCA2" />
              <stop offset="50%" stopColor="#C89B4B" />
              <stop offset="100%" stopColor="#A67C32" />
            </linearGradient>
          </defs>
          {/* Outer L */}
          <path d="M9 8V34H34" stroke="url(#leGold)" strokeWidth="4" strokeLinecap="square" />
          {/* Inner E / Architectural step */}
          <path d="M17 14H33M17 14V26H33M17 20H29" stroke="#F5F0E6" strokeWidth="2.8" strokeLinecap="square" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1 tracking-[0.18em] font-serif-display font-bold text-xl sm:text-2xl text-[#F5F0E6]">
          <span>L</span>
          <LotusMotif className="w-5 h-5 text-[#E2BC6B] -mx-0.5" strokeWidth={1.8} />
          <span>TUS</span>
        </div>
        <span className="text-[10px] sm:text-[11px] tracking-[0.34em] text-[#E2BC6B] font-semibold mt-0.5">
          ENTERPRISES
        </span>
        {!compact && (
          <span className="hidden lg:block text-[9px] tracking-[0.18em] text-[#F5F0E6]/65 uppercase mt-1">
            Turnkey Interiors &amp; Project Solutions
          </span>
        )}
      </div>
    </a>
  );
}

export function SinceBadge({ className = '' }) {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center w-28 h-28 rounded-full border-2 border-[#E2BC6B] bg-gradient-to-br from-[#112646] via-[#071324] to-[#050E1C] text-center shadow-xl relative ${className}`}
    >
      <div className="absolute inset-1 rounded-full border border-[#C89B4B]/45 pointer-events-none" />
      <LotusMotif className="w-7 h-5 text-[#E2BC6B] mb-0.5" strokeWidth={1.6} />
      <span className="text-[10px] tracking-[0.2em] font-bold text-[#F5F0E6] uppercase">LOTUS</span>
      <span className="text-[7px] tracking-[0.15em] text-[#E2BC6B] uppercase">ENTERPRISES</span>
      <div className="w-12 h-px bg-[#C89B4B]/50 my-1" />
      <span className="text-[9px] tracking-[0.16em] text-[#F0D799] font-semibold">SINCE 1984</span>
    </div>
  );
}
