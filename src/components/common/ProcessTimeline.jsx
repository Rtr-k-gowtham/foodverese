import React from 'react';
import Reveal from './Reveal';

/**
 * Five-step horizontal manufacturing process timeline.
 */
export default function ProcessTimeline({ steps = [] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((item, idx) => (
        <Reveal key={item.step} delay={idx * 75}>
          <div className="relative flex h-full flex-col border border-[#E5E0D8] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#741B20]/40">
            <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3">
              <span className="text-[12px] font-bold tracking-[0.08em] text-[#741B20]">
                STEP {item.step}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#38651C]" />
            </div>
            <h3 className="mt-4 text-[15px] font-semibold text-[#292725]">
              {item.title}
            </h3>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#5C5752]">
              {item.description}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
