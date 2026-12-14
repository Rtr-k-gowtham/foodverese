import React from 'react';
import { Link } from 'react-router-dom';
import Container from './Container';

/**
 * Unified #91ad3e page header banner with seamless extended watercolor brush-fade background.
 */
export default function PageHero({
  label,
  title,
  description,
  breadcrumbs = [],
  children,
}) {
  return (
    <section
      className="relative overflow-hidden bg-[#91ad3e] bg-cover bg-bottom bg-no-repeat pt-16 pb-36 text-white sm:pt-20 sm:pb-44 lg:pt-24 lg:pb-48"
      style={{ backgroundImage: "url('/images/page-hero-bg.jpg')" }}
    >
      <Container className="relative z-10 text-center">
        {label && (
          <p className="font-cursive mb-1.5 text-[19px] font-medium text-white">
            {label.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}
          </p>
        )}

        <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[46px]">
          {title}
        </h1>

        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[13.5px] text-white"
          >
            <Link to="/" className="text-white transition-opacity hover:opacity-80 hover:underline">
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
                    <Link to={item.to} className="text-white transition-opacity hover:opacity-80 hover:underline">
                      {item.label}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        {description && (
          <p className="mx-auto mt-3.5 max-w-2xl text-[14.5px] leading-[1.65] text-white sm:text-[15.5px]">
            {description}
          </p>
        )}

        {children && <div className="mt-6">{children}</div>}
      </Container>
    </section>
  );
}
