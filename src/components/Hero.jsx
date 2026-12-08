import React, { useState, useEffect } from 'react';
import {
  Compass,
  Settings,
  TrendingUp,
  Award,
  ShieldCheck,
  Handshake,
  Download,
  FolderKanban,
} from 'lucide-react';
import { companyInfo } from '../data/brochureData';
import { LotusMotif } from './BrandLogo';

const iconMap = {
  Compass,
  Settings,
  TrendingUp,
  Award,
  ShieldCheck,
  Handshake,
};

const rotatingSpaces = ['Your Office', 'Your Home', 'Your Space', 'Your Brand'];

export default function Hero() {
  const [spaceIndex, setSpaceIndex] = useState(0);
  const [typedText, setTypedText] = useState(rotatingSpaces[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = rotatingSpaces[spaceIndex];

    let timeoutMs = isDeleting ? 55 : 95;
    if (!isDeleting && typedText === currentWord) {
      timeoutMs = 2400;
    } else if (isDeleting && typedText === '') {
      timeoutMs = 250;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setSpaceIndex((prev) => (prev + 1) % rotatingSpaces.length);
      } else if (isDeleting) {
        setTypedText(currentWord.slice(0, typedText.length - 1));
      } else {
        setTypedText(currentWord.slice(0, typedText.length + 1));
      }
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, spaceIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden navy-geometric-bg"
    >
      {/* Subtle architectural diagonal accent matching brochure cover */}
      <div
        className="hidden lg:block absolute inset-y-0 right-0 w-[52%] pointer-events-none"
        style={{
          clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)',
        }}
      >
        <img
          src="/images/hero-reception.jpg"
          alt="Lotus Enterprises signature luxury corporate reception interior"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071324] via-[#071324]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071324]/85 via-transparent to-[#071324]/30" />
      </div>

      {/* Decorative Lotus Watermark in bottom right */}
      <div className="pointer-events-none absolute -bottom-10 -right-10 sm:-bottom-16 sm:-right-12 opacity-15 text-[#C89B4B]">
        <LotusMotif className="w-60 h-44 sm:w-96 sm:h-72" strokeWidth={0.8} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          {/* Pill */}
          <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-1.5 rounded-full border border-[#C89B4B]/40 bg-[#0B1C36]/80 backdrop-blur-sm mb-5 sm:mb-6">
            <LotusMotif className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E2BC6B] shrink-0" strokeWidth={1.8} />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.22em] uppercase text-[#F0D799]">
              Est. {companyInfo.established} • Udaipur, Rajasthan
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-sans uppercase tracking-tight text-[#F5F0E6] leading-[1.14]">
            <span className="flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5 text-[25px] sm:text-4xl lg:text-[44px] font-extrabold">
              <span>ELEVATE</span>
              <span className="inline-flex items-baseline pb-1 border-b-2 border-[#C89B4B] whitespace-nowrap">
                <span className="font-serif-display normal-case italic font-semibold text-[30px] sm:text-[42px] lg:text-[50px] leading-none gold-gradient-text tracking-normal">
                  {typedText || '\u200B'}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block w-[2px] h-6 sm:h-9 lg:h-10 bg-[#F5F0E6]/80 align-middle animate-cursor-blink"
                />
              </span>
            </span>
            <span className="block mt-2 text-[22px] sm:text-3xl lg:text-[38px] font-bold tracking-[0.02em] text-[#F5F0E6]">
              WITH EXCEPTIONAL
              <span className="block">INTERIOR DESIGN &amp; TURNKEY</span>
              <span className="block">SOLUTIONS</span>
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-[#F5F0E6]/80 max-w-xl leading-relaxed">
            {companyInfo.tagline} across Residential, Commercial, Industrial, and Institutional spaces — delivered with single-roof accountability since 1984.
          </p>

          {/* Design | Execute | Elevate */}
          <div className="mt-6 sm:mt-7 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-8 py-3.5 sm:py-4 border-y border-[#C89B4B]/25 max-w-md">
            {companyInfo.heroPillars.map((pillar) => {
              const Icon = iconMap[pillar.icon];
              return (
                <div key={pillar.label} className="flex items-center justify-center sm:justify-start gap-2 sm:gap-2.5">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full border border-[#C89B4B]/50 bg-[#0B1C36] flex items-center justify-center text-[#E2BC6B]">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.12em] sm:tracking-[0.2em] uppercase text-[#F5F0E6]">
                    {pillar.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 40+ Years Experience Card + CTAs */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-stretch gap-4 sm:gap-5">
            <div className="gold-border-glow rounded-2xl bg-[#0B1C36]/90 px-5 py-4 sm:px-6 sm:py-5 border border-[#C89B4B]/40 flex items-center gap-4 sm:gap-5">
              <div className="shrink-0">
                <div className="font-serif-display text-4xl sm:text-5xl font-bold gold-gradient-text leading-none">
                  {companyInfo.experienceYears}
                </div>
                <div className="text-[10px] tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#F5F0E6]/70 mt-1">
                  Years of Experience
                </div>
              </div>
              <div className="h-11 sm:h-12 w-px bg-[#C89B4B]/30 shrink-0" />
              <div className="text-xs text-[#F5F0E6]/85 leading-snug flex-1 sm:max-w-[170px]">
                In Turnkey Interiors &amp; Project Solutions across India.
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3 w-full sm:w-auto">
              <a
                href="#works"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#C89B4B] to-[#E2BC6B] text-[#071324] text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-lg"
              >
                <FolderKanban className="w-4 h-4" />
                Explore Completed Works
              </a>
              <a
                href="/lotus-enterprises-brochure.pdf"
                download="Lotus-Enterprises-Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl border border-[#C89B4B]/45 bg-[#0B1C36]/60 text-[#F5F0E6] text-xs font-semibold uppercase tracking-wider hover:bg-[#112646] transition-all"
              >
                <Download className="w-4 h-4 text-[#E2BC6B]" />
                Download Brochure
              </a>
            </div>
          </div>

          {/* Mobile Hero Image Preview */}
          <div className="mt-7 sm:mt-8 lg:hidden rounded-2xl overflow-hidden border border-[#C89B4B]/35 shadow-2xl">
            <img
              src="/images/hero-reception.jpg"
              alt="Lotus Enterprises signature luxury corporate reception interior"
              className="w-full h-52 sm:h-72 md:h-80 object-cover"
            />
          </div>

          {/* Bottom Values: Expertise | Quality | Trust */}
          <div className="mt-7 sm:mt-10 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-7">
            {companyInfo.heroValues.map((val) => {
              const Icon = iconMap[val.icon];
              return (
                <div key={val.label} className="flex items-center justify-center sm:justify-start gap-2 sm:gap-2.5 text-[#F5F0E6]/85">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-full border border-[#C89B4B]/40 flex items-center justify-center text-[#E2BC6B]">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <span className="text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.18em] uppercase font-medium">
                    {val.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
