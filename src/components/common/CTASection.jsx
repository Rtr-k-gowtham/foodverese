import React from 'react';
import { ArrowRight } from 'lucide-react';
import Container from './Container';
import Button from './Button';

/**
 * Reusable closing CTA banner aligned with the index-3.php theme.
 */
export default function CTASection({
  label,
  title,
  description,
  primaryButton,
  secondaryButton,
  variant = 'light',
}) {
  const isDark = variant === 'maroon';

  return (
    <section className={isDark ? 'bg-[#27272f] py-16 text-white' : 'border-t border-[#efefef] bg-white py-16'}>
      <Container>
        <div
          className={`flex flex-col items-start justify-between gap-6 p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12 ${
            isDark ? 'border border-white/15 bg-[#1b1b21]' : 'border border-[#efefef] bg-white'
          }`}
        >
          <div className="max-w-2xl">
            {label && (
              <p
                className={`font-cursive text-[19px] font-normal tracking-[1.5px] capitalize ${
                  isDark ? 'text-[#beb996]' : 'text-[#de9190]'
                }`}
              >
                {label.toLowerCase()}
              </p>
            )}
            <h2
              className={`mt-2 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] sm:text-3xl ${
                isDark ? 'text-white' : 'text-[#27272f]'
              }`}
            >
              {title}
            </h2>
            {description && (
              <p
                className={`mt-2.5 text-[14.5px] leading-[1.7] ${
                  isDark ? 'text-white/85' : 'text-[#5e5e5e]'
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
                variant={isDark ? 'light' : 'primary'}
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
                variant={isDark ? 'outlineLight' : 'outlineDark'}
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
