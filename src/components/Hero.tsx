import React from 'react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80")',
        }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white flex flex-col items-center">
        <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight mb-2 drop-shadow-lg">
          LUMA VILLAS
        </h1>
        <h2 className="font-heading font-light text-3xl md:text-4xl lg:text-5xl tracking-widest drop-shadow-md">
          ULUWATU
        </h2>
      </div>
    </section>
  );
}
