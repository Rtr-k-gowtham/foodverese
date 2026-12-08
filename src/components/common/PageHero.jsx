import React from 'react';
import Container from './Container';
import Breadcrumb from './Breadcrumb';

/**
 * Consistent editorial page header aligned with the index-3.php color theme.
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
      className={`border-b border-[#efefef] py-12 sm:py-14 lg:py-16 ${
        dark ? 'bg-[#27272f] text-white' : 'bg-[#f1f2f6] text-[#27272f]'
      }`}
    >
      <Container>
        {breadcrumbs.length > 0 && !dark && <Breadcrumb items={breadcrumbs} />}
        <div className="max-w-3xl">
          {label && (
            <p
              className={`font-cursive mb-2 text-[20px] font-normal tracking-[1.5px] capitalize ${
                dark ? 'text-[#beb996]' : 'text-[#de9190]'
              }`}
            >
              {label.toLowerCase()}
            </p>
          )}
          <h1
            className={`text-3xl font-semibold leading-[1.2] tracking-[-0.02em] sm:text-4xl lg:text-[42px] ${
              dark ? 'text-white' : 'text-[#27272f]'
            }`}
          >
            {title}
          </h1>
          {description && (
            <p
              className={`mt-4 text-[15px] leading-[1.7] sm:text-[16px] ${
                dark ? 'text-white/85' : 'text-[#5e5e5e]'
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
