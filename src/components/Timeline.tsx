import React, { useMemo } from 'react';
import { useAirtable } from '../context/AirtableContext';

export default function Timeline() {
  const { sections, config } = useAirtable();

  // Find all timeline steps from the dynamic sections
  const timelineSteps = useMemo(() => {
    const steps = Object.keys(sections)
      .filter(key => key.startsWith('timeline_'))
      .map(key => ({
        key,
        ...sections[key]
      }))
      // Sort alphabetically by key (e.g., timeline_1, timeline_2)
      .sort((a, b) => a.key.localeCompare(b.key));
    
    return steps;
  }, [sections]);

  const isSpain = config.Localización?.toLowerCase().includes('valencia') || 
                  config.Localización?.toLowerCase().includes('moncada');

  // If there are no timeline steps in the database, don't display the section
  if (timelineSteps.length === 0) {
    return null;
  }

  return (
    <section id="timeline" className="py-24 px-6 md:px-12 max-w-4xl mx-auto scroll-mt-20">
      <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight mb-24 text-center md:text-left">
        {isSpain ? "PROCESO DE" : "DEVELOPMENT"}<br/>
        <span className="text-gold">{isSpain ? "DESARROLLO" : "TIMELINE"}</span>
      </h2>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-gray-200"></div>
        <div className="absolute left-1/2 transform -translate-x-1/2 h-2/3 w-[2px] bg-gold top-0"></div>

        {timelineSteps.map((step, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={step.key} className="relative flex items-center justify-between mb-24 last:mb-0">
              {/* Left Side Content */}
              <div className={`w-1/2 pr-12 text-right ${isEven ? 'block' : 'hidden md:block opacity-0'}`}>
                {isEven && (
                  <>
                    <h3 className="text-dark font-heading text-lg md:text-xl font-bold uppercase mb-2 leading-tight">
                      {step.title}<br/>
                      <span className="text-gold font-semibold text-base">{step.subtitle}</span>
                    </h3>
                    <p className="text-gray-500 font-light text-sm md:text-base leading-relaxed">
                      {step.p1}
                    </p>
                  </>
                )}
              </div>

              {/* Step Number Badge */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white border border-gray-300 flex items-center justify-center z-10 rounded-sm shadow-md">
                <span className="font-heading font-bold text-2xl text-dark">{index + 1}</span>
              </div>

              {/* Right Side Content */}
              <div className={`w-1/2 pl-12 text-left ${!isEven ? 'block' : 'hidden md:block opacity-0'}`}>
                {!isEven && (
                  <>
                    <h3 className="text-dark font-heading text-lg md:text-xl font-bold uppercase mb-2 leading-tight">
                      {step.title}<br/>
                      <span className="text-gold font-semibold text-base">{step.subtitle}</span>
                    </h3>
                    <p className="text-gray-500 font-light text-sm md:text-base leading-relaxed">
                      {step.p1}
                    </p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
