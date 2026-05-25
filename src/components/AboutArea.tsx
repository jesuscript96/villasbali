import React from 'react';
import { MapPin } from 'lucide-react';
import { useAirtable } from '../context/AirtableContext';

export default function AboutArea() {
  const { config, sections } = useAirtable();

  const gallerySection = sections?.galeria;
  const areaSection = sections?.nosotros; // we can get metadata from nosotros

  // Take the first two images from the gallery as the dynamic split images
  const image1 = gallerySection?.images?.[0]?.url || "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80";
  const alt1 = gallerySection?.images?.[0]?.alt || "Vistas promoción";
  
  const image2 = gallerySection?.images?.[1]?.url || "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80";
  const alt2 = gallerySection?.images?.[1]?.alt || "Promoción detalles";

  const locationName = config.Localización || "Uluwatu, Bali";
  
  // Format the location name for the split header
  const isSpain = locationName.toLowerCase().includes('valencia') || locationName.toLowerCase().includes('moncada');
  const city = isSpain ? "MONCADA" : "ULUWATU";

  return (
    <section className="w-full flex flex-col md:flex-row h-auto md:h-[600px]">
      {/* Left Image (Main Visual) */}
      <div className="relative w-full md:w-1/2 h-[400px] md:h-full overflow-hidden">
        <img 
          src={image1} 
          alt={alt1} 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-black/45"></div>
        <div className="absolute inset-0 p-12 flex flex-col justify-end">
          <h3 className="text-gold font-heading text-lg md:text-xl font-light tracking-widest uppercase mb-1">
            Ubicación
          </h3>
          <h2 className="text-white font-heading text-5xl md:text-6xl font-bold uppercase tracking-tight mb-4">
            ENTORNO
          </h2>
          <div className="flex items-center text-white/95 gap-2 font-light tracking-widest uppercase text-sm">
            <MapPin size={18} className="text-gold" />
            <span>{city}</span>
          </div>
        </div>
      </div>

      {/* Right Image (Secondary Detail) */}
      <div className="w-full md:w-1/2 h-[400px] md:h-full overflow-hidden">
        <img 
          src={image2} 
          alt={alt2} 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
        />
      </div>
    </section>
  );
}
