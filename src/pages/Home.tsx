import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutProject from '../components/AboutProject';
import ProjectCarousel from '../components/ProjectCarousel';
import MaterialsQualities from '../components/MaterialsQualities';
import AboutBali from '../components/AboutBali';
import AboutArea from '../components/AboutArea';
import Location from '../components/Location';
import Numbers from '../components/Numbers';
import Timeline from '../components/Timeline';
import PaymentStructure from '../components/PaymentStructure';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { useBaserow } from '../context/BaserowContext';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { loading } = useBaserow();

  // Scroll to section based on URL hash (e.g. from navbar redirects)
  useEffect(() => {
    if (!loading && window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    }
  }, [loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-white space-y-4">
        <Loader2 className="animate-spin text-gold" size={48} />
        <p className="font-heading tracking-widest text-sm uppercase text-white/60">Cargando Residencial...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      {/* ── The Project (3 subsections) ── */}
      <AboutProject />
      <ProjectCarousel />
      <MaterialsQualities />

      {/* ── About Bali (bottom overlay) ── */}
      <AboutBali />

      {/* Small divider strip between the two full-bleed sections */}
      <div className="h-4 md:h-6 bg-white" />

      {/* ── About the Area (left overlay) ── */}
      <AboutArea />

      {/* ── Location with real Google Maps ── */}
      <Location />

      {/* ── Numbers: villa showcase + ROI ── */}
      <Numbers />

      {/* ── Development timeline (date-aware) ── */}
      <Timeline />
      <PaymentStructure />

      {/* ── Contact lead form ── */}
      <Contact />
      <Footer />
    </div>
  );
}
