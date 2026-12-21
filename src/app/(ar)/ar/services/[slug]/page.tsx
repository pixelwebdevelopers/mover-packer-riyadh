import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const svc = servicesData[params.slug];
  if (!svc) {
    return {
      title: "خدمات نقل عفش رياض | Movers Packer Riyadh",
    };
  }

  return {
    title: svc.metaTitle.ar,
    description: svc.metaDescription.ar,
    keywords: svc.metaKeywords.ar,
    alternates: getLanguageAlternates(`/services/${svc.slug}`, "ar"),
    openGraph: {
      title: svc.metaTitle.ar,
      description: svc.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/ar/services/${svc.slug}`,
      siteName: SITE_CONFIG.name.ar,
      locale: "ar_SA",
      type: "website",
    },
  };
}

export default function ArabicServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const svc = servicesData[params.slug];
  if (!svc) {
    notFound();
  }
  return <ServiceDetailTemplate service={svc} />;
}
