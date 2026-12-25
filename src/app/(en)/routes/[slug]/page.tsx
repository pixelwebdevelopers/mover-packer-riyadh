import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROUTES_DATA } from "@/data/routesData";
import { RouteDetailContent } from "./RouteDetailContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";
import { INDEXED_ROUTE_SLUGS } from "@/config/seoIndex";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return Object.keys(ROUTES_DATA).map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const route = ROUTES_DATA[params.slug];
  if (!route) return {};

  return {
    title: route.metaTitle.en,
    description: route.metaDescription.en || route.metaDescription.ar,
    alternates: getLanguageAlternates(`/routes/${params.slug}`, "en"),
    ...(INDEXED_ROUTE_SLUGS.has(params.slug)
      ? {}
      : { robots: { index: false, follow: true } }),
    openGraph: {
      title: route.metaTitle.en,
      description: route.metaDescription.en || route.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/routes/${params.slug}`,
      siteName: SITE_CONFIG.name.en,
      locale: "en_US",
      type: "website",
      images: [{ url: "/images/hero-movers.jpg", width: 1200, height: 630, alt: route.metaTitle.en }],
    },
    twitter: {
      card: "summary_large_image",
      title: route.metaTitle.en,
      description: route.metaDescription.en || route.metaDescription.ar,
      images: ["/images/hero-movers.jpg"],
    },
  };
}

export default function RoutePage({ params }: PageProps) {
  const route = ROUTES_DATA[params.slug];
  if (!route) {
    notFound();
  }

  return <RouteDetailContent route={route} />;
}
