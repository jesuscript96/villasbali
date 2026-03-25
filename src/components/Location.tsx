import React from 'react';

export default function Location() {
  return (
    <section className="relative w-full h-[800px] bg-gray-200 overflow-hidden">
      {/* Map Background Placeholder */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-80"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80")',
          filter: 'grayscale(100%) contrast(120%) brightness(110%)'
        }}
      ></div>

      {/* Overlay Content */}
      <div className="absolute bottom-0 left-0 w-full md:w-auto md:max-w-md p-6 md:p-12 z-10">
        <div className="bg-dark text-white p-8">
          <h3 className="font-heading text-xl font-light tracking-widest uppercase mb-1 text-white/70">
            THE
          </h3>
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight mb-8">
            LOCATION
          </h2>
          
          <ul className="space-y-4 font-light text-white/90">
            <li>
              <strong className="font-semibold text-white">7 minutes</strong> to pristine white-sand beaches
            </li>
            <li>
              <strong className="font-semibold text-white">5 minutes</strong> to the iconic beach clubs, resorts and spas
            </li>
            <li>
              <strong className="font-semibold text-white">5 minutes</strong> to supermarkets, fitness centers and yoga studios
            </li>
          </ul>
        </div>
        <div className="bg-white h-16"></div>
      </div>

      {/* Map Markers (Simulated) */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-4">
        <div className="w-8 h-8 bg-gold border-4 border-white shadow-lg relative">
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-gold"></div>
        </div>
        <div className="bg-dark text-white px-6 py-4 shadow-xl flex items-center gap-4">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" 
            alt="Luma Villas" 
            className="w-16 h-16 object-cover"
          />
          <span className="font-heading font-bold text-xl leading-tight">LUMA<br/>VILLAS</span>
        </div>
      </div>
    </section>
  );
}
