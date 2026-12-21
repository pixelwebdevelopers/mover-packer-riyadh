"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, MapPin, ShieldCheck, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const GOVERNORATES = [
  { slug: "riyadh-to-al-kharj", en: "Al Kharj", ar: "الخرج", price: "450 SAR+" },
  { slug: "riyadh-to-ad-diriyah", en: "Ad Diriyah", ar: "الدرعية", price: "350 SAR+" },
  { slug: "riyadh-to-al-majmaah", en: "Al Majma'ah", ar: "المجمعة", price: "650 SAR+" },
  { slug: "riyadh-to-ad-dawadimi", en: "Ad Dawadimi", ar: "الدوادمي", price: "800 SAR+" },
  { slug: "riyadh-to-al-quwayiyah", en: "Al Quway'iyah", ar: "القويعية", price: "650 SAR+" },
  { slug: "riyadh-to-afif", en: "Afif", ar: "عفيف", price: "950 SAR+" },
  { slug: "riyadh-to-al-zulfi", en: "Al Zulfi", ar: "الزلفي", price: "700 SAR+" },
  { slug: "riyadh-to-shaqra", en: "Shaqra", ar: "شقراء", price: "450 SAR+" },
  { slug: "riyadh-to-hawtat-bani-tamim", en: "Hawtat Bani Tamim", ar: "حوطة بني تميم", price: "450 SAR+" },
  { slug: "riyadh-to-al-aflaj", en: "Al Aflaj (Layla)", ar: "الأفلاج (ليلى)", price: "800 SAR+" },
  { slug: "riyadh-to-wadi-ad-dawasir", en: "Wadi ad-Dawasir", ar: "وادي الدواسر", price: "1,250 SAR+" },
  { slug: "riyadh-to-al-hariq", en: "Al Hariq", ar: "الحريق", price: "450 SAR+" },
  { slug: "riyadh-to-al-muzahimiyah", en: "Al Muzahimiyah", ar: "المزاحمية", price: "400 SAR+" },
  { slug: "riyadh-to-rumah", en: "Rumah", ar: "رماح", price: "500 SAR+" },
  { slug: "riyadh-to-thadiq", en: "Thadiq", ar: "ثادق", price: "500 SAR+" },
  { slug: "riyadh-to-huraymila", en: "Huraymila", ar: "حريملاء", price: "450 SAR+" },
];

