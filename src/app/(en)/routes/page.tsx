import { Metadata } from "next";
import { RoutesHubContent } from "./RoutesHubContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Riyadh Governorates & Intercity Moving Routes | Fixed SAR Rates",
  description:
    "Direct enclosed Dyna moving from Riyadh to all 16 Riyadh Province governorates (Al Kharj, Al Majma'ah, Ad Dawadimi, Al Zulfi) & Jeddah, Dammam, Qassim. Call +966 53 047 4908.",
  alternates: getLanguageAlternates("/routes", "en"),
  openGraph: {
    title: "Riyadh Governorates & Intercity Moving Routes | Movers Packer Riyadh",
    description:
      "Daily closed Dyna trucks connecting Riyadh with all 16 regional governorates and major Saudi cities with transparent SAR pricing.",
    url: `${SITE_CONFIG.baseUrl}/routes`,
    siteName: SITE_CONFIG.name.en,
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/hero-movers.jpg", width: 1200, height: 630, alt: "Movers Packer Riyadh Intercity & Governorate Routes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Riyadh Governorates & Intercity Moving Routes",
    description: "Direct enclosed truck moving from Riyadh to 16 governorates and major KSA cities.",
    images: ["/images/hero-movers.jpg"],
  },
};

export default function RoutesHubPage() {
  return <RoutesHubContent />;
}
