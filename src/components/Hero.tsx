"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  ShieldCheck,
  Star,
  Truck,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

export const Hero: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const phoneRaw = SITE_CONFIG.phoneRaw;
  const phoneFormatted = SITE_CONFIG.phoneFormatted;
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden w-full bg-gradient-to-br from-[#07172C] via-[#0B2240] to-[#112E54] text-white">
      {/* Architectural Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="hidden lg:block absolute -top-32 -end-32 w-[520px] h-[520px] rounded-full bg-[#FBB017]/10 blur-3xl pointer-events-none" />
      <div className="hidden lg:block absolute -bottom-32 -start-20 w-[400px] h-[400px] rounded-full bg-[#0EA5E9]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT / CONTENT COLUMN (7 Cols) */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-start">
            {/* Eyebrow Live Dispatch Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E294B] border border-[#FBB017]/40 text-[#FBB017] text-xs font-bold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span>
                {lang === "ar"
                  ? "نقل عفش رياض • تغطية 20 حياً و16 محافظة على مدار 24 ساعة"
                  : "Movers Packer Riyadh • 24/7 Dispatch in 20+ Districts"}
              </span>
            </div>

            {/* Main H1 */}
            <h1 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-black text-white tracking-tight leading-[1.14]">
              {lang === "ar" ? (
                <>
                  <span className="text-[#FBB017]">نقل عفش رياض</span> باحترافية:
                  <br />
                  فك، تغليف، ونقل آمن للمنازل والفلل والمكاتب
                </>
              ) : (
                <>
                  Trusted{" "}
                  <span className="text-[#FBB017]">Movers and Packers</span>
                  <br />
                  in Riyadh — Fast &amp; Insured
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-slate-200 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-normal">
              {lang === "ar"
                ? "تقدم شركة Movers Packer Riyadh خدمات نقل عفش رياض متكاملة تشمل نقل الشقق والفلل، نقل المكاتب، تغليف الأثاث الثلاثي، وفك وتركيب غرف النوم والمطابخ بأيدي نجارين محترفين في العليا والملز والنرجس وكافة أحياء ومحافظات الرياض."
                : "Movers Packer Riyadh delivers damage-free house shifting in Riyadh, villa movers and packers, office relocation services, and full furniture moving and packing across Al Olaya, Al Malaz, Al Narjis, KAFD, and all 16 Riyadh Region governorates."}
            </p>

            {/* Quick Service Checklist Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {(lang === "ar"
                ? [
                    "نقل عفش منازل وشقق",
                    "نقل فلل وقصور",
                    "نقل مكاتب وشركات",
                    "تغليف فقاعي وكرتوني",
                    "نجارون لفك وتركيب ايكيا",
                  ]
                : [
                    "House Shifting in Riyadh",
                    "Villa Movers & Packers",
                    "Office Relocation Services",
                    "Furniture Moving & Packing",
                    "Master Carpenters & AC Techs",
                  ]
              ).map((pill, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-slate-100"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FBB017] flex-shrink-0" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 bg-[#FBB017] hover:bg-[#E09800] text-[#07172C] font-black px-6 py-4 rounded-xl text-sm sm:text-base shadow-lg shadow-[#FBB017]/20 transition-all transform hover:-translate-y-0.5"
                dir="ltr"
              >
                <Phone className="w-4 h-4 fill-[#07172C]" />
                <span>
                  {lang === "ar"
                    ? `اتصل الآن: ${phoneFormatted}`
                    : `Call Now: ${phoneFormatted}`}
                </span>
              </a>

              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  lang === "ar"
                    ? "السلام عليكم، أرغب في تسعيرة نقل عفش رياض."
                    : "Hello Movers Packer Riyadh, I need a quote for moving in Riyadh."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#22C55E] hover:bg-[#16A34A] text-white font-black px-6 py-4 rounded-xl text-sm sm:text-base shadow-lg shadow-[#22C55E]/20 transition-all transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>
                  {lang === "ar" ? "تسعيرة فورية عبر واتساب" : "Instant WhatsApp Quote"}
                </span>
              </a>

              <Link
                href={localePath("/prices")}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-5 py-4 rounded-xl text-sm transition-all"
              >
                <span>{lang === "ar" ? "جدول الأسعار" : "View Pricing"}</span>
                <ArrowIcon className="w-4 h-4 text-[#FBB017]" />
              </Link>
            </div>

            {/* 3-Column Bento Stats Strip */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-3 border-t border-white/10 max-w-xl">
              <div>
                <p className="text-xl sm:text-2xl font-black text-[#FBB017]">25 Min</p>
                <p className="text-[11px] sm:text-xs text-slate-300 font-medium">
                  {lang === "ar" ? "سرعة الوصول لأي حي" : "Avg. Riyadh Dispatch"}
                </p>
              </div>
              <div className="border-s border-white/10 ps-3 sm:ps-4">
                <p className="text-xl sm:text-2xl font-black text-white">20 + 16</p>
                <p className="text-[11px] sm:text-xs text-slate-300 font-medium">
                  {lang === "ar" ? "أحياء ومحافظات الرياض" : "Districts & Governorates"}
                </p>
              </div>
              <div className="border-s border-white/10 ps-3 sm:ps-4">
                <div className="flex items-center gap-1">
                  <span className="text-xl sm:text-2xl font-black text-white">4.9</span>
                  <Star className="w-4 h-4 text-[#FBB017] fill-[#FBB017]" />
                </div>
                <p className="text-[11px] sm:text-xs text-slate-300 font-medium">
                  {lang === "ar" ? "+950 عملية نقل ناجحة" : "950+ Verified Moves"}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT / VISUAL BENTO CARD (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#FBB017]/30 shadow-2xl bg-[#0E294B]">
              <div className="relative h-[320px] sm:h-[400px] lg:h-[470px] w-full">
                <Image
                  src="/images/hero-movers.jpg"
                  alt="Movers Packer Riyadh Loading Enclosed Dyna Truck"
                  fill
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07172C] via-[#07172C]/25 to-transparent" />
              </div>

              {/* Top Corner Guarantee Pill */}
              <div className="absolute top-4 start-4 bg-[#07172C]/90 backdrop-blur-md border border-[#FBB017]/40 rounded-xl px-3.5 py-2 flex items-center gap-2 shadow-lg">
                <ShieldCheck className="w-4 h-4 text-[#FBB017]" />
                <span className="text-xs font-black text-white">
                  {lang === "ar" ? "ضمان سلامة 100%" : "100% Zero-Damage Guarantee"}
                </span>
              </div>

              {/* Bottom Floating Dispatch Card */}
              <div className="absolute bottom-4 inset-x-4 bg-[#07172C]/95 backdrop-blur-md border border-white/15 rounded-2xl p-4 shadow-2xl">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FBB017] text-[#07172C] flex items-center justify-center flex-shrink-0">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-white">
                        {lang === "ar"
                          ? "دينا نقل عفش مقفلة ومبطنة"
                          : "Closed Weatherproof Dyna Fleet"}
                      </p>
                      <p className="text-[11px] text-slate-300">
                        {lang === "ar"
                          ? "متوفرة في العليا، الملز، النرجس، الياسمين"
                          : "Stationed in Olaya, Malaz, Narjis & KAFD"}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#22C55E]/20 border border-[#22C55E]/40 text-[#22C55E] text-[11px] font-black flex-shrink-0">
                    {lang === "ar" ? "متاح الآن" : "ACTIVE 24/7"}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-white/10 text-center">
                  <div className="bg-white/5 rounded-lg py-1.5 px-2">
                    <p className="text-[10px] text-slate-400">
                      {lang === "ar" ? "الأسعار تبدأ من" : "Starts From"}
                    </p>
                    <p className="text-xs font-black text-[#FBB017]">300 SAR</p>
                  </div>
                  <div className="bg-white/5 rounded-lg py-1.5 px-2">
                    <p className="text-[10px] text-slate-400">
                      {lang === "ar" ? "زمن الوصول" : "Dispatch"}
                    </p>
                    <p className="text-xs font-black text-white flex items-center justify-center gap-1">
                      <Clock className="w-3 h-3 text-[#FBB017]" /> 25m
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-lg py-1.5 px-2">
                    <p className="text-[10px] text-slate-400">
                      {lang === "ar" ? "التغطية" : "Coverage"}
                    </p>
                    <p className="text-xs font-black text-white flex items-center justify-center gap-1">
                      <MapPin className="w-3 h-3 text-[#FBB017]" /> All Riyadh
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
