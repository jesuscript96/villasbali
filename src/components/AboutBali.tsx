import React from 'react';
import { GraduationCap, MapPin, TrendingUp, Compass } from 'lucide-react';
import { useAirtable } from '../context/AirtableContext';

export default function AboutBali() {
  const { sections, config } = useAirtable();

  const nosotrosSection = sections?.nosotros;

  if (!nosotrosSection) {
    return null; // Don't render if section is missing or inactive
  }

  const { title, tagline, p1, p2, images } = nosotrosSection;
  
  // Resolve background image
  const backgroundImage = images?.[0]?.url || "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2038&q=80";

  // Check if we are in Valencia or Bali to render appropriate highlights
  const isSpain = config.Localización?.toLowerCase().includes('valencia') || 
                  config.Localización?.toLowerCase().includes('moncada') ||
                  config.Copyright?.toLowerCase().includes('nara');

  return (
    <section id="nosotros" className="relative py-32 overflow-hidden scroll-mt-20">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-700"
        style={{ 
          backgroundImage: `url("${backgroundImage}")`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/55"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Title & Paragraphs */}
          <div className="flex flex-col justify-center text-white">
            {tagline && (
              <h3 className="text-gold font-heading text-lg md:text-xl font-light tracking-widest uppercase mb-2">
                {tagline}
              </h3>
            )}
            <h2 className="font-heading text-5xl md:text-7xl font-bold uppercase tracking-tight mb-6 leading-none">
              {title && title !== 'J' ? title : (isSpain ? "LA ZONA" : "BALI")}
            </h2>
            <div className="space-y-6 text-white/80 font-light text-base md:text-lg leading-relaxed max-w-xl">
              {p1 && <p>{p1}</p>}
              {p2 && <p>{p2}</p>}
            </div>
          </div>

          {/* Right Side: Highlights / Statistics */}
          <div className="flex flex-col justify-center gap-10 text-white bg-dark/45 p-8 md:p-12 border border-white/10 backdrop-blur-md rounded-sm">
            {isSpain ? (
              // Moncada/Valencia Highlights
              <>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold/20 text-gold rounded-sm mt-1">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold mb-1 uppercase">Universidad CEU</h4>
                    <p className="text-white/70 font-light text-sm md:text-base">
                      Ubicación estratégica a minutos de la Universidad CEU Cardenal Herrera, garantizando una alta demanda de estudiantes nacionales e internacionales.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold/20 text-gold rounded-sm mt-1">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold mb-1 uppercase">Alta Rentabilidad</h4>
                    <p className="text-white/70 font-light text-sm md:text-base">
                      Una de las áreas metropolitanas con mayor crecimiento de rentabilidad por alquiler en el eje norte de Valencia.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold/20 text-gold rounded-sm mt-1">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold mb-1 uppercase">Excelente Conexión</h4>
                    <p className="text-white/70 font-light text-sm md:text-base">
                      A solo 20 minutos de Valencia en coche y a 12 minutos a pie de la estación de Metro, conectando de forma directa con el centro de la ciudad.
                    </p>
                  </div>
                </div>
              </>
            ) : (
              // Bali/Uluwatu Highlights
              <>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold/20 text-gold rounded-sm mt-1">
                    <Compass size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold mb-1 uppercase">15M+ Turistas</h4>
                    <p className="text-white/70 font-light text-sm md:text-base">
                      Bali recibió más de 15 millones de turistas internacionales y nacionales en 2024.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold/20 text-gold rounded-sm mt-1">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold mb-1 uppercase">Destino #2 Mundial</h4>
                    <p className="text-white/70 font-light text-sm md:text-base">
                      Elegido como el segundo destino más popular del mundo según TripAdvisor.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold/20 text-gold rounded-sm mt-1">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold mb-1 uppercase">Top 3 en Airbnb</h4>
                    <p className="text-white/70 font-light text-sm md:text-base">
                      Entre los 3 destinos globales más buscados en la plataforma Airbnb para alquiler vacacional.
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
