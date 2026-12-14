export const navigationItems = [
  { label: 'Home', to: '/' },
  {
    label: 'Products',
    to: '/products',
    children: [
      { label: 'All Products', to: '/products' },
      { label: 'Ready-to-Cook Gravies', to: '/products?category=ready-to-cook-gravies' },
      { label: 'Regional Gravies', to: '/products?category=regional-gravies' },
      { label: 'Heat & Eat', to: '/products?category=heat-and-eat' },
      { label: 'Jain Food Solutions', to: '/products?category=jain-food-solutions' },
      { label: 'Rice & Khichdi', to: '/products?category=rice-and-khichdi' },
      { label: 'Biryani Bases', to: '/products?category=biryani-bases' },
    ],
  },
  { label: 'About Us', to: '/about' },
  { label: 'Manufacturing & Quality', to: '/manufacturing-quality' },
  { label: 'B2B Solutions', to: '/industry-solutions' },
  { label: 'Private Label', to: '/private-label' },
  { label: 'Contact & Resources', to: '/contact' },
];

export const heroSlides = [
  {
    id: 'slide-culinary',
    category: 'RTE & RTC Food Solutions',
    title: 'Authentic Indian Flavours. Engineered for Business.',
    description:
      'Delivering authentic Ready-to-Eat and Ready-to-Cook food solutions through culinary expertise, advanced manufacturing and customised food partnerships.',
    meta: ['Retort Technology', '60+ Culinary Solutions', 'Nagpur, India'],
    image: '/images/hero-culinary.jpg',
    imageAlt: 'Authentic Indian curries, gravies, and culinary preparations by Foodverse Global',
    to: '/products',
  },
  {
    id: 'slide-retort',
    category: 'Retort Processing',
    title: '12+ Months Ambient Shelf Life. Zero Chemical Preservatives.',
    description:
      'Calibrated thermal sterilization inside high-barrier multi-layer aluminum pouches locks in natural spice aroma and colour without cold-chain dependency.',
    meta: ['Butibori Plant', 'Multi-Layer Pouches', 'HoReCa & Retail'],
    image: '/images/retort-manufacturing.jpg',
    imageAlt: 'Foodverse Global stainless steel retort food manufacturing facility',
    to: '/manufacturing-quality',
  },
  {
    id: 'slide-private-label',
    category: 'Private Label & B2B',
    title: 'Customised Formulations & Scalable Kitchen Supply.',
    description:
      'From 1 kg institutional pouches to retail private-label lines, our culinary R&D team partners with restaurants, QSRs, and export brands.',
    meta: ['Custom Recipes', '1 kg & Retail Packs', 'Pan-India & Export'],
    image: '/images/about-kitchen.jpg',
    imageAlt: 'Commercial culinary preparation at Foodverse Global kitchen',
    to: '/private-label',
  },
];

export const trustHighlights = [
  {
    id: 'rte-rtc',
    title: 'RTE & RTC Food Solutions',
    subtitle: 'Over 60 culinary bases, gravies, and ready meals',
    icon: 'UtensilsCrossed',
  },
  {
    id: 'retort',
    title: 'Advanced Retort Technology',
    subtitle: 'Ambient shelf stability without chemical preservatives',
    icon: 'ShieldCheck',
  },
  {
    id: 'custom',
    title: 'Custom Product Development',
    subtitle: 'Tailored recipes, spice profiles, and pack sizes',
    icon: 'SlidersHorizontal',
  },
  {
    id: 'b2b',
    title: 'B2B Manufacturing Partnerships',
    subtitle: 'Reliable supply for HoReCa, QSR, and retail brands',
    icon: 'Handshake',
  },
];

export const aboutContent = {
  label: 'ABOUT FOODVERSE GLOBAL',
  heading: 'Bringing Authentic Food Experiences to Every Table.',
  intro:
    'Headquartered in Nagpur, India, Foodverse Global Pvt. Ltd. manufactures authentic Ready-to-Eat (RTE) and Ready-to-Cook (RTC) Indian food solutions engineered for consistency, scale, and culinary integrity.',
  supporting:
    'Operating from our modern manufacturing facility in the Butibori Industrial Area, we combine traditional Indian spice craft with advanced retort sterilization and multi-layer pouch packaging. Whether serving commercial kitchens, institutional caterers, or retail private-label brands, our products deliver consistent flavour with extended ambient shelf life and reduced cold-chain dependency.',
  ctaLabel: 'Explore Our Story',
  image: '/images/about-kitchen.jpg',
  imageAlt: 'Commercial culinary preparation at Foodverse Global kitchen',
};

