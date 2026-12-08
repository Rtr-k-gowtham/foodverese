import React from 'react';

/**
 * Corporate section heading with optional eyebrow label and supporting description.
 */
export default function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';
  const titleColor = light ? 'text-white' : 'text-[#292725]';
  const descColor = light ? 'text-white/80' : 'text-[#5C5752]';
  const labelColor = light ? 'text-[#B69A63]' : 'text-[#741B20]';

  return (
    <div className={`${alignment} ${className}`}>
      {label && (
        <p className={`font-cursive mb-1.5 text-[16px] font-medium leading-none tracking-[0.02em] capitalize ${labelColor}`}>
          {label.toLowerCase()}
        </p>
      )}
      <h2
        className={`text-2xl font-semibold leading-[1.2] tracking-[-0.015em] sm:text-3xl lg:text-[34px] ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3 text-[14.5px] leading-[1.65] sm:text-[15px] ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
