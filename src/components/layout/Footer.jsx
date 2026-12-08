import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Globe } from 'lucide-react';
import Container from '../common/Container';
import { companyContact, navigationItems, productCategories } from '../../data/homeData';

/**
 * Multi-column corporate footer with verified company contact details and route links.
 */
export default function Footer() {
  return (
    <footer className="border-t border-[#E5E0D8] bg-[#292725] text-white">
      <Container className="py-14 lg:py-16">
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
            <p className="mt-4 max-w-sm text-[13.5px] leading-[1.65] text-white/75">
              {companyContact.brandName} manufactures authentic Ready-to-Eat and
              Ready-to-Cook Indian gravies, sauces, and culinary solutions for HoReCa,
              institutional, and private-label partners.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://foodverseglobal.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Foodverse Global Website"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-white/15 text-white/75 transition-colors hover:border-[#B69A63] hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                aria-label="Foodverse Global LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-white/15 text-white/75 transition-colors hover:border-[#B69A63] hover:text-white"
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-white/15 text-white/75 transition-colors hover:border-[#B69A63] hover:text-white"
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
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B69A63]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {navigationItems.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B69A63]">
              Product Portfolio
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {productCategories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to="/products"
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B69A63]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3.5 text-[13.5px] text-white/75">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A63]" />
                <a href={`tel:${companyContact.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                  {companyContact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A63]" />
                <a href={`mailto:${companyContact.email}`} className="hover:text-white">
                  {companyContact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A63]" />
                <span>
                  <strong className="block text-[12px] font-medium text-white">Head Office</strong>
                  {companyContact.headOffice}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A63]" />
                <span>
                  <strong className="block text-[12px] font-medium text-white">Manufacturing Unit</strong>
                  {companyContact.factoryAddress}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-[12.5px] text-white/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {companyContact.brandName} All rights reserved.</p>
          <p>Authentic RTE &amp; RTC Indian Food Manufacturing</p>
        </Container>
      </div>
    </footer>
  );
}