export const SeoContentSection: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Top Editorial Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-black uppercase tracking-wider text-[#9A6000] bg-[#FFF8E7] px-3.5 py-1.5 rounded-full border border-[#FBB017]/40">
              {lang === "ar" ? "الدليل الشامل لخدمات نقل عفش رياض" : "Complete Riyadh Relocation Guide"}
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B2240] leading-tight">
              {lang === "ar"
                ? "أفضل شركة نقل عفش رياض: معايير الأمان والتغليف والأسعار لعام 2026"
                : "Why Movers Packer Riyadh Leads Movers and Packers in Riyadh"}
            </h2>

            {lang === "ar" ? (
              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  عند البحث عن خدمة <strong>نقل عفش رياض</strong> موثوقة، فإن سلامة الأثاث ودقة المواعيد هما المعيار الأساسي. تعتمد شركة{" "}
                  <strong>Movers Packer Riyadh</strong> على فرق عمل مدربة تضم نجارين محترفين لفك وتركيب غرف النوم الإيطالية وأثاث ايكيا، مع فنيي تكييف متخصصين في حبس غاز الفريون لمكيفات السبليت.
                </p>
                <p>
                  سواء كنت بحاجة إلى{" "}
                  <Link href={localePath("/services/house-shifting-riyadh")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    نقل عفش منازل وشقق بالرياض
                  </Link>{" "}
                  أو{" "}
                  <Link href={localePath("/services/villa-movers-riyadh")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    نقل عفش فلل بالرياض
                  </Link>{" "}
                  أو{" "}
                  <Link href={localePath("/services/office-relocation-riyadh")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    نقل مكاتب وشركات بالرياض
                  </Link>
                  ، نستخدم تغليفاً ثلاثي الطبقات يشمل البابلز الهوائي، الكراتين المقواة، والسترتش الحراري داخل سيارات دينا مقفلة ومعزولة عن الغبار والحرارة.
                </p>
                <h3 className="text-lg font-black text-[#0B2240] pt-2">
                  تغطية فورية في العليا والملز والنرجس وكافة أحياء الرياض
                </h3>
                <p>
                  نخصص سيارات متمركزة على المحاور الرئيسية لتصل خلال 25 دقيقة إلى{" "}
                  <Link href={localePath("/areas/al-olaya")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    حي العليا
                  </Link>
                  ،{" "}
                  <Link href={localePath("/areas/al-malaz")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    حي الملز
                  </Link>
                  ،{" "}
                  <Link href={localePath("/areas/al-narjis")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    حي النرجس
                  </Link>
                  ، حي الياسمين، حي الصحافة، كافد (KAFD)، الدرعية، الروضة، السلي، النسيم، الشفا، المربع، البطحاء، العزيزية، الفيصلية، المنصورة، الحمراء، اليرموك، القادسية، وحي الورود.
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  Choosing reliable <strong>movers and packers in Riyadh</strong> means protecting high-value furniture from Riyadh&apos;s heat, dust, and tight stairwell corners.{" "}
                  <strong>Movers Packer Riyadh</strong> pairs uniformed handling crews with master carpenters and HVAC technicians for end-to-end relocation.
                </p>
                <p>
                  Whether you are booking{" "}
                  <Link href={localePath("/services/house-shifting-riyadh")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    house shifting in Riyadh
                  </Link>
                  ,{" "}
                  <Link href={localePath("/services/villa-movers-riyadh")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    villa movers and packers Riyadh
                  </Link>
                  ,{" "}
                  <Link href={localePath("/services/office-relocation-riyadh")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    office relocation services Riyadh
                  </Link>
                  , or{" "}
                  <Link href={localePath("/services/furniture-moving-packing-riyadh")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    furniture moving and packing Riyadh
                  </Link>
                  , every item is wrapped in 3-layer bubble wrap, foam edge guards, and reinforced cartons inside carpeted, enclosed Dyna trucks.
                </p>
                <h3 className="text-lg font-black text-[#0B2240] pt-2">
                  Dedicated Local Teams: Olaya Mover Packer, Malaz &amp; Narjis
                </h3>
                <p>
                  We station enclosed trucks across central, north, east, and south Riyadh for 25-minute dispatch — whether you need an{" "}
                  <Link href={localePath("/areas/al-olaya")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    Olaya mover packer
                  </Link>
                  , a{" "}
                  <Link href={localePath("/areas/al-malaz")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    mover packer in Malaz
                  </Link>
                  , or a{" "}
                  <Link href={localePath("/areas/al-narjis")} className="text-[#0B2240] font-bold underline decoration-[#FBB017]">
                    mover packer in Narjis
                  </Link>
                  , plus KAFD, Al Yasmin, Al Sahafa, Diriyah, Al Rawdah, and 12 additional Riyadh districts.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Transparent Pricing Breakdown Table */}
          <div className="lg:col-span-5 bg-[#F7F5F0] rounded-3xl p-6 sm:p-7 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-[#0B2240]">
                {lang === "ar" ? "جدول أسعار نقل عفش رياض" : "Transparent Riyadh Moving Rates"}
              </h3>
              <ShieldCheck className="w-5 h-5 text-[#D98A00]" />
            </div>

            <div className="space-y-2.5">
              {(lang === "ar"
                ? [
                    { type: "استوديو / غرفة واحدة", truck: "دينا 4.5م + عمال", price: "300 – 450 ريال" },
                    { type: "شقة غرفتين وصالة", truck: "دينا 4.5م + 3 عمال + نجار", price: "450 – 650 ريال" },
                    { type: "شقة 3 غرف وصالة", truck: "دينا + 4 عمال + نجار + تغليف", price: "650 – 950 ريال" },
                    { type: "فيلا كاملة (4-6 غرف)", truck: "دينا جامبو 6م + 6 عمال + 2 نجار", price: "1,500 – 2,800+ ريال" },
                    { type: "نقل مكاتب وشركات", truck: "حسب المعاينة وعدد المكاتب", price: "تسعيرة ثابتة" },
                  ]
                : [
                    { type: "Studio / 1-Bedroom Flat", truck: "4.5m Closed Dyna + Crew", price: "300 – 450 SAR" },
                    { type: "2-Bedroom Apartment", truck: "4.5m Dyna + 3 Crew + Carpenter", price: "450 – 650 SAR" },
                    { type: "3-Bedroom Apartment", truck: "Dyna + 4 Crew + Carpenter + Wrap", price: "650 – 950 SAR" },
                    { type: "Full Villa (4–6 Bedrooms)", truck: "6m Jumbo Fleet + 6 Crew + 2 Carpenters", price: "1,500 – 2,800+ SAR" },
                    { type: "Corporate Office Move", truck: "IT Crating + Weekend Schedule", price: "Custom Fixed Quote" },
                  ]
              ).map((row, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-3.5 border border-slate-200 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs sm:text-sm font-black text-[#0B2240]">{row.type}</p>
                    <p className="text-[11px] text-slate-500 font-medium">{row.truck}</p>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-[#FFF8E7] border border-[#FBB017]/40 text-[#9A6000] text-xs font-black shrink-0">
                    {row.price}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href={localePath("/prices")}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0B2240] hover:bg-[#07172C] text-white font-black py-3 rounded-xl text-xs sm:text-sm transition-colors"
            >
              <span>{lang === "ar" ? "عرض جدول الأسعار الكامل" : "View Full Pricing Guide"}</span>
              <ArrowIcon className="w-4 h-4 text-[#FBB017]" />
            </Link>
          </div>
        </div>

        {/* Bottom 16 Riyadh Region Governorates SEO Directory */}
        <div className="bg-[#F7F5F0] rounded-3xl p-6 sm:p-8 border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="text-lg sm:text-xl font-black text-[#0B2240]">
                {lang === "ar"
                  ? "نقل عفش إلى جميع محافظات ومدن منطقة الرياض (16 محافظة)"
                  : "Direct Moving Across All 16 Riyadh Region Governorates & Cities"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {lang === "ar"
                  ? "رحلات يومية بسيارات دينا مقفلة من الرياض إلى كافة المحافظات المجاورة بأسعار ثابتة."
                  : "Daily enclosed Dyna transport connecting Riyadh city with every governorate in Riyadh Province."}
              </p>
            </div>
            <Link
              href={localePath("/services/intercity-moving")}
              className="inline-flex items-center gap-1.5 text-xs font-black text-[#0B2240] hover:text-[#9A6000] shrink-0"
            >
              <span>{lang === "ar" ? "خدمة النقل بين المدن" : "Regional Moving Details"}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-2.5">
            {GOVERNORATES.map((gov) => (
              <Link
                key={gov.slug}
                href={localePath(`/routes/${gov.slug}`)}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#FBB017] text-xs font-bold text-[#0B2240] transition-colors"
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <MapPin className="w-3.5 h-3.5 text-[#FBB017] shrink-0" />
                  <span className="truncate">{lang === "ar" ? gov.ar : gov.en}</span>
                </span>
                <span className="text-[10px] font-black text-[#9A6000] shrink-0">{gov.price}</span>
              </Link>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200/80 flex items-center gap-2 text-xs text-slate-600 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {lang === "ar"
                ? "جميع الرحلات للمحافظات تشمل الفك والتغليف الثلاثي والتركيب في الوجهة الجديدة."
                : "All governorate relocations include dismantling, 3-layer protective packing, and reassembly at destination."}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
