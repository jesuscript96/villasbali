import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { useBaserow } from '../context/BaserowContext';

export default function Location() {
  const { config, destacados } = useBaserow();

  const promoName = config["Nombre Promoción"] || "LUMA VILLAS";
  const address = config["Dirección Promoción"] || "Uluwatu, Bali";
  const city = config["Ciudad Promoción"] || "Bali";
  const zip = config["CP Promoción"] || "";
  const gps = (config.geolocalizacion || "").trim();

  const isSpain =
    address.toLowerCase().includes('valencia') ||
    address.toLowerCase().includes('moncada') ||
    city.toLowerCase().includes('valencia');

  // Prefer Baserow (DESTACADOS, grupo "location"); fall back to defaults.
  const cmsHighlights = (destacados?.location || []).map((d) => ({
    bold: d.titulo,
    text: d.texto,
  }));

  const fallbackHighlights = isSpain
    ? [
        { bold: "12 minutos", text: "a pie de la estación de Metro Moncada - Alfara" },
        { bold: "5 minutos", text: "a pie del Campus de la Universidad CEU Cardenal Herrera" },
        { bold: "20 minutos", text: "en coche del centro de Valencia y del Aeropuerto de Manises" },
        { bold: "Acceso rápido", text: "a la autovía CV-35 y zonas comerciales locales" },
      ]
    : [
        { bold: "7 minutes", text: "to pristine white-sand beaches" },
        { bold: "5 minutes", text: "to iconic beach clubs, resorts and spas" },
        { bold: "5 minutes", text: "to supermarkets, fitness centers and yoga studios" },
        { bold: "45 minutes", text: "to Ngurah Rai International Airport" },
      ];

  const highlights = cmsHighlights.length > 0 ? cmsHighlights : fallbackHighlights;

  // Real Google Maps embed. Prefer GPS coords (lat,lng) from Baserow for an exact
  // pin, otherwise search by name + location.
  const looksLikeCoords = /^-?\d{1,3}\.\d+\s*,\s*-?\d{1,3}\.\d+$/.test(gps);
  const query = looksLikeCoords ? gps : `${promoName}, ${address}, ${city}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
  const mapLinkUrl =
    config.URL_maps && config.URL_maps !== "#"
      ? config.URL_maps
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  return (
    <section id="localizacion" className="relative w-full p-2 md:p-3 scroll-mt-20 bg-white">
      {/* Encapsulated map container (small padding all around via the section) */}
      <div className="relative w-full h-[600px] md:h-[700px] overflow-hidden rounded-xl bg-gray-200">
        {/* Full-width Google Map */}
        <iframe
          title={`${promoName} location map`}
          src={mapEmbedUrl}
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />

        {/* Floating content card over the map (right side) */}
        <div className="absolute z-10 inset-x-0 bottom-0 md:inset-y-0 md:left-auto md:right-0 flex md:items-center md:justify-end p-4 md:p-8 pointer-events-none">
          <div className="bg-dark text-white p-6 md:p-8 shadow-2xl border border-white/5 rounded-sm w-full md:max-w-sm pointer-events-auto">
          <h3 className="font-heading text-gold text-sm font-semibold tracking-widest uppercase mb-1">
            {isSpain ? "Ubicación" : "Location"}
          </h3>
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-tight mb-6">
            {isSpain ? "EL ENTORNO" : "THE SURROUNDINGS"}
          </h2>

          <ul className="space-y-4 font-light text-white/80 text-sm md:text-base mb-6">
            {highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 bg-gold flex-shrink-0 mt-2 rounded-full"></span>
                <span>
                  <strong className="font-semibold text-white">{item.bold}</strong> {item.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-t border-white/10 pt-5 flex flex-col gap-4">
            <div className="flex items-start gap-2 text-white/70 text-xs tracking-wide">
              <MapPin size={16} className="text-gold flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-white">{address}</p>
                <p>{zip} {city}</p>
              </div>
            </div>

            <a
              href={mapLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold/90 text-white font-semibold text-xs tracking-widest uppercase py-3.5 px-6 transition-all duration-300 w-full rounded-sm"
            >
              <Navigation size={14} />
              <span>{isSpain ? "Ver en Google Maps" : "Open in Google Maps"}</span>
              <ExternalLink size={12} className="opacity-60" />
            </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
