import React from 'react';
import {
  Compass,
  Settings,
  TrendingUp,
  Award,
  ShieldCheck,
  Handshake,
  ArrowRight,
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

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden navy-geometric-bg"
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
      <div className="pointer-events-none absolute -bottom-16 -right-12 opacity-15 text-[#C89B4B]">
        <LotusMotif className="w-96 h-72" strokeWidth={0.8} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          {/* Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#C89B4B]/40 bg-[#0B1C36]/80 backdrop-blur-sm mb-6">
            <LotusMotif className="w-4 h-4 text-[#E2BC6B]" strokeWidth={1.8} />
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#F0D799]">
              Est. {companyInfo.established} • Udaipur, Rajasthan
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.04] tracking-tight text-[#F5F0E6]">
            Crafting luxury{' '}
            <span className="block gold-gradient-text italic font-semibold mt-1">
              building trust
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#F5F0E6]/80 max-w-xl leading-relaxed">
            {companyInfo.tagline} across Residential, Commercial, Industrial, and Institutional spaces — delivered with single-roof accountability since 1984.
          </p>

          {/* Design | Execute | Elevate */}
          <div className="mt-7 flex flex-wrap items-center gap-6 sm:gap-8 py-4 border-y border-[#C89B4B]/25 max-w-md">
            {companyInfo.heroPillars.map((pillar) => {
              const Icon = iconMap[pillar.icon];
              return (
                <div key={pillar.label} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full border border-[#C89B4B]/50 bg-[#0B1C36] flex items-center justify-center text-[#E2BC6B]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#F5F0E6]">
                    {pillar.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 40+ Years Experience Card + CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-stretch gap-5">
            <div className="gold-border-glow rounded-2xl bg-[#0B1C36]/90 px-6 py-5 border border-[#C89B4B]/40 flex items-center gap-5">
              <div>
                <div className="font-serif-display text-4xl sm:text-5xl font-bold gold-gradient-text leading-none">
                  {companyInfo.experienceYears}
                </div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-[#F5F0E6]/70 mt-1">
                  Years of Experience
                </div>
              </div>
              <div className="h-12 w-px bg-[#C89B4B]/30" />
              <div className="text-xs text-[#F5F0E6]/85 leading-snug max-w-[170px]">
                In Turnkey Interiors &amp; Project Solutions across India.
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3">
              <a
                href="#works"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#C89B4B] to-[#E2BC6B] text-[#071324] text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-lg"
              >
                <FolderKanban className="w-4 h-4" />
                Explore Completed Works
              </a>
              <a
                href="tel:+918107010109"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#C89B4B]/45 bg-[#0B1C36]/60 text-[#F5F0E6] text-xs font-semibold uppercase tracking-wider hover:bg-[#112646] transition-all"
              >
                Request Turnkey Consultation
                <ArrowRight className="w-4 h-4 text-[#E2BC6B]" />
              </a>
            </div>
          </div>

          {/* Mobile Hero Image Preview */}
          <div className="mt-8 lg:hidden rounded-2xl overflow-hidden border border-[#C89B4B]/35 shadow-2xl">
            <img
              src="/images/hero-reception.jpg"
              alt="Lotus Enterprises signature luxury corporate reception interior"
              className="w-full h-64 object-cover"
            />
          </div>

          {/* Bottom Values: Expertise | Quality | Trust */}
          <div className="mt-10 flex flex-wrap items-center gap-7">
            {companyInfo.heroValues.map((val) => {
              const Icon = iconMap[val.icon];
              return (
                <div key={val.label} className="flex items-center gap-2.5 text-[#F5F0E6]/85">
                  <div className="w-8 h-8 rounded-full border border-[#C89B4B]/40 flex items-center justify-center text-[#E2BC6B]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs tracking-[0.18em] uppercase font-medium">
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