export const productCategories = [
  {
    id: 'rtc-gravies',
    title: 'Ready-to-Cook Gravies',
    description:
      'Foundational culinary bases including Classic Makhani, Bhuna, Yellow, White, and Palak gravies for rapid kitchen assembly.',
    image: '/images/cat-gravies.jpg',
    imageAlt: 'Authentic Indian Ready-to-Cook Makhani and Bhuna gravies',
    packFormats: '1 kg Institutional Pouch & Retail Packs',
    items: [
      'Classic Makhani Gravy',
      'Bhuna Gravy',
      'Classic Yellow Gravy',
      'White Gravy',
      'Palak Gravy',
      'Dahi Gravy',
      'Pepper Gravy',
      'Red Gravy',
    ],
  },
  {
    id: 'regional-gravies',
    title: 'Regional Gravies',
    description:
      'Region-specific Indian recipe bases such as Vatana Misal Rasa, Desi Tadka, and Kheema Masala crafted for authentic character.',
    image: '/images/cat-regional.jpg',
    imageAlt: 'Traditional Indian regional gravy served in ceramic bowl',
    packFormats: '1 kg HoReCa Pouch & Custom Batch Sizes',
    items: [
      'Vatana Misal Rasa Gravy',
      'Desi Tadka',
      'Kheema Masala',
      'Regional Curry Bases',
    ],
  },
  {
    id: 'rte-foods',
    title: 'Ready-to-Eat Foods',
    description:
      'Heat-and-eat Indian curries and complete meal solutions sealed in retort pouches for ambient storage and immediate service.',
    image: '/images/cat-rte.jpg',
    imageAlt: 'Ready-to-eat Indian dal and curry meal',
    packFormats: 'Ambient Retort Pouches (12+ Months Shelf Life)',
    items: [
      'Heat & Eat Curries',
      'Complete Ambient Meals',
      'Dal Preparations',
    ],
  },
  {
    id: 'rice-khichdi',
    title: 'Rice & Khichdi',
    description:
      'Wholesome Dal Khichdi, 5-Grain Khichdi, Quinoa Khichdi, and aromatic biryani bases including Hyderabadi and Lucknowi styles.',
    image: '/images/cat-biryani.jpg',
    imageAlt: 'Aromatic Indian biryani and rice preparation',
    packFormats: 'Retail & Institutional Retort Packs',
    items: [
      'Dal Khichdi',
      '5-Grain Khichdi',
      'Quinoa Khichdi',
      'Hyderabadi Biryani Base',
      'Lucknowi Biryani Base',
      'Afghani Biryani Base',
    ],
  },
  {
    id: 'jain-solutions',
    title: 'Jain Food Solutions',
    description:
      'Dedicated onion-free and garlic-free gravies and meal preparations formulated to meet strict dietary standards without compromise.',
    image: '/images/cat-jain.jpg',
    imageAlt: 'Jain-friendly paneer and spinach curry without onion or garlic',
    packFormats: '1 kg Institutional & Retail Pouches',
    items: [
      'Jain Makhani Gravy (No Onion / No Garlic)',
      'Jain Yellow Gravy',
      'Jain Palak Base',
      'Jain Ready-to-Eat Meals',
    ],
  },
  {
    id: 'sauces-bases',
    title: 'Sauces & Cooking Bases',
    description:
      'Concentrated gravies, Chop Masala, and versatile curry pastes engineered to streamline commercial kitchen prep times.',
    image: '/images/cat-sauces.jpg',
    imageAlt: 'Indian spices and concentrated cooking masala bases',
    packFormats: 'Concentrated Institutional Packs',
    items: [
      'Chop Masala',
      'Concentrated Makhani Gravy',
      'Concentrated Bhuna Gravy',
      'Concentrated Palak Gravy',
    ],
  },
  {
    id: 'marinades-chutneys',
    title: 'Marinades & Chutneys',
    description:
      'Consistent Achari marinades, tandoori bases, and authentic accompaniments prepared for grilling, roasting, and table service.',
    image: '/images/cat-chutneys.jpg',
    imageAlt: 'Fresh Indian mint and spice chutneys',
    packFormats: 'HoReCa & QSR Dispensing Pouches',
    items: [
      'Achari Marinade',
      'Tandoori & Grill Marinades',
      'Mint & Tamarind Chutneys',
    ],
  },
  {
    id: 'sweets-premixes',
    title: 'Sweets & Premixes',
    description:
      'Traditional Indian desserts including Moong Dal Halwa, Gajar Halwa, and Kesari Sheera prepared with authentic ghee and aromatics.',
    image: '/images/cat-sweets.jpg',
    imageAlt: 'Traditional Indian halwa dessert garnished with nuts',
    packFormats: 'Ambient Retort Dessert Pouches',
    items: [
      'Moong Dal Halwa',
      'Gajar Halwa',
      'Kesari Sheera',
    ],
  },
];

