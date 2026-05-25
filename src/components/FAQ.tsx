import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useAirtable } from '../context/AirtableContext';

export default function FAQ() {
  const { sections, config } = useAirtable();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Find all FAQ sections and sort them by key
  const faqs = useMemo(() => {
    return Object.keys(sections)
      .filter(key => key.startsWith('faq_'))
      .map(key => ({
        key,
        question: sections[key].title,
        answer: sections[key].p1
      }))
      .sort((a, b) => a.key.localeCompare(b.key));
  }, [sections]);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const isSpain = config.Localización?.toLowerCase().includes('valencia') || 
                  config.Localización?.toLowerCase().includes('moncada');

  // If no FAQs are loaded from the database, do not show this section
  if (faqs.length === 0) {
    return null;
  }

  return (
    <section className="py-24 bg-white scroll-mt-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-gold font-heading text-sm font-semibold tracking-widest uppercase block mb-3">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-heading text-dark mb-4 uppercase">
            {isSpain ? "PREGUNTAS FRECUENTES" : "FREQUENTLY ASKED QUESTIONS"}
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={faq.key} 
              className="border border-gray-200 bg-gray-50/50 overflow-hidden transition-all duration-300 rounded-sm hover:border-gold/30 hover:bg-white"
            >
              <button
                className="w-full px-6 py-5.5 text-left flex justify-between items-center focus:outline-none cursor-pointer group"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-heading text-base md:text-lg font-bold text-dark group-hover:text-gold transition-colors">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-gold flex-shrink-0 ml-4" size={20} />
                ) : (
                  <ChevronDown className="text-gray-400 flex-shrink-0 ml-4" size={20} />
                )}
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed font-light text-sm md:text-base border-t border-gray-100 pt-4">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
