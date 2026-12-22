import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get("path") || "/";
  const isAr = path === "/ar" || path.startsWith("/ar/");

  const markdown = isAr
    ? `# نقل عفش رياض — Movers Packer Riyadh

> شركة نقل عفش رياض متخصصة في نقل وتغليف الأثاث للمنازل والفلل والمكاتب على مدار 24 ساعة في 20 حياً و16 محافظة بمنطقة الرياض.

## بيانات التواصل المباشر
- **الهاتف والواتساب:** ${SITE_CONFIG.phoneFormatted} (${SITE_CONFIG.whatsappFormatted})
- **المقر:** ${SITE_CONFIG.location.streetAddress}، الرياض، المملكة العربية السعودية
- **الموقع الرسمي:** ${SITE_CONFIG.baseUrl}/ar

## الخدمات الرئيسية
- [نقل عفش منازل وشقق بالرياض](${SITE_CONFIG.baseUrl}/ar/services/house-shifting-riyadh)
- [نقل عفش فلل بالرياض](${SITE_CONFIG.baseUrl}/ar/services/villa-movers-riyadh)
- [نقل مكاتب وشركات بالرياض](${SITE_CONFIG.baseUrl}/ar/services/office-relocation-riyadh)
- [نقل وتغليف الأثاث بالرياض](${SITE_CONFIG.baseUrl}/ar/services/furniture-moving-packing-riyadh)
- [جدول الأسعار](${SITE_CONFIG.baseUrl}/ar/prices)
- [الشروط والأحكام](${SITE_CONFIG.baseUrl}/ar/terms)
`
    : `# Movers Packer Riyadh — Trusted Movers and Packers in Riyadh

> Movers Packer Riyadh provides 24/7 insured house shifting in Riyadh, villa movers and packers, office relocation services, and furniture moving and packing across 20 Riyadh districts and 16 Riyadh Region governorates.

## Contact & Dispatch
- **Phone & WhatsApp:** ${SITE_CONFIG.phoneFormatted} (${SITE_CONFIG.whatsappFormatted})
- **Address:** ${SITE_CONFIG.location.streetAddress}, Riyadh ${SITE_CONFIG.location.postalCode}, Saudi Arabia
- **Website:** ${SITE_CONFIG.baseUrl}
- **Current Path:** ${path}

## Core Services
- [House Shifting in Riyadh](${SITE_CONFIG.baseUrl}/services/house-shifting-riyadh) — From 300–850 SAR (Closed 4.5m Dyna, crew & carpentry)
- [Villa Movers and Packers Riyadh](${SITE_CONFIG.baseUrl}/services/villa-movers-riyadh) — From 1,500–2,800+ SAR (Jumbo 6m Dyna fleet)
- [Office Relocation Services Riyadh](${SITE_CONFIG.baseUrl}/services/office-relocation-riyadh) — Weekend & overnight corporate moves
- [Furniture Moving and Packing Riyadh](${SITE_CONFIG.baseUrl}/services/furniture-moving-packing-riyadh) — 3-layer bubble wrap, cartons & IKEA carpentry

## Key Pages
- [Pricing Guide](${SITE_CONFIG.baseUrl}/prices)
- [Riyadh Districts (20+ Neighborhoods)](${SITE_CONFIG.baseUrl}/areas)
- [16 Riyadh Governorates & Intercity Routes](${SITE_CONFIG.baseUrl}/routes)
- [About Us](${SITE_CONFIG.baseUrl}/about)
- [Contact Us](${SITE_CONFIG.baseUrl}/contact)
- [Terms & Service Guarantee](${SITE_CONFIG.baseUrl}/terms)
`;

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Vary": "Accept",
      "Link":
        '</llms.txt>; rel="alternate"; type="text/plain"; title="LLMs.txt", </.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
    },
  });
}
