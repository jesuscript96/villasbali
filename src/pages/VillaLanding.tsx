import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ParallaxSection from '../components/ParallaxSection';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { useAirtable } from '../context/AirtableContext';
import { Loader2, ArrowLeft, Layers, Compass, Maximize, FileText, CheckCircle2, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';

export default function VillaLanding() {
  const { id } = useParams<{ id?: string }>();
  const { typologies, config, loading } = useAirtable();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveSlide(0);
  }, [id]);

  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  // Find typology by ID or slug name
  const typology = useMemo(() => {
    if (typologies.length === 0) return null;
    if (!id) return typologies[0];

    let found = typologies.find(t => t.id === id);
    if (found) return found;

    found = typologies.find(t => slugify(t.Nombre) === slugify(id));
    if (found) return found;

    return typologies[0];
  }, [id, typologies]);

  const isEuro = useMemo(() => {
    const priceText = config["Precio Desde"] || "";
    return priceText.includes('€') || config.Localización?.toLowerCase().includes('valencia') || config.Localización?.toLowerCase().includes('moncada');
  }, [config]);

  const formatPrice = (price: number) => {
    if (!price) return '';
    if (isEuro) {
      return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price);
    } else {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);
    }
  };

  // Combine renders and floorplans for the gallery
  const galleryImages = useMemo(() => {
    if (!typology) return [];
    
    const renders = typology["Renders de Interior"] || [];
    const plans = typology["Planos de Tipología"] || [];
    const mainImg = typology["Imagen Principal"] || [];
    
    const combined = [...mainImg, ...renders, ...plans];
    
    // Deduplicate by URL
    const seen = new Set();
    return combined.filter(img => {
      if (seen.has(img.url)) return false;
      seen.add(img.url);
      return true;
    });
  }, [typology]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-white space-y-4">
        <Loader2 className="animate-spin text-gold" size={48} />
        <p className="font-heading tracking-widest text-sm uppercase text-white/60">Cargando detalles...</p>
      </div>
    );
  }

  if (!typology) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-dark px-6">
        <h2 className="text-3xl font-heading font-bold mb-4 uppercase">Tipología no encontrada</h2>
        <p className="text-gray-500 mb-8 max-w-sm text-center">La tipología solicitada no existe o no se encuentra activa en la base de datos.</p>
        <Link to="/" className="bg-gold text-white px-8 py-3.5 font-semibold text-xs tracking-widest uppercase rounded-sm hover:bg-gold/90 transition-colors">
          Volver al Inicio
        </Link>
      </div>
    );
  }

  const handleRequestInfo = (unitRef: string, floor: string, rooms: number, price: number) => {
    const formattedPrice = formatPrice(price);
    const msg = `Hola, estoy interesado en obtener más información sobre la vivienda con Referencia ${unitRef} (${rooms} Dormitorio(s), Planta ${floor}, PVP ${formattedPrice}).`;
    
    // Dispatch custom event to autofill Contact form
    const event = new CustomEvent('autofillContactForm', { detail: { message: msg } });
    window.dispatchEvent(event);

    // Scroll to contact form
    const element = document.getElementById('contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const minPrice = typology.resolvedUnits && typology.resolvedUnits.length > 0 
    ? Math.min(...typology.resolvedUnits.map(u => u["Precio de Venta (PVP)"]).filter(Boolean)) 
    : 0;

  const isSpain = config.Localización?.toLowerCase().includes('valencia') || 
                  config.Localización?.toLowerCase().includes('moncada');

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Header */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-700"
          style={{ 
            backgroundImage: `url("${typology["Imagen Principal"]?.[0]?.url || galleryImages[0]?.url || 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'}")`,
          }}
        >
          <div className="absolute inset-0 bg-black/45"></div>
        </div>
        <div className="relative z-10 text-center text-white flex flex-col items-center px-6 max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-white/70 hover:text-gold transition-colors text-xs font-semibold tracking-widest uppercase mb-8 group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>{isSpain ? "Volver al inicio" : "Back to Home"}</span>
          </Link>
          
          <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight mb-4 drop-shadow-xl uppercase leading-none">
            {typology.Nombre}
          </h1>
          <p className="font-sans text-lg md:text-xl tracking-widest drop-shadow-md max-w-2xl font-light uppercase text-gold">
            {typology["Rango Tamaño"] || typology["Rango de m²"] || "PLANOS Y DETALLES"}
          </p>
        </div>
      </section>

      {/* Commercial Description */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <span className="text-gold font-heading text-sm font-semibold tracking-widest uppercase block mb-3">
            {isSpain ? "Descripción Comercial" : "Overview"}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading text-dark mb-6 uppercase">
            {isSpain ? "DISEÑO EXCLUSIVO Y EFICIENCIA" : "DESIGNED FOR EXTRAORDINARY LIVING"}
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-10"></div>
          <p className="text-gray-600 leading-relaxed text-base md:text-lg font-light">
            {typology["Descripción Comercial"] || 
              (isSpain 
                ? "Diseñado con las mejores calidades y un aprovechamiento óptimo de los espacios, garantizando luz natural y un estilo de vida contemporáneo y confortable en el área metropolitana de Valencia."
                : "Designed for those who appreciate the finer things in life, offering a seamless blend of indoor and outdoor living, premium finishes, and meticulous craftsmanship to provide an extraordinary living experience.")
            }
          </p>
        </div>
      </section>

      {/* Renders & Plans Gallery Carousel */}
      {galleryImages.length > 0 && (
        <section className="py-16 bg-gray-50 border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h3 className="text-dark font-heading text-2xl md:text-3xl font-bold uppercase tracking-tight text-center mb-12">
              {isSpain ? "PLANOS Y RENDERS DE INTERIOR" : "FLOORPLANS & INTERIOR RENDERS"}
            </h3>
            
            {/* Carousel Container */}
            <div className="relative aspect-[16/9] max-h-[700px] w-full overflow-hidden shadow-2xl bg-dark rounded-sm">
              <img 
                src={galleryImages[activeSlide].url} 
                alt={`Slide ${activeSlide + 1}`} 
                className="w-full h-full object-contain"
              />
              
              {/* Navigation Arrows */}
              {galleryImages.length > 1 && (
                <>
                  <button 
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/95 text-dark hover:bg-gold hover:text-white p-3 rounded-full shadow-lg transition-all duration-300 z-10 cursor-pointer"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button 
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/95 text-dark hover:bg-gold hover:text-white p-3 rounded-full shadow-lg transition-all duration-300 z-10 cursor-pointer"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Slide Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-dark/70 px-4 py-1.5 rounded-full text-white text-xs font-semibold tracking-wider">
                {activeSlide + 1} / {galleryImages.length}
              </div>
            </div>
            
            {/* Slide thumbnails */}
            {galleryImages.length > 1 && (
              <div className="flex justify-center gap-3 mt-6 flex-wrap">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    className={`w-20 h-14 overflow-hidden border-2 rounded-sm transition-all duration-300 ${activeSlide === idx ? 'border-gold scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img.url} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Specifications & Parameters Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center p-8 border border-gray-100 bg-gray-50/50 rounded-sm">
              <Maximize className="text-gold mb-4" size={32} />
              <h4 className="font-heading font-bold text-lg mb-2 text-dark uppercase">{isSpain ? "Superficie Promedio" : "Size Range"}</h4>
              <p className="text-gray-600 font-light text-base">{typology["Rango Tamaño"] || typology["Rango de m²"] || 'N/A'}</p>
            </div>

            <div className="flex flex-col items-center p-8 border border-gray-100 bg-gray-50/50 rounded-sm">
              <Compass className="text-gold mb-4" size={32} />
              <h4 className="font-heading font-bold text-lg mb-2 text-dark uppercase">{isSpain ? "Zonas Comunes" : "Common Areas"}</h4>
              <p className="text-gray-600 font-light text-sm max-w-xs">{typology["Zonas Comunes"] || 'Piscina y zonas ajardinadas'}</p>
            </div>

            <div className="flex flex-col items-center p-8 border border-gray-100 bg-gray-50/50 rounded-sm">
              <Layers className="text-gold mb-4" size={32} />
              <h4 className="font-heading font-bold text-lg mb-2 text-dark uppercase">{isSpain ? "Unidades Totales" : "Total Units"}</h4>
              <p className="text-gray-600 font-light text-base">{typology["Uds. Totales"] || typology.resolvedUnits?.length || 0} viviendas en promoción</p>
            </div>
          </div>
        </div>
      </section>

      {/* Units belonging to this Typology Table */}
      {typology.resolvedUnits && typology.resolvedUnits.length > 0 && (
        <section className="py-16 bg-gray-50/80 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-12">
              <h3 className="font-heading text-2xl md:text-3xl font-bold uppercase tracking-tight text-dark">
                {isSpain ? `VIVIENDAS DISPONIBLES (${typology.Nombre})` : `AVAILABLE UNITS (${typology.Nombre})`}
              </h3>
              <div className="w-16 h-0.5 bg-gold mx-auto mt-4"></div>
            </div>

            <div className="overflow-x-auto shadow-sm border border-gray-200 bg-white rounded-sm">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-dark text-white font-heading text-xs font-semibold tracking-widest uppercase border-b border-gray-200">
                    <th className="py-4 px-6">Referencia</th>
                    <th className="py-4 px-4 text-center">Planta</th>
                    <th className="py-4 px-4 text-center">Dormitorios</th>
                    <th className="py-4 px-4 text-center">m² Const.</th>
                    <th className="py-4 px-4 text-center">m² Terraza</th>
                    <th className="py-4 px-4 text-right">Precio (PVP)</th>
                    <th className="py-4 px-6 text-center">Estado</th>
                    <th className="py-4 px-6 text-center">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {typology.resolvedUnits.map((unit) => {
                    const doc = unit.Documentación && unit.Documentación.length > 0 ? unit.Documentación[0] : null;
                    return (
                      <tr key={unit.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors font-light text-sm text-gray-700">
                        <td className="py-4 px-6 font-semibold text-dark">{unit.Referencia}</td>
                        <td className="py-4 px-4 text-center font-medium">{unit.Planta}</td>
                        <td className="py-4 px-4 text-center">{unit.Habitaciones}</td>
                        <td className="py-4 px-4 text-center">{unit["m² Construidos"]} m²</td>
                        <td className="py-4 px-4 text-center">{unit["m² Terraza"] ? `${unit["m² Terraza"]} m²` : '-'}</td>
                        <td className="py-4 px-4 text-right font-semibold text-dark">
                          {unit["Precio de Venta (PVP)"] ? formatPrice(unit["Precio de Venta (PVP)"]) : 'Consultar'}
                        </td>
                        <td className="py-4 px-6 text-center">
                          {unit.Estado === 'Disponible' && (
                            <span className="bg-green-50 text-green-700 border border-green-200 text-xs px-2.5 py-0.5 rounded-sm uppercase font-semibold">Disponible</span>
                          )}
                          {unit.Estado === 'Reservado' && (
                            <span className="bg-amber-50 text-amber-700 border border-amber-200 text-xs px-2.5 py-0.5 rounded-sm uppercase font-semibold">Reservado</span>
                          )}
                          {unit.Estado === 'Vendido' && (
                            <span className="bg-red-50 text-red-700 border border-red-200 text-xs px-2.5 py-0.5 rounded-sm uppercase font-semibold">Vendido</span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-center">
                          <div className="flex items-center justify-center gap-2">
                            {unit.Estado === 'Disponible' ? (
                              <button
                                onClick={() => handleRequestInfo(unit.Referencia, unit.Planta, unit.Habitaciones, unit["Precio de Venta (PVP)"])}
                                className="bg-gold hover:bg-gold/90 text-white font-semibold text-[10px] tracking-wider uppercase py-1.5 px-3 rounded-sm transition-all hover:scale-105 cursor-pointer"
                              >
                                Solicitar
                              </button>
                            ) : (
                              <span className="text-gray-400 text-xs">-</span>
                            )}
                            {doc && (
                              <a
                                href={doc.url}
                                target="_blank"
                                rel="noreferrer"
                                className="border border-gray-300 p-1.5 rounded-sm hover:border-gold hover:text-gold transition-colors"
                                title="Descargar Planos"
                              >
                                <FileText size={12} />
                              </a>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Render Dynamic Contact Form pre-filled */}
      <Contact />
      
      <Footer />
    </div>
  );
}
