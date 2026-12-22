export interface TranslationContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
  };
  topBar: {
    phoneText: string;
    hoursText: string;
    locationText: string;
    langName: string;
  };
  nav: {
    services: string;
    fleet: string;
    districts: string;
    process: string;
    faq: string;
    contact: string;
    quoteBtn: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    callNowBtn: string;
    whatsappBtn: string;
    viewServicesBtn: string;
    stats: {
      moves: string;
      movesLabel: string;
      satisfaction: string;
      satisfactionLabel: string;
      coverage: string;
      coverageLabel: string;
      crew: string;
      crewLabel: string;
    };
    badges: {
      b1: string;
      b2: string;
      b3: string;
      b4: string;
    };
  };
  services: {
    tagline: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      desc: string;
      features: string[];
      tag: string;
    }>;
  };
  districts: {
    tagline: string;
    title: string;
    subtitle: string;
    coverageNote: string;
    zones: Array<{
      region: string;
      neighborhoods: string[];
      highlight: string;
    }>;
  };
  fleet: {
    tagline: string;
    title: string;
    subtitle: string;
    vehicles: Array<{
      name: string;
      capacity: string;
      idealFor: string;
      features: string[];
    }>;
  };
  process: {
    tagline: string;
    title: string;
    subtitle: string;
    steps: Array<{
      stepNumber: string;
      title: string;
      desc: string;
    }>;
  };
  testimonials: {
    tagline: string;
    title: string;
    subtitle: string;
    reviews: Array<{
      name: string;
      location: string;
      text: string;
      service: string;
      stars: number;
    }>;
  };
  faq: {
    tagline: string;
    title: string;
    subtitle: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  contact: {
    tagline: string;
    title: string;
    subtitle: string;
    form: {
      name: string;
      phone: string;
      service: string;
      fromDistrict: string;
      toDistrict: string;
      message: string;
      submitBtn: string;
      successMessage: string;
    };
    directCards: {
      callTitle: string;
      callSubtitle: string;
      callBtn: string;
      waTitle: string;
      waSubtitle: string;
      waBtn: string;
      hoursTitle: string;
      hoursVal: string;
      locTitle: string;
      locVal: string;
    };
  };
  footer: {
    aboutText: string;
    quickLinks: string;
    servicesTitle: string;
    coverageTitle: string;
    contactInfo: string;
    allRightsReserved: string;
    ksaNote: string;
  };
}

