"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Clock,
  MapPin,
  Globe,
  Menu,
  ChevronDown,
  Home,
  Wrench,
  Package,
  Building2,
  Wind,
  Navigation,
  Crown,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { lang, switchLanguageUrl, localePath } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname() || "";

  const isActive = (href: string) => {
    const clean = pathname.replace(/^\/ar/, "") || "/";
    if (href === "/") {
      return clean === "/";
    }
    return clean === href || clean.startsWith(`${href}/`);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const phoneRaw = SITE_CONFIG.phoneRaw;
  const phoneFormatted = SITE_CONFIG.phoneFormatted;

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Information Strip */}
      <div className="hidden md:block bg-[#07172C] text-white border-b border-[#FBB017]/20 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            <a
              href={`tel:+${phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-[#FBB017] transition-colors font-bold text-white tracking-wide"
              dir="ltr"
            >
              <Phone className="w-3.5 h-3.5 text-[#FBB017]" />
              <span>{phoneFormatted}</span>
            </a>

            <div className="flex items-center gap-1.5 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-[#FBB017]" />
              <span>
                {lang === "ar"
                  ? "متاحون 24/7 — استجابة فورية لنقل العفش بالرياض"
                  : "Operating 24/7 — Same-Day Dispatch Across Riyadh"}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-[#FBB017]" />
              <span>
                {lang === "ar"
                  ? "20 حي رئيسي و16 محافظة في منطقة الرياض"
                  : "20+ Riyadh Districts & 16 Regional Governorates"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={switchLanguageUrl}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E294B] hover:bg-[#163A66] text-white font-bold transition-all border border-[#FBB017]/30 text-xs"
              aria-label="Switch language"
              title={lang === "en" ? "تبديل إلى العربية" : "Switch to English"}
            >
              <Globe className="w-3.5 h-3.5 text-[#FBB017]" />
              <span>{lang === "en" ? "العربية" : "English"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "glass-header shadow-custom-md py-2 sm:py-2.5"
            : "bg-white border-b border-slate-200 py-2.5 sm:py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-3">
          {/* Brand Logo + Wordmark */}
          <Link
            href={localePath("/")}
            className="flex items-center gap-2.5 sm:gap-3 group"
            aria-label="Movers Packer Riyadh"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 relative rounded-full overflow-hidden border-2 border-[#0B2240] shadow-sm bg-white flex-shrink-0 group-hover:border-[#FBB017] transition-colors">
              <Image
                src="/images/logo.webp"
                alt="Movers Packer Riyadh Logo"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm sm:text-base md:text-lg font-black text-[#0B2240] tracking-tight">
                {lang === "ar" ? "نقل عفش رياض" : "Movers Packer Riyadh"}
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold text-[#9A6000] tracking-wide mt-0.5">
                {lang === "ar" ? "Movers Packer Riyadh • خدمة 24 ساعة" : "House, Villa & Office Relocation"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-5 text-sm font-bold text-[#0B2240]">
            <Link
              href={localePath("/")}
              className={`transition-colors ${
                isActive("/") ? "text-[#D98A00]" : "hover:text-[#D98A00]"
              }`}
            >
              {lang === "ar" ? "الرئيسية" : "Home"}
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <Link
                href={localePath("/services")}
                className={`transition-colors flex items-center gap-1 py-2 ${
                  isActive("/services") ? "text-[#D98A00]" : "hover:text-[#D98A00]"
                }`}
              >
                <span>{lang === "ar" ? "خدماتنا" : "Services"}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform" />
              </Link>

              {/* Mega Dropdown Menu */}
              <div className="absolute top-full start-0 w-[340px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="space-y-1">
                  <Link
                    href={localePath("/services/house-shifting-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#EEF4FA] text-[#0B2240] flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#0B2240] group-hover/item:text-[#FBB017] transition-colors">
                      <Home className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0B2240]">
                        {lang === "ar" ? "نقل عفش المنازل والشقق بالرياض" : "House Shifting in Riyadh"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "نقل شقق واستوديوهات مع الفك والتركيب" : "Apartments, studios & family homes"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/villa-movers-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#FFF8E7] text-[#9A6000] flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#FBB017] group-hover/item:text-[#0B2240] transition-colors">
                      <Crown className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0B2240]">
                        {lang === "ar" ? "نقل عفش الفلل والقصور بالرياض" : "Villa Movers and Packers Riyadh"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "فريق متكامل للفلل والدبلكسات" : "Full-villa white-glove packing & move"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/office-relocation-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center flex-shrink-0 group-hover/item:bg-purple-700 group-hover/item:text-white transition-colors">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0B2240]">
                        {lang === "ar" ? "نقل المكاتب والشركات بالرياض" : "Office Relocation Services Riyadh"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "نقل مكاتب، سيرفرات وأثاث تجاري" : "Corporate desks, IT & weekend moves"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/furniture-moving-packing-riyadh")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0 group-hover/item:bg-emerald-700 group-hover/item:text-white transition-colors">
                      <Package className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0B2240]">
                        {lang === "ar" ? "نقل وتغليف الأثاث بالرياض" : "Furniture Moving & Packing Riyadh"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "تغليف فقاعي وكرتوني ثلاثي الطبقات" : "3-layer bubble, cartons & carpentry"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/furniture-assembly")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center flex-shrink-0 group-hover/item:bg-[#FBB017] group-hover/item:text-[#0B2240] transition-colors">
                      <Wrench className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0B2240]">
                        {lang === "ar" ? "فك وتركيب غرف النوم وايكيا" : "Carpentry & IKEA Assembly"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "نجارون محترفون للمطابخ والدواليب" : "Master carpenters & kitchen fitters"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/ac-installation-removal")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center flex-shrink-0 group-hover/item:bg-cyan-700 group-hover/item:text-white transition-colors">
                      <Wind className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0B2240]">
                        {lang === "ar" ? "فك وتركيب مكيفات سبليت" : "Split AC Removal & Reinstall"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "حبس الفريون وصيانة التبريد" : "Freon lock-down & HVAC setup"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href={localePath("/services/intercity-moving")}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center flex-shrink-0 group-hover/item:bg-blue-700 group-hover/item:text-white transition-colors">
                      <Navigation className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#0B2240]">
                        {lang === "ar" ? "نقل عفش لمحافظات الرياض والمدن" : "Governorates & Intercity Moving"}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {lang === "ar" ? "الخرج، الدرعية، المجمعة، جدة والدمام" : "Al Kharj, Diriyah, Jeddah & Dammam"}
                      </p>
                    </div>
                  </Link>
                </div>

                <div className="mt-2 pt-2 border-t border-slate-100 text-center">
                  <Link
                    href={localePath("/services")}
                    className="text-xs font-black text-[#0B2240] hover:text-[#D98A00] transition-colors"
                  >
                    {lang === "ar" ? "عرض جميع خدمات نقل عفش رياض ←" : "View All Moving Services →"}
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href={localePath("/prices")}
              className={`transition-colors ${
                isActive("/prices") ? "text-[#D98A00]" : "hover:text-[#D98A00]"
              }`}
            >
              {lang === "ar" ? "الأسعار" : "Pricing"}
            </Link>
            <Link
              href={localePath("/fleet")}
              className={`transition-colors ${
                isActive("/fleet") ? "text-[#D98A00]" : "hover:text-[#D98A00]"
              }`}
            >
              {lang === "ar" ? "الأسطول" : "Fleet"}
            </Link>
            <Link
              href={localePath("/areas")}
              className={`transition-colors ${
                isActive("/areas") ? "text-[#D98A00]" : "hover:text-[#D98A00]"
              }`}
            >
              {lang === "ar" ? "أحياء ومحافظات الرياض" : "Districts & Cities"}
            </Link>
            <Link
              href={localePath("/routes")}
              className={`transition-colors ${
                isActive("/routes") ? "text-[#D98A00]" : "hover:text-[#D98A00]"
              }`}
            >
              {lang === "ar" ? "بين المدن" : "Routes"}
            </Link>
            <Link
              href={localePath("/blog")}
              className={`transition-colors ${
                isActive("/blog") ? "text-[#D98A00]" : "hover:text-[#D98A00]"
              }`}
            >
              {lang === "ar" ? "المدونة" : "Blog"}
            </Link>
            <Link
              href={localePath("/about")}
              className={`transition-colors ${
                isActive("/about") ? "text-[#D98A00]" : "hover:text-[#D98A00]"
              }`}
            >
              {lang === "ar" ? "من نحن" : "About"}
            </Link>
            <Link
              href={localePath("/contact")}
              className={`transition-colors ${
                isActive("/contact") ? "text-[#D98A00]" : "hover:text-[#D98A00]"
              }`}
            >
              {lang === "ar" ? "اتصل بنا" : "Contact"}
            </Link>
          </nav>

          {/* Right Header Controls */}
          <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-3">
            <Link
              href={switchLanguageUrl}
              className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#0B2240] font-black text-xs transition-all"
              aria-label="Toggle language"
              title={lang === "en" ? "تبديل إلى العربية" : "Switch to English"}
            >
              <Globe className="w-3.5 h-3.5 text-[#FBB017]" />
              <span>{lang === "en" ? "عربي" : "EN"}</span>
            </Link>

            <a
              href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                lang === "ar"
                  ? "السلام عليكم، أرغب بالحصول على تسعيرة نقل عفش رياض."
                  : "Hello Movers Packer Riyadh, I would like a moving quote in Riyadh."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs sm:text-sm font-bold px-3.5 py-2 rounded-xl shadow-sm transition-all transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`tel:+${phoneRaw}`}
              className="hidden md:inline-flex items-center gap-2 bg-[#0B2240] hover:bg-[#07172C] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-sm transition-all transform hover:-translate-y-0.5 border border-[#0B2240]"
              dir="ltr"
            >
              <Phone className="w-4 h-4 text-[#FBB017]" />
              <span>{phoneFormatted}</span>
            </a>

            <button
              onClick={onOpenMobileMenu}
              className="xl:hidden p-1.5 rounded-xl text-[#0B2240] hover:bg-slate-100 transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-7 h-7 stroke-[2.2]" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
