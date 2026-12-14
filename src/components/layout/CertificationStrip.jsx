import React from 'react';

const CERTIFICATION_LOGOS = [
  { id: 'fssai', src: '/logo/certifications/FASSAI.svg', alt: 'FSSAI Certified' },
  { id: 'fda', src: '/logo/certifications/FDA.svg', alt: 'FDA Registered' },
  { id: 'haccp', src: '/logo/certifications/HACCP.svg', alt: 'HACCP Certified' },
  { id: 'halal', src: '/logo/certifications/HALAL.svg', alt: 'Halal Certified' },
  { id: 'iso', src: '/logo/certifications/ISO.svg', alt: 'ISO Certified' },
];

const REPEATED_GROUP = [...CERTIFICATION_LOGOS, ...CERTIFICATION_LOGOS];

/**
 * Continuous horizontal marquee displaying food safety and quality certification logos
 * directly above the site-wide footer.
 */
export default function CertificationStrip() {
  return (
    <section
      aria-label="Certifications and quality standards"
      className="relative overflow-hidden border-t border-[#e5e0d8] bg-[#f7f7f7] py-6 sm:py-7"
    >
      <div className="mb-4 text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[2.4px] text-[#5e5e5e]">
          Certified Quality &amp; Global Compliance
        </span>
      </div>

      <div className="fv-marquee-wrapper relative overflow-hidden">
        {/* Soft edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#f7f7f7] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#f7f7f7] to-transparent sm:w-24"
        />

        <div className="fv-marquee-track">
          {[0, 1].map((halfIndex) => (
            <div
              key={halfIndex}
              aria-hidden={halfIndex === 1 ? 'true' : undefined}
              className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
            >
              {REPEATED_GROUP.map((logo, idx) => {
                const isDuplicateInFirstHalf = halfIndex === 0 && idx >= CERTIFICATION_LOGOS.length;
                return (
                  <div
                    key={`${halfIndex}-${logo.id}-${idx}`}
                    aria-hidden={isDuplicateInFirstHalf ? 'true' : undefined}
                    className="flex h-20 w-40 shrink-0 items-center justify-center rounded-[4px] border border-[#e8e5dc] bg-white px-4 py-2 shadow-2xs transition-transform duration-300 hover:scale-[1.03] sm:h-24 sm:w-48"
                  >
                    <img
                      src={logo.src}
                      alt={halfIndex === 0 && !isDuplicateInFirstHalf ? logo.alt : ''}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
