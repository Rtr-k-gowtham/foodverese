import React from 'react';
import Container from './Container';
import Breadcrumb from './Breadcrumb';

/**
 * Consistent editorial page header for all corporate subpages.
 */
export default function PageHero({
  label,
  title,
  description,
  breadcrumbs = [],
  children,
  dark = false,
}) {
  return (
    <section
      className={`border-b border-[#E5E0D8] py-12 sm:py-14 lg:py-16 ${
        dark ? 'bg-[#741B20] text-white' : 'bg-[#F7F5F0] text-[#292725]'
      }`}
    >
      <Container>
        {breadcrumbs.length > 0 && !dark && <Breadcrumb items={breadcrumbs} />}
        <div className="max-w-3xl">
          {label && (
            <p
              className={`mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                dark ? 'text-[#B69A63]' : 'text-[#741B20]'
              }`}
            >
              {label}
            </p>
          )}
          <h1
            className={`text-3xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-4xl lg:text-[42px] ${
              dark ? 'text-white' : 'text-[#292725]'
            }`}
          >
            {title}
          </h1>
          {description && (
            <p
              className={`mt-4 text-[15px] leading-[1.65] sm:text-[16px] ${
                dark ? 'text-white/85' : 'text-[#5C5752]'
              }`}
            >
              {description}
            </p>
          )}
        </div>
        {children && <div className="mt-7">{children}</div>}
      </Container>
    </section>
  );
}
