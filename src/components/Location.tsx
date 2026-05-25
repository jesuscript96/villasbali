import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { useAirtable } from '../context/AirtableContext';

export default function Location() {
  const { config } = useAirtable();

  const promoName = config["Nombre Promoción"] || "LUMA VILLAS";
  const address = config["Dirección Promoción"] || "Uluwatu, Bali";
  const city = config["Ciudad Promoción"] || "Bali";
  const zip = config["CP Promoción"] || "";
  const mapsUrl = config.URL_maps || "#";
  const gps = config.geolocalizacion || "";

  // Check if we are in Valencia or Bali to render appropriate location highlights
  const isSpain = address.toLowerCase().includes('valencia') || 
                  address.toLowerCase().includes('moncada') ||
                  city.toLowerCase().includes('valencia');

  const highlights = isSpain ? [
    { bold: "12 minutos", text: "a pie de la estación de Metro Moncada - Alfara" },
    { bold: "5 minutos", text: "a pie del Campus de la Universidad CEU Cardenal Herrera" },
    { bold: "20 minutos", text: "en coche del centro de Valencia y del Aeropuerto de Manises" },
    { bold: "Acceso rápido", text: "a la autovía CV-35 y zonas comerciales locales" }
  ] : [
    { bold: "7 minutos", text: "to pristine white-sand beaches" },
    { bold: "5 minutes", text: "to iconic beach clubs, resorts and spas" },
    { bold: "5 minutes", text: "to supermarkets, fitness centers and yoga studios" },
    { bold: "45 minutes", text: "to Ngurah Rai International Airport" }
  ];

  return (
    <section id="localizacion" className="relative w-full h-[750px] bg-gray-200 overflow-hidden scroll-mt-20">
      {/* Map Background Placeholder */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-85 transition-all duration-700"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80")',
          filter: 'grayscale(100%) contrast(120%) brightness(105%)'
        }}
      ></div>

      {/* Overlay Content Panel */}
      <div className="absolute bottom-0 left-0 w-full md:w-auto md:max-w-lg p-6 md:p-12 z-10">
        <div className="bg-dark text-white p-8 md:p-10 shadow-2xl border border-white/5 rounded-sm">
          <h3 className="font-heading text-gold text-sm font-semibold tracking-widest uppercase mb-1">
            Ubicación
          </h3>
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight mb-8">
            EL ENTORNO
          </h2>
          
          <ul className="space-y-5 font-light text-white/80 text-sm md:text-base mb-8">
            {highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 bg-gold flex-shrink-0 mt-2 rounded-full"></span>
                <span>
                  <strong className="font-semibold text-white">{item.bold}</strong> {item.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-t border-white/10 pt-6 flex flex-col gap-4">
            <div className="flex items-start gap-2 text-white/70 text-xs tracking-wide">
              <MapPin size={16} className="text-gold flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-white">{address}</p>
                <p>{zip} {city}</p>
                {gps && <p className="text-white/40 mt-1">GPS: {gps}</p>}
              </div>
            </div>

            {mapsUrl && mapsUrl !== "#" && (
              <a 
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold/90 text-white font-semibold text-xs tracking-widest uppercase py-3.5 px-6 transition-all duration-300 w-full rounded-sm"
              >
                <Navigation size={14} />
                <span>Ver en Google Maps</span>
                <ExternalLink size={12} className="opacity-60" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Map Marker Widget (Centered) */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-4 hover:scale-105 transition-transform duration-300">
        <div className="w-9 h-9 bg-gold border-4 border-white shadow-xl relative rounded-sm flex items-center justify-center">
          <MapPin size={18} className="text-white" />
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-gold"></div>
        </div>
        <div className="bg-dark text-white px-6 py-4 shadow-2xl flex items-center gap-4 border border-white/10 rounded-sm">
          <div>
            <span className="font-heading font-bold text-lg leading-tight block tracking-wider uppercase text-gold">{promoName.split(" ")[0]}</span>
            <span className="font-sans font-light text-xs tracking-widest block text-white/60">{city.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
