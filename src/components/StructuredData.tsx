"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";
import { translations } from "@/translations/content";

export const StructuredData: React.FC = () => {
  const pathname = usePathname() || "/";
  const isAr = pathname === "/ar" || pathname.startsWith("/ar/");
  const t = isAr ? translations.ar : translations.en;

  const masterGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.baseUrl}/#website`,
        "url": SITE_CONFIG.baseUrl,
        "name": isAr ? "نقل عفش رياض - Movers Packer Riyadh" : "Movers Packer Riyadh",
        "alternateName": [
          "نقل عفش رياض",
          "Movers and Packers in Riyadh",
          "شركة نقل عفش بالرياض",
          "دينا نقل عفش رياض",
        ],
        "description": isAr
          ? "شركة نقل عفش رياض للمنازل والفلل والمكاتب مع الفك والتركيب والتغليف الثلاثي وتغطية 20 حياً و16 محافظة."
          : "Movers Packer Riyadh provides 24/7 house shifting, villa movers, office relocation, and furniture moving and packing across all Riyadh districts and governorates.",
        "inLanguage": isAr ? "ar-SA" : "en-US",
        "publisher": {
          "@id": `${SITE_CONFIG.baseUrl}/#movingcompany`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_CONFIG.baseUrl}${isAr ? "/ar" : ""}/#webpage`,
        "url": `${SITE_CONFIG.baseUrl}${isAr ? "/ar" : ""}`,
        "name": isAr ? "نقل عفش رياض | Movers Packer Riyadh" : "Movers Packer Riyadh | Movers and Packers in Riyadh",
        "inLanguage": isAr ? "ar-SA" : "en-US",
        "isPartOf": { "@id": `${SITE_CONFIG.baseUrl}/#website` },
        "about": { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": `${SITE_CONFIG.baseUrl}/images/hero-movers.jpg`,
          "width": 1200,
          "height": 630,
        },
        "thumbnailUrl": `${SITE_CONFIG.baseUrl}/images/hero-movers.jpg`,
      },
      {
        "@type": ["MovingCompany", "LocalBusiness"],
        "@id": `${SITE_CONFIG.baseUrl}/#movingcompany`,
        "name": isAr ? "نقل عفش رياض | Movers Packer Riyadh" : "Movers Packer Riyadh",
        "legalName": SITE_CONFIG.legalName,
        "alternateName": [
          "نقل عفش رياض",
          "Movers and Packers in Riyadh",
          "House Shifting in Riyadh",
          "Villa Movers and Packers Riyadh",
          "Office Relocation Services Riyadh",
          "Furniture Moving and Packing Riyadh",
          "Olaya Mover Packer",
          "Mover Packer in Malaz",
          "Mover Packer in Narjis",
        ],
        "image": `${SITE_CONFIG.baseUrl}/images/hero-movers.jpg`,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_CONFIG.baseUrl}/images/logo.webp`,
          "width": "512",
          "height": "512",
        },
        "telephone": `+${SITE_CONFIG.phoneRaw}`,
        "url": isAr ? `${SITE_CONFIG.baseUrl}/ar` : SITE_CONFIG.baseUrl,
        "priceRange": "$$",
        "currenciesAccepted": "SAR",
        "paymentAccepted": "Cash, Credit Card, Bank Transfer, Mada, STC Pay",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": SITE_CONFIG.location.streetAddress,
          "addressLocality": SITE_CONFIG.location.city,
          "addressRegion": SITE_CONFIG.location.region,
          "postalCode": SITE_CONFIG.location.postalCode,
          "addressCountry": "SA",
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": SITE_CONFIG.location.lat,
          "longitude": SITE_CONFIG.location.lng,
        },
        "sameAs": [
          `https://wa.me/${SITE_CONFIG.phoneRaw}`,
          "https://www.wikidata.org/wiki/Q3692",
          "https://en.wikipedia.org/wiki/Riyadh",
          "https://www.wikidata.org/wiki/Q1148810",
          "https://en.wikipedia.org/wiki/Moving_company",
          `${SITE_CONFIG.baseUrl}/llms.txt`,
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "100",
          "bestRating": "5",
          "worstRating": "1",
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": isAr ? "باقات نقل عفش رياض" : "Riyadh Moving & Packing Packages",
          "itemListElement": [
            {
              "@type": "Offer",
              "name": isAr ? "نقل استوديو أو غرفة واحدة" : "Studio / 1-Bedroom House Shifting",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "350",
                "minPrice": "300",
                "maxPrice": "450",
                "priceCurrency": "SAR",
              },
            },
            {
              "@type": "Offer",
              "name": isAr ? "نقل شقة غرفتين وصالة" : "2-Bedroom Apartment Moving",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "550",
                "minPrice": "450",
                "maxPrice": "650",
                "priceCurrency": "SAR",
              },
            },
            {
              "@type": "Offer",
              "name": isAr ? "نقل فيلا كاملة بالرياض" : "Full Villa Movers & Packers Riyadh",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "2000",
                "minPrice": "1500",
                "maxPrice": "2800",
                "priceCurrency": "SAR",
              },
            },
          ],
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            "opens": "00:00",
            "closes": "23:59",
          },
        ],
        "areaServed": [
          { "@type": "City", "name": "Riyadh" },
          { "@type": "Place", "name": "Al Olaya" },
          { "@type": "Place", "name": "Al Malaz" },
          { "@type": "Place", "name": "Al Narjis" },
          { "@type": "Place", "name": "King Abdullah Financial District (KAFD)" },
          { "@type": "Place", "name": "Al Yasmin" },
          { "@type": "Place", "name": "Al Sahafa" },
          { "@type": "Place", "name": "Al Rawdah" },
          { "@type": "Place", "name": "Diriyah" },
          { "@type": "Place", "name": "Al Sulai" },
          { "@type": "Place", "name": "Al Naseem" },
          { "@type": "Place", "name": "Al Shifa" },
          { "@type": "Place", "name": "Al Murabba" },
          { "@type": "Place", "name": "Al Batha" },
          { "@type": "Place", "name": "Al Aziziyah" },
          { "@type": "Place", "name": "Al Faisaliyyah" },
          { "@type": "Place", "name": "Al Mansourah" },
          { "@type": "Place", "name": "Al Hamra" },
          { "@type": "Place", "name": "Al Yarmuk" },
          { "@type": "Place", "name": "Al Qadisiyah" },
          { "@type": "Place", "name": "Al Wurud" },
          {
            "@type": "AdministrativeArea",
            "name": "Riyadh Province: Al Kharj, Ad Diriyah, Al Majma'ah, Ad Dawadimi, Al Quway'iyah, Afif, Al Zulfi, Shaqra, Hawtat Bani Tamim, Al Aflaj, Wadi ad-Dawasir, Al Hariq, Al Muzahimiyah, Rumah, Thadiq, Huraymila",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.baseUrl}${isAr ? "/ar" : ""}/#faq`,
        "mainEntity": t.faq.items.map((item) => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(masterGraph) }}
    />
  );
};
