import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import CTASection from '../components/common/CTASection';
import { aboutPageData } from '../data/pagesData';

const galleryStripTop = [
  { src: '/images/cat-gravies.jpg', title: 'Ready-to-Cook Gravies' },
  { src: '/images/cat-biryani.jpg', title: 'Biryani & Rice Bases' },
  { src: '/images/retort-manufacturing.jpg', title: 'Retort Sterilization' },
  { src: '/images/cat-sweets.jpg', title: 'Traditional Sweets' },
];

const partnerHighlights = [
  {
    quote:
      'Consistent batch viscosity and authentic slow-cooked flavour allow our multi-city kitchens to plate signature curries in minutes without compromising culinary standards.',
    author: 'HoReCa & Restaurant Partners',
    role: 'Ready-to-Cook Gravy Systems',
  },
  {
    quote:
      'Retort-sterilized multi-layer pouches give us 12+ months of ambient shelf stability—removing cold-chain bottlenecks across regional distribution and export.',
    author: 'Institutional & Export Buyers',
    role: 'Ambient Retort Technology',
  },
  {
    quote:
      'Dedicated onion-free and garlic-free Jain formulations let our banquet and catering teams serve diverse dietary requirements with complete confidence.',
    author: 'Catering & Hospitality Groups',
    role: 'Jain & Regional Solutions',
  },
];

const bottomGallery = [
  { src: '/images/cat-gravies.jpg', alt: 'Classic Indian gravies' },
  { src: '/images/cat-regional.jpg', alt: 'Regional Indian curry bases' },
  { src: '/images/cat-jain.jpg', alt: 'Jain culinary preparations' },
  { src: '/images/cat-rte.jpg', alt: 'Ready-to-eat Indian meals' },
  { src: '/images/cat-chutneys.jpg', alt: 'Chutneys and marinades' },
];

/**
 * Page 03 – About Us (/about)
 * Structured after the Foodily About layout in Foodverse Global branding.
 */
