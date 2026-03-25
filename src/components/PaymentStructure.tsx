import React from 'react';
import { Key } from 'lucide-react';

export default function PaymentStructure() {
  const payments = [
    { step: "1", text: "40% deposit" },
    { step: "2", text: "20% at 25% progress" },
    { step: "3", text: "20% at 50% progress" },
    { step: "4", text: "10% at 75% progress" },
    { step: "5", text: "5% at 90% progress" },
    { step: "6", text: "5% at the completion of construction" },
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto">
      <div className="border border-gold/30 p-8 md:p-16">
        <h2 className="text-dark font-heading text-4xl font-bold uppercase tracking-tight mb-12">
          PAYMENT<br/>STRUCTURE
        </h2>

        <div className="space-y-4 mb-16">
          {payments.map((payment, index) => (
            <div key={index} className="flex items-center gap-6 border border-gold/30 p-4">
              <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                <span className="font-heading font-bold text-dark">{payment.step}</span>
              </div>
              <span className="text-gray-600 font-light text-lg">{payment.text}</span>
            </div>
          ))}
        </div>

        <h2 className="text-dark font-heading text-4xl font-bold uppercase tracking-tight mb-8">
          OWNERSHIP
        </h2>

        <div className="flex items-center gap-6 border border-gold/30 p-6">
          <div className="w-12 h-12 border border-gold/30 flex items-center justify-center flex-shrink-0 text-gold">
            <Key size={24} />
          </div>
          <span className="text-gray-600 font-light text-lg">
            Leasehold 25 years + 25 years extension at market rate
          </span>
        </div>
      </div>
    </section>
  );
}
