import React from 'react';
import { useAirtable } from '../context/AirtableContext';
import { Link } from 'react-router-dom';

export default function Footer() {
  const { config } = useAirtable();

  const brandName = config["Nombre Promoción"] || "LUMA VILLAS";
  const brandTitle = brandName.split(" ")[0];
  const brandSub = brandName.split(" ").slice(1).join(" ") || "ULUWATU";

  const copyrightText = config.Copyright || `© ${new Date().getFullYear()} ${brandName}. Todos los derechos reservados.`;
  const credits = config["Crédito Footer"] || "";

  return (
    <footer className="bg-dark text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand Label */}
        <div className="font-heading text-lg tracking-wider flex items-center gap-2 select-none">
          <span className="font-bold uppercase text-white">{brandTitle}</span>
          <span className="font-light text-xs mt-1 uppercase text-gold">{brandSub}</span>
        </div>
        
        {/* Links & Legal */}
        <div className="flex flex-wrap justify-center gap-6 text-white/50 text-xs font-light tracking-wider">
          {config.URL_Aviso_Legal && <a href={config.URL_Aviso_Legal} target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">Aviso Legal</a>}
          {config.URL_Privacidad && <a href={config.URL_Privacidad} target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">Privacidad</a>}
          {config.URL_Politica_de_Cookies && <a href={config.URL_Politica_de_Cookies} target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">Cookies</a>}
        </div>

        {/* Copyright & Credits */}
        <div className="text-center md:text-right flex flex-col gap-1 text-xs">
          <p className="text-white/40 font-light">
            {copyrightText}
          </p>
          {credits && (
            <p className="text-gold/60 font-medium tracking-widest text-[10px] uppercase mt-1">
              {credits}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
