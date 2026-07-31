import React, { useState } from 'react';
import { Sparkles, Sofa, Utensils, Waves, ShieldCheck, Car, Fish, Armchair } from 'lucide-react';
import SmartImage from './SmartImage';
import { localImg, PLACEHOLDER } from '../lib/images';

const MATERIALS = [
  {
    name: 'Bitumen Roof',
    desc: 'Durable, weather-resistant shingle roofing engineered for the tropical climate.',
    file: 'material-roof.jpg',
    ph: PLACEHOLDER.matRoof,
  },
  {
    name: 'Solid Teak Wood',
    desc: 'Premium Indonesian teak for warm, long-lasting joinery and detailing.',
    file: 'material-wood.jpg',
    ph: PLACEHOLDER.matWood,
  },
  {
    name: 'Plastered Exterior Walls',
    desc: 'Hand-finished textured plaster for a refined, organic façade.',
    file: 'material-plaster.jpg',
    ph: PLACEHOLDER.matPlaster,
  },
  {
    name: 'Palimanan Stone',
    desc: 'Natural Balinese limestone cladding with timeless character.',
    file: 'material-stone.jpg',
    ph: PLACEHOLDER.matStone,
  },
];

const QUALITIES = [
  { icon: Sparkles, title: 'Modern Tropical Design', desc: 'Architect-designed villas blending clean lines with Bali’s natural warmth.' },
  { icon: Sofa, title: 'Fully Furnished', desc: 'Turn-key interiors curated down to the last detail — ready to live or rent.' },
  { icon: Utensils, title: 'Kitchen Appliances', desc: 'Complete high-end appliance package installed in every villa.' },
  { icon: Waves, title: 'Private Swimming Pool', desc: 'A private pool for each residence, the centrepiece of tropical living.' },
  { icon: Fish, title: 'Aquarium-Style Pool Window', desc: 'A signature glass pool window bringing light and drama to the lounge.' },
  { icon: Armchair, title: 'Sunken Lounge', desc: 'An intimate sunken lounge crafted for relaxed indoor–outdoor living.' },
  { icon: Car, title: 'Private Parking', desc: 'Dedicated on-site parking for owners and guests.' },
  { icon: ShieldCheck, title: 'Full Villa Management', desc: 'End-to-end management and rental operations handled for you.' },
];

type Tab = 'materials' | 'qualities';

export default function MaterialsQualities() {
  const [tab, setTab] = useState<Tab>('materials');

  return (
    <section id="materiales" className="py-20 md:py-28 bg-light scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-10 md:mb-14">
          <h3 className="text-gold font-heading text-lg md:text-xl font-light tracking-widest uppercase mb-2">
            Quality
          </h3>
          <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight leading-none">
            Materials &amp; Qualities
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
            {MATERIALS.map((m) => (
              <div key={m.name} className="group flex flex-col">
                <div className="relative w-full aspect-square overflow-hidden rounded-sm shadow-md mb-4">
                  <SmartImage
                    sources={[localImg(m.file), m.ph]}
                    alt={m.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h4 className="text-dark font-heading font-bold text-base md:text-lg uppercase tracking-wide leading-tight">
                  {m.name}
                </h4>
                <p className="text-gray-500 font-light text-sm mt-2 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Qualities tab */}
        {tab === 'qualities' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {QUALITIES.map((q) => {
              const Icon = q.icon;
              return (
                <div
                  key={q.title}
                  className="bg-white border border-dark/5 p-6 rounded-sm hover:shadow-xl transition-shadow duration-500 flex flex-col"
                >
                  <div className="p-3 bg-gold/10 text-gold rounded-sm w-fit mb-4">
                    <Icon size={26} />
                  </div>
                  <h4 className="text-dark font-heading font-bold text-base uppercase tracking-wide mb-2 leading-tight">
                    {q.title}
                  </h4>
                  <p className="text-gray-500 font-light text-sm leading-relaxed">{q.desc}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
