export const BUSINESS_INFO = {
  name: 'Kerson Art',
  tagline: 'Sticker Workshop · Graphic Design · Print Studio',
  phoneDisplay: '0779706616',
  phoneInternational: '+94779706616',
  whatsappDigits: '94779706616',
  locationShort: 'Pesalai, Mannar District',
  locationFull: 'Pesalai, Mannar District, Sri Lanka',
  serviceAreas: ['Pesalai', 'Mannar Town', 'Talaimannar', 'Murunkan', 'Nanattan'],
  hours: 'Mon – Sat · 8:30 AM – 7:00 PM',
} as const;

export function getWhatsAppLink(customMessage?: string): string {
  const defaultMsg =
    'Hello Kerson Art, I would like to inquire about sticker / printing services in Pesalai, Mannar.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${text}`;
}

export function getPhoneLink(): string {
  return `tel:${BUSINESS_INFO.phoneInternational}`;
}

export interface ServiceOffering {
  id: string;
  index: string;
  name: string;
  category: string;
  summary: string;
  specs: string;
  typicalUse: string;
  featured?: boolean;
  active: boolean;
}

export const DEFAULT_SERVICES: ServiceOffering[] = [
  {
    id: 'vehicle-stickers',
    index: '01',
    name: 'Vehicle Stickers',
    category: 'Automotive & Fleet',
    summary:
      'Custom racing stripes, door lettering, reflective safety decals, and full-body graphics tailored for cars, vans, motorcycles, and three-wheelers.',
    specs: 'Outdoor UV vinyl · Matte, gloss, or reflective finish',
    typicalUse: 'Personal vehicles, delivery vans & commercial fleets',
    featured: true,
    active: true,
  },
  {
    id: 'shop-branding',
    index: '02',
    name: 'Shop Branding',
    category: 'Retail & Storefront',
    summary:
      'Cohesive storefront identity covering fascia boards, glass door hours, promotional window decals, and interior directional signage.',
    specs: 'One-way vision film · Frosted glass & cut vinyl lettering',
    typicalUse: 'Retail stores, pharmacies, cafés & local showrooms',
    featured: true,
    active: true,
  },
  {
    id: 'vinyl-stickers',
    index: '03',
    name: 'Vinyl Stickers',
    category: 'Plotter Cut & Print',
    summary:
      'Weather-resistant adhesive vinyl cut cleanly along custom vector contours for long-lasting indoor and coastal outdoor durability.',
    specs: 'Waterproof polymeric vinyl · Precision contour cutting',
    typicalUse: 'Glass panels, helmets, boats, equipment & sign faces',
    active: true,
  },
  {
    id: 'custom-stickers',
    index: '04',
    name: 'Custom Stickers',
    category: 'Die-Cut & Kiss-Cut',
    summary:
      'Personalized logo decals, event stickers, and branded sticker sheets produced in any shape, size, or quantity to match your artwork.',
    specs: 'Die-cut singles or kiss-cut sheets · Laminated protection',
    typicalUse: 'Events, merchandise, clubs & small business promotions',
    active: true,
  },
  {
    id: 'banners',
    index: '05',
    name: 'Banners',
    category: 'Wide-Format Display',
    summary:
      'Sharp, high-contrast advertising banners for storefront promotions, community gatherings, church feasts, and sporting events.',
    specs: 'Heavy-duty flex & PVC · Reinforced hem & metal eyelets',
    typicalUse: 'Outdoor hoardings, grand openings & event backdrops',
    active: true,
  },
  {
    id: 'labels',
    index: '06',
    name: 'Labels',
    category: 'Packaging & Product',
    summary:
      'Clean product labels for bottles, jars, spice packets, dry fish packs, and takeaway boxes with crisp typography and barcode support.',
    specs: 'Moisture-resistant stock · Roll or sheet format',
    typicalUse: 'Local food producers, cosmetics & retail packaging',
    active: true,
  },
  {
    id: 'business-signage',
    index: '07',
    name: 'Business Signage',
    category: 'Boards & Acrylic',
    summary:
      'Durable nameboards, directional plaques, safety notices, and raised acrylic lettering built to stand out clearly from the street.',
    specs: 'Aluminum composite, PVC foam & laser-cut acrylic',
    typicalUse: 'Offices, clinics, workshops & roadside business boards',
    active: true,
  },
  {
    id: 'graphic-design',
    index: '08',
    name: 'Graphic Design',
    category: 'Brand & Print Layout',
    summary:
      'Original logo design, vector tracing, menu boards, social promo visuals, and print-ready layout preparation from scratch.',
    specs: 'Vector artwork · Tamil, Sinhala & English typography',
    typicalUse: 'New business launches, rebrands & custom artwork briefs',
    active: true,
  },
  {
    id: 'printing',
    index: '09',
    name: 'Printing',
    category: 'Commercial Print',
    summary:
      'Reliable short-run and bulk printing for business cards, flyers, event invitations, bill books, and promotional posters.',
    specs: 'Matte, gloss & textured cardstocks · Crisp color matching',
    typicalUse: 'Day-to-day business stationery & local event campaigns',
    active: true,
  },
];

