// ============================================================
//  All website text lives here — English (en) and Arabic (ar).
//  To change any sentence, edit it here in both languages.
//  Keep the quotes ' ' around each sentence. If a sentence
//  contains an apostrophe (Marwa's) write it as Marwa\'s.
//  The brand name "Head Spa by Marwa" is written directly in the
//  components so it keeps its English style in both languages.
// ============================================================

export type Lang = 'en' | 'ar';

export interface BenefitText {
  title: string;
  description: string;
}

const en = {
  pageTitle: 'Head Spa by Marwa — Japanese Head Spa & Holistic Scalp Sanctuary',
  switchTo: 'عربي',
  switchLabel: 'التبديل إلى العربية',

  nav: {
    home: 'Home',
    about: 'About Us',
    benefits: 'Steps',
    sessions: 'Session Types',
    contact: 'Contact Us',
  } as Record<string, string>,

  hero: {
    titleStart: 'A Sanctuary of',
    titleAccent: 'Quiet Renewal',
    text: 'Surrender to the art of Japanese head spa therapy. Warm mineral water cascades, slow acupressure touch, and pure botanical care crafted to restore your scalp, hair, and inner stillness.',
    button: 'Learn More',
  },

  about: {
    eyebrow: 'About Us',
    titleStart: 'Holistic Scalp Care,',
    titleAccent: 'Guided by Calm',
    welcomeStart: 'Welcome to',
    welcomeEnd: ', where beauty meets relaxation.',
    p2: 'Discover a unique Japanese-inspired spa experience designed to care for your scalp, nourish your hair, and give you a calm escape from everyday stress.',
    p3: 'Our treatments combine deep scalp cleansing, soothing massage, and nourishing hair care to create a complete self-care experience.',
  },

  benefitsSection: {
    titleStart: 'Steps of a',
    brandPrefix: 'Professional',
    titleEnd: 'Session',
    intro: 'Every session follows nine unhurried steps, from a careful scalp analysis to the final styling, so you leave with a clean scalp, nourished hair and a deeply rested mind.',
    benefitLabel: 'Step',
    closingStart: 'Ready to pause the world for',
    closingAccent: 'ninety restorative minutes?',
    closingText: 'Reserve your private Head Spa ritual directly via WhatsApp or phone.',
    closingButton: 'Contact & Reserve',
  },

  benefits: {
    'step-01': {
      title: 'Scalp Analysis & Needs Assessment',
      description:
        'We begin with a careful look at your scalp and hair type, so every product and step is chosen just for you.',
    },
    'step-02': {
      title: 'Brushing & Detangling',
      description:
        'Your hair is gently brushed to release any tangles and prepare it for cleansing, without pulling or breakage.',
    },
    'step-03': {
      title: 'Scalp Cleansing with a Suited Product',
      description:
        'A product matched to your scalp type lifts excess oil and product residue, leaving the scalp ready to absorb care.',
    },
    'step-04': {
      title: 'Circular Scalp Massage',
      description:
        'Slow, circular movements awaken circulation across the scalp and melt away tension from the very first touch.',
    },
    'step-05': {
      title: 'Water Therapy — The Waterfall',
      description:
        'A continuous flow of warm water cascades over your scalp, cleansing it gently while you sink into deep relaxation.',
    },
    'step-06': {
      title: 'Shampoo Wash',
      description:
        'A gentle shampoo suited to your hair type cleanses from root to tip while keeping its natural balance.',
    },
    'step-07': {
      title: 'Hydrating Mask for Your Hair Type',
      description:
        'A nourishing mask chosen for your hair type is left to soak in, restoring softness and natural shine.',
    },
    'step-08': {
      title: 'Gentle Neck & Shoulder Massage',
      description:
        'A soft massage for the neck and shoulders releases the tension built up from daily stress and long hours of sitting.',
    },
    'step-09': {
      title: 'Rinse, Dry & Style',
      description:
        'Your hair is rinsed, dried and styled with care, so you leave feeling fresh, light and completely calm.',
    },
  } as Record<string, BenefitText>,

  sessions: {
    eyebrow: 'Choose Your Ritual',
    titleStart: 'Session',
    titleAccent: 'Types',
    intro: 'Every scalp has its own needs. Choose the session that suits you, or let us guide you after your scalp analysis.',
    book: 'Book this session',
    bookShort: 'Book now',
    bookingMessage: 'Hello Head Spa by Marwa, I would like to book a',
    types: {
      detox: 'Scalp cleansing',
      hydrating: 'Hair hydration',
      relaxing: 'Relaxation & massage',
      oily: 'Care for oily scalps',
      sensitive: 'Gentle care for sensitive scalps',
    } as Record<string, string>,
  },

  footer: {
    thanks: 'Thank you for stepping into our sanctuary. We look forward to welcoming you for an unhurried ritual of deep scalp restoration and quiet serenity.',
    explore: 'Explore',
    contact: 'Contact Us',
    whatsappButton: 'Book on WhatsApp',
    whatsappMessage: 'Hello Head Spa by Marwa, I would love to book a ritual.',
    rights: 'All rights reserved.',
    tagline: 'Holistic Japanese Head Spa & Scalp Sanctuary',
  },
};

export type Dictionary = typeof en;

