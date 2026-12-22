import { Metadata } from "next";
import { AboutPageContent } from "./AboutPageContent";
import { getLanguageAlternates } from "@/config/site";

export const metadata: Metadata = {
  title: "About Movers Packer Riyadh | Licensed Riyadh Moving Crew",
  description:
    "Meet Movers Packer Riyadh — licensed residential & commercial movers in Riyadh with master carpenters, 3-layer bubble packing & enclosed Dyna trucks. Call +966 53 047 4908.",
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
