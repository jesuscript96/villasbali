import React from 'react';

const materials = [
  {
    title: "Feature Walls",
    subtitle: "Textured Plaster",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80"
  },
  {
    title: "Pergola Ceilings",
    subtitle: "Galam Wood",
    image: "https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80"
  },
  {
    title: "Deck",
    subtitle: "Sandstone Pavers",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
  },
  {
    title: "Stone Walls",
    subtitle: "Limestone",
    image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
  },
  {
    title: "Pool",
    subtitle: "Terrazzo",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
  },
  {
    title: "Sanitary",
    subtitle: "Ateson Shower Black",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
  }
];

export default function Materials() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        {/* Title */}
        <div className="lg:w-1/4 lg:sticky lg:top-32">
          <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight leading-tight">
            MATERIAL<br/>SELECTION
          </h2>
        </div>

        {/* Grid */}
        <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((item, index) => (
            <div key={index} className="border border-gray-200 p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300">
              <div className="w-full aspect-square overflow-hidden mb-6">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-gray-500 font-light text-sm mb-1">{item.title}</h4>
              <h3 className="text-dark font-heading font-bold text-lg">{item.subtitle}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
