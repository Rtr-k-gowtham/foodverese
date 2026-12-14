import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import Reveal from '../components/common/Reveal';
import EnquiryForm from '../components/common/EnquiryForm';
import { catalogueCategories, catalogueProducts } from '../data/productsData';

const categoryImageMap = {
  'ready-to-cook-gravies': '/images/cat-gravies.jpg',
  'regional-gravies': '/images/cat-regional.jpg',
  'heat-and-eat': '/images/cat-rte.jpg',
  'jain-food-solutions': '/images/cat-jain.jpg',
  'rice-and-khichdi': '/images/cat-biryani.jpg',
  'concentrated-gravies-pastes': '/images/cat-sauces.jpg',
  'chutneys-and-marinades': '/images/cat-chutneys.jpg',
  'biryani-bases': '/images/cat-biryani.jpg',
  'sauces': '/images/cat-sauces.jpg',
  'premixes-base-masala': '/images/cat-sauces.jpg',
  'sweets-and-premixes': '/images/cat-sweets.jpg',
};

/**
 * Page 02 – Products Catalogue (/products)
 * Clean white editorial layout: Category-first view -> 4-column category product list.
 */
export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [enquiryProduct, setEnquiryProduct] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    const paramSearch = searchParams.get('search') || '';
    setSelectedCategory(paramCat);
    setSearch(paramSearch);
  }, [searchParams]);

  const categoriesWithCounts = useMemo(() => {
    return catalogueCategories
      .map((cat) => {
        const items = catalogueProducts.filter((p) => p.categoryId === cat.id);
        return {
          ...cat,
          count: items.length,
          image: categoryImageMap[cat.id] || '/images/cat-gravies.jpg',
        };
      })
      .filter((cat) => cat.count > 0);
  }, []);

  const activeCategoryObj = useMemo(
    () => catalogueCategories.find((c) => c.id === selectedCategory) || null,
    [selectedCategory]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalogueProducts.filter((p) => {
      if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryName} ${p.overview} ${p.applications.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, selectedCategory]);

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setSearch('');
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showCategoryListOnly = selectedCategory === 'all' && search.trim() === '';

  return (
    <div className="min-h-screen bg-white text-[#27272f]">
      <Header onOpenQuote={() => setEnquiryProduct('Bulk Product Catalogue Enquiry')} />

      <main>
        {/* Unified #91ad3e Watercolor Brush Hero Banner */}
        <PageHero
          label={activeCategoryObj ? 'Product Category' : 'Foodverse Global Portfolio'}
          title={activeCategoryObj ? activeCategoryObj.name : 'Our Products'}
          breadcrumbs={
            activeCategoryObj
              ? [{ label: 'Products', to: '/products' }, { label: activeCategoryObj.name }]
              : [{ label: 'Products' }]
          }
        />

        <section className="bg-white py-12 lg:py-16">
          <Container>
            {showCategoryListOnly ? (
              /* STEP 1: Category-Only 4-Column Showcase */
              <div>
                <div className="mb-10 text-center">
                  <p className="font-cursive text-[18px] font-medium text-[#741B20]">
                    Explore By Category
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-[-0.015em] text-[#27272f] sm:text-3xl">
                    Product Categories
                  </h2>
                  <p className="mx-auto mt-2.5 max-w-xl text-[14.5px] leading-[1.65] text-[#5e5e5e]">
                    Select a category below to explore our Ready-to-Eat and Ready-to-Cook Indian culinary range.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {categoriesWithCounts.map((cat, idx) => (
                    <Reveal key={cat.id} delay={(idx % 4) * 60}>
                      <button
                        type="button"
                        onClick={() => handleCategorySelect(cat.id)}
                        className="group flex h-full w-full flex-col overflow-hidden rounded-[6px] border border-[#efefef] bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A63] hover:shadow-md cursor-pointer"
                      >
                        <div className="relative border-b border-[#f3f3f3] bg-white">
                          <div className="aspect-[4/3.2] w-full overflow-hidden bg-white">
                            <img
                              src={cat.image}
                              alt={cat.name}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                              loading="lazy"
                            />
                          </div>
                          <span className="absolute right-4 -bottom-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#27272f] p-1 text-white shadow-md transition-colors duration-300 group-hover:bg-[#91ad3e]">
                            <span className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-white/60 text-[11px] font-semibold">
                              {cat.count}
                            </span>
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-6 pt-7">
                          <div>
                            <h3 className="text-[17px] font-semibold leading-snug text-[#27272f] transition-colors group-hover:text-[#741B20]">
                              {cat.name}
                            </h3>
                            <p className="mt-2 line-clamp-2 text-[13.5px] leading-[1.6] text-[#5e5e5e]">
                              {cat.description}
                            </p>
                          </div>
                          <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#741B20]">
                            Explore Range
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </button>
                    </Reveal>
                  ))}
                </div>
              </div>
            ) : (
              /* STEP 2: Category-Based 4-Column Product List */
              <div>
                {/* Top Category Bar & Back Link */}
                <div className="mb-8 border-b border-[#efefef] pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('all')}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] hover:underline cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to All Categories
                      </button>
                      <h2 className="mt-2 text-2xl font-semibold text-[#27272f] sm:text-3xl">
                        {activeCategoryObj ? activeCategoryObj.name : `Search Results for "${search}"`}
                      </h2>
                      {activeCategoryObj && (
                        <p className="mt-1.5 max-w-2xl text-[14px] leading-[1.6] text-[#5e5e5e]">
                          {activeCategoryObj.description}
                        </p>
                      )}
                    </div>

                    <span className="rounded-full border border-[#efefef] bg-[#f9f9f9] px-4 py-1.5 text-[12.5px] font-medium text-[#5e5e5e]">
                      {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
                    </span>
                  </div>

                  {/* Quick Category Switcher Pills */}
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {categoriesWithCounts.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategorySelect(cat.id)}
                        className={`rounded-full border px-3.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                          selectedCategory === cat.id
                            ? 'border-[#741B20] bg-[#741B20] text-white'
                            : 'border-[#e5e0d8] bg-white text-[#5e5e5e] hover:border-[#91ad3e] hover:text-[#27272f]'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="rounded-[6px] border border-[#efefef] bg-white p-12 text-center">
                    <p className="text-[16px] font-semibold text-[#27272f]">
                      No matching products found.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCategorySelect('all')}
                      className="mt-4 text-[13.5px] font-semibold text-[#741B20] hover:underline cursor-pointer"
                    >
                      Back to All Categories
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredProducts.map((product, idx) => (
                      <Reveal key={product.id} delay={(idx % 4) * 60}>
                        <Link
                          to={`/products/${product.id}`}
                          className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#efefef] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A63] hover:shadow-md"
                        >
                          <div className="relative border-b border-[#f3f3f3] bg-white">
                            <div className="aspect-[4/3.6] w-full overflow-hidden bg-white">
                              <img
                                src={product.image}
                                alt={product.name}
                                className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.05] ${
                                  product.image.includes('/product')
                                    ? 'object-contain p-5'
                                    : 'object-cover'
                                }`}
                                loading="lazy"
                              />
                            </div>

                            <span className="absolute right-4 -bottom-6 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#27272f] p-1 text-white shadow-md transition-colors duration-300 group-hover:bg-[#741B20]">
                              <span className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-white/60 text-[11px] font-semibold tracking-wide">
                                {product.dietary === 'Jain' ? 'Jain' : product.formatType}
                              </span>
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-6 pt-8">
                            <div>
                              <h3 className="text-[17px] font-semibold leading-snug text-[#27272f] transition-colors group-hover:text-[#741B20]">
                                {product.name}
                              </h3>
                              <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.65] text-[#5e5e5e]">
                                {product.overview}
                              </p>
                            </div>
                            <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#741B20]">
                              View Details
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </Link>
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            )}
          </Container>
        </section>
      </main>

      <Footer />

      {enquiryProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292725]/60 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setEnquiryProduct(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#E5E0D8] bg-white p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5E0D8] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#741B20]">
                  Product Enquiry
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#292725]">
                  {enquiryProduct}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryProduct(null)}
                className="p-1 text-[#5C5752] hover:text-[#292725] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <EnquiryForm
              mode="contact"
              initialSubject={`Enquiry: ${enquiryProduct}`}
              submitLabel="Prepare Product Enquiry"
            />
          </div>
        </div>
      )}
    </div>
  );
}
