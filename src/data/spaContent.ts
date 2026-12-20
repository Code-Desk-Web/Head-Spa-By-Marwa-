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

export const ALL_NAV_ITEMS: NavItem[] = [...LEFT_NAV_ITEMS, ...RIGHT_NAV_ITEMS];

export const HEAD_SPA_BENEFITS: HeadSpaBenefit[] = [
  {
    id: 'benefit-detox',
    number: '01',
    image: '/src/assets/images/service_scalp_detox_1797690695040.jpg',
    alt: 'Spa specialist gently applying golden botanical oil with a glass dropper along parted dark hair for deep scalp detoxification',
    imageSide: 'right',
  },
  {
    id: 'benefit-growth',
    number: '02',
    image: '/src/assets/images/benefit_hair_growth_1797691001784.jpg',
    alt: 'Healthy thick dark hair gently brushed with a handcrafted wooden paddle brush under warm champagne lighting',
    imageSide: 'left',
  },
  {
    id: 'benefit-stress',
    number: '03',
    image: '/src/assets/images/service_acupressure_massage_1797690695369.jpg',
    alt: 'Peaceful woman with eyes closed receiving a gentle therapeutic temple and scalp acupressure massage',
    imageSide: 'right',
  },
  {
    id: 'benefit-hydration',
    number: '04',
    image: '/src/assets/images/service_water_halo_1797690695561.jpg',
    alt: 'Metallic champagne rose-gold water halo cascading silky arcs of warm water over dark hair with rising steam',
    imageSide: 'left',
  },
  {
    id: 'benefit-shine',
    number: '05',
    image: '/src/assets/images/service_hair_mask_1797690695292.jpg',
    alt: 'Creamy botanical hair mask gently smoothed through glossy dark hair beside a steamed linen towel and ceramic bowl of sage',
    imageSide: 'right',
  },
  {
    id: 'benefit-sleep',
    number: '06',
    image: '/src/assets/images/benefit_mental_clarity_1797691002175.jpg',
    alt: 'Peaceful woman resting in a warm cream organic linen wrap beside steaming herbal tea, candles, and olive sprigs',
    imageSide: 'left',
  },
];

export const CONTACT_INFO = {
  phoneDisplay: '+20 100 248 9310',
  phoneHref: 'tel:+201002489310',
  whatsappNumber: '201002489310',
  instagramHref: 'https://instagram.com',
  facebookHref: 'https://facebook.com',
  email: 'reservations@headspabymarwa.com',
};
