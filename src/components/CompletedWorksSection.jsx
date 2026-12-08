import React, { useState, useEffect } from 'react';
import { MapPin, X, Maximize2, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { companyInfo } from '../data/brochureData';

const categories = ['All Works', 'Residential Interior Works', 'Commercial & Industrial Works'];

function getWorkImages(work) {
  if (Array.isArray(work.images) && work.images.length > 0) {
    return work.images;
  }
  return work.image ? [work.image] : [];
}

function ProjectWorkCard({ work, onOpenGallery }) {
  const images = getWorkImages(work);
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultiple = images.length > 1;
  const currentImage = images[activeIndex];

  const handleStep = (e, delta) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + delta + images.length) % images.length);
  };

  return (
    <article
      onClick={() => onOpenGallery(work, activeIndex)}
      className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-[#C89B4B]/25 shadow-sm hover:shadow-xl hover:border-[#C89B4B]/60 transition-all duration-300 flex flex-col"
    >
      {images.length > 0 && (
        <div className="bg-[#EBE2D2]">
          <div className="relative h-56 sm:h-64 overflow-hidden">
            <img
              src={currentImage}
              alt={`${work.title} - Photo ${activeIndex + 1}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071324]/75 via-transparent to-transparent opacity-80 pointer-events-none" />

            <div className="absolute top-3 left-3 flex items-center gap-1.5 sm:gap-2">
              <span className="px-2.5 sm:px-3 py-1 rounded-full bg-[#071324]/85 backdrop-blur-sm border border-[#C89B4B]/50 text-[10px] font-bold tracking-widest uppercase text-[#F0D799]">
                {work.sector}
              </span>
              {hasMultiple && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#071324]/85 backdrop-blur-sm border border-[#C89B4B]/40 text-[10px] font-semibold text-[#F5F0E6]">
                  <Images className="w-3 h-3 text-[#E2BC6B]" />
                  {activeIndex + 1}/{images.length}
                </span>
              )}
            </div>

            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#071324] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow">
              <Maximize2 className="w-4 h-4" />
            </div>

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={(e) => handleStep(e, -1)}
                  aria-label="Previous project image"
                  className="absolute left-2 sm:left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-[#071324]/80 text-[#F5F0E6] border border-[#C89B4B]/40 flex items-center justify-center hover:bg-[#071324] hover:text-[#E2BC6B] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => handleStep(e, 1)}
                  aria-label="Next project image"
                  className="absolute right-2 sm:right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-[#071324]/80 text-[#F5F0E6] border border-[#C89B4B]/40 flex items-center justify-center hover:bg-[#071324] hover:text-[#E2BC6B] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            <div className="absolute bottom-3 left-4 right-4 flex items-center gap-1.5 text-xs text-[#F5F0E6]/95 pointer-events-none">
              <MapPin className="w-3.5 h-3.5 text-[#E2BC6B] shrink-0" />
              <span>{work.location}</span>
            </div>
          </div>

          {hasMultiple && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex gap-1.5 p-2 overflow-x-auto bg-[#F5EFE4] border-t border-[#C89B4B]/20"
            >
              {images.map((imgSrc, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${work.title} photo ${idx + 1}`}
                    className={`relative flex-1 min-w-[3.25rem] h-12 rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#B48434] ring-1 ring-[#B48434]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${work.title} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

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
  );
}

export default function CompletedWorksSection() {
  const [activeCategory, setActiveCategory] = useState('All Works');
  const [selectedWork, setSelectedWork] = useState(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);

  const filteredWorks =
    activeCategory === 'All Works'
      ? companyInfo.completedWorks
      : companyInfo.completedWorks.filter((w) => w.category === activeCategory);

  const modalImages = selectedWork ? getWorkImages(selectedWork) : [];

  const openGallery = (work, startIndex = 0) => {
    setSelectedWork(work);
    setModalImageIndex(startIndex);
  };

  useEffect(() => {
    if (!selectedWork) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedWork(null);
      } else if (e.key === 'ArrowRight' && modalImages.length > 1) {
        setModalImageIndex((prev) => (prev + 1) % modalImages.length);
      } else if (e.key === 'ArrowLeft' && modalImages.length > 1) {
        setModalImageIndex((prev) => (prev - 1 + modalImages.length) % modalImages.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedWork, modalImages.length]);

  return (
    <section id="works" className="py-14 sm:py-20 lg:py-28 bg-[#FAF7F2] text-[#071324]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-12">
          <div>
            <span className="text-xs font-bold tracking-[0.28em] uppercase text-[#9A6F26]">
              Portfolio Showcase
            </span>
            <h2 className="mt-1 font-serif-display text-3xl sm:text-5xl font-bold text-[#071324]">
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
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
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
        {filteredWorks.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {filteredWorks.map((work) => (
              <ProjectWorkCard key={work.id} work={work} onOpenGallery={openGallery} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#C89B4B]/40 bg-white/70 px-6 py-14 text-center">
            <p className="font-serif-display text-2xl font-semibold text-[#071324]">
              No Projects in This Category Yet
            </p>
            <p className="mt-2 text-sm text-[#6B7280] max-w-md mx-auto">
              Switch tabs to view our completed turnkey works across other sectors.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Gallery Modal */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-50 bg-[#050E1C]/85 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="bg-white text-[#071324] rounded-2xl max-w-4xl w-full max-h-[94vh] sm:max-h-[92vh] overflow-y-auto border border-[#C89B4B]/50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {modalImages.length > 0 && (
              <div className="bg-[#071324]">
                <div className="relative h-56 sm:h-[26rem] md:h-[28rem]">
                  <img
                    src={modalImages[modalImageIndex]}
                    alt={`${selectedWork.title} - Photo ${modalImageIndex + 1}`}
                    className="w-full h-full object-contain bg-[#050E1C]"
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedWork(null)}
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-[#071324]/85 text-white border border-[#C89B4B]/50 flex items-center justify-center hover:bg-[#071324] cursor-pointer"
                    aria-label="Close project preview"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {modalImages.length > 1 && (
                    <>
                      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 sm:px-3 py-1 rounded-full bg-[#071324]/85 text-[#F0D799] border border-[#C89B4B]/40 text-[11px] sm:text-xs font-semibold">
                        Photo {modalImageIndex + 1} of {modalImages.length}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setModalImageIndex((prev) => (prev - 1 + modalImages.length) % modalImages.length)
                        }
                        aria-label="Previous image"
                        className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#071324]/85 text-white border border-[#C89B4B]/50 flex items-center justify-center hover:bg-[#071324] hover:text-[#E2BC6B] cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setModalImageIndex((prev) => (prev + 1) % modalImages.length)
                        }
                        aria-label="Next image"
                        className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#071324]/85 text-white border border-[#C89B4B]/50 flex items-center justify-center hover:bg-[#071324] hover:text-[#E2BC6B] cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {modalImages.length > 1 && (
                  <div className="flex gap-2 p-2.5 sm:p-3 overflow-x-auto bg-[#0B1C36] border-t border-[#C89B4B]/25">
                    {modalImages.map((imgSrc, idx) => {
                      const isActive = idx === modalImageIndex;
                      return (
                        <button
                          key={imgSrc}
                          type="button"
                          onClick={() => setModalImageIndex(idx)}
                          aria-label={`Select photo ${idx + 1}`}
                          className={`relative w-16 h-12 sm:w-20 sm:h-14 shrink-0 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#E2BC6B] scale-105'
                              : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgSrc}
                            alt={`${selectedWork.title} thumbnail ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-[#9A6F26]">
                <span>{selectedWork.category}</span>
                <span>•</span>
                <span>{selectedWork.location}</span>
              </div>
              <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl font-bold text-[#071324]">
                {selectedWork.title}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#374151] leading-relaxed">
                {selectedWork.description}
              </p>
              <div className="mt-5 pt-4 border-t border-[#EBE2D2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-[#4B5563]">
                  <strong className="text-[#071324]">Turnkey Scope:</strong> {selectedWork.scope}
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedWork(null)}
                  className="inline-flex w-full sm:w-auto items-center justify-center px-5 py-3 sm:py-2.5 rounded-full bg-[#071324] text-[#E2BC6B] text-xs font-bold uppercase tracking-wider hover:bg-[#0B1C36] shrink-0"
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
