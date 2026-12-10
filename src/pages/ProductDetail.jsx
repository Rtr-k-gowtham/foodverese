import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ShieldCheck, Thermometer, Package, X } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import CTASection from '../components/common/CTASection';
import EnquiryForm from '../components/common/EnquiryForm';
import { catalogueProducts } from '../data/productsData';

/**
 * Dedicated Product Detail Page (/products/:productId) matching Foodverse Global theme.
 */
export default function ProductDetail() {
  const { productId } = useParams();
  const product =
    catalogueProducts.find((p) => p.id === productId) || catalogueProducts[0];

  const [activeImg, setActiveImg] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const gallery = [
    { src: product.image, label: 'Product Presentation' },
    { src: product.packagingImage, label: 'Culinary / Retort View' },
  ];

  const relatedProducts = catalogueProducts
    .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
    .slice(0, 3);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : catalogueProducts.filter((p) => p.id !== product.id).slice(0, 3);

  const specs = [
    { label: 'Ingredients', value: product.ingredients },
    { label: 'Allergen Information', value: product.allergenInfo },
    { label: 'Storage Instructions', value: product.storageInstructions },
    { label: 'Shelf-Life', value: product.shelfLife },
    { label: 'Packaging Format', value: product.packagingFormat },
  ];

  return (
    <div className="min-h-screen bg-white text-[#292725]">
      <Header />

      <main>
        {/* Torn-Edge Brand Hero Banner */}
        <PageHero
          label={product.categoryName}
          title={product.name}
          breadcrumbs={[
            { label: 'Products', to: '/products' },
            { label: product.name },
          ]}
          bottomFill="#FFFFFF"
        />

        {/* Product Detail Two-Column Showcase */}
        <section className="bg-white py-12 lg:py-16">
          <Container>
            <div className="mb-6">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to All Products
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Gallery & Retort Highlights */}
              <div className="lg:col-span-5">
                <div className="border border-[#E5E0D8] bg-white p-4">
                  <div className="aspect-[4/4.2] w-full overflow-hidden bg-white">
                    <img
                      src={gallery[activeImg].src}
                      alt={`${product.name} — ${gallery[activeImg].label}`}
                      className={`h-full w-full ${
                        gallery[activeImg].src.includes('/product')
                          ? 'object-contain p-4'
                          : 'object-cover'
                      }`}
                    />
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  {gallery.map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveImg(idx)}
                      className={`flex items-center gap-2.5 border p-2 text-left transition-colors cursor-pointer ${
                        activeImg === idx
                          ? 'border-[#741B20] bg-[#F7F5F0]/60'
                          : 'border-[#E5E0D8] bg-white hover:border-[#B69A63]'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        className={`h-12 w-14 shrink-0 bg-white ${
                          item.src.includes('/product') ? 'object-contain p-0.5' : 'object-cover'
                        }`}
                      />
                      <span className="text-[12px] font-medium text-[#292725]">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 border border-[#E5E0D8] bg-white p-4 text-center">
                  <div>
                    <Thermometer className="mx-auto h-4 w-4 text-[#741B20]" />
                    <p className="mt-1.5 text-[11px] font-semibold text-[#292725]">
                      Retort Sterilized
                    </p>
                  </div>
                  <div className="border-x border-[#E5E0D8] px-2">
                    <ShieldCheck className="mx-auto h-4 w-4 text-[#38651C]" />
                    <p className="mt-1.5 text-[11px] font-semibold text-[#292725]">
                      No Preservatives
                    </p>
                  </div>
                  <div>
                    <Package className="mx-auto h-4 w-4 text-[#B69A63]" />
                    <p className="mt-1.5 text-[11px] font-semibold text-[#292725]">
                      Ambient Storage
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Overview, Features, Applications & Full Spec Table */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-[3px] bg-[#38651C] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white">
                    {product.categoryName}
                  </span>
                  <span className="border border-[#E5E0D8] px-2.5 py-0.5 text-[11px] font-semibold text-[#741B20]">
                    {product.formatType} &middot; {product.dietary}
                  </span>
                  <span className="text-[12px] text-[#5C5752]">{product.cuisine}</span>
                </div>

                <h2 className="mt-3 text-2xl font-semibold text-[#292725] sm:text-3xl">
                  {product.name}
                </h2>

                <p className="mt-3 text-[15px] leading-[1.7] text-[#5C5752]">
                  {product.overview}
                </p>

                {/* Key Features */}
                <div className="mt-6">
                  <p className="font-cursive text-[16px] font-medium text-[#741B20]">
                    Why Chefs Choose This
                  </p>
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[#292725]">
                    Key Features
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {product.keyFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[14px] text-[#292725]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38651C]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Applications */}
                <div className="mt-6">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#292725]">
                    Culinary Applications
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="border border-[#E5E0D8] bg-white px-3 py-1 text-[12.5px] font-medium text-[#292725]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technical Specifications Table */}
                <div className="mt-7 border border-[#E5E0D8] bg-white">
                  <div className="border-b border-[#E5E0D8] bg-[#F7F5F0]/60 px-4 py-2.5">
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#741B20]">
                      Technical Specifications
                    </h3>
                  </div>
                  <dl className="divide-y divide-[#E5E0D8]">
                    {specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="text-[12.5px] font-semibold text-[#292725] sm:col-span-4">
                          {spec.label}
                        </dt>
                        <dd className="text-[13.5px] leading-[1.6] text-[#5C5752] sm:col-span-8">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setEnquiryOpen(true)}
                  >
                    Enquire for This Product
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button to="/contact" variant="outlineDark" size="lg">
                    Request Samples
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Related Products */}
        <section className="border-t border-[#E5E0D8] bg-[#F7F5F0] py-14 lg:py-16">
          <Container>
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-cursive text-[16px] font-medium text-[#741B20]">
                  Explore More
                </p>
                <h2 className="text-2xl font-semibold text-[#292725]">
                  Related Products
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#741B20] hover:underline"
              >
                View Full Catalogue
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {fallbackRelated.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/products/${rel.id}`}
                  className="group flex flex-col border border-[#E5E0D8] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A63]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border border-[#E5E0D8] bg-white">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        rel.image.includes('/product') ? 'object-contain p-3' : 'object-cover'
                      }`}
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <span className="inline-block rounded-[3px] bg-[#38651C] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                        {rel.categoryName}
                      </span>
                      <h3 className="mt-2 text-[16px] font-semibold text-[#292725] group-hover:text-[#741B20]">
                        {rel.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-[#5C5752]">
                        {rel.overview}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#741B20]">
                      View Product Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <CTASection
          label="Bulk & Custom Supply"
          title="Need Custom Pack Sizes or Private Label?"
          description="Our Nagpur manufacturing facility supports 1 kg institutional pouches, retail formats, and custom spice formulations."
          primaryButton={{ label: 'Contact Our Team', to: '/contact' }}
          secondaryButton={{ label: 'Private Label Solutions', to: '/private-label' }}
        />
      </main>

      <Footer />

      {/* Product Enquiry Modal */}
      {enquiryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292725]/60 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setEnquiryOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#E5E0D8] bg-white p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5E0D8] pb-4">
              <div>
                <p className="font-cursive text-[16px] font-medium text-[#741B20]">
                  Product Enquiry
                </p>
                <h3 className="text-lg font-semibold text-[#292725]">{product.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryOpen(false)}
                className="p-1 text-[#5C5752] hover:text-[#292725] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <EnquiryForm
              mode="contact"
              initialSubject={`Product Enquiry: ${product.name}`}
              submitLabel="Prepare Product Enquiry"
            />
          </div>
        </div>
      )}
    </div>
  );
}
