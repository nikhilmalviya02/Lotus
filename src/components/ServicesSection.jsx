import React from 'react';
import {
  Armchair,
  Hammer,
  LayoutGrid,
  Factory,
  KeyRound,
  Lightbulb,
  Layers,
  Droplets,
  Grid2x2,
  Paintbrush,
  Sparkles,
  ShieldCheck,
  Clock,
  Users,
  Target,
} from 'lucide-react';
import { companyInfo } from '../data/brochureData';

const serviceIconMap = {
  Armchair,
  Hammer,
  LayoutGrid,
  Factory,
  KeyRound,
  Lightbulb,
  Layers,
  Droplets,
  Grid2x2,
  Paintbrush,
  Sparkles,
};

const whyIcons = {
  ShieldCheck,
  Clock,
  Users,
  Target,
};

export default function ServicesSection() {
  return (
    <section id="services" className="bg-[#EFE9DD] text-[#071324]">
      <div className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#071324] tracking-tight">
                OUR SERVICES
              </h2>
              <div className="w-20 h-0.5 bg-[#C89B4B] my-3" />
              <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#9A6F26]">
                Turnkey Interior Solutions
              </p>
            </div>
            <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
              {companyInfo.servicesIntro}
            </p>

            {/* Decorative showcase photo matching brochure Page 3 left side */}
            <div className="rounded-2xl overflow-hidden border border-[#C89B4B]/40 shadow-lg">
              <img
                src="/images/sector-residential.jpg"
                alt="Turnkey residential interior living room by Lotus Enterprises"
                className="w-full h-72 object-cover"
              />
            </div>
          </div>

          {/* 11 Services Grid */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {/* Core Turnkey Column */}
            <div className="space-y-4">
              {companyInfo.servicesLeft.map((srv) => {
                const Icon = serviceIconMap[srv.icon];
                return (
                  <div
                    key={srv.title}
                    className="rounded-xl bg-white/90 border border-[#C89B4B]/25 p-5 shadow-sm hover:shadow-md hover:border-[#C89B4B]/60 transition-all flex items-start gap-4"
                  >
                    <div className="w-11 h-11 shrink-0 rounded-full bg-[#071324] border border-[#E2BC6B] flex items-center justify-center text-[#E2BC6B]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm sm:text-base font-bold text-[#071324]">
                        {srv.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Execution & Finishing Column */}
            <div className="space-y-3">
              {companyInfo.servicesRight.map((srv) => {
                const Icon = serviceIconMap[srv.icon];
                return (
                  <div
                    key={srv.title}
                    className="rounded-xl bg-white/90 border border-[#C89B4B]/25 p-4 shadow-sm hover:shadow-md hover:border-[#C89B4B]/60 transition-all flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-full bg-[#071324] border border-[#E2BC6B] flex items-center justify-center text-[#E2BC6B]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-bold text-[#071324]">
                        {srv.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#4B5563] leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US? Dark Navy Strip matching bottom of Page 3 */}
      <div className="bg-[#071324] text-[#F5F0E6] border-t-2 border-[#C89B4B]/50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <span className="text-xs font-bold tracking-[0.28em] uppercase text-[#E2BC6B]">
              Why Choose Us?
            </span>
            <div className="w-14 h-0.5 bg-[#C89B4B] mt-2 mx-auto lg:mx-0" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 w-full lg:w-auto">
            {companyInfo.pillars.map((item) => {
              const Icon = whyIcons[item.icon];
              return (
                <div key={item.title} className="flex flex-col items-center text-center gap-2">
                  <div className="w-11 h-11 rounded-full border border-[#E2BC6B]/60 bg-[#0B1C36] flex items-center justify-center text-[#E2BC6B]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold tracking-wide text-[#F5F0E6]/90">
                    {item.title}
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
