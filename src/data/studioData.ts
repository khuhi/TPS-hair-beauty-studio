export type ThemeMode = 'light' | 'dark';
export type TabId = 'home' | 'services' | 'offers' | 'book';
export type BranchId = 'bongaigaon' | 'goalpara';
export type ServiceCategory = 'hair' | 'skin' | 'bridal';
export type GenderFilter = 'All' | 'Women' | 'Men';
export type HighlightTag = '20% OFF' | 'Popular' | 'Signature' | 'New';
export type DurationFilter = 'all' | 'under60' | '1to2' | 'over2';
export type SortOption = 'recommended' | 'shortest' | 'popular';

export interface ServiceItem {
  id: string;
  name: string;
  shortSubtitle: string;
  category: ServiceCategory;
  durationMin: number;
  gender: 'Unisex' | 'Women' | 'Men';
  tag: HighlightTag;
  benefit: string;
  popularity: number;
  signature?: boolean;
  image: string;
  videoPreview?: string;
  fallbackImage: string;
}

export interface ReelItem {
  id: string;
  title: string;
  categoryLabel: string;
  category: ServiceCategory;
  videoUrl: string;
  fallbackImage: string;
  caption: string;
  serviceId: string;
  likesLabel: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  ctaAction: 'offers' | 'services-hair' | 'services-color';
  videoUrl: string;
  fallbackImage: string;
  reelId: string;
}

export interface StudioGalleryPhoto {
  id: string;
  image: string;
  caption: string;
  subtitle: string;
}

export interface HighlightStory {
  id: string;
  label: string;
  image: string;
  fallbackImage: string;
  reelId: string;
}

export interface ComboOffer {
  id: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  badge: string;
  serviceIds: string[];
  image: string;
  fallbackImage: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  image?: string;
  videoUrl?: string;
  fallbackImage: string;
  serviceId: string;
  reelId?: string;
  tall?: boolean;
}

