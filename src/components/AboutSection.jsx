import React from 'react';
import { ShieldCheck, Clock, Users, Target, Eye } from 'lucide-react';
import { companyInfo } from '../data/brochureData';

const pillarIcons = {
  ShieldCheck,
  Clock,
  Users,
  Target,
};

export default function AboutSection() {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-28 bg-[#050E1C] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <div>
              <span className="text-xs font-bold tracking-[0.28em] uppercase text-[#E2BC6B]">
                About Us
              </span>
              <h2 className="mt-2 font-serif-display text-3xl sm:text-5xl font-bold text-[#F5F0E6] tracking-wide">
                LOTUS ENTERPRISES
              </h2>
              <div className="mt-3 sm:mt-4 flex items-center gap-3">
                <span className="h-px w-12 sm:w-16 bg-[#C89B4B]" />
                <span className="w-2 h-2 rotate-45 bg-[#E2BC6B]" />
                <span className="h-px w-24 sm:w-32 bg-[#C89B4B]/40" />
              </div>
            </div>

            <div className="space-y-4 text-[#F5F0E6]/85 text-sm sm:text-base leading-relaxed">
              {companyInfo.aboutParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            {/* 4 Core Pillars */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 pt-1 sm:pt-2">
              {companyInfo.pillars.map((pillar) => {
                const Icon = pillarIcons[pillar.icon];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-[#C89B4B]/25 bg-[#0B1C36]/75 p-4 flex flex-row sm:flex-col items-start gap-3.5 sm:gap-2.5 hover:border-[#E2BC6B]/60 transition-colors"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-full border border-[#C89B4B]/50 bg-[#071324] flex items-center justify-center text-[#E2BC6B]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#F5F0E6] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 sm:mt-1.5 text-xs text-[#F5F0E6]/65 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Our Vision Callout */}
            <div className="rounded-2xl border border-[#C89B4B]/35 bg-gradient-to-r from-[#0B1C36] to-[#071324] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-full border border-[#E2BC6B]/60 bg-[#050E1C] flex items-center justify-center text-[#E2BC6B]">
                <Eye className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#E2BC6B]">
                  Our Vision
                </span>
                <p className="mt-1.5 text-sm sm:text-base text-[#F5F0E6]/90 leading-relaxed">
                  {companyInfo.vision}
                </p>
              </div>
            </div>
          </div>

          {/* Right Framed Interior Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#C89B4B]/40 gold-border-glow">
              <img
                src="/images/hero-reception.jpg"
                alt="Better spaces, a brighter tomorrow — Lotus Enterprises reception craftsmanship"
                className="w-full h-72 sm:h-96 lg:h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050E1C] via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                <p className="text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.26em] uppercase text-[#E2BC6B] font-semibold">
                  Better Spaces • A Brighter Tomorrow
                </p>
                <p className="mt-1 font-serif-display text-xl sm:text-2xl font-semibold text-[#F5F0E6]">
                  Four Decades of Turnkey Excellence
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
