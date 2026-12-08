import React from 'react';
import { ArrowRight } from 'lucide-react';
import Container from './Container';
import Button from './Button';

/**
 * Reusable closing CTA banner supporting light and maroon variants.
 */
export default function CTASection({
  label,
  title,
  description,
  primaryButton,
  secondaryButton,
  variant = 'light',
}) {
  const isMaroon = variant === 'maroon';

  return (
    <section className={isMaroon ? 'bg-[#741B20] py-16 text-white' : 'bg-[#F7F5F0] py-16'}>
      <Container>
        <div
          className={`flex flex-col items-start justify-between gap-6 p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12 ${
            isMaroon ? 'border border-white/15 bg-[#5B1418]/40' : 'border border-[#E5E0D8] bg-white'
          }`}
        >
          <div className="max-w-2xl">
            {label && (
              <p
                className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
                  isMaroon ? 'text-[#B69A63]' : 'text-[#38651C]'
                }`}
              >
                {label}
              </p>
            )}
            <h2
              className={`mt-2 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] sm:text-3xl ${
                isMaroon ? 'text-white' : 'text-[#292725]'
              }`}
            >
              {title}
            </h2>
            {description && (
              <p
                className={`mt-2.5 text-[14.5px] leading-[1.65] ${
                  isMaroon ? 'text-white/85' : 'text-[#5C5752]'
                }`}
              >
                {description}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {primaryButton && (
              <Button
                to={primaryButton.to}
                onClick={primaryButton.onClick}
                variant={isMaroon ? 'light' : 'primary'}
                size="lg"
              >
                {primaryButton.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
            {secondaryButton && (
              <Button
                to={secondaryButton.to}
                onClick={secondaryButton.onClick}
                variant={isMaroon ? 'outlineLight' : 'outlineDark'}
                size="lg"
              >
                {secondaryButton.label}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
