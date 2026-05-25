import React from 'react';
import { useAirtable } from '../context/AirtableContext';
import { ArrowRight, Box } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface VillaDetailsProps {
  key?: string | number;
  id: string;
  type: string;
  price: string;
  sizeRange: string;
  image: string;
  features: string[];
  reverse?: boolean;
}

export default function VillaDetails({ id, type, price, sizeRange, image, features, reverse = false }: VillaDetailsProps) {
  const navigate = useNavigate();
  const { config } = useAirtable();

  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  const handleNavigate = () => {
    navigate(`/villa/${slugify(type)}`);
  };

  // Detect location context (Spain/Bali)
  const isSpain = config.Localización?.toLowerCase().includes('valencia') || 
                  config.Localización?.toLowerCase().includes('moncada');

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-b border-gray-100 last:border-0">
      <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}>
        {/* Image Side */}
        <div className="w-full lg:w-1/2">
          <div className="relative h-[450px] md:h-[600px] w-full overflow-hidden shadow-2xl rounded-sm group cursor-pointer" onClick={handleNavigate}>
            <img 
              src={image} 
              alt={type} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-300"></div>
          </div>
        </div>

        {/* Details Side */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <h2 className="text-dark font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mb-2 leading-none">
            {type}
          </h2>
          
          <div className="flex items-center gap-4 mb-10 mt-2">
            <span className="text-gray-500 font-light text-sm tracking-widest uppercase">
              {isSpain ? "TIPOLOGÍA" : "PROPERTY TYPE"}
            </span>
            <div className="h-[1px] w-16 bg-gold"></div>
            <span className="text-dark font-heading text-xl md:text-2xl font-bold text-gold">
              {price ? `${isSpain ? 'Desde' : 'From'} ${price}` : (isSpain ? 'Consultar precio' : 'Contact for price')}
            </span>
          </div>

          <div className="flex gap-12 mb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-1 text-gold">
                <Box size={20} />
                <span className="text-dark font-bold text-xl md:text-2xl">{sizeRange || 'N/D'}</span>
              </div>
              <span className="text-gray-400 font-light text-xs uppercase tracking-wider">
                {isSpain ? "Superficie de Vivienda" : "Villas Size Range"}
              </span>
            </div>
          </div>

          {features.length > 0 && (
            <div className="mb-10">
              <h4 className="text-dark font-heading font-bold text-sm mb-4 uppercase tracking-widest text-gray-500">
                {isSpain ? "Características y Áreas" : "Features & Common Areas"}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {features.map((feature, index) => (
                  <span 
                    key={index} 
                    className="px-4 py-2 border border-gray-200 text-gray-600 font-light text-xs tracking-wide bg-gray-50/50 rounded-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <button 
              onClick={handleNavigate}
              className="bg-gold hover:bg-gold/90 text-white px-8 py-4 font-semibold text-xs tracking-widest uppercase transition-all duration-300 inline-flex items-center gap-2 hover:translate-x-1 cursor-pointer rounded-sm hover:scale-105"
            >
              <span>{isSpain ? "Ver planos y detalles" : "View Floorplans & Details"}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
