import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Works', href: '#works' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#071324]/95 backdrop-blur-md border-b border-[#C89B4B]/25 shadow-lg py-2.5'
          : 'bg-gradient-to-b from-[#071324]/90 to-transparent py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-4">
        <BrandLogo compact={scrolled} />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs lg:text-sm font-medium tracking-wider uppercase text-[#F5F0E6]/85 hover:text-[#E2BC6B] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#C89B4B] to-[#E2BC6B] text-[#071324] text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-md"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Consult Us
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          className="md:hidden p-2.5 rounded-lg border border-[#C89B4B]/35 text-[#F5F0E6] hover:bg-[#112646] active:scale-95 transition-transform"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#071324]/98 border-t border-[#C89B4B]/15 border-b border-[#C89B4B]/25 px-5 py-4 space-y-1 max-h-[calc(100dvh-4rem)] overflow-y-auto shadow-2xl">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 px-2 text-sm font-medium uppercase tracking-wider text-[#F5F0E6]/90 hover:text-[#E2BC6B] active:text-[#E2BC6B] border-b border-white/5"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 pb-1">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 px-4 py-3.5 rounded-full bg-gradient-to-r from-[#C89B4B] to-[#E2BC6B] text-[#071324] text-xs font-bold uppercase tracking-wider shadow-md"
            >
              <PhoneCall className="w-4 h-4" />
              Start a Turnkey Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
