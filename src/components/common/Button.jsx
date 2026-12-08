import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable theme button styled in the foodily/index-3.php palette (#de9190, #91ad41, #beb996).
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
    'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#de9190] focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap';

  const variants = {
    primary: 'bg-[#de9190] text-white hover:bg-[#91ad41]',
    secondary: 'bg-[#91ad41] text-white hover:bg-[#de9190]',
    accent: 'bg-[#beb996] text-[#27272f] hover:bg-[#de9190] hover:text-white',
    outline:
      'border border-[#de9190] text-[#de9190] bg-transparent hover:bg-[#de9190] hover:text-white',
    outlineDark:
      'border border-[#de9190] text-[#27272f] bg-transparent hover:bg-[#de9190] hover:text-white',
    light: 'bg-white text-[#de9190] hover:bg-[#f1f2f6]',
    outlineLight:
      'border border-white/50 text-white bg-transparent hover:bg-white hover:text-[#27272f]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-[13px]',
    md: 'px-6 py-2.5 text-[13.5px]',
    lg: 'px-7 py-3 text-[14px]',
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
