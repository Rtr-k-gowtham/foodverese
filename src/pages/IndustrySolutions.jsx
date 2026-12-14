import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Globe } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import SolutionsGrid from '../components/common/SolutionsGrid';
import CTASection from '../components/common/CTASection';
import { industryPageData } from '../data/pagesData';

/**
 * Page 05 – B2B & Industry Solutions (/industry-solutions)
 */
export default function IndustrySolutions() {
  return (
    <div className="min-h-screen bg-white text-[#292725]">
      <Header />

      <main>
        {/* 01. Hero */}
        <PageHero
          label={industryPageData.hero.label}
          title={industryPageData.hero.title}
          description={industryPageData.hero.description}
          breadcrumbs={[{ label: 'B2B Solutions' }]}
          bottomFill="#FFFFFF"
        />

        {/* 02. Core Brochure Solutions (4 Pillars) */}
        <section className="border-b border-[#E5E0D8] bg-white py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="A World of Cuisines"
              title="One Food Solutions Partner"
              description="From regional and international culinary diversity to HoReCa systems, private label manufacturing, and global export partnerships."
              className="mb-12"
            />
            <SolutionsGrid enableAnchors />
          </Container>
        </section>

        {/* 03. Foodservice & Hospitality – Alternating Editorial Sections */}
        <section id="foodservice-hospitality" className="scroll-mt-24 bg-white py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Foodservice & Hospitality"
              title="Engineered for Commercial Kitchens at Every Scale"
              description="Explore how Foodverse Global's Ready-to-Cook gravies and ambient bases streamline operations across hospitality and foodservice."
            />

            <div className="mt-12 space-y-14">
              {industryPageData.foodserviceSegments.map((seg, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <article
                    key={seg.title}
                    className="grid grid-cols-1 items-center gap-8 border-b border-[#E5E0D8] pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
                  >
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="border border-[#E5E0D8] bg-white p-2">
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={seg.image}
                            alt={seg.title}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>

                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#741B20]">
                        0{idx + 1} &middot; Foodservice Segment
                      </span>
                      <h3 className="mt-2 text-2xl font-semibold text-[#292725]">
                        {seg.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5C5752]">
                        {seg.description}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {seg.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-[13.5px] text-[#292725]">
                            <Check className="h-4 w-4 shrink-0 text-[#38651C]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5">
                        <Link
                          to={`/industry-solutions/${seg.id}`}
                          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] hover:underline"
                        >
                          View Sector Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>

        {/* 03. Trade, Retail & FMCG */}
        <section className="border-y border-[#E5E0D8] bg-white py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Trade & Retail"
              title="Trade, Retail & FMCG Partnerships"
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {industryPageData.tradeRetail.map((item) => (
                <div key={item.title} className="border border-[#E5E0D8] bg-white p-6">
                  <h3 className="text-[17px] font-semibold text-[#292725]">{item.title}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#5C5752]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 04. International & Export Solutions */}
        <section id="international-export" className="scroll-mt-24 bg-white py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <SectionHeading
                  label="Global Reach"
                  title="International & Export Solutions"
                  description="Ambient retort packaging enables Foodverse Global products to travel across borders without refrigerated freight—supporting ethnic food importers, international distributors, and retail chains."
                />
              </div>
              <div className="lg:col-span-6">
                <div className="border border-[#E5E0D8] bg-white p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#741B20]">
                    <Globe className="h-4 w-4" />
                    <span>Target Export Partners</span>
                  </div>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {industryPageData.internationalTargets.map((target) => (
                      <li key={target} className="flex items-center gap-2 text-[13.5px] text-[#292725]">
                        <Check className="h-4 w-4 shrink-0 text-[#38651C]" />
                        <span>{target}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 05. Partnership Benefits */}
        <section className="border-t border-[#E5E0D8] bg-white py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Why Partner With Foodverse"
              title="Partnership Benefits"
            />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {industryPageData.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 border border-[#E5E0D8] bg-white p-5"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38651C]" />
                  <span className="text-[14px] font-medium text-[#292725]">{benefit}</span>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 06. Partnership Enquiry CTA */}
        <CTASection
          label="Commercial Enquiries"
          title="Let's Discuss Your Business Requirements."
          description="Speak with our B2B team for institutional pricing, sample trials, or regional distribution."
          primaryButton={{ label: 'Contact B2B Team', to: '/contact' }}
          secondaryButton={{ label: 'View Product Catalogue', to: '/products' }}
        />
      </main>

      <Footer />
    </div>
  );
}
