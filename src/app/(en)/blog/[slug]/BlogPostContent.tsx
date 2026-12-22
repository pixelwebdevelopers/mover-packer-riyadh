"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, HelpCircle, ChevronDown, CheckCircle2, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { BlogPost } from "@/data/blogData";
import { SITE_CONFIG } from "@/config/site";

interface Props {
  post: BlogPost;
}

export const BlogPostContent: React.FC<Props> = ({ post }) => {
  const { lang, localePath } = useLanguage();
  const isAr = lang === "ar";
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const pageUrl = `${SITE_CONFIG.baseUrl}${isAr ? "/ar" : ""}/blog/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": post.title[lang],
        "description": post.metaDescription[lang],
        "image": `${SITE_CONFIG.baseUrl}${post.image}`,
        "datePublished": post.publishedAt,
        "author": { "@type": "Organization", "name": SITE_CONFIG.name[lang] },
        "publisher": { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        "mainEntityOfPage": pageUrl,
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": isAr ? "الرئيسية" : "Home",
            "item": `${SITE_CONFIG.baseUrl}${isAr ? "/ar" : ""}`,
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": isAr ? "المدونة" : "Blog",
            "item": `${SITE_CONFIG.baseUrl}${isAr ? "/ar" : ""}/blog`,
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": post.title[lang],
            "item": pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "mainEntity": post.faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q[lang],
          "acceptedAnswer": { "@type": "Answer", "text": faq.a[lang] },
        })),
      },
    ],
  };

  return (
    <article className="min-h-screen bg-[#F7F5F0]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Breadcrumb
        items={[
          { name: { en: "Blog", ar: "المدونة" }, href: "/blog" },
          { name: post.title },
        ]}
      />

      <header className="bg-[#0B2240] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#FBB017]">
            <span className="px-3 py-1 rounded-full bg-[#FBB017]/15 border border-[#FBB017]/40">
              {post.category[lang]}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime[lang]}
            </span>
            <span className="text-slate-400">{post.publishedAt}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            {post.title[lang]}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {post.excerpt[lang]}
          </p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="relative h-64 sm:h-96 rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
          <Image
            src={post.image}
            alt={post.title[lang]}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Intro */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
          {post.intro[lang].map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Structured HTML Comparison / Pricing Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg sm:text-xl font-black text-[#0B2240]">
              {post.tableTitle[lang]}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#F7F5F0] text-[#0B2240] border-b border-slate-200">
                  {post.tableHeaders[lang].map((h, idx) => (
                    <th key={idx} className="py-3.5 px-4 font-black text-start">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {post.tableRows[lang].map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/80">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3.5 px-4 ${
                          cIdx === 0
                            ? "font-bold text-[#0B2240]"
                            : cIdx === row.length - 1
                            ? "font-black text-[#9A6000]"
                            : "text-slate-600"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Sections */}
        {post.sections.map((sec, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4"
          >
            <h2 className="text-xl font-black text-[#0B2240]">
              {sec.heading[lang]}
            </h2>
            {sec.paragraphs[lang].map((p, pIdx) => (
              <p key={pIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}
            {sec.bullets && (
              <ul className="space-y-2.5 pt-2">
                {sec.bullets[lang].map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#D98A00] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {/* FAQs */}
        <div className="space-y-3">
          <h2 className="text-xl font-black text-[#0B2240]">
            {isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
          </h2>
          {post.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-start font-bold text-sm text-[#0B2240] flex items-center justify-between gap-3"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#FBB017] shrink-0" />
                    <span>{faq.q[lang]}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="bg-[#0B2240] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-white">
              {isAr ? "جاهز لحجز نقل عفش بالرياض؟" : "Ready to Book Your Move in Riyadh?"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {isAr
                ? "احصل على تسعيرة ثابتة خلال دقائق عبر الهاتف أو واتساب."
                : "Get a fixed SAR quote in minutes via phone or WhatsApp."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:+${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FBB017] text-[#07172C] font-black text-xs sm:text-sm"
              dir="ltr"
            >
              <Phone className="w-4 h-4" />
              <span>{SITE_CONFIG.phoneFormatted}</span>
            </a>
            <a
              href={`https://wa.me/${SITE_CONFIG.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#22C55E] text-white font-black text-xs sm:text-sm"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>WhatsApp</span>
            </a>
            <Link
              href={localePath("/prices")}
              className="inline-flex items-center px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
            >
              {isAr ? "حاسبة الأسعار" : "Cost Calculator"}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