export const featuredProducts = [
  {
    id: 'classic-makhani-gravy',
    name: 'Classic Makhani Gravy',
    category: 'Ready Gravy',
    description:
      'Velvety tomato-butter base balanced with aromatic kasuri methi and mild spices, ready for paneer, chicken, or vegetable finishes.',
    image: '/images/product/12.png',
    imageAlt: 'Classic Makhani Gravy Foodverse Global Pouch',
  },
  {
    id: 'bhuna-gravy',
    name: 'Bhuna Gravy',
    category: 'Ready Gravy',
    description:
      'Slow-caramelised onion, tomato, and roasted spice base delivering deep homestyle richness for North Indian curries.',
    image: '/images/product/10.png',
    imageAlt: 'Bhuna Gravy Foodverse Global Pouch',
  },
  {
    id: 'hyderabadi-biryani-base',
    name: 'Hyderabadi Biryani Base',
    category: 'Biryani Bases',
    description:
      'Aromatic blend of caramelised onions, whole spices, mint, and saffron notes designed for consistent layered biryani service.',
    image: '/images/cat-biryani.jpg',
    imageAlt: 'Hyderabadi Biryani prepared with aromatic base',
  },
  {
    id: 'dal-khichdi',
    name: 'Dal Khichdi',
    category: 'Heat & Eat',
    description:
      'Comforting lentil and rice preparation sealed via retort processing for ambient storage and quick heat-and-serve convenience.',
    image: '/images/cat-rte.jpg',
    imageAlt: 'Ready-to-eat Dal Khichdi meal',
  },
];

export const instagramGallery = [
  {
    id: 'ig-1',
    title: 'Classic Makhani Gravy',
    category: 'Ready-to-Cook Gravies',
    image: '/images/cat-gravies.jpg',
  },
  {
    id: 'ig-2',
    title: 'Hyderabadi Biryani Base',
    category: 'Biryani Bases',
    image: '/images/cat-biryani.jpg',
  },
  {
    id: 'ig-3',
    title: 'Regional Curry Bases',
    category: 'Regional Gravies',
    image: '/images/cat-regional.jpg',
  },
  {
    id: 'ig-4',
    title: 'Jain Palak & Paneer',
    category: 'Jain Food Solutions',
    image: '/images/cat-jain.jpg',
  },
  {
    id: 'ig-5',
    title: 'Heat & Eat Dal Khichdi',
    category: 'Ready-to-Eat Foods',
    image: '/images/cat-rte.jpg',
  },
  {
    id: 'ig-6',
    title: 'Moong Dal & Gajar Halwa',
    category: 'Sweets & Premixes',
    image: '/images/cat-sweets.jpg',
  },
  {
    id: 'ig-7',
    title: 'Concentrated Cooking Bases',
    category: 'Sauces & Pastes',
    image: '/images/cat-sauces.jpg',
  },
  {
    id: 'ig-8',
    title: 'Mint & Achari Accompaniments',
    category: 'Marinades & Chutneys',
    image: '/images/cat-chutneys.jpg',
  },
];

