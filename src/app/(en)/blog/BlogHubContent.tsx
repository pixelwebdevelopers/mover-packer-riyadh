"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/context/LanguageContext";
import { BLOG_POSTS } from "@/data/blogData";

export const BlogHubContent: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-[#F7F5F0]">
      <Breadcrumb items={[{ name: { en: "Moving Guides & Blog", ar: "مدونة وأدلة نقل العفش" } }]} />

      <PageHero
        badge={{ en: "Riyadh Moving Guides", ar: "دليل نقل العفش بالرياض" }}
        title={{
          en: "Riyadh Relocation Guides & Cost Breakdowns",
          ar: "مدونة وأدلة نقل العفش بالرياض (الأسعار والنصائح)",
        }}
        subtitle={{
          en: "Practical, transparent guides on house shifting costs, Dyna vs. pickup sizing, Split AC relocation, and furniture packing in Riyadh.",
          ar: "مقالات عملية وجداول أسعار حقيقية حول تكلفة نقل العفش بالرياض، اختيار الدينا أو الوانيت، ونقل مكيفات السبليت.",
        }}
      />

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={localePath(`/blog/${post.slug}`)}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-[#FBB017] shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title[lang]}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 start-4 px-3 py-1 rounded-full bg-[#0B2240] text-[#FBB017] text-xs font-black">
                  {post.category[lang]}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D98A00]" />
                      {post.readTime[lang]}
                    </span>
                    <span>•</span>
                    <span>{post.publishedAt}</span>
                  </div>

                  <h2 className="text-xl font-black text-[#0B2240] group-hover:text-[#9A6000] transition-colors leading-snug">
                    {post.title[lang]}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {post.excerpt[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-black text-[#0B2240]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#D98A00]" />
                    <span>{isAr ? "اقرأ الدليل الكامل" : "Read Full Guide"}</span>
                  </span>
                  <ArrowIcon className="w-4 h-4 text-[#D98A00]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
