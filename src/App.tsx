import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import VillaLanding from './pages/VillaLanding';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/villa/:id" element={<VillaLanding />} />
      <Route path="/villa" element={<VillaLanding />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
}
