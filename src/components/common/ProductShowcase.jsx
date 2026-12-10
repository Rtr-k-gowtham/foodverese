import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Button from './Button';
import ProductAccordion from './ProductAccordion';

/**
 * Two-column in-catalogue product showcase with image gallery and expandable specifications.
 */
export default function ProductShowcase({ product, onEnquire }) {
  const gallery = [
    { src: product.image, label: 'Culinary Preparation' },
    { src: product.packagingImage, label: 'Retort Packaging' },
  ];
  const [activeImg, setActiveImg] = useState(0);

  const specs = [
    { title: 'Ingredients', content: product.ingredients },
    { title: 'Allergen Information', content: product.allergenInfo },
    { title: 'Storage Instructions', content: product.storageInstructions },
    { title: 'Shelf-Life Information', content: product.shelfLife },
    { title: 'Packaging Format', content: product.packagingFormat },
  ];

  return (
    <article className="border border-[#E5E0D8] bg-white p-5 sm:p-7">
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* Left: Product Image, Packaging Image & Gallery */}
        <div className="lg:col-span-5">
          <div className="border border-[#E5E0D8] bg-white p-2">
            <div className="aspect-[4/3] w-full overflow-hidden bg-white">
              <img
                src={gallery[activeImg].src}
                alt={`${product.name} — ${gallery[activeImg].label}`}
                className={`h-full w-full ${
                  gallery[activeImg].src.includes('/product')
                    ? 'object-contain p-3'
                    : 'object-cover'
                }`}
                loading="lazy"
              />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            {gallery.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActiveImg(idx)}
                className={`flex items-center gap-2.5 border p-1.5 text-left transition-colors cursor-pointer ${
                  activeImg === idx
                    ? 'border-[#741B20] bg-[#F7F5F0]'
                    : 'border-[#E5E0D8] bg-white hover:border-[#B69A63]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-11 w-14 shrink-0 object-cover"
                  loading="lazy"
                />
                <span className="text-[11.5px] font-medium leading-tight text-[#292725]">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Details & Expandable Specifications */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="border border-[#B69A63]/60 bg-[#F7F5F0] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#741B20]">
                {product.categoryName}
              </span>
              <span className="border border-[#E5E0D8] px-2 py-0.5 text-[11px] font-medium text-[#38651C]">
                {product.formatType} &middot; {product.dietary}
              </span>
              <span className="text-[11.5px] text-[#5C5752]">{product.cuisine}</span>
            </div>

            <h3 className="mt-3 text-xl font-semibold text-[#292725] sm:text-2xl">
              <Link to={`/products/${product.id}`} className="hover:text-[#741B20] transition-colors">
                {product.name}
              </Link>
            </h3>

            <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5C5752]">
              {product.overview}
            </p>

            {/* Key Features */}
            <div className="mt-4">
              <h4 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#292725]">
                Key Features
              </h4>
              <ul className="mt-2 space-y-1.5">
                {product.keyFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-[13.5px] text-[#5C5752]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38651C]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Applications */}
            <div className="mt-4">
              <h4 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#292725]">
                Culinary Applications
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {product.applications.map((app) => (
                  <span
                    key={app}
                    className="border border-[#E5E0D8] bg-[#F7F5F0] px-2.5 py-1 text-[12px] text-[#292725]"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>

            {/* Expandable Technical Specifications */}
            <div className="mt-5">
              <ProductAccordion items={specs} />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button
              to={`/products/${product.id}`}
              variant="primary"
              size="md"
            >
              View Full Details
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outlineDark"
              size="md"
              onClick={() => onEnquire(product.name)}
            >
              Enquire for This Product
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
