import React from 'react';
import { Check } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import { industryPageData } from '../data/pagesData';

const brochureCapabilities = [
  {
    num: '01',
    title: 'PRODUCT MANUFACTURING',
    subtitle: 'READY-TO-EAT & READY-TO-COOK FOOD PRODUCTS',
    description:
      'We manufacture a diverse range of Indian food products designed for professional kitchens, food service businesses and retail markets. Our portfolio brings together authentic regional flavours, convenient preparation formats and consistent product quality.',
    listHeading: 'Our Product Range:',
    bullets: [
      'Sauces, gravies and cooking bases',
      'Ready-to-Cook gravies, curries and sauces',
      'Ready-to-Eat Indian meals and vegetables',
      'Marinades, rice preparations and lentil-based products',
      'Desserts and customised Jain-compliant products',
    ],
    image: '/images/Solutions/internatnal.png',
    dark: true,
  },
  {
    num: '02',
    title: 'STANDARDISATION & OPERATIONAL SCALABILITY',
    subtitle: 'BACKEND FOOD SYSTEM DESIGN',
    description:
      'We help food businesses create structured backend food systems that support consistency and operational efficiency. Our approach focuses on standardizing recipes, simplifying preparation processes, and supporting multi-location food operations.',
    listHeading: 'Our Capabilities:',
    bullets: [
      'Menu and recipe standardization frameworks',
      'Base gravy and sauce systems for scalable menus',
      'Batch consistency across multiple locations',
      'Centralized production and preparation planning',
      'Operational support for multi-unit expansion',
    ],
    image: '/images/Solutions/horeca-qsrs.png',
    dark: false,
  },
  {
    num: '03',
    title: 'ADVANCED FOOD PROCESSING & SHELF-STABLE SOLUTIONS',
    subtitle: 'RETORT TECHNOLOGY & FOOD PRESERVATION',
    description:
      'Our retort processing capabilities enable the development of shelf-stable food products with convenient storage and distribution requirements. Depending on the product and validated formulation, our solutions can offer a shelf life of up to 12-18 months, without requiring refrigerated storage before opening.',
    listHeading: 'Key Advantages:',
    bullets: [
      'Shelf-stable RTE and RTC food formats',
      'Reduced dependency on cold-chain logistics',
      'Convenient storage and distribution',
      'Solutions suited to QSRs, HoReCa and institutional supply',
      'Opportunities for domestic and international markets',
    ],
    image: '/images/Solutions/global-foods.png',
    dark: false,
  },
  {
    num: '04',
    title: 'CUSTOM PRODUCT DEVELOPMENT',
    subtitle: 'PRIVATE LABEL & CUSTOMISED FOOD MANUFACTURING',
    description:
      'We collaborate with food brands, retailers and business partners to develop products aligned with their brand identity, target consumers and market requirements. From recipe customisation to manufacturing support, we help turn product concepts into market-ready food solutions.',
    listHeading: 'Our Capabilities:',
    bullets: [
      'Tailored recipes and flavour profiles',
      'Private-label and white-label manufacturing',
      'Product customisation for specific markets',
      'Formulation support for export-oriented products',
      'Customised product and packaging formats',
    ],
    image: '/images/Solutions/private-lable.png',
    dark: true,
  },
];

const scaleBullets = [
  'Scale food operations with greater efficiency',
  'Maintain consistent taste and product quality',
  'Reduce preparation complexity and skilled-labour dependency',
  'Optimise costs through standardised, centralised production',
  'Expand into new markets with convenient, shelf-stable formats',
];

/**
 * Page 05 – Solutions (/industry-solutions)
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
          breadcrumbs={[{ label: 'Solutions' }]}
          bottomFill="#FFFFFF"
        />

        {/* 02. Brochure Solutions & Services (01 - 04 + Built to Help Food Businesses Scale) */}
        <section className="bg-white py-14 lg:py-20">
          <Container>
            <div className="space-y-8">
              {brochureCapabilities.map((item) => (
                <article
                  key={item.num}
                  className={`grid grid-cols-1 overflow-hidden border border-[#E5E0D8] lg:grid-cols-12 ${
                    item.dark ? 'bg-[#741B20] text-white' : 'bg-white text-[#292725]'
                  }`}
                >
                  <div className="aspect-[16/11] w-full overflow-hidden lg:col-span-5 lg:aspect-auto">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7 sm:p-9 lg:col-span-7">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
                          item.dark ? 'text-white' : 'text-[#38651C]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <h2
                        className={`text-lg font-bold uppercase tracking-[0.04em] sm:text-xl ${
                          item.dark ? 'text-white' : 'text-[#38651C]'
                        }`}
                      >
                        {item.title}
                      </h2>
                    </div>

                    <p
                      className={`mt-2 text-[11.5px] font-semibold uppercase tracking-[0.12em] ${
                        item.dark ? 'text-[#B69A63]' : 'text-[#741B20]'
                      }`}
                    >
                      {item.subtitle}
                    </p>

                    <p
                      className={`mt-3.5 text-[14px] leading-[1.7] ${
                        item.dark ? 'text-white/90' : 'text-[#5C5752]'
                      }`}
                    >
                      {item.description}
                    </p>

                    <p
                      className={`mt-4 text-[13px] font-semibold ${
                        item.dark ? 'text-white' : 'text-[#292725]'
                      }`}
                    >
                      {item.listHeading}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {item.bullets.map((b) => (
                        <li
                          key={b}
                          className={`flex items-start gap-2 text-[13.5px] ${
                            item.dark ? 'text-white/90' : 'text-[#5C5752]'
                          }`}
                        >
                          <span className={item.dark ? 'text-[#B69A63]' : 'text-[#38651C]'}>&bull;</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            {/* Built to Help Food Businesses Scale */}
            <div className="mt-10 border border-[#E5E0D8] bg-white p-7 sm:p-9">
              <h3 className="text-[16px] font-bold uppercase tracking-[0.06em] text-[#B69A63]">
                BUILT TO HELP FOOD BUSINESSES SCALE
              </h3>
              <p className="mt-2 text-[14px] text-[#292725]">
                Foodverse Global works at the intersection of food manufacturing and food-system design, helping businesses:
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {scaleBullets.map((sb) => (
                  <li key={sb} className="flex items-start gap-2 text-[13.5px] text-[#5C5752]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38651C]" />
                    <span>{sb}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
