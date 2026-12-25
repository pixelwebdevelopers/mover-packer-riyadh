"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BLOG_POSTS } from "@/data/blogData";

export const BlogPreviewSection: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const featured = BLOG_POSTS.slice(0, 4);

  return (
    <section className="py-16 sm:py-20 bg-[#F7F5F0] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-black text-[#9A6000] bg-white px-3.5 py-1.5 rounded-full border border-[#FBB017]/40">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isAr ? "أدلة ومقالات نقل العفش" : "Riyadh Moving Guides"}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B2240]">
              {isAr
                ? "نصائح وأسعار عملية قبل نقل عفشك بالرياض"
                : "Practical Moving Cost & Packing Guides for Riyadh"}
            </h2>
          </div>

          <Link
            href={localePath("/blog")}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B2240] hover:bg-[#07172C] text-white text-xs sm:text-sm font-black self-start md:self-auto transition-colors"
          >
            <span>{isAr ? "عرض جميع المقالات" : "View All Guides"}</span>
            <ArrowIcon className="w-4 h-4 text-[#FBB017]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((post) => (
            <Link
              key={post.slug}
              href={localePath(`/blog/${post.slug}`)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#FBB017] shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title[lang]}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 start-3 px-2.5 py-1 rounded-lg bg-[#0B2240]/90 text-[#FBB017] text-[10px] font-black">
                  {post.category[lang]}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <p className="text-[11px] text-slate-500 font-semibold inline-flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#D98A00]" />
                    <span>{post.readTime[lang]}</span>
                  </p>
                  <h3 className="text-sm sm:text-base font-black text-[#0B2240] group-hover:text-[#9A6000] leading-snug">
                    {post.title[lang]}
                  </h3>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-black text-[#0B2240]">
                  <span>{isAr ? "اقرأ الدليل" : "Read Guide"}</span>
                  <ArrowIcon className="w-4 h-4 text-[#D98A00]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
