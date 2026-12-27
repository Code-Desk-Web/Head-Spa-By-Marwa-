// Images, links and contact numbers. All visible text is in src/i18n/translations.ts

export interface NavItem {
  href: string;
  sectionId: string;
}

export interface HeadSpaBenefit {
  id: string;
  number: string;
  image: string;
  alt: string;
  imageSide: 'left' | 'right';
}

export const LOGO_URL = '/assets/aistudio/download_4b2c0237.jpg';

export const HERO_MEDIA = {
  video: '/videos/hero.mp4',
  poster: '/videos/hero-poster.jpg',
  image: '/src/assets/images/hero_headspa_halo_1797690694427.jpg',
  alt: 'Serene woman experiencing a warm champagne-gold water halo Japanese head spa treatment with rising steam in a dark stone basin',
};

export const ABOUT_MEDIA = {
  image: '/src/assets/images/about_spa_sanctuary_1797690693857.jpg',
  alt: 'Minimalist olive-green luxury head spa sanctuary with a dark stone basin, brushed rose-gold fixtures, linen towels, botanical oils, and fresh sage',
};

export const LEFT_NAV_ITEMS: NavItem[] = [
  { href: '#home', sectionId: 'home' },
  { href: '#about', sectionId: 'about' },
];

export const RIGHT_NAV_ITEMS: NavItem[] = [
  { href: '#benefits', sectionId: 'benefits' },
  { href: '#contact', sectionId: 'contact' },
];

// Footer + mobile menu (the desktop header keeps 4 links to stay balanced around the logo)
export const ALL_NAV_ITEMS: NavItem[] = [
  { href: '#home', sectionId: 'home' },
  { href: '#about', sectionId: 'about' },
  { href: '#benefits', sectionId: 'benefits' },
  { href: '#sessions', sectionId: 'sessions' },
  { href: '#contact', sectionId: 'contact' },
];

// The 9 steps of the Head Spa session (text for each step is in src/i18n/translations.ts)
export const HEAD_SPA_BENEFITS: HeadSpaBenefit[] = [
  {
    id: 'step-01',
    number: '01',
    image: '/src/assets/images/service_scalp_detox_1797690695040.jpg',
    alt: 'Spa specialist parting dark hair to examine the scalp before treatment',
    imageSide: 'right',
  },
  {
    id: 'step-02',
    number: '02',
    image: '/src/assets/images/benefit_hair_growth_1797691001784.jpg',
    alt: 'Dark hair gently brushed and detangled with a wooden paddle brush',
    imageSide: 'left',
  },
  {
    id: 'step-03',
    number: '03',
    image: '/src/assets/images/about_spa_sanctuary_1797690693857.jpg',
    alt: 'Head spa basin with botanical cleansing products ready for scalp cleansing',
    imageSide: 'right',
  },
  {
    id: 'step-04',
    number: '04',
    image: '/src/assets/images/service_acupressure_massage_1797690695369.jpg',
    alt: 'Relaxed woman receiving a circular scalp massage',
    imageSide: 'left',
  },
  {
    id: 'step-05',
    number: '05',
    image: '/src/assets/images/service_water_halo_1797690695561.jpg',
    alt: 'Warm water waterfall cascading over dark hair with rising steam',
    imageSide: 'right',
  },
  {
    id: 'step-06',
    number: '06',
    image: '/src/assets/images/hero_headspa_halo_1797690694427.jpg',
    alt: 'Woman having her hair washed in a warm head spa basin',
    imageSide: 'left',
  },
  {
    id: 'step-07',
    number: '07',
    image: '/src/assets/images/service_hair_mask_1797690695292.jpg',
    alt: 'Creamy hydrating hair mask smoothed through glossy dark hair',
    imageSide: 'right',
  },
  {
    id: 'step-08',
    number: '08',
    image: '/src/assets/images/service_acupressure_massage_1797690695369.jpg',
    alt: 'Gentle relaxing massage easing tension in the neck and shoulders',
    imageSide: 'left',
  },
  {
    id: 'step-09',
    number: '09',
    image: '/src/assets/images/benefit_mental_clarity_1797691002175.jpg',
    alt: 'Calm, refreshed woman relaxing after her head spa session',
    imageSide: 'right',
  },
];

// Session types — the English name shows in both languages.
// The short description of each one is in src/i18n/translations.ts (sessions.types)
export const SESSION_TYPES = [
  {
    id: 'detox',
    name: 'Detox Head Spa',
    image: '/src/assets/images/service_scalp_detox_1797690695040.jpg',
    alt: 'Botanical oil applied along the scalp for a detox head spa',
  },
  {
    id: 'hydrating',
    name: 'Hydrating Head Spa',
    image: '/src/assets/images/service_hair_mask_1797690695292.jpg',
    alt: 'Hydrating mask smoothed through glossy dark hair',
  },
  {
    id: 'oily',
    name: 'Oily Scalp Head Spa',
    image: '/src/assets/images/service_water_halo_1797690695561.jpg',
    alt: 'Warm water cascading over the scalp to cleanse excess oil',
  },
];

// Massage section: cover photo + the English name of each massage type
// (all other text is in src/i18n/translations.ts → massages)
export const MASSAGE_ENGLISH_NAMES: Record<string, string> = {
  manual: 'Relaxing Manual Massage',
  back: 'Wood Therapy & Machine-Assisted Back Massage',
  fullbody: 'Full Body Wood Therapy & Machine-Assisted Massage',
};

export const MASSAGE_MEDIA = {
  image: '/src/assets/images/benefit_mental_clarity_1797691002175.jpg',
  alt: 'Relaxed woman resting during a massage session at the spa',
};

export const CONTACT_INFO = {
  phoneDisplay: '+20 100 369 8844',
  phoneHref: 'tel:+201003698844',
  whatsappNumber: '201003698844',
  address: 'Tarh El Bahr, El Manakh, Port Said',
  // Website credit at the very bottom of the footer
  studioHref: 'https://www.instagram.com/rebasestudio/',
  instagramHref: 'https://www.instagram.com/head_spa_by_marwa/',
  email: 'reservations@headspabymarwa.com',
};
