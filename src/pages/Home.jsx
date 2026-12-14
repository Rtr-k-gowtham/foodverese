import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Flame,
  Maximize2,
  Package,
  Play,
  Send,
  ShieldCheck,
  Utensils,
  X,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import Reveal from '../components/common/Reveal';
import SectionTitleTwo from '../components/common/SectionTitleTwo';
import ImageHoverOverlay from '../components/common/ImageHoverOverlay';
import PostMetaRow from '../components/common/PostMetaRow';
import ScrollToTopButton from '../components/common/ScrollToTopButton';
import SolutionsGrid from '../components/common/SolutionsGrid';
import {
  aboutContent,
  companyContact,
  culinaryInsights,
  featuredProducts,
  heroSlides,
  industryShowcaseGrid,
  instagramGallery,
  popularCarouselItems,
  productCategories,
} from '../data/homeData';
import { catalogueProducts } from '../data/productsData';

const gravyPouches = catalogueProducts.filter((p) => p.image.includes('/product/'));

const BROCHURE_PAGES = Array.from({ length: 17 }, (_, i) => i + 1);
const brochureImgUrl = (page) =>
  `/Foodverse%20Global%20Brochure%20-%20FINAL%20.pdf~/${page}.jpg`;

/**
 * Foodverse Global Home Page implementing the exact theme, colors, and section layout
 * of foodily/index-3.php (#de9190 rose, #91ad41 olive, #beb996 sage, #27272f charcoal).
 */
