import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates } from "@/config/site";

const svc = servicesData["furniture-moving-packing-riyadh"];

export const metadata: Metadata = {
  title: svc.metaTitle.en,
  description: svc.metaDescription.en,
  keywords: svc.metaKeywords.en,
  alternates: getLanguageAlternates("/services/furniture-moving-packing-riyadh", "en"),
};

export default function FurnitureMovingPackingRiyadhPage() {
  return <ServiceDetailTemplate service={svc} />;
}
