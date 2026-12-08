import React from 'react';

/**
 * Editorial section heading aligned with the index-3.php palette.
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
  const titleColor = light ? 'text-white' : 'text-[#27272f]';
  const descColor = light ? 'text-white/80' : 'text-[#5e5e5e]';
  const labelColor = light ? 'text-[#beb996]' : 'text-[#de9190]';

  return (
    <div className={`${alignment} ${className}`}>
      {label && (
        <p className={`font-cursive mb-1.5 text-[20px] font-normal leading-none tracking-[1.5px] capitalize ${labelColor}`}>
          {label.toLowerCase()}
        </p>
      )}
      <h2
        className={`text-2xl font-semibold leading-[1.25] tracking-[-0.015em] sm:text-3xl lg:text-[34px] ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3 text-[14.5px] leading-[1.7] sm:text-[15px] ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
