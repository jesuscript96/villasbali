import React from 'react';
import { Users, Award, TrendingUp } from 'lucide-react';

export default function AboutBali() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2038&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Side: Title */}
          <div className="flex flex-col justify-center text-white">
            <h3 className="font-heading text-xl md:text-2xl font-light tracking-widest uppercase mb-2">
              About
            </h3>
            <h2 className="font-heading text-7xl md:text-9xl font-bold uppercase tracking-tight mb-6 leading-none">
              BALI
            </h2>
            <p className="text-white/80 text-lg md:text-xl font-light max-w-md">
              A global tourism hub shaped by tradition, nature, and steady growth.
            </p>
          </div>

          {/* Right Side: Stats */}
          <div className="flex flex-col justify-center gap-12 text-white">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Users className="text-white" size={28} />
                <h4 className="font-heading text-2xl md:text-3xl font-bold">15M+</h4>
              </div>
              <p className="text-white/80 font-light text-lg">
                Bali received more than 15 million tourist in 2024.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Award className="text-white" size={28} />
                  <h4 className="font-heading text-2xl md:text-3xl font-bold">#2</h4>
                </div>
                <p className="text-white/80 font-light text-lg">
                  TripAdvisor's #2 most popular destination in the world.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="text-white" size={28} />
                  <h4 className="font-heading text-2xl md:text-3xl font-bold">#3</h4>
                </div>
                <p className="text-white/80 font-light text-lg">
                  Among the top 3 most searched global destinations on Airbnb.
                </p>
              </div>
            </div>
            
            <div>
              <h4 className="font-heading text-2xl md:text-3xl font-bold mb-3">FitchRatings: BBB</h4>
              <p className="text-white/80 font-light text-lg">
                Stable and resilient economic environment, favorable to foreign investment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
