"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowLeft, CheckCircle2, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

export const Services: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  const cards = [
    {
      slug: "/services/house-shifting-riyadh",
      image: "/images/service-residential.jpg",
      badgeEn: "Most Booked",
      badgeAr: "الأكثر طلباً",
      titleEn: "House Shifting in Riyadh",
      titleAr: "نقل عفش منازل وشقق بالرياض",
      descEn:
        "Door-to-door apartment and family home shifting with dismantling, 3-layer bubble wrapping, and room-by-room placement.",
      descAr:
        "نقل عفش رياض للشقق والاستوديوهات والدبلكسات مع فك وتركيب الغرف وتغليف شامل للمقتنيات.",
      bulletsEn: ["3–4 Trained Movers + Carpenter", "Enclosed 4.5m Dyna Truck"],
      bulletsAr: ["3-4 عمال + نجار فك وتركيب", "دينا مقفلة 4.5 متر"],
      featured: true,
    },
    {
      slug: "/services/villa-movers-riyadh",
      image: "/images/villa-movers.webp",
      badgeEn: "White-Glove VIP",
      badgeAr: "خدمة VIP للفلل",
      titleEn: "Villa Movers and Packers Riyadh",
      titleAr: "نقل عفش فلل وقصور بالرياض",
      descEn:
        "Multi-truck villa relocation teams for Al Narjis, Al Yasmin, Diriyah & compounds with custom marble and chandelier protection.",
      descAr:
        "فرق متكاملة وأسطول دينا جامبو لنقل الفلل الفاخرة والمجالس والرخام والثريات بضمان كامل.",
      bulletsEn: ["6+ Crew + 2 Master Carpenters", "Jumbo 6m Dyna Fleet"],
      bulletsAr: ["+6 عمال + 2 نجار محترف", "أسطول دينا جامبو 6 متر"],
      featured: true,
    },
    {
      slug: "/services/office-relocation-riyadh",
      image: "/images/service-commercial.jpg",
      badgeEn: "Corporate",
      badgeAr: "للشركات والمكاتب",
      titleEn: "Office Relocation Services Riyadh",
      titleAr: "نقل مكاتب وشركات بالرياض",
      descEn:
        "Weekend & overnight office shifting in KAFD, Al Olaya & Al Malaz with IT crating and color-coded archive boxes.",
      descAr:
        "نقل مكاتب وشركات في كافد والعليا والملز ليلاً أو في عطلة الأسبوع بدون تعطيل العمل.",
      bulletsEn: ["Server & Monitor Anti-Static Wrap", "Zero Business Downtime"],
      bulletsAr: ["تغليف السيرفرات والشاشات", "تنفيذ بدون تعطيل العمل"],
      featured: false,
    },
    {
      slug: "/services/furniture-moving-packing-riyadh",
      image: "/images/service-packing.jpg",
      badgeEn: "3-Layer Packing",
      badgeAr: "تغليف ثلاثي",
      titleEn: "Furniture Moving & Packing Riyadh",
      titleAr: "نقل وتغليف الأثاث بالرياض",
      descEn:
        "Export-grade bubble wrap, foam corner guards, reinforced cartons, and stretch film for zero-scratch transit.",
      descAr:
        "بابلز هوائي عالي الكثافة، كراتين مقواة، وسترتش حراري لحماية كاملة من الخدش والغبار.",
      bulletsEn: ["IKEA, Italian & Custom Wood", "Reinforced 3-Ply Cartons"],
      bulletsAr: ["خبرة في ايكيا والغرف الإيطالية", "كراتين 3 طبقات أصلية"],
      featured: false,
    },
    {
      slug: "/services/furniture-assembly",
      image: "/images/service-assembly.jpg",
      badgeEn: "Master Carpenters",
      badgeAr: "نجارون معتمدون",
      titleEn: "Carpentry & IKEA Assembly",
      titleAr: "فك وتركيب غرف النوم والمطابخ",
      descEn:
        "Precision dismantling and laser-leveled reassembly for sliding wardrobes, kitchens, beds, and curtains.",
      descAr:
        "فك وتركيب دقيق لغرف النوم والدواليب السحاب والمطابخ مع وزن الأبواب والمفصلات.",
      bulletsEn: ["Numbered Hardware Bags", "Kitchen & Marble Refitting"],
      bulletsAr: ["ترقيم جميع المسامير والقطع", "تعديل المطابخ والرخام"],
      featured: false,
    },
    {
      slug: "/services/intercity-moving",
      image: "/images/crew-team.jpg",
      badgeEn: "16 Governorates & KSA",
      badgeAr: "16 محافظة ومدن المملكة",
      titleEn: "Governorates & Intercity Moving",
      titleAr: "نقل عفش لمحافظات الرياض والمدن",
      descEn:
        "Direct private enclosed Dyna trips from Riyadh to Al Kharj, Al Majma'ah, Ad Dawadimi, Jeddah, Dammam & more.",
      descAr:
        "رحلات مباشرة ومغلقة من الرياض إلى الخرج والمجمعة والدوادمي وجدة والدمام بأسعار ثابتة.",
      bulletsEn: ["GPS-Tracked Private Trucks", "Fixed Upfront Flat Rate"],
      bulletsAr: ["شاحنات خاصة ومراقبة GPS", "سعر ثابت ومحدد مسبقاً"],
      featured: false,
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-block text-xs font-black uppercase tracking-wider text-[#9A6000] bg-[#FFF8E7] px-3.5 py-1.5 rounded-full border border-[#FBB017]/40">
              {lang === "ar" ? "خدمات نقل عفش رياض المتخصصة" : "Specialized Relocation Services"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B2240] leading-tight">
              {lang === "ar"
                ? "حلول نقل وتغليف مصممة لكل منزل وشركة"
                : "Tailored Moving & Packing for Every Riyadh Move"}
            </h2>
          </div>

          <Link
            href={localePath("/services")}
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-3 rounded-xl bg-[#0B2240] hover:bg-[#07172C] text-white text-xs sm:text-sm font-black transition-all shadow-sm"
          >
            <span>{lang === "ar" ? "عرض جميع الخدمات" : "View All Services"}</span>
            <ArrowIcon className="w-4 h-4 text-[#FBB017]" />
          </Link>
        </div>

        {/* Row 1: 2 Featured Large Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {cards
            .filter((c) => c.featured)
            .map((card, idx) => (
              <Link
                key={idx}
                href={localePath(card.slug)}
                className="group relative rounded-3xl overflow-hidden bg-[#0B2240] text-white border border-slate-200 shadow-lg hover:shadow-2xl transition-all flex flex-col sm:flex-row min-h-[280px]"
              >
                <div className="relative w-full sm:w-1/2 h-52 sm:h-auto overflow-hidden">
                  <Image
                    src={card.image}
                    alt={lang === "ar" ? card.titleAr : card.titleEn}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-[#FBB017] text-[#07172C] text-[11px] font-black shadow">
                    {lang === "ar" ? card.badgeAr : card.badgeEn}
                  </span>
                </div>

                <div className="p-6 sm:w-1/2 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-black text-white group-hover:text-[#FBB017] transition-colors">
                      {lang === "ar" ? card.titleAr : card.titleEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {lang === "ar" ? card.descAr : card.descEn}
                    </p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-white/10">
                    {(lang === "ar" ? card.bulletsAr : card.bulletsEn).map((b, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2 text-xs text-slate-200 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FBB017] flex-shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                    <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-black text-[#FBB017]">
                      <span>{lang === "ar" ? "تفاصيل الخدمة" : "Explore Service"}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
        </div>

        {/* Row 2: 4 Compact Visual Bento Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards
            .filter((c) => !c.featured)
            .map((card, idx) => (
              <Link
                key={idx}
                href={localePath(card.slug)}
                className="group rounded-2xl overflow-hidden bg-[#F7F5F0] border border-slate-200 hover:border-[#FBB017] shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={lang === "ar" ? card.titleAr : card.titleEn}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 start-3 px-2.5 py-1 rounded-lg bg-[#0B2240]/90 text-[#FBB017] text-[10px] font-black">
                    {lang === "ar" ? card.badgeAr : card.badgeEn}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-base font-black text-[#0B2240] group-hover:text-[#9A6000] transition-colors mb-1.5">
                      {lang === "ar" ? card.titleAr : card.titleEn}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {lang === "ar" ? card.descAr : card.descEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-black text-[#0B2240]">
                    <span>{lang === "ar" ? "اعرف المزيد" : "Learn More"}</span>
                    <ArrowIcon className="w-4 h-4 text-[#D98A00] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
        </div>

        {/* Bottom Direct Dispatch Strip */}
        <div className="mt-10 rounded-2xl bg-[#0B2240] text-white p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div>
            <p className="text-sm sm:text-base font-black">
              {lang === "ar"
                ? "هل تحتاج إلى فك وتركيب مكيفات سبليت أو نقل عاجل اليوم؟"
                : "Need Split AC Removal, Urgent Wanait Pickup, or Same-Day Packing?"}
            </p>
            <p className="text-xs text-slate-300 mt-0.5">
              {lang === "ar"
                ? "فريقنا متاح 24 ساعة في العليا، الملز، النرجس، وكافة أحياء ومحافظات الرياض."
                : "24/7 rapid dispatch across Al Olaya, Al Malaz, Al Narjis & all 16 Riyadh governorates."}
            </p>
          </div>
          <a
            href={`tel:+${SITE_CONFIG.phoneRaw}`}
            className="inline-flex items-center gap-2 bg-[#FBB017] hover:bg-[#E09800] text-[#07172C] font-black px-5 py-3 rounded-xl text-xs sm:text-sm flex-shrink-0 transition-all"
            dir="ltr"
          >
            <Phone className="w-4 h-4" />
            <span>{SITE_CONFIG.phoneFormatted}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
