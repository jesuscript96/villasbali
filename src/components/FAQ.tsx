import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is the payment structure?",
      answer: "We offer a flexible payment structure tied to construction milestones. Typically, this involves an initial deposit, followed by staged payments as the foundation, walls, and roof are completed, with the final payment due upon handover."
    },
    {
      question: "Can I customize the villa design?",
      answer: "While the core architectural design is fixed to maintain the aesthetic integrity of the development, we offer several customization options for interior finishes, fixtures, and furnishings to suit your personal style."
    },
    {
      question: "Is property management included?",
      answer: "Yes, we offer comprehensive, optional property management services. This includes marketing your villa for short-term rentals, handling guest communications, cleaning, maintenance, and providing you with regular financial reports."
    },
    {
      question: "What is the expected ROI for rentals?",
      answer: "Based on current market data in Uluwatu and the premium nature of our villas, we project a conservative ROI of 12-15% per annum. However, actual returns may vary depending on market conditions and your personal usage of the villa."
    },
    {
      question: "Are foreigners allowed to own property in Bali?",
      answer: "Foreigners can legally own property in Indonesia through a Leasehold agreement or through a foreign-owned company (PT PMA) under a Right to Build (Hak Guna Bangunan) title. We work with top legal firms to ensure your investment is secure."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading text-dark mb-4">FREQUENTLY ASKED QUESTIONS</h2>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-gray-200 bg-gray-50 overflow-hidden transition-all duration-300"
            >
              <button
                className="w-full px-6 py-6 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-heading text-lg text-dark">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-gold flex-shrink-0" size={24} />
                ) : (
                  <ChevronDown className="text-gray-400 flex-shrink-0" size={24} />
                )}
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed">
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
