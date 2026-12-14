import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Mail, MapPin, Menu, Phone, Search, X } from 'lucide-react';
import Container from '../common/Container';
import { companyContact } from '../../data/homeData';

const navLinks = [
  {
    label: 'HOME',
    to: '/',
    children: [
      { label: 'Home Overview', to: '/' },
      { label: 'Our Food Portfolio', to: '/#product-categories' },
      { label: 'Gravy Pouch Showcase', to: '/#gravy-showcase' },
      { label: 'Food Solutions', to: '/#solutions' },
      { label: 'B2B Sectors', to: '/#industry-solutions' },
    ],
  },
  {
    label: 'ABOUT US',
    to: '/about',
    matchPaths: ['/about', '/manufacturing-quality'],
    children: [
      { label: 'Our Story & History', to: '/about' },
      { label: 'Vision & Mission', to: '/about#vision-mission' },
      { label: 'Partner Perspectives', to: '/about#partner-perspectives' },
      { label: 'Manufacturing & Quality', to: '/manufacturing-quality' },
    ],
  },
  {
    label: 'PRODUCTS',
    to: '/products',
    matchPaths: ['/products'],
    children: [
      { label: 'All Categories', to: '/products' },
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
  {
    label: 'SOLUTIONS',
    to: '/industry-solutions',
    matchPaths: ['/industry-solutions', '/private-label'],
    children: [
      { label: 'All Solutions', to: '/industry-solutions' },
      { label: 'International Culinary Diversity', to: '/industry-solutions/international-culinary-diversity' },
      { label: 'HoReCa, QSRs & Professional Kitchens', to: '/industry-solutions/horeca-qsr-kitchens' },
      { label: 'Private Label Manufacturing', to: '/private-label' },
      { label: 'Global Manufacturing Partnerships', to: '/industry-solutions/global-food-manufacturing-partnerships' },
      { label: 'Manufacturing & Quality', to: '/manufacturing-quality' },
    ],
  },
  {
    label: 'CONTACT',
    to: '/contact',
    matchPaths: ['/contact'],
    children: [
      { label: 'Contact & Business Enquiry', to: '/contact' },
      { label: 'Brochures & Downloads', to: '/contact#downloads' },
      { label: 'Industry Articles & Insights', to: '/contact#articles' },
    ],
  },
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
 * Header Style Three layout matching foodily/index-3.php colors (#beb996 search, #de9190 accents, #27272f text).
 */
export default function Header({ onOpenQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [searchPopupOpen, setSearchPopupOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [popupSearchQuery, setPopupSearchQuery] = useState('');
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

  useEffect(() => {
    if (!searchPopupOpen && !sidebarOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchPopupOpen(false);
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchPopupOpen, sidebarOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileExpanded(null);
    setSidebarOpen(false);
  };

  const isNavActive = (item) => {
    if (item.to === '/') return location.pathname === '/';
    if (item.matchPaths) {
      return item.matchPaths.some((p) => location.pathname.startsWith(p));
    }
    return location.pathname.startsWith(item.to);
  };

  const submitSearch = (query) => {
    const trimmed = query.trim();
    setMobileOpen(false);
    setSearchPopupOpen(false);
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    submitSearch(searchQuery);
  };

  const handlePopupSearchSubmit = (e) => {
    e.preventDefault();
    submitSearch(popupSearchQuery);
  };

  return (
    <>
      {/* Constant-height layout spacer prevents scroll-jitter when fixed header shrinks */}
      <div className="h-[133px] lg:h-[171px]" aria-hidden="true" />

      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full bg-white transition-shadow duration-300 ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        {/* Header Upper (smoothly collapses on desktop when scrolled) */}
        <div
          className={`overflow-hidden border-[#efefef] transition-all duration-300 ease-out ${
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

              {/* Right (Desktop): Wide Search Input matching index-3.php */}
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
                  placeholder="SEARCH"
                  aria-label="Search products"
                  className="h-[55px] flex-1 border border-r-0 border-[#f1f1f1] bg-white px-7 text-[12px] uppercase tracking-[2px] text-[#000000] placeholder:text-[#ecc7c7] focus:border-[#de9190] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit product search"
                  className="flex h-[55px] w-[55px] shrink-0 items-center justify-center bg-[#beb996] text-white transition-colors hover:bg-[#de9190] cursor-pointer"
                >
                  <Search className="h-4 w-4" strokeWidth={2} />
                </button>
              </form>

              {/* Right (Mobile): Sidebar & Hamburger Menu Button */}
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#efefef] text-[#27272f] transition-colors hover:border-[#de9190] hover:text-[#de9190] cursor-pointer"
                  aria-label="Open company info panel"
                >
                  <span className="flex flex-col gap-1">
                    <span className="block h-[2px] w-4 bg-current" />
                    <span className="block h-[2px] w-3 bg-current" />
                    <span className="block h-[2px] w-4 bg-current" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#efefef] text-[#27272f] transition-colors hover:border-[#de9190] hover:text-[#de9190] cursor-pointer"
                  aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={mobileOpen}
                >
                  {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>
          </Container>
        </div>

        {/* Mobile Second Row: Smoothly collapsing search bar */}
        <div
          className={`overflow-hidden border-[#efefef] bg-white transition-all duration-300 ease-out lg:hidden ${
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
                placeholder="SEARCH"
                aria-label="Search products"
                className="h-[38px] flex-1 border border-r-0 border-[#f1f1f1] bg-white px-3 text-[11.5px] uppercase tracking-[1.5px] text-[#27272f] placeholder:text-[#ecc7c7] focus:border-[#de9190] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit mobile product search"
                className="flex h-[38px] w-[42px] shrink-0 items-center justify-center bg-[#beb996] text-white transition-colors hover:bg-[#de9190] cursor-pointer"
              >
                <Search className="h-4 w-4" strokeWidth={2} />
              </button>
            </form>
          </Container>
        </div>

        {/* Header Lower / Sticky Compact Bar (Desktop) */}
        <div className="hidden border-b border-[#e8f1f7] bg-white lg:block">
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

              {/* Left / Centre: Horizontal Navigation Menu with #de9190 bottom indicator */}
              <nav
                className={`flex items-center transition-all duration-300 ease-out ${
                  scrolled ? 'gap-5 xl:gap-6' : 'gap-6 xl:gap-8'
                }`}
                aria-label="Primary navigation"
              >
                {navLinks.map((item) => {
                  const isActive = isNavActive(item);
                  const isOpen = openDropdown === item.label;

                  return item.children ? (
                    <div
                      key={item.label}
                      className="group relative flex h-[62px] items-center"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown((prev) => (prev === item.label ? null : prev))}
                    >
                      <div className="relative flex items-center gap-1 py-2">
                        <Link
                          to={item.to}
                          onClick={handleNavClick}
                          className={`whitespace-nowrap font-normal uppercase transition-all duration-300 ${
                            scrolled ? 'text-[12.5px] tracking-[2px]' : 'text-[14px] tracking-[3px]'
                          } ${
                            isActive
                              ? 'text-[#de9190]'
                              : 'text-[#27272f] hover:text-[#111111]'
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setOpenDropdown((prev) => (prev === item.label ? null : item.label))}
                          className={`p-0.5 transition-colors cursor-pointer ${
                            isActive
                              ? 'text-[#de9190]'
                              : 'text-[#27272f] hover:text-[#de9190]'
                          }`}
                          aria-label={`Toggle ${item.label} menu`}
                          aria-expanded={isOpen}
                        >
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-150 ${
                              isOpen ? 'rotate-180 text-[#de9190]' : ''
                            }`}
                          />
                        </button>
                        <span
                          className={`absolute bottom-0 left-0 h-[2px] bg-[#de9190] transition-all duration-300 ${
                            isActive ? 'w-1/2 opacity-100' : 'w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-100'
                          }`}
                        />
                      </div>

                      {isOpen && (
                        <div className="absolute left-0 top-full z-50 w-72 bg-white py-3 shadow-[0_0_10px_rgba(0,0,0,0.10)]">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              to={child.to}
                              onClick={handleNavClick}
                              className="group/item relative flex items-center border-b border-[#f9f9f9] px-5 py-2.5 text-[13.5px] font-medium text-[#27272f] transition-all duration-300 last:border-b-0 hover:pl-7 hover:text-[#de9190]"
                            >
                              <span className="absolute left-3 text-[10px] text-[#de9190] opacity-0 transition-opacity group-hover/item:opacity-100">
                                //
                              </span>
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
                      className={({ isActive: navActive }) =>
                        `group relative whitespace-nowrap py-2 font-normal uppercase transition-all duration-300 ${
                          scrolled ? 'text-[12.5px] tracking-[2px]' : 'text-[14px] tracking-[3px]'
                        } ${
                          navActive
                            ? scrolled
                              ? 'text-[#de9190]'
                              : 'text-[#111111]'
                            : 'text-[#27272f] hover:text-[#111111]'
                        }`
                      }
                    >
                      {({ isActive: navActive }) => (
                        <>
                          {item.label}
                          <span
                            className={`absolute bottom-0 left-0 h-[2px] bg-[#de9190] transition-all duration-300 ${
                              navActive
                                ? 'w-1/2 opacity-100'
                                : 'w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-100'
                            }`}
                          />
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </nav>

              {/* Right: Sticky Search Popup + Sidebar Drawer Triggers OR Social Media Icons */}
              <div className="flex shrink-0 items-center gap-4" aria-label="Header actions">
                {scrolled ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setSearchPopupOpen(true)}
                      aria-label="Open product search popup"
                      className="flex h-8 w-8 items-center justify-center text-[#000000] transition-colors hover:text-[#de9190] cursor-pointer"
                    >
                      <Search className="h-4 w-4" strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(true)}
                      aria-label="Open info sidebar"
                      className="flex h-8 w-8 flex-col items-end justify-center gap-1.5 text-[#000000] transition-colors hover:text-[#de9190] cursor-pointer"
                    >
                      <span className="block h-[2px] w-5 bg-current" />
                      <span className="block h-[2px] w-3.5 bg-current" />
                      <span className="block h-[2px] w-5 bg-current" />
                    </button>
                  </>
                ) : (
                  <>
                    {socialLinks.map((soc) => (
                      <Link
                        key={soc.name}
                        to={soc.href}
                        aria-label={soc.name}
                        className="text-[#27272f] transition-colors duration-300 hover:text-[#beb996]"
                      >
                        {soc.icon}
                      </Link>
                    ))}
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(true)}
                      aria-label="Open info sidebar"
                      className="ml-1 flex h-8 w-8 flex-col items-end justify-center gap-1.5 text-[#27272f] transition-colors hover:text-[#beb996] cursor-pointer"
                    >
                      <span className="block h-[2px] w-5 bg-current" />
                      <span className="block h-[2px] w-3.5 bg-current" />
                      <span className="block h-[2px] w-5 bg-current" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </Container>
        </div>

        {/* Expandable Mobile Navigation Menu */}
        {mobileOpen && (
          <div className="border-b border-[#efefef] bg-white lg:hidden">
            <Container className="py-4">
              <nav className="flex flex-col divide-y divide-[#efefef]" aria-label="Mobile navigation">
                {navLinks.map((item) => {
                  const isActive = isNavActive(item);
                  const isExpanded = mobileExpanded === item.label;

                  return item.children ? (
                    <div key={item.label} className="py-2.5">
                      <div className="flex items-center justify-between">
                        <Link
                          to={item.to}
                          onClick={handleNavClick}
                          className={`text-[13px] font-medium uppercase tracking-[2px] ${
                            isActive ? 'text-[#de9190]' : 'text-[#27272f]'
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded((prev) => (prev === item.label ? null : item.label))
                          }
                          className="p-1 text-[#27272f] cursor-pointer"
                          aria-label={`Expand ${item.label} menu`}
                          aria-expanded={isExpanded}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? 'rotate-180 text-[#de9190]' : ''
                            }`}
                          />
                        </button>
                      </div>
                      {isExpanded && (
                        <div className="mt-2 ml-3 space-y-1 border-l border-[#efefef] pl-3">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              to={child.to}
                              onClick={handleNavClick}
                              className="block py-1.5 text-[13px] text-[#5e5e5e] hover:text-[#de9190]"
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
                      className={({ isActive: navActive }) =>
                        `py-3 text-[13px] font-medium uppercase tracking-[2px] ${
                          navActive ? 'text-[#de9190]' : 'text-[#27272f]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  );
                })}

                {/* Mobile Social Media Row */}
                <div className="flex items-center gap-5 pt-4">
                  {socialLinks.map((soc) => (
                    <Link
                      key={soc.name}
                      to={soc.href}
                      onClick={handleNavClick}
                      aria-label={soc.name}
                      className="text-[#27272f] transition-colors hover:text-[#beb996]"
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

      {/* Full-Screen Search Popup Overlay (matching index-3.php .search-popup) */}
      {searchPopupOpen && (
        <div
          className="fv-modal-enter fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search Products"
          onClick={() => setSearchPopupOpen(false)}
        >
          <button
            type="button"
            onClick={() => setSearchPopupOpen(false)}
            aria-label="Close search popup"
            className="absolute right-8 top-8 flex h-[60px] w-[60px] items-center justify-center rounded-full border-b-[3px] border-white bg-[#de9190] text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          <form
            onSubmit={handlePopupSearchSubmit}
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[700px] overflow-hidden bg-white shadow-2xl"
          >
            <input
              type="search"
              autoFocus
              value={popupSearchQuery}
              onChange={(e) => setPopupSearchQuery(e.target.value)}
              placeholder="Search Here..."
              className="h-[70px] flex-1 px-7 text-[18px] font-medium text-[#000000] placeholder:text-[#777777] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-[70px] w-[72px] shrink-0 items-center justify-center bg-[#beb996] text-white transition-colors hover:bg-[#91ad41] cursor-pointer"
            >
              <Search className="h-5 w-5" />
            </button>
          </form>
        </div>
      )}

      {/* Slide-out Info Sidebar Drawer (matching index-3.php .sidebar-info-contents) */}
      {sidebarOpen && (
        <div
          className="fv-modal-enter fixed inset-0 z-50 flex justify-end bg-black/70"
          role="dialog"
          aria-modal="true"
          aria-label="Company Information Sidebar"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="relative flex h-full w-full max-w-[380px] flex-col justify-between overflow-y-auto bg-[#111111] p-8 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-10">
                <Link
                  to="/"
                  onClick={handleNavClick}
                  className="inline-flex rounded-[3px] bg-white px-3 py-2"
                >
                  <img
                    src="/logo/foodverse-logo.png"
                    alt="Foodverse Global"
                    className="h-8 w-auto"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close sidebar"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#de9190] hover:text-[#de9190] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h2 className="text-[20px] font-medium text-white">About Us</h2>
              <p className="mt-4 text-[14px] leading-[1.75] text-white/90">
                Foodverse Global Pvt. Ltd. manufactures authentic Ready-to-Eat and
                Ready-to-Cook Indian gravies, regional sauces, biryani bases, and
                private-label food solutions using advanced retort sterilization in Nagpur.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {onOpenQuote ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false);
                      onOpenQuote();
                    }}
                    className="rounded-full bg-[#de9190] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#91ad41] cursor-pointer"
                  >
                    Consultation
                  </button>
                ) : (
                  <Link
                    to="/contact"
                    onClick={handleNavClick}
                    className="rounded-full bg-[#de9190] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#91ad41]"
                  >
                    Consultation
                  </Link>
                )}
              </div>

              <div className="mt-14 border-t border-white/10 pt-8">
                <h3 className="text-[20px] font-medium text-white">Contact Info</h3>
                <ul className="mt-5 space-y-4 text-[15px] text-white/90">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#de9190]" />
                    <span>{companyContact.headOffice}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#de9190]" />
                    <span>{companyContact.factoryAddress}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#de9190]" />
                    <a
                      href={`tel:${companyContact.phone.replace(/\s+/g, '')}`}
                      className="hover:text-[#de9190]"
                    >
                      {companyContact.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#de9190]" />
                    <a
                      href={`mailto:${companyContact.email}`}
                      className="hover:text-[#de9190]"
                    >
                      {companyContact.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2.5">
                {socialLinks.map((soc) => (
                  <Link
                    key={soc.name}
                    to={soc.href}
                    onClick={handleNavClick}
                    aria-label={soc.name}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#222222] transition-colors hover:bg-[#de9190] hover:text-white"
                  >
                    {soc.icon}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
