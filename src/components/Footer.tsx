import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-heading text-lg tracking-wider flex items-center gap-2">
          <span className="font-bold">LUMA VILLAS</span>
          <span className="font-light text-xs mt-1">ULUWATU</span>
        </div>
        <div className="text-white/50 text-sm font-light">
          &copy; {new Date().getFullYear()} Luma Villas Uluwatu. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