export const culinaryInsights = [
  {
    id: 'insight-retort',
    category: 'Retort Technology',
    title: 'How Industrial Retort Sterilization Preserves Authentic Indian Flavour',
    meta: ['Butibori Plant', '12+ Months Shelf Life', 'Preservative-Free'],
    description:
      'Calibrated autoclave sterilization inside high-barrier multi-layer aluminum pouches eliminates pathogens while locking in slow-cooked spice aroma, colour, and culinary texture at ambient room temperature.',
    image: '/images/retort-manufacturing.jpg',
    imageAlt: 'Foodverse Global stainless steel retort manufacturing unit',
    to: '/articles/insight-retort',
  },
  {
    id: 'insight-kitchen',
    category: 'Kitchen Precision',
    title: 'Standardising Multi-Outlet Menus Without Compromising Chef Craft',
    meta: ['HoReCa & QSR', '1 kg Pouches', 'Zero Prep Wastage'],
    description:
      'Replace hours of onion peeling, tomato simmering, and masala grinding with batch-consistent base gravies—cutting ticket turnaround times and preserving identical flavour across every outlet.',
    image: '/images/about-kitchen.jpg',
    imageAlt: 'Foodverse Global commercial kitchen preparation',
    to: '/articles/insight-kitchen',
  },
];

export const popularCarouselItems = [
  {
    id: 'pop-1',
    name: 'Classic Makhani Gravy',
    category: 'Ready-to-Cook',
    image: '/images/product/12.png',
    isPouch: true,
    to: '/products?category=ready-to-cook-gravies',
  },
  {
    id: 'pop-2',
    name: 'Bhuna Gravy',
    category: 'Ready-to-Cook',
    image: '/images/product/10.png',
    isPouch: true,
    to: '/products?category=ready-to-cook-gravies',
  },
  {
    id: 'pop-3',
    name: 'Classic Yellow Gravy',
    category: 'Ready-to-Cook',
    image: '/images/product/11.png',
    isPouch: true,
    to: '/products?category=ready-to-cook-gravies',
  },
  {
    id: 'pop-4',
    name: 'Palak Gravy Base',
    category: 'Ready-to-Cook',
    image: '/images/product/13.png',
    isPouch: true,
    to: '/products?category=ready-to-cook-gravies',
  },
  {
    id: 'pop-5',
    name: 'White Mughlai Gravy',
    category: 'Ready-to-Cook',
    image: '/images/product/14.png',
    isPouch: true,
    to: '/products?category=ready-to-cook-gravies',
  },
  {
    id: 'pop-6',
    name: 'Chop Masala Base',
    category: 'Concentrated Bases',
    image: '/images/product/15.png',
    isPouch: true,
    to: '/products?category=sauces',
  },
  {
    id: 'pop-7',
    name: 'Hyderabadi Biryani Base',
    category: 'Biryani Bases',
    image: '/images/cat-biryani.jpg',
    isPouch: false,
    to: '/products?category=biryani-bases',
  },
  {
    id: 'pop-8',
    name: 'Moong Dal Halwa',
    category: 'Sweets & Premixes',
    image: '/images/cat-sweets.jpg',
    isPouch: false,
    to: '/products?category=sweets-and-premixes',
  },
];

export const industryShowcaseGrid = [
  {
    id: 'grid-hotels',
    category: 'Hospitality',
    meta: ['Banquets', 'Room Service', 'Ambient Storage'],
    title: 'Hotels & Resorts',
    description:
      'Consistent banquet, room-service, and multi-cuisine kitchen execution across properties with zero cold-chain strain.',
    image: '/images/hero-culinary.jpg',
    to: '/industry-solutions/hotels-resorts',
  },
  {
    id: 'grid-restaurants',
    category: 'Foodservice',
    meta: ['Faster Tickets', 'Uniform Yield', 'Chef Finishing'],
    title: 'Restaurants',
    description:
      'Reduced prep labour and faster ticket times while maintaining chef-grade regional flavour on every plate.',
    image: '/images/cat-gravies.jpg',
    to: '/industry-solutions/restaurants',
  },
  {
    id: 'grid-qsr',
    category: 'Scaling',
    meta: ['Multi-Outlet', 'Zero Drift', '1 kg Pouches'],
    title: 'QSR & Cloud Kitchens',
    description:
      'Standardised gravy and sauce bases built for multi-outlet consistency and rapid delivery-kitchen scaling.',
    image: '/images/cat-biryani.jpg',
    to: '/industry-solutions/qsr-cloud-kitchens',
  },
  {
    id: 'grid-catering',
    category: 'Institutional',
    meta: ['High Volume', 'Jain Variants', 'Predictable Cost'],
    title: 'Catering & Institutions',
    description:
      'High-volume institutional packs engineered for predictable portion yield, dietary compliance, and minimal wastage.',
    image: '/images/cat-rte.jpg',
    to: '/industry-solutions/catering-institutions',
  },
  {
    id: 'grid-central',
    category: 'Commissary',
    meta: ['Concentrates', 'Chop Masala', 'Hub & Spoke'],
    title: 'Central Kitchens',
    description:
      'Concentrated bases and ambient pouches that simplify hub-and-spoke food distribution across cities.',
    image: '/images/cat-sauces.jpg',
    to: '/industry-solutions/central-kitchens',
  },
  {
    id: 'grid-fmcg',
    category: 'Private Label',
    meta: ['Retail Packs', 'Custom R&D', 'Export Ready'],
    title: 'FMCG & Retail Brands',
    description:
      'Shelf-stable Ready-to-Eat meals and cooking gravies ready for modern trade, retail shelves, and export markets.',
    image: '/images/cat-sweets.jpg',
    to: '/industry-solutions/fmcg-retail-brands',
  },
];

