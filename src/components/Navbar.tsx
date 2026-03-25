import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-dark/95 backdrop-blur-sm py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="text-white font-heading text-xl tracking-wider flex items-center gap-2">
          <span className="font-bold">LUMA VILLAS</span>
          <span className="font-light text-sm mt-1">ULUWATU</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8 text-white/80 text-sm font-medium tracking-widest">
          <Link to="/" className="hover:text-gold transition-colors">HOME</Link>
          <div 
            className="relative group cursor-pointer flex items-center gap-1 hover:text-gold transition-colors py-2"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            THE VILLAS <ChevronDown size={14} />
            
            {/* Dropdown Menu */}
            <div 
              className={`absolute top-full left-0 mt-2 w-48 bg-white text-dark shadow-xl transition-all duration-300 origin-top ${
                isDropdownOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
              }`}
            >
              <Link to="/villa" className="block px-6 py-4 hover:bg-gray-50 hover:text-gold transition-colors border-b border-gray-100">
                1 BEDROOM VILLA
              </Link>
              <Link to="/villa" className="block px-6 py-4 hover:bg-gray-50 hover:text-gold transition-colors">
                2 BEDROOM VILLA
              </Link>
            </div>
          </div>
          <Link to="/contact" className="hover:text-gold transition-colors">CONTACT</Link>
        </div>
      </div>
    </nav>
  );
}
