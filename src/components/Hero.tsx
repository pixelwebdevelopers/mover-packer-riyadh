"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Star,
  Truck,
  MapPin,
  Home,
  Crown,
  Building2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Calculator,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type MovePresetKey = "house" | "villa" | "office";

const HERO_SLIDES = [
  {
    src: "/images/hero-movers.jpg",
    alt: "Movers Packer Riyadh — Navy & Gold Enclosed Dyna Truck in Riyadh",
  },
  {
    src: "/images/villa-movers.webp",
    alt: "Villa Movers and Packers Riyadh — Luxury Marble & Chandelier Relocation",
  },
  {
    src: "/images/service-residential.jpg",
    alt: "House Shifting in Riyadh — Protective Sofa & Furniture Wrapping",
  },
  {
    src: "/images/service-commercial.jpg",
    alt: "Office Relocation Services Riyadh — KAFD Corporate Moving",
  },
];

export const Hero: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const [preset, setPreset] = useState<MovePresetKey>("house");
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [mounted, setMounted] = useState<boolean>(false);
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const presets: Record<
    MovePresetKey,
    {
      labelEn: string;
      labelAr: string;
      icon: React.ElementType;
      priceEn: string;
      priceAr: string;
      specEn: string;
      specAr: string;
      href: string;
    }
  > = {
    house: {
      labelEn: "House Shifting",
      labelAr: "نقل شقة / منزل",
      icon: Home,
      priceEn: "300 – 950 SAR",
      priceAr: "300 – 950 ريال",
      specEn: "Closed 4.5m Dyna • 3–4 Movers + Carpenter",
      specAr: "دينا مقفلة 4.5م • 3-4 عمال + نجار",
      href: "/services/house-shifting-riyadh",
    },
    villa: {
      labelEn: "Villa Movers",
      labelAr: "نقل فيلا / قصر",
      icon: Crown,
      priceEn: "1,500 – 2,800+ SAR",
      priceAr: "1,500 – 2,800+ ريال",
      specEn: "Jumbo 6m Dyna Fleet • 6+ Crew + 2 Carpenters",
      specAr: "أسطول دينا جامبو 6م • +6 عمال + 2 نجار",
      href: "/services/villa-movers-riyadh",
    },
    office: {
      labelEn: "Office Relocation",
      labelAr: "نقل مكتب / شركة",
      icon: Building2,
      priceEn: "Custom Fixed Quote",
      priceAr: "تسعيرة ثابتة للمكاتب",
      specEn: "IT Crating • Weekend / Overnight Execution",
      specAr: "تغليف السيرفرات • تنفيذ ليلي وعطلة الأسبوع",
      href: "/services/office-relocation-riyadh",
    },
  };

  const active = presets[preset];

  return (
    <section className="relative overflow-hidden w-full bg-[#F7F5F0] text-[#0B2240] border-b border-slate-200/80 lg:min-h-[610px] flex flex-col lg:block">
      {/* ===============================================================
          MOBILE FULL-BLEED AUTO-SLIDER (Zero spacing, zero border, zero pills)
          =============================================================== */}
      <div className="block lg:hidden relative w-full h-[260px] xs:h-[290px] sm:h-[360px] bg-[#0B2240]">
        {HERO_SLIDES.map((slide, idx) => {
          if (idx > 0 && !mounted) return null;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === activeSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                className="object-cover object-center"
              />
            </div>
          );
        })}
        {/* Soft bottom melt into Warm Sand background */}
        <div className="absolute inset-x-0 bottom-0 h-16 z-20 bg-gradient-to-t from-[#F7F5F0] to-transparent pointer-events-none" />
      </div>

      {/* ===============================================================
          DESKTOP FULL-BLEED SEAMLESS GRADIENT-MERGED BACKGROUND SLIDER
          =============================================================== */}
      <div className="hidden lg:block absolute inset-y-0 end-0 w-[62%] z-0 overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          if (idx > 0 && !mounted) return null;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === activeSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                className="object-cover object-center"
              />
            </div>
          );
        })}

        {/* Multi-stop gradient blending the photo seamlessly into #F7F5F0 */}
        <div
          className={`absolute inset-0 pointer-events-none ${
            lang === "ar"
              ? "bg-gradient-to-l from-[#F7F5F0] via-[#F7F5F0]/75 via-30% to-transparent"
              : "bg-gradient-to-r from-[#F7F5F0] via-[#F7F5F0]/75 via-30% to-transparent"
          }`}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F7F5F0]/80 to-transparent pointer-events-none" />

        {/* Subtle Floating Trust Pills on the Photo Side (Desktop Only) */}
        <div className="absolute top-7 end-7 z-20 bg-[#07172C]/85 backdrop-blur-md border border-[#FBB017]/50 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
          <span className="text-xs font-black text-white">
            {lang === "ar" ? "خدمة 24/7 في جميع أحياء الرياض" : "24/7 Dispatch Across Riyadh"}
          </span>
        </div>

        <div className="absolute bottom-7 end-7 z-20 bg-[#07172C]/90 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl">
          <div className="w-10 h-10 rounded-xl bg-[#FBB017] text-[#07172C] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-black text-white">
              {lang === "ar" ? "دينا مقفلة وتغليف ثلاثي" : "Closed Dyna & 3-Layer Wrap"}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-300 mt-0.5">
              <Star className="w-3.5 h-3.5 text-[#FBB017] fill-[#FBB017]" />
              <span className="font-bold text-white">4.9</span>
              <span>(100+ {lang === "ar" ? "عملية" : "Moves"})</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===============================================================
          FOREGROUND CONTENT CONTAINER
          =============================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-2 pb-10 lg:py-16 relative z-10 w-full">
        <div className="max-w-xl lg:max-w-[560px] space-y-4 sm:space-y-5 text-start">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B2240] text-[#FBB017] text-[11px] sm:text-xs font-black shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {lang === "ar"
                ? "شركة نقل عفش بالرياض • تغطية شاملة للأحياء والمحافظات"
                : "Movers Packer Riyadh • House, Villa & Office Shifting"}
            </span>
          </div>

          {/* Editorial Headline */}
          <h1 className="text-[28px] xs:text-[32px] sm:text-[42px] lg:text-[46px] font-black text-[#0B2240] tracking-tight leading-[1.15]">
            {lang === "ar" ? (
              <>
                <span className="relative inline-block">
                  <span className="relative z-10">شركة نقل عفش بالرياض</span>
                  <span className="absolute bottom-1 inset-x-0 h-3 bg-[#FBB017]/45 -z-0 rounded-sm" />
                </span>{" "}
                لنقل الشقق والفلل والمكاتب مع الفك والتركيب
              </>
            ) : (
              <>
                Premier{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">Movers &amp; Packers</span>
                  <span className="absolute bottom-1 inset-x-0 h-3 bg-[#FBB017]/50 -z-0 rounded-sm" />
                </span>{" "}
                in Riyadh
              </>
            )}
          </h1>

          {/* Concise Value Prop */}
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
            {lang === "ar"
              ? "خدمة نقل عفش بالرياض متكاملة من الباب للباب في شمال وشرق وغرب وجنوب الرياض مع فك وتركيب غرف النوم والمطابخ وتغليف ثلاثي الطبقات."
              : "Reliable house shifting in Riyadh, villa movers, office relocation services, and furniture moving and packing across Al Olaya, Al Malaz, Al Narjis, KAFD & 16 Riyadh governorates."}
          </p>

          {/* Interactive Move-Type Quick Estimator */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 p-4 shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] sm:text-xs font-black text-[#0B2240] uppercase tracking-wider">
                {lang === "ar"
                  ? "اختر نوع النقل لمعرفة التكلفة التقديرية:"
                  : "Instant Move Estimator — Select Type:"}
              </p>
              <Link
                href={localePath(active.href)}
                className="text-[11px] font-bold text-[#9A6000] hover:underline inline-flex items-center gap-1"
              >
                <span>{lang === "ar" ? "التفاصيل" : "Details"}</span>
                <ArrowIcon className="w-3 h-3" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(presets) as MovePresetKey[]).map((key) => {
                const item = presets[key];
                const Icon = item.icon;
                const isSelected = preset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPreset(key)}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-black transition-all border ${
                      isSelected
                        ? "bg-[#0B2240] text-white border-[#0B2240] shadow-md"
                        : "bg-[#F7F5F0] text-[#0B2240] border-slate-200 hover:border-[#FBB017]"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isSelected ? "text-[#FBB017]" : "text-[#0B2240]"}`} />
                    <span className="truncate">{lang === "ar" ? item.labelAr : item.labelEn}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <div>
                <p className="text-xs sm:text-sm font-black text-[#0B2240]">
                  {lang === "ar" ? active.priceAr : active.priceEn}
                </p>
                <p className="text-[11px] text-slate-500 font-medium">
                  {lang === "ar" ? active.specAr : active.specEn}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 self-start xs:self-auto">
                <Truck className="w-3.5 h-3.5" />
                <span>{lang === "ar" ? "متاح اليوم" : "Available Today"}</span>
              </span>
            </div>
          </div>

          {/* Clean Navigation Actions (No duplicate Call/WhatsApp buttons since floating wall pills are always visible) */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={localePath("/prices")}
              className="inline-flex items-center gap-2 bg-[#0B2240] hover:bg-[#07172C] text-white font-black px-5 py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all transform hover:-translate-y-0.5"
            >
              <Calculator className="w-4 h-4 text-[#FBB017]" />
              <span>{lang === "ar" ? "حاسبة وجدول الأسعار" : "Full Cost Calculator"}</span>
              <ArrowIcon className="w-4 h-4 text-[#FBB017]" />
            </Link>

            <Link
              href={localePath("/services")}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#FFF8E7] text-[#0B2240] border border-slate-300 hover:border-[#FBB017] font-black px-5 py-3.5 rounded-xl text-xs sm:text-sm shadow-xs transition-all"
            >
              <span>{lang === "ar" ? "استعراض الخدمات" : "Explore Services"}</span>
            </Link>
          </div>

          {/* Compact Regional Quick Strip */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-700 font-semibold">
            <span className="inline-flex items-center gap-1 text-[#0B2240] font-black">
              <MapPin className="w-3.5 h-3.5 text-[#D98A00]" />
              {lang === "ar" ? "نخدم:" : "Serving:"}
            </span>
            <Link href={localePath("/areas/north-riyadh")} className="px-2.5 py-1 rounded-md bg-white/90 border border-slate-200 hover:border-[#FBB017]">
              {lang === "ar" ? "شمال الرياض" : "North Riyadh"}
            </Link>
            <Link href={localePath("/areas/east-riyadh")} className="px-2.5 py-1 rounded-md bg-white/90 border border-slate-200 hover:border-[#FBB017]">
              {lang === "ar" ? "شرق الرياض" : "East Riyadh"}
            </Link>
            <Link href={localePath("/areas/south-riyadh")} className="px-2.5 py-1 rounded-md bg-white/90 border border-slate-200 hover:border-[#FBB017]">
              {lang === "ar" ? "جنوب الرياض" : "South Riyadh"}
            </Link>
            <Link href={localePath("/areas/west-riyadh")} className="px-2.5 py-1 rounded-md bg-white/90 border border-slate-200 hover:border-[#FBB017]">
              {lang === "ar" ? "غرب الرياض" : "West Riyadh"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
