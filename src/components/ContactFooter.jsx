import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, Send, Copy, Check } from 'lucide-react';
import { companyInfo } from '../data/brochureData';
import { BrandLogo, SinceBadge, LotusMotif } from './BrandLogo';

export default function ContactFooter() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    sector: 'Commercial',
    serviceType: 'Turnkey Interior Solutions',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const subject = encodeURIComponent(
      `Turnkey Interior Inquiry (${formData.sector}) - ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nSector: ${formData.sector}\nService: ${formData.serviceType}\n\nProject Brief:\n${formData.message}`
    );
    window.location.href = `mailto:${companyInfo.contact.email}?subject=${subject}&body=${body}`;
  };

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
      {/* Main Thank You & Contact Card matching Page 13 */}
      <div className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden border border-[#C89B4B]/40 shadow-2xl grid lg:grid-cols-12">
          {/* Left Navy & Interior Photo Column */}
          <div className="lg:col-span-5 bg-[#071324] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div>
              <BrandLogo />
              <div className="mt-8 rounded-2xl overflow-hidden border border-[#C89B4B]/35 shadow-xl relative">
                <img
                  src="/images/sector-residential.jpg"
                  alt="Lotus Enterprises interior craftsmanship showcase"
                  className="w-full h-56 object-cover"
                />
                <div className="absolute -bottom-2 -right-2 scale-75 sm:scale-90">
                  <SinceBadge />
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-full bg-[#0B1C36] border border-[#E2BC6B]/50 flex items-center justify-center text-[#E2BC6B]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#E2BC6B] font-semibold">
                    Call Us
                  </p>
                  <div className="mt-0.5 text-sm sm:text-base font-medium space-x-2">
                    <a href="tel:+918107010109" className="hover:text-[#E2BC6B] transition-colors">
                      +91-8107010109
                    </a>
                    <span className="text-[#C89B4B]">,</span>
                    <a href="tel:+919950057561" className="hover:text-[#E2BC6B] transition-colors">
                      9950057561
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-full bg-[#0B1C36] border border-[#E2BC6B]/50 flex items-center justify-center text-[#E2BC6B]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#E2BC6B] font-semibold">
                    Email
                  </p>
                  <div className="mt-0.5 flex items-center gap-2">
                    <a
                      href={`mailto:${companyInfo.contact.email}`}
                      className="text-sm sm:text-base font-medium hover:text-[#E2BC6B] transition-colors"
                    >
                      {companyInfo.contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      title="Copy email address"
                      className="p-1 rounded border border-[#C89B4B]/30 text-[#E2BC6B] hover:bg-[#0B1C36] cursor-pointer"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-full bg-[#0B1C36] border border-[#E2BC6B]/50 flex items-center justify-center text-[#E2BC6B]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#E2BC6B] font-semibold">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-sm text-[#F5F0E6]/85 leading-relaxed">
                    {companyInfo.contact.address}
                  </p>
                </div>
              </div>

              {/* GSTIN & MSME */}
              <div className="pt-4 border-t border-[#C89B4B]/25 text-xs text-[#F5F0E6]/75 space-y-1 font-mono">
                <p>
                  <span className="text-[#E2BC6B] font-semibold">GSTIN :</span>{' '}
                  {companyInfo.contact.gstin}
                </p>
                <p>
                  <span className="text-[#E2BC6B] font-semibold">MSME :</span>{' '}
                  {companyInfo.contact.msme}
                </p>
              </div>
            </div>
          </div>

          {/* Right Cream Paper Consultation Form matching Page 13 */}
          <div className="lg:col-span-7 cream-paper-bg text-[#071324] p-8 sm:p-10 lg:p-12">
            <div className="max-w-xl">
              <p className="font-serif-display italic text-4xl sm:text-5xl font-bold text-[#071324]">
                Thank You!
              </p>
              <p className="mt-2 text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#071324]">
                Let&apos;s Build Something
              </p>
              <div className="mt-1.5 inline-block bg-gradient-to-r from-[#C89B4B] to-[#E8C474] px-4 py-1 rounded">
                <span className="font-sans text-xl sm:text-2xl font-extrabold italic tracking-wide text-[#071324]">
                  EXCEPTIONAL.
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs font-semibold text-[#8C621D]">
                  40+ Years of Experience in Turnkey Interior &amp; Project Solutions
                </span>
                <LotusMotif className="w-6 h-4 text-[#B48434] shrink-0" strokeWidth={1.6} />
              </div>

              <p className="mt-3 text-sm text-[#374151] leading-relaxed">
                From concept to completion, we deliver thoughtfully crafted spaces through quality workmanship, coordinated execution and dependable project management.
              </p>

              {/* Static Mailto Consultation Form */}
              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[#071324] mb-1">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full name or company"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B4B]/40 text-sm text-[#071324] focus:outline-none focus:border-[#071324]"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#071324] mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91-XXXXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B4B]/40 text-sm text-[#071324] focus:outline-none focus:border-[#071324]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#071324] mb-1">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B4B]/40 text-sm text-[#071324] focus:outline-none focus:border-[#071324]"
                    />
                  </div>
                  <div>
                    <label htmlFor="sector" className="block text-xs font-bold uppercase tracking-wider text-[#071324] mb-1">
                      Project Sector
                    </label>
                    <select
                      id="sector"
                      name="sector"
                      value={formData.sector}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B4B]/40 text-sm text-[#071324] focus:outline-none focus:border-[#071324]"
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Industrial">Industrial</option>
                      <option value="Institutional">Institutional</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="serviceType" className="block text-xs font-bold uppercase tracking-wider text-[#071324] mb-1">
                    Primary Service Needed
                  </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B4B]/40 text-sm text-[#071324] focus:outline-none focus:border-[#071324]"
                  >
                    {companyInfo.servicesLeft.concat(companyInfo.servicesRight).map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#071324] mb-1">
                    Project Requirements *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share project location, approximate area, and timeline..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#C89B4B]/40 text-sm text-[#071324] focus:outline-none focus:border-[#071324]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071324] text-[#E2BC6B] text-xs font-bold uppercase tracking-wider hover:bg-[#0B1C36] transition-colors shadow-lg cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Inquiry via Email
                  </button>
                  <a
                    href="tel:+918107010109"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#071324]/30 text-[#071324] text-xs font-bold uppercase tracking-wider hover:bg-[#071324]/5 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call +91-8107010109
                  </a>
                </div>

                {submitted && (
                  <div className="mt-3 p-3.5 rounded-xl bg-emerald-950/10 border border-emerald-700/30 flex items-center gap-2.5 text-xs sm:text-sm text-emerald-900 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      Your email client has been opened with your inquiry for{' '}
                      <strong>{companyInfo.contact.email}</strong>. You can also reach us directly at{' '}
                      <strong>+91-8107010109</strong>.
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#C89B4B]/20 py-6 text-center text-xs text-[#F5F0E6]/60 px-4">
        <p>
          &copy; {new Date().getFullYear()} Lotus Enterprises — Turnkey Interiors &amp; Project Solutions. Established 1984. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
