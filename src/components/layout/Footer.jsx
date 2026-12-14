import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Globe } from 'lucide-react';
import Container from '../common/Container';
import CertificationStrip from './CertificationStrip';
import { companyContact, navigationItems, productCategories } from '../../data/homeData';

/**
 * Corporate footer styled with the exact foodily/index-3.php Footer Style Three palette (#050505 & #beb996).
 */
export default function Footer() {
  return (
    <>
      <CertificationStrip />
      <footer className="bg-[#050505] text-white">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Introduction */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-[3px] bg-white px-3 py-2"
              aria-label="Foodverse Global Home"
            >
              <img
                src="/logo/foodverse-logo.png"
                alt="Foodverse Global"
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-[13.5px] leading-[1.8] text-white/80">
              {companyContact.brandName} manufactures authentic Ready-to-Eat and
              Ready-to-Cook Indian gravies, sauces, and culinary solutions for HoReCa,
              institutional, and private-label partners.
            </p>
            <div className="mt-6 flex items-center gap-3.5">
              <a
                href="https://foodverseglobal.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Foodverse Global Website"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#beb996] hover:text-[#beb996]"
              >
                <Globe className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                aria-label="Foodverse Global LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#beb996] hover:text-[#beb996]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </Link>
              <Link
                to="/contact"
                aria-label="Foodverse Global Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#beb996] hover:text-[#beb996]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Website Navigation */}
          <div className="lg:col-span-2">
            <h3 className="relative pb-3.5 text-[16px] font-semibold capitalize text-white">
              Navigation
              <span className="absolute bottom-0 left-0 h-[2px] w-[45px] bg-[#beb996]" />
            </h3>
            <ul className="mt-6 space-y-2.5 text-[13.5px]">
              {navigationItems.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/80 transition-colors hover:text-[#beb996]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="relative pb-3.5 text-[16px] font-semibold capitalize text-white">
              Product Portfolio
              <span className="absolute bottom-0 left-0 h-[2px] w-[45px] bg-[#beb996]" />
            </h3>
            <ul className="mt-6 space-y-2.5 text-[13.5px]">
              {productCategories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to="/products"
                    className="text-white/80 transition-colors hover:text-[#beb996]"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="relative pb-3.5 text-[16px] font-semibold capitalize text-white">
              Visit
              <span className="absolute bottom-0 left-0 h-[2px] w-[45px] bg-[#beb996]" />
            </h3>
            <ul className="mt-6 space-y-3.5 text-[13.5px] text-white/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#beb996]" />
                <a href={`tel:${companyContact.phone.replace(/\s+/g, '')}`} className="hover:text-[#beb996]">
                  {companyContact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#beb996]" />
                <a href={`mailto:${companyContact.email}`} className="hover:text-[#beb996]">
                  {companyContact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#beb996]" />
                <span>
                  <strong className="block text-[12px] font-medium text-[#beb996]">Head Office</strong>
                  {companyContact.headOffice}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#beb996]" />
                <span>
                  <strong className="block text-[12px] font-medium text-[#beb996]">Manufacturing Unit</strong>
                  {companyContact.factoryAddress}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-[13px] font-light text-white/80 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            <Link to="/" className="text-[#beb996] hover:underline">
              {companyContact.brandName}
            </Link>{' '}
            All Rights Reserved.
          </p>
          <p>Authentic RTE &amp; RTC Indian Food Manufacturing</p>
        </Container>
      </div>
    </footer>
    </>
  );
}
