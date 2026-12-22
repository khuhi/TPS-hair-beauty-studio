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
  fallbackImage: string;
}

export interface ReelItem {
  id: string;
  title: string;
  categoryLabel: string;
  category: ServiceCategory;
  image: string;
  fallbackImage: string;
  videoUrl?: string;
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
  ctaAction: 'offers' | 'services-hair' | 'services-bridal';
  image: string;
  fallbackImage: string;
  reelId: string;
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
  image: string;
  fallbackImage: string;
  serviceId: string;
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
 * BRAND_MEDIA — Single config object for easy Hostinger/WordPress image & .mp4 swaps.
 * Local generated images are paired as instant fallbacks so media never breaks.
 */
export const BRAND_MEDIA = {
  // Primary locally bundled studio photography
  local: {
    heroHair: '/src/assets/images/hero_hair_reel_1797926628884.jpg',
    nanoPlastia: '/src/assets/images/service_nano_plastia_1797926628960.jpg',
    beforeFrizzy: '/src/assets/images/before_frizzy_hair_1797926629316.jpg',
    hydraFacial: '/src/assets/images/service_hydra_facial_1797926630378.jpg',
    bridalMakeup: '/src/assets/images/service_bridal_makeup_1797926631154.jpg',
    mensGrooming: '/src/assets/images/mens_grooming_editorial_1797926630975.jpg',
    nailsEditorial: '/src/assets/images/category_nails_editorial_1797932850508.jpg',
  },
  // Home circular category thumbnails (swap in @tps.bongaigaon URLs here anytime)
  categoryTiles: {
    hair: '/src/assets/images/hero_hair_reel_1797926628884.jpg',
    keratin: '/src/assets/images/service_nano_plastia_1797926628960.jpg',
    skin: '/src/assets/images/service_hydra_facial_1797926630378.jpg',
    nails: '/src/assets/images/category_nails_editorial_1797932850508.jpg',
    bridal: '/src/assets/images/service_bridal_makeup_1797926631154.jpg',
    men: '/src/assets/images/mens_grooming_editorial_1797926630975.jpg',
  },
  // Secondary editorial media from Stitch export (automatically falls back to local)
  heroVideoUrl: '' as string, // Optional .mp4 URL for hero reel auto-play
  stitchKeratinSpa:
    'https://lh3.googleusercontent.com/aida/ALJJyrDa9xbzbWjcM1-ts7q06PcEULw14LyIlrj_6NroZx_dZvXMsBzfOy7Y3YUhB0fPNBcdg1QkmeSrf22VXqq6xKVqx9UdZqs6NgSXt9pjUHt2DWNmiyzsmzGLHRMA1IcwJrIlorqKI3fFzI7BXU_5Q88kmafSaaq_kTT6i26t9_genEe1ZhKvS0kF23BSOxJRGZ1WPbs61CqQ5KJ_6oqCDC843KoxWJG-F1CS73YPCndchsH9YrlhFFqBuabBnka0',
  stitchBalayage:
    'https://lh3.googleusercontent.com/aida/ALJJyrBqqLgNwHXclA7Kd5M4L0NORAfD5RgyaiMauBpzL36Ypkq64vFN4bwu6EYV0qnjAlAjiJXgjt0kZrU7HIwtjeJfAc3kKuIJ-TpXknWyNgRveAC9_e3ViDo7YvOOrfVk0NzW1MLlovSqQ0Zu_rOxCvXi9FcMDR3x4cpPgiTkSOBUDIL5_KLVAXmNgBpEMedtnMpIUnHq7L_wKWs0wTz1Tyxh2WNI3qG-L8Uobcgj_fwHdygZgLcPxVk',
  stitchStraightening:
    'https://lh3.googleusercontent.com/aida/ALJJyrDx-BO2tmNCc6zNo-efVcwVrEOXPIqY4uiDW0KqrSKaU2xwgjkt5TBXFiMwcG4MvbekVozCWj0ngATZz-AR8AUyvSZBTWI1YfdAMfTV9dim1rcgHHl7KEV6MUfGen0NbI4RfgSyT0emqhSPZrx-zFwft7NXlrTjtR6S3fkgFIs7-kRxvQRmHRqzlefiJ9gXSNqZQj1QdGTbKiFD-42JVvxevglnfabMH8kPM7Zg0EooKkUvDicfxBmnE2riQmIvwQo',
  stitchBridalReel:
    'https://lh3.googleusercontent.com/aida/ALJJyrDkQF1PP37ANgFaPul_xSpkzKC6LK2xH7g_JbTOt0Mrc3p0EBo0v6W-bl4GjKxxXoZvmmzcs8mVy60AbLqcCKaTzZPEQ0jIGSKi96z_qh2l4-ad1lu8XSgoWf_Tw73rGmlSU8Cvl-gMDnrq57uoi3zcW0B7m767aixkZ3IaSUdNdLO2dutsHHXai3F0wUae-tKFV8NuFcWhw30zbE2GNq4XNPEp2SUAHlncdSbK5uqkAUU6cmYhGzdg3NXX',
  stitchHydraReel:
    'https://lh3.googleusercontent.com/aida/ALJJyrByQS_JBTXINGlHjGUi5tiJLYuYKQUKj57M_4Gfxwp9cHhpCb2s_ka0Xg5m-gsCJhqrv7h3wv9uDFvz3FfAq0aNOyABFjW6VndnqzVo9Uu8ZAbRLoXD0vg0An0fI5tO1LLnB1ixyRYnzEqlV0cdrD7yvAuuZe9gCsbMW0HT3dVmYxisuUfNKbUJ-K5oSZC-4E-xOdm6k8Nm0q-C3s4rUeYASCBmTbzYDsPsy9I7umP6P9xE_3q96escGDa9UQ',
  stitchNanoReel:
    'https://lh3.googleusercontent.com/aida/ALJJyrB-K3D_a4AhYF5lmcQ-czplr_jMPZrkRQ8_a8GUJKO3hzqkV74bIn-YsBS8VVuY9nw0ME9VG6VHmjNjaJ_eR93MMGlpegmRypz6pgcFMaKp_KX6LFMCfCd6Zr0lU3WLNeXPlRHWStCrqOgnNAjRM3Eiie83jYuUEZA9KG7BNXPXGLgc3TzikQ1onXsUR1hm_6Jyhh9mMjJMhDPjipPsxj3J6dr5apq6dcxA06Lann1-APmtpnMyfmvurz2C',
};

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
    image: BRAND_MEDIA.local.heroHair,
    fallbackImage: BRAND_MEDIA.local.heroHair,
    reelId: 'reel-nano-plastia',
  },
  {
    id: 'slide-nano',
    kicker: 'Signature Treatment',
    headline: 'Mirror-Shine Hair',
    subline: 'Formaldehyde-Free Nano Plastia',
    ctaLabel: 'Explore Hair Care →',
    ctaAction: 'services-hair',
    image: BRAND_MEDIA.local.nanoPlastia,
    fallbackImage: BRAND_MEDIA.local.heroHair,
    reelId: 'reel-keratin-shine',
  },
  {
    id: 'slide-bridal',
    kicker: 'Bridal Studio',
    headline: 'Bridal Glow 2026',
    subline: 'Soft Glam & Assamese Bridal Prep',
    ctaLabel: 'View Bridal Menu →',
    ctaAction: 'services-bridal',
    image: BRAND_MEDIA.local.bridalMakeup,
    fallbackImage: BRAND_MEDIA.local.heroHair,
    reelId: 'reel-bridal-glow',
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
    image: BRAND_MEDIA.local.heroHair,
    fallbackImage: BRAND_MEDIA.local.heroHair,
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
    image: BRAND_MEDIA.stitchKeratinSpa,
    fallbackImage: BRAND_MEDIA.local.heroHair,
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
    image: BRAND_MEDIA.stitchBalayage,
    fallbackImage: BRAND_MEDIA.local.heroHair,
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
    image: BRAND_MEDIA.local.nanoPlastia,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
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
    image: BRAND_MEDIA.stitchKeratinSpa,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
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
    image: BRAND_MEDIA.stitchStraightening,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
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
    image: BRAND_MEDIA.local.heroHair,
    fallbackImage: BRAND_MEDIA.local.heroHair,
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
    image: BRAND_MEDIA.local.nanoPlastia,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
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
    image: BRAND_MEDIA.local.hydraFacial,
    fallbackImage: BRAND_MEDIA.local.hydraFacial,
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
    image: BRAND_MEDIA.local.hydraFacial,
    fallbackImage: BRAND_MEDIA.local.hydraFacial,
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
    image: BRAND_MEDIA.local.nailsEditorial,
    fallbackImage: BRAND_MEDIA.local.nailsEditorial,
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
    image: BRAND_MEDIA.local.bridalMakeup,
    fallbackImage: BRAND_MEDIA.local.bridalMakeup,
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
    image: BRAND_MEDIA.local.mensGrooming,
    fallbackImage: BRAND_MEDIA.local.mensGrooming,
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
    image: BRAND_MEDIA.local.hydraFacial,
    fallbackImage: BRAND_MEDIA.local.hydraFacial,
  },
];

