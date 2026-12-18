import { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates } from "@/config/site";

const svc = servicesData["office-relocation-riyadh"];

export const metadata: Metadata = {
  title: svc.metaTitle.en,
  description: svc.metaDescription.en,
  keywords: svc.metaKeywords.en,
  alternates: getLanguageAlternates("/services/office-relocation-riyadh", "en"),
};

export default function OfficeRelocationRiyadhPage() {
  return <ServiceDetailTemplate service={svc} />;
}
