import type { DistrictDetail } from "./districtsData";

interface DistrictSeed {
  slug: string;
  enName: string;
  arName: string;
  zoneEn: string;
  zoneAr: string;
  roads: string[];
  housingEn: string;
  housingAr: string;
  price: string;
  duration: string;
  metaTitleEn?: string;
  metaTitleAr?: string;
  keywordNoteEn?: string;
  keywordNoteAr?: string;
  localContextEn: string;
  localContextAr: string;
}

const buildDistrict = (s: DistrictSeed): DistrictDetail => ({
  slug: s.slug,
  name: { en: `${s.enName} District`, ar: s.arName },
  arabicName: s.arName.replace(/^حي\s+/, ""),
  zone: { en: s.zoneEn, ar: s.zoneAr },
  metaTitle: {
    en: s.metaTitleEn || `Movers & Packers in ${s.enName} Riyadh | Movers Packer Riyadh`,
    ar: s.metaTitleAr || `نقل عفش ${s.arName} بالرياض | نقل عفش رياض مع الفك والتركيب`,
  },
  metaDescription: {
    en:
      s.keywordNoteEn ||
      `Trusted movers and packers in ${s.enName}, Riyadh. House shifting, villa moving, furniture packing, and enclosed Dyna trucks with master carpenters. Call +966 53 047 4908.`,
    ar:
      s.keywordNoteAr ||
      `خدمة نقل عفش رياض في ${s.arName}. نقل شقق وفلل ومكاتب، فك وتركيب غرف النوم والمطابخ، وتغليف احترافي مع دينا مقفلة. اتصل: +966 53 047 4908.`,
  },
  heroSubtitle: {
    en: `Fast 25-minute arrival across ${s.enName} with dedicated residential and commercial moving crews, master carpenters, and closed Dyna trucks.`,
    ar: `وصول سريع خلال 25 دقيقة في ${s.arName} مع فرق نقل عفش رياض متخصصة، نجارين محترفين، ودينا مقفلة ومجهزة.`,
  },
  overview: {
    en: [
      `Movers Packer Riyadh provides dedicated house shifting, villa relocation, and furniture moving and packing services in ${s.enName} (${s.zoneEn}).`,
      s.localContextEn,
    ],
    ar: [
      `تقدم شركة Movers Packer Riyadh خدمات نقل عفش رياض المتكاملة في ${s.arName} (${s.zoneAr}) للأسر والشركات والمجمعات السكنية.`,
      s.localContextAr,
    ],
  },
  keyRoads: s.roads,
  housingType: { en: s.housingEn, ar: s.housingAr },
  logisticsNotes: {
    en: `24/7 dispatch available near ${s.roads[0]} with hydraulic dollies, floor protection, and 3-layer bubble wrapping.`,
    ar: `تتوفر سيارات دينا مقفلة على مدار 24 ساعة قرب ${s.roads[0]} مع عربات نقل ثقيلة وتغليف ثلاثي الطبقات.`,
  },
  startingPrice: s.price,
  typicalDuration: s.duration,
  sampleJob: {
    title: {
      en: `Full Apartment & Furniture Move in ${s.enName}`,
      ar: `نقل عفش شقة متكاملة في ${s.arName}`,
    },
    details: {
      en: `Closed 4.5m Dyna truck, 4 trained movers, master carpenter for IKEA & bedroom assembly, and 3-layer protective wrapping.`,
      ar: `دينا مقفلة 4.5 متر مع 4 عمال ونجار متخصص لفك وتركيب غرف النوم وتغليف كامل للأجهزة والمفروشات.`,
    },
    price: "550 SAR",
  },
  faqs: [
    {
      q: {
        en: `How fast can Movers Packer Riyadh reach ${s.enName}?`,
        ar: `كم يستغرق وصول دينا نقل عفش رياض إلى ${s.arName}؟`,
      },
      a: {
        en: `Our nearest crew reaches ${s.enName} within 20 to 30 minutes, 24 hours a day.`,
        ar: `يصل فريقنا الأقرب إلى ${s.arName} خلال 20 إلى 30 دقيقة على مدار 24 ساعة.`,
      },
    },
    {
      q: {
        en: `Do you include dismantling, packing, and Split AC service in ${s.enName}?`,
        ar: `هل تشمل الخدمة الفك والتركيب والتغليف والمكيفات في ${s.arName}؟`,
      },
      a: {
        en: `Yes, all moves in ${s.enName} can include master carpentry, 3-layer bubble packing, and certified Split AC removal and reinstallation.`,
        ar: `نعم، تشمل خدماتنا في ${s.arName} نجارين محترفين، تغليفاً ثلاثياً، وفنيي تكييف لفك وتركيب مكيفات السبليت.`,
      },
    },
  ],
});

