"use client";

import React from "react";
import { CheckCircle2, XCircle, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const ComparisonTableSection: React.FC = () => {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  const rows = isAr
    ? [
        {
          feature: "نوع سيارات النقل",
          us: "دينا صندوق مقفل، معزول حرارياً ومبطن بالسجاد",
          them: "شاحنات مكشوفة تعرض الأثاث للشمس والغبار",
        },
        {
          feature: "وضوح السعر والالتزام",
          us: "تسعيرة ثابتة مكتوبة بالواتساب قبل التحرك",
          them: "أسعار أولية منخفضة ثم زيادة مفاجئة عند التحميل",
        },
        {
          feature: "فك وتركيب غرف النوم وايكيا",
          us: "نجارون متخصصون + حفظ المسامير في أكياس مرقمة",
          them: "عمالة غير مختصة قد تتلف المفصلات والأخشاب",
        },
        {
          feature: "مواد التغليف والحماية",
          us: "تغليف ثلاثي: بابلز، فوم زوايا، وسترتش حراري",
          them: "نقل بدون تغليف أو استخدام بطانيات قديمة فقط",
        },
        {
          feature: "فك وتركيب مكيفات السبليت",
          us: "فني تكييف يحبس الفريون داخل الكمبروسر",
          them: "فصل عشوائي يؤدي لتسريب غاز الفريون",
        },
      ]
    : [
        {
          feature: "Moving Truck Type",
          us: "Closed, heat-insulated & carpeted Dyna box trucks",
          them: "Open pickups exposing sofas & beds to sun and dust",
        },
        {
          feature: "Pricing Transparency",
          us: "Fixed written SAR quote confirmed on WhatsApp upfront",
          them: "Low-ball phone quote followed by surprise add-on fees",
        },
        {
          feature: "IKEA & Bedroom Carpentry",
          us: "Dedicated master carpenters + labeled hardware bags",
          them: "Untrained helpers risking stripped screws & wobbly doors",
        },
        {
          feature: "Protective Packing",
          us: "3-layer bubble wrap, foam corners & 3-ply cartons",
          them: "Unwrapped furniture rubbing against truck walls",
        },
        {
          feature: "Split AC Handling",
          us: "Certified HVAC tech performs Freon lock-down",
          them: "Improper disconnection causing costly Freon leaks",
        },
      ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-black text-[#0B2240] bg-[#EEF4FA] px-4 py-1.5 rounded-full border border-blue-200">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D98A00]" />
            <span>{isAr ? "مقارنة معايير الجودة" : "Quality Comparison"}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B2240]">
            {isAr
              ? "الفرق بين شركة نقل عفش بالرياض المعتمدة والناقلين العشوائيين"
              : "Movers Packer Riyadh vs. Unlicensed Street Movers"}
          </h2>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0B2240] text-white">
                  <th className="py-4 px-5 font-black text-start">
                    {isAr ? "معيار المقارنة" : "Comparison Factor"}
                  </th>
                  <th className="py-4 px-5 font-black text-start text-[#FBB017]">
                    {isAr ? "شركة نقل عفش بالرياض (نحن)" : "Movers Packer Riyadh"}
                  </th>
                  <th className="py-4 px-5 font-black text-start text-slate-300">
                    {isAr ? "الناقلون العشوائيون" : "Street / Unverified Movers"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r, i) => (
                  <tr key={i} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-5 font-black text-[#0B2240]">{r.feature}</td>
                    <td className="py-4 px-5 text-slate-800 font-semibold">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{r.us}</span>
                      </span>
                    </td>
                    <td className="py-4 px-5 text-slate-500">
                      <span className="inline-flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{r.them}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
