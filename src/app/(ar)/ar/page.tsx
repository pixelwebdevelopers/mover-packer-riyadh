import { Metadata } from "next";
import HomePage from "../../(en)/page";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "شركة نقل عفش بالرياض | Movers Packer Riyadh لنقل وتغليف الأثاث",
  description:
    "أفضل شركة نقل عفش بالرياض للمنازل والفلل والمكاتب. فك وتركيب غرف النوم والمطابخ، تغليف احترافي، ودينا نقل عفش مقفلة لجميع أحياء ومحافظات الرياض. اتصل: +966 53 047 4908.",
  alternates: getLanguageAlternates("", "ar"),
  openGraph: {
    title: "شركة نقل عفش بالرياض | Movers Packer Riyadh لنقل الأثاث بأمان",
    description:
      "خدمة نقل عفش بالرياض متكاملة 24 ساعة في شمال وشرق وغرب وجنوب الرياض مع فك وتركيب وتغليف احترافي.",
    url: `${SITE_CONFIG.baseUrl}/ar`,
    siteName: "شركة نقل عفش بالرياض - Movers Packer Riyadh",
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/images/hero-movers.jpg",
        width: 1200,
        height: 630,
        alt: "نقل عفش رياض - فريق العمل ودينا النقل المقفلة",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "نقل عفش رياض | دينا نقل أثاث مع الفك والتركيب",
    description: "نقل عفش رياض باحترافية عالية وأسعار تنافسية في جميع الأحياء والمحافظات.",
    images: ["/images/hero-movers.jpg"],
  },
};

export default HomePage;
