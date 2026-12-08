import React, { useId } from 'react';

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

export function BrandLogo({ compact = false, size = 'md', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const monogramGradId = `leGold-${uid}`;
  const wordmarkGradId = `lotusGold-${uid}`;

  const heightClass =
    size === 'lg'
      ? 'h-12 sm:h-16'
      : compact
        ? 'h-9 sm:h-10'
        : 'h-10 sm:h-12';

  return (
    <a
      href="#home"
      aria-label="Lotus Enterprises — Turnkey Solutions Interior Decoration"
      className={`inline-flex items-center max-w-full group focus:outline-none ${className}`}
    >
      <svg
        viewBox="0 0 900 267"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightClass} w-auto max-w-full transition-all duration-300 group-hover:brightness-110`}
        shapeRendering="geometricPrecision"
        role="img"
        aria-label="Lotus Enterprises logo"
      >
        <defs>
          <linearGradient id={monogramGradId} x1="14" y1="16" x2="258" y2="251" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8F6A34" />
            <stop offset="35%" stopColor="#D7A766" />
            <stop offset="65%" stopColor="#F0C886" />
            <stop offset="100%" stopColor="#B88744" />
          </linearGradient>

          <linearGradient id={wordmarkGradId} x1="282" y1="16" x2="886" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C89B54" />
            <stop offset="28%" stopColor="#ECC584" />
            <stop offset="55%" stopColor="#B78642" />
            <stop offset="80%" stopColor="#E6BC78" />
            <stop offset="100%" stopColor="#9A6E32" />
          </linearGradient>
        </defs>

        {/* Left Le Monogram */}
        <g>
          {/* Outer Gold L */}
          <path
            d="M14 16H60V208H250V253H14V16Z"
            fill={`url(#${monogramGradId})`}
          />
          {/* Inner Crisp White lowercase e */}
          <path
            d="M79 17H250V122H144V81H208V58H120V146H250V187H79V17Z"
            fill="#FAF7F0"
          />
        </g>

        {/* LOTUS Wordmark */}
        <g>
          {/* L */}
          <path
            d="M282 16H299.5V118.5H362V136H282V16Z"
            fill={`url(#${wordmarkGradId})`}
          />

          {/* O (Open Arc) */}
          <path
            d="M398.15 106.22A55.25 53.25 0 1 1 491.85 106.22"
            stroke={`url(#${wordmarkGradId})`}
            strokeWidth="17.5"
            strokeLinecap="butt"
          />

          {/* White Lotus Flower nestled in O */}
          <g fill="#FAF7F0" stroke="#071324" strokeWidth="1.8" strokeLinejoin="round">
            {/* Outer lower sepal petals */}
            <path d="M438 140C412 140 390 125 384 106C400 107 418 118 438 140Z" />
            <path d="M452 140C478 140 500 125 506 106C490 107 472 118 452 140Z" />
            {/* Mid-outer flaring petals */}
            <path d="M442 141C417 134 398 113 396 90C414 94 429 112 442 141Z" />
            <path d="M448 141C473 134 492 113 494 90C476 94 461 112 448 141Z" />
            {/* Inner flanking petals */}
            <path d="M444 141C427 127 417 101 422 76C436 87 442 108 444 141Z" />
            <path d="M446 141C463 127 473 101 468 76C454 87 448 108 446 141Z" />
            {/* Center upright petal */}
            <path d="M445 68C429 88 428 118 445 142C462 118 461 88 445 68Z" />
          </g>

          {/* T */}
          <path
            d="M526 16H636V33.5H589.75V136H572.25V33.5H526V16Z"
            fill={`url(#${wordmarkGradId})`}
          />

          {/* U */}
          <path
            d="M666.75 16V82A46.25 46.25 0 0 0 759.25 82V16"
            stroke={`url(#${wordmarkGradId})`}
            strokeWidth="17.5"
            strokeLinecap="butt"
          />

          {/* Tripod Floor Lamp inside U */}
          <g>
            {/* Lampshade */}
            <path
              d="M703 44H723L727 64H699L703 44Z"
              fill={`url(#${wordmarkGradId})`}
            />
            {/* Lamp Tripod Legs */}
            <path
              d="M711 63L698 118M713 63V120M715 63L728 118"
              stroke={`url(#${wordmarkGradId})`}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>

          {/* S */}
          <path
            d="M874 33C862 20 822 18 804 34C791 46 794 67 817 74L859 84C884 91 888 115 869 128C849 141 806 138 794 119"
            stroke={`url(#${wordmarkGradId})`}
            strokeWidth="17.5"
            strokeLinecap="butt"
          />
        </g>

        {/* ENTERPRISES */}
        <text
          x="282"
          y="196"
          textLength="604"
          lengthAdjust="spacing"
          fill="#FAF7F0"
          fontFamily="'Plus Jakarta Sans', 'Montserrat', 'Segoe UI', sans-serif"
          fontSize="44"
          fontWeight="700"
        >
          ENTERPRISES
        </text>

        {/* TURNKEY SOLUTIONS INTERIOR DECORATION */}
        <text
          x="282"
          y="248"
          textLength="604"
          lengthAdjust="spacing"
          fill={`url(#${wordmarkGradId})`}
          fontFamily="'Plus Jakarta Sans', 'Montserrat', 'Segoe UI', sans-serif"
          fontSize="21.5"
          fontWeight="600"
        >
          TURNKEY SOLUTIONS INTERIOR DECORATION
        </text>
      </svg>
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
