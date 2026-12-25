"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, FileText, Clock, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

export const TermsPageContent: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";

  const sections = isAr
    ? [
        {
          title: "1. التسعير الثابت والمعاينة",
          body: "تعتمد أسعار نقل عفش رياض على حجم الأثاث، عدد الغرف، الطابق، ومستوى التغليف المطلوب. يتم تأكيد السعر النهائي عبر الهاتف أو واتساب قبل تحرك السيارة بدون أي رسوم خفية.",
        },
        {
          title: "2. ضمان السلامة والتعويض",
          body: "تلتزم شركة Movers Packer Riyadh باستخدام تغليف ثلاثي الطبقات وسيارات دينا مقفلة ومبطنة. في حال حدوث أي تلف مباشر ناتج عن الإهمال أثناء التحميل أو النقل، يتم إصلاح القطعة أو تعويضها وفق تقييم عادل وفوري.",
        },
        {
          title: "3. المواعيد والإلغاء",
          body: "يمكن تعديل موعد النقل أو إلغاؤه مجاناً قبل موعد التنفيذ بـ 6 ساعات على الأقل بالتواصل على +966 53 047 4908.",
        },
        {
          title: "4. المقتنيات الشخصية والثمينة",
          body: "يرجى من العميل الاحتفاظ بالمجوهرات، النقود، الأوراق الرسمية، والأجهزة الصغيرة الحساسة بشكل شخصي قبل بدء عملية النقل.",
        },
      ]
    : [
        {
          title: "1. Fixed Quotes & Scope",
          body: "Quotes provided by Movers Packer Riyadh are based on room count, furniture volume, floor access, and selected packing materials. Once confirmed via phone or WhatsApp (+966 53 047 4908), the agreed rate is binding with zero hidden fees.",
        },
        {
          title: "2. Zero-Damage Protection & Guarantee",
          body: "All moves include padded enclosed Dyna trucks and trained handling crews. In the unlikely event of transit damage caused by our crew, we repair or compensate the affected item promptly based on fair market value.",
        },
        {
          title: "3. Rescheduling & Cancellations",
          body: "You may reschedule or cancel your Riyadh move free of charge at least 6 hours prior to the scheduled dispatch window.",
        },
        {
          title: "4. Valuables & Personal Documents",
          body: "Clients are advised to carry cash, jewelry, passports, official deeds, and personal laptops separately during relocation.",
        },
      ];

  return (
    <div className="min-h-screen bg-[#F7F5F0]">
      <Breadcrumb items={[{ name: { en: "Terms & Conditions", ar: "الشروط والأحكام" } }]} />
      <PageHero
        badge={{ en: "Service Policy & Guarantee", ar: "سياسة الخدمة والضمان" }}
        title={{ en: "Terms & Conditions", ar: "الشروط والأحكام — نقل عفش رياض" }}
        subtitle={{
          en: "Transparent booking terms, fixed pricing commitments, and zero-damage protection for every Riyadh move.",
          ar: "شروط حجز واضحة، التزام بالأسعار الثابتة، وضمان سلامة شامل لجميع عمليات النقل.",
        }}
      />

      <section className="py-12 px-4 sm:px-6 max-w-4xl mx-auto space-y-6">
        {sections.map((sec, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2">
            <h2 className="text-lg font-black text-[#0B2240] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#D98A00]" />
              <span>{sec.title}</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
          </div>
        ))}

        {/* Included vs. Client Responsibility Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-black text-[#0B2240]">
              {isAr ? "جدول المسؤوليات أثناء عملية النقل" : "Scope & Responsibility Matrix"}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#F7F5F0] text-[#0B2240] border-b border-slate-200">
                  <th className="py-3 px-4 font-black text-start">{isAr ? "البند" : "Category"}</th>
                  <th className="py-3 px-4 font-black text-start">{isAr ? "مسؤولية الشركة" : "Covered by Movers"}</th>
                  <th className="py-3 px-4 font-black text-start">{isAr ? "مسؤولية العميل" : "Client Preparation"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(isAr
                  ? [
                      ["الأثاث وغرف النوم", "فك، تغليف، نقل، وإعادة تركيب", "إفراغ الأدراج قبل وصول الفريق"],
                      ["الأجهزة الكهربائية", "تغليف ونقل آمن (الثلاجة والغسالة)", "فصل الكهرباء وإذابة الثلج قبل 24 ساعة"],
                      ["المقتنيات الثمينة", "غير مشمولة في الشاحنة", "الاحتفاظ بالنقود والذهب والأوراق الرسمية"],
                      ["تصاريح الكمباوند والأبراج", "تقديم بيانات السائق والسيارة", "تأكيد موافقة إدارة المبنى / الأمن"],
                    ]
                  : [
                      ["Furniture & Bedrooms", "Dismantling, wrapping, transit & reassembly", "Empty dresser & wardrobe drawers"],
                      ["Major Appliances", "Padded upright transport & placement", "Unplug & defrost fridge 24h prior"],
                      ["Valuables & Cash", "Not carried in moving trucks", "Keep gold, cash, IDs & laptops personally"],
                      ["Compound / Tower Permits", "Supply driver ID & truck plate details", "Confirm gate clearance with management"],
                    ]
                ).map((row, rIdx) => (
                  <tr key={rIdx}>
                    <td className="py-3 px-4 font-bold text-[#0B2240]">{row[0]}</td>
                    <td className="py-3 px-4 text-slate-700">{row[1]}</td>
                    <td className="py-3 px-4 text-slate-600">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#0B2240] text-white rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-7 h-7 text-[#FBB017] shrink-0" />
            <div>
              <p className="text-sm font-black">
                {isAr ? "هل لديك استفسار حول شروط النقل؟" : "Questions about our service guarantee?"}
              </p>
              <p className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-[#FBB017]" />
                <span>{isAr ? "متاحون 24/7" : "24/7 Support Desk"}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href={localePath("/contact")}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors"
            >
              {isAr ? "اتصل بنا" : "Contact Us"}
            </Link>
            <a
              href={`tel:+${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FBB017] text-[#07172C] text-xs font-black"
              dir="ltr"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{SITE_CONFIG.phoneFormatted}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
