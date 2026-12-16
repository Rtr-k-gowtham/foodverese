import React from 'react';
import { Check } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import { aboutPageData } from '../data/pagesData';

const galleryStripTop = [
  { src: '/images/cat-gravies.jpg', title: 'Ready-to-Cook Gravies' },
  { src: '/images/cat-biryani.jpg', title: 'Biryani & Rice Bases' },
  { src: '/images/retort-manufacturing.jpg', title: 'Retort Sterilization' },
  { src: '/images/cat-sweets.jpg', title: 'Traditional Sweets' },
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

        {/* 03. Founders' Message (Directly under About Story) */}
        <section className="border-t border-[#E5E0D8] bg-[#F7F5F0] py-16 lg:py-20">
          <Container>
            <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E5E0D8] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-cursive text-[18px] font-medium text-[#741B20]">
                  From Our Founders
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-[-0.015em] text-[#292725] sm:text-3xl">
                  Founders&apos; Message
                </h2>
              </div>
              <p className="max-w-md text-[13.5px] leading-[1.6] text-[#5C5752]">
                Leadership committed to culinary authenticity, manufacturing discipline, and dependable B2B food partnerships.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {[
                {
                  name: 'Suchit Puri',
                  role: 'Co-Founder',
                  image: '/images/suchit-puri.jpg',
                  message:
                    'At Foodverse Global, Suchit Puri is focused on helping food businesses scale with greater consistency, efficiency and confidence. With a strong focus on food manufacturing, retort technology and customised RTE/RTC solutions, he works towards building dependable food partnerships for HoReCa businesses, QSRs, distributors and growing food brands.',
                },
                {
                  name: 'Eva Puri',
                  role: 'Founder',
                  image: '/images/eva-puri.jpg',
                  message:
                    'Eva Puri is part of the vision behind Foodverse Global — bringing authentic food experiences to more people and markets. Her focus is on building a food business rooted in quality, trust, collaboration and the belief that great food should be accessible, convenient and consistent.',
                },
              ].map((founder) => (
                <Reveal key={founder.name}>
                  <article className="flex h-full flex-col gap-6 border border-[#E5E0D8] bg-white p-6 sm:flex-row sm:items-stretch sm:p-7">
                    <div className="w-40 shrink-0 overflow-hidden border border-[#E5E0D8] bg-[#F7F5F0] sm:w-44">
                      <img
                        src={founder.image}
                        alt={founder.name}
                        className="h-full min-h-[200px] w-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <span className="inline-block h-[2px] w-8 bg-[#741B20]" />
                        <p className="mt-3 text-[14px] leading-[1.75] text-[#5C5752]">
                          &ldquo;{founder.message}&rdquo;
                        </p>
                      </div>

                      <div className="mt-6 border-t border-[#E5E0D8] pt-4">
                        <h3 className="text-[16px] font-semibold text-[#741B20]">
                          {founder.name}
                        </h3>
                        <p className="mt-0.5 text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#38651C]">
                          {founder.role}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* 04. Four-Column Culinary & Manufacturing Showcase Strip */}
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

        {/* 05. Vision & Mission */}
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
      </main>

      <Footer />
    </div>
  );
}
