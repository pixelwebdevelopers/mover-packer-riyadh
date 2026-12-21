import { Metadata } from "next";
import { AreasHubContent } from "./AreasHubContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Riyadh Districts Moving Coverage | 20+ Neighborhoods 24/7",
  description:
    "Fast 25-minute moving dispatch across 20+ Riyadh districts: Al Olaya, Al Malaz, Al Narjis, KAFD, Al Yasmin, Diriyah, Al Rawdah & more. Call +966 53 047 4908.",
  alternates: getLanguageAlternates("/areas", "en"),
  openGraph: {
    title: "Riyadh Districts Covered by Movers Packer Riyadh (24/7)",
    description:
      "Dedicated moving crews and closed Dyna trucks stationed across North, Central, East, West & South Riyadh for 25-minute arrival.",
    url: `${SITE_CONFIG.baseUrl}/areas`,
    siteName: SITE_CONFIG.name.en,
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/hero-movers.jpg", width: 1200, height: 630, alt: "Movers Packer Riyadh District Coverage" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Riyadh Districts Moving Coverage | Movers Packer Riyadh",
    description: "25-minute dispatch across Al Olaya, Al Malaz, Al Narjis, KAFD & 20+ Riyadh districts.",
    images: ["/images/hero-movers.jpg"],
  },
};

export default function AreasHubPage() {
  return <AreasHubContent />;
}
