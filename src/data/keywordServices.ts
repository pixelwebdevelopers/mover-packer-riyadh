import type { ServiceDetail } from "./pagesContent";

interface KeywordServiceSeed {
  slug: string;
  titleEn: string;
  titleAr: string;
  metaTitleEn: string;
  metaTitleAr: string;
  metaDescEn: string;
  metaDescAr: string;
  keywordsEn: string;
  keywordsAr: string;
  badgeEn: string;
  badgeAr: string;
  subtitleEn: string;
  subtitleAr: string;
  image: string;
  overviewEn: string[];
  overviewAr: string[];
  priceNoteEn: string;
  priceNoteAr: string;
}

const buildKeywordService = (s: KeywordServiceSeed): ServiceDetail => ({
  slug: s.slug,
  metaTitle: { en: s.metaTitleEn, ar: s.metaTitleAr },
  metaDescription: { en: s.metaDescEn, ar: s.metaDescAr },
  metaKeywords: { en: s.keywordsEn, ar: s.keywordsAr },
  heroBadge: { en: s.badgeEn, ar: s.badgeAr },
  heroTitle: { en: s.titleEn, ar: s.titleAr },
  heroSubtitle: { en: s.subtitleEn, ar: s.subtitleAr },
  image: s.image,
  overviewHeading: {
    en: `Why Choose Movers Packer Riyadh for ${s.titleEn}`,
    ar: `لماذا تختار Movers Packer Riyadh لخدمة ${s.titleAr}`,
  },
  overviewText: { en: s.overviewEn, ar: s.overviewAr },
  featuresHeading: {
    en: "What Is Included in This Service",
    ar: "ماذا تشمل هذه الخدمة المتكاملة؟",
  },
  features: [
    {
      title: { en: "3-Layer Protective Packing", ar: "تغليف ثلاثي مضاد للصدمات" },
      desc: {
        en: "Heavy-duty bubble wrap, stretch film, and reinforced 3-ply cartons for fragile glassware, screens, and furniture.",
        ar: "بابلز هوائي عالي الكثافة، رولات سترتش حراري، وكراتين مقواة لحماية الزجاج والأجهزة والشاشات.",
      },
    },
    {
      title: { en: "Master Carpenters & Technicians", ar: "نجارون وفنيون محترفون" },
      desc: {
        en: "Precision dismantling and reassembly for IKEA, Italian, and custom wardrobes, kitchens, and curtains.",
        ar: "فك وتركيب دقيق لغرف نوم ايكيا والغرف الإيطالية والمطابخ مع وزن الأبواب والمفصلات.",
      },
    },
    {
      title: { en: "Closed Weatherproof Dyna Trucks", ar: "دينا نقل عفش مقفلة ومبطنة" },
      desc: {
        en: "Dust-sealed, heat-insulated enclosed Dyna trucks with carpeted floors and ratchet straps.",
        ar: "سيارات دينا صندوق مقفل ومعزولة عن الغبار والحرارة مع بطانيات وأحزمة تثبيت.",
      },
    },
    {
      title: { en: "All 20 Districts & 16 Governorates", ar: "تغطية 20 حياً و16 محافظة" },
      desc: {
        en: "Fast 25-minute arrival in Al Olaya, Al Malaz, Al Narjis, KAFD, Al Yasmin, and Riyadh Province governorates.",
        ar: "وصول خلال 25 دقيقة في العليا، الملز، النرجس، كافد، الياسمين، وجميع محافظات الرياض.",
      },
    },
  ],
  workflowHeading: {
    en: "4-Step Execution Standard",
    ar: "بروتوكول التنفيذ في 4 خطوات",
  },
  workflow: [
    {
      step: "01",
      title: { en: "WhatsApp Survey & Fixed Quote", ar: "المعاينة والتسعير الثابت" },
      desc: {
        en: "Send photos or room details to +966 53 047 4908 for a binding flat rate.",
        ar: "أرسل تفاصيل الأثاث عبر واتساب على +966 53 047 4908 للحصول على سعر نهائي.",
      },
    },
    {
      step: "02",
      title: { en: "Dismantling & Labeling", ar: "الفك الدقيق والترقيم" },
      desc: {
        en: "Carpenters dismantle furniture while packers wrap and label every carton by room.",
        ar: "فك الغرف والمطابخ وترقيم كل كرتونة حسب الغرفة لسهولة الترتيب.",
      },
    },
    {
      step: "03",
      title: { en: "Enclosed Dyna Transit", ar: "التحميل والنقل الآمن" },
      desc: {
        en: "Systematic loading inside padded closed Dyna trucks with strap locking.",
        ar: "رص هندسي داخل دينا مقفلة وتثبيت محكم بالأحزمة طوال الطريق.",
      },
    },
    {
      step: "04",
      title: { en: "Reassembly & Handover", ar: "إعادة التركيب والتسليم" },
      desc: {
        en: "Full reassembly, alignment, and cleanup before final handover.",
        ar: "إعادة تركيب الغرف والمكيفات وضبط الميزان وتسليم الموقع نظيفاً.",
      },
    },
  ],
  benefitsHeading: {
    en: "Key Advantages",
    ar: "مميزات الخدمة مع نقل عفش رياض",
  },
  benefits: {
    en: [
      "Zero hidden fees — fixed upfront pricing before dispatch",
      "100% zero-damage guarantee on furniture and appliances",
      "24/7 availability including Fridays and public holidays",
      "Dedicated Split AC removal and reinstallation available",
    ],
    ar: [
      "أسعار ثابتة وواضحة بدون أي رسوم خفية",
      "ضمان سلامة 100% ضد الخدش والكسر",
      "متاحون 24 ساعة طوال أيام الأسبوع والعطلات",
      "إمكانية إضافة فك وتركيب مكيفات سبليت مع حبس الفريون",
    ],
  },
  faqsHeading: {
    en: "Frequently Asked Questions",
    ar: "الأسئلة الشائعة",
  },
  faqs: [
    {
      q: {
        en: `How fast can I book ${s.titleEn} with Movers Packer Riyadh?`,
        ar: `كم يستغرق حجز خدمة ${s.titleAr}؟`,
      },
      a: {
        en: "Same-day dispatch is available 24/7. Call +966 53 047 4908 and our crew can arrive within 25 minutes inside Riyadh.",
        ar: "نوفر استجابة فورية في نفس اليوم خلال 25 دقيقة داخل أحياء الرياض. اتصل على +966 53 047 4908.",
      },
    },
    {
      q: {
        en: "Are packing boxes, bubble wrap, and carpentry included?",
        ar: "هل تشمل الخدمة مواد التغليف والنجارين؟",
      },
      a: {
        en: "Yes, we provide 3-layer bubble wrap, cartons, stretch film, and certified carpenters in every full-service package.",
        ar: "نعم، تشمل باقاتنا الكاملة البابلز والكراتين والسترتش الحراري مع نجارين محترفين.",
      },
    },
  ],
  pricingNote: { en: s.priceNoteEn, ar: s.priceNoteAr },
});

