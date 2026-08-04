import React, { useState } from 'react';
import { useBaserow } from '../context/BaserowContext';
import { getIcon } from '../lib/icons';
import SmartImage from './SmartImage';
import { localImg, PLACEHOLDER } from '../lib/images';

/* -------------------------------------------------------------------------- */
/* Fallbacks — used only when Baserow has no data for this block.              */
/* Content is managed from Baserow: materials = IMAGENES rows in the           */
/* "materiales" section (Nombre = title, Texto Alt = description, Imagen);      */
/* qualities = DESTACADOS rows with Grupo = "qualities".                        */
/* -------------------------------------------------------------------------- */

const FALLBACK_MATERIALS = [
  { title: 'Bitumen Roof', desc: 'Durable, weather-resistant shingle roofing engineered for the tropical climate.', file: 'material-roof.jpg', ph: PLACEHOLDER.matRoof },
  { title: 'Solid Teak Wood', desc: 'Premium Indonesian teak for warm, long-lasting joinery and detailing.', file: 'material-wood.jpg', ph: PLACEHOLDER.matWood },
  { title: 'Plastered Exterior Walls', desc: 'Hand-finished textured plaster for a refined, organic façade.', file: 'material-plaster.jpg', ph: PLACEHOLDER.matPlaster },
  { title: 'Palimanan Stone', desc: 'Natural Balinese limestone cladding with timeless character.', file: 'material-stone.jpg', ph: PLACEHOLDER.matStone },
];

const FALLBACK_QUALITIES = [
  { icono: 'sparkles', titulo: 'Modern Tropical Design', texto: 'Architect-designed villas blending clean lines with Bali’s natural warmth.' },
  { icono: 'sofa', titulo: 'Fully Furnished', texto: 'Turn-key interiors curated down to the last detail — ready to live or rent.' },
  { icono: 'utensils', titulo: 'Kitchen Appliances', texto: 'Complete high-end appliance package installed in every villa.' },
  { icono: 'waves', titulo: 'Private Swimming Pool', texto: 'A private pool for each residence, the centrepiece of tropical living.' },
  { icono: 'fish', titulo: 'Aquarium-Style Pool Window', texto: 'A signature glass pool window bringing light and drama to the lounge.' },
  { icono: 'armchair', titulo: 'Sunken Lounge', texto: 'An intimate sunken lounge crafted for relaxed indoor–outdoor living.' },
  { icono: 'car', titulo: 'Private Parking', texto: 'Dedicated on-site parking for owners and guests.' },
  { icono: 'shield-check', titulo: 'Full Villa Management', texto: 'End-to-end management and rental operations handled for you.' },
];

// Best-effort local file guess when a material has no Baserow image yet.
const localFileFor = (title: string) =>
  `material-${title.toLowerCase().split(/\s+/)[0].replace(/[^a-z0-9]/g, '')}.jpg`;

type Tab = 'materials' | 'qualities';

export default function MaterialsQualities() {
  const { sections, destacados } = useBaserow();
  const [tab, setTab] = useState<Tab>('materials');

  const section = sections?.materiales;

  // Materials: prefer Baserow section images, else fallback list.
  const materials = (section?.images && section.images.length > 0)
    ? section.images.map((img) => ({
        title: img.title || img.alt,
        desc: img.alt,
        sources: [img.url, localImg(localFileFor(img.title || img.alt || 'material')), PLACEHOLDER.matStone],
      }))
    : FALLBACK_MATERIALS.map((m) => ({
        title: m.title,
        desc: m.desc,
        sources: [localImg(m.file), m.ph],
      }));

  // Qualities: prefer Baserow DESTACADOS (grupo "qualities"), else fallback.
  const qualities = (destacados?.qualities && destacados.qualities.length > 0)
    ? destacados.qualities
    : FALLBACK_QUALITIES;

  const tagline = section?.tagline || 'Quality';
  const title = section?.title || 'Materials & Qualities';

  return (
    <section id="materiales" className="py-20 md:py-28 bg-light scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-10 md:mb-14">
          <h3 className="text-gold font-heading text-lg md:text-xl font-light tracking-widest uppercase mb-2">
            {tagline}
          </h3>
          <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight leading-none">
            {title}
          </h2>
          <div className="w-24 h-1 bg-gold mt-6" />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 md:gap-4 mb-12 border-b border-dark/10">
          {([
            ['materials', 'Materials'],
            ['qualities', 'Qualities'],
          ] as [Tab, string][]).map(([value, label]) => (
            <button
              key={value}
              onClick={() => setTab(value)}
              className={`relative px-4 md:px-6 py-3 font-heading text-sm md:text-base font-semibold uppercase tracking-widest transition-colors ${
                tab === value ? 'text-dark' : 'text-dark/40 hover:text-dark/70'
              }`}
            >
              {label}
              {tab === value && <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold" />}
            </button>
          ))}
        </div>

        {/* Materials tab */}
        {tab === 'materials' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {materials.map((m) => (
              <div key={m.title} className="group flex flex-col">
                <div className="relative w-full aspect-square overflow-hidden rounded-sm shadow-md mb-4">
                  <SmartImage
                    sources={m.sources}
                    alt={m.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h4 className="text-dark font-heading font-bold text-base md:text-lg uppercase tracking-wide leading-tight">
                  {m.title}
                </h4>
                <p className="text-gray-500 font-light text-sm mt-2 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Qualities tab */}
        {tab === 'qualities' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {qualities.map((q) => {
              const Icon = getIcon(q.icono);
              return (
                <div
                  key={q.titulo}
                  className="bg-white border border-dark/5 p-6 rounded-sm hover:shadow-xl transition-shadow duration-500 flex flex-col"
                >
                  <div className="p-3 bg-gold/10 text-gold rounded-sm w-fit mb-4">
                    <Icon size={26} />
                  </div>
                  <h4 className="text-dark font-heading font-bold text-base uppercase tracking-wide mb-2 leading-tight">
                    {q.titulo}
                  </h4>
                  <p className="text-gray-500 font-light text-sm leading-relaxed">{q.texto}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
