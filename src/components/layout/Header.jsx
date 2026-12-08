import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import Container from '../common/Container';

const navLinks = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT US', to: '/about' },
  {
    label: 'PRODUCTS',
    to: '/products',
    children: [
      { label: 'All Products', to: '/products' },
      { label: 'Ready-to-Cook Gravies', to: '/products?category=ready-to-cook-gravies' },
      { label: 'Regional Gravies', to: '/products?category=regional-gravies' },
      { label: 'Heat & Eat', to: '/products?category=heat-and-eat' },
      { label: 'Jain Food Solutions', to: '/products?category=jain-food-solutions' },
      { label: 'Rice & Khichdi', to: '/products?category=rice-and-khichdi' },
      { label: 'Biryani Bases', to: '/products?category=biryani-bases' },
      { label: 'Chutneys & Marinades', to: '/products?category=chutneys-and-marinades' },
      { label: 'Sweets & Premixes', to: '/products?category=sweets-and-premixes' },
    ],
  },
  { label: 'MANUFACTURING', to: '/manufacturing-quality' },
  { label: 'B2B SOLUTIONS', to: '/industry-solutions' },
  { label: 'PRIVATE LABEL', to: '/private-label' },
  { label: 'CONTACT', to: '/contact' },
];

const socialLinks = [
  {
    name: 'Facebook',
    href: '/contact',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: '/contact',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '/contact',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: '/contact',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.5A2.75 2.75 0 0 0 2.42 7.19C1.92 8.9 1.92 12 1.92 12s0 3.1.5 4.81a2.75 2.75 0 0 0 1.94 1.94c1.71.5 7.64.5 7.64.5s5.93 0 7.64-.5a2.75 2.75 0 0 0 1.94-1.94c.5-1.71.5-4.81.5-4.81s0-3.1-.5-4.81ZM10 15.05V8.95L15.2 12 10 15.05Z" />
      </svg>
    ),
  },
];

/**
 * Two-row corporate navigation header with glitch-free fixed positioning,
 * scroll hysteresis, and smooth CSS collapse transitions.
 */
