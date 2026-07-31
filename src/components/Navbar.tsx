import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useBaserow } from '../context/BaserowContext';

export default function Navbar() {
  const { config, navigation, typologies } = useBaserow();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    
    // If it's a separate contact page, we can route there, else scroll
    if (sectionId === 'contacto' && location.pathname === '/contact') {
      return;
    }
    
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      // The scroll will be handled on Home mount or via hash
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const brandName = config["Nombre Marca"] || config["Nombre Promoción"] || "LUMA VILLAS";
  const brandSub = brandName.includes(" ") ? brandName.split(" ").slice(1).join(" ") : "VILLAS";
  const brandTitle = brandName.includes(" ") ? brandName.split(" ")[0] : brandName;

  const logoUrl = config.Logo && config.Logo.length > 0 ? config.Logo[0].url : null;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-dark/95 backdrop-blur-sm py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo / Title */}
        <Link to="/" className="text-white font-heading text-xl tracking-wider flex items-center gap-2">
          {logoUrl ? (
            <img src={logoUrl} alt={brandName} className="h-10 w-auto object-contain" />
          ) : (
            <>
              <span className="font-bold uppercase">{brandTitle}</span>
              <span className="font-light text-sm mt-1 uppercase text-gold">{brandSub}</span>
            </>
          )}
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 text-white/80 text-xs font-semibold tracking-widest">
          {navigation.map((item) => {
            const sectionId = item["ID Sección"];
            // Skip rendering empty or "villas" section manually if handled as dropdown
            if (sectionId === 'villas' || sectionId === 'promocion' || sectionId === 'tipologias') return null;

            return (
              <button 
                key={item.Etiqueta}
                onClick={() => handleNavClick(sectionId)}
                className="hover:text-gold transition-colors cursor-pointer uppercase"
              >
                {item.Etiqueta}
              </button>
            );
          })}

          {/* Dynamic Typologies Dropdown */}
          {typologies.length > 0 && (
            <div 
              className="relative group cursor-pointer flex items-center gap-1 hover:text-gold transition-colors py-2"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <span className="uppercase">VIVIENDAS</span>
              <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              
              {/* Dropdown Menu */}
              <div 
                className={`absolute top-full left-0 mt-2 w-56 bg-white text-dark shadow-2xl transition-all duration-300 origin-top rounded-sm ${
                  isDropdownOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
                }`}
              >
                {typologies.map((typology) => (
                  <Link 
                    key={typology.id}
                    to={`/villa/${slugify(typology.Nombre)}`}
                    className="block px-6 py-4 hover:bg-gray-50 hover:text-gold transition-colors border-b border-gray-100 last:border-0 font-medium"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    {typology.Nombre.toUpperCase()}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Direct Link to Contact Page if not on contact */}
          <Link 
            to="/contact" 
            className="bg-gold hover:bg-gold/90 text-white px-5 py-2.5 rounded-sm transition-all duration-300 font-medium hover:scale-105"
          >
            CONTACTO
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <Link 
            to="/contact" 
            className="bg-gold hover:bg-gold/90 text-white px-4 py-2 rounded-sm text-xs font-semibold tracking-wider"
          >
            CONTACTO
          </Link>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="text-white focus:outline-none"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-dark/95 w-full border-t border-white/10 px-6 py-8 flex flex-col space-y-6 text-white text-sm font-semibold tracking-widest">
          {navigation.map((item) => {
            const sectionId = item["ID Sección"];
            if (sectionId === 'villas' || sectionId === 'promocion' || sectionId === 'tipologias') return null;

            return (
              <button 
                key={item.Etiqueta}
                onClick={() => handleNavClick(sectionId)}
                className="text-left py-2 border-b border-white/5 hover:text-gold uppercase"
              >
                {item.Etiqueta}
              </button>
            );
          })}

          {typologies.length > 0 && (
            <div className="flex flex-col space-y-3 pt-2">
              <span className="text-white/40 text-xs font-bold tracking-widest uppercase">TIPOLOGÍAS:</span>
              {typologies.map((typology) => (
                <Link 
                  key={typology.id}
                  to={`/villa/${slugify(typology.Nombre)}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="pl-4 py-2 border-l border-gold text-white/80 hover:text-gold transition-colors uppercase"
                >
                  {typology.Nombre}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
