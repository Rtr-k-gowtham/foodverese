import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Download,
  Flame,
  Handshake,
  Layers,
  Maximize2,
  Play,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Store,
  Thermometer,
  Users,
  Utensils,
  UtensilsCrossed,
  Warehouse,
  X,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import Reveal from '../components/common/Reveal';
import {
  aboutContent,
  companyContact,
  featuredProducts,
  industrySolutions,
  manufacturingSteps,
  productCategories,
  trustHighlights,
  whyFoodverse,
} from '../data/homeData';

const iconMap = {
  UtensilsCrossed,
  ShieldCheck,
  SlidersHorizontal,
  Handshake,
  Flame,
  Layers,
  Thermometer,
  ChefHat,
  Building2,
  Utensils,
  Store,
  Users,
  Warehouse,
  ShoppingBag,
};

/**
 * Foodverse Global Phase 1 Home Page implementing all 12 corporate sections.
 */
const BROCHURE_PAGES = Array.from({ length: 17 }, (_, i) => i + 1);
const brochureImgUrl = (page) =>
  `/Foodverse%20Global%20Brochure%20-%20FINAL%20.pdf~/${page}.jpg`;

export default function Home() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [brochurePage, setBrochurePage] = useState(1);
  const [brochureModalOpen, setBrochureModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    requirement: 'B2B / HoReCa Supply',
  });

  useEffect(() => {
    if (!brochureModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setBrochureModalOpen(false);
      if (e.key === 'ArrowRight') setBrochurePage((p) => (p >= 17 ? 1 : p + 1));
      if (e.key === 'ArrowLeft') setBrochurePage((p) => (p <= 1 ? 17 : p - 1));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [brochureModalOpen]);

  const handleOpenCategoryQuote = (categoryTitle) => {
    setSelectedCategory(null);
    setFormState((prev) => ({
      ...prev,
      requirement: `Category Enquiry: ${categoryTitle}`,
    }));
    setQuoteModalOpen(true);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    setQuoteSubmitted(true);
  };

  const resetModal = () => {
    setQuoteModalOpen(false);
    setQuoteSubmitted(false);
    setFormState({
      name: '',
      company: '',
      email: '',
      requirement: 'B2B / HoReCa Supply',
    });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F5F0] text-[#292725]">
      {/* Section 01 – Header */}
      <Header onOpenQuote={() => setQuoteModalOpen(true)} />

      <main>
        {/* Section 02 – Hero (Full-Bleed Editorial Banner + Bottom-Left White Card) */}
        <section className="relative overflow-hidden border-b border-[#E5E0D8] bg-[#292725]">
          {/* Full-bleed Culinary Background Image */}
          <div className="relative min-h-[460px] w-full sm:min-h-[520px] lg:min-h-[580px]">
            <img
              src="/images/hero-culinary.jpg"
              alt="Authentic Indian curries, gravies, and culinary preparations by Foodverse Global"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            {/* Subtle bottom-left scrim only for crisp visual separation */}
            <div className="absolute inset-0 bg-[#292725]/15" />

            {/* Bottom-Left White Editorial Card */}
            <div className="relative z-10 flex min-h-[460px] items-end py-8 sm:min-h-[520px] sm:py-10 lg:min-h-[580px] lg:py-12">
              <Container>
                <div className="fv-hero-enter max-w-[540px] bg-white p-6 sm:p-8 lg:p-10">
                  <span className="inline-block rounded-[3px] bg-[#38651C] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
                    RTE &amp; RTC Food Solutions
                  </span>

                  <h1 className="mt-4 text-2xl font-semibold leading-[1.18] tracking-[-0.015em] text-[#292725] sm:text-3xl lg:text-[36px]">
                    Authentic Indian Flavours.{' '}
                    <span className="text-[#741B20]">Engineered for Business.</span>
                  </h1>

                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5C5752]">
                    Delivering authentic Ready-to-Eat and Ready-to-Cook food solutions
                    through culinary expertise, advanced manufacturing and customised
                    food partnerships.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Button href="#product-categories" variant="primary" size="md">
                      Explore Our Products
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outlineDark"
                      size="md"
                      onClick={() => setQuoteModalOpen(true)}
                    >
                      Partner With Us
                    </Button>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E5E0D8] pt-3.5 text-[12px] text-[#5C5752]">
                    <span>Retort Technology</span>
                    <span className="text-[#B69A63]">&bull;</span>
                    <span>60+ Culinary Solutions</span>
                    <span className="text-[#B69A63]">&bull;</span>
                    <span>Nagpur, India</span>
                  </div>
                </div>
              </Container>
            </div>
          </div>
        </section>

        {/* Section 03 – Trust Highlights */}
        <section className="border-b border-[#E5E0D8] bg-white">
          <Container>
            <div className="grid grid-cols-1 divide-y divide-[#E5E0D8] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {trustHighlights.map((item) => {
                const Icon = iconMap[item.icon] || ShieldCheck;
                return (
                  <div key={item.id} className="flex items-start gap-3.5 py-5 sm:px-5 lg:py-6 first:lg:pl-0 last:lg:pr-0">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-[#F7F5F0] text-[#741B20]">
                      <Icon className="h-4 w-4" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h2 className="text-[13.5px] font-semibold leading-snug text-[#292725]">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-[#5C5752]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Split Editorial Call-to-Action (Catalogue & Resources) */}
        <section className="border-b border-[#E5E0D8] bg-[#F7F5F0]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left: Heading, 3 Catalogue Book Mockups & Pill CTA */}
            <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 lg:py-16 xl:pl-24">
              <Reveal>
                <p className="font-cursive text-[16px] font-medium leading-none tracking-[0.02em] text-[#741B20]">
                  Business Resource Pack
                </p>
                <h2 className="mt-2 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#292725] sm:text-3xl lg:text-[34px]">
                  Foodverse Product Catalogue.
                </h2>
                <p className="mt-2.5 max-w-md text-[14.5px] leading-[1.6] text-[#5C5752]">
                  Explore our 60+ Ready-to-Eat and Ready-to-Cook gravies, regional
                  bases, and retort specifications tailored for commercial kitchens.
                </p>

                {/* Three-Up Unboxed Brochure Image Slider */}
                <div className="mt-7 flex max-w-[520px] items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setBrochurePage((p) => (p <= 1 ? 17 : p - 1))}
                    aria-label="Previous brochure pages"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5E0D8] bg-white text-[#292725] shadow-sm transition-colors hover:bg-[#741B20] hover:text-white cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="grid flex-1 grid-cols-3 gap-3 sm:gap-4">
                    {[0, 1, 2].map((offset) => {
                      const pageNum = ((brochurePage - 1 + offset) % 17) + 1;
                      return (
                        <img
                          key={pageNum}
                          src={brochureImgUrl(pageNum)}
                          alt={`Foodverse Global Brochure Page ${pageNum}`}
                          onClick={() => {
                            setBrochurePage(pageNum);
                            setBrochureModalOpen(true);
                          }}
                          className="h-auto w-full cursor-pointer rounded-[2px] bg-white object-contain shadow-md transition-transform duration-300 hover:-translate-y-1.5"
                          loading="lazy"
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setBrochurePage((p) => (p >= 17 ? 1 : p + 1))}
                    aria-label="Next brochure pages"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5E0D8] bg-white text-[#292725] shadow-sm transition-colors hover:bg-[#741B20] hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Pill CTA Buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="/Foodverse%20Global%20Brochure%20-%20FINAL%20.pdf"
                    download="Foodverse-Global-Brochure.pdf"
                    className="group inline-flex items-center gap-3 rounded-full border border-[#741B20]/35 bg-white py-1.5 pl-1.5 pr-6 text-[13.5px] font-semibold text-[#292725] transition-colors duration-200 hover:border-[#741B20] hover:bg-[#741B20] hover:text-white"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#741B20] text-white transition-colors group-hover:bg-white group-hover:text-[#741B20]">
                      <Download className="h-3.5 w-3.5" />
                    </span>
                    <span>Download Brochure</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setBrochureModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] hover:underline cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Full View
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Right: Foodverse Global Brochure Visual */}
            <div className="relative flex min-h-[380px] w-full items-center justify-center overflow-hidden bg-[#44090E] lg:min-h-[520px]">
              <img
                src="/images/cta-overhead-food.jpg"
                alt="Foodverse Global – Bringing Authentic Indian Food to Global Markets"
                className="max-h-[540px] w-full object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Section 04 – About Foodverse (Editorial Left Visual + Right Story & Checkmarks) */}
        <section id="about-foodverse" className="bg-white py-16 lg:py-24">
          <Container>
            <Reveal>
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                {/* Left: Tall Editorial Chef & Culinary Craft Photo */}
                <div className="lg:col-span-6">
                  <div className="aspect-[4/4.4] w-full overflow-hidden rounded-[4px] border border-[#E5E0D8] bg-white">
                    <img
                      src={aboutContent.image}
                      alt={aboutContent.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Right: Cursive Eyebrow, Two-Tone Headline, Copy & 3 Checkmarks */}
                <div className="lg:col-span-6">
                  <p className="font-cursive text-[17px] font-medium leading-none tracking-[0.02em] text-[#B69A63]">
                    About Foodverse Global
                  </p>

                  <h2 className="mt-2.5 text-2xl font-semibold leading-[1.18] tracking-[-0.015em] text-[#292725] sm:text-3xl lg:text-[36px]">
                    Bringing Authentic Food{' '}
                    <span className="text-[#741B20]/80">Experiences to Every Table.</span>
                  </h2>

                  <p className="mt-4 text-[14.5px] leading-[1.7] text-[#5C5752]">
                    {aboutContent.intro} {aboutContent.supporting}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {[
                      'Traditional Indian spice craft & authentic regional formulations',
                      'Advanced retort sterilization for 12+ months ambient shelf life',
                      'Dedicated B2B, HoReCa, and private-label manufacturing from Nagpur',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[14px] font-medium text-[#292725]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#741B20]" strokeWidth={2.2} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Button to="/about" variant="outlineDark" size="md">
                      {aboutContent.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* Section 05 – Product Categories (3-Column Editorial Spotlight Grid) */}
        <section id="product-categories" className="border-y border-[#E5E0D8] bg-[#F7F5F0] py-16 lg:py-20">
          <Container>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeading
                label="Category Portfolio"
                title="Our Food Portfolio"
                description="Discover a diverse range of authentic Indian food preparations developed for professional kitchens, food businesses and retail markets."
              />
              <a
                href="#featured-products"
                className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-medium text-[#741B20] hover:underline"
              >
                View Featured Products
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Top 5 Categories in 3-Column Editorial Spotlight */}
            <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8">
              {/* Left Column: 2 Stacked Categories */}
              <div className="space-y-8 lg:col-span-3">
                {productCategories.slice(1, 3).map((category, idx) => (
                  <Reveal key={category.id} delay={idx * 70}>
                    <article
                      onClick={() => setSelectedCategory(category)}
                      className="group cursor-pointer"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden border border-[#E5E0D8] bg-white">
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                      </div>
                      <div className="mt-3.5">
                        <span className="inline-block rounded-[3px] bg-[#38651C] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                          {category.items?.length || 0} Products
                        </span>
                        <h3 className="mt-2 text-[16px] font-semibold leading-snug text-[#292725] transition-colors group-hover:text-[#741B20]">
                          {category.title}
                        </h3>
                        <p className="mt-1.5 text-[11.5px] text-[#5C5752]">
                          {category.packFormats}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              {/* Center Column: Large Spotlight Category */}
              {productCategories[0] && (
                <div className="lg:col-span-6">
                  <Reveal>
                    <article
                      onClick={() => setSelectedCategory(productCategories[0])}
                      className="group cursor-pointer border border-[#E5E0D8] bg-white p-4 sm:p-5"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5E0D8]">
                        <img
                          src={productCategories[0].image}
                          alt={productCategories[0].imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      </div>

                      <div className="mt-5">
                        <span className="inline-block rounded-[3px] bg-[#38651C] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white">
                          Core Range &middot; {productCategories[0].items?.length || 0} Products
                        </span>

                        <p className="mt-2.5 text-[12px] text-[#5C5752]">
                          {productCategories[0].packFormats} &bull; Ambient Retort Sterilized
                        </p>

                        <h3 className="mt-2 text-xl font-semibold text-[#292725] transition-colors group-hover:text-[#741B20] sm:text-2xl">
                          {productCategories[0].title}
                        </h3>

                        <p className="mt-2.5 text-[14px] leading-[1.7] text-[#5C5752]">
                          {productCategories[0].description} Built for commercial kitchens,
                          multi-outlet QSR chains, and institutional catering teams seeking
                          authentic flavour with consistent batch yield and zero prep wastage.
                        </p>

                        <div className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] group-hover:underline">
                          Explore category
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </div>
              )}

              {/* Right Column: 2 Stacked Categories */}
              <div className="space-y-8 lg:col-span-3">
                {productCategories.slice(3, 5).map((category, idx) => (
                  <Reveal key={category.id} delay={idx * 70}>
                    <article
                      onClick={() => setSelectedCategory(category)}
                      className="group cursor-pointer"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden border border-[#E5E0D8] bg-white">
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                      </div>
                      <div className="mt-3.5">
                        <span className="inline-block rounded-[3px] bg-[#38651C] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                          {category.items?.length || 0} Products
                        </span>
                        <h3 className="mt-2 text-[16px] font-semibold leading-snug text-[#292725] transition-colors group-hover:text-[#741B20]">
                          {category.title}
                        </h3>
                        <p className="mt-1.5 text-[11.5px] text-[#5C5752]">
                          {category.packFormats}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Remaining 3 Categories Row */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E5E0D8] pt-8 sm:grid-cols-3">
              {productCategories.slice(5).map((category, idx) => (
                <Reveal key={category.id} delay={idx * 70}>
                  <article
                    onClick={() => setSelectedCategory(category)}
                    className="group flex cursor-pointer items-center gap-4 border border-[#E5E0D8] bg-white p-3.5 transition-colors hover:border-[#B69A63]"
                  >
                    <div className="h-20 w-24 shrink-0 overflow-hidden bg-[#E5E0D8]">
                      <img
                        src={category.image}
                        alt={category.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-[3px] bg-[#38651C] px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white">
                        {category.items?.length || 0} Products
                      </span>
                      <h3 className="mt-1.5 truncate text-[15px] font-semibold text-[#292725] group-hover:text-[#741B20]">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[#741B20] group-hover:underline">
                        Explore category &rarr;
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 06 – Featured Products (Editorial Two-Column Showcase) */}
        <section id="featured-products" className="bg-white py-16 lg:py-20">
          <Container>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionHeading
                label="Signature Formulations"
                title="Crafted for Consistency. Inspired by Tradition."
                description="Selected culinary staples from our commercial and retail product lines, manufactured for uniform taste and dependable kitchen yield."
              />
            </div>

            {featuredProducts.length > 0 && (
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Primary Featured Product */}
                <div className="lg:col-span-6">
                  <div className="border-b border-dashed border-[#B69A63]/70 pb-3">
                    <p className="font-cursive text-[16px] font-medium leading-none tracking-[0.02em] text-[#741B20]">
                      All Products
                    </p>
                    <h3 className="mt-0.5 text-[18px] font-semibold uppercase tracking-[0.06em] text-[#292725]">
                      Featured Product
                    </h3>
                  </div>

                  <Reveal>
                    <article
                      onClick={() => setQuoteModalOpen(true)}
                      className="group mt-6 cursor-pointer"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden border border-[#E5E0D8] bg-white">
                        <img
                          src={featuredProducts[0].image}
                          alt={featuredProducts[0].imageAlt}
                          className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                            featuredProducts[0].image.includes('/product')
                              ? 'object-contain p-5'
                              : 'object-cover'
                          }`}
                          loading="lazy"
                        />
                      </div>

                      <div className="mt-4">
                        <span className="inline-block rounded-[3px] bg-[#38651C] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white">
                          {featuredProducts[0].category}
                        </span>

                        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11.5px] text-[#5C5752]">
                          <span>Retort Pouch</span>
                          <span className="text-[#B69A63]">&bull;</span>
                          <span>12+ Months Shelf Life</span>
                          <span className="text-[#B69A63]">&bull;</span>
                          <span>1 kg / Retail</span>
                        </div>

                        <h4 className="mt-2 text-xl font-semibold text-[#292725] transition-colors group-hover:text-[#741B20]">
                          {featuredProducts[0].name}
                        </h4>

                        <p className="mt-2 text-[14px] leading-[1.65] text-[#5C5752]">
                          {featuredProducts[0].description}
                        </p>

                        <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] group-hover:underline">
                          Request Product Specification
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </article>
                  </Reveal>
                </div>

                {/* Right Column: Stacked Popular Products */}
                <div className="lg:col-span-6">
                  <div className="border-b border-dashed border-[#B69A63]/70 pb-3">
                    <p className="font-cursive text-[16px] font-medium leading-none tracking-[0.02em] text-[#741B20]">
                      Culinary Range
                    </p>
                    <h3 className="mt-0.5 text-[18px] font-semibold uppercase tracking-[0.06em] text-[#292725]">
                      Popular Products
                    </h3>
                  </div>

                  <div className="mt-6 space-y-6">
                    {featuredProducts.slice(1, 4).map((product, idx) => (
                      <Reveal key={product.id} delay={idx * 80}>
                        <article
                          onClick={() => setQuoteModalOpen(true)}
                          className="group flex cursor-pointer flex-col gap-4 border-b border-[#E5E0D8] pb-6 last:border-b-0 last:pb-0 sm:flex-row sm:items-center"
                        >
                          <div className="aspect-[4/3] w-full shrink-0 overflow-hidden border border-[#E5E0D8] bg-white sm:w-40">
                            <img
                              src={product.image}
                              alt={product.imageAlt}
                              className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                                product.image.includes('/product')
                                  ? 'object-contain p-2.5'
                                  : 'object-cover'
                              }`}
                              loading="lazy"
                            />
                          </div>

                          <div className="flex-1">
                            <span className="inline-block rounded-[3px] bg-[#38651C] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                              {product.category}
                            </span>

                            <div className="mt-2 flex flex-wrap items-center gap-2 text-[11.5px] text-[#5C5752]">
                              <span>Ambient Retort</span>
                              <span className="text-[#B69A63]">&bull;</span>
                              <span>No Preservatives</span>
                            </div>

                            <h4 className="mt-1.5 text-[16.5px] font-semibold text-[#292725] transition-colors group-hover:text-[#741B20]">
                              {product.name}
                            </h4>

                            <p className="mt-1 line-clamp-2 text-[13px] leading-[1.55] text-[#5C5752]">
                              {product.description}
                            </p>
                          </div>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </Container>
        </section>

        {/* Section 07 – Why Foodverse */}
        <section className="border-y border-[#E5E0D8] bg-white py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <SectionHeading
                  label="The Foodverse Advantage"
                  title="Built for Culinary Precision at Scale."
                  description="We bridge authentic regional Indian cooking with disciplined industrial food manufacturing."
                />
              </div>

              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 border-t border-l border-[#E5E0D8] sm:grid-cols-2">
                  {whyFoodverse.map((feature) => {
                    const Icon = iconMap[feature.icon] || Flame;
                    return (
                      <div
                        key={feature.id}
                        className="border-b border-r border-[#E5E0D8] p-6 lg:p-7"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-[3px] bg-[#741B20]/10 text-[#741B20]">
                          <Icon className="h-4 w-4" strokeWidth={1.8} />
                        </div>
                        <h3 className="mt-4 text-[16px] font-semibold text-[#292725]">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-[13.5px] leading-[1.65] text-[#5C5752]">
                          {feature.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Section 08 – Manufacturing Technology */}
        <section id="manufacturing-technology" className="py-16 lg:py-20">
          <Container>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <SectionHeading
                  label="Retort Processing"
                  title="Technology That Preserves Convenience and Quality."
                  description="Our Butibori manufacturing facility uses calibrated retort sterilization inside multi-layer aluminum pouches to lock in natural flavour and ensure extended room-temperature shelf life without chemical preservatives."
                />
              </div>
              <div className="lg:col-span-6">
                <div className="border border-[#E5E0D8] bg-white p-2">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img
                      src="/images/retort-manufacturing.jpg"
                      alt="Modern stainless steel food manufacturing and retort processing facility"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 5-Step Horizontal Process Timeline */}
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {manufacturingSteps.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 75}>
                  <div className="relative flex h-full flex-col border border-[#E5E0D8] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#741B20]/40">
                    <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3">
                      <span className="text-[12px] font-bold tracking-[0.08em] text-[#741B20]">
                        STEP {item.step}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#38651C]" />
                    </div>
                    <h3 className="mt-4 text-[15px] font-semibold text-[#292725]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#5C5752]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* Section 09 – Industry Solutions */}
        <section id="industry-solutions" className="border-y border-[#E5E0D8] bg-white py-16 lg:py-20">
          <Container>
            <SectionHeading
              label="B2B & Institutional Sectors"
              title="Food Solutions for Every Business."
              description="Tailored pack formats and culinary bases designed to support operational efficiency across hospitality, foodservice, and retail."
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {industrySolutions.map((segment, idx) => {
                const Icon = iconMap[segment.icon] || Building2;
                return (
                  <Reveal key={segment.id} delay={(idx % 3) * 70}>
                    <div className="flex h-full items-start gap-4 border border-[#E5E0D8] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#741B20]/40">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-[#E5E0D8] bg-white text-[#38651C]">
                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                      </div>
                      <div>
                        <h3 className="text-[15.5px] font-semibold text-[#292725]">
                          {segment.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5C5752]">
                          {segment.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Centered Video Showcase Section */}
        <section className="relative overflow-hidden border-t border-[#E5E0D8] bg-white py-16 lg:py-20">
          {/* Subtle Left & Right Culinary Spice Framing Accents */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-56 opacity-35 lg:block">
            <img
              src="/images/cat-sauces.jpg"
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/75 to-white" />
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-56 opacity-35 lg:block">
            <img
              src="/images/cat-chutneys.jpg"
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-white/75 to-white" />
          </div>

          <Container className="relative z-10">
            <Reveal>
              <div className="mx-auto max-w-[680px]">
                <div
                  onClick={() => setVideoModalOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setVideoModalOpen(true);
                  }}
                  aria-label="Play Foodverse Culinary and Retort Showcase"
                  className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden border border-[#E5E0D8] bg-[#292725] shadow-sm"
                >
                  <img
                    src="/images/hero-culinary.jpg"
                    alt="Foodverse Global Culinary Preparation & Retort Showcase"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#292725]/20 transition-colors duration-300 group-hover:bg-[#292725]/30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#741B20] shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-center text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#292725]">
                  Foodverse Culinary &amp; Retort Showcase
                </p>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* Section 11 – Final Enquiry CTA */}
        <section id="final-enquiry" className="bg-[#F7F5F0] py-16 lg:py-20">
          <Container>
            <div className="flex flex-col items-start justify-between gap-6 border border-[#E5E0D8] bg-white p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38651C]">
                  Business Enquiries
                </p>
                <h2 className="mt-2 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#292725] sm:text-3xl">
                  Let&apos;s Build Better Food Solutions Together.
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5C5752]">
                  Connect with Foodverse Global to discuss your manufacturing and
                  business requirements.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setQuoteModalOpen(true)}
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>

      {/* Section 12 – Footer */}
      <Footer />

      {/* Video / Culinary & Retort Showcase Modal */}
      {videoModalOpen && (
        <div
          className="fv-modal-enter fixed inset-0 z-50 flex items-center justify-center bg-[#292725]/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Foodverse Culinary & Retort Showcase"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden border border-[#E5E0D8] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E5E0D8] bg-[#741B20] px-5 py-3 text-white">
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em]">
                Foodverse Culinary &amp; Retort Showcase
              </span>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="p-1 text-white/80 hover:text-white cursor-pointer"
                aria-label="Close showcase"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="aspect-[16/10] bg-[#292725] md:col-span-7 md:aspect-auto">
                <img
                  src="/images/retort-manufacturing.jpg"
                  alt="Foodverse Global Retort Processing Facility"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-6 md:col-span-5">
                <div>
                  <p className="font-cursive text-[17px] font-medium text-[#741B20]">
                    Behind the Kitchen
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#292725]">
                    From Authentic Kettle Cooking to Retort Sterilization
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#5C5752]">
                    Inside our Butibori, Nagpur plant, traditional whole-spice cooking is sealed in multi-layer aluminum pouches and sterilized via industrial autoclaves for 12+ months of ambient shelf life without preservatives.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#E5E0D8] pt-4">
                  <Button to="/manufacturing-quality" variant="primary" size="sm">
                    Explore Manufacturing
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="outlineDark"
                    size="sm"
                    onClick={() => {
                      setVideoModalOpen(false);
                      setQuoteModalOpen(true);
                    }}
                  >
                    Request Samples
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-View Brochure Slider Modal */}
      {brochureModalOpen && (
        <div
          className="fv-modal-enter fixed inset-0 z-50 flex flex-col bg-[#292725]/92 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Foodverse Global Brochure Full View"
          onClick={() => setBrochureModalOpen(false)}
        >
          {/* Top Bar */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 border-b border-white/15 pb-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B69A63]">
                Foodverse Global Brochure
              </p>
              <p className="text-[14px] font-medium">
                Page {brochurePage} of 17
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="/Foodverse%20Global%20Brochure%20-%20FINAL%20.pdf"
                download="Foodverse-Global-Brochure.pdf"
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#741B20] px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#5B1418]"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
              <button
                type="button"
                onClick={() => setBrochureModalOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-white/20 text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close brochure full view"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center Image Viewer + Arrows */}
          <div
            className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBrochurePage((p) => (p <= 1 ? 17 : p - 1))}
              aria-label="Previous brochure page"
              className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#292725] shadow-md transition-colors hover:bg-[#741B20] hover:text-white sm:left-4 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={brochureImgUrl(brochurePage)}
              alt={`Foodverse Global Brochure Page ${brochurePage}`}
              className="max-h-[68vh] w-auto max-w-full rounded-[2px] bg-white object-contain shadow-xl"
            />

            <button
              type="button"
              onClick={() => setBrochurePage((p) => (p >= 17 ? 1 : p + 1))}
              aria-label="Next brochure page"
              className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#292725] shadow-md transition-colors hover:bg-[#741B20] hover:text-white sm:right-4 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center gap-2 overflow-x-auto border-t border-white/15 pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            {BROCHURE_PAGES.map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setBrochurePage(page)}
                className={`relative h-14 w-11 shrink-0 overflow-hidden border-2 transition-all cursor-pointer ${
                  brochurePage === page
                    ? 'border-[#B69A63] opacity-100'
                    : 'border-transparent opacity-55 hover:opacity-90'
                }`}
                aria-label={`View page ${page}`}
              >
                <img
                  src={brochureImgUrl(page)}
                  alt={`Page ${page} thumbnail`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Full Category Detail Modal (Cutout Preview) */}
      {selectedCategory && (
        <div
          className="fv-modal-enter fixed inset-0 z-50 flex items-center justify-center bg-[#292725]/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
          onClick={() => setSelectedCategory(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden border border-[#E5E0D8] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="bg-white p-4 md:col-span-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E5E0D8]">
                <div className="aspect-[4/3] w-full overflow-hidden border border-[#E5E0D8] bg-white">
                  <img
                    src={selectedCategory.image}
                    alt={selectedCategory.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 border-t border-[#E5E0D8] pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#38651C]">
                    Available Format
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#292725]">
                    {selectedCategory.packFormats}
                  </p>
                </div>
              </div>

              <div className="p-6 md:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#741B20]">
                        Product Category
                      </p>
                      <h3
                        id="category-modal-title"
                        className="mt-1 text-xl font-semibold text-[#292725]"
                      >
                        {selectedCategory.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(null)}
                      className="p-1 text-[#5C5752] hover:text-[#292725] cursor-pointer"
                      aria-label="Close category preview"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <p className="mt-3 text-[13.5px] leading-[1.65] text-[#5C5752]">
                    {selectedCategory.description}
                  </p>

                  {selectedCategory.items && (
                    <div className="mt-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#292725]">
                        Key Products in This Range
                      </p>
                      <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {selectedCategory.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-[13px] text-[#292725]"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#38651C]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E0D8] pt-4">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => handleOpenCategoryQuote(selectedCategory.title)}
                  >
                    Request Quote for Range
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outlineDark"
                    size="md"
                    onClick={() => setSelectedCategory(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Enquiry Modal */}
      {quoteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292725]/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <div className="w-full max-w-md border border-[#E5E0D8] bg-white p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E0D8] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#741B20]">
                  Foodverse Global
                </p>
                <h3 id="quote-modal-title" className="mt-1 text-lg font-semibold text-[#292725]">
                  Request a Business Quote
                </h3>
              </div>
              <button
                type="button"
                onClick={resetModal}
                className="p-1 text-[#5C5752] hover:text-[#292725] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {quoteSubmitted ? (
              <div className="py-6 text-center">
                <p className="text-[15px] font-semibold text-[#38651C]">
                  Thank you for your enquiry.
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5C5752]">
                  Our business team in Nagpur will respond shortly, or you may reach us
                  directly at{' '}
                  <a
                    href={`mailto:${companyContact.email}`}
                    className="font-medium text-[#741B20] underline"
                  >
                    {companyContact.email}
                  </a>{' '}
                  or {companyContact.phone}.
                </p>
                <div className="mt-5">
                  <Button variant="primary" size="sm" onClick={resetModal}>
                    Close
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-[12px] font-medium text-[#292725]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#292725]">
                    Company / Kitchen Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    placeholder="Company or restaurant name"
                    className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#292725]">
                    Business Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@company.com"
                    className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#292725]">
                    Requirement Type
                  </label>
                  <select
                    value={formState.requirement}
                    onChange={(e) => setFormState({ ...formState, requirement: e.target.value })}
                    className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
                  >
                    <option>B2B / HoReCa Supply</option>
                    <option>Private Label Manufacturing</option>
                    <option>Custom Recipe Development</option>
                    <option>Retail / Export Distribution</option>
                  </select>
                </div>
                <div className="pt-2">
                  <Button type="submit" variant="primary" size="md" className="w-full">
                    Submit Enquiry
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