export interface BookingRecord {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  date: string;
  timeSlot: string;
  branch: BranchId;
  lineLabel: string;
  serviceIds: string[];
  serviceNames: string[];
  totalMinutes: number;
  promoCode: string;
  channel: 'whatsapp' | 'form';
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * BRAND_MEDIA — All 21 real TPS Hair & Beauty Studio files served from /public/images/
 * Zero AI stock images or external placeholder hosts anywhere in the app.
 */
export const BRAND_MEDIA = {
  images: {
    LOGO: '/images/tps-logo.png',
    SALON_OUTSIDE: '/images/tps-salon-outside.jpg',
    RECEPTION: '/images/tps-reception.jpg',
    INTERIOR_1: '/images/tps-interior.jpg',
    INTERIOR_2: '/images/tps-interior-2.jpg',
    WASH_STATION: '/images/tps-wash-station.jpg',
    NAILS_PEDICURE: '/images/tps-nails.jpg',
    FACIAL_1: '/images/tps-facial.jpg',
    FACIAL_2: '/images/tps-facial-2.jpg',
    FACIAL_3: '/images/tps-facial-3.jpg',
    PRODUCTS_SWATCH: '/images/tps-products.jpg',
    PRODUCTS_SHELF: '/images/tps-products-2.jpg',
    TEAM_OPENING: '/images/tps-grand-opening-owner.jpg',
    TEAM_GROUP: '/images/tps-grand-opening-owner-2.jpg',
  },
  videos: {
    HERO_1: '/images/tps-hero-1.mp4',
    HERO_2: '/images/tps-hero-2.mp4',
    BALAYAGE: '/images/tps-balayage.mp4',
    HAIR_CUT: '/images/tps-hair-cut.mp4',
    HAIR_SPA: '/images/tps-hair-spa.mp4',
    KERATIN: '/images/tps-keratin.mp4',
    NO_BLEACH: '/images/tps-no-bleach.mp4',
  },
  categoryTiles: {
    hair: '/images/tps-interior.jpg',
    keratin: '/images/tps-products.jpg',
    skin: '/images/tps-facial-2.jpg',
    nails: '/images/tps-nails.jpg',
    bridal: '/images/tps-reception.jpg',
    men: '/images/tps-interior-2.jpg',
  },
} as const;

export const PROMO_CODE = 'TPS20';

export const INSTAGRAM_URL = 'https://www.instagram.com/tps.bongaigaon/';
export const GOALPARA_INSTAGRAM_URL = 'https://www.instagram.com/tps.goalpara/';
export const GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=TPS+Hair+%26+Beauty+Studio+Chapaguri+Road+opposite+Smart+Bazaar+Bongaigaon+Assam+783380';
export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/search/?api=1&query=Transform+Professional+Salon+TPS+Bongaigaon+reviews';
export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=TPS+Hair+%26+Beauty+Studio+Chapaguri+Road+opposite+Smart+Bazaar+Bongaigaon+Assam+783380&output=embed';

export const STUDIO_TAGLINE =
  "Transform Professional Salon — TPS Hair & Beauty Studio (by L'Oréal Professionnel Paris · Est. 2021 · Unisex)";
export const VERIFIED_HOURS = 'Open Daily · 10:00 AM – 9:00 PM';
export const VERIFIED_RATING_LABEL = '4.8★ (229 Google Reviews)';

export const BOOKING_LINES = [
  {
    id: 'main',
    label: 'Main Desk',
    display: '+91 60029 02208',
    waNumber: '916002902208',
    tel: 'tel:+916002902208',
  },
  {
    id: 'bridal',
    label: 'Bridal & Inquiries',
    display: '+91 70027 10898',
    waNumber: '917002710898',
    tel: 'tel:+917002710898',
  },
] as const;

export const BRANCHES: Record<
  BranchId,
  {
    id: BranchId;
    name: string;
    shortName: string;
    statusLabel: string;
    address: string;
    hours: string;
    accessibility: string;
    handle: string;
    instagramUrl: string;
    directionsUrl: string;
  }
> = {
  bongaigaon: {
    id: 'bongaigaon',
    name: 'Transform Professional Salon (TPS)',
    shortName: 'Bongaigaon',
    statusLabel: 'Active Flagship',
    address:
      'Chapaguri Rd, Rolling Mill, opposite Smart Bazaar, near Indian Oil Petrol Pump, Amguri, Bongaigaon, Assam 783380',
    hours: VERIFIED_HOURS,
    accessibility: 'Wheelchair-accessible seating',
    handle: '@tps.bongaigaon',
    instagramUrl: INSTAGRAM_URL,
    directionsUrl: GOOGLE_MAPS_DIRECTIONS_URL,
  },
  goalpara: {
    id: 'goalpara',
    name: 'TPS Hair & Beauty Studio — Goalpara',
    shortName: 'Goalpara',
    statusLabel: '@tps.goalpara',
    address: 'Goalpara Branch, Assam · Walk-ins & WhatsApp bookings open',
    hours: VERIFIED_HOURS,
    accessibility: 'Unisex L’Oréal Professionnel Partner Studio',
    handle: '@tps.goalpara',
    instagramUrl: GOALPARA_INSTAGRAM_URL,
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=TPS+Hair+%26+Beauty+Studio+Goalpara+Assam',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-offer',
    kicker: 'Seasonal Offer',
    headline: 'Flat 20% OFF',
    subline: 'Seasonal Hair, Skin & Bridal Offer',
    ctaLabel: 'Claim Offer →',
    ctaAction: 'offers',
    videoUrl: BRAND_MEDIA.videos.HERO_1,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_1,
    reelId: 'reel-nano-plastia',
  },
  {
    id: 'slide-nano',
    kicker: 'Signature Treatment',
    headline: 'Mirror-Shine Hair',
    subline: 'Formaldehyde-Free Nano Plastia',
    ctaLabel: 'Explore Hair Care →',
    ctaAction: 'services-hair',
    videoUrl: BRAND_MEDIA.videos.HERO_2,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_2,
    reelId: 'reel-nano-plastia',
  },
  {
    id: 'slide-balayage',
    kicker: "L'Oréal Color Bar",
    headline: "L'Oréal Balayage & Color",
    subline: 'Dimensional Gloss & Ammonia-Free Care',
    ctaLabel: 'Explore Hair Color →',
    ctaAction: 'services-color',
    videoUrl: BRAND_MEDIA.videos.BALAYAGE,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SWATCH,
    reelId: 'reel-balayage',
  },
];

export const STUDIO_GALLERY_PHOTOS: StudioGalleryPhoto[] = [
  {
    id: 'gal-styling-floor',
    image: BRAND_MEDIA.images.INTERIOR_1,
    caption: 'Styling Floor',
    subtitle: 'Spacious unisex studio floor',
  },
  {
    id: 'gal-gold-mirrors',
    image: BRAND_MEDIA.images.INTERIOR_2,
    caption: 'Gold-Mirror Stations',
    subtitle: 'Signature lighting & comfort chairs',
  },
  {
    id: 'gal-reception',
    image: BRAND_MEDIA.images.RECEPTION,
    caption: 'Reception Lounge',
    subtitle: 'Warm welcome & consultation desk',
  },
  {
    id: 'gal-wash-lounge',
    image: BRAND_MEDIA.images.WASH_STATION,
    caption: 'Wash Lounge',
    subtitle: "Relaxing L'Oréal hair spa basins",
  },
  {
    id: 'gal-pedicure',
    image: BRAND_MEDIA.images.NAILS_PEDICURE,
    caption: 'Pedicure Throne',
    subtitle: 'Luxury nail & foot spa zone',
  },
  {
    id: 'gal-facial-1',
    image: BRAND_MEDIA.images.FACIAL_1,
    caption: 'Facial Suite',
    subtitle: 'Private serene skincare room',
  },
  {
    id: 'gal-facial-3',
    image: BRAND_MEDIA.images.FACIAL_3,
    caption: 'Skin Therapy Room',
    subtitle: 'Hydra & glow facial treatments',
  },
  {
    id: 'gal-color-bar',
    image: BRAND_MEDIA.images.PRODUCTS_SHELF,
    caption: "L'Oréal Color Bar",
    subtitle: 'Authentic Professionnel formulations',
  },
  {
    id: 'gal-outside',
    image: BRAND_MEDIA.images.SALON_OUTSIDE,
    caption: 'Studio Exterior',
    subtitle: 'Chapaguri Rd · Opp. Smart Bazaar',
  },
];

export const SERVICES: ServiceItem[] = [
  // Hair Care (8 real services)
  {
    id: 'haircuts-styling',
    name: 'Haircuts & Styling',
    shortSubtitle: 'Precision Cuts',
    category: 'hair',
    durationMin: 45,
    gender: 'Unisex',
    tag: '20% OFF',
    benefit: 'Precision cuts & blowout',
    popularity: 92,
    image: BRAND_MEDIA.images.INTERIOR_1,
    videoPreview: BRAND_MEDIA.videos.HAIR_CUT,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_1,
  },
  {
    id: 'hair-spa-ritual',
    name: 'Hair Spa Ritual',
    shortSubtitle: 'Deep Nourishment',
    category: 'hair',
    durationMin: 60,
    gender: 'Unisex',
    tag: '20% OFF',
    benefit: 'Deep L’Oréal nourishment',
    popularity: 90,
    image: BRAND_MEDIA.images.WASH_STATION,
    videoPreview: BRAND_MEDIA.videos.HAIR_SPA,
    fallbackImage: BRAND_MEDIA.images.WASH_STATION,
  },
  {
    id: 'global-hair-color',
    name: 'Global Hair Color',
    shortSubtitle: 'Rich Gloss Color',
    category: 'hair',
    durationMin: 120,
    gender: 'Unisex',
    tag: '20% OFF',
    benefit: 'Rich ammonia-free gloss',
    popularity: 88,
    image: BRAND_MEDIA.images.PRODUCTS_SWATCH,
    videoPreview: BRAND_MEDIA.videos.BALAYAGE,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SWATCH,
  },
  {
    id: 'smoothening',
    name: 'Smoothening',
    shortSubtitle: 'Hair & Texture',
    category: 'hair',
    durationMin: 180,
    gender: 'Women',
    tag: 'Popular',
    benefit: 'Silky sleek finish',
    popularity: 96,
    image: BRAND_MEDIA.images.INTERIOR_2,
    videoPreview: BRAND_MEDIA.videos.HERO_2,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_2,
  },
  {
    id: 'keratin-treatment',
    name: 'Keratin Treatment',
    shortSubtitle: 'Frizz Control',
    category: 'hair',
    durationMin: 150,
    gender: 'Unisex',
    tag: 'Popular',
    benefit: 'Frizz control & shine',
    popularity: 95,
    signature: true,
    image: BRAND_MEDIA.images.WASH_STATION,
    fallbackImage: BRAND_MEDIA.images.WASH_STATION,
  },
  {
    id: 'kera-smoothening',
    name: 'Kera-Smoothening',
    shortSubtitle: 'Smooth + Repair',
    category: 'hair',
    durationMin: 180,
    gender: 'Women',
    tag: '20% OFF',
    benefit: 'Smooth + repair blend',
    popularity: 85,
    image: BRAND_MEDIA.images.PRODUCTS_SHELF,
    videoPreview: BRAND_MEDIA.videos.KERATIN,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SHELF,
  },
  {
    id: 'hair-botox',
    name: 'Hair Botox',
    shortSubtitle: 'Intense Repair',
    category: 'hair',
    durationMin: 150,
    gender: 'Women',
    tag: 'New',
    benefit: 'Intense damage repair',
    popularity: 87,
    image: BRAND_MEDIA.images.PRODUCTS_SWATCH,
    videoPreview: BRAND_MEDIA.videos.NO_BLEACH,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SWATCH,
  },
  {
    id: 'nano-plastia',
    name: 'Nano Plastia',
    shortSubtitle: 'Hair Transformation',
    category: 'hair',
    durationMin: 180,
    gender: 'Women',
    tag: 'Signature',
    benefit: 'Formaldehyde-free mirror shine',
    popularity: 99,
    signature: true,
    image: BRAND_MEDIA.images.INTERIOR_1,
    videoPreview: BRAND_MEDIA.videos.HERO_2,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_1,
  },
  // Skin & Facials (2 real services)
  {
    id: 'advance-facial',
    name: 'Advance Facial',
    shortSubtitle: 'Radiance Care',
    category: 'skin',
    durationMin: 60,
    gender: 'Unisex',
    tag: '20% OFF',
    benefit: 'Targeted glow & de-tan',
    popularity: 86,
    image: BRAND_MEDIA.images.FACIAL_1,
    fallbackImage: BRAND_MEDIA.images.FACIAL_1,
  },
  {
    id: 'hydra-facial',
    name: 'Hydra Facial',
    shortSubtitle: 'Advance Skin Glow',
    category: 'skin',
    durationMin: 75,
    gender: 'Unisex',
    tag: 'Signature',
    benefit: 'Deep cleanse & glass skin',
    popularity: 97,
    signature: true,
    image: BRAND_MEDIA.images.FACIAL_2,
    fallbackImage: BRAND_MEDIA.images.FACIAL_2,
  },
  // Nails & Bridal (4 real services)
  {
    id: 'nail-extensions',
    name: 'Nail Extensions',
    shortSubtitle: 'Gel & Acrylic',
    category: 'bridal',
    durationMin: 90,
    gender: 'Women',
    tag: 'Popular',
    benefit: 'Sculpted gel & art finish',
    popularity: 89,
    image: BRAND_MEDIA.images.NAILS_PEDICURE,
    fallbackImage: BRAND_MEDIA.images.NAILS_PEDICURE,
  },
  {
    id: 'bridal-makeup',
    name: 'Bridal / Party Makeup',
    shortSubtitle: 'Party & Bridal',
    category: 'bridal',
    durationMin: 120,
    gender: 'Women',
    tag: 'Signature',
    benefit: 'HD soft glam & draping',
    popularity: 98,
    signature: true,
    image: BRAND_MEDIA.images.RECEPTION,
    fallbackImage: BRAND_MEDIA.images.RECEPTION,
  },
  {
    id: 'artistic-tattoos',
    name: 'Artistic Tattoos',
    shortSubtitle: 'Custom Ink',
    category: 'bridal',
    durationMin: 60,
    gender: 'Unisex',
    tag: 'New',
    benefit: 'Fine-line hygienic studio ink',
    popularity: 79,
    image: BRAND_MEDIA.images.INTERIOR_2,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_2,
  },
  {
    id: 'hair-removal',
    name: 'Hair Removal',
    shortSubtitle: 'Gentle Smooth Care',
    category: 'bridal',
    durationMin: 45,
    gender: 'Women',
    tag: '20% OFF',
    benefit: 'Rica & soothing after-care',
    popularity: 82,
    image: BRAND_MEDIA.images.FACIAL_3,
    fallbackImage: BRAND_MEDIA.images.FACIAL_3,
  },
];

export const INSTAGRAM_REELS: ReelItem[] = [
  {
    id: 'reel-nano-plastia',
    title: 'Nano Plastia Shine',
    categoryLabel: 'Hair',
    category: 'hair',
    videoUrl: BRAND_MEDIA.videos.HERO_2,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_1,
    caption: 'Formaldehyde-free Nano Plastia delivering mirror-shine silky finish at TPS Bongaigaon.',
    serviceId: 'nano-plastia',
    likesLabel: '1.4k',
  },
  {
    id: 'reel-balayage',
    title: 'Balayage Color Gloss',
    categoryLabel: 'Color',
    category: 'hair',
    videoUrl: BRAND_MEDIA.videos.BALAYAGE,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SWATCH,
    caption: "Warm dimensional L'Oréal Professionnel balayage crafted at our color bar.",
    serviceId: 'global-hair-color',
    likesLabel: '1.2k',
  },
  {
    id: 'reel-hair-cut',
    title: 'Layered Haircut',
    categoryLabel: 'Cut',
    category: 'hair',
    videoUrl: BRAND_MEDIA.videos.HAIR_CUT,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_2,
    caption: 'Precision layered cut & voluminous blowout shaped for natural movement.',
    serviceId: 'haircuts-styling',
    likesLabel: '980',
  },
  {
    id: 'reel-no-bleach',
    title: 'No-Bleach Color',
    categoryLabel: 'Color',
    category: 'hair',
    videoUrl: BRAND_MEDIA.videos.NO_BLEACH,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SHELF,
    caption: 'Rich damage-free tone transformation with zero harsh bleach lift.',
    serviceId: 'global-hair-color',
    likesLabel: '1.1k',
  },
  {
    id: 'reel-hair-spa',
    title: 'Hair Spa Ritual',
    categoryLabel: 'Spa',
    category: 'hair',
    videoUrl: BRAND_MEDIA.videos.HAIR_SPA,
    fallbackImage: BRAND_MEDIA.images.WASH_STATION,
    caption: "Deep nourishing steam therapy & massage inside TPS's relaxing wash lounge.",
    serviceId: 'hair-spa-ritual',
    likesLabel: '870',
  },
  {
    id: 'reel-keratin-foil',
    title: 'Keratin Foil Prep',
    categoryLabel: 'Keratin',
    category: 'hair',
    videoUrl: BRAND_MEDIA.videos.KERATIN,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SWATCH,
    caption: 'Step-by-step keratin sectioning for smooth, humidity-proof hair in Assam.',
    serviceId: 'keratin-treatment',
    likesLabel: '1.5k',
  },
];

export const HIGHLIGHT_STORIES: HighlightStory[] = [
  {
    id: 'hl-color',
    label: 'Color Bar',
    image: BRAND_MEDIA.images.PRODUCTS_SWATCH,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SHELF,
    reelId: 'reel-balayage',
  },
  {
    id: 'hl-keratin',
    label: 'Keratin',
    image: BRAND_MEDIA.images.WASH_STATION,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_1,
    reelId: 'reel-keratin-foil',
  },
  {
    id: 'hl-spa',
    label: 'Hair Spa',
    image: BRAND_MEDIA.images.INTERIOR_1,
    fallbackImage: BRAND_MEDIA.images.WASH_STATION,
    reelId: 'reel-hair-spa',
  },
  {
    id: 'hl-nails',
    label: 'Nails',
    image: BRAND_MEDIA.images.NAILS_PEDICURE,
    fallbackImage: BRAND_MEDIA.images.RECEPTION,
    reelId: 'reel-no-bleach',
  },
  {
    id: 'hl-studio',
    label: 'Our Studio',
    image: BRAND_MEDIA.images.SALON_OUTSIDE,
    fallbackImage: BRAND_MEDIA.images.RECEPTION,
    reelId: 'reel-hair-cut',
  },
];

export const CURATED_COMBOS: ComboOffer[] = [
  {
    id: 'combo-smooth-shine',
    title: 'Smooth & Shine Hair Ritual',
    subtitle: 'Keratin Treatment + Hair Spa Ritual + Precision Cut',
    durationLabel: '~4h 15m',
    badge: 'Flat 20% OFF',
    serviceIds: ['keratin-treatment', 'hair-spa-ritual', 'haircuts-styling'],
    image: BRAND_MEDIA.images.PRODUCTS_SHELF,
    fallbackImage: BRAND_MEDIA.images.WASH_STATION,
  },
  {
    id: 'combo-glass-skin',
    title: 'Glass Skin & Glow Prep',
    subtitle: 'Hydra Facial + Hair Spa Ritual',
    durationLabel: '~2h 15m',
    badge: 'Best Seller',
    serviceIds: ['hydra-facial', 'hair-spa-ritual'],
    image: BRAND_MEDIA.images.FACIAL_3,
    fallbackImage: BRAND_MEDIA.images.FACIAL_2,
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-nano-video',
    title: 'Nano Plastia Gloss',
    category: 'hair',
    categoryLabel: 'Hair Care',
    videoUrl: BRAND_MEDIA.videos.HERO_2,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_1,
    serviceId: 'nano-plastia',
    reelId: 'reel-nano-plastia',
    tall: true,
  },
  {
    id: 'look-products-swatch',
    title: "L'Oréal Color Swatches",
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: BRAND_MEDIA.images.PRODUCTS_SWATCH,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SHELF,
    serviceId: 'global-hair-color',
  },
  {
    id: 'look-balayage-video',
    title: 'Balayage Refresh',
    category: 'hair',
    categoryLabel: 'Hair Care',
    videoUrl: BRAND_MEDIA.videos.BALAYAGE,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SWATCH,
    serviceId: 'global-hair-color',
    reelId: 'reel-balayage',
    tall: true,
  },
  {
    id: 'look-facial-3',
    title: 'Skin Therapy Suite',
    category: 'skin',
    categoryLabel: 'Skin & Facials',
    image: BRAND_MEDIA.images.FACIAL_3,
    fallbackImage: BRAND_MEDIA.images.FACIAL_1,
    serviceId: 'hydra-facial',
  },
  {
    id: 'look-hair-cut-video',
    title: 'Layered Haircut Flow',
    category: 'hair',
    categoryLabel: 'Hair Care',
    videoUrl: BRAND_MEDIA.videos.HAIR_CUT,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_2,
    serviceId: 'haircuts-styling',
    reelId: 'reel-hair-cut',
  },
  {
    id: 'look-nails',
    title: 'Pedicure & Nail Studio',
    category: 'bridal',
    categoryLabel: 'Nails & Bridal',
    image: BRAND_MEDIA.images.NAILS_PEDICURE,
    fallbackImage: BRAND_MEDIA.images.RECEPTION,
    serviceId: 'nail-extensions',
    tall: true,
  },
  {
    id: 'look-no-bleach-video',
    title: 'No-Bleach Dimension',
    category: 'hair',
    categoryLabel: 'Hair Care',
    videoUrl: BRAND_MEDIA.videos.NO_BLEACH,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SHELF,
    serviceId: 'global-hair-color',
    reelId: 'reel-no-bleach',
  },
  {
    id: 'look-wash-lounge',
    title: 'Wash Lounge Ritual',
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: BRAND_MEDIA.images.WASH_STATION,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_1,
    serviceId: 'hair-spa-ritual',
    reelId: 'reel-hair-spa',
  },
  {
    id: 'look-color-shelf',
    title: "L'Oréal Color Bar",
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: BRAND_MEDIA.images.PRODUCTS_SHELF,
    fallbackImage: BRAND_MEDIA.images.PRODUCTS_SWATCH,
    serviceId: 'keratin-treatment',
  },
  {
    id: 'look-reception',
    title: 'Bridal Reception Lounge',
    category: 'bridal',
    categoryLabel: 'Nails & Bridal',
    image: BRAND_MEDIA.images.RECEPTION,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_1,
    serviceId: 'bridal-makeup',
  },
  {
    id: 'look-keratin-video',
    title: 'Keratin Foil Prep',
    category: 'hair',
    categoryLabel: 'Hair Care',
    videoUrl: BRAND_MEDIA.videos.KERATIN,
    fallbackImage: BRAND_MEDIA.images.WASH_STATION,
    serviceId: 'keratin-treatment',
    reelId: 'reel-keratin-foil',
  },
  {
    id: 'look-interior',
    title: 'TPS Styling Floor',
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: BRAND_MEDIA.images.INTERIOR_1,
    fallbackImage: BRAND_MEDIA.images.INTERIOR_2,
    serviceId: 'smoothening',
  },
  {
    id: 'look-outside',
    title: 'Bongaigaon Flagship',
    category: 'skin',
    categoryLabel: 'Skin & Facials',
    image: BRAND_MEDIA.images.SALON_OUTSIDE,
    fallbackImage: BRAND_MEDIA.images.RECEPTION,
    serviceId: 'advance-facial',
  },
];

export const TIME_SLOTS = [
  '11:00 AM',
  '1:00 PM',
  '3:30 PM',
  '5:30 PM',
  '7:00 PM',
];

export const FAQS: FaqItem[] = [
  {
    question: 'How do I claim the Flat 20% OFF offer?',
    answer:
      'Use code TPS20 when booking on WhatsApp or mention the seasonal offer at our Bongaigaon reception.',
  },
  {
    question: 'Is Nano Plastia safe & formaldehyde-free?',
    answer:
      'Yes, our signature Nano Plastia uses organic amino-acid smoothing for mirror shine without harsh fumes.',
  },
  {
    question: 'Do you offer men’s grooming & unisex care?',
    answer:
      'Yes, TPS is a full unisex L’Oréal studio offering precision cuts, beard styling, hair spa, and facials.',
  },
  {
    question: 'Are walk-ins welcome or should I book ahead?',
    answer:
      'Walk-ins are welcome daily 10 AM – 9 PM; advance WhatsApp booking is recommended for weekends and bridal.',
  },
];

export function formatDuration(totalMinutes: number): string {
  if (totalMinutes <= 0) return '0m';
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hrs === 0) return `~${mins}m`;
  if (mins === 0) return `~${hrs}h`;
  return `~${hrs}h ${mins}m`;
}

export function getTomorrowISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}
