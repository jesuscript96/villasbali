import React, { useMemo } from 'react';
import { Check, Loader, Clock } from 'lucide-react';
import { useBaserow } from '../context/BaserowContext';

const MONTHS: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
  ene: 0, abr: 3, ago: 7, dic: 11, // common ES abbreviations
};

/** Parse a milestone month/year from a free-text subtitle like "AT JUL 2026". */
function parseMilestone(subtitle?: string): { ym: number } | null {
  if (!subtitle) return null;
  const m = subtitle.match(/([A-Za-zÁÉÍÓÚáéíóú]{3,})\s+(\d{4})/);
  if (!m) return null;
  const mon = MONTHS[m[1].slice(0, 3).toLowerCase()];
  if (mon === undefined) return null;
  return { ym: parseInt(m[2], 10) * 12 + mon };
}

type Status = 'completed' | 'current' | 'upcoming';

export default function Timeline() {
  const { sections, config } = useBaserow();

  const isSpain =
    config.Localización?.toLowerCase().includes('valencia') ||
    config.Localización?.toLowerCase().includes('moncada');

  const timelineSteps = useMemo(() => {
    const now = new Date();
    const nowYM = now.getFullYear() * 12 + now.getMonth();

    return Object.keys(sections)
      .filter((key) => key.startsWith('timeline_'))
      .sort((a, b) => a.localeCompare(b))
      .map((key) => {
        const section = sections[key];
        const parsed = parseMilestone(section.subtitle);
        let status: Status = 'upcoming';
        if (parsed) {
          if (parsed.ym < nowYM) status = 'completed';
          else if (parsed.ym === nowYM) status = 'current';
        }
        return { key, ...section, status };
      });
  }, [sections]);

  if (timelineSteps.length === 0) {
    return null;
  }

  const reachedCount = timelineSteps.filter((s) => s.status !== 'upcoming').length;
  const progressPct = (reachedCount / timelineSteps.length) * 100;

  const statusLabel = (status: Status) =>
    status === 'completed'
      ? isSpain ? 'Completado' : 'Completed'
      : status === 'current'
      ? isSpain ? 'En curso' : 'In progress'
      : isSpain ? 'Próximamente' : 'Upcoming';

  const renderContent = (step: (typeof timelineSteps)[number]) => (
    <>
      <span
        className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest mb-2 px-2.5 py-1 rounded-full ${
          step.status === 'completed'
            ? 'bg-gold/15 text-gold'
            : step.status === 'current'
            ? 'bg-gold text-white'
            : 'bg-gray-100 text-gray-400'
        }`}
      >
        {step.status === 'completed' && <Check size={12} />}
        {step.status === 'current' && <Loader size={12} className="animate-spin" />}
        {step.status === 'upcoming' && <Clock size={12} />}
        {statusLabel(step.status)}
      </span>
      <h3 className="text-dark font-heading text-lg md:text-xl font-bold uppercase mb-2 leading-tight">
        {step.title}<br />
        <span className="text-gold font-semibold text-base">{step.subtitle}</span>
      </h3>
      <p className="text-gray-500 font-light text-sm md:text-base leading-relaxed">
        {step.p1}
      </p>
    </>
  );

  return (
    <section id="timeline" className="py-24 px-6 md:px-12 max-w-4xl mx-auto scroll-mt-20">
      <h2 className="text-dark font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight mb-24 text-center md:text-left">
        {isSpain ? "PROCESO DE" : "DEVELOPMENT"}<br />
        <span className="text-gold">{isSpain ? "DESARROLLO" : "TIMELINE"}</span>
      </h2>

      <div className="relative">
        {/* Vertical Line (track + progress) */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[2px] bg-gray-200"></div>
        <div
          className="absolute left-1/2 transform -translate-x-1/2 w-[2px] bg-gold top-0 transition-all duration-700"
          style={{ height: `${progressPct}%` }}
        ></div>

        {timelineSteps.map((step, index) => {
          const isEven = index % 2 === 0;
          const badgeClasses =
            step.status === 'completed'
              ? 'bg-gold border-gold text-white'
              : step.status === 'current'
              ? 'bg-white border-gold text-gold ring-4 ring-gold/20'
              : 'bg-white border-gray-300 text-gray-400';

          return (
            <div key={step.key} className="relative flex items-center justify-between mb-24 last:mb-0">
              {/* Left Side Content */}
              <div className={`w-1/2 pr-12 text-right ${isEven ? 'block' : 'hidden md:block opacity-0'}`}>
                {isEven && renderContent(step)}
              </div>

              {/* Step Badge */}
              <div
                className={`absolute left-1/2 transform -translate-x-1/2 w-16 h-16 border flex items-center justify-center z-10 rounded-sm shadow-md transition-all ${badgeClasses}`}
              >
                {step.status === 'completed' ? (
                  <Check size={26} />
                ) : (
                  <span className="font-heading font-bold text-2xl">{index + 1}</span>
                )}
              </div>

              {/* Right Side Content */}
              <div className={`w-1/2 pl-12 text-left ${!isEven ? 'block' : 'hidden md:block opacity-0'}`}>
                {!isEven && renderContent(step)}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
