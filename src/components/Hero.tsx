"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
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
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

type MovePresetKey = "house" | "villa" | "office";

const HERO_SLIDES = [
  {
    src: "/images/hero-movers.jpg",
    alt: "Movers Packer Riyadh — Navy & Gold Enclosed Dyna Truck in Riyadh",
  },
  {
    src: "/images/service-residential.jpg",
    alt: "House Shifting in Riyadh — Protective Sofa & Furniture Wrapping",
  },
  {
    src: "/images/service-commercial.jpg",
    alt: "Office Relocation Services Riyadh — KAFD Corporate Moving",
  },
  {
    src: "/images/crew-team.jpg",
    alt: "Movers Packer Riyadh — Uniformed Relocation Crew & Fleet",
  },
];

export const Hero: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const [preset, setPreset] = useState<MovePresetKey>("house");
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [mounted, setMounted] = useState<boolean>(false);
  const phoneRaw = SITE_CONFIG.phoneRaw;
  const phoneFormatted = SITE_CONFIG.phoneFormatted;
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
      priceEn: "350 – 850 SAR",
      priceAr: "350 – 850 ريال",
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
  const whatsappText =
    lang === "ar"
      ? `السلام عليكم، أرغب في تسعيرة ${active.labelAr} (نقل عفش رياض).`
      : `Hello Movers Packer Riyadh, I would like a quote for ${active.labelEn} in Riyadh.`;

  return (
    <section className="relative overflow-hidden w-full bg-[#F7F5F0] text-[#0B2240] border-b border-slate-200/80">
      {/* Subtle Architectural Top Accent (Desktop only so mobile image sits flush at top) */}
      <div className="hidden lg:block absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0B2240] via-[#FBB017] to-[#0B2240]" />

      <div className="max-w-7xl mx-auto px-0 lg:px-6 pt-0 pb-10 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* ===============================================================
              AUTO-ADVANCING HERO SLIDER (Full-bleed & clean on mobile, framed on desktop)
              =============================================================== */}
          <div className="lg:col-span-6 lg:order-2 relative">
            <div className="relative rounded-none lg:rounded-3xl overflow-hidden border-0 lg:border-2 lg:border-[#0B2240]/15 shadow-none lg:shadow-2xl bg-[#0B2240]">
              <div className="relative h-[250px] xs:h-[280px] sm:h-[360px] lg:h-[490px] w-full">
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
                <div className="hidden lg:block absolute inset-0 z-20 bg-gradient-to-t from-[#07172C]/85 via-[#07172C]/15 to-transparent pointer-events-none" />
              </div>

              {/* Desktop-only Overlay Pills (Hidden on mobile per request) */}
              <div className="hidden lg:flex absolute top-5 start-5 z-30 bg-[#07172C]/90 backdrop-blur-md border border-[#FBB017]/50 rounded-full px-3.5 py-1.5 items-center gap-2 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                <span className="text-xs font-black text-white">
                  {lang === "ar" ? "وصول خلال 25 دقيقة بالرياض" : "25-Min Dispatch in Riyadh"}
                </span>
              </div>

              <div className="hidden lg:flex absolute top-5 end-5 z-30 bg-white/95 backdrop-blur-md rounded-xl px-3 py-1.5 items-center gap-1.5 shadow-lg border border-slate-200">
                <Star className="w-3.5 h-3.5 text-[#FBB017] fill-[#FBB017]" />
                <span className="text-xs font-black text-[#0B2240]">4.9</span>
                <span className="text-[10px] font-bold text-slate-500">(100+)</span>
              </div>

              <div className="hidden lg:flex absolute bottom-5 inset-x-5 z-30 bg-[#07172C]/90 backdrop-blur-md border border-white/15 rounded-2xl p-4 items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FBB017] text-[#07172C] flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-white leading-tight">
                      {lang === "ar"
                        ? "ضمان سلامة الأثاث 100%"
                        : "100% Zero-Damage Guarantee"}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {lang === "ar"
                        ? "دينا مقفلة • تغليف ثلاثي • نجارون محترفون"
                        : "Closed Dyna Trucks • 3-Layer Wrap • Carpenters"}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#22C55E] text-white text-xs font-black flex-shrink-0">
                  24/7
                </span>
              </div>
            </div>
          </div>

          {/* ===============================================================
              CONTENT & INTERACTIVE QUICK ESTIMATOR (Padded on mobile, flush on desktop)
              =============================================================== */}
          <div className="lg:col-span-6 lg:order-1 px-4 sm:px-6 lg:px-0 space-y-4 sm:space-y-5 text-start">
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
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
              {lang === "ar"
                ? "خدمة نقل عفش رياض متكاملة من الباب للباب في العليا، الملز، النرجس، الياسمين وكافة المحافظات مع فك وتركيب غرف النوم والمطابخ وتغليف ثلاثي الطبقات."
                : "Insured house shifting in Riyadh, villa movers, office relocation services, and furniture moving and packing across Al Olaya, Al Malaz, Al Narjis, KAFD & 16 Riyadh governorates."}
            </p>

            {/* Interactive Move-Type Quick Estimator */}
            <div className="bg-white rounded-2xl border border-slate-200 p-3.5 sm:p-4 shadow-sm space-y-3">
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

            {/* Primary Dual CTAs */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 pt-1">
              <a
                href={`tel:+${phoneRaw}`}
                className="flex items-center justify-center gap-2 bg-[#FBB017] hover:bg-[#E09800] text-[#07172C] font-black px-5 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base shadow-md transition-all transform hover:-translate-y-0.5"
                dir="ltr"
              >
                <Phone className="w-4 h-4 fill-[#07172C]" />
                <span>{lang === "ar" ? `اتصل: ${phoneFormatted}` : `Call: ${phoneFormatted}`}</span>
              </a>

              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#0B2240] hover:bg-[#07172C] text-white font-black px-5 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#22C55E]" />
                <span>{lang === "ar" ? "احجز عبر واتساب" : "Book via WhatsApp"}</span>
              </a>
            </div>

            {/* Compact District Quick Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-600 font-semibold">
              <span className="inline-flex items-center gap-1 text-[#0B2240] font-black">
                <MapPin className="w-3.5 h-3.5 text-[#D98A00]" />
                {lang === "ar" ? "فرق متمركزة في:" : "Crews in:"}
              </span>
              <Link href={localePath("/areas/al-olaya")} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 hover:border-[#FBB017]">
                {lang === "ar" ? "العليا" : "Al Olaya"}
              </Link>
              <Link href={localePath("/areas/al-malaz")} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 hover:border-[#FBB017]">
                {lang === "ar" ? "الملز" : "Al Malaz"}
              </Link>
              <Link href={localePath("/areas/al-narjis")} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 hover:border-[#FBB017]">
                {lang === "ar" ? "النرجس" : "Al Narjis"}
              </Link>
              <Link href={localePath("/areas/kafd")} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 hover:border-[#FBB017]">
                {lang === "ar" ? "كافد" : "KAFD"}
              </Link>
              <Link href={localePath("/areas")} className="text-[#9A6000] font-black hover:underline">
                {lang === "ar" ? "+16 حي ومحافظة" : "+All 36 Locations"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
