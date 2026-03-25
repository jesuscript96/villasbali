import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import ParallaxSection from '../components/ParallaxSection';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import VillaDetails from '../components/VillaDetails';

export default function VillaLanding() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    "Modern tropical design", "Private swimming pool", 
    "En-suite bedroom with bathtub", "Sunken lounge",
    "Aquarium-style pool window", "Fully furnished",
    "Kitchen appliances", "Private parking",
    "Optional full-villa management"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Full Width Hero */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white flex flex-col items-center px-6">
          <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight mb-4 drop-shadow-lg uppercase">
            The 1 Bedroom Villa
          </h1>
          <p className="font-sans text-lg md:text-xl tracking-widest drop-shadow-md max-w-2xl font-light">
            A SANCTUARY OF MODERN TROPICAL DESIGN
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-heading text-dark mb-6">EXPERIENCE UNPARALLELED LUXURY</h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-gray-600 leading-relaxed text-lg">
            Designed for those who appreciate the finer things in life, this villa offers a seamless blend of indoor and outdoor living. With its sunken lounge, aquarium-style pool window, and premium finishes, every detail has been meticulously crafted to provide an extraordinary living experience in the heart of Uluwatu.
          </p>
        </div>
      </section>

      {/* Parallax Section 1 */}
      <ParallaxSection 
        image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80" 
        height="h-[60vh]"
      />

      {/* Villa Details */}
      <div className="bg-gray-50 py-12">
        <VillaDetails 
          type="1 Bedroom Premium"
          price="USD $159,000"
          landSize="75m2"
          buildSize="75m2"
          image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1453&q=80"
          features={features}
        />
      </div>

      {/* Parallax Section 2 */}
      <ParallaxSection 
        image="https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2032&q=80" 
        height="h-[50vh]"
      />

      {/* FAQ Section */}
      <FAQ />

      {/* Contact Form at the end */}
      <Contact />
      
      <Footer />
    </div>
  );
}
