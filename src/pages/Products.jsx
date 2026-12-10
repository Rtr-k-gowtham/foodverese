import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import EnquiryForm from '../components/common/EnquiryForm';
import { catalogueCategories, catalogueProducts } from '../data/productsData';

/**
 * Page 02 – Products Catalogue (/products)
 */
export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedCuisine, setSelectedCuisine] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [selectedDietary, setSelectedDietary] = useState('all');
  const [enquiryProduct, setEnquiryProduct] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramSearch = searchParams.get('search');
    if (paramCat) setSelectedCategory(paramCat);
    if (paramSearch !== null) setSearch(paramSearch);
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
        {/* Section 1 – Torn-Edge Brand Hero Banner */}
        <PageHero
          label="Foodverse Global Portfolio"
          title="Our Products"
          breadcrumbs={[{ label: 'Our Products' }]}
          bottomFill="#F7F5F0"
        />

        {/* Section 2 – 4-Column Product Catalogue */}
        <section className="py-10 lg:py-14">
          <Container>
            {(search.trim() !== '' || selectedCategory !== 'all') && (
              <div className="mb-6 flex items-center justify-between border border-[#E5E0D8] bg-white px-4 py-2.5 text-[13px] text-[#5C5752]">
                <span>
                  Showing <strong className="font-semibold text-[#292725]">{filteredProducts.length}</strong>{' '}
                  filtered {filteredProducts.length === 1 ? 'product' : 'products'}
                </span>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-semibold text-[#741B20] hover:underline cursor-pointer"
                >
                  Show all products
                </button>
              </div>
            )}

            <div className="space-y-12">
              {/* Section 4 & 5 – Grouped Category Sections & 4-Column Product Grid */}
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

                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {group.products.map((product) => (
                          <Link
                            key={product.id}
                            to={`/products/${product.id}`}
                            className="group flex flex-col overflow-hidden rounded-[4px] border border-[#E5E0D8] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A63] hover:shadow-md"
                          >
                            {/* Top Image + Overlapping Circular Stitched Badge */}
                            <div className="relative border-b border-[#f0f0f0] bg-white">
                              <div className="aspect-[4/3.6] w-full overflow-hidden bg-white">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                                    product.image.includes('/product')
                                      ? 'object-contain p-5'
                                      : 'object-cover'
                                  }`}
                                  loading="lazy"
                                />
                              </div>

                              {/* Overlapping Circular Stitched Badge */}
                              <span className="absolute right-4 -bottom-6 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#27272f] p-1 text-white shadow-md transition-colors duration-300 group-hover:bg-[#741B20]">
                                <span className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-white/60 text-[11px] font-semibold tracking-wide">
                                  {product.dietary === 'Jain' ? 'Jain' : product.formatType}
                                </span>
                              </span>
                            </div>

                            {/* Card Body */}
                            <div className="flex flex-1 flex-col p-6 pt-8">
                              <h3 className="text-[17px] font-semibold leading-snug text-[#27272f] transition-colors group-hover:text-[#741B20]">
                                {product.name}
                              </h3>
                              <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-[1.65] text-[#5e5e5e]">
                                {product.overview}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </section>
                  ))
                )}
            </div>
          </Container>
        </section>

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
