import React from 'react';
import { useAirtable } from '../context/AirtableContext';
import { Dumbbell, Car, Building, Waves, Shield, HelpCircle } from 'lucide-react';

// Map icon string to Lucide component
const getIcon = (name: string) => {
  const normalized = name.toLowerCase();
  if (normalized.includes('gimnasio') || normalized.includes('gym')) {
    return <Dumbbell className="text-gold" size={32} />;
  }
  if (normalized.includes('piscina') || normalized.includes('pool') || normalized.includes('baño')) {
    return <Waves className="text-gold" size={32} />;
  }
  if (normalized.includes('garaje') || normalized.includes('trastero') || normalized.includes('aparcamiento') || normalized.includes('parking')) {
    return <Car className="text-gold" size={32} />;
  }
  if (normalized.includes('sala') || normalized.includes('social') || normalized.includes('polivalente') || normalized.includes('comunitaria')) {
    return <Building className="text-gold" size={32} />;
  }
  return <Shield className="text-gold" size={32} />;
};

// Premium Unsplash images to represent the common areas
const getZoneImage = (name: string) => {
  const normalized = name.toLowerCase();
  if (normalized.includes('gimnasio')) {
    return "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80";
  }
  if (normalized.includes('piscina')) {
    return "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80";
  }
  if (normalized.includes('garaje') || normalized.includes('trastero')) {
    return "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80";
  }
  if (normalized.includes('sala')) {
    return "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80";
  }
  return "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80";
};

export default function Materials() {
  const { commonZones, sections } = useAirtable();

  const detallesSection = sections?.detalles;
  const sectionTitle = detallesSection?.title || "Zonas Comunes";

  if (commonZones.length === 0) {
    return null; // Don't render if there are no common zones in the database
  }

  return (
    <section id="detalles" className="py-24 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        {/* Sticky Title Column */}
        <div className="lg:w-1/4 lg:sticky lg:top-32">
          <h3 className="text-gold font-heading text-lg md:text-xl font-light tracking-widest uppercase mb-2">
            Espacios
          </h3>
          <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight leading-tight">
            {sectionTitle.replace("Planta Baja", "").trim()}
          </h2>
          {detallesSection?.p1 && (
            <p className="text-gray-500 font-light text-sm mt-6 leading-relaxed">
              {detallesSection.p1}
            </p>
          )}
        </div>

        {/* Dynamic Common Zones Grid */}
        <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {commonZones.map((zone, index) => (
            <div 
              key={index} 
              className="border border-gray-100 bg-gray-50/50 p-8 flex flex-col hover:shadow-2xl hover:bg-white transition-all duration-500 rounded-sm group"
            >
              {/* Image Container */}
              <div className="w-full h-56 overflow-hidden mb-6 relative rounded-sm shadow-md">
                <img 
                  src={getZoneImage(zone.Nombre)} 
                  alt={zone.Nombre} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-3 shadow-lg rounded-sm text-gold">
                  {getIcon(zone.Nombre)}
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-dark font-heading font-bold text-xl md:text-2xl mb-3 group-hover:text-gold transition-colors">
                {zone.Nombre.toUpperCase()}
              </h3>
              <p className="text-gray-600 font-light text-sm md:text-base leading-relaxed">
                {zone.Descripción}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
