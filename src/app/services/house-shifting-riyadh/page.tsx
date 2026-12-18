import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates } from "@/config/site";

const svc = servicesData["house-shifting-riyadh"];

export const metadata: Metadata = {
  title: svc.metaTitle.en,
  description: svc.metaDescription.en,
  keywords: svc.metaKeywords.en,
  alternates: getLanguageAlternates("/services/house-shifting-riyadh", "en"),
};

export default function HouseShiftingRiyadhPage() {
  return <ServiceDetailTemplate service={svc} />;
}
