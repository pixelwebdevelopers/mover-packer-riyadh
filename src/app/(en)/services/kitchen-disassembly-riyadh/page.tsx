import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

const svc = servicesData["kitchen-disassembly-riyadh"];

export const metadata: Metadata = {
  title: svc.metaTitle.en,
  description: svc.metaDescription.en,
  keywords: svc.metaKeywords.en,
  alternates: getLanguageAlternates("/services/kitchen-disassembly-riyadh", "en"),
  openGraph: {
    title: svc.metaTitle.en,
    description: svc.metaDescription.en,
    url: `${SITE_CONFIG.baseUrl}/services/kitchen-disassembly-riyadh`,
    siteName: SITE_CONFIG.name.en,
    locale: "en_US",
    type: "website",
    images: [{ url: svc.image, width: 1200, height: 630, alt: svc.heroTitle.en }],
  },
  twitter: {
    card: "summary_large_image",
    title: svc.metaTitle.en,
    description: svc.metaDescription.en,
    images: [svc.image],
  },
};

export default function KitchenDisassemblyRiyadhPage() {
  return <ServiceDetailTemplate service={svc} />;
}
