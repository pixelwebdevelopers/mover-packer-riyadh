import { Metadata } from "next";
import { notFound } from "next/navigation";
import { DISTRICTS_DATA } from "@/data/districtsData";
import { DistrictDetailContent } from "@/app/(en)/areas/[slug]/DistrictDetailContent";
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
    title: `${district.metaTitle.ar} | نقل عفش بالرياض`,
    description: district.metaDescription.ar,
    alternates: getLanguageAlternates(`/areas/${params.slug}`, "ar"),
    ...(INDEXED_AREA_SLUGS.has(params.slug)
      ? {}
      : { robots: { index: false, follow: true } }),
    openGraph: {
      title: `${district.metaTitle.ar} | دينا نقل أثاث في ${district.name.ar}`,
      description: district.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/ar/areas/${params.slug}`,
      siteName: SITE_CONFIG.name.ar,
      locale: "ar_SA",
      type: "website",
      images: [{ url: "/images/hero-movers.jpg", width: 1200, height: 630, alt: district.name.ar }],
    },
    twitter: {
      card: "summary_large_image",
      title: district.metaTitle.ar,
      description: district.metaDescription.ar,
      images: ["/images/hero-movers.jpg"],
    },
  };
}

export default function ArabicDistrictPage({ params }: PageProps) {
  const district = DISTRICTS_DATA[params.slug];
  if (!district) {
    notFound();
  }

  return <DistrictDetailContent district={district} />;
}
