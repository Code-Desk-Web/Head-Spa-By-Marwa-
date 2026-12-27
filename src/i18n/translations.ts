// ============================================================
//  All website text lives here — English (en) and Arabic (ar).
//  To change any sentence, edit it here in both languages.
//  Keep the quotes ' ' around each sentence. If a sentence
//  contains an apostrophe (Marwa's) write it as Marwa\'s.
//  The brand name "Head Spa by Marwa" is written directly in the
//  components so it keeps its English style in both languages.
// ============================================================

export type Lang = 'en' | 'ar';

export interface MassageText {
  id: string;
  tab: string;
  titleStart: string;
  titleAccent: string;
  titleEnd: string;
  p1: string;
  p2: string;
  benefitsTitle: string;
  benefits: string[];
  areasTitle: string;
  areas: string[];
  techniquesTitle: string;
  techniques: string[];
  closing: string;
}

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
    // {session} and {details} are filled in automatically for each card
    bookingMessage: 'Hello Head Spa by Marwa 🌿\nI would like to ask about the {session} session ({details}).\nCould you please tell me the price and the available appointments?',
    types: {
      detox: 'Scalp cleansing, relaxation & massage',
      hydrating: 'Hair hydration, relaxation & massage',
      oily: 'Oily scalp care, relaxation & massage',
    } as Record<string, string>,
  },

  massages: {
    sectionTitleStart: '',
    sectionAccent: 'Massage',
    sectionTitleEnd: 'Sessions',
    intro: 'Choose the massage that suits you from three sessions that bring together manual touch, wooden tools and modern technology.',
    book: 'Book this massage',
    // {session} and {details} are filled in automatically for each massage
    bookingMessage: 'Hello Head Spa by Marwa 🌿\nI would like to ask about the {session} session ({details}).\nCould you please tell me the price and the available appointments?',
    types: [
      {
        id: 'manual',
        tab: 'Manual Massage',
        titleStart: '',
        titleAccent: '',
        titleEnd: 'Manual Massage',
        p1: 'A relaxing manual massage is a form of body care based on calm, harmonious hand movements that help relax the muscles, soothe the nerves and reduce feelings of stress and fatigue.',
        p2: 'The session is performed by hand with massage oils or creams, using flowing, circular movements and gentle, considered pressure on the muscles, for a comfortable experience that helps restore a sense of calm and ease.',
        benefitsTitle: 'Benefits of Relaxing Manual Massage',
        benefits: [
          'Helps reduce stress and mental pressure',
          'Eases mild muscle tension and fatigue',
          'Enhances a sense of comfort and relaxation',
          'Helps improve sleep quality',
          'Supports physical and mental wellbeing',
          'Helps temporarily boost circulation',
        ],
        areasTitle: 'Areas Covered',
        areas: [
          'Back',
          'Neck & shoulders',
          'Arms & hands',
          'Legs & feet',
        ],
        techniquesTitle: 'Techniques Used',
        techniques: [
          'Long flowing strokes (Effleurage)',
          'Gentle kneading (Petrissage)',
          'Circular movements',
          'Light, progressive hand pressure (Gentle Pressure)',
        ],
        closing: '',
      },
      {
        id: 'back',
        tab: 'Back & Shoulders',
        titleStart: '',
        titleAccent: '',
        titleEnd: 'Back & Shoulder Massage',
        p1: 'A body-care session that combines manual massage techniques with specially designed wooden massage tools and dedicated massage devices, to help relax the back and shoulder muscles and reduce feelings of tension and muscle fatigue.',
        p2: 'The session relies on carefully considered movements using wooden tools in different shapes and sizes, with massage techniques suited to the muscles, and can be combined with a dedicated massage device according to each client’s needs.',
        benefitsTitle: 'Session Benefits',
        benefits: [
          'Helps ease muscle tension in the back and shoulders',
          'Reduces feelings of fatigue and stress',
          'Enhances relaxation and muscle comfort',
          'Helps improve your feeling of flexibility and movement',
          'A varied massage experience combining hand tools and modern techniques',
        ],
        areasTitle: 'Target Areas',
        areas: [
          'Upper back',
          'Mid back',
          'Shoulders',
          'Muscles around the shoulder blades',
        ],
        techniquesTitle: 'Techniques Used',
        techniques: [
          'Introductory manual massage',
          'Wood therapy massage',
          'A suitable massage device',
          'Considered circular pressing and gliding movements',
          'Finishing with gentle, relaxing movements',
        ],
        closing: 'This session brings together manual touch, wooden tools and modern technology for a comfortable care experience that helps release fatigue and gives your back and shoulder muscles a chance to relax.',
      },
      {
        id: 'fullbody',
        tab: 'Full Body',
        titleStart: '',
        titleAccent: 'Full Body',
        titleEnd: 'Massage',
        p1: 'An advanced body-care session that combines manual massage techniques with specialised wooden massage tools and suitable massage devices, for a complete care experience across different areas of the body.',
        p2: 'The session uses wooden tools in a variety of shapes and sizes to apply varied, carefully considered massage movements to the muscles, blended with device techniques according to each area and your body’s needs.',
        benefitsTitle: 'Session Benefits',
        benefits: [
          'Helps relax the muscles of the whole body',
          'Eases fatigue and mild muscle tension',
          'Enhances a sense of comfort and relaxation',
          'Helps improve your feeling of flexibility and movement',
          'Temporarily boosts circulation',
          'A complete massage experience combining manual techniques and devices',
        ],
        areasTitle: 'Target Areas',
        areas: [
          'Back & shoulders',
          'Arms & hands',
          'Abdomen',
          'Waist & sides',
          'Glutes',
          'Thighs',
          'Legs & feet',
        ],
        techniquesTitle: 'Techniques Used',
        techniques: [
          'Introductory manual massage',
          'Wood therapy massage',
          'Specialised massage devices',
          'Gliding and circular kneading movements',
          'Gentle, progressive massage techniques',
        ],
        closing: 'Enjoy an experience that brings together traditional wood-therapy massage and modern technology, in a session designed to give your body a feeling of comfort, relaxation and complete care.',
      },
    ] as MassageText[],
  },

  footer: {
    thanks: 'Thank you for stepping into our sanctuary. We look forward to welcoming you for an unhurried ritual of deep scalp restoration and quiet serenity.',
    explore: 'Explore',
    contact: 'Contact Us',
    whatsappButton: 'Book on WhatsApp',
    whatsappMessage: 'Hello Head Spa by Marwa 🌿\nI would like to ask about your sessions, prices and available appointments.',
    rights: 'All rights reserved.',
    creditBy: 'Designed & developed by',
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
    // {session} و {details} بيتحطوا تلقائي حسب الكارت
    bookingMessage: 'مرحباً Head Spa by Marwa 🌿\nحابة أستفسر عن جلسة {session} ({details}).\nممكن أعرف السعر والمواعيد المتاحة؟',
    types: {
      detox: 'تنظيف الفروة والاسترخاء والمساج',
      hydrating: 'ترطيب الشعر والاسترخاء والمساج',
      oily: 'العناية بالفروة الدهنية والاسترخاء والمساج',
    },
  },

  massages: {
    sectionTitleStart: 'جلسات',
    sectionAccent: 'المساج',
    sectionTitleEnd: '',
    intro: 'اختاري نوع المساج المناسب لكِ من بين ثلاث جلسات، تجمع بين اللمسات اليدوية والأدوات الخشبية والتكنولوجيا الحديثة.',
    book: 'احجزي جلسة المساج',
    // {session} and {details} are filled in automatically for each massage
    bookingMessage: 'مرحباً Head Spa by Marwa 🌿\nحابة أستفسر عن جلسة {session} ({details}).\nممكن أعرف السعر والمواعيد المتاحة؟',
    types: [
      {
        id: 'manual',
        tab: 'مساج يدوي',
        titleStart: '',
        titleAccent: '',
        titleEnd: 'مساج يدوي',
        p1: 'المساج اليدوي الاسترخائي هو أحد أنواع العناية بالجسم، ويعتمد على مجموعة من الحركات اليدوية الهادئة والمتناسقة التي تساعد على استرخاء العضلات وتهدئة الأعصاب وتقليل الشعور بالتوتر والإجهاد.',
        p2: 'تُجرى الجلسة باستخدام اليدين مع زيوت أو كريمات مخصصة للمساج، من خلال حركات انسيابية ودائرية وضغط لطيف ومدروس على العضلات، لتوفير تجربة مريحة تساعد على استعادة الشعور بالهدوء والراحة.',
        benefitsTitle: 'فوائد المساج اليدوي الاسترخائي',
        benefits: [
          'المساعدة على تقليل التوتر والضغط النفسي',
          'تخفيف الشد والإجهاد العضلي البسيط',
          'تعزيز الشعور بالراحة والاسترخاء',
          'المساعدة على تحسين جودة النوم',
          'دعم الإحساس بالراحة الجسدية والنفسية',
          'المساعدة على تنشيط الدورة الدموية بشكل مؤقت',
        ],
        areasTitle: 'المناطق التي يشملها المساج',
        areas: [
          'الظهر',
          'الرقبة والكتفان',
          'الذراعان واليدان',
          'الساقان والقدمان',
        ],
        techniquesTitle: 'التقنيات المستخدمة',
        techniques: [
          'الحركات الانسيابية الطويلة (Effleurage)',
          'حركات العجن اللطيف (Petrissage)',
          'الحركات الدائرية (Circular Movements)',
          'الضغط اليدوي الخفيف والمتدرج (Gentle Pressure)',
        ],
        closing: '',
      },
      {
        id: 'back',
        tab: 'الظهر والكتفين',
        titleStart: '',
        titleAccent: '',
        titleEnd: 'مساج الظهر والكتفين بالأدوات الخشبية والأجهزة',
        p1: 'هو نوع من جلسات العناية بالجسم، يجمع بين تقنيات التدليك اليدوي واستخدام الأدوات الخشبية المصممة خصيصاً للمساج، بالإضافة إلى أجهزة التدليك المخصصة، بهدف المساعدة على إرخاء عضلات الظهر والكتفين وتقليل الشعور بالتوتر والإجهاد العضلي.',
        p2: 'تعتمد الجلسة على حركات مدروسة باستخدام أدوات خشبية بأشكال وأحجام مختلفة، مع تقنيات تدليك مناسبة لطبيعة العضلات، ويمكن دمجها مع جهاز مساج مخصص وفقاً لاحتياجات العميلة.',
        benefitsTitle: 'فوائد الجلسة',
        benefits: [
          'المساعدة على تخفيف الشد العضلي في الظهر والكتفين',
          'تقليل الشعور بالإجهاد والتوتر',
          'تعزيز الاسترخاء والراحة العضلية',
          'المساعدة على تحسين الإحساس بالمرونة والحركة',
          'توفير تجربة تدليك متنوعة تجمع بين الأدوات اليدوية والتقنيات الحديثة',
        ],
        areasTitle: 'المناطق المستهدفة',
        areas: [
          'منطقة أعلى الظهر',
          'منتصف الظهر',
          'الكتفين',
          'العضلات المحيطة بمنطقة لوح الكتف',
        ],
        techniquesTitle: 'التقنيات المستخدمة',
        techniques: [
          'التدليك اليدوي التمهيدي',
          'المساج بالأدوات الخشبية (Wood Therapy)',
          'استخدام جهاز التدليك المناسب',
          'حركات الضغط والتمرير الدائرية والمدروسة',
          'إنهاء الجلسة بحركات استرخائية لطيفة',
        ],
        closing: 'تجمع هذه الجلسة بين اللمسات اليدوية والأدوات الخشبية والتكنولوجيا الحديثة لتوفير تجربة عناية مريحة تساعد على التخلص من إحساس الإجهاد ومنح عضلات الظهر والكتفين فرصة للاسترخاء.',
      },
      {
        id: 'fullbody',
        tab: 'Full Body',
        titleStart: 'مساج',
        titleAccent: 'Full Body',
        titleEnd: 'بالأدوات الخشبية والأجهزة',
        p1: 'هو نوع متطور من جلسات العناية بالجسم، يجمع بين تقنيات التدليك اليدوي واستخدام الأدوات الخشبية المخصصة للمساج، بالإضافة إلى أجهزة التدليك المناسبة، لتقديم تجربة عناية متكاملة لمختلف مناطق الجسم.',
        p2: 'تعتمد الجلسة على استخدام أدوات خشبية متعددة الأشكال والأحجام، تساعد على تطبيق حركات تدليك متنوعة ومدروسة على العضلات، مع دمج تقنيات الأجهزة وفقاً لطبيعة المنطقة واحتياجات الجسم.',
        benefitsTitle: 'فوائد الجلسة',
        benefits: [
          'المساعدة على استرخاء عضلات الجسم بالكامل',
          'تخفيف الشعور بالإجهاد والشد العضلي البسيط',
          'تعزيز الشعور بالراحة والاسترخاء',
          'المساعدة على تحسين الإحساس بالمرونة والحركة',
          'تنشيط الدورة الدموية بشكل مؤقت',
          'توفير تجربة تدليك متكاملة تجمع بين التقنيات اليدوية والأجهزة',
        ],
        areasTitle: 'المناطق المستهدفة',
        areas: [
          'الظهر والكتفان',
          'الذراعان واليدان',
          'منطقة البطن',
          'الخصر والجوانب',
          'الأرداف',
          'الفخذان',
          'الساقان والقدمان',
        ],
        techniquesTitle: 'التقنيات المستخدمة',
        techniques: [
          'التدليك اليدوي التمهيدي',
          'المساج بالأدوات الخشبية (Wood Therapy)',
          'استخدام أجهزة التدليك المخصصة',
          'حركات التمرير والعجن الدائري',
          'تقنيات التدليك اللطيف والمتدرج',
        ],
        closing: 'استمتعي بتجربة تجمع بين التقنيات التقليدية للمساج الخشبي والتكنولوجيا الحديثة، في جلسة مصممة لمنح الجسم إحساساً بالراحة والاسترخاء والعناية الشاملة.',
      },
    ],
  },

  footer: {
    thanks: 'شكراً لزيارتك ملاذنا. نتطلع لاستقبالك في جلسة هادئة لاستعادة صحة فروة رأسك وصفائك.',
    explore: 'تصفحي',
    contact: 'تواصلي معنا',
    whatsappButton: 'احجزي عبر واتساب',
    whatsappMessage: 'مرحباً Head Spa by Marwa 🌿\nحابة أستفسر عن الجلسات والأسعار والمواعيد المتاحة.',
    rights: 'جميع الحقوق محفوظة.',
    creditBy: 'تصميم وتطوير',
    tagline: 'سبا الرأس الياباني والعناية الشاملة بفروة الرأس',
  },
};

export const TRANSLATIONS: Record<Lang, Dictionary> = { en, ar };