export const whyFoodverse = [
  {
    id: 'authentic-flavours',
    title: 'Authentic Regional Flavours',
    description:
      'Recipes developed by culinary specialists using whole spices and traditional slow-cooking techniques across North, South, and Jain cuisines.',
    icon: 'Flame',
  },
  {
    id: 'consistent-manufacturing',
    title: 'Consistent Manufacturing',
    description:
      'Standardised batch formulation ensures identical taste, colour, viscosity, and portion yield across every institutional and retail pack.',
    icon: 'Layers',
  },
  {
    id: 'retort-technology',
    title: 'Advanced Retort Technology',
    description:
      'Thermal sterilization inside multi-layer aluminum pouches locks in freshness and enables extended room-temperature shelf life without preservatives.',
    icon: 'Thermometer',
  },
  {
    id: 'customised-solutions',
    title: 'Customised Food Solutions',
    description:
      'Flexible R&D support for bespoke spice profiles, concentrated formats, and private-label packaging tailored to your business model.',
    icon: 'ChefHat',
  },
];

export const manufacturingSteps = [
  {
    step: '01',
    title: 'Ingredient Selection',
    description:
      'Careful sourcing and inspection of fresh produce, whole spices, and raw ingredients for batch uniformity.',
  },
  {
    step: '02',
    title: 'Food Preparation',
    description:
      'Controlled culinary cooking in hygienic stainless-steel kettles to preserve authentic aroma and texture.',
  },
  {
    step: '03',
    title: 'Sealing & Packaging',
    description:
      'Precision filling into high-barrier, multi-layer aluminum retort pouches sealed against contamination.',
  },
  {
    step: '04',
    title: 'Retort Processing',
    description:
      'Industrial autoclave sterilization at calibrated temperature and pressure for ambient shelf stability.',
  },
  {
    step: '05',
    title: 'Quality Checks',
    description:
      'Rigorous seal integrity, microbiological, and sensory evaluations before dispatch to partners.',
  },
];

export const industrySolutions = [
  {
    id: 'hotels-resorts',
    title: 'Hotels & Resorts',
    description: 'Consistent banquet, room-service, and multi-cuisine kitchen execution across properties.',
    icon: 'Building2',
  },
  {
    id: 'restaurants',
    title: 'Restaurants',
    description: 'Reduced prep labour and faster ticket times while maintaining chef-grade flavour.',
    icon: 'Utensils',
  },
  {
    id: 'qsr-cloud',
    title: 'QSR & Cloud Kitchens',
    description: 'Standardised gravy and sauce bases built for multi-outlet consistency and rapid scaling.',
    icon: 'Store',
  },
  {
    id: 'catering-institutions',
    title: 'Catering & Institutions',
    description: 'High-volume institutional packs engineered for predictable yield and minimal wastage.',
    icon: 'Users',
  },
  {
    id: 'central-kitchens',
    title: 'Central Kitchens',
    description: 'Concentrated bases and ambient pouches that simplify hub-and-spoke food distribution.',
    icon: 'Warehouse',
  },
  {
    id: 'fmcg-retail',
    title: 'FMCG & Retail',
    description: 'Shelf-stable Ready-to-Eat meals and cooking gravies ready for modern trade and export.',
    icon: 'ShoppingBag',
  },
];

export const companyContact = {
  brandName: 'Foodverse Global Pvt. Ltd.',
  phone: '+91 8421299974',
  email: 'sales@foodverseglobal.com',
  headOffice: '23A Nawab Layout, Tilak Nagar, Nagpur - 440010, India',
  factoryAddress: 'B112, Butibori Industrial Area, Nagpur - 441122, India',
};
