"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Navigation, Clock, ShieldCheck, Check, ArrowRight, ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

const FEATURED_DISTRICTS = [
  { slug: "al-olaya", en: "Al Olaya", ar: "حي العليا" },
  { slug: "al-malaz", en: "Al Malaz", ar: "حي الملز" },
  { slug: "al-narjis", en: "Al Narjis", ar: "حي النرجس" },
  { slug: "kafd", en: "KAFD", ar: "كافد" },
  { slug: "al-yasmin", en: "Al Yasmin", ar: "حي الياسمين" },
  { slug: "al-sahafa", en: "Al Sahafa", ar: "حي الصحافة" },
  { slug: "al-rawdah", en: "Al Rawdah", ar: "حي الروضة" },
  { slug: "diriyah", en: "Diriyah", ar: "الدرعية" },
  { slug: "al-hamra", en: "Al Hamra", ar: "حي الحمراء" },
  { slug: "al-wurud", en: "Al Wurud", ar: "حي الورود" },
];

export const RiyadhDistricts: React.FC = () => {
  const { lang, t, localePath } = useLanguage();
  const [selectedZone, setSelectedZone] = useState<number>(0);
  const phoneRaw = SITE_CONFIG.phoneRaw;
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section id="districts" className="py-20 bg-[#07172C] text-white relative overflow-hidden">
      {/* Real Riyadh Skyline Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/riyadh-skyline.jpg"
          alt="Riyadh Saudi Arabia City Skyline"
          fill
          className="object-cover object-center opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07172C] via-[#0B2240]/95 to-[#07172C]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-[#FBB017] bg-[#0E294B] px-4 py-1.5 rounded-full border border-[#FBB017]/40">
            {t.districts.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
            {lang === "ar" ? (
              <>
                نقل عفش رياض في <span className="text-[#FBB017]">20 حياً و16 محافظة</span>
              </>
            ) : (
              <>
                Riyadh Districts &amp; Governorates <span className="text-[#FBB017]">24/7</span>
              </>
            )}
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            {t.districts.subtitle}
          </p>
        </div>

        {/* Zone Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
          {t.districts.zones.map((zone, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedZone(idx)}
              className={`px-5 sm:px-6 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 ${
                selectedZone === idx
                  ? "bg-[#FBB017] text-[#07172C] shadow-xl shadow-amber-500/20 scale-105"
                  : "bg-[#0E294B] text-slate-200 hover:bg-[#163A66] border border-white/10"
              }`}
            >
              <Navigation className="w-4 h-4" />
              <span>{zone.region}</span>
            </button>
          ))}
        </div>

        {/* Selected Zone Card */}
        <div className="bg-[#0B2240]/95 backdrop-blur-md rounded-3xl border border-white/15 p-6 sm:p-10 max-w-5xl mx-auto shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-4">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
                <MapPin className="w-6 h-6 text-[#FBB017]" />
                <span>{t.districts.zones[selectedZone].region}</span>
              </h3>
              <p className="text-emerald-400 text-xs sm:text-sm font-bold mt-1.5 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{t.districts.zones[selectedZone].highlight}</span>
              </p>
            </div>

            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? `السلام عليكم، أحتاج نقل عفش رياض في: ${t.districts.zones[selectedZone].region}`
                  : `Hello Movers Packer Riyadh, I need a moving truck in: ${t.districts.zones[selectedZone].region}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-black transition-all shadow-md"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{lang === "ar" ? "طلب دينا في هذا القطاع" : "Dispatch Truck Here"}</span>
            </a>
          </div>

          <div className="pt-6">
            <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-4">
              {lang === "ar" ? "الأحياء والمحافظات المشمولة بالخدمة المباشرة:" : "Covered Neighborhoods & Cities:"}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {t.districts.zones[selectedZone].neighborhoods.map((nh, nIdx) => (
                <div
                  key={nIdx}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#07172C] border border-white/10 text-slate-200 text-xs font-bold hover:border-[#FBB017] transition-colors"
                >
                  <Check className="w-4 h-4 text-[#FBB017] flex-shrink-0" />
                  <span>{nh}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Direct District Guide Links */}
          <div className="mt-7 pt-6 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <p className="text-xs font-black text-[#FBB017] uppercase tracking-wider">
                {lang === "ar" ? "صفحات الأحياء الأكثر طلباً:" : "Popular District Moving Guides:"}
              </p>
              <Link
                href={localePath("/areas")}
                className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-[#FBB017]"
              >
                <span>{lang === "ar" ? "عرض كل الأحياء والمحافظات" : "View All 20 Districts & 16 Cities"}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {FEATURED_DISTRICTS.map((d) => (
                <Link
                  key={d.slug}
                  href={localePath(`/areas/${d.slug}`)}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-[#FBB017] hover:text-[#07172C] text-slate-200 text-xs font-bold transition-colors border border-white/10"
                >
                  {lang === "ar" ? d.ar : d.en}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-[#FBB017] flex-shrink-0" />
            <span>{t.districts.coverageNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
