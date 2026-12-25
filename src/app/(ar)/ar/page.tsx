import { Metadata } from "next";
import HomePage from "../../(en)/page";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "شركة نقل عفش بالرياض من 300 ريال | فك وتركيب وتغليف 24 ساعة",
  description:
    "أفضل شركة نقل عفش بالرياض للشقق والفلل والمكاتب بأسعار تبدأ من 300 ريال. دينا مقفلة، نجارون لفك وتركيب غرف النوم والمطابخ، وتغليف ثلاثي. اتصل: +966 53 047 4908.",
  alternates: getLanguageAlternates("", "ar"),
  openGraph: {
    title: "شركة نقل عفش بالرياض من 300 ريال | دينا مقفلة وفك وتركيب",
    description:
      "خدمة نقل عفش بالرياض 24 ساعة في شمال وشرق وغرب وجنوب الرياض مع نجارين محترفين وتغليف ثلاثي الطبقات.",
    url: `${SITE_CONFIG.baseUrl}/ar`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/images/hero-movers.jpg",
        width: 1200,
        height: 630,
        alt: "شركة نقل عفش بالرياض ودينا النقل المقفلة",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "شركة نقل عفش بالرياض من 300 ريال | دينا مقفلة 24/7",
    description: "نقل عفش بالرياض باحترافية عالية وأسعار تبدأ من 300 ريال في جميع الأحياء.",
    images: ["/images/hero-movers.jpg"],
  },
};

export default HomePage;
