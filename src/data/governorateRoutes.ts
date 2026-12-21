import type { RouteDetail } from "./routesData";

interface GovSeed {
  slug: string;
  destEn: string;
  destAr: string;
  distance: string;
  transitEn: string;
  transitAr: string;
  priceRange: string;
  highwayEn: string;
  highwayAr: string;
  localNoteEn: string;
  localNoteAr: string;
}

const buildGovernorateRoute = (g: GovSeed): RouteDetail => ({
  slug: g.slug,
  name: {
    en: `Riyadh to ${g.destEn} Movers`,
    ar: `نقل عفش من الرياض إلى ${g.destAr}`,
  },
  origin: { en: "Riyadh", ar: "الرياض" },
  destination: { en: `${g.destEn} Governorate`, ar: `محافظة ${g.destAr}` },
  distance: g.distance,
  transitTime: g.transitEn,
  priceRange: g.priceRange,
  metaTitle: {
    en: `Riyadh to ${g.destEn} Movers (${g.priceRange}) | Movers Packer Riyadh`,
    ar: `نقل عفش من الرياض إلى ${g.destAr} (${g.priceRange}) | نقل عفش رياض`,
  },
  metaDescription: {
    en: `Direct enclosed Dyna moving from Riyadh to ${g.destEn} (${g.distance}, ${g.transitEn}) starting ${g.priceRange}. 3-layer packing, master carpenters & zero-damage guarantee. Call +966 53 047 4908.`,
    ar: `دينا نقل عفش من الرياض إلى ${g.destAr} (${g.distance}) بأسعار تبدأ من ${g.priceRange}. تغليف ثلاثي، فك وتركيب غرف نوم ومطابخ، وضمان سلامة 100%. اتصل: +966 53 047 4908.`,
  },
  heroSubtitle: {
    en: `Direct door-to-door enclosed Dyna service between Riyadh and ${g.destEn} via ${g.highwayEn} with fixed upfront pricing (${g.priceRange}).`,
    ar: `خدمة نقل عفش رياض مباشرة من الباب للباب بين الرياض ومحافظة ${g.destAr} عبر ${g.highwayAr} بأسعار ثابتة (${g.priceRange}).`,
  },
  overview: {
    en: [
      `Movers Packer Riyadh operates dedicated closed Dyna trucks between Riyadh and ${g.destEn} Governorate (${g.distance}), delivering same-day house shifting, villa relocation, and office moving.`,
      `${g.localNoteEn} Every trip includes 3-layer bubble wrap, carpeted truck floors, ratchet strap securing, and master carpenters for dismantling and reassembly.`,
    ],
    ar: [
      `توفر شركة Movers Packer Riyadh رحلات يومية بسيارات دينا مقفلة بين مدينة الرياض ومحافظة ${g.destAr} (${g.distance}) لنقل أثاث المنازل والفلل والمكاتب في نفس اليوم.`,
      `${g.localNoteAr} تشمل كل رحلة تغليفاً ثلاثياً بالبابلز والكرتون، تثبيتاً محكماً بالأحزمة، ونجارين محترفين للفك وإعادة التركيب.`,
    ],
  },
  fleetUsed: {
    en: "4.5m & 6.0m Enclosed Heat-Insulated Dyna Trucks",
    ar: "دينا نقل عفش مقفلة ومعزولة (4.5م و6م جامبو)",
  },
  reverseRoute: {
    name: {
      en: `${g.destEn} to Riyadh`,
      ar: `من ${g.destAr} إلى الرياض`,
    },
    headline: {
      en: `Return Trips: ${g.destEn} to Riyadh Daily`,
      ar: `رحلات العودة: نقل عفش من ${g.destAr} إلى الرياض يومياً`,
    },
    description: {
      en: `Moving from ${g.destEn} back into Riyadh? Book our scheduled return enclosed Dyna trucks for fast pickup and discounted flat rates.`,
      ar: `هل تنتقل من ${g.destAr} إلى الرياض؟ احجز رحلات العودة اليومية بسياراتنا المقفلة بأسعار مخفضة ومواعيد مرنة.`,
    },
    departureSchedule: {
      en: "Daily departures — morning & afternoon slots",
      ar: "انطلاق يومي — مواعيد صباحية ومسائية",
    },
    discountNotice: {
      en: "Up to 20% savings on scheduled return runs",
      ar: "خصم يصل إلى 20% على رحلات العودة المجدولة",
    },
  },
  highwaySpecs: {
    highwayName: { en: g.highwayEn, ar: g.highwayAr },
    checkpoints: {
      en: "Full cargo manifest & smooth highway transit",
      ar: "بيان حمولة نظامي وعبور سلس على الطرق السريعة",
    },
    climateProtection: {
      en: "Heat-insulated, dust-sealed closed box",
      ar: "صندوق مغلق ومعزول ضد الحرارة والغبار",
    },
    weighStationCompliance: {
      en: "Compliant axle load & GPS tracking",
      ar: "التزام كامل بالأوزان وتتبع GPS مباشر",
    },
  },
  features: [
    {
      title: { en: "Dedicated Private Truck", ar: "دينا خاصة لأثاثك فقط" },
      desc: {
        en: `Your furniture is never mixed with other shipments on the Riyadh–${g.destEn} route.`,
        ar: `لا يتم خلط أثاثك مع أي عميل آخر طوال الرحلة من الرياض إلى ${g.destAr}.`,
      },
    },
    {
      title: { en: "Carpentry & Reassembly", ar: "فك وتركيب شامل عند الوصول" },
      desc: {
        en: "Our carpenters dismantle bedrooms and kitchens in Riyadh and reassemble them in your new home.",
        ar: "يفك النجارون غرف النوم والمطابخ في الرياض ويعيدون تركيبها ووزنها في منزلك الجديد.",
      },
    },
    {
      title: { en: "Fixed Upfront SAR Pricing", ar: "سعر ثابت ومحدد بالريال" },
      desc: {
        en: `Transparent rates (${g.priceRange}) confirmed on WhatsApp before departure.`,
        ar: `تسعيرة واضحة (${g.priceRange}) تُؤكد عبر واتساب قبل تحرك السيارة بدون رسوم خفية.`,
      },
    },
  ],
  process: [
    {
      step: "01",
      title: { en: "Quote & Schedule", ar: "التسعير وتحديد الموعد" },
      desc: {
        en: `Send room count or photos to +966 53 047 4908 for a fixed Riyadh–${g.destEn} quote.`,
        ar: `أرسل تفاصيل الأثاث على +966 53 047 4908 لتحصل على سعر ثابت إلى ${g.destAr}.`,
      },
    },
    {
      step: "02",
      title: { en: "Dismantle & 3-Layer Pack", ar: "الفك والتغليف الثلاثي" },
      desc: {
        en: "Furniture is dismantled and wrapped in bubble wrap, foam corners, and stretch film.",
        ar: "فك الغرف وتغليف كافة القطع بالبابلز والفوم والسترتش الحراري.",
      },
    },
    {
      step: "03",
      title: { en: "Highway Transit", ar: "النقل عبر الطريق السريع" },
      desc: {
        en: `Secured inside a closed Dyna truck for ${g.transitEn} transit via ${g.highwayEn}.`,
        ar: `تثبيت محكم داخل دينا مقفلة والانطلاق عبر ${g.highwayAr} (${g.transitAr}).`,
      },
    },
    {
      step: "04",
      title: { en: "Unload & Reassemble", ar: "التنزيل وإعادة التركيب" },
      desc: {
        en: `Room-by-room placement and full carpentry reassembly in ${g.destEn}.`,
        ar: `توزيع الأثاث حسب الغرف وإعادة التركيب الكامل في ${g.destAr}.`,
      },
    },
  ],
  faqs: [
    {
      q: {
        en: `How much does moving from Riyadh to ${g.destEn} cost?`,
        ar: `كم سعر نقل العفش من الرياض إلى ${g.destAr}؟`,
      },
      a: {
        en: `Standard enclosed Dyna moves from Riyadh to ${g.destEn} (${g.distance}) typically range from ${g.priceRange} depending on apartment/villa size and packing scope.`,
        ar: `تتراوح أسعار نقل العفش من الرياض إلى ${g.destAr} (${g.distance}) بين ${g.priceRange} حسب حجم الشقة أو الفيلا ومستوى التغليف.`,
      },
    },
    {
      q: {
        en: `How long does the Riyadh to ${g.destEn} move take?`,
        ar: `كم تستغرق مدة التوصيل من الرياض إلى ${g.destAr}؟`,
      },
      a: {
        en: `Highway transit takes ${g.transitEn} via ${g.highwayEn}, allowing same-day loading and delivery.`,
        ar: `تستغرق الرحلة ${g.transitAr} عبر ${g.highwayAr} مما يتيح التنفيذ والتسليم في نفس اليوم.`,
      },
    },
  ],
});

