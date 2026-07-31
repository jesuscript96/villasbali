import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useBaserow } from '../context/BaserowContext';
import { PLACEHOLDER } from '../lib/images';

const FALLBACK_SLIDES = [
  { url: PLACEHOLDER.villa, alt: 'Modern Tropical Design' },
  { url: PLACEHOLDER.interior, alt: 'Bright Interiors' },
  { url: PLACEHOLDER.bali, alt: 'Natural Surroundings' },
  { url: PLACEHOLDER.area, alt: 'Premium Finishes' },
  { url: PLACEHOLDER.hero, alt: 'Exclusive Living' },
];

export default function ProjectCarousel() {
  const { sections } = useBaserow();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isXl, setIsXl] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1280);

  useEffect(() => {
    const handler = () => setIsXl(window.innerWidth >= 1280);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const cardSizes = {
    activeW: isXl ? '44%' : '40%',
    activeH: isXl ? 600 : 460,
    d1W: isXl ? '18%' : '16%',
    d1H: isXl ? 420 : 320,
    d2W: isXl ? '12%' : '10%',
    d2H: isXl ? 300 : 220,
  };

  // Prefer the gallery images, then the project images, else placeholders.
  const galleryImgs = sections?.galeria?.images ?? [];
  const projectImgs = sections?.proyecto?.images ?? [];
  const source = galleryImgs.length > 0 ? galleryImgs : projectImgs;

  const slides = source.length > 0
    ? source.map((img, i) => ({ id: `s-${i}`, url: img.url, alt: img.alt || `Design ${i + 1}` }))
    : FALLBACK_SLIDES.map((s, i) => ({ id: `fb-${i}`, ...s }));

  // Center the active slide once images are known.
  useEffect(() => {
    if (slides.length > 0) setActiveIndex(Math.floor(slides.length / 2));
  }, [slides.length]);

  const active = Math.min(Math.max(0, activeIndex), Math.max(0, slides.length - 1));
  const prev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const next = () => setActiveIndex((i) => Math.min(slides.length - 1, i + 1));

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-14 md:mb-20">
        <h3 className="text-gold font-heading text-lg md:text-xl font-light tracking-widest uppercase mb-2">
          Design &amp; Details
        </h3>
        <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight leading-none">
          A Closer Look
        </h2>
        <div className="w-24 h-1 bg-gold mt-6" />
      </div>

      {/* Coverflow — desktop */}
      <div className="hidden md:block">
        <div className="flex items-end justify-center gap-3 px-4">
          {slides.map((slide, i) => {
            const dist = Math.abs(i - active);
            const isActive = i === active;
            return (
              <motion.div
                key={slide.id}
                animate={{
                  width: dist > 2 ? '0%' : isActive ? cardSizes.activeW : dist === 1 ? cardSizes.d1W : cardSizes.d2W,
                  height: dist > 2 ? 0 : isActive ? cardSizes.activeH : dist === 1 ? cardSizes.d1H : cardSizes.d2H,
                  opacity: dist > 2 ? 0 : isActive ? 1 : dist === 1 ? 0.72 : 0.5,
                }}
                style={{ pointerEvents: dist > 2 ? 'none' : 'auto', minWidth: 0 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative flex-shrink-0 overflow-hidden cursor-pointer rounded-sm"
                onClick={() => setActiveIndex(i)}
              >
                <img src={slide.url} alt={slide.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <h4
                    className="font-heading text-white font-semibold leading-tight transition-all duration-500 uppercase tracking-wide"
                    style={{ fontSize: isActive ? '1.5rem' : '0.75rem' }}
                  >
                    {slide.alt}
                  </h4>
                </div>
                {isActive && <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold" />}
              </motion.div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            disabled={active === 0}
            className="p-3 border border-dark/20 text-dark hover:bg-gold hover:border-gold hover:text-white disabled:opacity-25 transition-all rounded-sm"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? 'bg-gold w-6' : 'bg-dark/20 hover:bg-dark/40 w-2'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            disabled={active === slides.length - 1}
            className="p-3 border border-dark/20 text-dark hover:bg-gold hover:border-gold hover:text-white disabled:opacity-25 transition-all rounded-sm"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Simple slider — mobile */}
      <div className="md:hidden px-6">
        {slides[active] && (
          <div className="relative w-full h-[360px] overflow-hidden rounded-sm">
            <img src={slides[active].url} alt={slides[active].alt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h4 className="text-xl font-heading text-white font-semibold uppercase tracking-wide">
                {slides[active].alt}
              </h4>
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold" />
            </div>
          </div>
        )}
        <div className="flex items-center justify-center gap-6 mt-6">
          <button onClick={prev} disabled={active === 0} className="p-3 border border-dark/20 text-dark hover:bg-gold hover:border-gold hover:text-white disabled:opacity-25 transition-all rounded-sm" aria-label="Previous">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm text-dark/50 font-light tabular-nums">
            {active + 1} / {slides.length}
          </span>
          <button onClick={next} disabled={active === slides.length - 1} className="p-3 border border-dark/20 text-dark hover:bg-gold hover:border-gold hover:text-white disabled:opacity-25 transition-all rounded-sm" aria-label="Next">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
