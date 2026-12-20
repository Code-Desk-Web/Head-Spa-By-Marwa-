// ============================================================
//  All website text lives here — English (en) and Arabic (ar).
//  To change any sentence, edit it here in both languages.
//  Keep the quotes ' ' around each sentence. If a sentence
//  contains an apostrophe (Marwa's) write it as Marwa\'s.
// ============================================================

export type Lang = 'en' | 'ar';

export interface BenefitText {
  pillar: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

const en = {
  pageTitle: 'Head Spa by Marwa — Japanese Head Spa & Holistic Scalp Sanctuary',
  switchTo: 'عربي',
  switchLabel: 'التبديل إلى العربية',

  nav: {
    home: 'Home',
    about: 'About Us',
    benefits: 'Benefits',
    contact: 'Contact Us',
  } as Record<string, string>,

  hero: {
    eyebrow: 'Head Spa by Marwa',
    titleStart: 'A Sanctuary of',
    titleAccent: 'Quiet Renewal',
    text: 'Surrender to the art of Japanese head spa therapy. Warm mineral water cascades, slow acupressure touch, and pure botanical care crafted to restore your scalp, hair, and inner stillness.',
    button: 'Learn More',
    scroll: 'Scroll',
  },

  about: {
    eyebrow: 'About Us',
    titleStart: 'Holistic Scalp Care,',
    titleAccent: 'Guided by Calm',
    p1Start: 'Founded with a quiet devotion to restorative wellness,',
    brand: 'Head Spa by Marwa',
    p1End: 'is a serene escape inspired by traditional Japanese head spa ceremonies. We believe radiant, resilient hair begins beneath the surface—with a balanced scalp and a rested nervous system.',
    p2: 'Every appointment unfolds at an unhurried pace inside a softly lit private sanctuary. Blending gentle scalp diagnostics, rhythmic acupressure, warm cascading water therapy, and pure botanical infusions, each ritual releases tension from temple to soul while nourishing every strand from root to tip.',
  },

  benefitsSection: {
    eyebrow: 'Why Head Spa',
    titleStart: 'Six Transformative',
    titleAccent: 'Benefits of Head Spa',
    intro: 'More than a moment of pampering, holistic head spa care restores the living balance of your scalp, strengthens every strand, and calms both body and mind.',
    benefitLabel: 'Benefit',
    closingStart: 'Ready to pause the world for',
    closingAccent: 'ninety restorative minutes?',
    closingText: 'Reserve your private Head Spa ritual directly via WhatsApp or phone.',
    closingButton: 'Contact & Reserve',
  },

  benefits: {
    'benefit-detox': {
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
    },
    'benefit-growth': {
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
    },
    'benefit-stress': {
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
    },
    'benefit-hydration': {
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
    },
    'benefit-shine': {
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
    },
    'benefit-sleep': {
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
    },
  } as Record<string, BenefitText>,

  footer: {
    brandStart: 'Head Spa',
    brandAccent: 'by Marwa',
    thanks: 'Thank you for stepping into our sanctuary. We look forward to welcoming you for an unhurried ritual of deep scalp restoration and quiet serenity.',
    explore: 'Explore',
    contact: 'Contact Us',
    whatsapp: 'Message on WhatsApp',
    whatsappMessage: 'Hello Head Spa by Marwa, I would love to book a ritual.',
    location: 'New Cairo, Fifth Settlement — Private Sanctuary Suite',
    hoursPrimary: 'Tuesday – Sunday: 10:00 AM – 9:00 PM',
    hoursSecondary: 'Monday: By Private Appointment',
    rights: 'Head Spa by Marwa. All rights reserved.',
    tagline: 'Holistic Japanese Head Spa & Scalp Sanctuary',
  },
};

export type Dictionary = typeof en;

const ar: Dictionary = {
  pageTitle: 'هيد سبا باي مروة — سبا الرأس الياباني والعناية الشاملة بفروة الرأس',
  switchTo: 'EN',
  switchLabel: 'Switch to English',

  nav: {
    home: 'الرئيسية',
    about: 'من نحن',
    benefits: 'الفوائد',
    contact: 'تواصلي معنا',
  },

  hero: {
    eyebrow: 'هيد سبا باي مروة',
    titleStart: 'ملاذٌ',
    titleAccent: 'للتجدد والهدوء',
    text: 'استسلمي لفن سبا الرأس الياباني: شلالات من الماء الدافئ، ولمسات ضغط هادئة، وعناية نباتية نقية تعيد لفروة رأسك وشعرك صفاءهما، ولنفسك سكينتها.',
    button: 'اكتشفي المزيد',
    scroll: 'مرّري',
  },

  about: {
    eyebrow: 'من نحن',
    titleStart: 'عناية شاملة بفروة الرأس،',
    titleAccent: 'يقودها الهدوء',
    p1Start: 'انطلاقاً من شغف هادئ بالعافية والاسترخاء، يقدّم',
    brand: 'هيد سبا باي مروة',
    p1End: 'ملاذاً هادئاً مستوحى من طقوس سبا الرأس اليابانية التقليدية. نؤمن أن الشعر المشرق القوي يبدأ من الجذور، من فروة رأس متوازنة وأعصاب مرتاحة.',
    p2: 'كل جلسة تمضي على مهل في مكان خاص بإضاءة ناعمة. نجمع بين فحص لطيف لفروة الرأس، وتدليك بالضغط الإيقاعي، وعلاج بالماء الدافئ المتدفق، وزيوت نباتية نقية، لتتخلصي من التوتر وتتغذى كل شعرة من الجذور حتى الأطراف.',
  },

  benefitsSection: {
    eyebrow: 'لماذا هيد سبا',
    titleStart: 'ست فوائد',
    titleAccent: 'تصنع الفرق',
    intro: 'أكثر من مجرد لحظة دلال؛ العناية الشاملة بفروة الرأس تعيد لها توازنها الطبيعي، وتقوي كل شعرة، وتمنح الجسد والعقل هدوءاً عميقاً.',
    benefitLabel: 'الفائدة',
    closingStart: 'مستعدة توقفي العالم',
    closingAccent: 'لتسعين دقيقة من الاسترخاء؟',
    closingText: 'احجزي جلستك الخاصة مباشرة عبر واتساب أو بالهاتف.',
    closingButton: 'تواصلي واحجزي',
  },

  benefits: {
    'benefit-detox': {
      pillar: 'التنقية',
      title: 'تنظيف عميق لفروة الرأس',
      subtitle: 'أساس نقي يتنفس لشعر أكثر صحة.',
      description:
        'بقايا منتجات التصفيف والأملاح والدهون الزائدة تتراكم يومياً حول بصيلات الشعر. بتقشير نباتي لطيف وزيوت منقية، ينظف الهيد سبا سطح فروة الرأس بعمق لتبقى البصيلات نظيفة ومتوازنة.',
      highlights: [
        'يزيل التراكمات والملوثات وبقايا المنتجات العنيدة',
        'يوازن إفراز الدهون لانتعاش يدوم أطول',
        'يهيئ فروة الرأس لامتصاص أفضل للعناصر المغذية',
      ],
    },
    'benefit-growth': {
      pillar: 'الحيوية',
      title: 'تنشيط الدورة الدموية ونمو الشعر',
      subtitle: 'تغذية كل جذر من الداخل بلمسة لطيفة.',
      description:
        'التدليك الإيقاعي والفرشاة الخشبية ينشطان الدورة الدموية في فروة الرأس، فيصل الأكسجين والعناصر الغذائية مباشرة إلى بصيلات الشعر، مما يدعم نمواً أكثف وأقوى مع الوقت.',
      highlights: [
        'يزيد وصول الأكسجين والغذاء إلى البصيلات الخاملة',
        'يساعد على شعر أقوى وأكثف بشكل ملحوظ',
        'يقلل التقصف والتساقط المبكر',
      ],
    },
    'benefit-stress': {
      pillar: 'الاسترخاء',
      title: 'تخفيف عميق للتوتر والشد',
      subtitle: 'يذيب الثقل المختبئ في الصدغين والفك والرقبة.',
      description:
        'تحتوي فروة الرأس على مئات النهايات العصبية التي يرهقها التوتر اليومي والشاشات. الضغط الياباني الهادئ يخفف شد الرأس والكتفين ويهدئ الأعصاب خلال دقائق.',
      highlights: [
        'يخفف صداع التوتر وشد الفك وتيبس الرقبة',
        'يهدئ الجهاز العصبي ويمنح راحة عميقة',
        'يترك الوجه والجبهة أكثر ارتخاءً وإشراقاً',
      ],
    },
    'benefit-hydration': {
      pillar: 'العلاج بالماء',
      title: 'ترطيب متوازن وفروة رأس هادئة',
      subtitle: 'راحة يعيدها الماء الدافئ وبخار الأعشاب.',
      description:
        'تدفق الماء الدافئ مع بخار الأعشاب اللطيف يليّن المناطق الجافة ويهدئ الاحمرار ويعيد الرطوبة المفقودة. تشعر فروة الرأس الحساسة أو المتقشرة بالراحة فوراً دون أي إحساس بالثقل.',
      highlights: [
        'يهدئ الجفاف والحكة وتهيج فروة الرأس الموسمي',
        'يفتح مسام الشعر بلطف ليحتفظ بالترطيب',
        'يعيد لفروة الرأس حاجزها الطبيعي للرطوبة',
      ],
    },
    'benefit-shine': {
      pillar: 'الانتعاش',
      title: 'لمعان مشرق وشعر أقوى',
      subtitle: 'نعومة خفيفة ولمعان طبيعي كالمرآة.',
      description:
        'ماسكات نباتية غنية بالزيوت والبروتينات وخلاصة المريمية تنعّم أطراف الشعر المتضررة. يخرج الشعر أنعم وأسهل في التسريح ومشرقاً بشكل طبيعي دون تراكم السيليكون.',
      highlights: [
        'يعيد المرونة للشعر الجاف أو المصبوغ أو المتضرر من الحرارة',
        'يقلل الهيشان ويغلق مسام الشعر للمعان طبيعي',
        'يترك الشعر خفيفاً وناعماً وسهل التصفيف',
      ],
    },
    'benefit-sleep': {
      pillar: 'السكينة',
      title: 'نوم مريح وصفاء ذهني',
      subtitle: 'هدوء يبقى معكِ طويلاً بعد الجلسة.',
      description:
        'صوت الماء الدافئ مع اللمسات العلاجية الهادئة يخفضان هرمونات التوتر ويصفيان الذهن. كثير من عميلاتنا يلاحظن نوماً أعمق وتركيزاً أفضل لأيام بعد الجلسة.',
      highlights: [
        'يخفض هرمونات التوتر ويهدئ تزاحم الأفكار',
        'يساعد على نوم أعمق وأكثر راحة',
        'يعيد التركيز والطاقة الهادئة والتوازن النفسي',
      ],
    },
  },

  footer: {
    brandStart: 'هيد سبا',
    brandAccent: 'باي مروة',
    thanks: 'شكراً لزيارتك ملاذنا. نتطلع لاستقبالك في جلسة هادئة لاستعادة صحة فروة رأسك وصفائك.',
    explore: 'تصفحي',
    contact: 'تواصلي معنا',
    whatsapp: 'راسلينا على واتساب',
    whatsappMessage: 'مرحباً هيد سبا باي مروة، أود حجز جلسة.',
    location: 'القاهرة الجديدة، التجمع الخامس — جناح خاص',
    hoursPrimary: 'الثلاثاء – الأحد: 10 صباحاً – 9 مساءً',
    hoursSecondary: 'الاثنين: بموعد مسبق فقط',
    rights: 'هيد سبا باي مروة. جميع الحقوق محفوظة.',
    tagline: 'سبا الرأس الياباني والعناية الشاملة بفروة الرأس',
  },
};

export const TRANSLATIONS: Record<Lang, Dictionary> = { en, ar };
