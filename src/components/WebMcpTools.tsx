"use client";

import { useEffect } from "react";
import { SITE_CONFIG } from "@/config/site";

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown>;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool: (tool: WebMcpToolDefinition) => void;
    unregisterTool?: (name: string) => void;
  };
}

export function WebMcpTools() {
  useEffect(() => {
    if (typeof navigator === "undefined") return;
    const nav = navigator as NavigatorWithModelContext;
    if (!nav.modelContext || typeof nav.modelContext.registerTool !== "function") {
      return;
    }

    try {
      nav.modelContext.registerTool({
        name: "get_moving_quote",
        description:
          "Get an instant estimated moving price in SAR and WhatsApp booking link for house shifting, villa movers, or office relocation in Riyadh.",
        inputSchema: {
          type: "object",
          properties: {
            moveType: {
              type: "string",
              enum: ["studio", "2br_apartment", "3br_apartment", "villa", "office"],
              description: "Property or move size",
            },
            district: {
              type: "string",
              description: "Riyadh district or governorate (e.g., Al Olaya, Al Malaz, Al Narjis, Al Kharj)",
            },
          },
          required: ["moveType"],
        },
        execute: async (args) => {
          const moveType = String(args.moveType || "2br_apartment");
          const district = String(args.district || "Riyadh");
          const estimates: Record<string, string> = {
            studio: "300 – 450 SAR",
            "2br_apartment": "450 – 680 SAR",
            "3br_apartment": "680 – 980 SAR",
            villa: "1,500 – 2,800+ SAR",
            office: "Custom Fixed Quote",
          };
          const rate = estimates[moveType] || "450 – 680 SAR";
          return {
            company: SITE_CONFIG.name.en,
            phone: SITE_CONFIG.phoneFormatted,
            district,
            moveType,
            estimatedRate: rate,
            includes: [
              "Closed weatherproof Dyna truck",
              "Trained movers & master carpenters",
              "3-layer bubble wrap & cartons",
            ],
            whatsappUrl: `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent(
              `Hello Movers Packer Riyadh, I need a quote for ${moveType} in ${district}.`
            )}`,
          };
        },
      });

      nav.modelContext.registerTool({
        name: "check_riyadh_coverage",
        description:
          "Check dispatch time and moving availability for any Riyadh district or Riyadh Province governorate.",
        inputSchema: {
          type: "object",
          properties: {
            location: {
              type: "string",
              description: "District or governorate name in Riyadh",
            },
          },
          required: ["location"],
        },
        execute: async (args) => {
          const location = String(args.location || "Al Olaya");
          return {
            location,
            covered: true,
            serviceHours: "24/7",
            estimatedArrival: "20–30 minutes inside Riyadh city; same-day for 16 governorates",
            phone: SITE_CONFIG.phoneFormatted,
          };
        },
      });
    } catch {
      // Ignore if browser modelContext throws
    }
  }, []);

  return null;
}
