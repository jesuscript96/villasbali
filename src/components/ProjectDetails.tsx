import React from 'react';

export default function ProjectDetails() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left Side: Details */}
        <div className="flex flex-col justify-center">
          <h3 className="text-gray-500 font-heading text-xl md:text-2xl font-light tracking-widest uppercase mb-2">
            Project
          </h3>
          <h2 className="text-dark font-heading text-5xl md:text-7xl font-bold uppercase tracking-tight mb-8">
            Details
          </h2>
          
          <p className="text-gray-600 text-lg mb-8 font-light">
            A <strong className="font-semibold text-dark">12-villa complex</strong> with 1, 2, and 3-bedroom villas
          </p>

          <ul className="space-y-6 text-gray-600 text-lg font-light">
            <li className="flex items-start">
              <span className="mr-3 mt-2 h-1.5 w-1.5 bg-dark flex-shrink-0"></span>
              <span><strong className="font-semibold text-dark">Private swimming pool</strong> in every villa</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 mt-2 h-1.5 w-1.5 bg-dark flex-shrink-0"></span>
              <span><strong className="font-semibold text-dark">Private parking</strong> for all units</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 mt-2 h-1.5 w-1.5 bg-dark flex-shrink-0"></span>
              <span><strong className="font-semibold text-dark">Fully furnished</strong> and ready to move in</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 mt-2 h-1.5 w-1.5 bg-dark flex-shrink-0"></span>
              <span>Leasehold ownership: <strong className="font-semibold text-dark">25 years + 25-year extension</strong></span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 mt-2 h-1.5 w-1.5 bg-dark flex-shrink-0"></span>
              <span><strong className="font-semibold text-dark">1 Year structural warranty</strong> after handover</span>
            </li>
          </ul>
        </div>

        {/* Right Side: Cards */}
        <div className="flex flex-col gap-6">
          {/* 1 Bedroom Card */}
          <div className="relative h-64 md:h-80 overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
              alt="1 Bedroom Villa" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <h3 className="text-white font-heading text-3xl md:text-4xl font-bold tracking-tight">1 BEDROOM</h3>
              <p className="text-white font-heading text-xl md:text-2xl font-bold">$159,000 USD</p>
            </div>
          </div>

          {/* 2 Bedroom Card */}
          <div className="relative h-64 md:h-80 overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1453&q=80" 
              alt="2 Bedroom Villa" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <h3 className="text-white font-heading text-3xl md:text-4xl font-bold tracking-tight">2 BEDROOM</h3>
              <p className="text-white font-heading text-xl md:text-2xl font-bold">$199,000 USD</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
