/**
 * ============================================================
 *  ملف بيانات فندق ميلانو بلازا — مأرب (نسخة تجريبية Demo)
 * ============================================================
 *  مصادر البيانات الموثقة (راجع RESEARCH_NOTES_AR.md في جذر المشروع):
 *  - الاسم والعنوان على طريق صنعاء–مأرب / حارة الأمن السياسي:
 *    خرائط OpenStreetMap (عقدة 5429457521) — «فندق ميلانو بلازا».
 *  - الهاتف +967 6 305 494 والتقييم 3.4 ورمز بلس F88G+VC:
 *    دليل خرائط عام (MapsUs ناقلاً عن خرائط جوجل) — مصدر واحد،
 *    يحتاج تأكيداً من إدارة الفندق قبل النشر الرسمي.
 *  - الصور: مولّدة توضيحية للعرض وليست صوراً حقيقية للفندق.
 *  - فئات الغرف والمواصفات والخدمات: نموذجية للعرض بانتظار
 *    اعتماد إدارة الفندق (لا أسعار منشورة — «السعر عند الاستفسار»).
 *  - تعارض يحتاج حسماً مع الفندق: ورد في موقع جمعية خيرية أن
 *    عنوانها «المجمع جوار فندق ميلانو جوار جامع الرحمن»، بينما
 *    تضع الخرائط الفندق على طريق صنعاء. العنوان المعروض حالياً
 *    كما في الخرائط؛ يُحدَّث بعد تأكيد الإدارة.
 *
 *  whatsappNumber: رقم واتساب الاستفسار العام الظاهر في الأزرار.
 *  أرقام الواتساب (الاستفسار والحجز/النموذج): رقم جوال مدير
 *  الموقع ‎+967 739 208 217‎ بتعليمات مالك الموقع (2026-12-28)
 *  لاستلام طلبات النموذج من الموقع. رقم اتصال الفندق الأرضي
 *  باقٍ في أزرار الاتصال. كل الأرقام تحتاج اعتماد إدارة
 *  الفندق قبل الإطلاق الرسمي.
 * ============================================================
 */

export const hotel = {
  nameAr: 'فندق ميلانو بلازا',
  nameEn: 'Milano Plaza Hotel',
  shortName: 'ميلانو بلازا',
  monogram: 'M',
  city: 'مأرب',
  address: 'اليمن – مأرب – طريق صنعاء خولان – حارة الأمن السياسي',
  addressShort: 'طريق صنعاء – حارة الأمن السياسي',
  plusCode: 'F88G+VC',
  hours: 'للاستفسار والحجز — اتصل بنا مباشرة',
  phoneDisplay: '+967 6 305 494',
  phoneIntl: '+9676305494',
  phoneHref: 'tel:+9676305494',
  whatsappNumber: '967739208217',
  bookingWhatsappNumber: '967739208217',
  rating: 3.4,
  reviewCount: 0,
  mapQuery: 'Milan Plaza Hotel, Marib, Yemen',
  seoDescription:
    'فندق ميلانو بلازا في مأرب، اليمن — على طريق صنعاء بحارة الأمن السياسي. حجز واستفسار مباشر عبر الهاتف وواتساب، والأسعار عند الاستفسار.',
  heroImage: '/images/hero-hotel-dusk.webp',
  heroEyebrow: 'فندق في قلب مأرب',
  heroTitleLine1: 'إقامة هادئة',
  heroTitleAccent: 'مأرب',
  heroSubtitle:
    'فندق ميلانو بلازا على طريق صنعاء في مأرب — قاعدة عملية للمسافر والعائلة، مع حجز واستفسار مباشر من الاستقبال دون وسطاء.',
  lobbyImage: '/images/lobby-reception.webp',
  lobbyImageAlt: 'صورة توضيحية لردهة واستقبال فندق — ليست الصورة الحقيقية للفندق',
  mapStaticImage: '/images/map-static.webp',
  mapStaticAlt: 'خريطة موقع الفندق',
  locationHeading: 'على طريق صنعاء في مأرب',
  footerBlurb: 'فندق ميلانو بلازا — إقامة عملية في مأرب على طريق صنعاء، مع حجز واستفسار مباشر من الاستقبال.',
  hoursHighlight: {
    value: 'مباشر',
    title: 'تواصل مع الاستقبال',
    text: 'للحجز والاستفسار اتصل بنا أو راسلنا عبر واتساب — نرد عليك بالسعر والتوفر مباشرة.',
  },
  roomsFootnote:
    'تنبيه: الصور المعروضة توضيحية مولّدة للعرض وليست صور غرف الفندق الحقيقية، وفئات الغرف ومواصفاتها نموذجية بانتظار اعتماد إدارة الفندق وتزويدنا بالصور والأسعار الرسمية.',
  demoNote: 'نسخة تجريبية (Demo) — تُحدَّث البيانات والصور بعد اعتماد إدارة الفندق.',
  demoRibbonText: 'نسخة تجريبية للعرض — Demo: قد تتضمن بعض التفاصيل معلومات غير دقيقة جُمعت من مصادر عامة على الإنترنت وتحتاج اعتماد الفندق',
  // تحذير الدقة يظهر في التذييل طالما showDemoWarning = true. اجعلها false فقط عند الإطلاق الرسمي بعد اعتماد الفندق كل البيانات والصور.
  showDemoWarning: true,
  accuracyWarning:
    'تنبيه — نسخة تجريبية للعرض (Demo): جُمعت التفاصيل آلياً من مصادر عامة على الإنترنت (خرائط وأدلة عامة) وقد تتضمن معلومات غير دقيقة أو قديمة (رقم الهاتف، التقييم، العنوان)؛ كما أن الصور المعروضة توضيحية وليست صوراً حقيقية للفندق. لا تُعتمد أي معلومة رسمياً إلا بعد مراجعة إدارة الفندق وتأكيدها.',
} as const;

