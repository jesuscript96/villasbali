import React from 'react';
import { MapPin } from 'lucide-react';

export default function AboutArea() {
  return (
    <section className="w-full flex flex-col md:flex-row h-auto md:h-[600px]">
      {/* Left Image (Ocean) */}
      <div className="relative w-full md:w-1/2 h-[400px] md:h-full">
        <img 
          src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80" 
          alt="Ocean view" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 p-12 flex flex-col justify-end">
          <h3 className="text-white font-heading text-xl md:text-2xl font-light tracking-widest uppercase mb-1">
            About
          </h3>
          <h2 className="text-white font-heading text-5xl md:text-7xl font-bold uppercase tracking-tight mb-4">
            THE AREA
          </h2>
          <div className="flex items-center text-white/90 gap-2 font-light tracking-widest uppercase">
            <MapPin size={20} />
            <span>ULUWATU</span>
          </div>
        </div>
      </div>

      {/* Right Image (Beach) */}
      <div className="w-full md:w-1/2 h-[400px] md:h-full">
        <img 
          src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
          alt="Uluwatu Beach" 
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
