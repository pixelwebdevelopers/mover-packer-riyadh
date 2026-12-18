"use client";

import React from "react";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

export const MobileBottomBar: React.FC = () => {
  const { lang } = useLanguage();
  const phoneRaw = SITE_CONFIG.phoneRaw;

  return (
    <aside
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
      aria-label="Quick Floating Contact"
    >
      {/* Round Phone Call Pill */}
      <a
        href={`tel:+${phoneRaw}`}
        className="w-[52px] h-[52px] sm:w-14 sm:h-14 rounded-full bg-[#0B2240] hover:bg-[#07172C] text-white border-2 border-[#FBB017] shadow-xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
        aria-label={lang === "ar" ? "اتصل الآن" : "Call Movers Packer Riyadh"}
        title={SITE_CONFIG.phoneFormatted}
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-[#FBB017]" />
      </a>

      {/* Round WhatsApp Pill */}
      <a
        href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
          lang === "ar"
            ? "السلام عليكم، أحتاج استفسار وحجز نقل عفش رياض."
            : "Hello Movers Packer Riyadh, I need a moving quote in Riyadh."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-[52px] h-[52px] sm:w-14 sm:h-14 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white shadow-xl flex items-center justify-center pulse-whatsapp transition-transform hover:scale-110 active:scale-95"
        aria-label={lang === "ar" ? "محادثة واتساب" : "Chat on WhatsApp"}
        title="WhatsApp"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
      </a>
    </aside>
  );
};
