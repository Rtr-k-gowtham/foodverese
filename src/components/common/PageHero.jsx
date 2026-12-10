import React from 'react';
import { Link } from 'react-router-dom';
import Container from './Container';

/**
 * Unified #91ad41 torn-edge page header banner for all subpages (except Home).
 */
export default function PageHero({
  label,
  title,
  description,
  breadcrumbs = [],
  bottomFill = '#F7F5F0',
  children,
}) {
  return (
    <section className="relative overflow-hidden bg-[#91ad41] pt-16 pb-24 text-white sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
      <Container className="relative z-10 text-center">
        {label && (
          <p className="font-cursive mb-1.5 text-[18px] font-medium text-white/95">
            {label.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}
          </p>
        )}

        <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[44px]">
          {title}
        </h1>

        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[13.5px] text-white/90"
          >
            <Link to="/" className="transition-colors hover:text-white hover:underline">
              Home
            </Link>
            {breadcrumbs.map((item, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={item.label}>
                  <span>:</span>
                  {isLast || !item.to ? (
                    <span className="font-medium text-white">{item.label}</span>
                  ) : (
                    <Link to={item.to} className="transition-colors hover:text-white hover:underline">
                      {item.label}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        {description && (
          <p className="mx-auto mt-3.5 max-w-2xl text-[14.5px] leading-[1.65] text-white/90 sm:text-[15.5px]">
            {description}
          </p>
        )}

        {children && <div className="mt-6">{children}</div>}
      </Container>

      {/* Bottom Torn/Brush-Edge Transition */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 leading-none">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14 lg:h-16"
          aria-hidden="true"
        >
          <path
            d="M0,28 L35,38 L70,22 L105,42 L145,18 L185,40 L225,24 L270,45 L310,20 L355,38 L395,25 L440,46 L485,18 L525,40 L570,22 L615,44 L660,20 L705,42 L745,24 L790,46 L835,18 L880,40 L925,22 L970,44 L1015,20 L1060,42 L1105,24 L1150,45 L1195,18 L1240,40 L1285,22 L1330,44 L1375,24 L1410,38 L1440,26 L1440,70 L0,70 Z"
            fill={bottomFill}
          />
        </svg>
      </div>
    </section>
  );
}
