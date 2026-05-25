import React, { useState, useMemo } from 'react';
import { useAirtable } from '../context/AirtableContext';
import { Search, Filter, Download, ArrowRight, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';

export default function PropertyFinder() {
  const { units, typologies, config } = useAirtable();
  
  // Search and Filter States
  const [selectedTypology, setSelectedTypology] = useState<string>('all');
  const [selectedFloor, setSelectedFloor] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<number>(500000);

  // Determine currency based on pricing configurations
  const isEuro = useMemo(() => {
    const priceText = config["Precio Desde"] || "";
    return priceText.includes('€') || config.Localización?.toLowerCase().includes('valencia') || config.Localización?.toLowerCase().includes('moncada');
  }, [config]);

  const formatPrice = (price: number) => {
    if (isEuro) {
      return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price);
    } else {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);
    }
  };

  // Find min/max price range dynamically from loaded units
  const priceRange = useMemo(() => {
    if (units.length === 0) return { min: 0, max: 500000 };
    const prices = units.map(u => u["Precio de Venta (PVP)"]).filter(Boolean);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  }, [units]);

  // Set default max price on load if dynamic range is ready
  React.useEffect(() => {
    if (priceRange.max > 0) {
      setMaxPrice(priceRange.max);
    }
  }, [priceRange]);

  // Unique list of floors (Planta) present in active units
  const floors = useMemo(() => {
    const allFloors = units.map(u => u.Planta).filter(Boolean);
    return ['all', ...Array.from(new Set(allFloors))];
  }, [units]);

  // Filter units based on all search criteria
  const filteredUnits = useMemo(() => {
    return units.filter(unit => {
      // 1. Search Query
      if (searchQuery && !unit.Referencia.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      // 2. Typology
      if (selectedTypology !== 'all' && unit.typologyName !== selectedTypology) {
        return false;
      }
      // 3. Floor
      if (selectedFloor !== 'all' && unit.Planta !== selectedFloor) {
        return false;
      }
      // 4. Status
      if (selectedStatus !== 'all' && unit.Estado !== selectedStatus) {
        return false;
      }
      // 5. Price
      if (unit["Precio de Venta (PVP)"] && unit["Precio de Venta (PVP)"] > maxPrice) {
        return false;
      }
      return true;
    });
  }, [units, searchQuery, selectedTypology, selectedFloor, selectedStatus, maxPrice]);

  const handleRequestInfo = (unitRef: string, floor: string, rooms: number, price: number) => {
    const formattedPrice = formatPrice(price);
    const msg = `Hola, estoy interesado en obtener más información sobre la vivienda con Referencia ${unitRef} (${rooms} Dormitorio(s), Planta ${floor}, PVP ${formattedPrice}).`;
    
    // Dispatch custom event to autofill Contact form
    const event = new CustomEvent('autofillContactForm', { detail: { message: msg } });
    window.dispatchEvent(event);

    // Scroll to contact form
    const element = document.getElementById('contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Disponible':
        return (
          <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-3 py-1 text-xs font-semibold uppercase tracking-wider border border-green-200">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            Disponible
          </span>
        );
      case 'Reservado':
        return (
          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 px-3 py-1 text-xs font-semibold uppercase tracking-wider border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Reservado
          </span>
        );
      case 'Vendido':
        return (
          <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 px-3 py-1 text-xs font-semibold uppercase tracking-wider border border-red-200">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            Vendido
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 bg-gray-50 text-gray-700 px-3 py-1 text-xs font-semibold uppercase tracking-wider border border-gray-200">
            {status}
          </span>
        );
    }
  };

  return (
    <section id="promocion" className="py-24 bg-white px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center mb-16">
        <span className="text-gold font-heading text-sm font-semibold tracking-widest uppercase block mb-3">
          Buscador de viviendas
        </span>
        <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
          DISPONIBILIDAD Y PLANOS
        </h2>
        <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
      </div>

      {/* Interactive Filter Panel */}
      <div className="bg-gray-50 border border-gray-200 p-8 mb-12 rounded-sm shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          {/* Reference Search */}
          <div className="space-y-2">
            <label className="text-dark font-semibold text-xs uppercase tracking-wider block">Buscar Referencia</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Ej. VIV. 8" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-300 px-4 py-3 pl-10 text-dark text-sm rounded-sm focus:outline-none focus:border-gold"
              />
              <Search className="absolute left-3.5 top-3.5 text-gray-400" size={16} />
            </div>
          </div>

          {/* Typology Filter */}
          <div className="space-y-2">
            <label className="text-dark font-semibold text-xs uppercase tracking-wider block">Tipología</label>
            <select
              value={selectedTypology}
              onChange={(e) => setSelectedTypology(e.target.value)}
              className="w-full bg-white border border-gray-300 px-4 py-3 text-dark text-sm rounded-sm focus:outline-none focus:border-gold cursor-pointer"
            >
              <option value="all">Todas las tipologías</option>
              {typologies.map((t) => (
                <option key={t.id} value={t.Nombre}>{t.Nombre}</option>
              ))}
            </select>
          </div>

          {/* Floor Filter */}
          <div className="space-y-2">
            <label className="text-dark font-semibold text-xs uppercase tracking-wider block">Planta</label>
            <select
              value={selectedFloor}
              onChange={(e) => setSelectedFloor(e.target.value)}
              className="w-full bg-white border border-gray-300 px-4 py-3 text-dark text-sm rounded-sm focus:outline-none focus:border-gold cursor-pointer"
            >
              <option value="all">Todas las plantas</option>
              {floors.filter(f => f !== 'all').map((floor) => (
                <option key={floor} value={floor}>{floor}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="space-y-2">
            <label className="text-dark font-semibold text-xs uppercase tracking-wider block">Estado</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-white border border-gray-300 px-4 py-3 text-dark text-sm rounded-sm focus:outline-none focus:border-gold cursor-pointer"
            >
              <option value="all">Cualquier estado</option>
              <option value="Disponible">Disponible</option>
              <option value="Reservado">Reservado</option>
              <option value="Vendido">Vendido</option>
            </select>
          </div>
        </div>

        {/* Price Slider */}
        {priceRange.max > priceRange.min && (
          <div className="mt-8 border-t border-gray-200 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 md:w-1/2">
              <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-dark">
                <span>Precio Máximo</span>
                <span className="text-gold font-bold text-sm">{formatPrice(maxPrice)}</span>
              </div>
              <input 
                type="range" 
                min={priceRange.min} 
                max={priceRange.max} 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-gold h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-light">
                <span>Min: {formatPrice(priceRange.min)}</span>
                <span>Max: {formatPrice(priceRange.max)}</span>
              </div>
            </div>
            <div className="text-right text-gray-500 font-light text-sm md:w-1/2 flex items-center md:justify-end gap-2">
              <Filter size={16} className="text-gold" />
              <span>Mostrando <strong>{filteredUnits.length}</strong> de <strong>{units.length}</strong> viviendas</span>
            </div>
          </div>
        )}
      </div>

      {/* Property Results List */}
      {filteredUnits.length === 0 ? (
        <div className="border-2 border-dashed border-gray-200 p-16 text-center rounded-sm">
          <AlertCircle size={48} className="text-gray-400 mx-auto mb-4 animate-pulse" />
          <h3 className="font-heading text-lg font-bold text-dark uppercase mb-2">No se encontraron viviendas</h3>
          <p className="text-gray-500 font-light max-w-md mx-auto">
            Ninguna vivienda coincide con los filtros aplicados. Intenta restablecer el rango de precios o seleccionar otras tipologías.
          </p>
          <button
            onClick={() => {
              setSelectedTypology('all');
              setSelectedFloor('all');
              setSelectedStatus('all');
              setSearchQuery('');
              setMaxPrice(priceRange.max);
            }}
            className="mt-6 bg-gold hover:bg-gold/90 text-white font-medium text-xs tracking-widest uppercase px-6 py-3 transition-colors rounded-sm"
          >
            Restablecer Filtros
          </button>
        </div>
      ) : (
        <div className="w-full overflow-x-auto shadow-sm border border-gray-200 rounded-sm">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-dark text-white font-heading text-xs font-semibold tracking-widest uppercase border-b border-gray-200">
                <th className="py-5 px-6">Referencia</th>
                <th className="py-5 px-4">Tipología</th>
                <th className="py-5 px-4 text-center">Planta</th>
                <th className="py-5 px-4 text-center">Dormitorios</th>
                <th className="py-5 px-4 text-center">m² Const.</th>
                <th className="py-5 px-4 text-center">m² Terraza</th>
                <th className="py-5 px-4 text-right">Precio (PVP)</th>
                <th className="py-5 px-6 text-center">Estado</th>
                <th className="py-5 px-6 text-center">Acción</th>
              </tr>
            </thead>
            <tbody>
              {filteredUnits.map((unit) => {
                const doc = unit.Documentación && unit.Documentación.length > 0 ? unit.Documentación[0] : null;

                return (
                  <tr 
                    key={unit.id} 
                    className="border-b border-gray-100 hover:bg-gray-50/70 transition-colors font-light text-sm text-gray-700"
                  >
                    {/* Reference */}
                    <td className="py-4.5 px-6 font-semibold text-dark">
                      {unit.Referencia}
                    </td>
                    
                    {/* Typology */}
                    <td className="py-4.5 px-4">
                      {unit.typologyName}
                    </td>
                    
                    {/* Planta */}
                    <td className="py-4.5 px-4 text-center font-medium">
                      {unit.Planta}
                    </td>
                    
                    {/* Rooms */}
                    <td className="py-4.5 px-4 text-center">
                      {unit.Habitaciones}
                    </td>
                    
                    {/* Built m2 */}
                    <td className="py-4.5 px-4 text-center">
                      {unit["m² Construidos"]} m²
                    </td>
                    
                    {/* Terrace m2 */}
                    <td className="py-4.5 px-4 text-center">
                      {unit["m² Terraza"] ? `${unit["m² Terraza"]} m²` : '-'}
                    </td>
                    
                    {/* PVP Price */}
                    <td className="py-4.5 px-4 text-right font-semibold text-dark">
                      {unit["Precio de Venta (PVP)"] ? formatPrice(unit["Precio de Venta (PVP)"]) : 'Consultar'}
                    </td>
                    
                    {/* Status badge */}
                    <td className="py-4.5 px-6 text-center">
                      {getStatusBadge(unit.Estado)}
                    </td>
                    
                    {/* Action buttons */}
                    <td className="py-4.5 px-6 text-center">
                      <div className="flex items-center justify-center gap-3">
                        {unit.Estado === 'Disponible' ? (
                          <button
                            onClick={() => handleRequestInfo(unit.Referencia, unit.Planta, unit.Habitaciones, unit["Precio de Venta (PVP)"])}
                            className="bg-gold hover:bg-gold/90 text-white font-semibold text-xs tracking-wider uppercase py-2 px-4 rounded-sm transition-all duration-300 hover:scale-105 cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <span>Solicitar</span>
                            <ArrowRight size={12} />
                          </button>
                        ) : (
                          <button
                            disabled
                            className="bg-gray-100 text-gray-400 border border-gray-200 font-semibold text-xs tracking-wider uppercase py-2 px-4 rounded-sm cursor-not-allowed"
                          >
                            No disponible
                          </button>
                        )}

                        {/* Brochure Download */}
                        {doc && (
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-gray-300 hover:border-gold hover:text-gold text-gray-500 p-2 rounded-sm transition-colors cursor-pointer"
                            title="Descargar Plano/Ficha Técnica"
                          >
                            <Download size={14} />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