export default function Home() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [igIndex, setIgIndex] = useState(0);
  const [popularIndex, setPopularIndex] = useState(0);
  const [gravyIdx, setGravyIdx] = useState(0);
  const [gravyPaused, setGravyPaused] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  const [brochurePage, setBrochurePage] = useState(1);
  const [brochureModalOpen, setBrochureModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    requirement: 'B2B / HoReCa Supply',
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (gravyPaused || gravyPouches.length === 0) return;
    const timer = setInterval(() => {
      setGravyIdx((prev) => (prev + 1) % gravyPouches.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [gravyPaused]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setBrochureModalOpen(false);
        setVideoModalOpen(false);
        setSelectedCategory(null);
        setLightboxImage(null);
        setQuoteModalOpen(false);
      }
      if (brochureModalOpen) {
        if (e.key === 'ArrowRight') setBrochurePage((p) => (p >= 17 ? 1 : p + 1));
        if (e.key === 'ArrowLeft') setBrochurePage((p) => (p <= 1 ? 17 : p - 1));
      }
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

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSent(true);
    setNewsletterEmail('');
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

  const getCarouselSlice = (items, startIndex, count) =>
    Array.from({ length: count }, (_, offset) => items[(startIndex + offset) % items.length]);

  const activeSlide = heroSlides[heroIndex];
  const visibleIgItems = getCarouselSlice(instagramGallery, igIndex, 6);
  const visiblePopularItems = getCarouselSlice(popularCarouselItems, popularIndex, 4);

  return (
    <div id="top" className="min-h-screen bg-white text-[#27272f]">
      {/* Header Style Three */}
      <Header onOpenQuote={() => setQuoteModalOpen(true)} />

      <main>
        {/* 1. Banner Section Three */}
        <section className="relative overflow-hidden bg-[#27272f]">
          <div className="relative min-h-[540px] w-full sm:min-h-[600px] lg:min-h-[660px]">
            {heroSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  idx === heroIndex ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/25" />
              </div>
            ))}

            <div className="relative z-10 flex min-h-[540px] items-center pb-28 pt-12 sm:min-h-[600px] sm:pb-32 lg:min-h-[660px] lg:pb-36">
              <Container>
                <div className="fv-hero-enter max-w-[475px] rounded-[4px] bg-white p-8 shadow-xl sm:p-12">
                  <span className="inline-block rounded-[8px] bg-[#91ad41] px-[22px] py-[2px] text-[12px] font-normal uppercase text-white">
                    {activeSlide.category}
                  </span>

                  <h1 className="mt-4 text-2xl font-semibold leading-[1.3] text-[#27272f] sm:text-[30px]">
                    <Link
                      to={activeSlide.to}
                      className="transition-colors duration-300 hover:text-[#91ad41]"
                    >
                      {activeSlide.title}
                    </Link>
                  </h1>

                  <PostMetaRow items={activeSlide.meta} className="mt-4" />
                </div>
              </Container>
            </div>

            {/* Subtle Slide Controls */}
            <div className="absolute bottom-24 right-5 z-20 flex items-center gap-2 sm:bottom-28 sm:right-8 lg:bottom-32">
              <button
                type="button"
                onClick={() =>
                  setHeroIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
                }
                aria-label="Previous hero slide"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#27272f] shadow-md transition-colors hover:bg-[#de9190] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5 px-1">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === heroIndex ? 'w-6 bg-white' : 'w-2 bg-white/55 hover:bg-white/85'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setHeroIndex((prev) => (prev + 1) % heroSlides.length)}
                aria-label="Next hero slide"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#27272f] shadow-md transition-colors hover:bg-[#de9190] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 2. Newsletter Section (#f7f7f7 pill inside 20px #e0e4da border, #e09897 icon, #de9190 -> #91ad41 btn) */}
        <section className="relative z-20 -mt-16 pb-14 sm:-mt-20 lg:pb-20">
          <Container>
            <div className="rounded-[40px] border-[14px] border-[#e0e4da] bg-[#f7f7f7] px-6 py-6 sm:border-[20px] sm:px-9 lg:rounded-[120px] lg:px-10 lg:py-6">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                {/* Left Title Column */}
                <div className="lg:col-span-6">
                  <div className="relative flex items-center gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#e4e5e5] bg-transparent text-[#e09897]">
                      <Send className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-[22px] font-bold leading-[1.3] text-[#27272f] sm:text-[24px]">
                        Join Our Newsletter
                      </h2>
                      <p className="mt-1 text-[14px] text-[#5e5e5e]">
                        We&apos;ll keep you posted on new RTE/RTC launches and updates!
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Email Form Column */}
                <div className="lg:col-span-6">
                  {newsletterSent ? (
                    <div className="flex h-[72px] items-center justify-between rounded-[50px] border border-[#91ad41]/40 bg-white px-7 text-[14px] font-medium text-[#91ad41]">
                      <span>Subscribed! Our Nagpur B2B desk will keep you updated.</span>
                      <button
                        type="button"
                        onClick={() => setNewsletterSent(false)}
                        className="ml-3 text-[12px] font-semibold text-[#de9190] hover:underline cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="relative">
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="Enter Your E-mail ..."
                        aria-label="Enter your business email"
                        className="h-[72px] w-full rounded-[50px] border border-[#f0f0f0] bg-white pl-8 pr-48 text-[14px] tracking-[1px] text-[#111111] placeholder:text-[#959595] focus:border-[#de9190] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="group absolute right-[5px] top-[6px] bottom-[5px] inline-flex items-center rounded-[50px] bg-[#de9190] pl-[7px] pr-[35px] text-[16px] font-medium capitalize text-white transition-colors duration-300 hover:bg-[#91ad41] cursor-pointer"
                      >
                        <span className="mr-[22px] flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#de9190] transition-colors group-hover:text-[#91ad41]">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                        <span className="hidden sm:inline">Subscribe</span>
                        <span className="sm:hidden">Join</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 3. Fluid Section Two (white bg, #e8e8e8 watermark, #de9190 btn-style-two) */}
        <section className="relative overflow-hidden border-y border-[#efefef] bg-white">
          <div
            aria-hidden="true"
            className="font-cursive pointer-events-none absolute bottom-16 left-4 z-0 select-none text-[120px] leading-none text-[#e8e8e8] opacity-50 sm:text-[180px] lg:text-[240px]"
          >
            Product book
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            {/* Left Content Column */}
            <div className="flex flex-col justify-center px-6 py-20 sm:px-12 lg:col-span-6 lg:py-28 xl:pl-24 xl:pr-14">
              <Reveal>
                <h2 className="font-cursive text-[44px] leading-[1.2] text-[#27272f] sm:text-[48px]">
                  Foodverse product catalogue!
                </h2>
                <p className="mt-2.5 max-w-lg text-[14px] leading-[1.8] text-[#5e5e5e]">
                  Get your copy of Foodverse Global&apos;s catalogue featuring 60+ Ready-to-Eat
                  and Ready-to-Cook gravies, regional bases, and retort specifications!
                </p>

                {/* Three-Up Brochure Book Mockup Slider (.book-list) */}
                <div className="mt-7 flex max-w-[520px] items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setBrochurePage((p) => (p <= 1 ? 17 : p - 1))}
                    aria-label="Previous brochure pages"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e0e4da] bg-white text-[#27272f] shadow-sm transition-colors hover:bg-[#de9190] hover:text-white cursor-pointer"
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
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e0e4da] bg-white text-[#27272f] shadow-sm transition-colors hover:bg-[#de9190] hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Pill Button (.btn-style-two) + Full View */}
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="/Foodverse%20Global%20Brochure%20-%20FINAL%20.pdf"
                    download="Foodverse-Global-Brochure.pdf"
                    className="group inline-flex items-center rounded-[50px] border border-[#de9190] bg-transparent py-[6px] pl-[7px] pr-[35px] text-[16px] font-medium capitalize text-[#27272f] transition-colors duration-300 hover:bg-[#de9190] hover:text-white"
                  >
                    <span className="mr-[22px] flex h-12 w-12 items-center justify-center rounded-full bg-[#de9190] text-white transition-colors duration-300 group-hover:bg-[#111111]">
                      <Download className="h-4 w-4" />
                    </span>
                    <span>Download Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setBrochureModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#de9190] hover:text-[#91ad41] hover:underline cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                    Full View
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Right Full-Bleed Image Column */}
            <div className="relative flex min-h-[380px] w-full items-center justify-center overflow-hidden bg-[#27272f] lg:col-span-6 lg:min-h-[540px]">
              <img
                src="/images/cta-overhead-food.jpg"
                alt="Foodverse Global – Bringing Authentic Indian Food to Global Markets"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* 4. Recipe Section Three (Featured Product Left + 3 Recent Formulations Right) */}
        <section id="featured-products" className="bg-white py-24">
          <Container>
            {featuredProducts.length > 0 && (
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Featured Product */}
                <div className="lg:col-span-6">
                  <SectionTitleTwo
                    eyebrow="all post"
                    title="Featured Formulations"
                    className="mb-14"
                  />

                  <Reveal>
                    <article
                      onClick={() => setQuoteModalOpen(true)}
                      className="group cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#f0f0f0] bg-white">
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
                        <ImageHoverOverlay
                          ariaLabel={`Zoom ${featuredProducts[0].name}`}
                          onZoom={() =>
                            setLightboxImage({
                              src: featuredProducts[0].image,
                              title: featuredProducts[0].name,
                              category: featuredProducts[0].category,
                            })
                          }
                        />
                      </div>

                      <div className="pt-7">
                        <span className="inline-block rounded-[8px] bg-[#91ad41] px-[18px] py-[2px] text-[12px] font-normal uppercase text-white">
                          {featuredProducts[0].category}
                        </span>

                        <PostMetaRow
                          items={['Retort Pouch', '12+ Months Shelf Life', '1 kg / Retail']}
                          className="mt-4"
                        />

                        <h3 className="mt-2.5 text-[18px] font-semibold text-[#27272f] transition-colors duration-300 group-hover:text-[#91ad41]">
                          {featuredProducts[0].name}
                        </h3>

                        <p className="mt-2 text-[14px] leading-[1.8] text-[#5e5e5e]">
                          {featuredProducts[0].description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                </div>

                {/* Right Column: Recent Formulations */}
                <div className="lg:col-span-6">
                  <SectionTitleTwo
                    eyebrow="all post"
                    title="Recent Formulations"
                    className="mb-14"
                  />

                  <div className="space-y-6">
                    {featuredProducts.slice(1, 4).map((product, idx) => (
                      <Reveal key={product.id} delay={idx * 80}>
                        <article
                          onClick={() => setQuoteModalOpen(true)}
                          className="group flex cursor-pointer flex-col gap-6 sm:flex-row sm:items-start"
                        >
                          <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border border-[#f0f0f0] bg-white sm:w-[220px]">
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
                            <ImageHoverOverlay
                              ariaLabel={`Zoom ${product.name}`}
                              onZoom={() =>
                                setLightboxImage({
                                  src: product.image,
                                  title: product.name,
                                  category: product.category,
                                })
                              }
                            />
                          </div>

                          <div className="flex-1 pt-0.5">
                            <span className="inline-block rounded-[8px] bg-[#91ad41] px-[18px] py-[2px] text-[12px] font-normal uppercase text-white">
                              {product.category}
                            </span>

                            <PostMetaRow
                              items={['Ambient Retort', 'No Preservatives', 'HoReCa Ready']}
                              className="mt-3.5"
                            />

                            <h3 className="mt-2 text-[18px] font-semibold text-[#27272f] transition-colors duration-300 group-hover:text-[#91ad41]">
                              {product.name}
                            </h3>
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

        {/* 5. Instagram Post Section (Visual Showcase Carousel) */}
        <section className="bg-white pb-24">
          <Container>
            <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionTitleTwo eyebrow="all post" title="@ foodverseglobal" />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setIgIndex((prev) => (prev - 1 + instagramGallery.length) % instagramGallery.length)
                  }
                  aria-label="Previous gallery items"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efefef] bg-white text-[#27272f] transition-colors hover:border-[#de9190] hover:bg-[#de9190] hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIgIndex((prev) => (prev + 1) % instagramGallery.length)}
                  aria-label="Next gallery items"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efefef] bg-white text-[#27272f] transition-colors hover:border-[#de9190] hover:bg-[#de9190] hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {visibleIgItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() =>
                    setLightboxImage({
                      src: item.image,
                      title: item.title,
                      category: item.category,
                    })
                  }
                  className="group relative aspect-square cursor-pointer overflow-hidden bg-[#f7f7f7]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <ImageHoverOverlay
                    variant="square"
                    ariaLabel={`View ${item.title}`}
                    onZoom={() =>
                      setLightboxImage({
                        src: item.image,
                        title: item.title,
                        category: item.category,
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 6. News Section Two (3-Column Editorial Spotlight Grid — Our Food Portfolio) */}
        <section id="product-categories" className="scroll-mt-24 bg-white pb-6">
          <Container>
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <SectionTitleTwo eyebrow="category portfolio" title="Our Food Portfolio" />
              <Link
                to="/products"
                className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#de9190] hover:text-[#91ad41] hover:underline"
              >
                Browse All 60+ Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8">
              {/* Left Column: 2 Stacked Categories */}
              <div className="space-y-8 lg:col-span-3">
                {productCategories.slice(1, 3).map((category, idx) => (
                  <Reveal key={category.id} delay={idx * 70}>
                    <article
                      onClick={() => setSelectedCategory(category)}
                      className="group cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f7f7f7]">
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                        <ImageHoverOverlay
                          ariaLabel={`Preview ${category.title}`}
                          onZoom={() =>
                            setLightboxImage({
                              src: category.image,
                              title: category.title,
                              category: `${category.items?.length || 0} Products`,
                            })
                          }
                        />
                      </div>
                      <div className="pt-6">
                        <span className="inline-block rounded-[8px] bg-[#91ad41] px-[18px] py-[2px] text-[12px] font-normal uppercase text-white">
                          {category.items?.length || 0} Products
                        </span>
                        <h3 className="mt-3 text-[18px] font-semibold leading-snug text-[#27272f] transition-colors duration-300 group-hover:text-[#91ad41]">
                          {category.title}
                        </h3>
                        <PostMetaRow items={[category.packFormats]} className="mt-2.5" />
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              {/* Middle Column: Large Spotlight Category */}
              {productCategories[0] && (
                <div className="lg:col-span-6">
                  <Reveal>
                    <article
                      onClick={() => setSelectedCategory(productCategories[0])}
                      className="group cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f7f7f7]">
                        <img
                          src={productCategories[0].image}
                          alt={productCategories[0].imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                        <ImageHoverOverlay
                          ariaLabel={`Preview ${productCategories[0].title}`}
                          onZoom={() =>
                            setLightboxImage({
                              src: productCategories[0].image,
                              title: productCategories[0].title,
                              category: 'Core Range',
                            })
                          }
                        />
                      </div>

                      <div className="pt-7">
                        <span className="inline-block rounded-[8px] bg-[#91ad41] px-[18px] py-[2px] text-[12px] font-normal uppercase text-white">
                          Core Range &middot; {productCategories[0].items?.length || 0} Products
                        </span>

                        <PostMetaRow
                          items={[
                            productCategories[0].packFormats,
                            'Ambient Retort Sterilized',
                            'Zero Preservatives',
                          ]}
                          className="mt-4"
                        />

                        <h3 className="mt-3 text-[20px] font-semibold leading-snug text-[#27272f] transition-colors duration-300 group-hover:text-[#91ad41]">
                          {productCategories[0].title}
                        </h3>

                        <p className="mt-3 text-[14px] leading-[1.8] text-[#5e5e5e]">
                          {productCategories[0].description} Built for commercial kitchens,
                          multi-outlet QSR chains, and institutional catering teams seeking
                          authentic flavour with consistent batch yield.
                        </p>
                        <p className="mt-4 text-[14px] leading-[1.8] text-[#5e5e5e]">
                          Every pouch is thermally sterilized at our Nagpur facility for 12+ months
                          of ambient storage without refrigeration or chemical additives.
                        </p>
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
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f7f7f7]">
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                        <ImageHoverOverlay
                          ariaLabel={`Preview ${category.title}`}
                          onZoom={() =>
                            setLightboxImage({
                              src: category.image,
                              title: category.title,
                              category: `${category.items?.length || 0} Products`,
                            })
                          }
                        />
                      </div>
                      <div className="pt-6">
                        <span className="inline-block rounded-[8px] bg-[#91ad41] px-[18px] py-[2px] text-[12px] font-normal uppercase text-white">
                          {category.items?.length || 0} Products
                        </span>
                        <h3 className="mt-3 text-[18px] font-semibold leading-snug text-[#27272f] transition-colors duration-300 group-hover:text-[#91ad41]">
                          {category.title}
                        </h3>
                        <PostMetaRow items={[category.packFormats]} className="mt-2.5" />
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Remaining 3 Categories Strip */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#efefef] pt-8 sm:grid-cols-3">
              {productCategories.slice(5).map((category, idx) => (
                <Reveal key={category.id} delay={idx * 70}>
                  <article
                    onClick={() => setSelectedCategory(category)}
                    className="group flex cursor-pointer items-center gap-4 border border-[#efefef] bg-[#f7f7f7] p-3.5 transition-colors hover:border-[#de9190] hover:bg-white"
                  >
                    <div className="h-20 w-24 shrink-0 overflow-hidden bg-[#f1f2f6]">
                      <img
                        src={category.image}
                        alt={category.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-[8px] bg-[#91ad41] px-2.5 py-0.5 text-[10px] font-normal uppercase text-white">
                        {category.items?.length || 0} Products
                      </span>
                      <h3 className="mt-1.5 truncate text-[15px] font-semibold text-[#27272f] group-hover:text-[#91ad41]">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-[12px] font-medium text-[#de9190] group-hover:underline">
                        Explore category &rarr;
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* 7. Video Section (.video-section: upper 550px backdrop, 770px video box, 90px ripple play btn) */}
        <section className="relative overflow-hidden bg-white pb-16 pt-28 lg:pb-20 lg:pt-36">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden bg-white">
            <img
              src="/images/retort-manufacturing.jpg"
              alt=""
              className="h-full w-full object-cover opacity-20"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/75 to-white" />
          </div>

          <Container className="relative z-10">
            <Reveal>
              <div className="mx-auto max-w-[770px]">
                <div
                  onClick={() => setVideoModalOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setVideoModalOpen(true);
                  }}
                  aria-label="Play Foodverse Culinary and Retort Showcase"
                  className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden bg-[#111111] shadow-xl"
                >
                  <img
                    src="/images/hero-culinary.jpg"
                    alt="Foodverse Global Culinary Preparation & Retort Showcase"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/30" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="relative flex h-[90px] w-[90px] items-center justify-center rounded-full bg-white text-[#111111] shadow-xl transition-transform duration-300 group-hover:scale-105">
                      <span className="fv-ripple" aria-hidden="true" />
                      <Play className="relative z-10 ml-1 h-5 w-5 fill-current" />
                    </span>
                  </div>
                </div>

                <div className="pt-8 text-center">
                  <h2 className="text-[18px] font-medium uppercase text-[#27272f]">
                    Foodverse Culinary &amp; Retort Showcase
                  </h2>
                  <p className="mx-auto mt-2.5 max-w-xl text-[14px] leading-[1.8] text-[#5e5e5e]">
                    Inside our Butibori, Nagpur plant: slow-cooked regional Indian spices sealed
                    in multi-layer aluminum pouches for 12+ months ambient shelf stability.
                  </p>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* 8. About News Section (2 Horizontal News Blocks Left + #fde3e3 Framed About Card Right) */}
        <section id="about-foodverse" className="bg-white pb-14 pt-8 lg:pb-16">
          <Container>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
              {/* Left Column (8 cols): 2 Horizontal News/Insight Blocks */}
              <div className="space-y-10 lg:col-span-8">
                {culinaryInsights.map((item, idx) => (
                  <Reveal key={item.id} delay={idx * 90}>
                    <article className="group flex flex-col gap-7 sm:flex-row sm:items-start">
                      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#f7f7f7] sm:w-[320px] lg:w-[360px]">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                        <ImageHoverOverlay
                          ariaLabel={`Preview ${item.title}`}
                          onZoom={() =>
                            setLightboxImage({
                              src: item.image,
                              title: item.title,
                              category: item.category,
                            })
                          }
                        />
                      </div>

                      <div className="flex-1">
                        <span className="inline-block rounded-[8px] bg-[#91ad41] px-[18px] py-[2px] text-[12px] font-normal uppercase text-white">
                          {item.category}
                        </span>

                        <h3 className="mt-3.5 text-[18px] font-semibold leading-snug text-[#27272f] transition-colors duration-300 group-hover:text-[#91ad41]">
                          <Link to={item.to}>{item.title}</Link>
                        </h3>

                        <PostMetaRow items={item.meta} className="mt-2.5" />

                        <p className="mt-3 text-[14px] leading-[1.8] text-[#5e5e5e]">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              {/* Right Column (4 cols): Framed About Us Card (#fde3e3 border, #f0f0f0 divider) */}
              <div className="lg:col-span-4">
                <Reveal delay={120}>
                  <aside className="border border-[#fde3e3] bg-white px-8 py-12 text-center sm:px-10">
                    <h2 className="text-[18px] font-bold text-[#27272f]">About us</h2>

                    <div className="mx-auto mt-5 h-[118px] w-[118px] overflow-hidden rounded-full border border-[#f1f1f1] bg-[#f7f7f7]">
                      <img
                        src={aboutContent.image}
                        alt={aboutContent.imageAlt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    <p className="mt-7 text-[14px] font-semibold text-[#27272f]">
                      Foodverse Global Pvt. Ltd.
                    </p>

                    <p className="mt-5 border-b border-[#f0f0f0] pb-10 text-[14px] leading-[1.8] text-[#5e5e5e]">
                      Headquartered in Nagpur, we craft authentic RTE &amp; RTC Indian gravies,
                      regional sauces, and custom culinary bases for hospitality &amp; retail.
                    </p>

                    <div className="pt-10">
                      <p className="text-[18px] font-semibold text-[#27272f]">Share</p>
                      <div className="mt-5 flex items-center justify-center gap-5 text-[#959595]">
                        <Link
                          to="/about"
                          className="text-[13.5px] font-medium text-[#959595] transition-colors hover:text-[#91ad41]"
                        >
                          Our Story
                        </Link>
                        <Link
                          to="/contact"
                          className="text-[13.5px] font-medium text-[#959595] transition-colors hover:text-[#91ad41]"
                        >
                          Contact
                        </Link>
                        <button
                          type="button"
                          onClick={() => setQuoteModalOpen(true)}
                          className="text-[13.5px] font-medium text-[#959595] transition-colors hover:text-[#91ad41] cursor-pointer"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  </aside>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>

        {/* 8B. Interactive Auto-Sliding Gravy Pouch Showcase */}
        {gravyPouches.length > 0 && (() => {
          const activeGravy = gravyPouches[gravyIdx] || gravyPouches[0];
          return (
            <section
              id="gravy-showcase"
              className="relative scroll-mt-24 overflow-hidden border-t border-[#f0f0f0] bg-white py-16 lg:py-24"
              onMouseEnter={() => setGravyPaused(true)}
              onMouseLeave={() => setGravyPaused(false)}
            >
              <Container>
                <div className="mb-12 text-center">
                  <p className="font-cursive text-[18px] font-medium text-[#741B20]">
                    Ready-to-Cook Gravy Range
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-[-0.015em] text-[#27272f] sm:text-3xl lg:text-[34px]">
                    {activeGravy.name}
                  </h2>
                  <p className="mx-auto mt-2 max-w-xl text-[14px] text-[#5e5e5e]">
                    {activeGravy.cuisine} &middot; {activeGravy.formatType} &middot; {activeGravy.dietary}
                  </p>
                </div>

                {/* Radial 3-Column Layout: Left Callouts | Center Pouch | Right Callouts */}
                <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-4">
                  {/* Left 2 Callouts (Uniform #741B20 Circles + PNGs, Radial Arc Placement) */}
                  <div className="order-2 space-y-12 lg:order-1 lg:col-span-4">
                    <div
                      onClick={() => setGravyIdx(0)}
                      className="group flex cursor-pointer items-center gap-4 lg:translate-x-4 lg:flex-row-reverse lg:text-right"
                    >
                      <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#741B20] p-2.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
                        <img
                          src="/images/product/12.png"
                          alt="Classic Makhani Gravy"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <div key={`flavour-${activeGravy.id}`} className="fv-pouch-enter">
                        <h3 className="text-[16px] font-semibold text-[#27272f]">
                          Flavour Profile
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-[1.6] text-[#5e5e5e]">
                          {activeGravy.overview}
                        </p>
                      </div>
                    </div>

                    <div
                      onClick={() => setGravyIdx(1)}
                      className="group flex cursor-pointer items-center gap-4 lg:flex-row-reverse lg:text-right"
                    >
                      <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#741B20] p-2.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
                        <img
                          src="/images/product/10.png"
                          alt="Bhuna Gravy"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <div key={`shelf-${activeGravy.id}`} className="fv-pouch-enter">
                        <h3 className="text-[16px] font-semibold text-[#27272f]">
                          Retort Shelf Life
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-[1.6] text-[#5e5e5e]">
                          {activeGravy.shelfLife}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Center Auto-Sliding Gravy Pouch + 3 Concentric Orbital Rings */}
                  <div className="relative order-1 flex flex-col items-center justify-center py-6 lg:order-2 lg:col-span-4">
                    <div className="fv-ring-pulse pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-[#B69A63]/20 sm:h-[380px] sm:w-[380px]" />
                    <div className="fv-ring-pulse pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-[#B69A63]/25 sm:h-[300px] sm:w-[300px]" />
                    <div className="pointer-events-none absolute h-[190px] w-[190px] rounded-full border border-[#B69A63]/30 sm:h-[220px] sm:w-[220px]" />

                    <div className="relative z-10 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() =>
                          setGravyIdx((prev) => (prev - 1 + gravyPouches.length) % gravyPouches.length)
                        }
                        aria-label="Previous gravy pouch"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e5e0d8] bg-white text-[#27272f] shadow-sm transition-colors hover:border-[#741B20] hover:bg-[#741B20] hover:text-white cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      <Link
                        to={`/products/${activeGravy.id}`}
                        className="mx-2 block w-[210px] sm:w-[240px]"
                      >
                        <img
                          key={activeGravy.id}
                          src={activeGravy.image}
                          alt={activeGravy.name}
                          className="fv-pouch-enter h-[270px] w-full object-contain drop-shadow-xl transition-transform duration-300 hover:scale-105 sm:h-[310px]"
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={() =>
                          setGravyIdx((prev) => (prev + 1) % gravyPouches.length)
                        }
                        aria-label="Next gravy pouch"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e5e0d8] bg-white text-[#27272f] shadow-sm transition-colors hover:border-[#741B20] hover:bg-[#741B20] hover:text-white cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <Link
                      to={`/products/${activeGravy.id}`}
                      className="relative z-10 mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] hover:underline"
                    >
                      View Product Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {/* Right 2 Callouts (Uniform #741B20 Circles + PNGs, Radial Arc Placement) */}
                  <div className="order-3 space-y-12 lg:col-span-4">
                    <div
                      onClick={() => setGravyIdx(2)}
                      className="group flex cursor-pointer items-center gap-4 lg:-translate-x-4"
                    >
                      <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#741B20] p-2.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
                        <img
                          src="/images/product/14.png"
                          alt="Classic Yellow Gravy"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <div key={`apps-${activeGravy.id}`} className="fv-pouch-enter">
                        <h3 className="text-[16px] font-semibold text-[#27272f]">
                          Culinary Applications
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-[1.6] text-[#5e5e5e]">
                          {activeGravy.applications.slice(0, 3).join(', ')}
                        </p>
                      </div>
                    </div>

                    <div
                      onClick={() => setGravyIdx(3)}
                      className="group flex cursor-pointer items-center gap-4"
                    >
                      <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#741B20] p-2.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
                        <img
                          src="/images/product/9.png"
                          alt="Palak Gravy"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <div key={`pack-${activeGravy.id}`} className="fv-pouch-enter">
                        <h3 className="text-[16px] font-semibold text-[#27272f]">
                          Packaging Format
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-[1.6] text-[#5e5e5e]">
                          {activeGravy.packagingFormat}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Thumbnail Strip for All 8 Gravy Pouches */}
                <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
                  {gravyPouches.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGravyIdx(idx)}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                        gravyIdx === idx
                          ? 'border-[#741B20] bg-[#741B20] text-white shadow-sm'
                          : 'border-[#e5e0d8] bg-white text-[#27272f] hover:border-[#B69A63]'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt=""
                        className="h-6 w-6 rounded-full bg-white object-contain p-0.5"
                      />
                      <span>{item.name.replace(' Gravy', '')}</span>
                    </button>
                  ))}
                </div>
              </Container>
            </section>
          );
        })()}

        {/* 9. Popular Recipe Section (Horizontal Multi-Card Carousel, #111111 hover darken) */}
        <section className="bg-white py-14">
          <Container>
            <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionTitleTwo
                eyebrow="all post"
                title="The Most Popular Solutions"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setPopularIndex(
                      (prev) => (prev - 1 + popularCarouselItems.length) % popularCarouselItems.length
                    )
                  }
                  aria-label="Previous popular products"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efefef] bg-white text-[#27272f] transition-colors hover:border-[#de9190] hover:bg-[#de9190] hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPopularIndex((prev) => (prev + 1) % popularCarouselItems.length)
                  }
                  aria-label="Next popular products"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efefef] bg-white text-[#27272f] transition-colors hover:border-[#de9190] hover:bg-[#de9190] hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {visiblePopularItems.map((item) => (
                <article key={item.id} className="group">
                  <Link
                    to={item.to}
                    className="block overflow-hidden bg-[#111111]"
                  >
                    <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#111111]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`h-full w-full transition-all duration-500 group-hover:scale-105 group-hover:opacity-60 ${
                          item.isPouch ? 'object-contain p-5 bg-[#f7f7f7]' : 'object-cover'
                        }`}
                        loading="lazy"
                      />
                    </div>
                  </Link>
                  <div className="pt-5">
                    <h3 className="text-[16px] font-semibold text-[#27272f]">
                      <Link
                        to={item.to}
                        className="transition-colors hover:text-[#91ad41]"
                      >
                        {item.name}
                      </Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* 10A. Core Food Solutions (Brochure 2x2 Grid) */}
        <section id="solutions" className="scroll-mt-24 border-t border-[#efefef] bg-white py-16 lg:py-20">
          <Container>
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionTitleTwo
                eyebrow="a world of cuisines"
                title="One Food Solutions Partner"
              />
              <Link
                to="/industry-solutions"
                className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#de9190] hover:text-[#91ad41] hover:underline"
              >
                Explore All Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <SolutionsGrid />
          </Container>
        </section>

        {/* 10B. News Section Three (3x2 Grid of Industry & B2B Solutions) */}
        <section id="industry-solutions" className="scroll-mt-24 bg-white pb-20 pt-4">
          <Container>
            <SectionTitleTwo
              eyebrow="b2b sectors"
              title="Food Solutions for Every Business"
              className="mb-14"
            />

            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {industryShowcaseGrid.map((card, idx) => (
                <Reveal key={card.id} delay={(idx % 3) * 70}>
                  <article className="group">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f7f7f7]">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                      <ImageHoverOverlay
                        ariaLabel={`Preview ${card.title}`}
                        onZoom={() =>
                          setLightboxImage({
                            src: card.image,
                            title: card.title,
                            category: card.category,
                          })
                        }
                      />
                    </div>

                    <div className="pt-7">
                      <span className="inline-block rounded-[8px] bg-[#91ad41] px-[18px] py-[2px] text-[12px] font-normal uppercase text-white">
                        {card.category}
                      </span>

                      <PostMetaRow items={card.meta} className="mt-4" />

                      <h3 className="mt-2.5 text-[18px] font-semibold text-[#27272f] transition-colors duration-300 group-hover:text-[#91ad41]">
                        <Link to={card.to}>{card.title}</Link>
                      </h3>

                      <p className="mt-2 text-[14px] leading-[1.8] text-[#5e5e5e]">
                        {card.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      </main>

      {/* 11. Footer (#050505 dark theme matching Footer Style Three) */}
      <Footer />

      {/* Scroll-to-Top Floating Button */}
      <ScrollToTopButton />

      {/* Lightbox Image Preview Modal */}
      {lightboxImage && (
        <div
          className="fv-modal-enter fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#efefef] px-5 py-3.5">
              <div>
                {lightboxImage.category && (
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#91ad41]">
                    {lightboxImage.category}
                  </span>
                )}
                <h3 className="text-[16px] font-semibold text-[#27272f]">
                  {lightboxImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#5e5e5e] hover:bg-[#f7f7f7] hover:text-[#de9190] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex max-h-[75vh] items-center justify-center bg-[#f1f2f6] p-4">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Video / Culinary & Retort Showcase Modal */}
      {videoModalOpen && (
        <div
          className="fv-modal-enter fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Foodverse Culinary and Retort Showcase"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#27272f] px-5 py-3 text-white">
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em]">
                Foodverse Culinary &amp; Retort Showcase
              </span>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="p-1 text-white/80 hover:text-[#de9190] cursor-pointer"
                aria-label="Close showcase"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="aspect-[16/10] bg-[#111111] md:col-span-7 md:aspect-auto">
                <img
                  src="/images/retort-manufacturing.jpg"
                  alt="Foodverse Global Retort Processing Facility"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-6 md:col-span-5">
                <div>
                  <p className="font-cursive text-[20px] text-[#de9190]">
                    Behind the kitchen
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#27272f]">
                    From Authentic Kettle Cooking to Retort Sterilization
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#5e5e5e]">
                    Inside our Butibori, Nagpur plant, traditional whole-spice cooking is sealed in
                    multi-layer aluminum pouches and sterilized via industrial autoclaves for 12+
                    months of ambient shelf life without preservatives.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#efefef] pt-4">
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
          className="fv-modal-enter fixed inset-0 z-50 flex flex-col bg-black/92 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Foodverse Global Brochure Full View"
          onClick={() => setBrochureModalOpen(false)}
        >
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 border-b border-white/15 pb-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#beb996]">
                Foodverse Global Brochure
              </p>
              <p className="text-[14px] font-medium">Page {brochurePage} of 17</p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="/Foodverse%20Global%20Brochure%20-%20FINAL%20.pdf"
                download="Foodverse-Global-Brochure.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#de9190] px-5 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#91ad41]"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
              <button
                type="button"
                onClick={() => setBrochureModalOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close brochure full view"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBrochurePage((p) => (p <= 1 ? 17 : p - 1))}
              aria-label="Previous brochure page"
              className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#27272f] shadow-md transition-colors hover:bg-[#de9190] hover:text-white sm:left-4 cursor-pointer"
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
              className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#27272f] shadow-md transition-colors hover:bg-[#de9190] hover:text-white sm:right-4 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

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
                    ? 'border-[#de9190] opacity-100'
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

      {/* Category Detail Modal */}
      {selectedCategory && (
        <div
          className="fv-modal-enter fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
          onClick={() => setSelectedCategory(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="flex flex-col justify-between border-b border-[#efefef] bg-[#f7f7f7] p-4 md:col-span-5 md:border-b-0 md:border-r">
                <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                  <img
                    src={selectedCategory.image}
                    alt={selectedCategory.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 border-t border-[#efefef] pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#91ad41]">
                    Available Format
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#27272f]">
                    {selectedCategory.packFormats}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 md:col-span-7">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-cursive text-[18px] text-[#de9190]">
                        Product category
                      </p>
                      <h3
                        id="category-modal-title"
                        className="mt-0.5 text-xl font-semibold text-[#27272f]"
                      >
                        {selectedCategory.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(null)}
                      className="p-1 text-[#5e5e5e] hover:text-[#de9190] cursor-pointer"
                      aria-label="Close category preview"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <p className="mt-3 text-[13.5px] leading-[1.7] text-[#5e5e5e]">
                    {selectedCategory.description}
                  </p>

                  {selectedCategory.items && (
                    <div className="mt-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#27272f]">
                        Key Products in This Range
                      </p>
                      <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {selectedCategory.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-[13px] text-[#27272f]"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#91ad41]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#efefef] pt-4">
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

      {/* Quick Business Enquiry Modal */}
      {quoteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          onClick={resetModal}
        >
          <div
            className="w-full max-w-md border border-[#fde3e3] bg-white p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#efefef] pb-4">
              <div>
                <p className="font-cursive text-[18px] text-[#de9190]">
                  Foodverse Global
                </p>
                <h3 id="quote-modal-title" className="mt-0.5 text-lg font-semibold text-[#27272f]">
                  Request a Business Quote
                </h3>
              </div>
              <button
                type="button"
                onClick={resetModal}
                className="p-1 text-[#5e5e5e] hover:text-[#de9190] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {quoteSubmitted ? (
              <div className="py-6 text-center">
                <p className="text-[15px] font-semibold text-[#91ad41]">
                  Thank you for your enquiry.
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5e5e5e]">
                  Our business team in Nagpur will respond shortly, or you may reach us
                  directly at{' '}
                  <a
                    href={`mailto:${companyContact.email}`}
                    className="font-medium text-[#de9190] underline"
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
                  <label className="block text-[12px] font-medium text-[#27272f]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-1 w-full rounded-[4px] border border-[#f0f0f0] px-3 py-2.5 text-[13.5px] text-[#27272f] focus:border-[#de9190] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#27272f]">
                    Company / Kitchen Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    placeholder="Company or restaurant name"
                    className="mt-1 w-full rounded-[4px] border border-[#f0f0f0] px-3 py-2.5 text-[13.5px] text-[#27272f] focus:border-[#de9190] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#27272f]">
                    Business Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@company.com"
                    className="mt-1 w-full rounded-[4px] border border-[#f0f0f0] px-3 py-2.5 text-[13.5px] text-[#27272f] focus:border-[#de9190] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#27272f]">
                    Requirement Type
                  </label>
                  <select
                    value={formState.requirement}
                    onChange={(e) => setFormState({ ...formState, requirement: e.target.value })}
                    className="mt-1 w-full rounded-[4px] border border-[#f0f0f0] bg-white px-3 py-2.5 text-[13.5px] text-[#27272f] focus:border-[#de9190] focus:outline-none"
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
