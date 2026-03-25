import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ParallaxSection from '../components/ParallaxSection';

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      
      {/* Main Contact Section - flex-grow to push footer down if needed */}
      <div className="flex-grow flex flex-col justify-center">
        <Contact />
      </div>

      <Footer />
    </div>
  );
}
