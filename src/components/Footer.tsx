"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowUp, MapPin, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

export const Footer: React.FC = () => {
  const { lang, t, localePath } = useLanguage();
  const phoneRaw = SITE_CONFIG.phoneRaw;
  const phoneFormatted = SITE_CONFIG.phoneFormatted;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-to-b from-[#0B2240] via-[#07172C] to-[#040E1C] text-slate-200 pt-16 pb-14 border-t-4 border-[#FBB017] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 pb-14 border-b border-white/10">
          {/* Column 1: Brand & Logo */}
          <div className="lg:col-span-4 space-y-5">
            <Link href={localePath("/")} className="inline-flex items-center gap-3">
              <div className="w-14 h-14 relative rounded-full overflow-hidden border-2 border-[#FBB017] bg-white shadow-lg flex-shrink-0">
                <Image
                  src="/images/logo.webp"
                  alt="Movers Packer Riyadh"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-lg font-black text-white leading-tight">
                  {lang === "ar" ? "نقل عفش رياض" : "Movers Packer Riyadh"}
                </p>
                <p className="text-xs font-bold text-[#FBB017]">
                  {lang === "ar" ? "Movers Packer Riyadh" : "House, Villa & Office Relocation"}
                </p>
              </div>
            </Link>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal pt-1">
              {t.footer.aboutText}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`tel:+${phoneRaw}`}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0E294B] hover:bg-[#163A66] text-white transition-all border border-white/15 hover:border-[#FBB017] text-sm font-bold"
                aria-label="Call Movers Packer Riyadh"
              >
                <Phone className="w-4 h-4 text-[#FBB017]" />
                <span dir="ltr">{phoneFormatted}</span>
              </a>

              <a
                href={`https://wa.me/${phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#22C55E]/20 hover:bg-[#22C55E] text-white transition-all border border-[#22C55E]/40 hover:border-[#22C55E] text-sm font-bold"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#22C55E]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FBB017]" />
              <span>{t.footer.quickLinks}</span>
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base">
              <li>
                <Link href={localePath("/")} className="text-slate-300 hover:text-[#FBB017] transition-colors font-medium">
                  {lang === "ar" ? "الرئيسية" : "Home"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/prices")} className="text-[#FBB017] hover:underline transition-colors font-bold">
                  {lang === "ar" ? "جدول الأسعار" : "Pricing Guide"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services")} className="text-slate-300 hover:text-[#FBB017] transition-colors font-medium">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href={localePath("/fleet")} className="text-slate-300 hover:text-[#FBB017] transition-colors font-medium">
                  {t.nav.fleet}
                </Link>
              </li>
              <li>
                <Link href={localePath("/areas")} className="text-slate-300 hover:text-[#FBB017] transition-colors font-medium">
                  {lang === "ar" ? "أحياء ومحافظات الرياض" : "Riyadh Districts"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/routes")} className="text-slate-300 hover:text-[#FBB017] transition-colors font-medium">
                  {lang === "ar" ? "النقل بين المدن" : "Intercity Routes"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/about")} className="text-slate-300 hover:text-[#FBB017] transition-colors font-medium">
                  {lang === "ar" ? "من نحن" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/blog")} className="text-slate-300 hover:text-[#FBB017] transition-colors font-medium">
                  {lang === "ar" ? "المدونة والأدلة" : "Moving Guides"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/contact")} className="text-slate-300 hover:text-[#FBB017] transition-colors font-medium">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link href={localePath("/terms")} className="text-slate-300 hover:text-[#FBB017] transition-colors font-medium">
                  {lang === "ar" ? "الشروط والأحكام" : "Terms & Conditions"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Keyword Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FBB017]" />
              <span>{t.footer.servicesTitle}</span>
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-300">
              <li>
                <Link href={localePath("/services/house-shifting-riyadh")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش المنازل والشقق بالرياض" : "House Shifting in Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/villa-movers-riyadh")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش الفلل والقصور بالرياض" : "Villa Movers and Packers Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/office-relocation-riyadh")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "نقل المكاتب والشركات بالرياض" : "Office Relocation Services Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/furniture-moving-packing-riyadh")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "نقل وتغليف الأثاث بالرياض" : "Furniture Moving & Packing Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/dyna-pickup-riyadh")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "دينا نقل عفش بالرياض ووانيت" : "Dyna & Pickup Truck Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/kitchen-disassembly-riyadh")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "فك وتركيب مطابخ بالرياض" : "Kitchen Disassembly Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/services/same-day-movers-riyadh")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش مستعجل بالرياض" : "Same-Day Movers Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/areas/north-riyadh")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش شمال الرياض" : "Movers in North Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/areas/east-riyadh")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش شرق الرياض" : "Movers in East Riyadh"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/areas/al-olaya")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش حي العليا" : "Olaya Mover Packer"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/areas/al-malaz")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش حي الملز" : "Mover Packer in Malaz"}
                </Link>
              </li>
              <li>
                <Link href={localePath("/areas/al-narjis")} className="hover:text-[#FBB017] transition-colors font-medium block">
                  {lang === "ar" ? "نقل عفش حي النرجس" : "Mover Packer in Narjis"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Coverage */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FBB017]" />
              <span>{t.footer.contactInfo}</span>
            </h3>

            <div className="space-y-3 text-sm sm:text-base text-slate-300">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">
                  {lang === "ar" ? "الهاتف المباشر:" : "Direct Phone Desk:"}
                </p>
                <a
                  href={`tel:+${phoneRaw}`}
                  className="text-lg sm:text-xl font-black text-white hover:text-[#FBB017] transition-colors inline-flex items-center gap-2.5"
                >
                  <Phone className="w-5 h-5 text-[#FBB017] flex-shrink-0" />
                  <span dir="ltr">{phoneFormatted}</span>
                </a>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">
                  {lang === "ar" ? "حجوزات الواتساب:" : "WhatsApp Booking:"}
                </p>
                <a
                  href={`https://wa.me/${phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base font-bold text-slate-200 hover:text-[#22C55E] transition-colors inline-flex items-center gap-2.5"
                >
                  <WhatsAppIcon className="w-5 h-5 text-[#22C55E] flex-shrink-0" />
                  <span dir="ltr">{phoneFormatted}</span>
                </a>
              </div>

              <div className="pt-1 flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#FBB017] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300 leading-snug">
                  {lang === "ar"
                    ? "الرياض، المملكة العربية السعودية — تغطية 20 حياً و16 محافظة"
                    : "Al Olaya, Riyadh, Saudi Arabia — Serving 20+ Districts & 16 Governorates"}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs sm:text-sm text-emerald-300 font-bold">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{lang === "ar" ? "متاحون 24/7 طوال أيام الأسبوع" : "Operating 24/7 Round the Clock"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5 text-sm text-slate-300">
          <p className="text-center md:text-start font-medium">
            {t.footer.allRightsReserved}
          </p>

          <div className="flex items-center gap-2 text-sm text-slate-300 text-center font-medium bg-[#0E294B] px-4 py-2 rounded-xl border border-white/10">
            <span>{lang === "ar" ? "تصميم وتطوير بواسطة:" : "Developed by"}</span>
            <a
              href="https://pixelwebdevelopers.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FBB017] hover:text-[#ffd166] font-black text-sm transition-colors underline-offset-4 hover:underline"
            >
              Pixel Web Developers
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0E294B] hover:bg-[#163A66] text-slate-200 hover:text-white transition-colors border border-white/15 text-sm font-bold"
          >
            <span>{lang === "ar" ? "العودة للأعلى" : "Back to Top"}</span>
            <ArrowUp className="w-4 h-4 text-[#FBB017]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
