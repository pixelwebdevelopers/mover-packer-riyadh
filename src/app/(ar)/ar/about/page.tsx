import { Metadata } from "next";
import { AboutPageContent } from "@/app/(en)/about/AboutPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "من نحن | شركة نقل عفش بالرياض — Movers Packer Riyadh",
  description:
    "تعرف على فريق شركة نقل عفش بالرياض (Movers Packer Riyadh). طاقم محترف لنقل الأثاث المنزلي والمكتبي، فك وتركيب غرف النوم، وتغليف عالي الجودة. اتصل: +966 53 047 4908.",
  alternates: getLanguageAlternates("/about", "ar"),
  openGraph: {
    title: "من نحن | شركة نقل عفش بالرياض",
    description: "فريق متخصص ومرخص لنقل الأثاث والفك والتركيب والتغليف بالرياض.",
    url: `${SITE_CONFIG.baseUrl}/ar/about`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
  },
};

export default function ArabicAboutPage() {
  return <AboutPageContent />;
}
