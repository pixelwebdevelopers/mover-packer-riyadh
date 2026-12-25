"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sofa, Utensils, Tv, Wrench, Layers, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type TabKey = "sofas" | "kitchen" | "electronics" | "wardrobes";

export const PackingShowcaseSection: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";
  const [tab, setTab] = useState<TabKey>("sofas");
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const tabs: Record<
    TabKey,
    {
      labelEn: string;
      labelAr: string;
      icon: React.ElementType;
      image: string;
      titleEn: string;
      titleAr: string;
      descEn: string;
      descAr: string;
      layersEn: string[];
      layersAr: string[];
    }
  > = {
    sofas: {
      labelEn: "Sofas & Majlis",
      labelAr: "الكنب والمجالس",
      icon: Sofa,
      image: "/images/service-residential.jpg",
      titleEn: "3-Layer Upholstery & Majlis Shield",
      titleAr: "حماية ثلاثية للكنب والمجالس العربية",
      descEn:
        "Cream, velvet, and leather sofas are sealed completely before leaving your living room so Riyadh dust and stairwell walls never touch the fabric.",
      descAr:
        "نغلف الكنب الفاتح والمخمل والجلد بالكامل قبل خروجه من الصالة لمنع وصول الغبار أو احتكاكه بجدران السلالم.",
      layersEn: [
        "Layer 1: Soft non-abrasive blanket over cushions & armrests",
        "Layer 2: Heavy air-bubble wrap on wooden legs & carved edges",
        "Layer 3: Tight 60-micron stretch film sealing out dust & stains",
      ],
      layersAr: [
        "الطبقة 1: بطانية ناعمة مبطنة على الوسائد والأذرع",
        "الطبقة 2: بابلز هوائي سميك لحماية الأرجل والزوايا الخشبية",
        "الطبقة 3: رول سترتش حراري محكم لعزل الغبار والبقع",
      ],
    },
    kitchen: {
      labelEn: "Glass & Kitchenware",
      labelAr: "الزجاج وأدوات المطبخ",
      icon: Utensils,
      image: "/images/service-packing.jpg",
      titleEn: "Shock-Absorbing Carton & Divider System",
      titleAr: "كراتين مقواة وفواصل مضادة للكسر",
      descEn:
        "Plates, crystal glasses, coffee sets, and small appliances are individually wrapped and packed vertically inside 3-ply reinforced cartons.",
      descAr:
        "تُغلف الصحون والأكواب وأطقم الضيافة كل قطعة على حدة وتُرتب داخل كراتين مقواة 3 طبقات.",
      layersEn: [
        "Layer 1: Individual paper/bubble sleeve around each plate & cup",
        "Layer 2: Corrugated cardboard dividers inside 3-ply boxes",
        "Layer 3: 'FRAGILE — KITCHEN' color-coded room labels",
      ],
      layersAr: [
        "الطبقة 1: تغليف كل صحن وكوب بالبابلز بشكل مستقل",
        "الطبقة 2: فواصل كرتونية مقواة داخل صناديق 3 طبقات",
        "الطبقة 3: ملصقات تحذيرية 'قابل للكسر — المطبخ' لسهولة الترتيب",
      ],
    },
    electronics: {
      labelEn: "TVs & Appliances",
      labelAr: "الشاشات والأجهزة",
      icon: Tv,
      image: "/images/blog-moving-checklist.jpg",
      titleEn: "Anti-Static Screen & Appliance Protection",
      titleAr: "تغليف خاص للشاشات والثلاجات والغسالات",
      descEn:
        "Smart TVs (55–85 inch), refrigerators, and front-load washers are cushioned with foam corners and strapped upright inside the Dyna.",
      descAr:
        "الشاشات الكبيرة والثلاجات والغسالات تُحمى بزوايا الفوم والبابلز وتُثبت بوضع رأسي داخل الدينا.",
      layersEn: [
        "Layer 1: Anti-static foam sheet protecting the LED/OLED panel",
        "Layer 2: Double-thick bubble wrap + rigid corner protectors",
        "Layer 3: Ratchet-strapped upright inside carpeted Dyna wall",
      ],
      layersAr: [
        "الطبقة 1: لوح فوم ناعم لحماية شاشة التلفزيون من الضغط",
        "الطبقة 2: طبقتان من البابلز + واقيات زوايا صلبة",
        "الطبقة 3: تثبيت رأسي بأحزمة أمان على جدار الدينا المبطن",
      ],
    },
    wardrobes: {
      labelEn: "IKEA & Wardrobes",
      labelAr: "دواليب ايكيا والغرف",
      icon: Wrench,
      image: "/images/service-assembly.jpg",
      titleEn: "Numbered Carpentry & Hinge Calibration",
      titleAr: "فك احترافي وترقيم المسامير ووزن الأبواب",
      descEn:
        "Our carpenters dismantle sliding closets, beds, and kitchen units with cordless tools, bag every screw, and re-level every door on site.",
      descAr:
        "يفك النجارون الدواليب السحاب والأسرة والمطابخ بأدوات حديثة مع حفظ المسامير في أكياس مرقمة وإعادة وزن الأبواب.",
      layersEn: [
        "Step 1: Hardware & hinges sealed in room-labeled zip bags",
        "Step 2: Wood panels wrapped in foam & strapped flat",
        "Step 3: Laser-leveled reassembly & soft-close hinge tuning",
      ],
      layersAr: [
        "الخطوة 1: حفظ جميع المسامير والمفصلات في أكياس مرقمة",
        "الخطوة 2: تغليف الألواح الخشبية بالفوم وتثبيتها بأمان",
        "الخطوة 3: إعادة التركيب وضبط ميزان الأبواب والأدراج",
      ],
    },
  };

  const current = tabs[tab];

  return (
    <section className="py-16 sm:py-20 bg-[#F7F5F0] border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-black text-[#9A6000] bg-white px-4 py-1.5 rounded-full border border-[#FBB017]/40">
            <Layers className="w-3.5 h-3.5" />
            <span>{isAr ? "تغليف ثلاثي الطبقات" : "Inside Our 3-Layer Protection"}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B2240]">
            {isAr
              ? "كيف نحمي كل قطعة أثاث أثناء النقل بالرياض؟"
              : "How We Protect Every Item During Your Riyadh Move"}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            {isAr
              ? "اختر نوع الأثاث لمعاينة خطوات التغليف والفك التي يتبعها فريقنا."
              : "Select an item category below to see our exact wrapping layers and handling standards."}
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-8">
          {(Object.keys(tabs) as TabKey[]).map((key) => {
            const item = tabs[key];
            const Icon = item.icon;
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl text-xs sm:text-sm font-black transition-all border ${
                  active
                    ? "bg-[#0B2240] text-white border-[#0B2240] shadow-lg scale-[1.02]"
                    : "bg-white text-[#0B2240] border-slate-200 hover:border-[#FBB017]"
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? "text-[#FBB017]" : "text-[#0B2240]"}`} />
                <span>{isAr ? item.labelAr : item.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Showcase Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px]">
            <Image
              src={current.image}
              alt={isAr ? current.titleAr : current.titleEn}
              fill
              className="object-cover transition-all duration-500"
            />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-black text-[#0B2240]">
                {isAr ? current.titleAr : current.titleEn}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {isAr ? current.descAr : current.descEn}
              </p>

              <div className="space-y-2.5 pt-3">
                {(isAr ? current.layersAr : current.layersEn).map((layer, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F7F5F0] border border-slate-200/80 text-xs sm:text-sm font-bold text-[#0B2240]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D98A00] shrink-0 mt-0.5" />
                    <span>{layer}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href={localePath("/services/furniture-moving-packing-riyadh")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B2240] hover:bg-[#07172C] text-white text-xs sm:text-sm font-black transition-colors"
              >
                <span>{isAr ? "تفاصيل التغليف والنجارة" : "Explore Packing & Carpentry"}</span>
                <ArrowIcon className="w-4 h-4 text-[#FBB017]" />
              </Link>
              <Link
                href={localePath("/prices")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFF8E7] hover:bg-[#FBB017] text-[#9A6000] hover:text-[#07172C] border border-[#FBB017]/40 text-xs sm:text-sm font-black transition-colors"
              >
                <span>{isAr ? "حاسبة الأسعار" : "Calculate Move Cost"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
