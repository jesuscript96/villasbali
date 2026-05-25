import React from 'react';
import { useAirtable } from '../context/AirtableContext';

export default function AboutProject() {
  const { sections } = useAirtable();

  const projectSection = sections?.proyecto;
  
  // Return null or empty div if the section is missing and not loaded
  if (!projectSection) {
    return <div className="py-12 bg-white text-center">Cargando detalles del proyecto...</div>;
  }

  const { title, tagline, p1, p2, p3, images } = projectSection;
  const imageUrl = images?.[0]?.url || "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80";
  const altText = images?.[0]?.alt || "Project Image";

  return (
    <section id="proyecto" className="py-24 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Image Side */}
        <div className="relative h-[450px] md:h-[600px] w-full overflow-hidden shadow-2xl rounded-sm">
          <img 
            src={imageUrl} 
            alt={altText} 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* Text Side */}
        <div className="flex flex-col justify-center">
          {tagline && (
            <h3 className="text-gold font-heading text-lg md:text-xl font-light tracking-widest uppercase mb-2">
              {tagline}
            </h3>
          )}
          <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight mb-8">
            {title || "El Proyecto"}
          </h2>
          
          <div className="space-y-6 text-gray-600 text-base md:text-lg leading-relaxed font-light">
            {p1 && (
              <p>
                {p1}
              </p>
            )}
            {p2 && (
              <p>
                {p2}
              </p>
            )}
            {p3 && (
              <p>
                {p3}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
