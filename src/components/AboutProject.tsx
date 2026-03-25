import React from 'react';

export default function AboutProject() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Image Side */}
        <div className="relative h-[600px] w-full overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80" 
            alt="Villa Exterior" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Side */}
        <div className="flex flex-col justify-center">
          <h3 className="text-gray-500 font-heading text-xl md:text-2xl font-light tracking-widest uppercase mb-2">
            About
          </h3>
          <h2 className="text-dark font-heading text-4xl md:text-6xl font-bold uppercase tracking-tight mb-8">
            The Project
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed font-light">
            Discover a <strong className="font-semibold text-dark">unique investment opportunity</strong> in one of Bali's 
            most exclusive locations. Luma Villas Uluwatu blends sleek 
            modern design with the beauty of its surroundings just 
            minutes from Bali's most stunning sandy beaches and top 
            venues. This project offers not only an exceptional lifestyle 
            but also a prime opportunity for high returns on investment.
          </p>
        </div>
      </div>
    </section>
  );
}
