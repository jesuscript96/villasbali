import React from 'react';
import { Grid2x2, LayoutGrid } from 'lucide-react';
import { useBaserow } from '../context/BaserowContext';
import SmartImage from './SmartImage';
import { localImg, PLACEHOLDER } from '../lib/images';
import type { NumerosRoiFields } from '../services/baserowService';

/* -------------------------------------------------------------------------- */
/* Content is managed from Baserow:                                            */
/*   - villa card + investment headline -> NUMEROS_VILLA (single row)          */
/*   - ROI matrix                       -> NUMEROS_ROI (one row per scenario)  */
/* The constants below are only fallbacks used when those tables are empty.    */
/* -------------------------------------------------------------------------- */

const FALLBACK_VILLA = {
  bedrooms: '2 BEDROOM',
  price: 'USD $199,000',
  features: [
    'Modern tropical design',
    'Fully furnished',
    'Kitchen appliances',
    'Private swimming pool',
    'Full villa management',
    'Private parking',
    'Aquarium-style pool window',
    'Sunken lounge',
    '25-year land lease + 25-year optional extension',
  ],
  landSize: '100m²',
  buildSize: '112m²',
};

const FALLBACK_ROI = {
  typology: '1 BEDROOM',
  investment: '$159,000',
  valueIncrease: '20–30%',
  passiveIncome: '$976,404',
  note1: '*Calculations include all recurring expenses (staff, maintenance, etc.) and OTA fees (Airbnb, etc.). Excludes management fees and any applicable taxes.',
  note2: '**Estimated passive income is based on 85% average occupancy, with 3% annual rental growth and 2.5% increase in operating costs.',
  columns: ['75% (Low)', '85% (Mid)', '95% (High)'],
  rows: [
    { label: 'Nightly Rate', values: ['$125 (USD)', '$125 (USD)', '$125 (USD)'] },
    { label: 'Monthly Revenue', values: ['$2,852', '$3,232', '$3,612'] },
    { label: 'Monthly Expenses*', values: ['$980', '$1,035', '$1,095'] },
    { label: 'Monthly Profits', values: ['$1,872', '$2,197', '$2,517'] },
    { label: 'Annual Profits', values: ['$22,459', '$26,361', '$30,204'], strong: true },
    { label: 'Annual ROI', values: ['14%', '17%', '19%'] },
  ] as Array<{ label: string; values: string[]; strong?: boolean }>,
};

// Metric label (UI) -> field key in the NUMEROS_ROI table.
const ROI_METRICS: Array<{ label: string; field: keyof NumerosRoiFields; strong?: boolean }> = [
  { label: 'Nightly Rate', field: 'Nightly Rate' },
  { label: 'Monthly Revenue', field: 'Monthly Revenue' },
  { label: 'Monthly Expenses*', field: 'Monthly Expenses' },
  { label: 'Monthly Profits', field: 'Monthly Profits' },
  { label: 'Annual Profits', field: 'Annual Profits', strong: true },
  { label: 'Annual ROI', field: 'Annual ROI' },
];

