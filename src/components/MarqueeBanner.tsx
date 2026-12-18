"use client";

import React from "react";
import {
  Truck,
  ShieldCheck,
  Wrench,
  Package,
  Phone,
  MapPin,
  Building2,
  Home,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

export const MarqueeBanner: React.FC = () => {
  const { lang } = useLanguage();
  const itemDir = lang === "ar" ? "rtl" : "ltr";

  const serviceItemsEn = [
    { icon: Truck, text: "MOVERS AND PACKERS IN RIYADH" },
    { icon: Home, text: "HOUSE SHIFTING IN RIYADH" },
    { icon: ShieldCheck, text: "VILLA MOVERS AND PACKERS RIYADH" },
    { icon: Building2, text: "OFFICE RELOCATION SERVICES RIYADH" },
    { icon: Package, text: "FURNITURE MOVING AND PACKING RIYADH" },
    { icon: Wrench, text: "OLAYA MOVER PACKER • MALAZ • NARJIS" },
    { icon: Phone, text: `24/7 DISPATCH: ${SITE_CONFIG.phoneFormatted}` },
  ];

  const serviceItemsAr = [
    { icon: Truck, text: "نقل عفش رياض — شركة Movers Packer Riyadh" },
    { icon: Home, text: "نقل عفش منازل وشقق بالرياض مع الفك والتركيب" },
    { icon: ShieldCheck, text: "نقل عفش فلل بالرياض بضمان شامل 100%" },
    { icon: Building2, text: "نقل مكاتب وشركات بالرياض باحترافية" },
    { icon: Package, text: "تغليف الأثاث بالبابلز والكرتون المقوى" },
    { icon: Wrench, text: "نقل عفش العليا • الملز • النرجس • الياسمين" },
    { icon: Phone, text: `اتصال مباشر 24/7: ${SITE_CONFIG.phoneFormatted}` },
  ];

  const locationsEn = [
    "Al Olaya",
    "Al Malaz",
    "Al Narjis",
    "KAFD",
    "Al Yasmin",
    "Al Sahafa",
    "Al Rawdah",
    "Diriyah",
    "Al Sulai",
    "Al Naseem",
    "Al Shifa",
    "Al Murabba",
    "Al Batha",
    "Al Aziziyah",
    "Al Faisaliyyah",
    "Al Mansourah",
    "Al Hamra",
    "Al Yarmuk",
    "Al Qadisiyah",
    "Al Wurud",
    "Al Kharj",
    "Al Majma'ah",
    "Ad Dawadimi",
    "Al Zulfi",
    "Al Muzahimiyah",
    "Wadi ad-Dawasir",
  ];

  const locationsAr = [
    "حي العليا",
    "حي الملز",
    "حي النرجس",
    "كافد KAFD",
    "حي الياسمين",
    "حي الصحافة",
    "حي الروضة",
    "الدرعية",
    "حي السلي",
    "حي النسيم",
    "حي الشفا",
    "حي المربع",
    "حي البطحاء",
    "حي العزيزية",
    "حي الفيصلية",
    "حي المنصورة",
    "حي الحمراء",
    "حي اليرموك",
    "حي القادسية",
    "حي الورود",
    "الخرج",
    "المجمعة",
    "الدوادمي",
    "الزلفي",
    "المزاحمية",
    "وادي الدواسر",
  ];

  const services = lang === "ar" ? serviceItemsAr : serviceItemsEn;
  const locations = lang === "ar" ? locationsAr : locationsEn;

  const renderServiceGroup = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8">
      {services.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={`${prefix}-${idx}`}
            dir={itemDir}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-black tracking-wide whitespace-nowrap"
          >
            <Icon className="w-4 h-4 text-[#07172C] flex-shrink-0" />
            <span>{item.text}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#07172C]/40 ms-3" />
          </div>
        );
      })}
    </div>
  );

  const renderLocationGroup = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-3 sm:gap-4 pr-3 sm:pr-4">
      {locations.map((loc, idx) => (
        <div
          key={`${prefix}-${idx}`}
          dir={itemDir}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E294B] border border-white/15 text-xs font-bold text-slate-100 whitespace-nowrap"
        >
          <MapPin className="w-3 h-3 text-[#FBB017] flex-shrink-0" />
          <span>{loc}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative w-full z-20 overflow-hidden block">
      {/* Row 1: Amber Gold High-Contrast Service Ticker */}
      <div
        dir="ltr"
        className="w-full bg-[#FBB017] text-[#07172C] py-2.5 overflow-hidden border-y border-[#E09800]"
      >
        <div className="animate-marquee">
          {renderServiceGroup("s1")}
          {renderServiceGroup("s2")}
        </div>
      </div>

      {/* Row 2: Midnight Navy Districts & Governorates Ticker */}
      <div
        dir="ltr"
        className="w-full bg-[#07172C] text-slate-200 py-2.5 overflow-hidden border-b border-white/10"
      >
        <div className="animate-marquee-reverse">
          {renderLocationGroup("l1")}
          {renderLocationGroup("l2")}
        </div>
      </div>
    </div>
  );
};
