import React from 'react';
import { Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import EnquiryForm from '../components/common/EnquiryForm';
import DownloadCard from '../components/common/DownloadCard';
import ArticleCard from '../components/common/ArticleCard';
import { companyContact } from '../data/homeData';
import { contactResourcesData } from '../data/pagesData';

/**
 * Page 07 – Contact Us & Resources (/contact)
 */
export default function Contact() {
  return (
    <div className="min-h-screen bg-white text-[#292725]">
      <Header />

      <main>
        {/* 01. Contact Hero */}
        <PageHero
          label="Contact & Resources"
          title="Connect With Foodverse Global."
          description="Reach out to our team in Nagpur for B2B product supply, institutional pricing, sample requests, or private-label manufacturing."
          breadcrumbs={[{ label: 'Contact & Resources' }]}
          bottomFill="#FFFFFF"
        />

        {/* 02. Contact Information (Two-Column Layout) */}
        <section className="bg-white py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left: Company Coordinates, WhatsApp & Embedded Map */}
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#741B20]">
                    Direct Channels
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#292725]">
                    {companyContact.brandName}
                  </h2>
                </div>

                <div className="space-y-4 border border-[#E5E0D8] bg-white p-6 text-[14px]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#741B20]" />
                    <div>
                      <p className="font-semibold text-[#292725]">Head Office</p>
                      <p className="text-[#5C5752]">{companyContact.headOffice}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#741B20]" />
                    <div>
                      <p className="font-semibold text-[#292725]">Manufacturing Facility</p>
                      <p className="text-[#5C5752]">{companyContact.factoryAddress}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#741B20]" />
                    <div>
                      <p className="font-semibold text-[#292725]">Phone</p>
                      <a
                        href={`tel:${companyContact.phone.replace(/\s+/g, '')}`}
                        className="text-[#5C5752] hover:text-[#741B20]"
                      >
                        {companyContact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#741B20]" />
                    <div>
                      <p className="font-semibold text-[#292725]">Email</p>
                      <a
                        href={`mailto:${companyContact.email}`}
                        className="text-[#5C5752] hover:text-[#741B20]"
                      >
                        {companyContact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#741B20]" />
                    <div>
                      <p className="font-semibold text-[#292725]">Website</p>
                      <a
                        href="https://foodverseglobal.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#5C5752] hover:text-[#741B20]"
                      >
                        foodverseglobal.com
                      </a>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href="https://wa.me/918421299974?text=Hello%20Foodverse%20Global%2C%20I%20would%20like%20to%20enquire%20about%20your%20food%20solutions."
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#38651C] px-4 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#2C5015]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp Business Enquiry
                    </a>
                  </div>
                </div>

                {/* Embedded Location Map (Nagpur) */}
                <div className="overflow-hidden border border-[#E5E0D8] bg-white">
                  <iframe
                    title="Foodverse Global Nagpur Location"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=78.98%2C20.88%2C79.16%2C21.18&layer=mapnik"
                    className="h-56 w-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Right: Business Enquiry Form */}
              <div className="lg:col-span-7">
                <div className="border border-[#E5E0D8] bg-white p-6 sm:p-8">
                  <SectionHeading
                    label="Send a Message"
                    title="Business Enquiry Form"
                    description="Share your requirements and our team will respond with product details, pricing, or sample availability."
                  />
                  <div className="mt-6">
                    <EnquiryForm mode="contact" submitLabel="Submit Business Enquiry" />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 03. Brochures & Downloads */}
        <section id="downloads" className="scroll-mt-24 border-y border-[#E5E0D8] bg-white py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Resource Centre"
              title="Brochures &amp; Downloads"
              description="Request verified corporate profiles, product catalogues, and technical export specification sheets directly from our team."
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {contactResourcesData.downloads.map((item) => (
                <DownloadCard key={item.id} item={item} />
              ))}
            </div>
          </Container>
        </section>

        {/* 04. Industry Articles & Insights */}
        <section id="articles" className="scroll-mt-24 bg-white py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="Insights"
              title="Industry Articles &amp; Insights"
              description="Sample editorial perspectives on retort food manufacturing, commercial kitchen efficiency, and menu standardisation."
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {contactResourcesData.articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
