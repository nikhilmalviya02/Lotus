import React, { useState } from 'react';
import { Phone, Mail, MapPin, Copy, Check } from 'lucide-react';
import { companyInfo } from '../data/brochureData';
import { BrandLogo, SinceBadge, LotusMotif } from './BrandLogo';

export default function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(companyInfo.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <footer id="contact" className="bg-[#050E1C] text-[#F5F0E6]">
      {/* Contact & Brochure Closing Card */}
      <div className="py-14 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#C89B4B]/40 shadow-2xl grid lg:grid-cols-12">
          {/* Left Navy Brand & Registration Column */}
          <div className="lg:col-span-5 bg-[#071324] p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="flex flex-col items-center lg:items-start">
              <BrandLogo size="lg" />
              <div className="mt-6 sm:mt-8 w-48 sm:w-64 aspect-[3/4] rounded-2xl overflow-hidden border border-[#C89B4B]/40 shadow-xl relative">
                <img
                  src="/images/owner.jpg"
                  alt="Lotus Enterprises Owner"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 right-2 scale-75 origin-bottom-right">
                  <SinceBadge />
                </div>
              </div>
            </div>

            {/* GSTIN & MSME */}
            <div className="mt-6 sm:mt-8 pt-5 border-t border-[#C89B4B]/25 text-xs sm:text-sm text-[#F5F0E6]/80 space-y-1.5 font-mono text-center lg:text-left">
              <p className="break-all sm:break-normal">
                <span className="text-[#E2BC6B] font-semibold">GSTIN :</span>{' '}
                {companyInfo.contact.gstin}
              </p>
              <p className="break-all sm:break-normal">
                <span className="text-[#E2BC6B] font-semibold">MSME :</span>{' '}
                {companyInfo.contact.msme}
              </p>
            </div>
          </div>

          {/* Right Cream Paper Contact Details Column (No Form) */}
          <div className="lg:col-span-7 cream-paper-bg text-[#071324] p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="font-serif-display italic text-3xl sm:text-5xl font-bold text-[#071324]">
                Thank You!
              </p>
              <p className="mt-2 text-xs sm:text-sm font-bold tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#071324]">
                Let&apos;s Build Something
              </p>
              <div className="mt-1.5 inline-block bg-gradient-to-r from-[#C89B4B] to-[#E8C474] px-3.5 sm:px-4 py-1 rounded">
                <span className="font-sans text-lg sm:text-2xl font-extrabold italic tracking-wide text-[#071324]">
                  EXCEPTIONAL.
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2.5 sm:gap-3">
                <span className="text-xs font-semibold text-[#8C621D]">
                  40+ Years of Experience in Turnkey Interior &amp; Project Solutions
                </span>
                <LotusMotif className="w-6 h-4 text-[#B48434] shrink-0" strokeWidth={1.6} />
              </div>

              <p className="mt-3 text-sm text-[#374151] leading-relaxed max-w-xl">
                From concept to completion, we deliver thoughtfully crafted spaces through quality workmanship, coordinated execution and dependable project management.
              </p>
            </div>

            {/* Direct Contact Information */}
            <div className="mt-7 sm:mt-8 pt-6 border-t border-[#C89B4B]/30 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-[#071324] text-[#E2BC6B] flex items-center justify-center shadow-sm">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-widest text-[#8C621D] font-bold">
                      Call Us
                    </p>
                    <div className="mt-0.5 text-sm sm:text-base font-semibold text-[#071324] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <a href="tel:+918107010109" className="hover:text-[#8C621D] transition-colors">
                        +91-8107010109
                      </a>
                      <span className="text-[#C89B4B]">,</span>
                      <a href="tel:+919950057561" className="hover:text-[#8C621D] transition-colors">
                        9950057561
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-[#071324] text-[#E2BC6B] flex items-center justify-center shadow-sm">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] uppercase tracking-widest text-[#8C621D] font-bold">
                      Email
                    </p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <a
                        href={`mailto:${companyInfo.contact.email}`}
                        className="text-sm sm:text-base font-semibold text-[#071324] hover:text-[#8C621D] transition-colors break-all"
                      >
                        {companyInfo.contact.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        title="Copy email address"
                        aria-label="Copy email address"
                        className="p-1.5 rounded border border-[#C89B4B]/50 text-[#8C621D] hover:bg-[#071324]/5 cursor-pointer shrink-0"
                      >
                        {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-full bg-[#071324] text-[#E2BC6B] flex items-center justify-center shadow-sm">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#8C621D] font-bold">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-sm text-[#1F2937] leading-relaxed">
                    {companyInfo.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <a
                  href="tel:+918107010109"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#071324] text-[#E2BC6B] text-xs font-bold uppercase tracking-wider hover:bg-[#0B1C36] transition-colors shadow-md"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call +91-8107010109
                </a>
                <a
                  href={`mailto:${companyInfo.contact.email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full border border-[#071324]/30 text-[#071324] text-xs font-bold uppercase tracking-wider hover:bg-[#071324]/5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#C89B4B]/20 py-6 text-center text-xs text-[#F5F0E6]/60 px-4 leading-relaxed">
        <p>
          &copy; {new Date().getFullYear()} Lotus Enterprises — Turnkey Interiors &amp; Project Solutions. Established 1984. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
