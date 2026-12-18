/**
 * Centralized Site & SEO Configuration
 * Movers Packer Riyadh — Bilingual (EN / AR) Moving & Packing Specialists
 */

const getBaseUrl = (): string => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  return "https://moverspackerriyadh.com";
};

export const SITE_CONFIG = {
  name: {
    en: "Movers Packer Riyadh",
    ar: "نقل عفش رياض | Movers Packer Riyadh",
  },
  legalName: "Movers Packer Riyadh Relocation & Logistics",
  baseUrl: getBaseUrl(),
  phoneRaw: "966530474908",
  phoneFormatted: "+966 53 047 4908",
  whatsappFormatted: "0530474908",
  location: {
    city: "Riyadh",
    country: "Saudi Arabia",
    region: "Riyadh Province",
    postalCode: "12211",
    streetAddress: "Olaya Street, Al Olaya District",
    lat: 24.7136,
    lng: 46.6753,
  },
};

export const getCanonicalUrl = (path: string = ""): string => {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.baseUrl}${cleanPath === "/" ? "" : cleanPath}`;
};

export const getLanguageAlternates = (
  path: string = "",
  currentLang: "en" | "ar" = "en"
) => {
  const cleanPath = path.replace(/^\/ar(\/|$)/, "/").replace(/\/$/, "");
  const enPath = cleanPath === "" ? "" : cleanPath;
  const enUrl = `${SITE_CONFIG.baseUrl}${enPath}`;
  const arUrl = `${SITE_CONFIG.baseUrl}/ar${enPath}`;

  return {
    canonical: currentLang === "ar" ? arUrl : enUrl,
    languages: {
      "en-US": enUrl,
      "ar-SA": arUrl,
      "x-default": enUrl,
    },
  };
};
