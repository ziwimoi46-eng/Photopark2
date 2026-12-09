import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { studioConfig, type PortfolioItem } from '../config/studioConfig';
import { StudioImage } from './StudioImage';

interface LightboxModalProps {
  items: PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  const goPrev = () => {
    if (activeIndex === null || items.length === 0) return;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (activeIndex === null || items.length === 0) return;
    onSelectIndex((activeIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  });

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing photograph: ${activeItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#171717]/96 text-[#F4F0E8] flex flex-col justify-between p-4 sm:p-6 lg:p-10"
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
            touchStartY.current = e.changedTouches[0]?.clientY ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || touchStartY.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            const dy = (e.changedTouches[0]?.clientY ?? 0) - touchStartY.current;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
              if (dx > 0) goPrev();
              else goNext();
            }
            touchStartX.current = null;
            touchStartY.current = null;
          }}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs tracking-wider uppercase text-[#D8C9B5]">
              <span>{activeItem.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen viewer"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#F4F0E8]/25 text-[#F4F0E8] hover:bg-[#F4F0E8] hover:text-[#171717] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 mr-4 lg:mr-8 border border-[#F4F0E8]/20 text-[#F4F0E8] hover:bg-[#F4F0E8] hover:text-[#171717] transition-colors shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-full max-w-5xl flex items-center justify-center"
            >
              <StudioImage
                src={activeItem.src}
                alt={activeItem.alt}
                loading="eager"
                className="max-h-[72vh] w-auto max-w-full object-contain shadow-2xl"
              />
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 ml-4 lg:ml-8 border border-[#F4F0E8]/20 text-[#F4F0E8] hover:bg-[#F4F0E8] hover:text-[#171717] transition-colors shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Caption + Mobile Nav Controls */}
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#F4F0E8]/15 pt-4 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h2 className="font-serif text-lg sm:text-xl text-[#FFFFFF]">
                {activeItem.title}
              </h2>
              <p className="text-xs text-[#D8C9B5] mt-0.5">
                {studioConfig.businessName} · {studioConfig.location.city}
              </p>
            </div>

            {items.length > 1 && (
              <div className="flex sm:hidden items-center gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photograph"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 border border-[#F4F0E8]/25 text-xs uppercase tracking-wider text-[#F4F0E8]"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photograph"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 border border-[#F4F0E8]/25 text-xs uppercase tracking-wider text-[#F4F0E8]"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
