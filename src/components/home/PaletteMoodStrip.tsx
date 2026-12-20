import React from 'react';
import { COLOR_PALETTE_SWATCHES, FABRIC_FILTERS } from '../../data/catalog';
import { useStore } from '../../store/StoreContext';
import { Check } from 'lucide-react';

export const PaletteMoodStrip: React.FC = () => {
  const { filters, toggleColorFilter, toggleFabricFilter } = useStore();

  const activeFabric =
    FABRIC_FILTERS.find((f) => filters.fabricGroups.includes(f.group as never)) || FABRIC_FILTERS[0];
  const activeColor = COLOR_PALETTE_SWATCHES.find((c) => filters.colorFamilies.includes(c.family));

  const scrollToCatalog = () =>
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section className="bg-[#F3EFF7] border-y border-[#3A2B42]/8 py-10 lg:py-14">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 grid lg:grid-cols-12 gap-8 items-center">
        {/* Right: Mood Title & Live Note */}
        <div className="lg:col-span-4 space-y-2">
          <p className="text-[12px] font-medium text-[#7D5E26]">لمس بافت و رنگ</p>
          <h2
            className="font-editorial text-[#1E1126]"
            style={{ fontSize: 'clamp(1.55rem, 2.4vw, 2.15rem)', lineHeight: 1.4 }}
          >
            پالت فصلی آمتیست
          </h2>
          <p className="text-[13.5px] leading-[1.85] text-[#5B4B64] min-h-[3.5em]">
            {activeColor ? activeColor.note : activeFabric.note}
          </p>
        </div>

        {/* Left: Interactive Fabric Pills + Large Color Swatches */}
        <div className="lg:col-span-8 space-y-5">
          {/* Fabric Pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 lg:mx-0 lg:px-0 lg:flex-wrap">
            {FABRIC_FILTERS.map((fab) => {
              const isSelected =
                fab.group === 'all'
                  ? filters.fabricGroups.length === 0
                  : filters.fabricGroups.includes(fab.group);
              return (
                <button
                  key={fab.group}
                  type="button"
                  onClick={() => {
                    toggleFabricFilter(fab.group);
                    scrollToCatalog();
                  }}
                  className={`shrink-0 h-10 px-4 rounded-full text-[13px] font-medium border transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#4A235A] border-[#4A235A] text-[#F8F4F0] shadow-sm'
                      : 'bg-white/90 border-[#3A2B42]/14 text-[#3A2B42] hover:border-[#4A235A]/50'
                  }`}
                >
                  {fab.label}
                </button>
              );
            })}
          </div>

          {/* Large Tactile Swatches */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {COLOR_PALETTE_SWATCHES.map((swatch) => {
              const active = filters.colorFamilies.includes(swatch.family);
              const isLight = swatch.family === 'ivory' || swatch.family === 'champagne';
              return (
                <button
                  key={swatch.family}
                  type="button"
                  onClick={() => {
                    toggleColorFilter(swatch.family);
                    scrollToCatalog();
                  }}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all text-start ${
                    active
                      ? 'bg-white border-[#4A235A] ring-2 ring-[#4A235A]/20 shadow-sm'
                      : 'bg-white/75 hover:bg-white border-[#3A2B42]/10'
                  }`}
                >
                  <span
                    className="w-8 h-8 rounded-full shrink-0 border border-black/10 flex items-center justify-center shadow-inner"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {active && (
                      <Check
                        className={`w-4 h-4 ${isLight ? 'text-[#1E1126]' : 'text-white'}`}
                        strokeWidth={2.5}
                      />
                    )}
                  </span>
                  <span className="text-[12.5px] font-medium text-[#1E1126] leading-snug">
                    {swatch.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
