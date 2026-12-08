import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import CTASection from '../components/common/CTASection';
import { aboutPageData } from '../data/pagesData';

/**
 * Page 03 – About Us (/about)
 */
export default function About() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#292725]">
      <Header />

      <main>
        {/* 01. About Foodverse Global Hero */}
        <PageHero
          label={aboutPageData.hero.label}
          title={aboutPageData.hero.title}
          description={aboutPageData.hero.description}
          breadcrumbs={[{ label: 'About Us' }]}
        />

        {/* 02. Our Story */}
        <section className="bg-white py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <SectionHeading
                  label={aboutPageData.story.label}
                  title={aboutPageData.story.title}
                />
                <div className="mt-5 space-y-4 text-[14.5px] leading-[1.7] text-[#5C5752]">
                  {aboutPageData.story.paragraphs.map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'text-[15px] text-[#292725]' : ''}>
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="border border-[#E5E0D8] bg-[#F7F5F0] p-2.5">
                  <div className="aspect-[16/11] w-full overflow-hidden">
                    <img
                      src={aboutPageData.story.image}
                      alt={aboutPageData.story.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 03. Vision & Mission */}
        <section className="border-y border-[#E5E0D8] bg-[#F7F5F0] py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-[#E5E0D8] bg-white p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#741B20]">
                  {aboutPageData.visionMission.vision.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold text-[#292725]">
                  {aboutPageData.visionMission.vision.title}
                </h2>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5C5752]">
                  {aboutPageData.visionMission.vision.body}
                </p>
              </div>

              <div className="border border-[#E5E0D8] bg-white p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38651C]">
                  {aboutPageData.visionMission.mission.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold text-[#292725]">
                  {aboutPageData.visionMission.mission.title}
                </h2>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5C5752]">
                  {aboutPageData.visionMission.mission.body}
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* 04. Leadership */}
        <section className="bg-white py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Leadership"
              title="Guided by Culinary Passion & Operational Discipline."
              description="Meet the founders and directors driving Foodverse Global Pvt. Ltd. from Nagpur, Maharashtra."
            />

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {aboutPageData.leadership.map((leader) => (
                <article
                  key={leader.name}
                  className="flex flex-col border border-[#E5E0D8] bg-white p-7 sm:flex-row sm:items-start sm:gap-6"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[3px] bg-[#741B20] text-lg font-semibold tracking-wider text-white">
                    {leader.initials}
                  </div>
                  <div className="mt-4 sm:mt-0">
                    <h3 className="text-lg font-semibold text-[#292725]">{leader.name}</h3>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#B69A63]">
                      {leader.role}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[#5C5752]">
                      {leader.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* 05. Our Manufacturing Philosophy */}
        <section className="border-y border-[#E5E0D8] bg-[#F7F5F0] py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Core Pillars"
              title="Our Manufacturing Philosophy"
            />

            <div className="mt-10 grid grid-cols-1 border-t border-l border-[#E5E0D8] bg-white sm:grid-cols-2 lg:grid-cols-4">
              {aboutPageData.philosophy.map((item, idx) => (
                <div
                  key={item.title}
                  className="border-r border-b border-[#E5E0D8] p-6 lg:p-7"
                >
                  <span className="text-[11px] font-bold tracking-[0.12em] text-[#B69A63]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-[17px] font-semibold text-[#292725]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-[#5C5752]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 06. Our Commitment */}
        <section className="bg-white py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <div className="border border-[#E5E0D8] bg-[#F7F5F0] p-2.5">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={aboutPageData.commitment.image}
                      alt={aboutPageData.commitment.imageAlt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-6">
                <SectionHeading
                  label={aboutPageData.commitment.label}
                  title={aboutPageData.commitment.title}
                />
                <p className="mt-4 text-[14.5px] leading-[1.7] text-[#5C5752]">
                  {aboutPageData.commitment.body}
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* 07. Final CTA */}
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
