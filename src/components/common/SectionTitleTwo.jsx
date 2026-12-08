import React from 'react';

/**
 * Editorial section header matching index-3.php .sec-title-two:
 * #de9190 Niconne eyebrow, uppercase #27272f title, and #acacac double-dashed separator.
 */
export default function SectionTitleTwo({ eyebrow, title, centered = false, className = '' }) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <p className="font-cursive text-[18px] font-normal leading-none tracking-[2px] text-[#de9190] capitalize">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2.5 text-[22px] font-semibold uppercase leading-[1.3] text-[#27272f] sm:text-[24px]">
        {title}
      </h2>
      <div className={`fv-double-separator mt-3.5 ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
}
