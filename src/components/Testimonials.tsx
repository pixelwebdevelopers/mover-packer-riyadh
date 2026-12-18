"use client";

import React from "react";
import { Star, CheckCircle2, Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const Testimonials: React.FC = () => {
  const { lang, t } = useLanguage();
  const cardDir = lang === "ar" ? "rtl" : "ltr";

  const reviews = t.testimonials.reviews;
  const midpoint = Math.ceil(reviews.length / 2);
  const row1 = reviews.slice(0, midpoint);
  const row2 = reviews.slice(midpoint);

  const renderCard = (
    rev: (typeof reviews)[number],
    key: string
  ) => (
    <div
      key={key}
      dir={cardDir}
      className="w-[290px] sm:w-[360px] shrink-0 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 hover:border-[#FBB017] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between gap-4"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(rev.stars)].map((_, s) => (
              <Star key={s} className="w-4 h-4 fill-[#FBB017] text-[#FBB017]" />
            ))}
          </div>
          <Quote className="w-5 h-5 text-[#FBB017]/50" />
        </div>

        <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
          &ldquo;{rev.text}&rdquo;
        </p>
      </div>

      <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <p className="font-black text-sm text-[#0B2240]">{rev.name}</p>
          <p className="text-[11px] text-slate-500 font-medium">{rev.location}</p>
        </div>
        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF8E7] border border-[#FBB017]/40 text-[#9A6000] text-[10px] font-black shrink-0">
          <CheckCircle2 className="w-3 h-3 text-[#D98A00]" />
          <span>{rev.service}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-16 sm:py-20 bg-[#F7F5F0] border-y border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 sm:mb-12">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <span className="inline-block text-xs uppercase tracking-wider font-black text-[#9A6000] bg-white px-4 py-1.5 rounded-full border border-[#FBB017]/40 shadow-xs">
            {t.testimonials.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B2240]">
            {t.testimonials.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            {t.testimonials.subtitle}
          </p>
        </div>
      </div>

      {/* Dual-Row Endless Testimonials Marquee */}
      <div className="space-y-5">
        {/* Row 1 */}
        <div dir="ltr" className="w-full overflow-hidden">
          <div className="animate-marquee-slow">
            <div className="flex shrink-0 items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5">
              {row1.map((rev, idx) => renderCard(rev, `r1a-${idx}`))}
            </div>
            <div className="flex shrink-0 items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5">
              {row1.map((rev, idx) => renderCard(rev, `r1b-${idx}`))}
            </div>
          </div>
        </div>

        {/* Row 2 (Reverse Direction) */}
        <div dir="ltr" className="w-full overflow-hidden">
          <div className="animate-marquee-slow-reverse">
            <div className="flex shrink-0 items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5">
              {row2.map((rev, idx) => renderCard(rev, `r2a-${idx}`))}
            </div>
            <div className="flex shrink-0 items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5">
              {row2.map((rev, idx) => renderCard(rev, `r2b-${idx}`))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
