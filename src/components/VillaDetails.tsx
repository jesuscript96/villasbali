import React from 'react';

interface VillaDetailsProps {
  type: string;
  price: string;
  landSize: string;
  buildSize: string;
  image: string;
  features: string[];
  reverse?: boolean;
}

export default function VillaDetails({ type, price, landSize, buildSize, image, features, reverse = false }: VillaDetailsProps) {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}>
        {/* Image */}
        <div className="w-full lg:w-1/2">
          <div className="relative h-[500px] md:h-[700px] w-full overflow-hidden shadow-2xl">
            <img 
              src={image} 
              alt={`${type} Villa`} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <h2 className="text-dark font-heading text-5xl md:text-7xl font-bold uppercase tracking-tight mb-2">
            {type.split(' ')[0]} BEDROOM
          </h2>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-gray-500 font-light text-xl tracking-widest uppercase">VILLA</span>
            <div className="h-[1px] w-16 bg-gold"></div>
            <span className="text-dark font-heading text-2xl font-bold">{price}</span>
          </div>

          <div className="flex gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-1 text-gold">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                <span className="text-dark font-bold text-xl">{landSize}</span>
              </div>
              <span className="text-gray-500 font-light text-sm">Land Size*</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1 text-gold">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                <span className="text-dark font-bold text-xl">{buildSize}</span>
              </div>
              <span className="text-gray-500 font-light text-sm">Build Size*</span>
            </div>
          </div>

          <div className="mb-12">
            <h4 className="text-dark font-heading font-bold text-lg mb-6 uppercase tracking-wider">Features & Inclusions</h4>
            <div className="flex flex-wrap gap-3">
              {features.map((feature, index) => (
                <span key={index} className="px-5 py-2.5 border border-gray-300 text-gray-600 font-light text-sm">
                  {feature}
                </span>
              ))}
            </div>
          </div>

          <div>
            <button className="bg-gold hover:bg-gold/90 text-white px-8 py-4 font-medium transition-colors">
              Find Out More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
