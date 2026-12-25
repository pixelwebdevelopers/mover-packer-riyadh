import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { DISTRICTS_DATA } from "@/data/districtsData";
import { ROUTES_DATA } from "@/data/routesData";
import { BLOG_POSTS } from "@/data/blogData";
import { INDEXED_AREA_SLUGS, INDEXED_ROUTE_SLUGS } from "@/config/seoIndex";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.baseUrl;
  const now = new Date();

  // Core canonical site paths (excluding redundant redirects like /riyadh-districts)
  const corePaths = [
    { path: "", changeFrequency: "daily" as const, priority: 1.0 },
    { path: "/prices", changeFrequency: "daily" as const, priority: 0.98 },
    { path: "/services", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/services/house-shifting-riyadh", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/services/villa-movers-riyadh", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/services/office-relocation-riyadh", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/services/furniture-moving-packing-riyadh", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/services/dyna-pickup-riyadh", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/services/kitchen-disassembly-riyadh", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/same-day-movers-riyadh", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/residential-moving", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/furniture-assembly", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/packing-services", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/commercial-office-relocation", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/ac-installation-removal", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/services/intercity-moving", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/fleet", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/areas", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/routes", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/process", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/blog", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/contact", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/terms", changeFrequency: "monthly" as const, priority: 0.5 },
  ];

  // Curated high-value district & regional zone paths
  const districtPaths = Object.keys(DISTRICTS_DATA)
    .filter((slug) => INDEXED_AREA_SLUGS.has(slug))
    .map((slug) => ({
      path: `/areas/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

  // Curated intercity & governorate route paths
  const routePaths = Object.keys(ROUTES_DATA)
    .filter((slug) => INDEXED_ROUTE_SLUGS.has(slug))
    .map((slug) => ({
      path: `/routes/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

  // Blog article paths
  const blogPaths = BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const allPaths = [...corePaths, ...districtPaths, ...routePaths, ...blogPaths];

  // Generate both English (default root) and Arabic (/ar/ prefix) entries
  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const item of allPaths) {
    // English URL
    sitemapEntries.push({
      url: `${baseUrl}${item.path}`,
      lastModified: now,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    });

    // Arabic URL
    sitemapEntries.push({
      url: `${baseUrl}/ar${item.path}`,
      lastModified: now,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    });
  }

  return sitemapEntries;
}