export default function Numbers() {
  const { numeros, roi } = useBaserow();

  const tagline = numeros?.['Etiqueta Superior'] || 'The Investment';
  const heading = numeros?.['Título'] || 'The Numbers';

  // Features can be separated by newlines (natural in a long-text field), or by
  // ";" / "||" (handy when the value was pasted on a single line).
  const villaFeatures = (numeros?.['Villa Features'] || '')
    .split(/\r?\n|\|\||;/)
    .map((f) => f.trim())
    .filter(Boolean);

  const villa = {
    bedrooms: numeros?.['Villa Título'] || FALLBACK_VILLA.bedrooms,
    price: numeros?.['Villa Precio'] || FALLBACK_VILLA.price,
    features: villaFeatures.length > 0 ? villaFeatures : FALLBACK_VILLA.features,
    landSize: numeros?.['Villa Land Size'] || FALLBACK_VILLA.landSize,
    buildSize: numeros?.['Villa Build Size'] || FALLBACK_VILLA.buildSize,
  };

  const roiHead = {
    typology: numeros?.['ROI Tipología'] || FALLBACK_ROI.typology,
    investment: numeros?.['ROI Inversión'] || FALLBACK_ROI.investment,
    valueIncrease: numeros?.['ROI Incremento Valor'] || FALLBACK_ROI.valueIncrease,
    passiveIncome: numeros?.['ROI Ingreso Pasivo'] || FALLBACK_ROI.passiveIncome,
    note1: numeros?.['ROI Nota 1'] || FALLBACK_ROI.note1,
    note2: numeros?.['ROI Nota 2'] || FALLBACK_ROI.note2,
  };

  // ROI matrix: columns = scenarios (from Baserow rows), rows = metrics.
  const useRoi = roi && roi.length > 0;
  const columns = useRoi ? roi.map((r) => r.Escenario) : FALLBACK_ROI.columns;
  const rows = useRoi
    ? ROI_METRICS.map((m) => ({
        label: m.label,
        strong: m.strong,
        values: roi.map((r) => (r[m.field] as string) || '—'),
      }))
    : FALLBACK_ROI.rows;

  const villaImageSources = [numeros?.Imagen?.[0]?.url, localImg('villa-2br.jpg'), PLACEHOLDER.villa];

  return (
    <section id="numbers" className="py-20 md:py-28 bg-light scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-14 md:mb-20">
          <h3 className="text-gold font-heading text-lg md:text-xl font-light tracking-widest uppercase mb-2">
            {tagline}
          </h3>
          <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight leading-none">
            {heading}
          </h2>
          <div className="w-24 h-1 bg-gold mt-6" />
        </div>

        {/* ---- Subsection 1: Villa card ---- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white shadow-xl rounded-sm overflow-hidden mb-20 md:mb-28">
          <div className="relative min-h-[320px] lg:min-h-[560px]">
            <SmartImage
              sources={villaImageSources}
              alt={`${villa.bedrooms} villa`}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="flex items-end gap-4 flex-wrap mb-1">
              <h3 className="text-dark font-heading text-4xl md:text-6xl font-bold uppercase tracking-tight leading-none">
                {villa.bedrooms}
              </h3>
            </div>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-gray-400 font-heading text-xl md:text-2xl uppercase tracking-widest">Villa</span>
              <span className="h-px w-8 bg-gray-300" />
              <span className="text-dark font-heading text-xl md:text-2xl font-bold">{villa.price}</span>
            </div>

            <h4 className="text-dark font-heading text-sm font-bold uppercase tracking-widest mb-4">
              Feature &amp; Inclusions
            </h4>
            <div className="flex flex-wrap gap-2.5 mb-10">
              {villa.features.map((f) => (
                <span
                  key={f}
                  className="border border-gray-300 text-gray-700 text-xs md:text-sm font-light rounded-full px-4 py-2"
                >
                  {f}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-10">
              <div className="flex items-center gap-3">
                <Grid2x2 className="text-gold" size={30} />
                <div>
                  <p className="text-dark font-heading font-bold text-lg leading-none">{villa.landSize}</p>
                  <p className="text-gray-500 text-xs uppercase tracking-wide mt-1">Land Size*</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <LayoutGrid className="text-gold" size={30} />
                <div>
                  <p className="text-dark font-heading font-bold text-lg leading-none">{villa.buildSize}</p>
                  <p className="text-gray-500 text-xs uppercase tracking-wide mt-1">Build Size*</p>
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-xs mt-4">*Approximate sizing</p>
          </div>
        </div>

        {/* ---- Subsection 2: Return on Investment ---- */}
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 items-start">
          {/* Left: title + investment */}
          <div>
            <h3 className="text-dark font-heading text-3xl md:text-4xl font-bold uppercase tracking-tight leading-tight mb-2">
              Return on<br />Investment
            </h3>
            <p className="text-gray-500 font-heading uppercase tracking-widest text-sm mb-8">{roiHead.typology}</p>

            <p className="text-gray-500 text-sm mb-1">Investment</p>
            <p className="text-gold font-heading text-4xl md:text-5xl font-bold mb-6">{roiHead.investment}</p>
            <p className="text-gray-600 font-semibold text-sm leading-relaxed">
              Estimated value increase at handover<br />
              (after construction + furnishing):{' '}
              <span className="text-dark">{roiHead.valueIncrease}</span>
            </p>
          </div>

          {/* Right: ROI table */}
          <div className="overflow-x-auto">
            <div className="min-w-[520px]">
              {/* Occupancy header */}
              <div className="grid grid-cols-[150px_1fr_1fr_1fr] gap-3 mb-3">
                <div className="bg-gold text-white font-heading font-bold text-sm rounded-full px-4 py-3 flex items-center">
                  Occupancy
                </div>
                {columns.map((c) => (
                  <div
                    key={c}
                    className="border border-gray-300 text-dark font-bold text-sm rounded-full px-4 py-3 text-center"
                  >
                    {c}
                  </div>
                ))}
              </div>

              {/* Rows */}
              {rows.map((row) => (
                <div key={row.label} className="grid grid-cols-[150px_1fr_1fr_1fr] gap-3 mb-3">
                  <div className="bg-gold/90 text-white font-heading font-semibold text-sm rounded-full px-4 py-3 flex items-center">
                    {row.label}
                  </div>
                  {row.values.map((v, i) => (
                    <div
                      key={i}
                      className={`border border-gray-200 rounded-full px-4 py-3 text-center text-sm ${
                        row.strong ? 'font-bold text-dark' : 'text-gray-600'
                      }`}
                    >
                      {v}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Passive income highlight */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-end gap-3 md:gap-6 mt-12 text-right">
          <span className="text-gray-600 font-semibold">
            Estimated passive income in <span className="text-dark">25 years**</span>
          </span>
          <span className="text-gold font-heading text-4xl md:text-5xl font-bold">{roiHead.passiveIncome}</span>
        </div>

        {/* Footnotes */}
        <div className="mt-10 space-y-1 text-gray-400 text-xs leading-relaxed">
          <p>{roiHead.note1}</p>
          <p>{roiHead.note2}</p>
        </div>
      </div>
    </section>
  );
}
