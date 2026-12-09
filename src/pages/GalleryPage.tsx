import { ArrowRight, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import { studioConfig, type GalleryCategory, type PortfolioItem } from '../config/studioConfig';
import type { AppRoute } from '../components/Navbar';
import { StudioImage } from '../components/StudioImage';

interface GalleryPageProps {
  activeCategory: GalleryCategory;
  onSelectCategory: (category: GalleryCategory) => void;
  onOpenLightbox: (items: PortfolioItem[], index: number) => void;
  onNavigate: (route: AppRoute) => void;
}

function getEditorialGridPlacement(index: number, aspect: PortfolioItem['aspect']): {
  colClass: string;
  aspectClass: string;
} {
  // Asymmetric luxury gallery rhythm across 12 columns on desktop
  const pattern = index % 7;
  if (pattern === 0) {
    return {
      colClass: 'md:col-span-7',
      aspectClass: aspect === 'portrait' ? 'aspect-[4/4.2]' : 'aspect-[16/11]',
    };
  }
  if (pattern === 1) {
    return {
      colClass: 'md:col-span-5',
      aspectClass: aspect === 'wide' ? 'aspect-[4/3]' : 'aspect-[4/4.6]',
    };
  }
  if (pattern === 2 || pattern === 3 || pattern === 4) {
    return {
      colClass: 'md:col-span-4',
      aspectClass: aspect === 'landscape' || aspect === 'wide' ? 'aspect-[4/3]' : 'aspect-[3/4]',
    };
  }
  if (pattern === 5) {
    return {
      colClass: 'md:col-span-5',
      aspectClass: aspect === 'landscape' ? 'aspect-[4/3]' : 'aspect-[4/4.5]',
    };
  }
  return {
    colClass: 'md:col-span-7',
    aspectClass: aspect === 'portrait' ? 'aspect-[4/4.2]' : 'aspect-[16/10.5]',
  };
}

export function GalleryPage({
  activeCategory,
  onSelectCategory,
  onOpenLightbox,
  onNavigate,
}: GalleryPageProps) {
  const filteredItems =
    activeCategory === 'All'
      ? studioConfig.portfolioItems
      : studioConfig.portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
      {/* Editorial Header */}
      <div className="max-w-3xl">
        <p className="text-xs tracking-[0.2em] uppercase text-[#4A4640]">
          Portfolio Archive
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#171717] mt-3 leading-[1.12]">
          Curated Photography Gallery
        </h1>
        <p className="mt-4 text-base text-[#4A4640] leading-relaxed">
          Explore genuine studio portraits and commissions photographed at {studioConfig.businessName} in Samarth Nagar. Select any photograph to view it fullscreen.
        </p>
      </div>

      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter gallery by photography category"
        className="mt-10 pb-5 border-b border-[#171717]/12 flex flex-wrap items-center gap-2 sm:gap-3"
      >
        {studioConfig.galleryCategories.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === 'All'
              ? studioConfig.portfolioItems.length
              : studioConfig.portfolioItems.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category)}
              className={`px-4 py-2.5 text-xs font-medium tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#171717] text-[#F4F0E8]'
                  : 'bg-[#ECE6DA] text-[#4A4640] hover:text-[#171717] hover:bg-[#D8C9B5]/60'
              }`}
            >
              <span>{category}</span>
              <span className="ml-2 opacity-70 tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Asymmetric Editorial Gallery */}
      {filteredItems.length === 0 ? (
        <div className="py-20 text-center border border-[#171717]/10 bg-[#EFEAE0] mt-10 px-6">
          <p className="font-serif text-2xl text-[#171717]">
            No photographs currently displayed in {activeCategory}.
          </p>
          <p className="text-sm text-[#4A4640] mt-2">
            Explore another category above or contact the studio for sample portfolios.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-x-6 lg:gap-x-8 gap-y-10 lg:gap-y-12 items-start">
          {filteredItems.map((item, idx) => {
            const placement = getEditorialGridPlacement(idx, item.aspect);
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={placement.colClass}
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(filteredItems, idx)}
                  aria-label={`View ${item.title} fullscreen`}
                  className="group relative block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <div className={`relative overflow-hidden bg-[#EAE3D5] ${placement.aspectClass}`}>
                    <StudioImage
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      style={{ objectPosition: item.focalPosition || '50% 25%' }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#171717]/0 group-hover:bg-[#171717]/20 transition-colors duration-300 flex items-end justify-end p-4"
                    >
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center justify-center w-10 h-10 bg-[#F4F0E8]/95 text-[#171717]">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                  <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-[#171717]/10 pb-2.5">
                    <h2 className="font-serif text-lg text-[#171717]">{item.title}</h2>
                    <span className="text-[11px] tracking-wider uppercase text-[#4A4640] shrink-0">
                      {item.category}
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Editorial Booking Prompt */}
      <div className="mt-20 pt-10 border-t border-[#171717]/12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <p className="text-sm text-[#4A4640] max-w-xl leading-relaxed">
          Every portrait session at {studioConfig.businessName} is composed individually around your
          family, milestone, or brand.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#171717] text-[#F4F0E8] text-xs font-medium tracking-wider uppercase hover:bg-[#2F2C28] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
        >
          <span>Book a Similar Session</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
