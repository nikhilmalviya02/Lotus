import React from 'react';
import { Home, Building2, Cog, Landmark } from 'lucide-react';
import { companyInfo } from '../data/brochureData';
import { LotusMotif } from './BrandLogo';

const sectorIcons = {
  Home,
  Building2,
  Cog,
  Landmark,
};

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="py-14 sm:py-20 lg:py-28 cream-paper-bg text-[#0B1C36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold tracking-tight text-[#071324]">
            OUR EXPERTISE
          </h2>
          <p className="mt-1.5 text-xs sm:text-base font-semibold tracking-[0.22em] sm:tracking-[0.28em] uppercase text-[#9A6F26]">
            Across Sectors
          </p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 sm:w-16 bg-[#C89B4B]/60" />
            <LotusMotif className="w-7 h-5 text-[#B48434]" strokeWidth={1.6} />
            <span className="h-px w-12 sm:w-16 bg-[#C89B4B]/60" />
          </div>
        </div>

        {/* 4 Sector Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {companyInfo.sectors.map((sector) => {
            const Icon = sectorIcons[sector.icon];
            return (
              <div
                key={sector.id}
                className="group rounded-2xl overflow-hidden bg-white border border-[#C89B4B]/30 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <img
                    src={sector.image}
                    alt={`${sector.title} turnkey interior project`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071324]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-[#071324] border border-[#E2BC6B] flex items-center justify-center text-[#E2BC6B] shadow">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="font-sans text-lg font-bold tracking-wider uppercase text-[#071324]">
                    {sector.title}
                  </h3>
                  <div className="w-10 h-0.5 bg-[#C89B4B] my-2.5" />
                  <p className="text-sm text-[#374151] leading-relaxed flex-1">
                    {sector.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
