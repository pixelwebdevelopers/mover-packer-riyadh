import { Metadata } from "next";
import { BlogHubContent } from "@/app/(en)/blog/BlogHubContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "مدونة وأدلة نقل عفش بالرياض | الأسعار والنصائح 2026",
  description:
    "أدلة عملية شاملة حول تكلفة نقل العفش بالرياض، الفرق بين الدينا والوانيت، وفك وتركيب مكيفات السبليت والتغليف الاحترافي.",
  alternates: getLanguageAlternates("/blog", "ar"),
  openGraph: {
    title: "مدونة وأدلة نقل عفش بالرياض | Movers Packer Riyadh",
    description: "جداول أسعار حقيقية ونصائح عملية لنقل الأثاث في الرياض.",
    url: `${SITE_CONFIG.baseUrl}/ar/blog`,
    siteName: SITE_CONFIG.name.ar,
    locale: "ar_SA",
    type: "website",
    images: [{ url: "/images/blog-moving-checklist.jpg", width: 1200, height: 630, alt: "مدونة نقل عفش بالرياض" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "مدونة وأدلة نقل عفش بالرياض",
    description: "تكلفة نقل العفش بالرياض، الدينا مقابل الوانيت، وفك المكيفات.",
    images: ["/images/blog-moving-checklist.jpg"],
  },
};

export default function ArabicBlogPage() {
  return <BlogHubContent />;
}