export const INSTAGRAM_REELS: ReelItem[] = [
  {
    id: 'reel-nano-plastia',
    title: 'Nano Plastia Gloss',
    categoryLabel: 'Hair',
    category: 'hair',
    image: BRAND_MEDIA.stitchNanoReel,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
    caption: 'Organic amino-acid Nano Plastia delivering formaldehyde-free mirror shine.',
    serviceId: 'nano-plastia',
    likesLabel: '1.4k',
  },
  {
    id: 'reel-bridal-glow',
    title: 'Bridal Glow Look',
    categoryLabel: 'Makeup',
    category: 'bridal',
    image: BRAND_MEDIA.local.bridalMakeup,
    fallbackImage: BRAND_MEDIA.local.bridalMakeup,
    caption: 'Luminous soft-glam Assamese bridal finish with long-wear HD complexion prep.',
    serviceId: 'bridal-makeup',
    likesLabel: '2.1k',
  },
  {
    id: 'reel-hydra-facial',
    title: 'Glass Skin Facial',
    categoryLabel: 'Skin',
    category: 'skin',
    image: BRAND_MEDIA.local.hydraFacial,
    fallbackImage: BRAND_MEDIA.local.hydraFacial,
    caption: 'Multi-step vortex hydration leaving skin calm, dewy, and camera-ready.',
    serviceId: 'hydra-facial',
    likesLabel: '980',
  },
  {
    id: 'reel-balayage',
    title: 'Balayage Refresh',
    categoryLabel: 'Hair',
    category: 'hair',
    image: BRAND_MEDIA.stitchBalayage,
    fallbackImage: BRAND_MEDIA.local.heroHair,
    caption: 'Warm dimensional caramel ribbons blended with ammonia-free L’Oréal gloss.',
    serviceId: 'global-hair-color',
    likesLabel: '1.2k',
  },
  {
    id: 'reel-keratin-shine',
    title: 'Keratin Smooth',
    categoryLabel: 'Hair',
    category: 'hair',
    image: BRAND_MEDIA.stitchKeratinSpa,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
    caption: 'Humidity-proof keratin protein restoration for silky movement every day.',
    serviceId: 'keratin-treatment',
    likesLabel: '870',
  },
  {
    id: 'reel-mens-fade',
    title: 'Precision Taper',
    categoryLabel: 'Grooming',
    category: 'hair',
    image: BRAND_MEDIA.local.mensGrooming,
    fallbackImage: BRAND_MEDIA.local.mensGrooming,
    caption: 'Clean fade, hot towel beard sculpting, and nourishing scalp finish.',
    serviceId: 'haircuts-styling',
    likesLabel: '760',
  },
  {
    id: 'reel-hair-botox',
    title: 'Hair Botox Revival',
    categoryLabel: 'Hair',
    category: 'hair',
    image: BRAND_MEDIA.local.heroHair,
    fallbackImage: BRAND_MEDIA.local.heroHair,
    caption: 'Intense fiber repair turning dry, brittle lengths into soft velvet strands.',
    serviceId: 'hair-botox',
    likesLabel: '1.1k',
  },
  {
    id: 'reel-straightening',
    title: 'Sleek Smoothening',
    categoryLabel: 'Hair',
    category: 'hair',
    image: BRAND_MEDIA.stitchStraightening,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
    caption: 'Signature glossy finish tailored to protect natural volume and health.',
    serviceId: 'smoothening',
    likesLabel: '1.5k',
  },
];