export const translations: Record<"en" | "ar", TranslationContent> = {
  en: {
    meta: {
      title: "Movers Packer Riyadh | Movers and Packers in Riyadh",
      description:
        "Movers Packer Riyadh offers reliable house shifting in Riyadh, villa movers and packers Riyadh, office relocation services Riyadh, and furniture moving and packing Riyadh. Call +966 53 047 4908.",
      keywords:
        "movers and packers in riyadh, house shifting in riyadh, villa movers and packers riyadh, office relocation services riyadh, furniture moving and packing riyadh, olaya mover packer, mover packer in malaz, mover packer in narjis",
    },
    topBar: {
      phoneText: "+966 53 047 4908",
      hoursText: "24/7 Moving Dispatch",
      locationText: "Al Olaya, Riyadh & 16 Regional Governorates",
      langName: "العربية",
    },
    nav: {
      services: "Services",
      fleet: "Fleet",
      districts: "Districts & Cities",
      process: "How It Works",
      faq: "FAQ",
      contact: "Contact",
      quoteBtn: "Get Free Quote",
    },
    mobileBar: {
      call: "Call 0530474908",
      whatsapp: "WhatsApp Quote",
    },
    hero: {
      badge: "Movers Packer Riyadh • 24/7 Insured Relocation",
      titleLine1: "Movers and Packers in Riyadh",
      titleLine2: "Safe, Fast & Stress-Free",
      subtitle:
        "From house shifting in Riyadh and luxury villa movers to corporate office relocation services and furniture moving and packing — we deliver zero-damage precision across Al Olaya, Al Malaz, Al Narjis, KAFD, and all Riyadh governorates.",
      callNowBtn: "Call +966 53 047 4908",
      whatsappBtn: "WhatsApp Instant Quote",
      viewServicesBtn: "Explore Services",
      stats: {
        moves: "100+",
        movesLabel: "Successful Moves",
        satisfaction: "4.9/5",
        satisfactionLabel: "Client Rating",
        coverage: "36+",
        coverageLabel: "Districts & Cities",
        crew: "25 Min",
        crewLabel: "Avg. Dispatch",
      },
      badges: {
        b1: "Master Carpenters",
        b2: "3-Layer Bubble Wrap",
        b3: "Closed Dyna Trucks",
        b4: "100% Insured",
      },
    },
    services: {
      tagline: "Complete Relocation Solutions",
      title: "Specialized Movers and Packers in Riyadh",
      subtitle:
        "Every move is planned around your timeline, furniture value, and building access — handled by trained crews, master carpenters, and enclosed Dyna trucks.",
      items: [
        {
          id: "residential-moving",
          title: "House Shifting in Riyadh",
          desc: "Seamless door-to-door apartment, studio, and family home shifting in Riyadh with full dismantling, protective wrapping, and room-by-room placement.",
          features: [
            "Dedicated crew for apartments & duplexes",
            "Bedroom, wardrobe & curtain reinstallation",
            "Labeled cartons for kitchenware & fragile items",
            "Clean enclosed Dyna trucks for dust protection",
          ],
          tag: "Most Popular",
        },
        {
          id: "villa-movers",
          title: "Villa Movers and Packers Riyadh",
          desc: "White-glove villa movers and packers in Riyadh for large compounds, majlis halls, marble dining tables, chandeliers, and outdoor patio sets.",
          features: [
            "Multi-truck fleet & 6+ trained movers",
            "Custom crating for marble, glass & antiques",
            "Floor runners & corner guards during loading",
            "Same-day full-villa setup & alignment",
          ],
          tag: "White-Glove",
        },
        {
          id: "commercial-office-relocation",
          title: "Office Relocation Services Riyadh",
          desc: "Zero-downtime office relocation services in Riyadh across KAFD, Al Olaya, and Al Murabba — scheduled overnight or on weekends.",
          features: [
            "IT workstations, servers & printer crating",
            "Modular conference tables & cubicles",
            "Color-coded department & archive labeling",
            "Weekend & after-hours corporate execution",
          ],
          tag: "Corporate",
        },
        {
          id: "furniture-assembly",
          title: "Furniture Moving and Packing Riyadh",
          desc: "Expert furniture moving and packing in Riyadh featuring IKEA, Italian, and custom wood carpentry alongside 3-layer shock-absorbing wrap.",
          features: [
            "Heavy-duty bubble wrap, foam & stretch film",
            "IKEA, HomeBox & custom wardrobe assembly",
            "Kitchen cabinet & marble counter refitting",
            "Door & hinge laser-level calibration",
          ],
          tag: "Master Carpenters",
        },
        {
          id: "ac-installation-removal",
          title: "Split AC Removal & Reinstallation",
          desc: "Certified HVAC technicians safely lock in Freon refrigerant, dismount indoor/outdoor Split AC units, and reinstall them at your new Riyadh home.",
          features: [
            "Zero-leak Freon pump-down & pressure check",
            "Copper piping insulation & wall mounting",
            "Window & cassette AC unit handling",
            "Full cooling performance test after setup",
          ],
          tag: "HVAC Techs",
        },
        {
          id: "intercity-moving",
          title: "Riyadh Governorates & Intercity Moving",
          desc: "Direct enclosed Dyna transport from Riyadh city to all 16 Riyadh Province governorates (Al Kharj, Al Majma'ah, Ad Dawadimi) and across KSA.",
          features: [
            "Daily trips to Al Kharj, Diriyah & Al Zulfi",
            "Long-distance GPS-tracked enclosed trucks",
            "Moisture-sealed & strap-locked cargo",
            "Fixed upfront pricing with zero hidden fees",
          ],
          tag: "Regional & KSA",
        },
      ],
    },
    districts: {
      tagline: "Complete Riyadh & Regional Coverage",
      title: "Serving 20 Riyadh Districts & 16 Governorates",
      subtitle:
        "Whether you need an Olaya mover packer, a mover packer in Malaz, or a mover packer in Narjis — our trucks are stationed nearby for 25-minute arrival.",
      coverageNote:
        "All 20 Riyadh districts and 16 Riyadh Province governorates are covered 24/7 with zero extra distance surcharge inside Riyadh city.",
      zones: [
        {
          region: "North & Central Riyadh (Olaya, KAFD, Narjis)",
          neighborhoods: [
            "Al Olaya (Olaya Mover Packer)",
            "King Abdullah Financial District (KAFD)",
            "Al Narjis (Mover Packer in Narjis)",
            "Al Yasmin",
            "Al Sahafa",
            "Al Wurud",
            "Al Murabba",
            "Diriyah",
          ],
          highlight: "Stationed on King Fahd & Anas Bin Malik Rd — 20 min arrival",
        },
        {
          region: "East & Old Riyadh (Malaz, Rawdah, Hamra)",
          neighborhoods: [
            "Al Malaz (Mover Packer in Malaz)",
            "Al Rawdah",
            "Al Hamra",
            "Al Yarmuk",
            "Al Qadisiyah",
            "Al Naseem",
            "Al Sulai",
            "Al Batha",
          ],
          highlight: "Rapid dispatch along Khurais Rd & Eastern Ring Rd",
        },
        {
          region: "South & West Riyadh",
          neighborhoods: [
            "Al Shifa",
            "Al Aziziyah",
            "Al Faisaliyyah",
            "Al Mansourah",
            "Al Olaya South",
            "Al Malaz South",
          ],
          highlight: "Dedicated residential & family villa crews 24/7",
        },
        {
          region: "Riyadh Region Governorates (16 Cities)",
          neighborhoods: [
            "Al Kharj",
            "Ad Diriyah",
            "Al Majma'ah",
            "Ad Dawadimi",
            "Al Quway'iyah",
            "Afif",
            "Al Zulfi",
            "Shaqra",
            "Hawtat Bani Tamim",
            "Al Aflaj (Layla)",
            "Wadi ad-Dawasir",
            "Al Hariq",
            "Al Muzahimiyah",
            "Rumah",
            "Thadiq",
            "Huraymila",
          ],
          highlight: "Direct enclosed Dyna routes from Riyadh to all 16 governorates",
        },
      ],
    },
    fleet: {
      tagline: "Modern Enclosed Moving Fleet",
      title: "Weatherproof Dyna Trucks Built for Riyadh",
      subtitle:
        "Every Movers Packer Riyadh truck is enclosed, heat-insulated, carpeted, and equipped with heavy-duty ratchet straps to protect your furniture.",
      vehicles: [
        {
          name: "Closed Box Dyna (4.5m Standard)",
          capacity: "1–2 Bedroom Apartments",
          idealFor: "House shifting in Riyadh, studio flats & Olaya apartments",
          features: [
            "Padded wooden walls & clean carpeted floor",
            "Dust-proof & heat-shielded cargo box",
            "Includes 3 movers + 1 master carpenter",
          ],
        },
        {
          name: "Jumbo Closed Dyna (6.0m Heavy)",
          capacity: "3–5 Bedroom Villas & Offices",
          idealFor: "Villa movers and packers Riyadh & corporate offices",
          features: [
            "High-roof clearance for tall wardrobes & safes",
            "Hydraulic lift-gate & heavy-duty dollies",
            "Includes 5 movers + 2 master carpenters",
          ],
        },
        {
          name: "Rapid Pickup / Wanait Express",
          capacity: "Single Items & Urgent Moves",
          idealFor: "Appliances, sofas, mattresses & same-hour delivery",
          features: [
            "25-minute arrival in Malaz, Olaya & Narjis",
            "Waterproof tarpaulin & corner blankets",
            "Ideal for single-room or student moves",
          ],
        },
      ],
    },
    process: {
      tagline: "4-Step Relocation Standard",
      title: "How Movers Packer Riyadh Works",
      subtitle: "A disciplined, transparent workflow designed for speed, safety, and peace of mind.",
      steps: [
        {
          stepNumber: "01",
          title: "Instant Survey & Fixed Quote",
          desc: "Share your move details or photos on WhatsApp (+966 53 047 4908) and receive a binding, all-inclusive quote in minutes.",
        },
        {
          stepNumber: "02",
          title: "Precision Dismantling & 3-Layer Packing",
          desc: "Our carpenters dismantle beds, wardrobes, and kitchens while packers wrap every piece in bubble wrap, foam, and reinforced cartons.",
        },
        {
          stepNumber: "03",
          title: "Protected Loading & Enclosed Transit",
          desc: "Items are loaded systematically into padded, enclosed Dyna trucks and secured with heavy-duty straps for smooth transit.",
        },
        {
          stepNumber: "04",
          title: "Reassembly, Alignment & Handover",
          desc: "We reassemble furniture, reinstall Split ACs, level every cabinet door, and remove all packing debris before handover.",
        },
      ],
    },
    testimonials: {
      tagline: "Verified Riyadh Reviews",
      title: "Trusted by Families & Businesses Across Riyadh",
      subtitle: "Real feedback from homeowners, villa residents, and office managers we relocated.",
      reviews: [
        {
          name: "Faisal Al-Qahtani",
          location: "Al Narjis, North Riyadh",
          text: "Booked Movers Packer Riyadh as our mover packer in Narjis for a 4-bedroom villa. Their carpenters reassembled our IKEA wardrobes and marble dining table without a single mark.",
          service: "Villa Movers & Packers",
          stars: 5,
        },
        {
          name: "Tariq Al-Harbi",
          location: "Al Olaya, Central Riyadh",
          text: "Best Olaya mover packer experience we have had. They moved our 18-desk office near KAFD over Friday weekend and had every workstation ready by Sunday morning.",
          service: "Office Relocation Services",
          stars: 5,
        },
        {
          name: "Noura Al-Otaibi",
          location: "Al Malaz, Riyadh",
          text: "Fast, polite, and very organized. I searched for a reliable mover packer in Malaz and they arrived in 25 minutes with clean closed trucks and plenty of bubble wrap.",
          service: "House Shifting in Riyadh",
          stars: 5,
        },
        {
          name: "Khalid Al-Dosari",
          location: "KAFD, Riyadh",
          text: "Our executive apartment move into KAFD was handled with extreme care. Floor mats were laid everywhere and glass cabinets were crated in 3-layer bubble wrap.",
          service: "Furniture Moving & Packing",
          stars: 5,
        },
        {
          name: "Sara Al-Mansour",
          location: "Al Yasmin, North Riyadh",
          text: "They dismantled our fitted kitchen and two bedrooms in Al Yasmin and reassembled everything perfectly in our new duplex the same evening.",
          service: "Villa Movers & Packers",
          stars: 5,
        },
        {
          name: "Omar Al-Shehri",
          location: "Al Sahafa, Riyadh",
          text: "Zero hidden charges! The WhatsApp quote matched the final invoice to the Riyal. Cleanest enclosed Dyna truck I have seen in Riyadh.",
          service: "House Shifting in Riyadh",
          stars: 5,
        },
        {
          name: "Reem Al-Zahrani",
          location: "Al Rawdah, East Riyadh",
          text: "Their HVAC technician locked in the Freon on 4 Split AC units before dismantling and reinstalled them cleanly in Al Rawdah. Cooling works like new.",
          service: "Split AC & House Shifting",
          stars: 5,
        },
        {
          name: "Ahmed Al-Ghamdi",
          location: "Diriyah, Riyadh",
          text: "Moved a full 5-bedroom family villa in Diriyah. Six movers, two master carpenters, and two 6m Jumbo Dyna trucks finished the entire job in 6 hours.",
          service: "Villa Movers & Packers",
          stars: 5,
        },
        {
          name: "Maha Al-Subaie",
          location: "Al Hamra, Riyadh",
          text: "Every single kitchen box was labeled by room. Nothing chipped, nothing scratched. Truly the most dependable movers and packers in Riyadh.",
          service: "Furniture Moving & Packing",
          stars: 5,
        },
        {
          name: "Yasser Al-Mutairi",
          location: "Al Wurud, Riyadh",
          text: "Used Movers Packer Riyadh for a clinic relocation near Al Wurud. Medical desks and IT servers arrived intact and on schedule.",
          service: "Office Relocation Services",
          stars: 5,
        },
        {
          name: "Abdullah Al-Anazi",
          location: "Al Yarmuk, Riyadh",
          text: "Same-day booking at 10 AM and the crew was at our gate in Al Yarmuk by 10:25 AM. Hardworking, respectful, and very skilled with sliding wardrobes.",
          service: "House Shifting in Riyadh",
          stars: 5,
        },
        {
          name: "Huda Al-Shammari",
          location: "Al Shifa, South Riyadh",
          text: "Very reasonable pricing for a 3-bedroom apartment shift in Al Shifa. They brought plenty of cartons and stretch film at no surprise cost.",
          service: "House Shifting in Riyadh",
          stars: 5,
        },
        {
          name: "Badr Al-Rashed",
          location: "Al Kharj Governorate",
          text: "Relocated our family home from Al Murabba in Riyadh to Al Kharj. Smooth enclosed highway transport and full bedroom assembly on arrival.",
          service: "Governorates Moving",
          stars: 5,
        },
        {
          name: "Lina Al-Sulaiman",
          location: "Al Qadisiyah, Riyadh",
          text: "Their carpenters fixed a wobbly IKEA wardrobe hinge while reassembling it in our new home in Al Qadisiyah. Attention to detail is 10/10.",
          service: "Carpentry & IKEA Assembly",
          stars: 5,
        },
        {
          name: "Saud Al-Tamimi",
          location: "Al Majma'ah Governorate",
          text: "Booked a private closed Dyna from Al Naseem to Al Majma'ah. Arrived right on time with every piece strapped and dust-free.",
          service: "Governorates Moving",
          stars: 5,
        },
      ],
    },
    faq: {
      tagline: "Answers & Transparency",
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about pricing, packing materials, and scheduling in Riyadh.",
      items: [
        {
          q: "How much do movers and packers in Riyadh charge?",
          a: "House shifting in Riyadh starts from 300–450 SAR for studios, 450–650 SAR for 2-bedroom apartments, 650–950 SAR for 3-bedroom apartments, and 1,500–2,800+ SAR for full villas. All quotes include enclosed Dyna trucks, crew, and carpentry.",
        },
        {
          q: "Do you cover Al Olaya, Al Malaz, Al Narjis, and Riyadh governorates?",
          a: "Yes. We have dedicated crews for Olaya mover packer requests, mover packer in Malaz, mover packer in Narjis, all 20 major Riyadh districts, and all 16 Riyadh Region governorates including Al Kharj, Al Majma'ah, and Ad Dawadimi.",
        },
        {
          q: "Are packing materials and furniture assembly included?",
          a: "Yes. Our furniture moving and packing Riyadh packages include 3-layer bubble wrap, stretch film, reinforced cartons, and master carpenters for IKEA, Turkish, and Italian bedrooms and kitchens.",
        },
        {
          q: "Can you handle weekend or overnight office relocation services in Riyadh?",
          a: "Absolutely. We schedule corporate and office relocation services in Riyadh after-hours or on Fridays/Saturdays so your business experiences zero operational downtime.",
        },
        {
          q: "Do you provide a guarantee against scratches or damage?",
          a: "Yes, Movers Packer Riyadh provides a 100% safety guarantee backed by padded enclosed Dyna trucks, corner protectors, and trained handling crews.",
        },
      ],
    },
    contact: {
      tagline: "24/7 Direct Dispatch",
      title: "Book Your Move in Riyadh Today",
      subtitle: "Call +966 53 047 4908 or send your move details on WhatsApp for an instant fixed quote.",
      form: {
        name: "Your Full Name",
        phone: "Mobile / WhatsApp Number",
        service: "Select Relocation Service",
        fromDistrict: "Pickup District / City",
        toDistrict: "Drop-off District / City",
        message: "Apartment/Villa size or special items (e.g., 3BR Villa, Split AC)",
        submitBtn: "Send Quote Request via WhatsApp",
        successMessage: "Redirecting to WhatsApp with your moving details...",
      },
      directCards: {
        callTitle: "Direct Phone Line",
        callSubtitle: "Speak directly with our Riyadh dispatch coordinator 24/7.",
        callBtn: "Call +966 53 047 4908",
        waTitle: "Instant WhatsApp Quote",
        waSubtitle: "Send photos or room count for a fixed price in 5 minutes.",
        waBtn: "Chat on WhatsApp",
        hoursTitle: "Operating Hours",
        hoursVal: "24/7 — Including Weekends & Holidays",
        locTitle: "Service Hub",
        locVal: "Al Olaya, Riyadh • All 20 Districts & 16 Governorates",
      },
    },
    footer: {
      aboutText:
        "Movers Packer Riyadh is a premier bilingual moving and packing company offering house shifting in Riyadh, villa movers, office relocation services, and furniture moving and packing across all Riyadh districts and governorates.",
      quickLinks: "Quick Links",
      servicesTitle: "Our Services",
      coverageTitle: "Riyadh Coverage",
      contactInfo: "Contact Dispatch",
      allRightsReserved: "© 2026 Movers Packer Riyadh. All Rights Reserved.",
      ksaNote: "Serving Riyadh & Saudi Arabia 24/7",
    },
  },

  ar: {
    meta: {
      title: "نقل عفش رياض | شركة Movers Packer Riyadh لنقل وتغليف الأثاث",
      description:
        "أفضل شركة نقل عفش رياض للمنازل والفلل والمكاتب. فك وتركيب غرف النوم والمطابخ، تغليف احترافي، ودينا نقل عفش مقفلة لجميع أحياء ومحافظات الرياض. اتصل: +966 53 047 4908.",
      keywords:
        "نقل عفش رياض, شركة نقل عفش بالرياض, نقل اثاث بالرياض, دينا نقل عفش رياض, نقل عفش العليا, نقل عفش الملز, نقل عفش النرجس, نقل فلل بالرياض, نقل مكاتب بالرياض",
    },
    topBar: {
      phoneText: "+966 53 047 4908",
      hoursText: "خدمة نقل عفش رياض 24/7",
      locationText: "العليا، الرياض وجميع الأحياء والمحافظات",
      langName: "English",
    },
    nav: {
      services: "خدماتنا",
      fleet: "الأسطول",
      districts: "الأحياء والمحافظات",
      process: "خطوات العمل",
      faq: "الأسئلة الشائعة",
      contact: "اتصل بنا",
      quoteBtn: "اطلب تسعيرة مجانية",
    },
    mobileBar: {
      call: "اتصل 0530474908",
      whatsapp: "واتساب فوري",
    },
    hero: {
      badge: "نقل عفش رياض • Movers Packer Riyadh",
      titleLine1: "نقل عفش رياض باحترافية",
      titleLine2: "فك، تغليف، ونقل آمن 100%",
      subtitle:
        "نقدم خدمات نقل عفش رياض متكاملة للشقق والفلل والمكاتب مع تغليف ثلاثي الطبقات، نجارين محترفين لفك وتركيب الأثاث، ودينا نقل مقفلة تغطي العليا، الملز، النرجس، الياسمين، وكافة أحياء ومحافظات منطقة الرياض.",
      callNowBtn: "اتصل الآن: +966 53 047 4908",
      whatsappBtn: "تسعيرة فورية عبر واتساب",
      viewServicesBtn: "استعراض الخدمات",
      stats: {
        moves: "+100",
        movesLabel: "عملية نقل ناجحة",
        satisfaction: "4.9/5",
        satisfactionLabel: "تقييم العملاء",
        coverage: "36+",
        coverageLabel: "حي ومحافظة",
        crew: "25 دقيقة",
        crewLabel: "سرعة الوصول",
      },
      badges: {
        b1: "نجارون محترفون",
        b2: "تغليف فقاعي أصلي",
        b3: "دينا نقل مقفلة",
        b4: "ضمان شامل 100%",
      },
    },
    services: {
      tagline: "حلول نقل وتغليف متكاملة",
      title: "خدمات نقل عفش رياض بأعلى معايير الأمان",
      subtitle:
        "نوفر طاقم عمل متخصص لكل نوع من أنواع النقل السكني والتجاري مع أدوات فك وتركيب حديثة ومواد تغليف مستوردة.",
      items: [
        {
          id: "residential-moving",
          title: "نقل عفش المنازل والشقق بالرياض",
          desc: "خدمة نقل عفش رياض للشقق والاستوديوهات والدبلكسات من الباب للباب مع فك وتركيب الغرف والمطابخ وتغليف شامل للمقتنيات.",
          features: [
            "طاقم مدرب لنقل الشقق والأدوار العليا",
            "فك وتركيب غرف النوم والستائر والأجهزة",
            "كراتين مخصصة للأواني والزجاجيات",
            "سيارات دينا مقفلة ومعزولة عن الغبار",
          ],
          tag: "الأكثر طلباً",
        },
        {
          id: "villa-movers",
          title: "نقل عفش الفلل والقصور بالرياض",
          desc: "فريق متكامل لنقل أثاث الفلل الفاخرة والمجالس العربية والطاولات الرخامية والثريات في النرجس والملقا والياسمين وحطين.",
          features: [
            "أسطول دينا جامبو مع +6 عمال ونجارين",
            "تغليف خاص للرخام والتحف والنجف",
            "حماية الأرضيات والباركيه والمداخل",
            "إعادة ترتيب وتنسيق الأثاث في نفس اليوم",
          ],
          tag: "خدمة VIP",
        },
        {
          id: "commercial-office-relocation",
          title: "نقل المكاتب والشركات بالرياض",
          desc: "نقل مقرات الشركات والمكاتب التجارية في العليا وكافد والملز بدون تعطيل سير العمل مع ترقيم الأرشيف والأجهزة.",
          features: [
            "تغليف السيرفرات والشاشات وأجهزة المكتب",
            "فك وتركيب طاولات الاجتماعات والبارتيشن",
            "ترقيم منظم لملفات الأرشيف والأقسام",
            "تنفيذ النقل ليلاً أو في عطلة نهاية الأسبوع",
          ],
          tag: "للشركات",
        },
        {
          id: "furniture-assembly",
          title: "نقل وتغليف الأثاث وفك ايكيا",
          desc: "نجارون محترفون لفك وتركيب غرف نوم ايكيا، الأثاث الإيطالي والتركي، والمطابخ الجاهزة مع تغليف فقاعي وكرتوني ثلاثي.",
          features: [
            "بابلز هوائي، فوم، وسترتش حراري",
            "خبرة في دواليب ايكيا والأثاث المودرن",
            "فك وتعديل المطابخ مع قص الرخام",
            "وزن الأبواب والمفصلات بدقة متناهية",
          ],
          tag: "نجارون معتمدون",
        },
        {
          id: "ac-installation-removal",
          title: "فك وتركيب مكيفات سبليت",
          desc: "فنيو تكييف متخصصون لحبس غاز الفريون بأمان قبل فك مكيفات السبليت، وإعادة تركيبها وتنظيفها في المنزل الجديد.",
          features: [
            "حبس الفريون داخل الكمبروسر دون تسريب",
            "تمديد وعزل مواسير النحاس باحترافية",
            "فحص كفاءة التبريد وضغط الغاز",
            "تركيب مكيفات الشباك والسبليت والدولابي",
          ],
          tag: "فنيو تكييف",
        },
        {
          id: "intercity-moving",
          title: "نقل عفش لمحافظات الرياض والمدن",
          desc: "رحلات يومية ومباشرة من مدينة الرياض إلى جميع محافظات منطقة الرياض الـ 16 وإلى جدة والدمام والقصيم ومكة المكرمة.",
          features: [
            "تغطية الخرج، الدرعية، المجمعة، الدوادمي والزلفي",
            "دينا مقفلة ومجهزة للرحلات الطويلة",
            "تثبيت محكم للأثاث بأحزمة الأمان",
            "أسعار ثابتة وواضحة قبل التحرك",
          ],
          tag: "بين المدن",
        },
      ],
    },
    districts: {
      tagline: "تغطية شاملة لأحياء ومحافظات الرياض",
      title: "نخدم 20 حياً رئيسياً و16 محافظة في منطقة الرياض",
      subtitle:
        "سيارات نقل عفش رياض متمركزة في جميع القطاعات للوصول إليك خلال 25 دقيقة في العليا والملز والنرجس وكافة المحافظات.",
      coverageNote:
        "نغطي جميع أحياء الرياض العشرين وكافة محافظات منطقة الرياض الـ 16 على مدار 24 ساعة بدون أي رسوم إضافية داخل المدينة.",
      zones: [
        {
          region: "شمال ووسط الرياض (العليا، كافد، النرجس)",
          neighborhoods: [
            "حي العليا",
            "مركز الملك عبدالله المالي (كافد)",
            "حي النرجس",
            "حي الياسمين",
            "حي الصحافة",
            "حي الورود",
            "حي المربع",
            "الدرعية",
          ],
          highlight: "تمركز دائم على طريق الملك فهد وأنس بن مالك — وصول خلال 20 دقيقة",
        },
        {
          region: "شرق ووسط الرياض (الملز، الروضة، الحمراء)",
          neighborhoods: [
            "حي الملز",
            "حي الروضة",
            "حي الحمراء",
            "حي اليرموك",
            "حي القادسية",
            "حي النسيم",
            "حي السلي",
            "حي البطحاء",
          ],
          highlight: "انطلاق سريع عبر طريق خريص والدائري الشرقي",
        },
        {
          region: "جنوب وغرب الرياض",
          neighborhoods: [
            "حي الشفا",
            "حي العزيزية",
            "حي الفيصلية",
            "حي المنصورة",
          ],
          highlight: "فرق متخصصة لنقل الشقق والفلل على مدار الساعة",
        },
        {
          region: "محافظات منطقة الرياض (16 محافظة)",
          neighborhoods: [
            "الخرج",
            "الدرعية",
            "المجمعة",
            "الدوادمي",
            "القويعية",
            "عفيف",
            "الزلفي",
            "شقراء",
            "حوطة بني تميم",
            "الأفلاج (ليلى)",
            "وادي الدواسر",
            "الحريق",
            "المزاحمية",
            "رماح",
            "ثادق",
            "حريملاء",
          ],
          highlight: "رحلات مباشرة ومقفلة من الرياض إلى جميع المحافظات",
        },
      ],
    },
    fleet: {
      tagline: "أسطول نقل حديث ومجهز",
      title: "دينا نقل عفش رياض مقفلة ومبطنة",
      subtitle:
        "جميع سياراتنا مغلقة بالكامل ومعزولة ضد الحرارة والغبار ومبطنة لحماية الأثاث طوال الرحلة.",
      vehicles: [
        {
          name: "دينا مقفلة قياسية (4.5 متر)",
          capacity: "شقق غرفتين وصالة",
          idealFor: "نقل الشقق والاستوديوهات داخل أحياء الرياض",
          features: [
            "جدران مبطنة وأرضيات نظيفة مكسوة بالسجاد",
            "صندوق مغلق يحمي من الشمس والغبار",
            "تشمل 3 عمال تحميل + نجار فك وتركيب",
          ],
        },
        {
          name: "دينا جامبو مقفلة (6 متر)",
          capacity: "فلل 4-5 غرف ومكاتب",
          idealFor: "نقل الفلل الكبيرة والمقرات التجارية",
          features: [
            "سقف مرتفع يناسب الدواليب الطويلة والخزائن",
            "عربات هيدروليك لرفع الأجهزة الثقيلة",
            "تشمل 5 عمال + 2 نجار متخصص",
          ],
        },
        {
          name: "وانيت نقل سريع",
          capacity: "قطع منفردة وطلبات عاجلة",
          idealFor: "نقل كنب، أجهزة كهربائية، أو غرف منفردة",
          features: [
            "وصول خلال 25 دقيقة في العليا والملز والنرجس",
            "أغطية حماية وبطانيات مبطنة",
            "توصيل فوري واقتصادي",
          ],
        },
      ],
    },
    process: {
      tagline: "منهجية العمل الاحترافية",
      title: "كيف تتم عملية نقل عفش رياض في 4 خطوات",
      subtitle: "نظام عمل دقيق يضمن سرعة التنفيذ وسلامة كل قطعة أثاث.",
      steps: [
        {
          stepNumber: "01",
          title: "المعاينة والتسعير الثابت",
          desc: "تواصل معنا عبر الهاتف أو واتساب (+966 53 047 4908) وأرسل تفاصيل العفش لتحصل على سعر نهائي واضح بدون رسوم خفية.",
        },
        {
          stepNumber: "02",
          title: "الفك الدقيق والتغليف الثلاثي",
          desc: "يفك النجارون غرف النوم والمطابخ مع تغليف كل قطعة بالبابلز والكرتون المقوى والسترتش الحراري.",
        },
        {
          stepNumber: "03",
          title: "التحميل المنظم والنقل الآمن",
          desc: "يُرص الأثاث هندسياً داخل دينا مقفلة ومبطنة ويُثبت بأحزمة أمان لمنع أي اهتزاز أثناء السير.",
        },
        {
          stepNumber: "04",
          title: "إعادة التركيب وضبط الميزان",
          desc: "نعيد تركيب الغرف والمكيفات والستائر في أماكنها ونضبط الأبواب قبل تسليم المنزل جاهزاً للسكن.",
        },
      ],
    },
    testimonials: {
      tagline: "آراء عملائنا في الرياض",
      title: "ثقة مئات العائلات والشركات في الرياض",
      subtitle: "تجارب حقيقية لعملاء استخدموا خدمات Movers Packer Riyadh.",
      reviews: [
        {
          name: "فيصل القحطاني",
          location: "حي النرجس، شمال الرياض",
          text: "أفضل تجربة نقل عفش رياض في حي النرجس. فكوا وركبوا غرف نوم ايكيا وطاولة الرخام بدون أي خدش وبالتزام تام بالموعد.",
          service: "نقل عفش فلل",
          stars: 5,
        },
        {
          name: "طارق الحربي",
          location: "حي العليا، الرياض",
          text: "نقلنا مكتبنا في العليا قرب كافد خلال عطلة نهاية الأسبوع. التنظيم والترقيم وسرعة التركيب كانت احترافية جداً.",
          service: "نقل مكاتب وشركات",
          stars: 5,
        },
        {
          name: "نورة العتيبي",
          location: "حي الملز، الرياض",
          text: "تعاملت معهم لنقل شقتي في الملز، وصلت الدينا المقفلة خلال 25 دقيقة وكان التغليف ممتازاً والأسعار مناسبة جداً.",
          service: "نقل عفش منازل",
          stars: 5,
        },
        {
          name: "خالد الدوسري",
          location: "مركز الملك عبدالله المالي (كافد)",
          text: "نقل شقتنا في كافد تم باحترافية عالية مع فرش حماية للأرضيات وتغليف الزجاجيات بالبابلز ثلاثي الطبقات.",
          service: "نقل وتغليف الأثاث",
          stars: 5,
        },
        {
          name: "سارة المنصور",
          location: "حي الياسمين، شمال الرياض",
          text: "فكوا المطبخ وغرفتي نوم في الياسمين وأعادوا تركيبها في نفس المساء بوزن دقيق للأبواب والأدراج.",
          service: "نقل عفش فلل",
          stars: 5,
        },
        {
          name: "عمر الشهري",
          location: "حي الصحافة، الرياض",
          text: "التزام كامل بالسعر المتفق عليه عبر الواتساب بدون أي زيادة مفاجئة. سيارات دينا مقفلة ونظيفة جداً.",
          service: "نقل عفش منازل",
          stars: 5,
        },
        {
          name: "ريم الزهراني",
          location: "حي الروضة، شرق الرياض",
          text: "فني التكييف حبس الفريون لـ 4 مكيفات سبليت قبل الفك وأعاد تركيبها في الروضة بكفاءة تبريد ممتازة.",
          service: "فك وتركيب مكيفات",
          stars: 5,
        },
        {
          name: "أحمد الغامدي",
          location: "الدرعية، الرياض",
          text: "نقلنا فيلا 5 غرف في الدرعية بواسطة 6 عمال ونجارين وشاحنتين دينا جامبو خلال 6 ساعات فقط.",
          service: "نقل عفش فلل",
          stars: 5,
        },
        {
          name: "مها السبيعي",
          location: "حي الحمراء، الرياض",
          text: "كل كرتونة مطبخ كانت مرقمة حسب الغرفة. لم ينكسر أو يُخدش أي غرض. خدمة نقل عفش رياض تستحق الثقة.",
          service: "نقل وتغليف الأثاث",
          stars: 5,
        },
        {
          name: "ياسر المطيري",
          location: "حي الورود، الرياض",
          text: "استعنا بشركة Movers Packer Riyadh لنقل عيادة قرب حي الورود. تم نقل الأجهزة والمكاتب في الموعد المحدد.",
          service: "نقل مكاتب وشركات",
          stars: 5,
        },
        {
          name: "عبدالله العنزي",
          location: "حي اليرموك، الرياض",
          text: "حجزنا في نفس اليوم الساعة 10 صباحاً ووصل الفريق لحي اليرموك خلال 25 دقيقة. عمالة أمينة وماهرة.",
          service: "نقل عفش منازل",
          stars: 5,
        },
        {
          name: "هدى الشمري",
          location: "حي الشفا، جنوب الرياض",
          text: "أسعار ممتازة لنقل شقة 3 غرف في الشفا مع توفير كراتين وسترتش حراري بكميات كافية.",
          service: "نقل عفش منازل",
          stars: 5,
        },
        {
          name: "بدر الراشد",
          location: "محافظة الخرج",
          text: "نقلنا أثاث المنزل من حي المربع بالرياض إلى الخرج في دينا مقفلة مجهزة مع تركيب كامل للغرف عند الوصول.",
          service: "نقل لمحافظات الرياض",
          stars: 5,
        },
        {
          name: "لينا السليمان",
          location: "حي القادسية، الرياض",
          text: "النجار أصلح مفصلات دولاب ايكيا أثناء إعادة التركيب في القادسية. اهتمام رائع بالتفاصيل.",
          service: "فك وتركيب ايكيا",
          stars: 5,
        },
        {
          name: "سعود التميمي",
          location: "محافظة المجمعة",
          text: "طلبنا دينا خاصة مقفلة من النسيم إلى المجمعة. وصل الأثاث نظيفاً ومثبتاً بالأحزمة بدون ذرة غبار.",
          service: "نقل لمحافظات الرياض",
          stars: 5,
        },
      ],
    },
    faq: {
      tagline: "الأسئلة الشائعة",
      title: "كل ما يهمك عن نقل عفش رياض",
      subtitle: "إجابات واضحة حول الأسعار والتغليف والضمان وتغطية الأحياء والمحافظات.",
      items: [
        {
          q: "كم أسعار نقل عفش رياض؟",
          a: "تبدأ أسعار نقل عفش رياض من 300-450 ريال للاستوديو، 450-650 ريال لشقة غرفتين، 650-950 ريال لشقة 3 غرف، ومن 1,500 إلى 2,800+ ريال للفلل. السعر يشمل دينا مقفلة وعمال ونجار فك وتركيب.",
        },
        {
          q: "هل تغطون حي العليا والملز والنرجس ومحافظات الرياض؟",
          a: "نعم، نغطي 20 حياً رئيسياً في الرياض (منها العليا، الملز، النرجس، الياسمين، الصحافة، الروضة، كافد، الدرعية) بالإضافة إلى 16 محافظة في منطقة الرياض مثل الخرج والمجمعة والدوادمي.",
        },
        {
          q: "هل تشمل الخدمة مواد التغليف وفك وتركيب ايكيا؟",
          a: "نعم، نوفر تغليفاً ثلاثياً بالبابلز والكرتون والسترتش مع نجارين محترفين لفك وتركيب أثاث ايكيا وغرف النوم الإيطالية والمطابخ.",
        },
        {
          q: "هل تتوفر خدمة نقل المكاتب خارج أوقات الدوام؟",
          a: "بالتأكيد، ننفذ نقل المكاتب والشركات في الرياض مساءً أو خلال عطلة نهاية الأسبوع لضمان عدم توقف أعمالكم.",
        },
        {
          q: "هل يوجد ضمان ضد الخدش والكسر؟",
          a: "نعم، نقدم ضمان سلامة 100% على جميع المنقولات بفضل التغليف الكامل والدينا المقفلة المبطنة.",
        },
      ],
    },
    contact: {
      tagline: "حجز واستفسار مباشر 24/7",
      title: "احجز نقل عفش رياض الآن",
      subtitle: "اتصل على +966 53 047 4908 أو أرسل تفاصيل النقل عبر واتساب للحصول على تسعيرة فورية.",
      form: {
        name: "الاسم الكامل",
        phone: "رقم الجوال / الواتساب",
        service: "اختر نوع الخدمة",
        fromDistrict: "الحي / المحافظة الحالية",
        toDistrict: "الحي / المحافظة الجديدة",
        message: "تفاصيل إضافية (مثل: فيلا 4 غرف، فك مكيفات)",
        submitBtn: "إرسال طلب التسعيرة عبر واتساب",
        successMessage: "جاري تحويلك إلى واتساب مع تفاصيل طلبك...",
      },
      directCards: {
        callTitle: "الاتصال المباشر",
        callSubtitle: "تحدث مع منسق النقل في الرياض على مدار 24 ساعة.",
        callBtn: "اتصل: +966 53 047 4908",
        waTitle: "تسعيرة واتساب فورية",
        waSubtitle: "أرسل صور العفش أو عدد الغرف للحصول على السعر خلال دقائق.",
        waBtn: "محادثة واتساب",
        hoursTitle: "ساعات العمل",
        hoursVal: "24/7 — طوال أيام الأسبوع والعطلات",
        locTitle: "نطاق التغطية",
        locVal: "العليا، الرياض • 20 حياً و16 محافظة",
      },
    },
    footer: {
      aboutText:
        "شركة Movers Packer Riyadh متخصصة في نقل عفش رياض للمنازل والفلل والمكاتب، مع فك وتركيب الأثاث وتغليف احترافي وتغطية شاملة لـ 20 حياً و16 محافظة في منطقة الرياض.",
      quickLinks: "روابط سريعة",
      servicesTitle: "خدماتنا",
      coverageTitle: "نطاق التغطية",
      contactInfo: "تواصل معنا",
      allRightsReserved: "© 2026 Movers Packer Riyadh - نقل عفش رياض. جميع الحقوق محفوظة.",
      ksaNote: "خدمة 24/7 في الرياض والمملكة",
    },
  },
};