const ar: Dictionary = {
  pageTitle: 'Head Spa by Marwa — سبا الرأس الياباني والعناية الشاملة بفروة الرأس',
  switchTo: 'EN',
  switchLabel: 'Switch to English',

  nav: {
    home: 'الرئيسية',
    about: 'من نحن',
    benefits: 'الخطوات',
    sessions: 'أنواع الجلسات',
    contact: 'تواصلي معنا',
  },

  hero: {
    titleStart: 'ملاذٌ',
    titleAccent: 'للتجدد والهدوء',
    text: 'استسلمي لفن سبا الرأس الياباني: شلالات من الماء الدافئ، ولمسات ضغط هادئة، وعناية نباتية نقية تعيد لفروة رأسك وشعرك صفاءهما، ولنفسك سكينتها.',
    button: 'اكتشفي المزيد',
  },

  about: {
    eyebrow: 'من نحن',
    titleStart: 'عناية شاملة بفروة الرأس،',
    titleAccent: 'يقودها الهدوء',
    welcomeStart: 'مرحبا بك في',
    welcomeEnd: '، حيث يلتقي الجمال بالاسترخاء.',
    p2: 'اكتشف تجربة spa فريدة مستوحاة من اليابان مصممة للعناية بفروة رأسك وتغذية شعرك ومنحك ملاذا هادئا من الإجهاد اليومي.',
    p3: 'تجمع علاجاتنا بين التطهير العميق لفروة الرأس والتدليك المريح والعناية بالشعر المغذية لخلق تجربة رعاية ذاتية كاملة.',
  },

  benefitsSection: {
    titleStart: 'خطوات جلسة',
    brandPrefix: 'الـ',
    titleEnd: 'الاحترافية',
    intro: 'تمر كل جلسة بتسع خطوات هادئة، من فحص فروة الرأس حتى تصفيف الشعر، لتخرجي بفروة نظيفة وشعر مرطب واسترخاء عميق.',
    benefitLabel: 'الخطوة',
    closingStart: 'مستعدة توقفي العالم',
    closingAccent: 'لتسعين دقيقة من الاسترخاء؟',
    closingText: 'احجزي جلستك الخاصة مباشرة عبر واتساب أو بالهاتف.',
    closingButton: 'تواصلي واحجزي',
  },

  benefits: {
    'step-01': {
      title: 'فحص فروة الرأس وتحديد احتياجاتها',
      description:
        'نبدأ بفحص دقيق لفروة رأسك ونوع شعرك، لنختار المنتجات والخطوات الأنسب لكِ تحديداً.',
    },
    'step-02': {
      title: 'تمشيط الشعر وفك التشابكات',
      description:
        'نمشّط شعرك بلطف لفك أي تشابكات وتجهيزه للتنظيف، دون شد أو تقصف.',
    },
    'step-03': {
      title: 'تنظيف الفروة باستخدام منتج مناسب',
      description:
        'منتج مختار حسب نوع فروة رأسك يزيل الدهون الزائدة وبقايا المنتجات، ويهيئ الفروة لامتصاص العناية.',
    },
    'step-04': {
      title: 'عمل مساج لفروة الرأس بحركات دائرية',
      description:
        'حركات دائرية هادئة تنشّط الدورة الدموية في فروة الرأس، وتذيب التوتر من أول لمسة.',
    },
    'step-05': {
      title: 'استخدام جهاز المياه أو الـ Waterfall',
      description:
        'تنساب المياه الدافئة على فروة رأسك بشكل متواصل، فتتنظف بلطف بينما تشعرين باسترخاء عميق.',
    },
    'step-06': {
      title: 'غسل الشعر بالشامبو',
      description:
        'نغسل شعرك بشامبو لطيف يناسب نوعه، لينظفه من الجذور حتى الأطراف ويحافظ على توازنه الطبيعي.',
    },
    'step-07': {
      title: 'وضع ماسك ترطيب مناسب لنوع الشعر',
      description:
        'ماسك مغذٍ نختاره حسب نوع شعرك، نتركه ليتغلغل ويعيد للشعر نعومته ولمعانه.',
    },
    'step-08': {
      title: 'مساج خفيف للرقبة والكتفين',
      description:
        'مساج ناعم للرقبة والكتفين يفك الشد المتراكم من الإجهاد اليومي وساعات الجلوس الطويلة.',
    },
    'step-09': {
      title: 'شطف الشعر وتجفيفه وتصفيفه',
      description:
        'نشطف شعرك جيداً ثم نجففه ونصففه بعناية، لتخرجي بشعر منتعش وخفيف وإحساس كامل بالهدوء.',
    },
  },

  sessions: {
    eyebrow: 'اختاري جلستك',
    titleStart: 'أنواع',
    titleAccent: 'الجلسات',
    intro: 'لكل فروة رأس احتياجاتها الخاصة. اختاري الجلسة المناسبة لكِ، أو دعينا نرشدك إليها بعد فحص فروة رأسك.',
    book: 'احجزي الجلسة',
    bookShort: 'احجزي',
    bookingMessage: 'مرحباً Head Spa by Marwa، أود حجز جلسة',
    types: {
      detox: 'تنظيف الفروة',
      hydrating: 'ترطيب الشعر',
      relaxing: 'الاسترخاء والمساج',
      oily: 'العناية بالفروة الدهنية',
      sensitive: 'عناية لطيفة بالفروة الحساسة',
    },
  },

  footer: {
    thanks: 'شكراً لزيارتك ملاذنا. نتطلع لاستقبالك في جلسة هادئة لاستعادة صحة فروة رأسك وصفائك.',
    explore: 'تصفحي',
    contact: 'تواصلي معنا',
    whatsappButton: 'احجزي عبر واتساب',
    whatsappMessage: 'مرحباً Head Spa by Marwa، أود حجز جلسة.',
    rights: 'جميع الحقوق محفوظة.',
    tagline: 'سبا الرأس الياباني والعناية الشاملة بفروة الرأس',
  },
};

export const TRANSLATIONS: Record<Lang, Dictionary> = { en, ar };
