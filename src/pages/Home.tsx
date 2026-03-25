import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutProject from '../components/AboutProject';
import ProjectDetails from '../components/ProjectDetails';
import AboutBali from '../components/AboutBali';
import AboutArea from '../components/AboutArea';
import Location from '../components/Location';
import Materials from '../components/Materials';
import VillaDetails from '../components/VillaDetails';
import Timeline from '../components/Timeline';
import PaymentStructure from '../components/PaymentStructure';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ParallaxSection from '../components/ParallaxSection';

export default function Home() {
  const oneBedroomFeatures = [
    "Modern tropical design", "Private swimming pool", 
    "En-suite bedroom with bathtub", "Sunken lounge",
    "Aquarium-style pool window", "Fully furnished",
    "Kitchen appliances", "Private parking",
    "Optional full-villa management"
  ];

  const twoBedroomFeatures = [
    "Modern tropical design", "Private swimming pool", 
    "2 en-suite bedrooms", "Master bedroom with bathtub",
    "Sunken lounge", "Aquarium-style pool window",
    "Outdoor lounge", "Fully furnished", "Kitchen appliances",
    "Private parking", "Optional full-villa management"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <AboutProject />
      <ProjectDetails />
      
      <ParallaxSection 
        image="https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2038&q=80" 
        height="h-[40vh]"
      />

      <AboutBali />
      <AboutArea />
      <Location />
      <Materials />
      
      <ParallaxSection 
        image="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80" 
        height="h-[50vh]"
      />

      <div className="bg-gray-50">
        <VillaDetails 
          type="1 Bedroom"
          price="USD $159,000"
          landSize="75m2"
          buildSize="75m2"
          image="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
          features={oneBedroomFeatures}
        />
        <VillaDetails 
          type="2 Bedroom"
          price="USD $199,000"
          landSize="100m2"
          buildSize="112m2"
          image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1453&q=80"
          features={twoBedroomFeatures}
          reverse={true}
        />
      </div>

      <ParallaxSection 
        image="https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?ixlib=rb-4.0.3&auto=format&fit=crop&w=2032&q=80" 
        height="h-[40vh]"
      />

      <Timeline />
      <PaymentStructure />
      <Contact />
      <Footer />
    </div>
  );
}