const GOV_SEEDS: GovSeed[] = [
  {
    slug: "riyadh-to-al-kharj",
    destEn: "Al Kharj",
    destAr: "الخرج",
    distance: "85 km",
    transitEn: "1 - 1.5 Hours (Same-Day)",
    transitAr: "ساعة إلى ساعة ونصف",
    priceRange: "450 - 950 SAR",
    highwayEn: "Al Kharj Highway (Route 10)",
    highwayAr: "طريق الخرج السريع (طريق 10)",
    localNoteEn: "Serving Al Kharj, Al Saih, and surrounding farms/compounds with rapid morning and evening dispatches.",
    localNoteAr: "نخدم مدينة السيح وكافة أحياء محافظة الخرج والمزارع والمجمعات السكنية برحلات صباحية ومسائية.",
  },
  {
    slug: "riyadh-to-ad-diriyah",
    destEn: "Ad Diriyah",
    destAr: "الدرعية",
    distance: "20 km",
    transitEn: "25 - 35 Minutes (Express)",
    transitAr: "25 إلى 35 دقيقة",
    priceRange: "350 - 1,200 SAR",
    highwayEn: "King Khalid Road & Makkah Rd",
    highwayAr: "طريق الملك خالد وطريق مكة",
    localNoteEn: "White-glove villa and compound relocation across Ad Diriyah, Al Bujairi, and Irqah.",
    localNoteAr: "خدمة VIP لنقل الفلل الفاخرة والمجمعات السكنية في الدرعية والبجيري وعرقَة.",
  },
  {
    slug: "riyadh-to-al-majmaah",
    destEn: "Al Majma'ah",
    destAr: "المجمعة",
    distance: "185 km",
    transitEn: "2 - 2.5 Hours (Same-Day)",
    transitAr: "ساعتين إلى ساعتين ونصف",
    priceRange: "650 - 1,350 SAR",
    highwayEn: "Riyadh–Qassim Expressway (Route 65)",
    highwayAr: "طريق الرياض القصيم السريع",
    localNoteEn: "Popular with Majmaah University faculty, families, and Sudair Industrial City professionals.",
    localNoteAr: "رحلات منتظمة لخدمة منسوبي جامعة المجمعة والعائلات والمدينة الصناعية بسدير.",
  },
  {
    slug: "riyadh-to-ad-dawadimi",
    destEn: "Ad Dawadimi",
    destAr: "الدوادمي",
    distance: "330 km",
    transitEn: "3.5 - 4 Hours (Same-Day)",
    transitAr: "3.5 إلى 4 ساعات",
    priceRange: "800 - 1,650 SAR",
    highwayEn: "Makkah–Riyadh Highway & Route 50",
    highwayAr: "طريق الرياض الحجاز السريع",
    localNoteEn: "Heat-shielded enclosed Dyna trucks ideal for western Riyadh Province desert highway transit.",
    localNoteAr: "سيارات دينا مقفلة ومعزولة حرارياً لحماية الأثاث على طريق الدوادمي السريع.",
  },
  {
    slug: "riyadh-to-al-quwayiyah",
    destEn: "Al Quway'iyah",
    destAr: "القويعية",
    distance: "175 km",
    transitEn: "2 Hours (Same-Day)",
    transitAr: "ساعتان",
    priceRange: "650 - 1,300 SAR",
    highwayEn: "Riyadh–Taif Highway (Route 40)",
    highwayAr: "طريق الرياض الطائف السريع",
    localNoteEn: "Direct Route 40 dispatch serving Al Quway'iyah residential neighborhoods and university housing.",
    localNoteAr: "انطلاق مباشر عبر طريق 40 لخدمة أحياء القويعية والإسكان الجامعي.",
  },
  {
    slug: "riyadh-to-afif",
    destEn: "Afif",
    destAr: "عفيف",
    distance: "490 km",
    transitEn: "5 - 5.5 Hours (Same-Day / Overnight)",
    transitAr: "5 إلى 5.5 ساعات",
    priceRange: "950 - 1,900 SAR",
    highwayEn: "Riyadh–Dawadimi–Afif Highway",
    highwayAr: "طريق الرياض الدوادمي عفيف",
    localNoteEn: "Long-haul enclosed trucks with heavy-duty ratchet strapping and 3-layer bubble protection.",
    localNoteAr: "شاحنات مقفلة للرحلات الطويلة مزودة بأحزمة تثبيت وتغليف فقاعي ثلاثي الطبقات.",
  },
  {
    slug: "riyadh-to-al-zulfi",
    destEn: "Al Zulfi",
    destAr: "الزلفي",
    distance: "260 km",
    transitEn: "2.5 - 3 Hours (Same-Day)",
    transitAr: "ساعتان ونصف إلى 3 ساعات",
    priceRange: "700 - 1,450 SAR",
    highwayEn: "Riyadh–Qassim Expressway (Route 65)",
    highwayAr: "طريق الرياض القصيم السريع",
    localNoteEn: "Smooth northern corridor transport for Al Zulfi homes, villas, and commercial offices.",
    localNoteAr: "نقل آمن عبر المحور الشمالي لمنازل وفلل ومكاتب محافظة الزلفي.",
  },
  {
    slug: "riyadh-to-shaqra",
    destEn: "Shaqra",
    destAr: "شقراء",
    distance: "190 km",
    transitEn: "2 - 2.5 Hours (Same-Day)",
    transitAr: "ساعتان إلى ساعتين ونصف",
    priceRange: "450 - 1,100 SAR",
    highwayEn: "Huraymila–Shaqra Highway (Route 535)",
    highwayAr: "طريق حريملاء شقراء",
    localNoteEn: "Affordable fixed rates for Shaqra University staff, apartments, and family villas.",
    localNoteAr: "أسعار اقتصادية ثابتة لمنسوبي جامعة شقراء والشقق والفلل العائلية.",
  },
  {
    slug: "riyadh-to-hawtat-bani-tamim",
    destEn: "Hawtat Bani Tamim",
    destAr: "حوطة بني تميم",
    distance: "170 km",
    transitEn: "2 Hours (Same-Day)",
    transitAr: "ساعتان",
    priceRange: "450 - 1,100 SAR",
    highwayEn: "Al Kharj–Hawtat Bani Tamim Highway",
    highwayAr: "طريق الخرج حوطة بني تميم",
    localNoteEn: "Daily southern corridor service covering Al Hillah, Al Salamiyah, and Hawtat Bani Tamim.",
    localNoteAr: "رحلات يومية عبر المحور الجنوبي لخدمة حوطة بني تميم والمناطق المجاورة.",
  },
  {
    slug: "riyadh-to-al-aflaj",
    destEn: "Al Aflaj (Layla)",
    destAr: "الأفلاج (ليلى)",
    distance: "310 km",
    transitEn: "3.5 Hours (Same-Day)",
    transitAr: "3 ساعات ونصف",
    priceRange: "800 - 1,600 SAR",
    highwayEn: "Riyadh–Al Kharj–Layla Highway (Route 10)",
    highwayAr: "طريق الرياض الخرج ليلى السريع",
    localNoteEn: "Dedicated enclosed Dyna trucks serving Layla and Al Aflaj Governorate with full carpentry.",
    localNoteAr: "سيارات دينا مقفلة مخصصة لمدينة ليلى ومحافظة الأفلاج شاملة الفك والتركيب.",
  },
  {
    slug: "riyadh-to-wadi-ad-dawasir",
    destEn: "Wadi ad-Dawasir",
    destAr: "وادي الدواسر",
    distance: "610 km",
    transitEn: "6 - 6.5 Hours (Same-Day / Next-Day)",
    transitAr: "6 إلى 6.5 ساعات",
    priceRange: "1,250 - 2,400 SAR",
    highwayEn: "Southern Highway (Route 10 / Route 30)",
    highwayAr: "طريق الجنوب السريع (وادي الدواسر)",
    localNoteEn: "Long-distance GPS-tracked enclosed Dyna transport with double-layered furniture blankets.",
    localNoteAr: "نقل طويل المسافة بشاحنات مقفلة ومراقبة عبر GPS مع بطانيات حماية مزدوجة.",
  },
  {
    slug: "riyadh-to-al-hariq",
    destEn: "Al Hariq",
    destAr: "الحريق",
    distance: "195 km",
    transitEn: "2 - 2.5 Hours (Same-Day)",
    transitAr: "ساعتان إلى ساعتين ونصف",
    priceRange: "450 - 1,100 SAR",
    highwayEn: "Al Kharj–Al Hariq Highway",
    highwayAr: "طريق الخرج الحريق",
    localNoteEn: "Same-day enclosed furniture shifting between Riyadh neighborhoods and Al Hariq Governorate.",
    localNoteAr: "نقل أثاث مغلق في نفس اليوم بين أحياء الرياض ومحافظة الحريق.",
  },
  {
    slug: "riyadh-to-al-muzahimiyah",
    destEn: "Al Muzahimiyah",
    destAr: "المزاحمية",
    distance: "50 km",
    transitEn: "45 Minutes (Express)",
    transitAr: "45 دقيقة",
    priceRange: "400 - 900 SAR",
    highwayEn: "Makkah Al Mukarramah Highway (Route 40)",
    highwayAr: "طريق مكة السريع (المزاحمية)",
    localNoteEn: "Rapid western exit dispatch for Al Muzahimiyah villas, chalets, and family homes.",
    localNoteAr: "تحرك سريع عبر غرب الرياض لخدمة فلل واستراحات ومنازل المزاحمية.",
  },
  {
    slug: "riyadh-to-rumah",
    destEn: "Rumah",
    destAr: "رماح",
    distance: "125 km",
    transitEn: "1.5 Hours (Same-Day)",
    transitAr: "ساعة ونصف",
    priceRange: "500 - 1,100 SAR",
    highwayEn: "Dammam Highway & Rumah Rd",
    highwayAr: "طريق الدمام وطريق رماح",
    localNoteEn: "Dust-sealed enclosed trucks protecting furniture across the eastern desert highway to Rumah.",
    localNoteAr: "دينا مقفلة ومعزولة عن الغبار لحماية الأثاث على طريق رماح الشرقي.",
  },
  {
    slug: "riyadh-to-thadiq",
    destEn: "Thadiq",
    destAr: "ثادق",
    distance: "135 km",
    transitEn: "1.5 Hours (Same-Day)",
    transitAr: "ساعة ونصف",
    priceRange: "500 - 1,100 SAR",
    highwayEn: "Salbukh–Thadiq Highway",
    highwayAr: "طريق صلبوخ ثادق",
    localNoteEn: "Fast northwestern dispatch serving Thadiq homes, farms, and government staff housing.",
    localNoteAr: "نقل سريع عبر المحور الشمالي الغربي لخدمة منازل ومزارع محافظة ثادق.",
  },
  {
    slug: "riyadh-to-huraymila",
    destEn: "Huraymila",
    destAr: "حريملاء",
    distance: "85 km",
    transitEn: "1 Hour (Same-Day)",
    transitAr: "ساعة واحدة",
    priceRange: "450 - 950 SAR",
    highwayEn: "Salbukh–Huraymila Highway",
    highwayAr: "طريق صلبوخ حريملاء",
    localNoteEn: "Quick 1-hour enclosed Dyna relocation between North Riyadh and Huraymila Governorate.",
    localNoteAr: "نقل سريع خلال ساعة واحدة بين شمال الرياض ومحافظة حريملاء بدينا مقفلة.",
  },
];

export const GOVERNORATE_ROUTES: Record<string, RouteDetail> = Object.fromEntries(
  GOV_SEEDS.map((g) => [g.slug, buildGovernorateRoute(g)])
);
