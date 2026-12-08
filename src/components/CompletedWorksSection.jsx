import React, { useState } from 'react';
import { MapPin, X, Maximize2 } from 'lucide-react';
import { companyInfo } from '../data/brochureData';

const categories = ['All Works', 'Residential Interior Works', 'Commercial & Industrial Works'];

export default function CompletedWorksSection() {
  const [activeCategory, setActiveCategory] = useState('All Works');
  const [selectedWork, setSelectedWork] = useState(null);

  const filteredWorks =
    activeCategory === 'All Works'
      ? companyInfo.completedWorks
      : companyInfo.completedWorks.filter((w) => w.category === activeCategory);

  return (
    <section id="works" className="py-20 lg:py-28 bg-[#FAF7F2] text-[#071324]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold tracking-[0.28em] uppercase text-[#9A6F26]">
              Portfolio Showcase
            </span>
            <h2 className="mt-1 font-serif-display text-4xl sm:text-5xl font-bold text-[#071324]">
              COMPLETED <span className="text-[#B48434]">WORKS</span>
            </h2>
            <div className="w-20 h-0.5 bg-[#C89B4B] mt-3" />
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    active
                      ? 'bg-[#071324] text-[#E2BC6B] border border-[#C89B4B] shadow-md'
                      : 'bg-white text-[#374151] border border-[#C89B4B]/30 hover:border-[#C89B4B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              onClick={() => setSelectedWork(work)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-[#C89B4B]/25 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-60 overflow-hidden bg-[#EBE2D2]">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071324]/75 via-transparent to-transparent opacity-80" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-[#071324]/85 backdrop-blur-sm border border-[#C89B4B]/50 text-[10px] font-bold tracking-widest uppercase text-[#F0D799]">
                    {work.sector}
                  </span>
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#071324] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-1.5 text-xs text-[#F5F0E6]/90">
                  <MapPin className="w-3.5 h-3.5 text-[#E2BC6B] shrink-0" />
                  <span>{work.location}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#9A6F26]">
                  {work.category}
                </p>
                <h3 className="mt-1 font-serif-display text-2xl font-bold text-[#071324] leading-snug">
                  {work.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed flex-1">
                  {work.description}
                </p>
                <div className="mt-4 pt-3 border-t border-[#EBE2D2] text-[11px] font-medium text-[#6B7280]">
                  Scope: <span className="text-[#071324]">{work.scope}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-50 bg-[#050E1C]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="bg-white text-[#071324] rounded-2xl max-w-3xl w-full overflow-hidden border border-[#C89B4B]/50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72 sm:h-96 bg-[#071324]">
              <img
                src={selectedWork.image}
                alt={selectedWork.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#071324]/85 text-white border border-[#C89B4B]/50 flex items-center justify-center hover:bg-[#071324] cursor-pointer"
                aria-label="Close project preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-wider uppercase text-[#9A6F26]">
                <span>{selectedWork.category}</span>
                <span>•</span>
                <span>{selectedWork.location}</span>
              </div>
              <h3 className="mt-2 font-serif-display text-3xl font-bold text-[#071324]">
                {selectedWork.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#374151] leading-relaxed">
                {selectedWork.description}
              </p>
              <div className="mt-5 pt-4 border-t border-[#EBE2D2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-[#4B5563]">
                  <strong className="text-[#071324]">Turnkey Scope:</strong> {selectedWork.scope}
                </div>
                <a
                  href="tel:+918107010109"
                  onClick={() => setSelectedWork(null)}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#071324] text-[#E2BC6B] text-xs font-bold uppercase tracking-wider hover:bg-[#0B1C36]"
                >
                  Request Similar Project
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
