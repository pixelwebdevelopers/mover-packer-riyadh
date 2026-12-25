import { Metadata } from "next";
import { notFound } from "next/navigation";
import { DISTRICTS_DATA } from "@/data/districtsData";
import { DistrictDetailContent } from "./DistrictDetailContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";
import { INDEXED_AREA_SLUGS } from "@/config/seoIndex";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return Object.keys(DISTRICTS_DATA).map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const district = DISTRICTS_DATA[params.slug];
  if (!district) return {};

  return {
    title: district.metaTitle.en,
    description: district.metaDescription.en || district.metaDescription.ar,
    alternates: getLanguageAlternates(`/areas/${params.slug}`, "en"),
    ...(INDEXED_AREA_SLUGS.has(params.slug)
      ? {}
      : { robots: { index: false, follow: true } }),
    openGraph: {
      title: district.metaTitle.en,
      description: district.metaDescription.en || district.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/areas/${params.slug}`,
      siteName: SITE_CONFIG.name.en,
      locale: "en_US",
      type: "website",
      images: [{ url: "/images/hero-movers.jpg", width: 1200, height: 630, alt: district.name.en }],
    },
    twitter: {
      card: "summary_large_image",
      title: district.metaTitle.en,
      description: district.metaDescription.en || district.metaDescription.ar,
      images: ["/images/hero-movers.jpg"],
    },
  };
}

export default function DistrictPage({ params }: PageProps) {
  const district = DISTRICTS_DATA[params.slug];
  if (!district) {
    notFound();
  }

  return <DistrictDetailContent district={district} />;
}
