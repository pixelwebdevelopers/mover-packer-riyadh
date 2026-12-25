export interface BlogPost {
  slug: string;
  title: { en: string; ar: string };
  metaTitle: { en: string; ar: string };
  metaDescription: { en: string; ar: string };
  category: { en: string; ar: string };
  readTime: { en: string; ar: string };
  publishedAt: string;
  image: string;
  excerpt: { en: string; ar: string };
  intro: { en: string[]; ar: string[] };
  tableTitle: { en: string; ar: string };
  tableHeaders: { en: string[]; ar: string[] };
  tableRows: { en: string[][]; ar: string[][] };
  sections: Array<{
    heading: { en: string; ar: string };
    paragraphs: { en: string[]; ar: string[] };
    bullets?: { en: string[]; ar: string[] };
  }>;
  faqs: Array<{
    q: { en: string; ar: string };
    a: { en: string; ar: string };
  }>;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "riyadh-moving-cost-guide",
    title: {
      en: "How Much Does House Shifting Cost in Riyadh? (2026 Breakdown)",
      ar: "كم تكلفة نقل العفش داخل الرياض؟ جدول الأسعار الحقيقي 2026",
    },
    metaTitle: {
      en: "House Shifting Cost in Riyadh 2026 | Complete SAR Price Guide",
      ar: "كم تكلفة نقل العفش داخل الرياض؟ الأسعار بالتفصيل 2026",
    },
    metaDescription: {
      en: "Exact house shifting costs in Riyadh by home size (300–2,800+ SAR), what changes the price (stairs, Split ACs, packing), and how to get a fixed quote.",
      ar: "تعرف على تكلفة نقل العفش داخل الرياض حسب حجم الشقة أو الفيلا (300 إلى 2,800+ ريال) وما العوامل التي تغير السعر مثل السلالم والمكيفات والتغليف.",
    },
    category: { en: "Pricing & Planning", ar: "الأسعار والتخطيط" },
    readTime: { en: "5 min read", ar: "5 دقائق قراءة" },
    publishedAt: "2026-12-20",
    image: "/images/blog-moving-checklist.jpg",
    excerpt: {
      en: "A transparent breakdown of studio, 2BR, 3BR, and villa moving rates in Riyadh—plus the 4 factors that change your final quote.",
      ar: "دليل شفاف لتكلفة نقل الاستوديو والشقق والفلل بالرياض، مع العوامل الأربعة التي تؤثر على السعر النهائي.",
    },
    intro: {
      en: [
        "When planning house shifting in Riyadh, the first question most families ask is: how much will it actually cost, and what is included? Standard local moves inside Riyadh range from 300 SAR for a studio up to 2,800+ SAR for a multi-story villa.",
        "Below is the exact cost matrix used by Movers Packer Riyadh, along with the real variables—such as elevator availability, Split AC dismantling, and 3-layer packing—that affect your quote.",
      ],
      ar: [
        "عند التخطيط لعملية نقل عفش بالرياض، يكون السؤال الأول دائماً: كم التكلفة الفعلية وماذا يشمل السعر؟ تتراوح الأسعار داخل الرياض من 300 ريال للاستوديو وتصل إلى 2,800+ ريال للفلل الكبيرة.",
        "نستعرض في هذا الدليل جدول الأسعار الدقيق مع توضيح العوامل الحقيقية التي تزيد أو تقلل التكلفة مثل توفر المصعد، عدد مكيفات السبليت، ومستوى التغليف.",
      ],
    },
    tableTitle: {
      en: "Riyadh House Shifting Cost by Property Size (SAR)",
      ar: "جدول تكلفة نقل العفش داخل الرياض بالريال السعودي",
    },
    tableHeaders: {
      en: ["Property Size", "Recommended Truck", "Crew & Carpentry", "Estimated Cost"],
      ar: ["حجم المسكن", "نوع السيارة", "الطاقم والنجارين", "التكلفة التقديرية"],
    },
    tableRows: {
      en: [
        ["Studio / 1-Bedroom", "4.5m Closed Dyna", "3 Movers + Bed Assembly", "300 – 450 SAR"],
        ["2-Bedroom Apartment", "4.5m Closed Dyna", "3–4 Movers + 1 Carpenter", "450 – 650 SAR"],
        ["3-Bedroom Apartment", "6m Jumbo Dyna", "4–5 Movers + 1–2 Carpenters", "650 – 950 SAR"],
        ["Full Villa (4–6 BR)", "2x 6m Jumbo Dyna", "6+ Movers + 2 Carpenters", "1,500 – 2,800+ SAR"],
      ],
      ar: [
        ["استوديو / غرفة وصالة", "دينا مقفلة 4.5م", "3 عمال + فك وتركيب سرير", "300 – 450 ريال"],
        ["شقة غرفتين وصالة", "دينا مقفلة 4.5م", "3-4 عمال + نجار", "450 – 650 ريال"],
        ["شقة 3 غرف وصالة", "دينا جامبو 6م", "4-5 عمال + نجار غرف ومطابخ", "650 – 950 ريال"],
        ["فيلا كاملة (4-6 غرف)", "شاحنتين دينا جامبو 6م", "+6 عمال + 2 نجار", "1,500 – 2,800+ ريال"],
      ],
    },
    sections: [
      {
        heading: {
          en: "4 Factors That Change Your Moving Quote in Riyadh",
          ar: "4 عوامل تغير سعر نقل العفش في الرياض",
        },
        paragraphs: {
          en: [
            "Two 2-bedroom apartments can have different quotes depending on building access and technical add-ons. Sharing these details upfront ensures your WhatsApp quote stays 100% fixed.",
          ],
          ar: [
            "قد يختلف سعر نقل شقتين بنفس عدد الغرف بسبب طبيعة المبنى والخدمات الإضافية المطلوبة. توضيح هذه النقاط مسبقاً يضمن لك سعراً ثابتاً بدون أي مفاجآت.",
          ],
        },
        bullets: {
          en: [
            "Stairs vs. Elevator: Upper floors (3rd floor+) without a service elevator add ~100 SAR for extra labor.",
            "Split AC Units: Professional Freon lock-down, copper pipe removal, and reinstallation costs 120–160 SAR per unit.",
            "Full 3-Layer Packing: Adding reinforced cartons, bubble wrap, and stretch film for all kitchenware & glass adds 150–350 SAR.",
            "IKEA & Fitted Kitchens: Complex sliding wardrobes or marble kitchen countertops require dedicated carpentry time.",
          ],
          ar: [
            "المصعد مقابل السلالم: الأدوار العليا بدون مصعد تضيف قرابة 100 ريال للجهد الإضافي.",
            "مكيفات السبليت: فك وحبس الفريون وإعادة التركيب يكلف 120–160 ريال للمكيف الواحد.",
            "التغليف الكامل الثلاثي: توفير كراتين مقواة وبابلز وسترتش للأواني والزجاج يضيف 150–350 ريال.",
            "المطابخ ودواليب ايكيا: المطابخ التفصيل وقص الرخام والدواليب السحاب تحتاج وقت نجارة إضافياً.",
          ],
        },
      },
    ],
    faqs: [
      {
        q: { en: "Are packing boxes included in the base moving price?", ar: "هل الكراتين ومواد التغليف مشمولة في السعر الأساسي؟" },
        a: { en: "Basic furniture blankets and stretch wrap are included; full carton kits for kitchenware and fragile items are quoted clearly upfront.", ar: "البطانيات والسترتش الأساسي مشمول، بينما باقة الكراتين الكاملة للأواني والزجاج تُحدد بوضوح في التسعيرة." },
      },
      {
        q: { en: "Does moving on Friday or weekends cost more?", ar: "هل يرتفع سعر النقل يوم الجمعة أو في عطلة نهاية الأسبوع؟" },
        a: { en: "No, our rates stay consistent 7 days a week, though booking 1–2 days early is recommended for Friday slots.", ar: "لا، أسعارنا ثابتة طوال أيام الأسبوع، وننصح بالحجز قبلها بيوم لضمان موعد يوم الجمعة." },
      },
    ],
  },
  {
    slug: "dyna-vs-pickup-riyadh",
    title: {
      en: "Dyna or Pickup Truck: Which Size for Your Riyadh Move?",
      ar: "دينا أم وانيت نقل عفش بالرياض: أي حجم يناسب أثاثك؟",
    },
    metaTitle: {
      en: "Dyna vs Pickup Truck for Moving in Riyadh | Size & Cost Comparison",
      ar: "الفرق بين دينا نقل عفش ووانيت بالرياض | مقارنة الحجم والأسعار",
    },
    metaDescription: {
      en: "Compare 4.5m Closed Dyna, 6m Jumbo Dyna, and Express Wanait Pickup in Riyadh by capacity (m³), furniture fit, heat/dust protection, and SAR rates.",
      ar: "مقارنة شاملة بين دينا نقل عفش 4.5م ودينا جامبو 6م والوانيت السريع بالرياض من حيث السعة والحماية من الغبار والأسعار.",
    },
    category: { en: "Fleet & Vehicles", ar: "الأسطول والشاحنات" },
    readTime: { en: "4 min read", ar: "4 دقائق قراءة" },
    publishedAt: "2026-12-20",
    image: "/images/dyna-pickup.jpg",
    excerpt: {
      en: "Choosing between an Express Wanait Pickup and a Closed Box Dyna prevents multiple trips and protects upholstery from Riyadh dust.",
      ar: "كيف تختار بين الوانيت السريع والدينا المقفلة لتوفير المال وحماية أثاثك من حرارة وغبار الرياض.",
    },
    intro: {
      en: [
        "Booking a truck that is too small forces a second trip—doubling labor time and cost. Conversely, booking a 6m Jumbo Dyna for three sofas is unnecessary.",
        "Here is a side-by-side comparison of our three enclosed and express vehicles in Riyadh.",
      ],
      ar: [
        "اختيار سيارة أصغر من حجم أثاثك يضطرك لعمل رحلتين ويزيد التكلفة والوقت، كما أن حجز دينا جامبو لنقل غرفة واحدة غير اقتصادي.",
        "إليك مقارنة واضحة بين أحجام سيارات نقل العفش المتوفرة في الرياض.",
      ],
    },
    tableTitle: {
      en: "Dyna vs. Pickup Capacity & Price Comparison",
      ar: "مقارنة سعة وأسعار سيارات نقل العفش بالرياض",
    },
    tableHeaders: {
      en: ["Vehicle", "Cargo Volume", "Best For", "Starting Rate"],
      ar: ["نوع السيارة", "السعة التقريبية", "الأنسب لـ", "السعر التقديري"],
    },
    tableRows: {
      en: [
        ["Express Wanait Pickup", "Open/Covered Bed", "1–3 items, fridge, sofa, mattress", "180 – 300 SAR"],
        ["4.5m Closed Box Dyna", "~21 m³ (Enclosed)", "Studio, 1BR or 2BR apartment", "300 – 650 SAR"],
        ["6.0m Jumbo Closed Dyna", "~33 m³ (High-Roof)", "3BR apartment, villa, office", "650 – 950+ SAR"],
      ],
      ar: [
        ["وانيت نقل سريع", "صندوق مفتوح/مغطى", "1-3 قطع، ثلاجة، كنب، مرتبة", "180 – 300 ريال"],
        ["دينا مقفلة 4.5 متر", "~21 متر مكعب", "استوديو أو شقة 1-2 غرفة", "300 – 650 ريال"],
        ["دينا جامبو مقفلة 6 متر", "~33 متر مكعب", "شقة 3 غرف، فيلا، أو مكتب", "650 – 950+ ريال"],
      ],
    },
    sections: [
      {
        heading: {
          en: "Why Closed Box Dynas Matter in Riyadh Weather",
          ar: "لماذا الدينا المقفلة ضرورية في أجواء الرياض؟",
        },
        paragraphs: {
          en: [
            "Riyadh highways experience high summer heat and sudden dust gusts. Open pickups expose mattresses, velvet sofas, and electronics to UV damage and fine sand. For any full-room or apartment move, an enclosed, carpeted Dyna truck is always the safest choice.",
          ],
          ar: [
            "تتعرض طرق الرياض لحرارة الشمس المباشرة وموجات الغبار المفاجئة، مما قد يتلف المراتب والكنب والأجهزة في السيارات المكشوفة. لذلك تضمن الدينا المقفلة المبطنة وصول عفشك نظيفاً 100%.",
          ],
        },
      },
    ],
    faqs: [
      {
        q: { en: "Can a 4.5m Dyna fit inside narrow streets in Al Malaz or Al Olaya?", ar: "هل تدخل الدينا 4.5م في شوارع الملز والعليا الداخلية؟" },
        a: { en: "Yes, the 4.5m Dyna is compact enough for inner neighborhood lanes while holding a full 2-bedroom apartment.", ar: "نعم، دينا 4.5 متر مرنة ومناسبة للشوارع الداخلية وتستوعب أثاث شقة غرفتين بالكامل." },
      },
    ],
  },
  {
    slug: "split-ac-moving-cost-riyadh",
    title: {
      en: "Moving Split ACs in Riyadh: Freon Lock-Down & Costs",
      ar: "فك وتركيب مكيفات السبليت عند نقل العفش بالرياض: التكلفة والخطوات",
    },
    metaTitle: {
      en: "Moving Split ACs in Riyadh | Freon Lock-Down & Installation Cost",
      ar: "سعر فك وتركيب مكيفات سبليت بالرياض عند نقل العفش | حبس الفريون",
    },
    metaDescription: {
      en: "How certified HVAC technicians lock Freon gas before dismantling Split ACs during a Riyadh house move, plus exact per-unit pricing (120–180 SAR).",
      ar: "كيف يحفظ فني التكييف غاز الفريون أثناء فك مكيفات السبليت في الرياض، مع جدول الأسعار والتمديدات النحاسية.",
    },
    category: { en: "Technical Guides", ar: "أدلة فنية" },
    readTime: { en: "4 min read", ar: "4 دقائق قراءة" },
    publishedAt: "2026-12-20",
    image: "/images/service-ac.jpg",
    excerpt: {
      en: "Never let untrained helpers cut copper AC pipes—learn how proper Freon pump-down saves you 250+ SAR in gas refills.",
      ar: "تجنب تسريب الفريون وتلف الكمبروسر عبر الاستعانة بفني تكييف معتمد أثناء نقل العفش بالرياض.",
    },
    intro: {
      en: [
        "Split air conditioners are among the most valuable appliances in any Riyadh home. Cutting or loosening copper flare nuts without locking the refrigerant inside the outdoor compressor wastes Freon and risks compressor damage.",
      ],
      ar: [
        "تُعد مكيفات السبليت من أهم الأجهزة في منازل الرياض. فك المواسير النحاسية بدون حبس غاز الفريون داخل الوحدة الخارجية يؤدي لتسريب الغاز وتكاليف إعادة تعبئة باهظة.",
      ],
    },
    tableTitle: {
      en: "Split AC Moving & Reinstallation Rates (Riyadh)",
      ar: "أسعار فك وتركيب مكيفات السبليت بالرياض",
    },
    tableHeaders: {
      en: ["Service Item", "What Is Included", "Typical Rate"],
      ar: ["نوع الخدمة", "التفاصيل المشمولة", "التكلفة التقديرية"],
    },
    tableRows: {
      en: [
        ["Split AC Dismantle + Reinstall", "Freon pump-down, mount, pressure test", "120 – 180 SAR / unit"],
        ["Copper Pipe Extension (if needed)", "Insulated American copper piping", "60 – 90 SAR / meter"],
        ["Freon Gas Top-Up (R410A / R22)", "Only if unit was previously low", "120 – 180 SAR"],
      ],
      ar: [
        ["فك + حبس فريون + إعادة تركيب", "تأمين الغاز وتثبيت الوحدة وفحص التبريد", "120 – 180 ريال / مكيف"],
        ["تمديد مواسير نحاس إضافية", "نحاس أمريكي معزول (عند الحاجة)", "60 – 90 ريال / متر"],
        ["تعبئة غاز فريون (عند النقص)", "فحص الضغط وتزويد الفريون الأصلي", "120 – 180 ريال"],
      ],
    },
    sections: [
      {
        heading: {
          en: "3-Step Safe AC Relocation Checklist",
          ar: "خطوات نقل المكيفات بأمان",
        },
        paragraphs: {
          en: [
            "Our HVAC technician runs the unit in cooling mode, closes the high-pressure valve to pump all Freon back into the condenser, seals the copper ends against dust, and vacuum-tests the lines after reinstallation.",
          ],
          ar: [
            "يقوم الفني بتشغيل المكيف على وضع التبريد وحبس الفريون بالكامل في الوحدة الخارجية، ثم يغلق أطراف المواسير لحمايتها من الغبار ويعيد تركيبها وفحص التبريد في المنزل الجديد.",
          ],
        },
      },
    ],
    faqs: [
      {
        q: { en: "Can your moving crew dismantle and reinstall Split ACs on the same day?", ar: "هل يتم فك وتركيب المكيفات في نفس يوم نقل العفش؟" },
        a: { en: "Yes, our HVAC technician accompanies the moving crew so your bedrooms are cooled the same evening.", ar: "نعم، يرافق فني التكييف فريق النقل لتركيب المكيفات وتشغيلها في نفس اليوم." },
      },
    ],
  },
  {
    slug: "choose-moving-company-riyadh",
    title: {
      en: "How to Choose a Moving Company in Riyadh & Avoid Surprise Charges",
      ar: "كيف تختار شركة نقل عفش بالرياض وتتجنب التكاليف الخفية؟",
    },
    metaTitle: {
      en: "How to Choose Movers in Riyadh | Avoid Damage & Hidden Fees",
      ar: "كيف تختار أفضل شركة نقل عفش بالرياض بدون رسوم خفية؟",
    },
    metaDescription: {
      en: "Practical checklist for hiring reliable movers and packers in Riyadh: enclosed trucks, written SAR quotes, carpentry skills, and packing verification.",
      ar: "نصائح عملية لاختيار شركة نقل عفش موثوقة بالرياض: التأكد من الدينا المقفلة، التسعير المكتوب، وخبرة النجارين.",
    },
    category: { en: "Consumer Guide", ar: "نصائح للعملاء" },
    readTime: { en: "4 min read", ar: "4 دقائق قراءة" },
    publishedAt: "2026-12-20",
    image: "/images/crew-team.jpg",
    excerpt: {
      en: "5 simple checks before booking any mover in Riyadh—so your quote, truck size, and furniture safety are guaranteed.",
      ar: "5 خطوات بسيطة تضمن لك تجربة نقل عفش آمنة بالرياض بدون أي رسوم مفاجئة.",
    },
    intro: {
      en: [
        "Many homeowners in Riyadh get caught by ultra-low phone quotes that double once the truck arrives. Knowing what to verify before booking protects both your furniture and your budget.",
      ],
      ar: [
        "يقع البعض في فخ الأسعار الوهمية المنخفضة عبر الهاتف والتي تتضاعف عند وصول العمال. التحقق من النقاط التالية يحمي أثاثك وميزانيتك.",
      ],
    },
    tableTitle: {
      en: "Pre-Booking Verification Checklist",
      ar: "قائمة التحقق قبل حجز شركة نقل العفش",
    },
    tableHeaders: {
      en: ["Check Item", "What to Confirm", "Why It Matters"],
      ar: ["نقطة التحقق", "ما يجب التأكد منه", "الأهمية"],
    },
    tableRows: {
      en: [
        ["Written WhatsApp Quote", "Total SAR price + floor/AC included", "Prevents surprise add-on fees"],
        ["Closed Box Dyna", "Confirm enclosed, carpeted truck", "Protects from Riyadh sun & dust"],
        ["Dedicated Carpenters", "Included for IKEA/wardrobes/kitchens", "Prevents stripped screws & wobble"],
      ],
      ar: [
        ["تسعيرة مكتوبة بالواتساب", "السعر الإجمالي شامل الدور والمكيفات", "يمنع أي زيادة مفاجئة عند الدفع"],
        ["دينا صندوق مقفل", "التأكد من تغطية الشاحنة وتبطينها", "يحمي الأثاث من الغبار والشمس"],
        ["نجارون متخصصون", "توفر نجار لغرف النوم وايكيا", "يحافظ على سلامة الدواليب والمفصلات"],
      ],
    },
    sections: [
      {
        heading: {
          en: "Send Photos or Video for an Accurate Quote",
          ar: "أرسل صوراً أو فيديو قصيراً للحصول على تسعيرة دقيقة",
        },
        paragraphs: {
          en: [
            "Sending 4–5 quick WhatsApp photos of your rooms lets a coordinator assign the exact Dyna size and crew count—guaranteeing a fixed rate.",
          ],
          ar: [
            "إرسال صور سريعة للغرف عبر الواتساب يساعد المنسق على تحديد حجم الدينا وعدد العمال بدقة وتثبيت السعر النهائي.",
          ],
        },
      },
    ],
    faqs: [
      {
        q: { en: "When should I book my move in Riyadh?", ar: "متى يفضل حجز موعد نقل العفش في الرياض؟" },
        a: { en: "Booking 24–48 hours ahead secures your preferred morning slot, though we also handle same-day urgent moves.", ar: "يفضل الحجز قبل 24-48 ساعة لضمان الموعد الصباحي، كما نوفر خدمة النقل الفوري في نفس اليوم." },
      },
    ],
  },
  {
    slug: "apartment-moving-checklist-riyadh",
    title: {
      en: "Apartment Moving Checklist in Riyadh: 7 Days Before to Moving Day",
      ar: "جدول تجهيز ونقل الشقق بالرياض: خطة 7 أيام قبل يوم النقل",
    },
    metaTitle: {
      en: "Apartment Moving Checklist Riyadh | 7-Day Step-by-Step Guide",
      ar: "جدول تجهيز ونقل الشقق بالرياض | خطة 7 أيام بدون توتر",
    },
    metaDescription: {
      en: "Step-by-step apartment moving checklist for Riyadh residents: Ejar handover, SEC electricity transfer, AC booking, packing boxes, and moving-day timing.",
      ar: "دليل عملي خطوة بخطوة لتجهيز نقل الشقق بالرياض: تسليم عقد إيجار، نقل فاتورة الكهرباء، حجز الدينا، وترقيم الكراتين.",
    },
    category: { en: "Moving Checklists", ar: "قوائم التجهيز" },
    readTime: { en: "5 min read", ar: "5 دقائق قراءة" },
    publishedAt: "2026-12-25",
    image: "/images/riyadh-south-west.jpg",
    excerpt: {
      en: "Don't forget utility transfers, elevator booking, or AC dismantling—follow this 7-day Riyadh apartment moving timeline.",
      ar: "خطة منظمة لمدة أسبوع قبل يوم النقل تغطي تجهيز الكراتين، حجز الدينا، فك المكيفات، ونقل الخدمات.",
    },
    intro: {
      en: [
        "Most moving-day stress in Riyadh comes from last-minute surprises: an unbooked building elevator, forgotten Split AC dismantling, or unpacking kitchen boxes at midnight without knowing which carton holds the kettle.",
        "Follow this 7-day timeline tailored for Riyadh apartment tenants and families.",
      ],
      ar: [
        "يحدث التوتر يوم النقل غالباً بسبب نسيان تفاصيل بسيطة مثل حجز مصعد العمارة أو ترتيب كراتين المطبخ أو حجز فني التكييف.",
        "اتبع هذا الجدول العملي المصمم لسكان الشقق في الرياض لإتمام الانتقال بسلاسة.",
      ],
    },
    tableTitle: {
      en: "7-Day Riyadh Apartment Moving Timeline",
      ar: "جدول الـ 7 أيام لتجهيز نقل الشقة بالرياض",
    },
    tableHeaders: {
      en: ["Timeline", "Key Tasks", "Pro Tip"],
      ar: ["التوقيت", "المهام الأساسية", "نصيحة عملية"],
    },
    tableRows: {
      en: [
        ["7 Days Before", "Declutter unused items; send room photos for fixed quote", "Book morning slot (8–9 AM) to beat Riyadh heat"],
        ["4 Days Before", "Pack off-season clothes, books, and spare linens", "Label every box by destination room"],
        ["2 Days Before", "Confirm building lift & parking access; schedule Split AC tech", "Defrost refrigerator 24h before moving"],
        ["Moving Day", "Keep passports, gold, and laptops with you personally", "Do a final room-by-room check before truck leaves"],
      ],
      ar: [
        ["قبل 7 أيام", "فرز الأغراض غير المستخدمة وإرسال صور الغرف للتسعير", "احجز الموعد الصباحي (8-9 صباحاً) لتفادي الحر"],
        ["قبل 4 أيام", "تعبئة الملابس الموسمية والكتب والمفارش", "اكتب اسم الغرفة على كل كرتونة"],
        ["قبل يومين", "تأكيد مصعد العمارة وموعد فني التكييف", "افصل الثلاجة قبل النقل بـ 24 ساعة"],
        ["يوم النقل", "الاحتفاظ بالأوراق الرسمية والمجوهرات واللابتوب معك", "تفقد جميع الغرف والخزائن قبل المغادرة"],
      ],
    },
    sections: [
      {
        heading: {
          en: "Essentials Bag for Your First Night",
          ar: "حقيبة الأساسيات لليلة الأولى",
        },
        paragraphs: {
          en: [
            "Pack one clearly marked overnight bag with chargers, toiletries, prayer mats, kids' essentials, and basic coffee/tea supplies so you never have to dig through 20 boxes on your first night.",
          ],
          ar: [
            "جهز حقيبة منفصلة لليلة الأولى تحتوي على الشواحن، مستلزمات الأطفال، سجادات الصلاة، وأدوات القهوة والشاي لكي لا تضطر لفتح الكراتين في أول مساء.",
          ],
        },
      },
    ],
    faqs: [
      {
        q: { en: "Should I empty dresser drawers before the movers arrive?", ar: "هل يجب إفراغ أدراج التسريحة والدواليب قبل وصول العمال؟" },
        a: { en: "Yes—emptying drawers prevents wood joints from straining during lifting and keeps small items from shifting.", ar: "نعم، إفراغ الأدراج يحافظ على سلامة الخشب والمفصلات أثناء الحمل ويمنع تناثر الأغراض." },
      },
    ],
  },
  {
    slug: "summer-heat-moving-riyadh",
    title: {
      en: "Moving in Riyadh Summer Heat: Protecting Furniture, Fridges & Electronics",
      ar: "نصائح نقل الأثاث والأجهزة في حرارة الصيف بالرياض",
    },
    metaTitle: {
      en: "Moving in Riyadh Summer Heat | Protect Furniture & Appliances",
      ar: "نقل عفش بالرياض في الصيف | كيف تحمي الأثاث والأجهزة من الحرارة؟",
    },
    metaDescription: {
      en: "How to protect leather sofas, refrigerators, TVs, and wooden wardrobes when moving in Riyadh's 45°C+ summer heat. Enclosed Dyna & timing guide.",
      ar: "دليل حماية الكنب والخشب والثلاجات والشاشات عند نقل العفش في صيف الرياض الحار (45+ درجة) وأهمية الدينا المقفلة.",
    },
    category: { en: "Seasonal Tips", ar: "نصائح موسمية" },
    readTime: { en: "4 min read", ar: "4 دقائق قراءة" },
    publishedAt: "2026-12-25",
    image: "/images/riyadh-north-east.jpg",
    excerpt: {
      en: "45°C+ sunlight and hot metal truck beds can warp wood and damage electronics—here is how to move safely in Riyadh's summer.",
      ar: "أشعة الشمس المباشرة وحرارة الصيف قد تؤذي الجلود والأجهزة؛ تعرف على أفضل أوقات النقل وطرق الحماية.",
    },
    intro: {
      en: [
        "Between May and September, Riyadh afternoon temperatures routinely exceed 45°C. Moving furniture in an open pickup under direct sun can fade upholstery, soften adhesives on laminated wardrobes, and overheat sensitive electronics.",
      ],
      ar: [
        "بين شهري مايو وسبتمبر تتجاوز درجات الحرارة في الرياض 45 درجة مئوية، ونقل الأثاث في سيارات مكشوفة قد يتلف الجلود والأجهزة والخشب المضغوط.",
      ],
    },
    tableTitle: {
      en: "Summer Heat Risks & Protection Matrix (Riyadh)",
      ar: "مخاطر حرارة الصيف وطرق الحماية أثناء النقل",
    },
    tableHeaders: {
      en: ["Item Type", "Summer Risk", "Our Protection Standard"],
      ar: ["نوع القطعة", "خطر الحرارة", "طريقة الحماية المعتمدة"],
    },
    tableRows: {
      en: [
        ["Leather & Velvet Sofas", "UV fading & dust staining", "Stretch wrap + insulated closed Dyna"],
        ["Refrigerators & Freezers", "Compressor oil displacement", "Upright load + wait 4–6h before plugging in"],
        ["LED / OLED TVs", "Heat warping on screens", "Early morning / evening move in padded crate"],
      ],
      ar: [
        ["الكنب الجلد والمخمل", "بهتان اللون وتراكم الغبار", "تغليف سترتش + دينا مقفلة ومعزولة"],
        ["الثلاجات والفريزرات", "تحرك زيت الكمبروسر", "نقل رأسي + الانتظار 4-6 ساعات قبل التشغيل"],
        ["الشاشات الذكية", "تأثر الشاشة بالحرارة", "النقل صباحاً أو مساءً داخل كرتون مبطن"],
      ],
    },
    sections: [
      {
        heading: {
          en: "Best Time Windows for Summer Moves in Riyadh",
          ar: "أفضل أوقات نقل العفش في صيف الرياض",
        },
        paragraphs: {
          en: [
            "Book either early morning (6:30 AM – 10:30 AM) or evening (after 6:00 PM) when ambient temperatures are lower and crews work at peak efficiency.",
          ],
          ar: [
            "يُنصح بحجز النقل في الصباح الباكر (6:30 – 10:30 صباحاً) أو في الفترة المسائية (بعد 6:00 مساءً) حيث تكون الأجواء ألطف وأسرع في الإنجاز.",
          ],
        },
      },
    ],
    faqs: [
      {
        q: { en: "How long should I wait before turning on my fridge after a summer move?", ar: "كم ساعة يجب الانتظار قبل تشغيل الثلاجة بعد نقلها؟" },
        a: { en: "Let the refrigerator stand upright for 4 to 6 hours before plugging it in so compressor oil settles properly.", ar: "يُفضل ترك الثلاجة قائمة لمدة 4 إلى 6 ساعات قبل توصيلها بالكهرباء ليستقر زيت الكمبروسر." },
      },
    ],
  },
];

