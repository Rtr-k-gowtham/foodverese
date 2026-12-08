import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Expandable technical specification panel for catalogue product entries.
 */
export default function ProductAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.title}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between py-2.5 text-left text-[13px] font-semibold text-[#292725] transition-colors hover:text-[#741B20] cursor-pointer"
              aria-expanded={isOpen}
            >
              <span>{item.title}</span>
              <ChevronDown
                className={`h-4 w-4 text-[#5C5752] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#741B20]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-3 text-[13px] leading-[1.6] text-[#5C5752]">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
