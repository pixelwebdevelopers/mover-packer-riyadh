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
  jobTitleEn: string;
  jobTitleAr: string;
  jobDetailsEn: string;
  jobDetailsAr: string;
  jobPrice: string;
  localFaqQEn: string;
  localFaqQAr: string;
  localFaqAEn: string;
  localFaqAAr: string;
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
    title: { en: s.jobTitleEn, ar: s.jobTitleAr },
    details: { en: s.jobDetailsEn, ar: s.jobDetailsAr },
    price: s.jobPrice,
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
      q: { en: s.localFaqQEn, ar: s.localFaqQAr },
      a: { en: s.localFaqAEn, ar: s.localFaqAAr },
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
    jobTitleEn: "3-Bedroom Family Apartment Move near Al Ahsa St, Al Malaz",
    jobTitleAr: "نقل شقة 3 غرف وصالة قرب شارع الأحساء في حي الملز",
    jobDetailsEn: "4.5m closed Dyna truck, 4 movers, 1 master carpenter for 2 bedrooms & kitchen, plus 3 Split AC units.",
    jobDetailsAr: "دينا مقفلة 4.5م، 4 عمال ونجار لفك وتركيب غرفتي نوم ومطبخ مع فك وتركيب 3 مكيفات سبليت.",
    jobPrice: "680 SAR",
    localFaqQEn: "Can your Dyna trucks access narrow inner streets in Al Malaz?",
    localFaqQAr: "هل تستطيع سيارات الدينا الدخول إلى الشوارع الداخلية الضيقة في الملز؟",
    localFaqAEn: "Yes, we dispatch agile 4.5m closed Dyna trucks specifically suited for Al Malaz residential lanes.",
    localFaqAAr: "نعم، نخصص سيارات دينا مقفلة بطول 4.5 متر مرنة ومناسبة لشوارع حي الملز الداخلية.",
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
    jobTitleEn: "16-Workstation Corporate Office Relocation in KAFD Tower",
    jobTitleAr: "نقل مقر شركة (16 مكتب وسيرفر) في أبراج كافد",
    jobDetailsEn: "Weekend overnight move with anti-static IT crating, color-coded archive boxes, and modular desk assembly.",
    jobDetailsAr: "تنفيذ ليلي في عطلة الأسبوع مع تغليف السيرفرات والشاشات وترقيم الأرشيف وإعادة تركيب المكاتب.",
    jobPrice: "1,350 SAR",
    localFaqQEn: "Do you handle KAFD tower loading-dock permits and weekend moves?",
    localFaqQAr: "هل تنسقون تصاريح أبراج كافد ومصاعد الخدمة والنقل الليلي؟",
    localFaqAEn: "Yes, we provide vehicle/crew details in advance for tower security clearance and execute weekend or after-hours moves.",
    localFaqAAr: "نعم، نزود إدارة البرج ببيانات الفريق والسيارة لإصدار التصاريح وننفذ النقل ليلاً أو في عطلة الأسبوع.",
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
    jobTitleEn: "Duplex Villa & Storage Move near Harun Al Rashid Rd, Al Sulai",
    jobTitleAr: "نقل فيلا دبلكس ومستودع منزلي قرب طريق هارون الرشيد بالسلي",
    jobDetailsEn: "6m Jumbo Dyna truck, 5 movers, 1 carpenter, heavy appliance dollies, and full furniture strapping.",
    jobDetailsAr: "دينا جامبو 6 متر مع 5 عمال ونجار وعربات رفع الأجهزة الثقيلة وتثبيت كامل بالأحزمة.",
    jobPrice: "880 SAR",
    localFaqQEn: "Can you move both household villas and commercial stock in Al Sulai?",
    localFaqQAr: "هل تنقلون الفلل السكنية وكذلك بضائع المستودعات والمكاتب في السلي؟",
    localFaqAEn: "Yes, our 6m Jumbo Dyna fleet handles both residential villas and commercial showroom/warehouse relocations in Al Sulai.",
    localFaqAAr: "نعم، أسطولنا من الدينا الجامبو 6 متر يخدم الفلل السكنية والمستودعات والمعارض التجارية في السلي.",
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
    jobTitleEn: "2-Bedroom Family Flat Move in Al Naseem East",
    jobTitleAr: "نقل شقة غرفتين وصالة في حي النسيم الشرقي",
    jobDetailsEn: "4.5m closed Dyna, 3 movers + carpenter, 15 moving cartons, and bubble wrapping for appliances.",
    jobDetailsAr: "دينا مقفلة 4.5م مع 3 عمال ونجار و15 كرتونة نقل وتغليف كامل للأجهزة والكنب.",
    jobPrice: "480 SAR",
    localFaqQEn: "Do you serve both Al Naseem East and Al Naseem West?",
    localFaqQAr: "هل تغطون حي النسيم الشرقي والنسيم الغربي بنفس السرعة؟",
    localFaqAEn: "Yes, our trucks stationed along Khurais Road reach both Al Naseem East and West within 20–25 minutes.",
    localFaqAAr: "نعم، تصل سياراتنا المتمركزة على طريق خريص إلى النسيم الشرقي والغربي خلال 20-25 دقيقة.",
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
    jobTitleEn: "4-Bedroom Family Villa Move near Dirab Rd, Al Shifa",
    jobTitleAr: "نقل فيلا 4 غرف ومجلسين قرب طريق ديراب بحي الشفا",
    jobDetailsEn: "6m Jumbo Dyna + 4.5m Dyna, 6 movers, 2 carpenters, and marble dining table crating.",
    jobDetailsAr: "دينا جامبو 6م + دينا 4.5م مع 6 عمال و2 نجار وتغليف خاص لطاولة الطعام الرخامية.",
    jobPrice: "1,150 SAR",
    localFaqQEn: "Do you handle large Arabic majlis sets and marble tables in Al Shifa?",
    localFaqQAr: "هل تنقلون المجالس العربية الكبيرة وطاولات الرخام في حي الشفا؟",
    localFaqAEn: "Yes, we wrap majlis cushions in dust-proof stretch film and use padded blankets and corner guards for marble tables.",
    localFaqAAr: "نعم، نغلف المجالس بالسترتش الحراري ونحمي الطاولات الرخامية ببطانيات مبطنة وواقيات زوايا.",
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
    jobTitleEn: "Administrative Office & Archive Relocation in Al Murabba",
    jobTitleAr: "نقل مكتب إداري وأرشيف ملفات في حي المربع",
    jobDetailsEn: "4.5m closed Dyna, 4 movers, 25 labeled archive cartons, and workstation dismantling/reassembly.",
    jobDetailsAr: "دينا مقفلة 4.5م، 4 عمال، 25 كرتونة أرشيف مرقمة، وفك وإعادة تركيب المكاتب.",
    jobPrice: "620 SAR",
    localFaqQEn: "Can you schedule moves in Al Murabba outside government rush hours?",
    localFaqQAr: "هل يمكن جدولة النقل في المربع خارج أوقات ذروة الدوام؟",
    localFaqAEn: "Yes, we operate 24/7 and offer early-morning, evening, and weekend slots in Al Murabba.",
    localFaqAAr: "نعم، نعمل 24 ساعة ونوفر مواعيد صباحية مبكرة أو مسائية وفي عطلة نهاية الأسبوع.",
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
    jobTitleEn: "5-Bedroom Luxury Villa White-Glove Move in Diriyah",
    jobTitleAr: "نقل فيلا فاخرة 5 غرف بخدمة VIP في الدرعية",
    jobDetailsEn: "Two 6m Jumbo Dyna trucks, 7 crew, 2 master carpenters, chandelier crating & marble floor runners.",
    jobDetailsAr: "شاحنتان دينا جامبو 6م، 7 عمال، 2 نجار، تغليف خاص للنجف وحماية الأرضيات.",
    jobPrice: "1,850 SAR",
    localFaqQEn: "Do you provide white-glove packing for chandeliers and antiques in Diriyah?",
    localFaqQAr: "هل توفرون تغليفاً خاصاً للتحف والنجف في فلل الدرعية؟",
    localFaqAEn: "Yes, our Diriyah VIP team uses multi-layer foam, bubble wrap, and custom protective boxes for chandeliers and delicate art.",
    localFaqAAr: "نعم، يستخدم فريق الدرعية الفوم والباببلز وصناديق حماية مخصصة للنجف والتحف الثمينة.",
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
    jobTitleEn: "Studio Flat & Commercial Office Move in Al Batha",
    jobTitleAr: "نقل شقة ومكتب تجاري في حي البطحاء",
    jobDetailsEn: "Early-morning 4.5m closed Dyna dispatch, 3 movers, bed/wardrobe carpentry, and appliance wrapping.",
    jobDetailsAr: "تحرك صباحي مبكر بدينا مقفلة 4.5م و3 عمال ونجار لفك وتركيب الغرف وتغليف الأجهزة.",
    jobPrice: "390 SAR",
    localFaqQEn: "Do you operate late-night or early-morning trucks in Al Batha?",
    localFaqQAr: "هل تتوفر سيارات نقل في البطحاء في الصباح الباكر أو المساء؟",
    localFaqAEn: "Yes, we schedule Al Batha moves during low-traffic windows (6 AM–9 AM or after 9 PM) for fast loading.",
    localFaqAAr: "نعم، ننفذ النقل في البطحاء في الأوقات الهادئة صباحاً أو مساءً لتجنب الازدحام.",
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
    jobTitleEn: "3-Bedroom Apartment Relocation in Al Aziziyah",
    jobTitleAr: "نقل شقة 3 غرف وصالة في حي العزيزية بالرياض",
    jobDetailsEn: "4.5m closed Dyna, 4 movers, master carpenter, kitchen cabinet refitting, and 2 Split ACs.",
    jobDetailsAr: "دينا مقفلة 4.5م، 4 عمال، نجار فك وتركيب غرف ومطبخ، ونقل مكيفين سبليت.",
    jobPrice: "600 SAR",
    localFaqQEn: "Are prices in Al Aziziyah fixed before the truck arrives?",
    localFaqQAr: "هل أسعار نقل العفش في العزيزية ثابتة قبل وصول السيارة؟",
    localFaqAEn: "Yes, you receive a binding flat-rate quote on WhatsApp with zero hidden charges.",
    localFaqAAr: "نعم، نقدم تسعيرة نهائية واضحة عبر واتساب قبل التحرك بدون أي رسوم مخفية.",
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
    jobTitleEn: "2-Bedroom Apartment Move near Al Kharj Rd, Al Faisaliyyah",
    jobTitleAr: "نقل شقة غرفتين قرب طريق الخرج في حي الفيصلية",
    jobDetailsEn: "4.5m closed Dyna, 3 movers, carpenter for wardrobe & bed assembly, and bubble wrap.",
    jobDetailsAr: "دينا مقفلة 4.5م، 3 عمال ونجار لفك وتركيب الدولاب والسرير مع تغليف فقاعي.",
    jobPrice: "450 SAR",
    localFaqQEn: "Can you move from Al Faisaliyyah to Al Kharj the same day?",
    localFaqQAr: "هل يمكن النقل من حي الفيصلية إلى الخرج في نفس اليوم؟",
    localFaqAEn: "Yes, Al Faisaliyyah sits right on the Al Kharj corridor—we run same-day direct trips daily.",
    localFaqAAr: "نعم، يقع حي الفيصلية مباشرة على محور طريق الخرج ونوفر رحلات يومية في نفس اليوم.",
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
    jobTitleEn: "Upper-Floor Apartment Shift in Al Mansourah",
    jobTitleAr: "نقل شقة دور علوي في حي المنصورة بالرياض",
    jobDetailsEn: "4.5m closed Dyna, 4 movers with stair-climbing dollies, carpenter, and refrigerator/washer wrap.",
    jobDetailsAr: "دينا مقفلة 4.5م، 4 عمال مع عربات سلالم ونجار وتغليف شامل للثلاجة والغسالة.",
    jobPrice: "520 SAR",
    localFaqQEn: "Is there an extra charge for upper-floor apartments without elevators in Al Mansourah?",
    localFaqQAr: "هل تتحملون نقل العفش من الأدوار العليا بدون مصعد في المنصورة؟",
    localFaqAEn: "Our trained crew handles stairs safely using lifting straps and padded dollies—just mention the floor when quoting.",
    localFaqAAr: "نعم، فريقنا مدرب على النقل عبر السلالم بأحزمة وعربات مبطنة، فقط أبلغنا برقم الدور عند التسعير.",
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
    jobTitleEn: "Modern Duplex & IKEA Wardrobe Move in Al Hamra",
    jobTitleAr: "نقل دبلكس وغرف نوم ايكيا في حي الحمراء بالرياض",
    jobDetailsEn: "6m Jumbo Dyna, 5 movers, 2 IKEA-specialist carpenters, and 3-layer bubble wrap for glass & TVs.",
    jobDetailsAr: "دينا جامبو 6م، 5 عمال، 2 نجار متخصص في ايكيا، وتغليف ثلاثي للشاشات والزجاج.",
    jobPrice: "920 SAR",
    localFaqQEn: "Do your carpenters re-level sliding wardrobe doors in Al Hamra?",
    localFaqQAr: "هل يقوم النجارون بوزن أبواب الدواليب السحاب بعد التركيب في الحمراء؟",
    localFaqAEn: "Yes, every reassembled wardrobe and kitchen cabinet is laser-leveled and tested before handover.",
    localFaqAAr: "نعم، يتم وزن جميع الدواليب السحاب وأبواب المطابخ بدقة قبل التسليم.",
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
    jobTitleEn: "New Villa Move-In Package in Al Yarmuk",
    jobTitleAr: "نقل أثاث كامل لفيلا جديدة في حي اليرموك بالرياض",
    jobDetailsEn: "6m Jumbo Dyna, 5 crew, floor protection mats, bedroom & curtain installation.",
    jobDetailsAr: "دينا جامبو 6م مع 5 عمال وحماية الأرضيات وتركيب غرف النوم والستائر.",
    jobPrice: "890 SAR",
    localFaqQEn: "How do you protect new porcelain and parquet floors in Al Yarmuk villas?",
    localFaqQAr: "كيف تحمون أرضيات البورسلين والباركيه في فلل اليرموك الجديدة؟",
    localFaqAEn: "We lay protective corrugated runners along entryways and use rubber-wheeled dollies.",
    localFaqAAr: "نفرش ممرات حماية كرتونية على المداخل ونستخدم عربات بعجلات مطاطية ناعمة.",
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
    jobTitleEn: "3-Bedroom House & Kitchen Relocation in Al Qadisiyah",
    jobTitleAr: "نقل منزل 3 غرف ومطبخ كامل في حي القادسية",
    jobDetailsEn: "4.5m closed Dyna, 4 movers, kitchen carpenter with marble cutting, and 20 cartons.",
    jobDetailsAr: "دينا مقفلة 4.5م، 4 عمال، نجار مطابخ متخصص، و20 كرتونة تغليف.",
    jobPrice: "720 SAR",
    localFaqQEn: "Can your team modify fitted kitchen cabinets to fit a new kitchen in Al Qadisiyah?",
    localFaqQAr: "هل يتوفر فني تعديل مطابخ وقص رخام في حي القادسية؟",
    localFaqAEn: "Yes, our kitchen carpenters dismantle, adjust, and refit cabinets and countertops to match your new kitchen layout.",
    localFaqAAr: "نعم، يقوم نجارو المطابخ لدينا بتعديل الدواليب وقص الرخام ليناسب مقاسات المطبخ الجديد.",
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
    jobTitleEn: "Executive Apartment & Home-Office Move in Al Wurud",
    jobTitleAr: "نقل شقة تنفيذية ومكتب منزلي في حي الورود بالرياض",
    jobDetailsEn: "4.5m closed Dyna, 4 uniformed movers, IT monitor crating, and Italian bedroom reassembly.",
    jobDetailsAr: "دينا مقفلة 4.5م، 4 عمال، تغليف الشاشات والمكاتب، وإعادة تركيب غرفة نوم إيطالية.",
    jobPrice: "650 SAR",
    localFaqQEn: "How fast can you dispatch a crew to Al Wurud between Olaya and King Fahd Rd?",
    localFaqQAr: "كم يستغرق وصولكم إلى حي الورود بين طريق العليا والملك فهد؟",
    localFaqAEn: "Since our central hub is in neighboring Al Olaya, our crew arrives in Al Wurud within 15 to 20 minutes.",
    localFaqAAr: "بما أن مركزنا الرئيسي في حي العليا المجاور، نصل إلى حي الورود خلال 15 إلى 20 دقيقة فقط.",
  },
];

export const EXTRA_DISTRICTS: Record<string, DistrictDetail> = Object.fromEntries(
  EXTRA_SEEDS.map((s) => [s.slug, buildDistrict(s)])
);
