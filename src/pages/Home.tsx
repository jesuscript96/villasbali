import React, { useEffect, useMemo } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutProject from '../components/AboutProject';
import ProjectDetails from '../components/ProjectDetails';
import AboutBali from '../components/AboutBali';
import AboutArea from '../components/AboutArea';
import Location from '../components/Location';
import Materials from '../components/Materials';
import VillaDetails from '../components/VillaDetails';
import PropertyFinder from '../components/PropertyFinder';
import Timeline from '../components/Timeline';
import PaymentStructure from '../components/PaymentStructure';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ParallaxSection from '../components/ParallaxSection';
import { useAirtable } from '../context/AirtableContext';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { typologies, sections, config, loading } = useAirtable();

  // Scroll to section based on URL hash (e.g. from navbar redirects)
  useEffect(() => {
    if (!loading && window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    }
  }, [loading]);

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

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-white space-y-4">
        <Loader2 className="animate-spin text-gold" size={48} />
        <p className="font-heading tracking-widest text-sm uppercase text-white/60">Cargando Residencial...</p>
      </div>
    );
  }

  // Dynamic parallax images from gallery section
  const galleryImages = sections?.galeria?.images || [];
  
  const parallaxImg1 = galleryImages[2]?.url || "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2038&q=80";
  const parallaxImg2 = galleryImages[3]?.url || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80";
  const parallaxImg3 = galleryImages[4]?.url || "https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2032&q=80";

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <AboutProject />
      
      {/* Dynamic Project Specs summary */}
      <ProjectDetails />
      
      <ParallaxSection 
        image={parallaxImg1} 
        height="h-[45vh]"
      />

      {/* Dynamic Location/Nosotros section */}
      <AboutBali />
      <AboutArea />
      
      {/* Map location panel */}
      <Location />
      
      <ParallaxSection 
        image={parallaxImg2} 
        height="h-[45vh]"
      />

      {/* Dynamic Zonas Comunes */}
      <Materials />

      {/* Dynamic Villa Typologies Cards */}
      {typologies.length > 0 && (
        <div id="tipologias" className="bg-gray-50/50 py-12 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center pt-16">
            <span className="text-gold font-heading text-sm font-semibold tracking-widest uppercase block mb-3">
              Modelos de Vivienda
            </span>
            <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight">
              NUESTRAS TIPOLOGÍAS
            </h2>
            <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
          </div>

          {typologies.map((typology, index) => {
            // Find lowest price among units of this typology
            const activePrices = (typology.resolvedUnits || [])
              .map(u => u["Precio de Venta (PVP)"])
              .filter(Boolean);
            
            const minPrice = activePrices.length > 0 ? Math.min(...activePrices) : 0;
            
            // First render or principal image attachment URL
            const imageUrl = typology["Imagen Principal"]?.[0]?.url || 
                             typology["Renders de Interior"]?.[0]?.url || 
                             "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80";

            // Features list can be zones comuns or custom tags
            const features = [];
            if (typology["Zonas Comunes"]) features.push(typology["Zonas Comunes"]);
            if (typology["Uds. Totales"]) features.push(`${typology["Uds. Totales"]} unidades en promoción`);
            if (typology["Rango de m²"]) features.push(`${typology["Rango de m²"]} construidos`);

            return (
              <VillaDetails 
                key={typology.id}
                id={typology.id}
                type={typology.Nombre}
                price={minPrice ? formatPrice(minPrice) : ''}
                sizeRange={typology["Rango Tamaño"] || typology["Rango de m²"] || ''}
                image={imageUrl}
                features={features}
                reverse={index % 2 === 1}
              />
            );
          })}
        </div>
      )}

      <ParallaxSection 
        image={parallaxImg3} 
        height="h-[45vh]"
      />

      {/* Interactive Property Finder Grid */}
      <PropertyFinder />

      {/* Static payment structures details mapped with configuration */}
      <Timeline />
      <PaymentStructure />
      
      {/* Contact lead form */}
      <Contact />
      <Footer />
    </div>
  );
}