export const mapsPlaceUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.mapQuery)}`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(hotel.mapQuery)}&hl=ar&z=16&output=embed`;

export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(hotel.mapQuery)}`;

export function waLink(message: string) {
  return `https://wa.me/${hotel.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Booking form submissions go to the dedicated booking WhatsApp number. */
export function bookingWaLink(message: string) {
  return `https://wa.me/${hotel.bookingWhatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWaMessage = `مرحباً ${hotel.nameAr} 👋\nأرغب بالاستفسار عن الحجز والإقامة.\nتاريخ الوصول: \nعدد الليالي: \nعدد الضيوف: \nشكراً لكم.`;

export const navLinks = [
  { href: '#home', label: 'الرئيسية' },
  { href: '#amenities', label: 'الخدمات' },
  { href: '#rooms', label: 'الغرف والأجنحة' },
  { href: '#reviews', label: 'آراء النزلاء' },
  { href: '#booking', label: 'احجز الآن' },
  { href: '#location', label: 'الموقع' },
  { href: '#contact', label: 'تواصل معنا' },
];

export const heroHighlights = [
  { label: 'موقع على طريق صنعاء' },
  { label: 'حجز مباشر عبر الهاتف وواتساب' },
  { label: 'تقييم زوار 3.4 على خرائط جوجل' },
];

export const statsStrip = [
  { value: '3.4', label: 'تقييم النزلاء على خرائط جوجل' },
  { value: 'مأرب', label: 'طريق صنعاء – حارة الأمن السياسي' },
  { value: 'مباشر', label: 'حجز واستفسار بلا وسطاء' },
];

export type AmenityIcon =
  | 'clock'
  | 'family'
  | 'service'
  | 'power'
  | 'wifi'
  | 'breakfast'
  | 'parking'
  | 'pool'
  | 'gym'
  | 'restaurant'
  | 'beach'
  | 'ac'
  | 'tv'
  | 'check';

/**
 * خدمات الفندق. icon قيم مسموحة (تظهر أيقونة Lucide مقابلة):
 * clock=ساعة، family=عائلة، service=خدمة غرف، power=كهرباء، wifi=واي فاي،
 * breakfast=فطور، parking=موقف، pool=مسبح، gym=نادي، restaurant=مطعم،
 * beach=شاطئ، ac=تكييف، tv=تلفاز، check=عام
 * ملاحظة: الخدمات التالية وصف عام للعرض — تُعتمد النهائية من إدارة الفندق.
 */
export type Amenity = {
  title: string;
  description: string;
  icon: AmenityIcon;
};

export const amenities: Amenity[] = [
  {
    title: 'استقبال وحجز مباشر',
    description: 'تواصل مباشر مع الاستقبال للاستفسار والحجز عبر الهاتف وواتساب — بلا وسطاء ولا رسوم منصات.',
    icon: 'clock',
  },
  {
    title: 'موقع على طريق صنعاء',
    description: 'على خط صنعاء–مأرب بحارة الأمن السياسي، في متناول الحركة الرئيسية داخل المدينة (يُؤكَّد العنوان الدقيق من الإدارة).',
    icon: 'check',
  },
  {
    title: 'إقامة للمسافرين والعائلات',
    description: 'فئات إقامة لضيوف العمل والزيارات العائلية — تُعتمد الأنواع والمواصفات النهائية من إدارة الفندق.',
    icon: 'family',
  },
  {
    title: 'أسعار عند الاستفسار',
    description: 'تُحدَّد الأسعار حسب الموسم والإشغال؛ اطلب السعر الدقيق مباشرة من الاستقبال قبل الحجز.',
    icon: 'service',
  },
];

export type Room = {
  id: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  capacity: string;
  bed: string;
  size: string;
  specs: string[];
  /** اختياري: سعر/ليلة مع العملة، مثال: '45,000 ريال / الليلة'. إذا حُذف يظهر «السعر عند الاستفسار». */
  price?: string;
  featured?: boolean;
};

/** بطاقات نموذجية للعرض: لا توجد أسعار أو مواصفات موثقة منشورة لهذا الفندق بعد — تُستبدل ببيانات الإدارة. */
export const rooms: Room[] = [
  {
    id: 'single',
    name: 'غرفة مفردة',
    tagline: 'خيار عملي لإقامة فردية قصيرة — مواصفات نموذجية للعرض بانتظار اعتماد الفندق.',
    image: '/images/room-single.webp',
    imageAlt: 'صورة توضيحية لغرفة مفردة — ليست صورة حقيقية لغرف الفندق',
    capacity: 'شخص واحد',
    bed: 'سرير مريح',
    size: 'تؤكَّد عند الحجز',
    specs: ['تكييف هواء', 'حمام خاص', 'تلفاز'],
  },
  {
    id: 'double',
    name: 'غرفة مزدوجة',
    tagline: 'لشخصين أو رفيقي سفر — مواصفات نموذجية للعرض بانتظار اعتماد الفندق.',
    image: '/images/room-double.webp',
    imageAlt: 'صورة توضيحية لغرفة مزدوجة — ليست صورة حقيقية لغرف الفندق',
    capacity: 'شخصان',
    bed: 'سرير مزدوج كبير',
    size: 'تؤكَّد عند الحجز',
    specs: ['تكييف هواء', 'حمام خاص', 'تلفاز'],
  },
  {
    id: 'family',
    name: 'جناح عائلي',
    tagline: 'مساحة أوسع لاستقبال العائلة — مواصفات نموذجية للعرض بانتظار اعتماد الفندق.',
    image: '/images/room-family-suite.webp',
    imageAlt: 'صورة توضيحية لجناح عائلي — ليست صورة حقيقية لغرف الفندق',
    capacity: 'العائلة',
    bed: 'أسرّة متعددة',
    size: 'تؤكَّد عند الحجز',
    specs: ['منطقة جلوس', 'تكييف هواء', 'حمام خاص', 'تلفاز'],
  },
];

export function roomInquiryMessage(roomName: string) {
  return `مرحباً ${hotel.nameAr} 👋\nأرغب بالاستفسار عن سعر ${roomName} وحجزها.\nتاريخ الوصول: \nعدد الليالي: \nعدد الضيوف: \nشكراً لكم.`;
}

/**
 * نصوص مراجعات حقيقية نُقلت بترجمة حرفية من مراجعات الزوار على
 * ملف الفندق في خرائط جوجل عبر دليل MapsUs (2019–2020).
 * لم تتوفر درجة كل مراجعة على حدة؛ لذا stars = 0 ويُخفى عرض النجوم.
 */
export const reviews: Array<{ name: string; context: string; stars: number; text: string }> = [
  { name: 'Mohammed Alyaan', context: 'مراجعة على خرائط جوجل · 2019', stars: 0, text: '«جيد.»' },
  { name: 'Mohammed Ajami', context: 'مراجعة على خرائط جوجل · 2019', stars: 0, text: '«فندق جيد.»' },
  { name: 'المعتصم مقبل علوي', context: 'مراجعة على خرائط جوجل · 2020', stars: 0, text: '«مكان جميل ورائع ونظيف.»' },
];

export type BookingFields = {
  name: string;
  phone: string;
  room: string;
  arrival: string;
  nights: string;
  guests: string;
  notes: string;
};

export function bookingRequestMessage(fields: BookingFields) {
  const lines = [
    `مرحباً ${hotel.nameAr} 👋`,
    'أرغب بطلب حجز عبر الموقع:',
    `الاسم: ${fields.name.trim()}`,
  ];
  if (fields.phone.trim()) lines.push(`رقم التواصل: ${fields.phone.trim()}`);
  lines.push(`نوع الغرفة: ${fields.room}`);
  lines.push(`تاريخ الوصول: ${fields.arrival}`);
  lines.push(`عدد الليالي: ${fields.nights}`);
  lines.push(`عدد الضيوف: ${fields.guests}`);
  if (fields.notes.trim()) lines.push(`ملاحظات: ${fields.notes.trim()}`);
  lines.push('شكراً لكم.');
  return lines.join('\n');
}

export const whyPoints = [
  {
    title: 'موقع واضح على طريق صنعاء',
    text: 'يقع الفندق على طريق صنعاء–مأرب في حارة الأمن السياسي، ويمكن الوصول إليه مباشرة عبر خرائط جوجل (رمز بلس F88G+VC).',
  },
  {
    title: 'اسم معروف لدى زوار مأرب',
    text: 'يُعدّ من الأسماء المعروفة في المدينة؛ وصفه أحد الزوار عام 2021 بأنه من أقدم فنادق محافظة مأرب، ويحمل تقييماً إجمالياً قدره 3.4 من 5 على خرائط جوجل.',
  },
  {
    title: 'حجز مباشر بلا وسطاء',
    text: 'تتحدث مباشرة مع الفندق عبر واتساب أو الاتصال، فتحصل على إجابة واضحة وسعر مباشر دون رسوم منصات.',
  },
];

export const faq = [
  {
    q: 'كيف أحجز غرفتي؟',
    a: 'اضغط زر الحجز عبر واتساب أو زر الاستفسار في بطاقة الغرفة، وسيُفتح واتساب برسالة جاهزة. أرسل التواريخ وعدد الضيوف ليصلك الرد من الاستقبال.',
  },
  {
    q: 'ما هي أوقات الاستقبال والحضور؟',
    a: 'للتأكد من مواعيد الاستقبال والحضور في يوم الوصول، تواصل معنا هاتفياً أو عبر واتساب قبل الحجز وسنؤكد لك التفاصيل مباشرة.',
  },
  {
    q: 'أين يقع الفندق بالضبط؟',
    a: 'على طريق صنعاء–مأرب، حارة الأمن السياسي (رمز بلس F88G+VC). افتح الموقع على خرائط جوجل للاتجاهات الدقيقة، أو كلّمنا وسندلك على أقرب نقطة وصول.',
  },
  {
    q: 'لماذا يظهر السعر عند الاستفسار؟',
    a: 'لأن الأسعار تتغير حسب الموسم والإشغال. تواصل مع الاستقبال لمعرفة سعر غرفتك وتوفرها في تاريخ وصولك.',
  },
];
