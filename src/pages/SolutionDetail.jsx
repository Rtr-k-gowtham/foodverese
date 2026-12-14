import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Globe, ShieldCheck, Layers, X } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import CTASection from '../components/common/CTASection';
import EnquiryForm from '../components/common/EnquiryForm';
import { solutionDetails } from '../data/pagesData';

/**
 * Dedicated Solution & B2B Sector Detail Page (/industry-solutions/:solutionId).
 */
export default function SolutionDetail() {
  const { solutionId } = useParams();
  const solution =
    solutionDetails.find((s) => s.id === solutionId) || solutionDetails[0];

  const [activeImg, setActiveImg] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    setActiveImg(0);
  }, [solutionId]);

  const gallery = [
    { src: solution.image, label: 'Solution Overview' },
    { src: solution.secondaryImage, label: 'Culinary & Retort Scale' },
  ];

  const relatedSolutions = solutionDetails
    .filter((s) => s.id !== solution.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-[#292725]">
      <Header onOpenQuote={() => setEnquiryOpen(true)} />

      <main>
        <PageHero
          label={solution.group}
          title={solution.title}
          breadcrumbs={[
            { label: 'Solutions', to: '/industry-solutions' },
            { label: solution.title },
          ]}
        />

        <section className="bg-white py-12 lg:py-16">
          <Container>
            <div className="mb-6">
              <Link
                to="/industry-solutions"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to All Solutions
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Gallery & Highlights */}
              <div className="lg:col-span-5">
                <div className="border border-[#E5E0D8] bg-white p-4">
                  <div className="aspect-[4/3.6] w-full overflow-hidden bg-white">
                    <img
                      src={gallery[activeImg].src}
                      alt={`${solution.title} — ${gallery[activeImg].label}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  {gallery.map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveImg(idx)}
                      className={`flex items-center gap-2.5 border p-2 text-left transition-colors cursor-pointer ${
                        activeImg === idx
                          ? 'border-[#741B20] bg-white'
                          : 'border-[#E5E0D8] bg-white hover:border-[#B69A63]'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        className="h-12 w-14 shrink-0 bg-white object-cover"
                      />
                      <span className="text-[12px] font-medium text-[#292725]">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 border border-[#E5E0D8] bg-white p-4 text-center">
                  <div>
                    <Layers className="mx-auto h-4 w-4 text-[#741B20]" />
                    <p className="mt-1.5 text-[11px] font-semibold text-[#292725]">
                      Standardised Yield
                    </p>
                  </div>
                  <div className="border-x border-[#E5E0D8] px-2">
                    <ShieldCheck className="mx-auto h-4 w-4 text-[#38651C]" />
                    <p className="mt-1.5 text-[11px] font-semibold text-[#292725]">
                      Retort Sterilized
                    </p>
                  </div>
                  <div>
                    <Globe className="mx-auto h-4 w-4 text-[#B69A63]" />
                    <p className="mt-1.5 text-[11px] font-semibold text-[#292725]">
                      Pan-India &amp; Export
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Overview, Capabilities, Formats & Specifications */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-[3px] bg-[#38651C] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white">
                    {solution.group}
                  </span>
                  <span className="border border-[#E5E0D8] px-2.5 py-0.5 text-[11px] font-semibold text-[#741B20]">
                    Foodverse Global Partner Solution
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-semibold text-[#292725] sm:text-3xl">
                  {solution.title}
                </h2>
                <p className="mt-2 text-[15px] font-medium italic text-[#741B20]">
                  {solution.tagline}
                </p>

                <p className="mt-3 text-[15px] leading-[1.7] text-[#5C5752]">
                  {solution.overview}
                </p>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5C5752]">
                  {solution.extendedDetails}
                </p>

                {/* Key Capabilities */}
                <div className="mt-6">
                  <p className="font-cursive text-[16px] font-medium text-[#741B20]">
                    Operational Advantages
                  </p>
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#292725]">
                    Key Solution Capabilities
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {solution.keyCapabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-[14px] text-[#292725]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38651C]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Target Pack Formats */}
                <div className="mt-6">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#292725]">
                    Recommended Product &amp; Pack Formats
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {solution.targetFormats.map((fmt) => (
                      <span
                        key={fmt}
                        className="border border-[#E5E0D8] bg-white px-3 py-1 text-[12.5px] font-medium text-[#292725]"
                      >
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Solution Parameters Table */}
                <div className="mt-7 border border-[#E5E0D8] bg-white">
                  <div className="border-b border-[#E5E0D8] bg-white px-4 py-2.5">
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#741B20]">
                      Solution Parameters
                    </h3>
                  </div>
                  <dl className="divide-y divide-[#E5E0D8]">
                    {solution.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="text-[12.5px] font-semibold text-[#292725] sm:col-span-4">
                          {spec.label}
                        </dt>
                        <dd className="text-[13.5px] leading-[1.6] text-[#5C5752] sm:col-span-8">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setEnquiryOpen(true)}
                  >
                    Enquire for This Solution
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    to={`/products?category=${solution.relatedProductCategory}`}
                    variant="outlineDark"
                    size="lg"
                  >
                    Browse Recommended Products
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Related Solutions */}
        <section className="border-t border-[#E5E0D8] bg-white py-14 lg:py-16">
          <Container>
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-cursive text-[16px] font-medium text-[#741B20]">
                  Explore More
                </p>
                <h2 className="text-2xl font-semibold text-[#292725]">
                  More Foodverse Solutions
                </h2>
              </div>
              <Link
                to="/industry-solutions"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#741B20] hover:underline"
              >
                View All Solutions
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedSolutions.map((rel) => (
                <Link
                  key={rel.id}
                  to={
                    rel.id === 'private-label-manufacturing'
                      ? '/private-label'
                      : `/industry-solutions/${rel.id}`
                  }
                  className="group flex flex-col border border-[#E5E0D8] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A63]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border border-[#E5E0D8] bg-white">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <span className="inline-block rounded-[3px] bg-[#38651C] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                        {rel.group}
                      </span>
                      <h3 className="mt-2 text-[16px] font-semibold text-[#292725] group-hover:text-[#741B20]">
                        {rel.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-[#5C5752]">
                        {rel.overview}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#741B20]">
                      View Solution Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <CTASection
          label="Commercial Partnerships"
          title="Tailored Food Solutions for Your Business."
          description="Connect with our Nagpur team to schedule product tastings, sample kits, or custom formulation trials."
          primaryButton={{ label: 'Contact Our Team', to: '/contact' }}
          secondaryButton={{ label: 'Explore Products', to: '/products' }}
        />
      </main>

      <Footer />

      {enquiryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292725]/60 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setEnquiryOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#E5E0D8] bg-white p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5E0D8] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#741B20]">
                  Solution Enquiry
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#292725]">
                  {solution.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryOpen(false)}
                className="p-1 text-[#5C5752] hover:text-[#292725] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <EnquiryForm
              mode="contact"
              initialSubject={`Solution Enquiry: ${solution.title}`}
              submitLabel="Submit Solution Enquiry"
            />
          </div>
        </div>
      )}
    </div>
  );
}
