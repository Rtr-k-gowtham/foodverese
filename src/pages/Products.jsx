import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import ProductFilters from '../components/common/ProductFilters';
import ProductShowcase from '../components/common/ProductShowcase';
import CTASection from '../components/common/CTASection';
import EnquiryForm from '../components/common/EnquiryForm';
import { catalogueCategories, catalogueProducts } from '../data/productsData';

/**
 * Page 02 – Products Catalogue (/products)
 */
export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedCuisine, setSelectedCuisine] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [selectedDietary, setSelectedDietary] = useState('all');
  const [enquiryProduct, setEnquiryProduct] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const cuisines = useMemo(
    () => Array.from(new Set(catalogueProducts.map((p) => p.cuisine))),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalogueProducts.filter((p) => {
      if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
      if (selectedCuisine !== 'all' && p.cuisine !== selectedCuisine) return false;
      if (selectedFormat !== 'all' && p.formatType !== selectedFormat) return false;
      if (selectedDietary !== 'all' && p.dietary !== selectedDietary) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryName} ${p.overview} ${p.applications.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, selectedCategory, selectedCuisine, selectedFormat, selectedDietary]);

  const groupedCategories = useMemo(() => {
    return catalogueCategories
      .map((cat) => ({
        ...cat,
        products: filteredProducts.filter((p) => p.categoryId === cat.id),
      }))
      .filter((cat) => cat.products.length > 0);
  }, [filteredProducts]);

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setSelectedCuisine('all');
    setSelectedFormat('all');
    setSelectedDietary('all');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#292725]">
      <Header onOpenQuote={() => setEnquiryProduct('Bulk Product Catalogue Enquiry')} />

      <main>
        {/* Section 1 – Page Header */}
        <PageHero
          label="Foodverse Global Portfolio"
          title="Our Products"
          description="Explore Foodverse Global's Ready-to-Eat and Ready-to-Cook Indian culinary range—engineered for commercial kitchens, institutional catering, and retail partners."
          breadcrumbs={[{ label: 'Our Products' }]}
        />

        {/* Section 2 & 3 – Filters & Sticky Category Navigation + Product Catalogue */}
        <section className="py-10 lg:py-14">
          <Container>
            <ProductFilters
              search={search}
              onSearchChange={setSearch}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategorySelect}
              selectedCuisine={selectedCuisine}
              onCuisineChange={setSelectedCuisine}
              selectedFormat={selectedFormat}
              onFormatChange={setSelectedFormat}
              selectedDietary={selectedDietary}
              onDietaryChange={setSelectedDietary}
              categories={catalogueCategories}
              cuisines={cuisines}
              onClear={clearFilters}
              totalCount={filteredProducts.length}
            />

            <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start">
              {/* Sticky Category Sidebar */}
              <aside className="w-full lg:w-[260px] lg:shrink-0">
                <div className="sticky top-[88px] border border-[#E5E0D8] bg-white p-4">
                  <h2 className="border-b border-[#E5E0D8] pb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#741B20]">
                    Categories
                  </h2>
                  <ul className="mt-2.5 space-y-1">
                    <li>
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('all')}
                        className={`w-full rounded-[3px] px-2.5 py-1.5 text-left text-[13px] transition-colors cursor-pointer ${
                          selectedCategory === 'all'
                            ? 'bg-[#741B20] font-medium text-white'
                            : 'text-[#292725] hover:bg-[#F7F5F0]'
                        }`}
                      >
                        All Categories
                      </button>
                    </li>
                    {catalogueCategories.map((cat) => (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() => handleCategorySelect(cat.id)}
                          className={`w-full rounded-[3px] px-2.5 py-1.5 text-left text-[13px] transition-colors cursor-pointer ${
                            selectedCategory === cat.id
                              ? 'bg-[#741B20] font-medium text-white'
                              : 'text-[#292725] hover:bg-[#F7F5F0]'
                          }`}
                        >
                          {cat.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>

              {/* Section 4 & 5 – Grouped Category Sections & Two-Column Product Details */}
              <div className="min-w-0 flex-1 space-y-12">
                {groupedCategories.length === 0 ? (
                  <div className="border border-[#E5E0D8] bg-white p-10 text-center">
                    <p className="text-[16px] font-semibold text-[#292725]">
                      No matching products found.
                    </p>
                    <p className="mt-2 text-[13.5px] text-[#5C5752]">
                      Try adjusting your search query or clearing active filters.
                    </p>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-4 text-[13.5px] font-semibold text-[#741B20] hover:underline cursor-pointer"
                    >
                      Reset all filters
                    </button>
                  </div>
                ) : (
                  groupedCategories.map((group) => (
                    <section key={group.id} id={group.id} className="scroll-mt-24">
                      <div className="mb-5 border-b border-[#E5E0D8] pb-4">
                        <h2 className="text-2xl font-semibold text-[#292725]">
                          {group.name}
                        </h2>
                        <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5C5752]">
                          {group.description}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
                          <span className="font-semibold uppercase tracking-[0.08em] text-[#38651C]">
                            Applications:
                          </span>
                          {group.applications.map((app) => (
                            <span
                              key={app}
                              className="border border-[#E5E0D8] bg-white px-2.5 py-0.5 text-[#5C5752]"
                            >
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-6">
                        {group.products.map((product) => (
                          <ProductShowcase
                            key={product.id}
                            product={product}
                            onEnquire={(name) => setEnquiryProduct(name)}
                          />
                        ))}
                      </div>
                    </section>
                  ))
                )}
              </div>
            </div>
          </Container>
        </section>

        {/* Section 6 – Bulk Enquiry CTA */}
        <CTASection
          label="Institutional & Bulk Supply"
          title="Looking for Bulk Food Manufacturing Solutions?"
          description="Connect with our Nagpur team for 1 kg HoReCa packs, custom recipe calibration, or full catalogue specifications."
          primaryButton={{
            label: 'Request a Quote',
            onClick: () => setEnquiryProduct('Bulk Food Manufacturing Solutions'),
          }}
          secondaryButton={{
            label: 'Download Product Catalogue',
            to: '/contact',
          }}
          variant="maroon"
        />
      </main>

      <Footer />

      {/* Product Enquiry Modal */}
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