export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > 80) return true;
        if (prev && y < 30) return false;
        return prev;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setMobileOpen(false);
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <>
      {/* Constant-height layout spacer prevents scroll-jitter when fixed header shrinks */}
      <div className="h-[133px] lg:h-[171px]" aria-hidden="true" />

      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full bg-white transition-shadow duration-300 ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        {/* Top Navigation Row (smoothly collapses on desktop when scrolled) */}
        <div
          className={`overflow-hidden border-[#E5E0D8] transition-all duration-300 ease-out ${
            scrolled
              ? 'border-b lg:max-h-0 lg:border-b-0 lg:opacity-0'
              : 'border-b lg:max-h-[106px] lg:opacity-100'
          }`}
        >
          <Container>
            <div
              className={`flex items-center justify-between gap-4 transition-all duration-300 ease-out ${
                scrolled ? 'h-[62px] lg:h-[104px]' : 'h-[74px] lg:h-[104px]'
              }`}
            >
              {/* Left: Foodverse Global Logo */}
              <Link
                to="/"
                onClick={handleNavClick}
                className="flex shrink-0 items-center focus:outline-none"
                aria-label="Foodverse Global Home"
              >
                <img
                  src="/logo/foodverse-logo.png"
                  alt="Foodverse Global"
                  className={`h-auto transition-all duration-300 ease-out ${
                    scrolled ? 'w-[126px] lg:w-[165px]' : 'w-[140px] sm:w-[155px] lg:w-[165px]'
                  }`}
                />
              </Link>

              {/* Right (Desktop): Wide Search Input */}
              <form
                onSubmit={handleSearchSubmit}
                className="hidden w-full max-w-[430px] items-stretch lg:flex"
                role="search"
                aria-label="Search products"
              >
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="SEARCH PRODUCTS..."
                  aria-label="Search products"
                  className="h-[44px] flex-1 border border-r-0 border-[#E5E0D8] bg-white px-4 text-[12px] tracking-[1.5px] text-[#292725] placeholder:text-[#5C5752]/75 focus:border-[#741B20] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit product search"
                  className="flex h-[44px] w-[50px] shrink-0 items-center justify-center bg-[#741B20] text-white transition-colors hover:bg-[#5B1418] cursor-pointer"
                >
                  <Search className="h-4 w-4" strokeWidth={2} />
                </button>
              </form>

              {/* Right (Mobile): Hamburger Menu Button */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center border border-[#E5E0D8] text-[#292725] transition-colors hover:border-[#741B20] hover:text-[#741B20] lg:hidden cursor-pointer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </Container>
        </div>

        {/* Mobile Second Row: Smoothly collapsing search bar */}
        <div
          className={`overflow-hidden border-[#E5E0D8] bg-white transition-all duration-300 ease-out lg:hidden ${
            scrolled
              ? 'max-h-0 border-b-0 py-0 opacity-0'
              : 'max-h-[64px] border-b py-2.5 opacity-100'
          }`}
        >
          <Container>
            <form
              onSubmit={handleSearchSubmit}
              className="flex w-full items-stretch"
              role="search"
              aria-label="Mobile product search"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH PRODUCTS..."
                aria-label="Search products"
                className="h-[38px] flex-1 border border-r-0 border-[#E5E0D8] bg-white px-3 text-[11.5px] tracking-[1.2px] text-[#292725] placeholder:text-[#5C5752]/75 focus:border-[#741B20] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit mobile product search"
                className="flex h-[38px] w-[42px] shrink-0 items-center justify-center bg-[#741B20] text-white transition-colors hover:bg-[#5B1418] cursor-pointer"
              >
                <Search className="h-4 w-4" strokeWidth={2} />
              </button>
            </form>
          </Container>
        </div>

        {/* Bottom Navigation Row (Desktop — smoothly becomes single-row compact bar on scroll) */}
        <div className="hidden border-b border-[#E5E0D8] bg-white lg:block">
          <Container>
            <div
              className={`flex items-center justify-between gap-4 transition-all duration-300 ease-out ${
                scrolled ? 'h-[62px]' : 'h-[65px]'
              }`}
            >
              {/* Compact Logo smoothly slides in when scrolled */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-out ${
                  scrolled ? 'w-[126px] opacity-100' : 'w-0 opacity-0'
                }`}
              >
                <Link
                  to="/"
                  onClick={handleNavClick}
                  className="flex shrink-0 items-center focus:outline-none"
                  aria-label="Foodverse Global Home"
                  tabIndex={scrolled ? 0 : -1}
                >
                  <img
                    src="/logo/foodverse-logo.png"
                    alt="Foodverse Global"
                    className="h-auto w-[118px]"
                  />
                </Link>
              </div>

              {/* Left / Centre: Horizontal Navigation Menu */}
              <nav
                className={`flex items-center transition-all duration-300 ease-out ${
                  scrolled ? 'gap-5 xl:gap-6' : 'gap-6 xl:gap-8'
                }`}
                aria-label="Primary navigation"
              >
                {navLinks.map((item) => {
                  const isProductsActive = location.pathname.startsWith('/products');

                  return item.children ? (
                    <div
                      key={item.label}
                      className="relative flex h-[62px] items-center"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <div className="flex items-center gap-1">
                        <Link
                          to={item.to}
                          onClick={handleNavClick}
                          className={`whitespace-nowrap font-medium uppercase transition-all duration-300 ${
                            scrolled ? 'text-[12px] tracking-[1.5px]' : 'text-[13px] tracking-[2px]'
                          } ${
                            isProductsActive
                              ? 'text-[#741B20]'
                              : 'text-[#292725] hover:text-[#741B20]'
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDropdownOpen((prev) => !prev)}
                          className={`p-0.5 transition-colors cursor-pointer ${
                            isProductsActive
                              ? 'text-[#741B20]'
                              : 'text-[#292725] hover:text-[#741B20]'
                          }`}
                          aria-label="Toggle Products category menu"
                          aria-expanded={dropdownOpen}
                        >
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-150 ${
                              dropdownOpen ? 'rotate-180 text-[#741B20]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {dropdownOpen && (
                        <div className="absolute left-0 top-full z-50 w-64 border border-[#E5E0D8] bg-white py-2 shadow-sm">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              to={child.to}
                              onClick={handleNavClick}
                              className="block px-4 py-2 text-[12.5px] font-medium text-[#292725] transition-colors hover:bg-[#F7F5F0] hover:text-[#741B20]"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={handleNavClick}
                      className={({ isActive }) =>
                        `whitespace-nowrap font-medium uppercase transition-all duration-300 ${
                          scrolled ? 'text-[12px] tracking-[1.5px]' : 'text-[13px] tracking-[2px]'
                        } ${
                          isActive
                            ? 'text-[#741B20]'
                            : 'text-[#292725] hover:text-[#741B20]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  );
                })}
              </nav>

              {/* Right: Compact Search Icon (when scrolled) + Social Media Icons */}
              <div className="flex shrink-0 items-center gap-3.5" aria-label="Header actions">
                <div
                  className={`overflow-hidden transition-all duration-300 ease-out ${
                    scrolled ? 'w-8 opacity-100' : 'w-0 opacity-0'
                  }`}
                >
                  <Link
                    to="/products"
                    aria-label="Search products"
                    tabIndex={scrolled ? 0 : -1}
                    className="flex h-8 w-8 items-center justify-center bg-[#741B20] text-white transition-colors hover:bg-[#5B1418]"
                  >
                    <Search className="h-3.5 w-3.5" strokeWidth={2} />
                  </Link>
                </div>
                {socialLinks.map((soc) => (
                  <Link
                    key={soc.name}
                    to={soc.href}
                    aria-label={soc.name}
                    className="text-[#292725] transition-colors duration-200 hover:text-[#741B20]"
                  >
                    {soc.icon}
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </div>

        {/* Expandable Mobile Navigation Menu */}
        {mobileOpen && (
          <div className="border-b border-[#E5E0D8] bg-white lg:hidden">
            <Container className="py-4">
              <nav className="flex flex-col divide-y divide-[#E5E0D8]" aria-label="Mobile navigation">
                {navLinks.map((item) =>
                  item.children ? (
                    <div key={item.label} className="py-2.5">
                      <div className="flex items-center justify-between">
                        <Link
                          to={item.to}
                          onClick={handleNavClick}
                          className={`text-[13px] font-medium uppercase tracking-[2px] ${
                            location.pathname.startsWith('/products')
                              ? 'text-[#741B20]'
                              : 'text-[#292725]'
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen((prev) => !prev)}
                          className="p-1 text-[#292725] cursor-pointer"
                          aria-label="Expand product categories"
                          aria-expanded={mobileProductsOpen}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              mobileProductsOpen ? 'rotate-180 text-[#741B20]' : ''
                            }`}
                          />
                        </button>
                      </div>
                      {mobileProductsOpen && (
                        <div className="mt-2 ml-3 space-y-1 border-l border-[#E5E0D8] pl-3">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              to={child.to}
                              onClick={handleNavClick}
                              className="block py-1.5 text-[13px] text-[#5C5752] hover:text-[#741B20]"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={handleNavClick}
                      className={({ isActive }) =>
                        `py-3 text-[13px] font-medium uppercase tracking-[2px] ${
                          isActive ? 'text-[#741B20]' : 'text-[#292725]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )
                )}

                {/* Mobile Social Media Row */}
                <div className="flex items-center gap-5 pt-4">
                  {socialLinks.map((soc) => (
                    <Link
                      key={soc.name}
                      to={soc.href}
                      onClick={handleNavClick}
                      aria-label={soc.name}
                      className="text-[#292725] transition-colors hover:text-[#741B20]"
                    >
                      {soc.icon}
                    </Link>
                  ))}
                </div>
              </nav>
            </Container>
          </div>
        )}
      </header>
    </>
  );
}
