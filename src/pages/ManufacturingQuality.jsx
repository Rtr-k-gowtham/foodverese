import React from 'react';
import { ShieldCheck } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import ProcessTimeline from '../components/common/ProcessTimeline';
import CTASection from '../components/common/CTASection';
import { manufacturingSteps } from '../data/homeData';
import { manufacturingPageData } from '../data/pagesData';

/**
 * Page 04 – Manufacturing & Quality (/manufacturing-quality)
 */
export default function ManufacturingQuality() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#292725]">
      <Header />

      <main>
        {/* 01. Hero */}
        <PageHero
          label={manufacturingPageData.hero.label}
          title={manufacturingPageData.hero.title}
          description={manufacturingPageData.hero.description}
          breadcrumbs={[{ label: 'Manufacturing & Quality' }]}
          bottomFill="#FFFFFF"
        />

        {/* 02. Product Manufacturing */}
        <section className="bg-white py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Production Capabilities"
              title="Comprehensive Culinary Manufacturing"
              description="Our Butibori facility supports diverse ambient food formats tailored for foodservice and retail scale."
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {manufacturingPageData.productCapabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="border border-[#E5E0D8] bg-white p-6"
                >
                  <h3 className="text-[16px] font-semibold text-[#292725]">{cap.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-[#5C5752]">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 03. Backend Food System Design */}
        <section className="border-y border-[#E5E0D8] bg-[#F7F5F0] py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SectionHeading
                  label="Operational Architecture"
                  title="Backend Food System Design"
                  description="We help commercial food businesses replace inconsistent manual prep with repeatable backend systems."
                />
              </div>
              <div className="lg:col-span-8">
                <div className="divide-y divide-[#E5E0D8] border border-[#E5E0D8] bg-white">
                  {manufacturingPageData.backendSystems.map((sys, idx) => (
                    <div key={sys.title} className="flex items-start gap-4 p-5 sm:p-6">
                      <span className="mt-0.5 text-[12px] font-bold text-[#741B20]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-[15.5px] font-semibold text-[#292725]">
                          {sys.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-[1.6] text-[#5C5752]">
                          {sys.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 04. Retort Technology */}
        <section className="bg-white py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <SectionHeading
                  label="Retort Processing Technology"
                  title="Preserving Flavour Without Chemical Preservatives."
                />
                <p className="mt-4 text-[14.5px] leading-[1.7] text-[#5C5752]">
                  Foodverse Global utilises industrial retort sterilization technology. Freshly prepared gravies, meals, and bases are filled into specialized multi-layer aluminum pouches and hermetically sealed to block light, oxygen, and environmental contamination.
                </p>
                <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#5C5752]">
                  The sealed pouches undergo controlled thermal processing inside an industrial autoclave at calibrated temperature and pressure—destroying spoilage microorganisms while locking in natural aroma, colour, and nutrition for 12+ months at ambient room temperature.
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="border border-[#E5E0D8] bg-[#F7F5F0] p-2.5">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src="/images/retort-manufacturing.jpg"
                      alt="Stainless steel retort sterilization autoclaves and pouch line"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 05. Five-Step Manufacturing Process */}
        <section className="border-y border-[#E5E0D8] bg-[#F7F5F0] py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Process Workflow"
              title="Five-Step Manufacturing Process"
              description="Every batch follows a disciplined five-stage sequence from raw ingredient inspection to final dispatch."
            />
            <div className="mt-10">
              <ProcessTimeline steps={manufacturingSteps} />
            </div>
          </Container>
        </section>

        {/* 06. Custom Product Development */}
        <section className="bg-white py-16 lg:py-20">
          <Container>
            <div className="border border-[#E5E0D8] bg-[#F7F5F0] p-8 sm:p-10">
              <SectionHeading
                label="R&D & Formulation"
                title="Custom Product Development"
                description="Beyond our standard catalogue, our culinary and technical team collaborates with restaurant groups, QSR chains, and FMCG brands to calibrate custom spice profiles, adjust viscosity, and develop exclusive retort SKUs."
              />
            </div>
          </Container>
        </section>

        {/* 07. Quality Assurance */}
        <section className="border-t border-[#E5E0D8] bg-white py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Quality Assurance"
              title="Four Pillars of Batch Integrity"
            />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {manufacturingPageData.qualityAssurance.map((qa) => (
                <div key={qa.title} className="border border-[#E5E0D8] p-6">
                  <h3 className="text-[16px] font-semibold text-[#292725]">{qa.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5C5752]">
                    {qa.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 08. Food Safety & Certifications */}
        <section className="border-t border-[#E5E0D8] bg-[#F7F5F0] py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Verified Standards"
              title="Food Safety & Certifications"
            />
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {manufacturingPageData.certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-start gap-3.5 border border-[#E5E0D8] bg-white p-6"
                >
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#38651C]" />
                  <div>
                    <h3 className="text-[15.5px] font-semibold text-[#292725]">
                      {cert.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5C5752]">
                      {cert.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 09. Final CTA */}
        <CTASection
          label="Manufacturing Partnerships"
          title="Partner With Our Manufacturing Team."
          description="Schedule a technical discussion with our Nagpur plant team regarding custom formulations, trials, and production capacity."
          primaryButton={{ label: 'Contact Manufacturing Team', to: '/contact' }}
          secondaryButton={{ label: 'Explore Private Label', to: '/private-label' }}
          variant="maroon"
        />
      </main>

      <Footer />
    </div>
  );
}