export const KEYWORD_SERVICES: Record<string, ServiceDetail> = {
  "house-shifting-riyadh": buildKeywordService({
    slug: "house-shifting-riyadh",
    titleEn: "House Shifting in Riyadh",
    titleAr: "نقل عفش منازل وشقق بالرياض",
    metaTitleEn: "House Shifting in Riyadh | Movers Packer Riyadh (24/7)",
    metaTitleAr: "نقل عفش رياض للمنازل والشقق | فك وتركيب وتغليف شامل",
    metaDescEn:
      "Affordable, damage-free house shifting in Riyadh for studios, apartments, and family homes. Master carpenters, bubble packing & closed Dyna trucks. Call +966 53 047 4908.",
    metaDescAr:
      "خدمة نقل عفش رياض للمنازل والشقق بأعلى جودة. فك وتركيب غرف النوم والمطابخ، تغليف ثلاثي، ودينا مقفلة. اتصل الآن: +966 53 047 4908.",
    keywordsEn:
      "house shifting in riyadh, movers and packers in riyadh, apartment shifting riyadh, home movers riyadh",
    keywordsAr: "نقل عفش رياض, نقل عفش منازل بالرياض, نقل شقق بالرياض, دينا نقل عفش",
    badgeEn: "Trusted House Shifting in Riyadh",
    badgeAr: "نقل عفش رياض للمنازل والشقق",
    subtitleEn:
      "Complete apartment and family house shifting across Al Olaya, Al Malaz, Al Narjis, Al Yasmin, and all 20 Riyadh districts.",
    subtitleAr:
      "نقل آمن وسريع للشقق والمنازل في العليا والملز والنرجس والياسمين وكافة أحياء الرياض مع الفك والتركيب.",
    image: "/images/service-residential.jpg",
    overviewEn: [
      "Moving your home in Riyadh requires careful planning, reliable timelines, and a crew that treats every family belonging with respect. Movers Packer Riyadh specializes in turnkey house shifting in Riyadh for studios, 2-bedroom, 3-bedroom, and duplex apartments.",
      "Whether you are moving within Al Olaya, Al Malaz, Al Narjis, or across town, we bring clean closed Dyna trucks, reinforced cartons, and experienced carpenters so you settle into your new home the very same day.",
    ],
    overviewAr: [
      "يتطلب نقل عفش المنازل في الرياض تخطيطاً دقيقاً وفريقاً أميناً يحافظ على كل قطعة أثاث. تقدم شركة Movers Packer Riyadh خدمة نقل عفش رياض المتكاملة للشقق والاستوديوهات والدبلكسات.",
      "سواء كنت تنتقل داخل حي العليا أو الملز أو النرجس أو إلى أي حي آخر، نوفر سيارات دينا مقفلة ونظيفة مع كراتين مقواة ونجارين محترفين لتسليم منزلك جاهزاً في نفس اليوم.",
    ],
    priceNoteEn:
      "House shifting in Riyadh starts from 300–450 SAR for studios and 450–850 SAR for 2–3 bedroom apartments. Call +966 53 047 4908.",
    priceNoteAr:
      "تبدأ أسعار نقل عفش المنازل بالرياض من 300-450 ريال للاستوديو و450-850 ريال للشقق. اتصل على +966 53 047 4908.",
  }),

  "villa-movers-riyadh": buildKeywordService({
    slug: "villa-movers-riyadh",
    titleEn: "Villa Movers and Packers Riyadh",
    titleAr: "نقل عفش فلل بالرياض (خدمة VIP)",
    metaTitleEn: "Villa Movers and Packers Riyadh | Luxury & Compound Moving",
    metaTitleAr: "نقل عفش فلل بالرياض | نقل عفش رياض للفلل والقصور مع الضمان",
    metaDescEn:
      "White-glove villa movers and packers in Riyadh. Multi-truck Dyna fleet, marble & chandelier crating, master carpenters, and full insurance. Call +966 53 047 4908.",
    metaDescAr:
      "أفضل خدمة نقل عفش فلل بالرياض. أسطول دينا جامبو مقفلة، تغليف خاص للرخام والنجف والتحف، ونجارون محترفون في النرجس والياسمين والملقا. اتصل: +966 53 047 4908.",
    keywordsEn:
      "villa movers and packers riyadh, luxury villa moving riyadh, movers and packers in riyadh, compound movers riyadh",
    keywordsAr: "نقل عفش فلل بالرياض, نقل عفش رياض, نقل اثاث قصور بالرياض, تغليف اثاث فلل",
    badgeEn: "White-Glove Villa Relocation",
    badgeAr: "نقل عفش الفلل والقصور بالرياض",
    subtitleEn:
      "Tailored multi-truck villa moving teams for Al Narjis, Al Yasmin, Diriyah, Al Hamra, and gated Riyadh compounds.",
    subtitleAr:
      "فرق متخصصة وأسطول دينا جامبو لنقل الفلل الكبيرة والمجالس والرخام في النرجس والياسمين والدرعية والحمراء.",
    image: "/images/service-residential.jpg",
    overviewEn: [
      "Large villas and residential compounds demand specialized logistics, heavy-lifting equipment, and a dedicated project supervisor. Our villa movers and packers Riyadh division deploys 6+ trained movers, 2+ master carpenters, and 6-meter Jumbo Dyna trucks.",
      "We protect marble flooring, staircases, majlis sofas, dining tables, chandeliers, and outdoor patio furniture with custom foam, corner guards, and wooden crating.",
    ],
    overviewAr: [
      "تحتاج الفلل الكبيرة والمجمعات السكنية إلى تنظيم عالٍ ومعدات رفع ثقيلة ومشرف ميداني. يوفر قسم نقل عفش فلل بالرياض طاقماً من +6 عمال ونجارين محترفين مع شاحنات دينا جامبو 6 متر.",
      "نحمي الأرضيات الرخامية والباركيه والسلالم والمجالس والنجف بلفائف حماية خاصة وصناديق مبطنة لضمان نقل خالٍ من أي خدش.",
    ],
    priceNoteEn:
      "Full villa moving packages in Riyadh start from 1,500–2,800+ SAR depending on room count and packing scope. Call +966 53 047 4908.",
    priceNoteAr:
      "تبدأ باقات نقل عفش الفلل بالرياض من 1,500 إلى 2,800+ ريال حسب عدد الغرف ومستوى التغليف. اتصل على +966 53 047 4908.",
  }),

  "office-relocation-riyadh": buildKeywordService({
    slug: "office-relocation-riyadh",
    titleEn: "Office Relocation Services Riyadh",
    titleAr: "نقل مكاتب وشركات بالرياض",
    metaTitleEn: "Office Relocation Services Riyadh | KAFD & Olaya Corporate Movers",
    metaTitleAr: "نقل مكاتب وشركات بالرياض | نقل عفش رياض للمقرات التجارية",
    metaDescEn:
      "Zero-downtime office relocation services in Riyadh. Corporate moving in KAFD, Al Olaya & Al Malaz with IT crating, modular desk assembly, and weekend execution. Call +966 53 047 4908.",
    metaDescAr:
      "خدمات نقل مكاتب وشركات بالرياض بدون تعطيل العمل. نقل السيرفرات والأرشيف وطاولات الاجتماعات في العليا وكافد والملز. اتصل: +966 53 047 4908.",
    keywordsEn:
      "office relocation services riyadh, corporate movers riyadh, commercial moving kafd olaya, office shifting riyadh",
    keywordsAr: "نقل مكاتب بالرياض, نقل شركات بالرياض, نقل عفش رياض, نقل مكاتب العليا كافد",
    badgeEn: "Corporate & Commercial Relocation",
    badgeAr: "نقل الشركات والمكاتب بالرياض",
    subtitleEn:
      "Weekend and after-hours commercial moving across KAFD, Al Olaya, Al Murabba, and Riyadh business hubs.",
    subtitleAr:
      "تنفيذ ليلي وفي عطلة نهاية الأسبوع لنقل المقرات الإدارية والشركات في كافد والعليا والمربع بأعلى سرعة ودقة.",
    image: "/images/service-commercial.jpg",
    overviewEn: [
      "Relocating an office in Riyadh requires precision scheduling so your team never loses a workday. Movers Packer Riyadh delivers end-to-end office relocation services in Riyadh for startups, corporate headquarters, clinics, and retail offices.",
      "We label every workstation, crate monitors and servers in anti-static bubble wrap, dismantle conference tables, and reassemble everything according to your new floor plan.",
    ],
    overviewAr: [
      "نقل مقر الشركة يتطلب دقة في المواعيد حتى لا يتأثر سير العمل. تقدم Movers Packer Riyadh خدمات نقل مكاتب وشركات بالرياض للمؤسسات والعيادات والمكاتب الإدارية.",
      "نقوم بترقيم محطات العمل والأرشيف وتغليف الشاشات والسيرفرات بمواد عازلة للصدمات وإعادة تركيب المكاتب وفق المخطط الجديد.",
    ],
    priceNoteEn:
      "Corporate office relocation quotes are tailored by desk count and IT volume. Request an on-site or WhatsApp survey at +966 53 047 4908.",
    priceNoteAr:
      "تُحدد أسعار نقل المكاتب حسب عدد المكاتب والأجهزة. اطلب معاينة مجانية عبر واتساب على +966 53 047 4908.",
  }),

  "furniture-moving-packing-riyadh": buildKeywordService({
    slug: "furniture-moving-packing-riyadh",
    titleEn: "Furniture Moving and Packing Riyadh",
    titleAr: "نقل وتغليف الأثاث بالرياض",
    metaTitleEn: "Furniture Moving and Packing Riyadh | 3-Layer Wrap & Carpentry",
    metaTitleAr: "نقل وتغليف الأثاث بالرياض | نقل عفش رياض مع فك وتركيب",
    metaDescEn:
      "Specialized furniture moving and packing in Riyadh. 3-layer bubble wrap, reinforced cartons, IKEA & Italian carpentry, and closed Dyna transport. Call +966 53 047 4908.",
    metaDescAr:
      "خدمة نقل وتغليف الأثاث بالرياض باحترافية عالية. تغليف فقاعي وكرتوني ثلاثي الطبقات مع نجارين لفك وتركيب ايكيا والمطابخ. اتصل: +966 53 047 4908.",
    keywordsEn:
      "furniture moving and packing riyadh, furniture packing riyadh, ikea furniture assembly riyadh, movers and packers in riyadh",
    keywordsAr: "نقل وتغليف الاثاث بالرياض, نقل عفش رياض, تغليف اثاث بالرياض, فك وتركيب ايكيا",
    badgeEn: "3-Layer Packing & Master Carpentry",
    badgeAr: "تغليف احترافي وفك وتركيب الأثاث",
    subtitleEn:
      "Export-grade bubble wrap, corrugated cartons, stretch film, and expert carpentry for every piece of furniture.",
    subtitleAr:
      "تغليف ثلاثي الطبقات بالبابلز والكرتون المقوى والسترتش مع نجارين محترفين لجميع أنواع الأثاث المودرن والكلاسيك.",
    image: "/images/service-packing.jpg",
    overviewEn: [
      "Scratches and broken corners happen when furniture is moved unwrapped. Our furniture moving and packing Riyadh service combines high-density bubble wrap, foam edge protectors, heavy-duty stretch film, and 3-ply moving cartons.",
      "Our master carpenters carefully bag all screws and hardware, dismantle wardrobes, beds, and kitchens, and re-level every door and drawer upon arrival.",
    ],
    overviewAr: [
      "تحدث الخدوش عند نقل الأثاث دون تغليف محكم. تجمع خدمة نقل وتغليف الأثاث بالرياض لدينا بين البابلز عالي الكثافة، واقيات الزوايا، السترتش الحراري، والكراتين المقواة.",
      "يحفظ النجارون كافة المسامير والمفصلات في أكياس مرقمة ويعيدون تركيب الدواليب والأسرة والمطابخ ووزنها بدقة تامة.",
    ],
    priceNoteEn:
      "Custom packing + moving bundles are priced transparently based on volume. Call +966 53 047 4908 for a 5-minute quote.",
    priceNoteAr:
      "تتوفر باقات تغليف ونقل متكاملة بأسعار تنافسية. اتصل على +966 53 047 4908 للحصول على تسعيرة خلال 5 دقائق.",
  }),
};
