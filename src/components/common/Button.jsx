import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable corporate button supporting primary, secondary, outline, and light variants.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  className = '',
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 rounded-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#741B20] focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap';

  const variants = {
    primary: 'bg-[#741B20] text-white hover:bg-[#5B1418]',
    secondary: 'bg-[#38651C] text-white hover:bg-[#2C5015]',
    accent: 'bg-[#B69A63] text-[#292725] hover:bg-[#A68952]',
    outline:
      'border border-[#741B20] text-[#741B20] bg-transparent hover:bg-[#741B20] hover:text-white',
    outlineDark:
      'border border-[#292725]/25 text-[#292725] bg-transparent hover:border-[#741B20] hover:text-[#741B20]',
    light: 'bg-white text-[#741B20] hover:bg-[#F7F5F0]',
    outlineLight:
      'border border-white/40 text-white bg-transparent hover:bg-white hover:text-[#741B20]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-[13px]',
    md: 'px-5 py-2.5 text-[13.5px]',
    lg: 'px-6 py-3 text-[14px]',
  };

  const classes = `${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
