import React, { useState, useMemo } from 'react';
import { Search, Building, MapPin } from 'lucide-react';
import { companyInfo } from '../data/brochureData';
import { LotusMotif } from './BrandLogo';

const regions = ['All', 'Rajasthan', 'Gujarat', 'Maharashtra', 'Telangana'];

export default function ClientsSection() {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClients = useMemo(() => {
    return companyInfo.clients.filter((client) => {
      const matchesRegion = selectedRegion === 'All' || client.region === selectedRegion;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        client.name.toLowerCase().includes(q) ||
        client.location.toLowerCase().includes(q) ||
        client.sector.toLowerCase().includes(q);
      return matchesRegion && matchesSearch;
    });
  }, [selectedRegion, searchQuery]);

  return (
    <section id="clients" className="py-14 sm:py-20 lg:py-28 navy-geometric-bg text-[#F5F0E6] relative overflow-hidden">
      <div className="pointer-events-none absolute -bottom-12 -right-10 sm:-bottom-16 sm:-right-12 opacity-10 text-[#C89B4B]">
        <LotusMotif className="w-60 h-44 sm:w-80 sm:h-60" strokeWidth={1} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading matching Page 12 */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="gold-gradient-text">OUR</span> CLIENTS
          </h2>
          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="h-px w-12 sm:w-16 bg-[#C89B4B]/50" />
            <span className="w-2 h-2 rotate-45 bg-[#E2BC6B]" />
            <span className="h-px w-12 sm:w-16 bg-[#C89B4B]/50" />
          </div>
          <p className="mt-4 text-[11px] sm:text-sm font-bold tracking-[0.18em] sm:tracking-[0.24em] uppercase text-[#E2BC6B]">
            Building Trust. Delivering Excellence.
          </p>
          <p className="mt-3 text-sm sm:text-base text-[#F5F0E6]/80">
            Over the years, we have had the privilege of working with esteemed clients across diverse industries.
          </p>
        </div>

        {/* Search & Region Filter Controls */}
        <div className="mt-8 sm:mt-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap justify-center lg:justify-start gap-2">
            {regions.map((region) => {
              const active = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#C89B4B] to-[#E2BC6B] text-[#071324] shadow'
                      : 'bg-[#0B1C36]/80 text-[#F5F0E6]/80 border border-[#C89B4B]/30 hover:border-[#E2BC6B]'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#E2BC6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search client or city..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#0B1C36]/90 border border-[#C89B4B]/35 text-sm text-[#F5F0E6] placeholder-[#F5F0E6]/45 focus:outline-none focus:border-[#E2BC6B]"
            />
          </div>
        </div>

        {/* Numbered 01–31 Client Directory Panel */}
        <div className="mt-7 sm:mt-8 rounded-2xl border border-[#C89B4B]/35 bg-[#050E1C]/80 p-3.5 sm:p-8 shadow-2xl">
          {filteredClients.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#F5F0E6]/65">
              No clients matched your filter. Try clearing the search or selecting &ldquo;All&rdquo;.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-2 sm:gap-y-2.5">
              {filteredClients.map((client) => (
                <div
                  key={client.number}
                  className="flex items-center gap-3 sm:gap-3.5 py-2.5 px-2.5 sm:px-3 rounded-xl border-b border-[#C89B4B]/15 hover:bg-[#0B1C36]/75 transition-colors"
                >
                  <span className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-md bg-gradient-to-br from-[#E2BC6B] to-[#A67C32] text-[#071324] font-bold text-[11px] sm:text-xs flex items-center justify-center shadow">
                    {String(client.number).padStart(2, '0')}
                  </span>

                  {client.logo && (
                    <div className="h-8 sm:h-10 min-w-[2.25rem] max-w-[4.5rem] sm:min-w-[2.5rem] sm:max-w-[6.5rem] shrink-0 rounded-lg bg-white px-1 sm:px-1.5 py-1 border border-[#C89B4B]/40 flex items-center justify-center overflow-hidden shadow-sm">
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        className="h-full w-auto max-w-full object-contain"
                      />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start sm:items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm font-semibold text-[#F5F0E6] leading-snug sm:truncate">
                        {client.name}
                      </p>
                      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border border-[#C89B4B]/30 text-[#F0D799]/80 shrink-0">
                        <Building className="w-2.5 h-2.5" />
                        {client.sector}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-[#E2BC6B]/90 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{client.location}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom "MANY MORE" divider matching brochure Page 12 */}
          <div className="mt-7 sm:mt-8 flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px flex-1 max-w-[140px] bg-[#C89B4B]/40" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.3em] sm:tracking-[0.42em] uppercase text-[#E2BC6B]">
              Many More
            </span>
            <span className="h-px flex-1 max-w-[140px] bg-[#C89B4B]/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
