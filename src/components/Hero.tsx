import React from 'react';
import { useBaserow } from '../context/BaserowContext';
import SmartImage from './SmartImage';
import { localImg, PLACEHOLDER } from '../lib/images';

export default function Hero() {
  const { config, sections } = useBaserow();

  // Hero background: Baserow 'hero' image → local /images/hero.jpg → placeholder
  const heroSection = sections?.hero;
  const heroSources = [heroSection?.images?.[0]?.url, localImg('hero.jpg'), PLACEHOLDER.hero];

  const promoName = config["Nombre Promoción"] || "LUMA VILLAS";
  const tagline = config["Tagline Hero"] || "ULUWATU";
  const subtitle = config["Subtítulo Hero"] || "";
  const description = config["Descripción Hero"] || "";

  const brandParts = promoName.split(" ");
  const brandFirst = brandParts[0];
  const brandRest = brandParts.slice(1).join(" ");

  return (
    <section id="inicio" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <SmartImage
          sources={heroSources}
          alt={promoName}
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/45"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white flex flex-col items-center px-6 max-w-4xl">
        <h1 className="font-heading font-bold text-6xl md:text-8xl lg:text-9xl tracking-tight mb-2 drop-shadow-xl uppercase">
          {brandFirst} {brandRest && <span className="font-light text-gold">{brandRest}</span>}
        </h1>
        
        {tagline && (
          <h2 className="font-heading font-light text-2xl md:text-3xl lg:text-4xl tracking-widest drop-shadow-md uppercase text-white/95 mt-4">
            {tagline}
          </h2>
        )}

        {subtitle && (
          <p className="font-sans text-lg md:text-xl font-light tracking-wide text-white/80 mt-6 max-w-2xl drop-shadow-sm leading-relaxed">
            {subtitle}
          </p>
        )}

        {description && (
          <p className="font-sans text-sm md:text-base font-light tracking-wide text-gold/90 mt-2 max-w-xl drop-shadow-sm uppercase">
            {description}
          </p>
        )}

        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => {
              const element = document.getElementById('proyecto');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="border-2 border-white hover:bg-white hover:text-dark text-white px-8 py-3.5 transition-all duration-300 font-semibold tracking-wider text-xs uppercase cursor-pointer"
          >
            Descubrir Proyecto
          </button>
          <button
            onClick={() => {
              const element = document.getElementById('numbers');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-gold hover:bg-gold/90 text-white px-8 py-3.5 transition-all duration-300 font-semibold tracking-wider text-xs uppercase cursor-pointer"
          >
            Ver Unidades
          </button>
        </div>
      </div>
    </section>
  );
}