const EXTRA_SEEDS: DistrictSeed[] = [
  {
    slug: "al-malaz",
    enName: "Al Malaz",
    arName: "حي الملز",
    zoneEn: "Central & East Riyadh",
    zoneAr: "وسط وشرق الرياض",
    roads: ["Salah Al Din Al Ayyubi Rd", "Al Ahsa Street", "King Abdulaziz Rd"],
    housingEn: "Family apartments, classic villas, and commercial offices",
    housingAr: "شقق عائلية، فلل سكنية، ومكاتب وشركات",
    price: "350 - 750 SAR",
    duration: "2.5 - 4 Hours",
    metaTitleEn: "Mover Packer in Malaz Riyadh | Fast House & Office Shifting",
    metaTitleAr: "نقل عفش حي الملز بالرياض | دينا نقل عفش مع الفك والتركيب",
    keywordNoteEn:
      "Need a reliable mover packer in Malaz, Riyadh? Movers Packer Riyadh offers 25-minute dispatch, house shifting, office relocation, and enclosed Dyna trucks. Call +966 53 047 4908.",
    localContextEn:
      "As one of Riyadh's historic residential and administrative hubs near King Abdullah Park and Prince Faisal bin Fahd Stadium, Al Malaz features multi-story family apartments and older compounds with narrower inner lanes. Our 4.5m closed Dyna trucks navigate Al Malaz effortlessly with stair-carrying harnesses and corner guards.",
    localContextAr:
      "يُعد حي الملز من أعرق أحياء وسط الرياض بالقرب من منتزه الملك عبدالله واستاد الأمير فيصل بن فهد، ويتميز بعمائر الشقق العائلية والشوارع الداخلية الحيوية. نوفر دينا مقفلة 4.5 متر مناسبة تماماً لشوارع الملز مع حماية كاملة للسلالم والمداخل.",
  },
  {
    slug: "kafd",
    enName: "King Abdullah Financial District (KAFD)",
    arName: "مركز الملك عبدالله المالي (كافد)",
    zoneEn: "North-Central Riyadh",
    zoneAr: "شمال وسط الرياض",
    roads: ["King Fahd Road", "Al Thumamah Road", "Northern Ring Road"],
    housingEn: "Corporate towers, executive residences & luxury apartments",
    housingAr: "أبراج الشركات، مكاتب تنفيذية، وشقق سكنية فاخرة",
    price: "450 - 1,400 SAR",
    duration: "3 - 6 Hours",
    metaTitleEn: "Office & Luxury Movers in KAFD Riyadh | Movers Packer Riyadh",
    localContextEn:
      "Relocating within King Abdullah Financial District (KAFD) requires strict tower loading-dock scheduling, service-elevator padding, and security gate passes. We coordinate directly with building management for after-hours corporate office moves and luxury executive apartments.",
    localContextAr:
      "يتطلب النقل داخل مركز الملك عبدالله المالي (كافد) تنسيقاً مسبقاً لتصاريح الدخول ومصاعد الخدمة وحماية الممرات الرخامية. ننسق مباشرة مع إدارات الأبراج لتنفيذ نقل المكاتب والشقق التنفيذية دون أي عوائق.",
  },
  {
    slug: "al-sulai",
    enName: "Al Sulai",
    arName: "حي السلي",
    zoneEn: "East Riyadh",
    zoneAr: "شرق الرياض",
    roads: ["Eastern Ring Road", "Istanbul Street", "Harun Al Rashid Rd"],
    housingEn: "Villas, warehouses, apartments & commercial facilities",
    housingAr: "فلل سكنية، مستودعات، شقق، ومنشآت تجارية",
    price: "350 - 900 SAR",
    duration: "3 - 5 Hours",
    localContextEn:
      "Bordering the Eastern Ring Road and major logistics corridors, Al Sulai combines spacious family villas with commercial warehouses and showrooms. We deploy both residential moving crews and 6m Jumbo Dyna trucks for bulky furniture and commercial stock.",
    localContextAr:
      "يجمع حي السلي شرق الرياض بين الفلل العائلية الواسعة والمستودعات والمعارض التجارية قرب الدائري الشرقي. نوفر شاحنات دينا جامبو 6 متر لنقل الأثاث المنزلي والتجاري بسرعة وأمان.",
  },
  {
    slug: "al-naseem",
    enName: "Al Naseem",
    arName: "حي النسيم",
    zoneEn: "East Riyadh",
    zoneAr: "شرق الرياض",
    roads: ["Khurais Road", "Saad Bin Abdulrahman Al Awwal Rd", "Abu Al Aswad Ad Duali St"],
    housingEn: "Family homes, duplexes & multi-unit apartment buildings",
    housingAr: "منازل عائلية، دبلكسات، وعمائر شقق سكنية",
    price: "350 - 800 SAR",
    duration: "2.5 - 4.5 Hours",
    localContextEn:
      "Al Naseem East and West along Khurais Road are bustling family neighborhoods with multi-unit apartment buildings and duplexes. Our crews bring extra 3-ply cartons, sofa stretch wraps, and Split AC technicians for fast same-day household shifting.",
    localContextAr:
      "يضم حي النسيم الشرقي والغربي على امتداد طريق خريص كثافة سكنية عالية من الشقق والدبلكسات. يجهز فريقنا كراتين إضافية ولفائف سترتش وفنيي تكييف لإتمام النقل في نفس اليوم.",
  },
  {
    slug: "al-shifa",
    enName: "Al Shifa",
    arName: "حي الشفا",
    zoneEn: "South Riyadh",
    zoneAr: "جنوب الرياض",
    roads: ["Dirab Road", "Al Khalil Bin Ahmad St", "Ibn Taymiyyah St"],
    housingEn: "Spacious family villas, townhouses & apartments",
    housingAr: "فلل عائلية واسعة، تاون هاوس، وشقق سكنية",
    price: "350 - 850 SAR",
    duration: "3 - 5 Hours",
    localContextEn:
      "Located in South Riyadh along Dirab Road, Al Shifa is known for large multi-generational villas and modern townhouses. Our villa movers handle heavy majlis seating, marble dining tables, and multi-bedroom carpentry in a single coordinated trip.",
    localContextAr:
      "يقع حي الشفا جنوب الرياض على طريق ديراب ويشتهر بالفلل العائلية الكبيرة والمجالس الواسعة. يتولى فريقنا فك ونقل المجالس وطاولات الرخام وغرف النوم في رحلة واحدة منظمة.",
  },
  {
    slug: "al-murabba",
    enName: "Al Murabba",
    arName: "حي المربع",
    zoneEn: "Central Riyadh",
    zoneAr: "وسط الرياض",
    roads: ["King Faisal Road", "Al Washm Street", "King Abdulaziz Rd"],
    housingEn: "Apartments, government/commercial offices & residences",
    housingAr: "شقق سكنية، مكاتب تجارية، ومباني إدارية",
    price: "300 - 750 SAR",
    duration: "2.5 - 4 Hours",
    localContextEn:
      "Adjacent to the National Museum and King Abdulaziz Historical Center, Al Murabba hosts government offices, clinics, and central apartments. We schedule moves around peak traffic hours for smooth loading along King Faisal and Al Washm streets.",
    localContextAr:
      "يجاور حي المربع مركز الملك عبدالعزيز التاريخي ويضم مكاتب إدارية وشققاً مركزية. نجدول عمليات النقل في المربع خارج أوقات الذروة لضمان سرعة التحميل عبر طريق الملك فيصل والوشم.",
  },
  {
    slug: "diriyah",
    enName: "Diriyah",
    arName: "الدرعية",
    zoneEn: "Northwest Riyadh",
    zoneAr: "شمال غرب الرياض",
    roads: ["King Khalid Road", "Makkah Al Mukarramah Rd", "Imam Abdulaziz Bin Muhammad Rd"],
    housingEn: "Luxury heritage-style villas, compounds & family estates",
    housingAr: "فلل فاخرة، مجمعات سكنية، وقصور عائلية",
    price: "450 - 1,300 SAR",
    duration: "3 - 6 Hours",
    localContextEn:
      "Diriyah features upscale Najdi-inspired luxury villas, gated compounds, and heritage estates near Bujairi Terrace. Our white-glove team uses custom wooden crating for chandeliers, antiques, and stone tables alongside silent hydraulic dollies.",
    localContextAr:
      "تتميز الدرعية بالفلل الفاخرة ذات الطراز النجدي والمجمعات السكنية الراقية قرب البجيري. نستخدم صناديق حماية خاصة للنجف والتحف والطاولات الرخامية مع عربات نقل هادئة.",
  },
  {
    slug: "al-batha",
    enName: "Al Batha",
    arName: "حي البطحاء",
    zoneEn: "Central Riyadh",
    zoneAr: "وسط الرياض",
    roads: ["Al Batha Street", "King Faisal Road", "Tariq Bin Ziyad St"],
    housingEn: "Commercial shops, offices & central city apartments",
    housingAr: "محلات تجارية، مكاتب، وشقق سكنية مركزية",
    price: "300 - 650 SAR",
    duration: "2 - 4 Hours",
    localContextEn:
      "As Riyadh's busiest commercial and residential downtown district, Al Batha requires early-morning or late-night truck access and compact closed Dyna vehicles. Our crew handles tight staircases, retail fixtures, and apartment furnishings cleanly.",
    localContextAr:
      "يُعد حي البطحاء من أكثر أحياء وسط الرياض نشاطاً، لذا نوفر سيارات دينا مقفلة مرنة للعمل في الصباح الباكر أو المساء لنقل الشقق والمحلات التجارية بسلاسة.",
  },
  {
    slug: "al-aziziyah",
    enName: "Al Aziziyah",
    arName: "حي العزيزية",
    zoneEn: "South Riyadh",
    zoneAr: "جنوب الرياض",
    roads: ["Al Aziziyah Main Rd", "Southern Ring Road", "Al Mansourah St"],
    housingEn: "Family apartments, villas & residential complexes",
    housingAr: "شقق عائلية، فلل، ومجمعات سكنية",
    price: "300 - 750 SAR",
    duration: "2.5 - 4.5 Hours",
    localContextEn:
      "Al Aziziyah in South Riyadh offers wide residential avenues and family apartment complexes near the Southern Ring Road. We provide affordable fixed-rate house shifting packages with full bedroom dismantling and Split AC reinstallation.",
    localContextAr:
      "يتميز حي العزيزية جنوب الرياض بشوارعه الفسيحة ومجمعاته السكنية قرب الدائري الجنوبي. نقدم باقات نقل عفش رياض اقتصادية وثابتة شاملة الفك والتركيب وصيانة المكيفات.",
  },
  {
    slug: "al-faisaliyyah",
    enName: "Al Faisaliyyah",
    arName: "حي الفيصلية",
    zoneEn: "South-Central Riyadh",
    zoneAr: "جنوب وسط الرياض",
    roads: ["Al Kharj Road", "Ali Bin Abi Talib Rd", "Southern Ring Rd"],
    housingEn: "Apartments, family homes & commercial buildings",
    housingAr: "شقق سكنية، منازل عائلية، ومباني تجارية",
    price: "300 - 700 SAR",
    duration: "2.5 - 4 Hours",
    localContextEn:
      "Positioned near Al Kharj Road and the Southern Ring Road, Al Faisaliyyah connects residential blocks with commercial hubs. Our rapid-dispatch trucks reach Al Faisaliyyah in 20 minutes for same-day home or office moves.",
    localContextAr:
      "يربط حي الفيصلية بين طريق الخرج والدائري الجنوبي، وتصل شاحناتنا المقفلة إليه خلال 20 دقيقة لتنفيذ نقل الشقق والمكاتب في نفس اليوم.",
  },
  {
    slug: "al-mansourah",
    enName: "Al Mansourah",
    arName: "حي المنصورة",
    zoneEn: "South Riyadh",
    zoneAr: "جنوب الرياض",
    roads: ["Al Mansourah Street", "Southern Ring Road", "Al Batha Extension"],
    housingEn: "Apartments & multi-family residential blocks",
    housingAr: "شقق سكنية وعمائر عائلية",
    price: "300 - 700 SAR",
    duration: "2.5 - 4 Hours",
    localContextEn:
      "Al Mansourah is a well-established South Riyadh neighborhood with dense family apartment buildings. Our crew arrives equipped with heavy-duty stair trolleys, wardrobe boxes, and bubble wrap to protect appliances and furniture.",
    localContextAr:
      "يضم حي المنصورة جنوب الرياض عمائر سكنية عائلية متعددة الأدوار، لذا يجهز فريقنا عربات صعود السلالم وكراتين الملابس والتغليف الفقاعي لحماية الأجهزة والأثاث.",
  },
  {
    slug: "al-hamra",
    enName: "Al Hamra",
    arName: "حي الحمراء",
    zoneEn: "East-North Riyadh",
    zoneAr: "شمال شرق الرياض",
    roads: ["King Abdullah Road", "Al Hasan Bin Ali St", "Eastern Ring Rd"],
    housingEn: "Modern villas, duplexes & upscale apartments",
    housingAr: "فلل حديثة، دبلكسات، وشقق راقية",
    price: "400 - 950 SAR",
    duration: "3 - 5 Hours",
    localContextEn:
      "Al Hamra in Northeast Riyadh features modern villas and upscale apartments along King Abdullah Road and Al Hasan Bin Ali Street. Our carpenters specialize in IKEA, Italian, and Turkish sliding wardrobes common in Al Hamra homes.",
    localContextAr:
      "يشتهر حي الحمراء شمال شرق الرياض بالفلل الحديثة والشقق الراقية على امتداد طريق الملك عبدالله، ويتخصص نجارونا في فك وتركيب غرف ايكيا والغرف الإيطالية والتركية.",
  },
  {
    slug: "al-yarmuk",
    enName: "Al Yarmuk",
    arName: "حي اليرموك",
    zoneEn: "Northeast Riyadh",
    zoneAr: "شمال شرق الرياض",
    roads: ["Al Imam Abdullah Bin Saud Rd", "Al Sahaba St", "Dammam Road"],
    housingEn: "New residential villas, duplexes & apartment compounds",
    housingAr: "فلل سكنية حديثة، دبلكسات، ومجمعات شقق",
    price: "350 - 900 SAR",
    duration: "3 - 5 Hours",
    localContextEn:
      "Rapidly growing Al Yarmuk near Dammam Road is home to new residential compounds and modern duplexes. We provide clean, dust-sealed Dyna trucks and full floor protection for newly handed-over villas.",
    localContextAr:
      "يشهد حي اليرموك قرب طريق الدمام نمواً عمرانياً كبيراً بالفلل والدبلكسات الجديدة، ونوفر له دينا مقفلة معزولة عن الغبار مع حماية كاملة للأرضيات الحديثة.",
  },
  {
    slug: "al-qadisiyah",
    enName: "Al Qadisiyah",
    arName: "حي القادسية",
    zoneEn: "East Riyadh",
    zoneAr: "شرق الرياض",
    roads: ["Dammam Road", "Al Sheikh Jaber Al Ahmad Al Sabah St"],
    housingEn: "Villas, family homes & residential apartments",
    housingAr: "فلل ومنازل عائلية وشقق حديثة",
    price: "350 - 850 SAR",
    duration: "3 - 5 Hours",
    localContextEn:
      "Situated in East Riyadh along Al Sheikh Jaber Al Ahmad Al Sabah Street, Al Qadisiyah features spacious modern villas and family homes. Our crews handle full-house packing, kitchen refitting, and Split AC setup efficiently.",
    localContextAr:
      "يقع حي القادسية شرق الرياض على امتداد شارع الشيخ جابر الأحمد الصباح، ويتولى فريقنا فيه التغليف الشامل وفك وتركيب المطابخ والمكيفات بكفاءة عالية.",
  },
  {
    slug: "al-wurud",
    enName: "Al Wurud",
    arName: "حي الورود",
    zoneEn: "Central-North Riyadh",
    zoneAr: "شمال وسط الرياض",
    roads: ["King Abdullah Road", "Olaya Street", "King Fahd Road"],
    housingEn: "Central villas, diplomatic apartments & corporate offices",
    housingAr: "فلل مركزية، شقق راقية، ومكاتب شركات",
    price: "350 - 900 SAR",
    duration: "3 - 5 Hours",
    localContextEn:
      "Centrally located between Olaya Street and King Fahd Road, Al Wurud blends quiet residential villas with diplomatic and corporate offices. We deliver discreet, punctual relocation with 3-layer protective wrapping.",
    localContextAr:
      "يقع حي الورود في قلب الرياض بين طريق العليا وطريق الملك فهد، ويجمع بين الفلل الهادئة والمكاتب الدبلوماسية والشركات، ونقدم فيه خدمة نقل دقيقة ومنظمة.",
  },
];

export const EXTRA_DISTRICTS: Record<string, DistrictDetail> = Object.fromEntries(
  EXTRA_SEEDS.map((s) => [s.slug, buildDistrict(s)])
);
