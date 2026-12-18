"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export const ProcessSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-16 sm:py-20 bg-[#F7F5F0] border-y border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-2.5">
          <span className="inline-block text-xs uppercase tracking-wider font-black text-[#0B2240] bg-white px-4 py-1.5 rounded-full border border-slate-200 shadow-xs">
            {t.process.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B2240]">
            {t.process.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            {t.process.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {t.process.steps.map((st, idx) => (
            <div
              key={idx}
              className="relative bg-white rounded-3xl p-6 border border-slate-200 hover:border-[#FBB017] shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#0B2240] text-[#FBB017] font-black text-base shadow-sm group-hover:bg-[#FBB017] group-hover:text-[#07172C] transition-colors">
                  {st.stepNumber}
                </span>
                <span className="h-0.5 flex-1 bg-slate-100 ms-3 group-hover:bg-[#FBB017]/40 transition-colors" />
              </div>

              <h3 className="text-lg font-black text-[#0B2240] mb-2">
                {st.title}
              </h3>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
