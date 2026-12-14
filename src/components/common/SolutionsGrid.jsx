import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import { industryPageData } from '../../data/pagesData';

/**
 * 2x2 Brochure Solutions grid matching "A World of Cuisines. One Food Solutions Partner".
 */
export default function SolutionsGrid({ enableAnchors = false }) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
      {industryPageData.brochureSolutions.map((sol, idx) => (
        <Reveal key={sol.id} delay={(idx % 2) * 70}>
          <article
            id={enableAnchors ? sol.id : undefined}
            className="group flex h-full scroll-mt-24 flex-col overflow-hidden border border-[#E5E0D8] bg-white transition-all duration-300 hover:border-[#B69A63] hover:shadow-md"
          >
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#efefef] bg-white">
              <img
                src={sol.image}
                alt={sol.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                loading="lazy"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="text-[17px] font-bold uppercase tracking-[0.04em] text-[#38651C] sm:text-[18px]">
                  {sol.title}
                </h3>
                <p className="mt-2 text-[14px] font-medium italic text-[#741B20]">
                  {sol.tagline}
                </p>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#5e5e5e]">
                  {sol.description}
                </p>
              </div>

              <div className="mt-5 pt-2">
                <Link
                  to={sol.to}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] transition-colors hover:text-[#91ad41]"
                >
                  {sol.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
