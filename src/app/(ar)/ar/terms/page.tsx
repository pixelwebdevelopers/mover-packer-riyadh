import { Metadata } from "next";
import { TermsPageContent } from "@/app/(en)/terms/TermsPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "الشروط والأحكام وضمان الخدمة | نقل عفش رياض",
  description:
    "اطلع على الشروط والأحكام، سياسة الأسعار الثابتة، وضمان سلامة الأثاث لدى شركة Movers Packer Riyadh (+966 53 047 4908).",
  alternates: getLanguageAlternates("/terms", "ar"),
  openGraph: {
    title: "الشروط والأحكام | نقل عفش رياض",
    description: "شروط واضحة وضمان شامل لخدمات نقل عفش رياض.",
    url: `${SITE_CONFIG.baseUrl}/ar/terms`,
    siteName: SITE_CONFIG.name.ar,
    locale: "ar_SA",
    type: "website",
  },
};

export default function ArabicTermsPage() {
  return <TermsPageContent />;
}
