import React from 'react';

/**
 * Consistent max-width layout container aligned across all sections.
 */
export default function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}
