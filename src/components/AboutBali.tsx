import React from 'react';
import { Users, TrendingUp, Award, Home } from 'lucide-react';
import { useBaserow } from '../context/BaserowContext';
import { getIcon } from '../lib/icons';
import SmartImage from './SmartImage';
import { localImg, PLACEHOLDER } from '../lib/images';

export default function AboutBali() {
  const { sections, config, destacados } = useBaserow();

  const nosotrosSection = sections?.nosotros;
  const tagline = nosotrosSection?.tagline;
  const title = nosotrosSection?.title;

  // Full-bleed background: local drop-in → Baserow 'nosotros' image → placeholder
  const imageSources = [localImg('about-bali.jpg'), nosotrosSection?.images?.[0]?.url, PLACEHOLDER.bali];

  const isSpain =
    config.Localización?.toLowerCase().includes('valencia') ||
    config.Localización?.toLowerCase().includes('moncada') ||
    config.Copyright?.toLowerCase().includes('nara');

  const heading = title && title !== 'J' ? title : isSpain ? 'LA ZONA' : 'BALI';
  const brandLabel = `${config['Nombre Promoción'] || 'LUMA VILLAS'} ${config['Tagline Hero'] || 'ULUWATU'}`.toUpperCase();

  // Prefer Baserow (DESTACADOS, grupo "bali_stats"); fall back to defaults.
  const cmsStats = (destacados?.bali_stats || []).map((d) => ({
    icon: getIcon(d.icono),
    metric: d.titulo,
    desc: d.texto,
  }));

  const fallbackStats = isSpain
    ? [
        { icon: Users, metric: 'CEU', desc: 'A minutos de la Universidad CEU Cardenal Herrera, con alta demanda estudiantil.' },
        { icon: TrendingUp, metric: '+Rent.', desc: 'De las áreas de mayor crecimiento de rentabilidad por alquiler del norte de Valencia.' },
        { icon: Award, metric: '20 min', desc: 'Del centro de Valencia y a 12 min a pie de la estación de Metro.' },
        { icon: Home, metric: 'CV-35', desc: 'Acceso rápido a la autovía CV-35 y a las zonas comerciales locales.' },
      ]
    : [
        { icon: Users, metric: '15M+', desc: 'Tourists in 2024' },
        { icon: TrendingUp, metric: 'FitchRatings', desc: 'Stable and resilient economic environment, favorable to foreign investment' },
        { icon: Award, metric: '#2', desc: "TripAdvisor's most popular destination in the world" },
        { icon: Home, metric: '#3', desc: "Airbnb's largest market in the world" },
      ];

  const stats = cmsStats.length > 0 ? cmsStats : fallbackStats;

  return (
    <section id="nosotros" className="relative min-h-[90vh] lg:min-h-screen overflow-hidden scroll-mt-20">
      {/* Full-bleed background image */}
      <SmartImage sources={imageSources} alt={heading} className="absolute inset-0 w-full h-full object-cover" />

      {/* Top divider + brand label */}
      <div className="absolute top-8 left-6 right-6 md:left-12 md:right-12 flex items-center gap-4 z-20">
        <div className="h-px bg-white/40 flex-1" />
        <span className="text-white/80 text-xs md:text-sm tracking-[0.25em] uppercase font-light whitespace-nowrap">
          {brandLabel}
        </span>
      </div>

      {/* Bottom overlay band (covers the lower half) — solid, no gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-black/75" />

      {/* Content over the bottom band */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pb-12 md:pb-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end">
          {/* Left: title */}
          <div className="text-white">
            <h3 className="font-heading text-lg md:text-2xl font-light tracking-[0.25em] uppercase mb-0">
              {tagline || 'About'}
            </h3>
            <h2 className="font-heading text-6xl md:text-8xl font-bold uppercase leading-none">
              {heading}
            </h2>
          </div>

          {/* Right: 2×2 stats */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-7 text-white">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.metric} className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Icon size={22} className="text-white flex-shrink-0" />
                    <span className="font-heading text-2xl md:text-3xl font-bold leading-none">{s.metric}</span>
                  </div>
                  <p className="text-white/85 text-sm md:text-[15px] leading-snug">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
