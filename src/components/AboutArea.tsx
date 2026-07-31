import React from 'react';
import { MapPin } from 'lucide-react';
import { useBaserow } from '../context/BaserowContext';
import SmartImage from './SmartImage';
import { localImg, PLACEHOLDER } from '../lib/images';

const DEFAULT_AREA_TEXT =
  "Uluwatu is one of Bali's most sought-after destinations, renowned for its breathtaking cliffs, iconic temples, and world-class beaches. This area is rapidly emerging as a luxury hotspot, offering a perfect blend of upscale tranquility and vibrant leisure. With high-end resorts, top-tier dining, and legendary surf spots, Uluwatu combines modern sophistication with Bali's natural charm.";

export default function AboutArea() {
  const { config, sections } = useBaserow();

  const areaSection = sections?.detalles; // Baserow section titled "THE AREA"
  const gallerySection = sections?.galeria;

  const isSpain =
    config.Localización?.toLowerCase().includes('valencia') ||
    config.Localización?.toLowerCase().includes('moncada');
  const city = isSpain ? 'MONCADA' : 'ULUWATU';

  const bodyText = areaSection?.p1 || DEFAULT_AREA_TEXT;
  const brandLabel = `${config['Nombre Promoción'] || 'LUMA VILLAS'} ${config['Tagline Hero'] || 'ULUWATU'}`.toUpperCase();

  // Full-bleed background: local drop-in → Baserow area/gallery image → placeholder
  const imageSources = [
    localImg('about-area.jpg'),
    areaSection?.images?.[0]?.url,
    gallerySection?.images?.[0]?.url,
    PLACEHOLDER.area,
  ];

  return (
    <section id="area" className="relative min-h-[90vh] lg:min-h-screen overflow-hidden scroll-mt-20">
      {/* Full-bleed background image */}
      <SmartImage sources={imageSources} alt={`${city} area`} className="absolute inset-0 w-full h-full object-cover" />

      {/* Left overlay band (covers the left half) — solid, no gradient */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 bg-black/75" />

      {/* Top divider + brand label */}
      <div className="absolute top-8 left-6 right-6 md:left-12 md:right-12 flex items-center gap-4 z-20">
        <div className="h-px bg-white/40 flex-1" />
        <span className="text-white/80 text-xs md:text-sm tracking-[0.25em] uppercase font-light whitespace-nowrap">
          {brandLabel}
        </span>
      </div>

      {/* Content over the left band */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-12">
          <div className="max-w-xl text-white">
            <h3 className="font-heading text-lg md:text-2xl font-light tracking-[0.25em] uppercase mb-0">
              About
            </h3>
            <h2 className="font-heading text-5xl md:text-7xl font-bold uppercase leading-none mb-4">
              THE AREA
            </h2>
            <div className="flex items-center gap-2 text-white/90 tracking-[0.2em] uppercase text-sm mb-8">
              <MapPin size={18} className="text-white" />
              <span>{city}</span>
            </div>
            <p className="text-white/85 text-base md:text-lg leading-relaxed">{bodyText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
