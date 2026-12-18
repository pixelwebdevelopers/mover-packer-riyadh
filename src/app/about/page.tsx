import { Metadata } from "next";
import { AboutPageContent } from "./AboutPageContent";
import { getLanguageAlternates } from "@/config/site";

export const metadata: Metadata = {
  title: "About Movers Packer Riyadh | 15+ Years Relocation Excellence",
  description:
    "Learn about Movers Packer Riyadh, the capital's leading moving and logistics provider. Certified carpenters, closed Dyna trucks, 100% damage-free safety guarantee, and 24/7 service. Call 0530474908.",
  keywords: [
    "about riyadh movers packers",
    "best moving company riyadh",
    "reliable movers riyadh",
    "عن شركة نقل عفش بالرياض",
    "افضل شركة نقل اثاث بالرياض",
    "شركة نقل عفش مضمونة ومجربة",
  ],
  alternates: getLanguageAlternates("/about", "en"),
};

export default function AboutPage() {
  return <AboutPageContent />;
}
