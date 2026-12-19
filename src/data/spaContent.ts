export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface HeadSpaBenefit {
  id: string;
  number: string;
  pillar: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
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
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About Us', href: '#about', sectionId: 'about' },
];

export const RIGHT_NAV_ITEMS: NavItem[] = [
  { label: 'Benefits', href: '#benefits', sectionId: 'benefits' },
  { label: 'Contact Us', href: '#contact', sectionId: 'contact' },
];

export const ALL_NAV_ITEMS: NavItem[] = [...LEFT_NAV_ITEMS, ...RIGHT_NAV_ITEMS];

export const HEAD_SPA_BENEFITS: HeadSpaBenefit[] = [
  {
    id: 'benefit-detox',
    number: '01',
    pillar: 'Purification',
    title: 'Deep Scalp Detoxification',
    subtitle: 'A fresh, breathable foundation for healthier hair.',
    description:
      'Daily styling residue, mineral deposits, and excess sebum quietly accumulate around each hair follicle. Through gentle botanical exfoliation and clarifying oils, a head spa thoroughly purifies the scalp surface so follicles remain clear and balanced.',
    highlights: [
      'Clears buildup, pollutants, and stubborn product residue',
      'Rebalances oil production for longer-lasting freshness',
      'Creates the ideal environment for optimal nutrient absorption',
    ],
    image: '/src/assets/images/service_scalp_detox_1797690695040.jpg',
    alt: 'Spa specialist gently applying golden botanical oil with a glass dropper along parted dark hair for deep scalp detoxification',
    imageSide: 'right',
  },
  {
    id: 'benefit-growth',
    number: '02',
    pillar: 'Vitality',
    title: 'Stimulated Circulation & Hair Growth',
    subtitle: 'Nourishing every root from within through gentle touch.',
    description:
      'Intentional rhythmic massage and wooden bristle stimulation awaken sluggish micro-circulation across the crown. Increased blood flow delivers vital oxygen and nutrients directly to the hair bulbs, supporting fuller, more resilient growth over time.',
    highlights: [
      'Boosts oxygen and nutrient delivery to dormant follicles',
      'Encourages visibly stronger, thicker hair density',
      'Helps reduce breakage and premature shedding',
    ],
    image: '/src/assets/images/benefit_hair_growth_1797691001784.jpg',
    alt: 'Healthy thick dark hair gently brushed with a handcrafted wooden paddle brush under warm champagne lighting',
    imageSide: 'left',
  },
  {
    id: 'benefit-stress',
    number: '03',
    pillar: 'Release',
    title: 'Deep Stress & Tension Relief',
    subtitle: 'Melting away quiet weight held in temple, jaw, and neck.',
    description:
      'The scalp holds hundreds of delicate nerve endings and tight fascia shaped by daily stress and screen fatigue. Slow Japanese acupressure gently eases cranial and shoulder tension, quieting an overactive nervous system within minutes.',
    highlights: [
      'Relieves tension headaches, jaw clenching, and neck stiffness',
      'Calms the parasympathetic nervous system for profound ease',
      'Leaves face and forehead feeling softly lifted and relaxed',
    ],
    image: '/src/assets/images/service_acupressure_massage_1797690695369.jpg',
    alt: 'Peaceful woman with eyes closed receiving a gentle therapeutic temple and scalp acupressure massage',
    imageSide: 'right',
  },
  {
    id: 'benefit-hydration',
    number: '04',
    pillar: 'Hydrotherapy',
    title: 'Balanced Hydration & Soothed Scalp',
    subtitle: 'Restoring comfort with warm water and herbal steam.',
    description:
      'Layered cascades from a warm water halo combined with delicate botanical steam gently soften dry patches, calm redness, and replenish lost moisture. Sensitive, flaky, or tight scalps feel immediately comforted without heavy residue.',
    highlights: [
      'Soothes dryness, itching, and seasonal scalp irritation',
      'Opens hair cuticles softly to lock in calming hydration',
      'Restores a healthy, supple scalp moisture barrier',
    ],
    image: '/src/assets/images/service_water_halo_1797690695561.jpg',
    alt: 'Metallic champagne rose-gold water halo cascading silky arcs of warm water over dark hair with rising steam',
    imageSide: 'left',
  },
  {
    id: 'benefit-shine',
    number: '05',
    pillar: 'Revitalization',
    title: 'Luminous Shine & Stronger Strands',
    subtitle: 'Weightless softness and natural mirror-like lustre.',
    description:
      'Targeted botanical masks infused with plant lipids, proteins, and soothing sage extracts smooth frayed cuticles from mid-lengths to ends. Hair emerges visibly silkier, easier to detangle, and naturally radiant without silicone buildup.',
    highlights: [
      'Replenishes elasticity to dry, heat-stressed, or colored hair',
      'Smooths frizz and seals cuticles for natural glossy shine',
      'Leaves hair airy, soft, and effortlessly manageable',
    ],
    image: '/src/assets/images/service_hair_mask_1797690695292.jpg',
    alt: 'Creamy botanical hair mask gently smoothed through glossy dark hair beside a steamed linen towel and ceramic bowl of sage',
    imageSide: 'right',
  },
  {
    id: 'benefit-sleep',
    number: '06',
    pillar: 'Stillness',
    title: 'Restorative Sleep & Mental Clarity',
    subtitle: 'Quiet serenity that lingers long after you leave.',
    description:
      'By pairing rhythmic warm-water acoustics with unhurried therapeutic touch, head spa lowers cortisol levels and gently clears mental fog. Guests frequently notice deeper, more uninterrupted sleep and renewed clarity for days afterward.',
    highlights: [
      'Lowers stress hormones and quiets racing thoughts',
      'Supports deeper, more restorative nighttime sleep',
      'Restores gentle focus, calm energy, and emotional balance',
    ],
    image: '/src/assets/images/benefit_mental_clarity_1797691002175.jpg',
    alt: 'Peaceful woman resting in a warm cream organic linen wrap beside steaming herbal tea, candles, and olive sprigs',
    imageSide: 'left',
  },
];

export const CONTACT_INFO = {
  phoneDisplay: '+20 100 248 9310',
  phoneHref: 'tel:+201002489310',
  whatsappHref: 'https://wa.me/201002489310?text=Hello%20Head%20Spa%20by%20Marwa%2C%20I%20would%20love%20to%20book%20a%20ritual.',
  locationLabel: 'New Cairo, Fifth Settlement — Private Sanctuary Suite',
  hoursPrimary: 'Tuesday – Sunday: 10:00 AM – 9:00 PM',
  hoursSecondary: 'Monday: By Private Appointment',
  instagramHref: 'https://instagram.com',
  facebookHref: 'https://facebook.com',
  email: 'reservations@headspabymarwa.com',
};
