import React from 'react';
import { Check, Lock, Package, TrendingUp } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/common/EnquiryForm';
import { privateLabelData } from '../data/pagesData';

/**
 * Page 06 – Private Label & Custom Manufacturing (/private-label)
 */
export default function PrivateLabel() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#292725]">
      <Header />

      <main>
        {/* 01. Hero */}
        <PageHero
          label={privateLabelData.hero.label}
          title={privateLabelData.hero.title}
          description={privateLabelData.hero.description}
          breadcrumbs={[{ label: 'Private Label' }]}
          bottomFill="#FFFFFF"
        />

        {/* 02. Introduction */}
        <section className="bg-white py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <SectionHeading
                  label="Contract Manufacturing Partner"
                  title="End-to-End Support From Recipe Bench to Retail Pouch."
                  description="Launching or expanding a food brand requires reliable backend manufacturing. Foodverse Global partners with businesses to formulate, cook, retort-sterilize, and pack authentic Indian gravies, ready meals, and sauces under your brand."
                />
              </div>
              <div className="lg:col-span-5">
                <div className="border border-[#E5E0D8] bg-[#F7F5F0] p-2">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src="/images/retort-manufacturing.jpg"
                      alt="Private label retort pouch manufacturing line"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 03. Core Capabilities */}
        <section className="border-y border-[#E5E0D8] bg-[#F7F5F0] py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Core Capabilities"
              title="Three Pillars of Private Label Execution"
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {privateLabelData.capabilities.map((cap, idx) => (
                <div key={cap.title} className="border border-[#E5E0D8] bg-white p-7">
                  <span className="text-[11px] font-bold tracking-[0.12em] text-[#741B20]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-[#292725]">{cap.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#5C5752]">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 04, 05, 06 – Packaging Support, Scalable Production, Confidentiality & NDA */}
        <section className="bg-white py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="border border-[#E5E0D8] p-6">
                <Package className="h-5 w-5 text-[#741B20]" />
                <h3 className="mt-4 text-[16px] font-semibold text-[#292725]">
                  Packaging Support
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#5C5752]">
                  Guidance on multi-layer retort pouch formats, pack-size options for retail or HoReCa, and presentation readiness aligned with your brand positioning.
                </p>
              </div>

              <div className="border border-[#E5E0D8] p-6">
                <TrendingUp className="h-5 w-5 text-[#38651C]" />
                <h3 className="mt-4 text-[16px] font-semibold text-[#292725]">
                  Scalable Production
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#5C5752]">
                  Structured production planning aligned with agreed order volumes, pilot trials, and phased commercial expansion as your market demand grows.
                </p>
              </div>

              <div className="border border-[#E5E0D8] p-6">
                <Lock className="h-5 w-5 text-[#B69A63]" />
                <h3 className="mt-4 text-[16px] font-semibold text-[#292725]">
                  Confidentiality &amp; NDA
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#5C5752]">
                  All proprietary formulations, custom recipes, and commercial discussions are handled under strict Non-Disclosure Agreement (NDA) arrangements.
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* 07. Who Can Partner With Us? */}
        <section className="border-y border-[#E5E0D8] bg-[#F7F5F0] py-14">
          <Container>
            <SectionHeading
              label="Ideal Partners"
              title="Who Can Partner With Us?"
            />
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {privateLabelData.partners.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center gap-2.5 border border-[#E5E0D8] bg-white px-4 py-3.5 text-[14px] font-medium text-[#292725]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#38651C]" />
                  <span>{partner}</span>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 08. Private Label Enquiry Form */}
        <section id="private-label-form" className="bg-white py-16 lg:py-20">
          <Container>
            <div className="mx-auto max-w-3xl border border-[#E5E0D8] bg-white p-6 sm:p-10">
              <SectionHeading
                label="Start a Project"
                title="Private Label Manufacturing Enquiry"
                description="Share your product requirements, target pack format, and estimated volumes. Our Nagpur team will review and respond."
              />
              <div className="mt-7">
                <EnquiryForm
                  mode="private-label"
                  submitLabel="Submit Manufacturing Enquiry"
                />
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
