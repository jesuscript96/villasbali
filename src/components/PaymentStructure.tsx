import React, { useMemo } from 'react';
import { Key } from 'lucide-react';
import { useAirtable } from '../context/AirtableContext';

export default function PaymentStructure() {
  const { sections, config } = useAirtable();

  // Find all payment steps from the dynamic sections
  const paymentSteps = useMemo(() => {
    return Object.keys(sections)
      .filter(key => key.startsWith('payment_'))
      .map(key => ({
        key,
        ...sections[key]
      }))
      // Sort alphabetically by key (e.g., payment_1, payment_2)
      .sort((a, b) => a.key.localeCompare(b.key));
  }, [sections]);

  // Retrieve ownership details section
  const ownershipSection = sections?.ownership;
  const ownershipText = ownershipSection?.title || "Leasehold 25 years + 25 years extension at market rate";

  const isSpain = config.Localización?.toLowerCase().includes('valencia') || 
                  config.Localización?.toLowerCase().includes('moncada');

  // If no payment steps are configured, don't show the component
  if (paymentSteps.length === 0) {
    return null;
  }

  return (
    <section id="pagos" className="py-24 px-6 md:px-12 max-w-4xl mx-auto scroll-mt-20">
      <div className="border border-gold/30 p-8 md:p-16 rounded-sm shadow-sm bg-gray-50/20">
        <h2 className="text-dark font-heading text-4xl font-bold uppercase tracking-tight mb-12 text-center md:text-left">
          {isSpain ? "ESTRUCTURA DE" : "PAYMENT"}<br/>
          <span className="text-gold">{isSpain ? "PAGOS" : "STRUCTURE"}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {paymentSteps.map((step, index) => (
            <div key={step.key} className="flex items-center gap-6 border border-gold/20 bg-white p-4.5 rounded-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0 bg-gold/5 text-gold rounded-sm">
                <span className="font-heading font-bold">{step.title || (index + 1)}</span>
              </div>
              <span className="text-gray-600 font-light text-base md:text-lg">{step.subtitle}</span>
            </div>
          ))}
        </div>

        <h2 className="text-dark font-heading text-4xl font-bold uppercase tracking-tight mb-8 text-center md:text-left">
          {isSpain ? "PROPIEDAD" : "OWNERSHIP"}
        </h2>

        <div className="flex items-center gap-6 border border-gold/30 bg-white p-6 rounded-sm shadow-sm">
          <div className="w-12 h-12 border border-gold/30 flex items-center justify-center flex-shrink-0 text-gold bg-gold/5 rounded-sm">
            <Key size={24} />
          </div>
          <span className="text-gray-700 font-medium text-base md:text-lg leading-relaxed">
            {ownershipText}
          </span>
        </div>
      </div>
    </section>
  );
}
