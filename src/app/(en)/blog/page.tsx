import { Metadata } from "next";
import { BlogHubContent } from "./BlogHubContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Riyadh Moving Guides & Blog | Cost, Packing & Dyna Tips",
  description:
    "Practical moving guides for Riyadh residents: house shifting cost breakdowns, Dyna vs pickup comparison, Split AC relocation, and packing checklists.",
  alternates: getLanguageAlternates("/blog", "en"),
  openGraph: {
    title: "Riyadh Moving Guides & Blog | Movers Packer Riyadh",
    description: "Expert guides on house shifting costs, truck sizing, and packing in Riyadh.",
    url: `${SITE_CONFIG.baseUrl}/blog`,
    siteName: SITE_CONFIG.name.en,
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/blog-moving-checklist.jpg", width: 1200, height: 630, alt: "Riyadh Moving Guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Riyadh Moving Guides & Blog | Movers Packer Riyadh",
    description: "House shifting cost breakdowns, Dyna vs pickup comparison, and Split AC guides.",
    images: ["/images/blog-moving-checklist.jpg"],
  },
};

export default function BlogPage() {
  return <BlogHubContent />;
}
