"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Package, Truck, Wrench, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface LocalSeoDepthBlockProps {
  locationEn: string;
  locationAr: string;
  startingPrice: string;
}

export const LocalSeoDepthBlock: React.FC<LocalSeoDepthBlockProps> = ({
  locationEn,
  locationAr,
  startingPrice,
}) => {
  const { lang, localePath } = useLanguage();
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;
  const locationLabel = lang === "ar" ? locationAr : locationEn;

  const rateRows =
    lang === "ar"
      ? [
          {
            size: "استوديو / غرفة وصالة",
            truck: "دينا مقفلة 4.5 متر",
            crew: "3 عمال + نجار فك وتركيب",
            wrap: "تغليف فقاعي + كراتين",
            rate: startingPrice,
          },
          {
            size: "شقة غرفتين وصالة",
            truck: "دينا مقفلة 4.5 متر",
            crew: "4 عمال + نجار متخصص",
            wrap: "تغليف ثلاثي + سترتش حراري",
            rate: "450 – 650 ريال",
          },
          {
            size: "شقة 3 غرف وصالة",
            truck: "دينا 6 متر أو شاحنتان",
            crew: "4-5 عمال + نجار غرف ومطابخ",
            wrap: "تغليف شامل + كراتين أواني",
            rate: "650 – 950 ريال",
          },
          {
            size: "فيلا كاملة (4-6 غرف)",
            truck: "أسطول دينا جامبو 6 متر",
            crew: "+6 عمال + 2 نجار + فني تكييف",
            wrap: "تغليف VIP للرخام والنجف",
            rate: "1,500 – 2,800+ ريال",
          },
        ]
      : [
          {
            size: "Studio / 1-Bedroom",
            truck: "4.5m Closed Dyna",
            crew: "3 Movers + Carpenter",
            wrap: "Bubble Wrap + Cartons",
            rate: startingPrice,
          },
          {
            size: "2-Bedroom Apartment",
            truck: "4.5m Closed Dyna",
            crew: "4 Movers + Master Carpenter",
            wrap: "3-Layer Wrap + Stretch Film",
            rate: "450 – 650 SAR",
          },
          {
            size: "3-Bedroom Apartment",
            truck: "6m Dyna or 2 Trucks",
            crew: "4–5 Crew + Kitchen Carpenter",
            wrap: "Full Wrap + Fragile Boxes",
            rate: "650 – 950 SAR",
          },
          {
            size: "Full Villa (4–6 BR)",
            truck: "6m Jumbo Dyna Fleet",
            crew: "6+ Crew + 2 Carpenters + AC Tech",
            wrap: "White-Glove Marble & Glass",
            rate: "1,500 – 2,800+ SAR",
          },
        ];

  const relatedLinks = [
    {
      href: "/services/house-shifting-riyadh",
      en: "House Shifting in Riyadh",
      ar: "نقل عفش منازل وشقق بالرياض",
    },
    {
      href: "/services/villa-movers-riyadh",
      en: "Villa Movers & Packers Riyadh",
      ar: "نقل عفش فلل بالرياض",
    },
    {
      href: "/services/office-relocation-riyadh",
      en: "Office Relocation Services Riyadh",
      ar: "نقل مكاتب وشركات بالرياض",
    },
    {
      href: "/services/furniture-moving-packing-riyadh",
      en: "Furniture Moving & Packing Riyadh",
      ar: "نقل وتغليف الأثاث بالرياض",
    },
    {
      href: "/areas/al-olaya",
      en: "Olaya Mover Packer",
      ar: "نقل عفش حي العليا",
    },
    {
      href: "/areas/al-malaz",
      en: "Mover Packer in Malaz",
      ar: "نقل عفش حي الملز",
    },
    {
      href: "/areas/al-narjis",
      en: "Mover Packer in Narjis",
      ar: "نقل عفش حي النرجس",
    },
    {
      href: "/routes/riyadh-to-al-kharj",
      en: "Riyadh to Al Kharj Movers",
      ar: "نقل عفش الرياض الخرج",
    },
  ];

  return (
    <section className="py-10 px-4 sm:px-6 max-w-7xl mx-auto space-y-10">
      {/* 1. Structured HTML Rate & Truck Comparison Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#0B2240]">
              {lang === "ar"
                ? `جدول أسعار ومواصفات نقل العفش — ${locationLabel}`
                : `Estimated Moving Rates & Truck Matrix — ${locationLabel}`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {lang === "ar"
                ? "أسعار تقديرية شفافة شاملة الدينا المقفلة والعمالة والفك والتركيب بدون رسوم خفية."
                : "Transparent rates including enclosed Dyna trucks, trained crew, carpentry, and protective wrapping."}
            </p>
          </div>
          <Link
            href={localePath("/prices")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2240] text-white hover:bg-[#FBB017] hover:text-[#07172C] text-xs font-black transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>{lang === "ar" ? "دليل الأسعار الكامل" : "Full Price Guide"}</span>
            <ArrowIcon className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#F7F5F0] text-[#0B2240] border-b border-slate-200">
                <th className="py-3.5 px-4 font-black text-start">
                  {lang === "ar" ? "حجم المنزل / الفيلا" : "Home / Property Size"}
                </th>
                <th className="py-3.5 px-4 font-black text-start">
                  {lang === "ar" ? "نوع الدينا المقفلة" : "Truck Specification"}
                </th>
                <th className="py-3.5 px-4 font-black text-start">
                  {lang === "ar" ? "الطاقم والنجارين" : "Crew & Carpentry"}
                </th>
                <th className="py-3.5 px-4 font-black text-start">
                  {lang === "ar" ? "مستوى التغليف" : "Packing Standard"}
                </th>
                <th className="py-3.5 px-4 font-black text-start">
                  {lang === "ar" ? "التكلفة التقديرية" : "Estimated Rate"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rateRows.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#0B2240]">{row.size}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.truck}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.crew}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.wrap}</td>
                  <td className="py-3.5 px-4 font-black text-[#9A6000] whitespace-nowrap">
                    {row.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Dual Visual Gallery & 4-Point Quality Standard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#F7F5F0] rounded-3xl p-6 sm:p-8 border border-slate-200">
        <div className="lg:col-span-6 grid grid-cols-2 gap-3">
          <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <Image
              src="/images/service-residential.jpg"
              alt={
                lang === "ar"
                  ? `تغليف ونقل أثاث احترافي في ${locationAr}`
                  : `Professional furniture wrapping and moving in ${locationEn}`
              }
              fill
              className="object-cover"
            />
          </div>
          <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <Image
              src="/images/service-packing.jpg"
              alt={
                lang === "ar"
                  ? `كراتين نقل عفش وتغليف فقاعي في ${locationAr}`
                  : `Heavy-duty moving cartons and bubble packing in ${locationEn}`
              }
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-lg sm:text-xl font-black text-[#0B2240]">
            {lang === "ar"
              ? `معايير الجودة والسلامة في ${locationAr}`
              : `Why Choose Movers Packer Riyadh in ${locationEn}`}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                icon: Package,
                en: "3-layer bubble wrap, foam corners & reinforced cartons",
                ar: "تغليف ثلاثي بالبابلز والفوم والكراتين المقواة",
              },
              {
                icon: Wrench,
                en: "Master carpenters for IKEA, Italian bedrooms & kitchens",
                ar: "نجارون محترفون لفك وتركيب ايكيا والمطابخ",
              },
              {
                icon: Truck,
                en: "Carpeted, dust-sealed enclosed Dyna trucks 24/7",
                ar: "دينا نقل عفش مقفلة ومبطنة تعمل 24 ساعة",
              },
              {
                icon: ShieldCheck,
                en: "100% zero-damage guarantee & fixed upfront quotes",
                ar: "ضمان سلامة 100% وسعر ثابت قبل التحرك",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 bg-white p-3.5 rounded-xl border border-slate-200"
                >
                  <Icon className="w-4 h-4 text-[#D98A00] shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-700 font-semibold leading-snug">
                    {lang === "ar" ? item.ar : item.en}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Internal Cross-Links for SEO Topical Authority */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200">
        <p className="text-xs font-black text-[#0B2240] uppercase tracking-wider mb-3">
          {lang === "ar"
            ? "خدمات ومناطق نقل عفش رياض ذات صلة:"
            : "Related Riyadh Moving Services & Districts:"}
        </p>
        <div className="flex flex-wrap gap-2">
          {relatedLinks.map((lnk) => (
            <Link
              key={lnk.href}
              href={localePath(lnk.href)}
              className="px-3 py-1.5 rounded-lg bg-[#F7F5F0] hover:bg-[#0B2240] hover:text-white border border-slate-200 text-xs font-bold text-[#0B2240] transition-colors"
            >
              {lang === "ar" ? lnk.ar : lnk.en}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