export type GalleryCategory =
  | 'All Work'
  | 'Vehicle Graphics'
  | 'Shop Signage'
  | 'Custom Stickers'
  | 'Print & Banners';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Work'>;
  serviceRef: string;
  clientType: string;
  materialSpec: string;
  description: string;
  imagePath?: string;
  vectorVariant?: 'labels' | 'signage-board';
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All Work',
  'Vehicle Graphics',
  'Shop Signage',
  'Custom Stickers',
  'Print & Banners',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'proj-vehicle-wrap',
    title: 'Geometric Fleet & Pickup Graphics',
    category: 'Vehicle Graphics',
    serviceRef: 'Vehicle Stickers',
    clientType: 'Commercial & Personal Vehicles',
    materialSpec: 'Cast Matte & Orange Cast Vinyl · UV Protected',
    description:
      'Precision plotter-cut geometric accents and bold door typography engineered to withstand coastal sun and rain across Mannar roads.',
    imagePath: '/src/assets/images/gallery_vehicle_stickers_1796057980491.jpg',
  },
  {
    id: 'proj-shop-fascia',
    title: 'Illuminated Fascia & Window Vinyl System',
    category: 'Shop Signage',
    serviceRef: 'Shop Branding',
    clientType: 'Retail Storefront',
    materialSpec: '3D Acrylic Lettering · Matte White Window Decals',
    description:
      'Complete storefront visual system pairing high-contrast orange-and-black fascia lettering with crisp opening-hour window graphics.',
    imagePath: '/src/assets/images/gallery_shop_signage_1796057980607.jpg',
  },
  {
    id: 'proj-diecut-stickers',
    title: 'Weatherproof Die-Cut Sticker & Emblem Pack',
    category: 'Custom Stickers',
    serviceRef: 'Custom Stickers',
    clientType: 'Brands, Clubs & Merchandise',
    materialSpec: 'Laminated Polymeric Vinyl · Custom Contour Cut',
    description:
      'Sharp edge-to-edge die-cut decals and emblem stickers printed with rich blacks and saturated orange inks for outdoor gear and packaging.',
    imagePath: '/src/assets/images/gallery_custom_stickers_1796057981375.jpg',
  },
  {
    id: 'proj-wide-banner',
    title: 'Wide-Format Event Banners & Posters',
    category: 'Print & Banners',
    serviceRef: 'Banners',
    clientType: 'Event Organizers & Promotions',
    materialSpec: 'Heavyweight Flex PVC · 1440 DPI Eco-Solvent',
    description:
      'Large-scale promotional banners and event posters produced in-house with deep solid blacks, legible headlines, and reinforced edges.',
    imagePath: '/src/assets/images/gallery_banners_print_1796057981974.jpg',
  },
  {
    id: 'proj-product-labels',
    title: 'Coastal Harvest Product Label Suite',
    category: 'Custom Stickers',
    serviceRef: 'Labels',
    clientType: 'Local Food & Packaging Producers',
    materialSpec: 'Waterproof Matte PP Stock · Kiss-Cut Rolls',
    description:
      'Clean packaging label architecture designed for jars, pouches, and takeaway boxes with batch dates, weights, and scannable barcodes.',
    vectorVariant: 'labels',
  },
  {
    id: 'proj-business-board',
    title: 'Trilingual Business Nameboard & Directory',
    category: 'Shop Signage',
    serviceRef: 'Business Signage',
    clientType: 'Local Clinics, Workshops & Offices',
    materialSpec: '3mm Aluminum Composite · Reflective Plotter Vinyl',
    description:
      'High-visibility exterior signboard layout balancing clean Tamil, Sinhala, and English typography for effortless street readability.',
    vectorVariant: 'signage-board',
  },
];

export const WORKSHOP_PROCESS = [
  {
    step: '01',
    title: 'Share Your Idea or Measurements',
    detail:
      'Message us on WhatsApp (0779706616) or drop by in Pesalai with your vehicle model, shop frontage size, or sticker dimensions.',
  },
  {
    step: '02',
    title: 'Design Proof & Material Selection',
    detail:
      'We prepare clean vector artwork, confirm Tamil/Sinhala/English spelling, and recommend the right vinyl, acrylic, or print stock.',
  },
  {
    step: '03',
    title: 'Precision Cut, Print & Application',
    detail:
      'Your order is plotter-cut or printed in-house, inspected for crisp color and edges, and prepped for pickup or local fitting.',
  },
];