export default function About() {
  const [quoteIdx, setQuoteIdx] = useState(0);

  return (
    <div className="min-h-screen bg-white text-[#292725]">
      <Header />

      <main>
        {/* 01. Page Title Hero Banner */}
        <PageHero
          label="Foodverse Global Pvt. Ltd."
          title="About Us"
          breadcrumbs={[{ label: 'About Us' }]}
          bottomFill="#FFFFFF"
        />

        {/* 02. History / Story Section (Left Tall Photo + Right Editorial Content) */}
        <section className="bg-white py-16 lg:py-24">
          <Container>
            <Reveal>
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-6">
                  <div className="aspect-[4/4.4] w-full overflow-hidden rounded-[4px] border border-[#E5E0D8] bg-white">
                    <img
                      src={aboutPageData.story.image}
                      alt={aboutPageData.story.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <p className="font-cursive text-[17px] font-medium text-[#B69A63]">
                    Our Vision And History
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold leading-[1.18] tracking-[-0.015em] text-[#292725] sm:text-3xl lg:text-[36px]">
                    Bringing Authentic Food{' '}
                    <span className="text-[#741B20]/85">Experiences to Every Table.</span>
                  </h2>

                  <div className="mt-4 space-y-3.5 text-[14.5px] leading-[1.7] text-[#5C5752]">
                    {aboutPageData.story.paragraphs.map((p, idx) => (
                      <p key={idx} className={idx === 0 ? 'text-[15px] text-[#292725]' : ''}>
                        {p}
                      </p>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {[
                      'Traditional Indian spice craft & authentic regional formulations',
                      'Advanced retort sterilization for 12+ months ambient shelf life',
                      'Dedicated B2B, HoReCa, and private-label manufacturing from Nagpur',
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[14px] font-medium text-[#292725]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#741B20]"
                          strokeWidth={2.2}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* 03. Four-Column Culinary & Manufacturing Showcase Strip */}
        <section className="border-y border-[#E5E0D8] bg-white">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {galleryStripTop.map((item) => (
              <div
                key={item.title}
                className="group relative aspect-[4/3] overflow-hidden border-r border-b border-[#E5E0D8] last:border-r-0 lg:border-b-0"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#292725]/70 via-transparent to-transparent p-4">
                  <span className="text-[13px] font-semibold tracking-wide text-white">
                    {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04. Vision & Mission + Manufacturing Philosophy */}
        <section id="vision-mission" className="scroll-mt-24 border-b border-[#E5E0D8] bg-white py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-[#E5E0D8] bg-white p-8">
                <p className="font-cursive text-[16px] font-medium text-[#741B20]">
                  {aboutPageData.visionMission.vision.label}
                </p>
                <h3 className="mt-1.5 text-xl font-semibold text-[#292725] sm:text-2xl">
                  {aboutPageData.visionMission.vision.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5C5752]">
                  {aboutPageData.visionMission.vision.body}
                </p>
              </div>

              <div className="border border-[#E5E0D8] bg-white p-8">
                <p className="font-cursive text-[16px] font-medium text-[#38651C]">
                  {aboutPageData.visionMission.mission.label}
                </p>
                <h3 className="mt-1.5 text-xl font-semibold text-[#292725] sm:text-2xl">
                  {aboutPageData.visionMission.mission.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5C5752]">
                  {aboutPageData.visionMission.mission.body}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 border-t border-l border-[#E5E0D8] bg-white sm:grid-cols-2 lg:grid-cols-4">
              {aboutPageData.philosophy.map((item, idx) => (
                <div
                  key={item.title}
                  className="border-r border-b border-[#E5E0D8] p-6"
                >
                  <span className="text-[11px] font-bold tracking-[0.12em] text-[#B69A63]">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-2.5 text-[16px] font-semibold text-[#292725]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5C5752]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 05. Partner Perspectives / Testimonial Carousel */}
        <section id="partner-perspectives" className="scroll-mt-24 border-t border-[#E5E0D8] bg-white py-16 lg:py-20">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-cursive text-[17px] font-medium text-[#741B20]">
                Partner Perspectives
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold text-[#292725] sm:text-3xl">
                What Food Businesses Value
              </h2>

              <div className="mt-8 border border-[#E5E0D8] bg-white p-8 sm:p-10">
                <Quote className="mx-auto h-7 w-7 text-[#B69A63]" />
                <p className="mt-4 text-[15.5px] leading-[1.75] text-[#292725] sm:text-[17px]">
                  &ldquo;{partnerHighlights[quoteIdx].quote}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="text-[14px] font-semibold text-[#741B20]">
                    {partnerHighlights[quoteIdx].author}
                  </p>
                  <p className="text-[12px] text-[#5C5752]">
                    {partnerHighlights[quoteIdx].role}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setQuoteIdx((i) => (i <= 0 ? partnerHighlights.length - 1 : i - 1))
                    }
                    aria-label="Previous highlight"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E0D8] text-[#292725] transition-colors hover:border-[#741B20] hover:text-[#741B20] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {partnerHighlights.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setQuoteIdx(idx)}
                        aria-label={`Highlight ${idx + 1}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          quoteIdx === idx ? 'w-5 bg-[#741B20]' : 'w-2 bg-[#E5E0D8]'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setQuoteIdx((i) => (i >= partnerHighlights.length - 1 ? 0 : i + 1))
                    }
                    aria-label="Next highlight"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E0D8] text-[#292725] transition-colors hover:border-[#741B20] hover:text-[#741B20] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 07. Bottom Full-Width Culinary Gallery Strip */}
        <section className="border-t border-[#E5E0D8] bg-white">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {bottomGallery.map((img) => (
              <div
                key={img.alt}
                className="aspect-[4/3] overflow-hidden border-r border-[#E5E0D8] last:border-r-0"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>

        {/* 08. Final CTA */}
        <CTASection
          label="Partner With Us"
          title="Let's Build Better Food Solutions Together."
          description="Connect with Foodverse Global to explore our product portfolio or discuss institutional and private-label partnerships."
          primaryButton={{ label: 'Get in Touch', to: '/contact' }}
          secondaryButton={{ label: 'Explore Products', to: '/products' }}
        />
      </main>

      <Footer />
    </div>
  );
}