export const HIGHLIGHT_STORIES: HighlightStory[] = [
  {
    id: 'hl-color',
    label: 'Hair Color',
    image: BRAND_MEDIA.stitchBalayage,
    fallbackImage: BRAND_MEDIA.local.heroHair,
    reelId: 'reel-balayage',
  },
  {
    id: 'hl-keratin',
    label: 'Keratin',
    image: BRAND_MEDIA.local.nanoPlastia,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
    reelId: 'reel-nano-plastia',
  },
  {
    id: 'hl-spa',
    label: 'Hair Spa',
    image: BRAND_MEDIA.stitchKeratinSpa,
    fallbackImage: BRAND_MEDIA.local.heroHair,
    reelId: 'reel-keratin-shine',
  },
  {
    id: 'hl-mens',
    label: "Men's Care",
    image: BRAND_MEDIA.local.mensGrooming,
    fallbackImage: BRAND_MEDIA.local.mensGrooming,
    reelId: 'reel-mens-fade',
  },
  {
    id: 'hl-love',
    label: 'Client Love',
    image: BRAND_MEDIA.local.bridalMakeup,
    fallbackImage: BRAND_MEDIA.local.bridalMakeup,
    reelId: 'reel-bridal-glow',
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
    image: BRAND_MEDIA.local.nanoPlastia,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
  },
  {
    id: 'combo-glass-skin',
    title: 'Glass Skin & Glow Prep',
    subtitle: 'Hydra Facial + Hair Spa Ritual',
    durationLabel: '~2h 15m',
    badge: 'Best Seller',
    serviceIds: ['hydra-facial', 'hair-spa-ritual'],
    image: BRAND_MEDIA.local.hydraFacial,
    fallbackImage: BRAND_MEDIA.local.hydraFacial,
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-nano',
    title: 'Mirror-Shine Nano Plastia',
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: BRAND_MEDIA.local.nanoPlastia,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
    serviceId: 'nano-plastia',
    tall: true,
  },
  {
    id: 'look-hydra',
    title: 'Dewy Hydra Glow',
    category: 'skin',
    categoryLabel: 'Skin & Facials',
    image: BRAND_MEDIA.local.hydraFacial,
    fallbackImage: BRAND_MEDIA.local.hydraFacial,
    serviceId: 'hydra-facial',
  },
  {
    id: 'look-bridal',
    title: 'Ivory Silk Bridal Glam',
    category: 'bridal',
    categoryLabel: 'Nails & Bridal',
    image: BRAND_MEDIA.local.bridalMakeup,
    fallbackImage: BRAND_MEDIA.local.bridalMakeup,
    serviceId: 'bridal-makeup',
    tall: true,
  },
  {
    id: 'look-mens',
    title: 'Executive Fade & Beard',
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: BRAND_MEDIA.local.mensGrooming,
    fallbackImage: BRAND_MEDIA.local.mensGrooming,
    serviceId: 'haircuts-styling',
  },
  {
    id: 'look-gloss',
    title: 'Caramel Gloss Blowout',
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: BRAND_MEDIA.local.heroHair,
    fallbackImage: BRAND_MEDIA.local.heroHair,
    serviceId: 'global-hair-color',
  },
  {
    id: 'look-soft-straight',
    title: 'Sleek Texture Repair',
    category: 'hair',
    categoryLabel: 'Hair Care',
    image: BRAND_MEDIA.stitchStraightening,
    fallbackImage: BRAND_MEDIA.local.nanoPlastia,
    serviceId: 'smoothening',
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
