import React from 'react';

export default function Timeline() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto">
      <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight mb-24">
        DEVELOPMENT<br/>TIMELINE
      </h2>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-gray-200"></div>
        <div className="absolute left-1/2 transform -translate-x-1/2 h-1/2 w-[2px] bg-gold top-0"></div>

        {/* Step 1 */}
        <div className="relative flex items-center justify-between mb-24">
          <div className="w-1/2 pr-12 text-right">
            <h3 className="text-dark font-heading text-xl font-bold uppercase mb-2">
              CONSTRUCTION STARTED<br/>
              <span className="text-gold">AT APR 2025</span>
            </h3>
            <p className="text-gray-600 font-light">
              Building is underway. Early buyers benefit from pre-sale pricing and priority selection.
            </p>
          </div>
          <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white border border-gray-300 flex items-center justify-center z-10">
            <span className="font-heading font-bold text-2xl text-dark">1</span>
          </div>
          <div className="w-1/2 pl-12"></div>
        </div>

        {/* Step 2 */}
        <div className="relative flex items-center justify-between mb-24">
          <div className="w-1/2 pr-12"></div>
          <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white border border-gray-300 flex items-center justify-center z-10">
            <span className="font-heading font-bold text-2xl text-dark">2</span>
          </div>
          <div className="w-1/2 pl-12 text-left">
            <h3 className="text-dark font-heading text-xl font-bold uppercase mb-2">
              ESTIMATED COMPLETION<br/>
              <span className="text-gold">AT JUL 2026</span>
            </h3>
            <p className="text-gray-600 font-light">
              Construction will take approximately 15 months and finish in July 2026.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="relative flex items-center justify-between">
          <div className="w-1/2 pr-12 text-right">
            <h3 className="text-dark font-heading text-xl font-bold uppercase mb-2">
              HANDOVER &<br/>
              <span className="text-gold">OPERATIONS</span>
            </h3>
            <p className="text-gray-600 font-light">
              Villas are handed over to owners, ready for living or rental management.
            </p>
          </div>
          <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white border border-gray-300 flex items-center justify-center z-10">
            <span className="font-heading font-bold text-2xl text-dark">3</span>
          </div>
          <div className="w-1/2 pl-12"></div>
        </div>
      </div>
    </section>
  );
}
