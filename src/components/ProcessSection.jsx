import React from 'react';
import { MessageSquare, PenTool, Wrench, CheckCircle2, Key } from 'lucide-react';
import { companyInfo } from '../data/brochureData';
import { LotusMotif } from './BrandLogo';

const stepIcons = [MessageSquare, PenTool, Wrench, CheckCircle2, Key];

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-28 cream-paper-bg text-[#071324]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Timeline */}
          <div className="lg:col-span-7">
            <span className="text-xs font-bold tracking-[0.28em] uppercase text-[#9A6F26]">
              Our Project
            </span>
            <h2 className="mt-1 font-serif-display text-4xl sm:text-5xl font-bold text-[#071324] leading-none">
              DELIVERY{' '}
              <span className="text-[#B48434] block sm:inline">PROCESS</span>
            </h2>

            <div className="mt-4 flex items-center gap-3">
              <span className="h-px w-12 bg-[#C89B4B]" />
              <LotusMotif className="w-6 h-4 text-[#B48434]" strokeWidth={1.6} />
              <span className="h-px w-24 bg-[#C89B4B]/50" />
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#374151] max-w-xl">
              {companyInfo.deliveryProcessIntro}
            </p>

            {/* 5 Steps */}
            <div className="mt-8 space-y-5 relative">
              <div className="hidden sm:block absolute left-6 top-6 bottom-6 w-px bg-[#C89B4B]/45" />

              {companyInfo.deliveryProcess.map((item, idx) => {
                const Icon = stepIcons[idx];
                return (
                  <div key={item.step} className="relative flex items-start gap-5">
                    <div className="relative z-10 w-12 h-12 shrink-0 rounded-full bg-[#071324] border-2 border-[#E2BC6B] flex items-center justify-center text-[#E2BC6B] shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 pb-4 border-b border-[#C89B4B]/25">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xs font-bold tracking-widest text-[#B48434]">
                          {item.step}
                        </span>
                        <h3 className="font-sans text-base font-bold tracking-wide uppercase text-[#071324]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm text-[#4B5563]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Our Commitment Box */}
            <div className="mt-8 rounded-2xl border border-[#C89B4B]/50 bg-white/85 px-6 py-4 inline-flex items-center gap-4 shadow-sm">
              <LotusMotif className="w-8 h-6 text-[#B48434] shrink-0" strokeWidth={1.6} />
              <div>
                <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#071324]">
                  Our Commitment
                </p>
                <p className="text-sm font-medium text-[#4B5563]">
                  {companyInfo.commitment}
                </p>
              </div>
            </div>
          </div>

          {/* Right Conference Interior Image matching Page 5 */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border-2 border-[#C89B4B]/45 shadow-2xl">
              <img
                src="/images/sector-commercial.jpg"
                alt="Executive conference room delivered on schedule by Lotus Enterprises"
                className="w-full h-[520px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
