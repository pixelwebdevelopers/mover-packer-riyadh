import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get("path") || "/";
  const isAr = path === "/ar" || path.startsWith("/ar/");

  const markdown = isAr
    ? `# شركة نقل عفش بالرياض — Movers Packer Riyadh

> شركة نقل عفش بالرياض متخصصة في نقل وتغليف الأثاث للمنازل والفلل والمكاتب على مدار 24 ساعة بأسعار تبدأ من 300 ريال.

## بيانات التواصل المباشر
- **الهاتف والواتساب:** ${SITE_CONFIG.phoneFormatted} (${SITE_CONFIG.whatsappFormatted})
- **المقر:** ${SITE_CONFIG.location.streetAddress}، الرياض، المملكة العربية السعودية
- **الموقع الرسمي:** ${SITE_CONFIG.baseUrl}/ar

## الخدمات الرئيسية
- [نقل عفش شقق ومنازل بالرياض](${SITE_CONFIG.baseUrl}/ar/services/house-shifting-riyadh)
- [نقل عفش فلل بالرياض](${SITE_CONFIG.baseUrl}/ar/services/villa-movers-riyadh)
- [نقل مكاتب وشركات بالرياض](${SITE_CONFIG.baseUrl}/ar/services/office-relocation-riyadh)
- [نقل وتغليف الأثاث بالرياض](${SITE_CONFIG.baseUrl}/ar/services/furniture-moving-packing-riyadh)
- [دينا نقل عفش بالرياض ووانيت](${SITE_CONFIG.baseUrl}/ar/services/dyna-pickup-riyadh)
- [فك وتركيب مطابخ بالرياض](${SITE_CONFIG.baseUrl}/ar/services/kitchen-disassembly-riyadh)
- [نقل عفش مستعجل بالرياض](${SITE_CONFIG.baseUrl}/ar/services/same-day-movers-riyadh)
- [حاسبة وجدول الأسعار](${SITE_CONFIG.baseUrl}/ar/prices)
- [المدونة وأدلة نقل العفش](${SITE_CONFIG.baseUrl}/ar/blog)
- [الشروط والأحكام](${SITE_CONFIG.baseUrl}/ar/terms)
`
    : `# Movers Packer Riyadh — Movers and Packers in Riyadh

> Movers Packer Riyadh provides 24/7 house shifting in Riyadh, villa movers and packers, office relocation services, kitchen carpentry, and same-day Dyna moves starting from 300 SAR.

## Contact & Dispatch
- **Phone & WhatsApp:** ${SITE_CONFIG.phoneFormatted} (${SITE_CONFIG.whatsappFormatted})
- **Address:** ${SITE_CONFIG.location.streetAddress}, Riyadh ${SITE_CONFIG.location.postalCode}, Saudi Arabia
- **Website:** ${SITE_CONFIG.baseUrl}
- **Current Path:** ${path}

## Core Services
- [House Shifting in Riyadh](${SITE_CONFIG.baseUrl}/services/house-shifting-riyadh) — From 300–950 SAR (Closed Dyna, crew & carpentry)
- [Villa Movers and Packers Riyadh](${SITE_CONFIG.baseUrl}/services/villa-movers-riyadh) — From 1,500–2,800+ SAR (Jumbo 6m Dyna fleet)
- [Office Relocation Services Riyadh](${SITE_CONFIG.baseUrl}/services/office-relocation-riyadh) — Weekend & overnight corporate moves
- [Furniture Moving and Packing Riyadh](${SITE_CONFIG.baseUrl}/services/furniture-moving-packing-riyadh) — 3-layer bubble wrap, cartons & IKEA carpentry
- [Dyna & Pickup Truck for Shifting](${SITE_CONFIG.baseUrl}/services/dyna-pickup-riyadh) — 4.5m/6m Closed Dynas & Express Wanait Pickup
- [Kitchen Disassembly & Installation](${SITE_CONFIG.baseUrl}/services/kitchen-disassembly-riyadh) — Aluminum, IKEA & wood kitchens + marble cutting
- [Same-Day & Urgent Movers](${SITE_CONFIG.baseUrl}/services/same-day-movers-riyadh) — 24/7 rapid dispatch

## Key Pages & Guides
- [Pricing Guide & Cost Calculator](${SITE_CONFIG.baseUrl}/prices)
- [Riyadh Regional Zones (North, East, South, West)](${SITE_CONFIG.baseUrl}/areas)
- [Regional & Intercity Routes](${SITE_CONFIG.baseUrl}/routes)
- [Moving Guides & Blog](${SITE_CONFIG.baseUrl}/blog)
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
