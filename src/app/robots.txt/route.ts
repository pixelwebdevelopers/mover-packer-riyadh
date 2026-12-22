import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  const body = [
    "# Movers Packer Riyadh — Robots & AI Content Signals",
    "User-agent: *",
    "Allow: /",
    "Disallow: /count",
    "Disallow: /api/",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "Disallow: /count",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "Disallow: /count",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "Disallow: /count",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "Disallow: /count",
    "",
    "User-agent: anthropic-ai",
    "Allow: /",
    "Disallow: /count",
    "",
    "User-agent: Google-Extended",
    "Allow: /",
    "Disallow: /count",
    "",
    "User-agent: Applebot-Extended",
    "Allow: /",
    "Disallow: /count",
    "",
    `Sitemap: ${SITE_CONFIG.baseUrl}/sitemap.xml`,
    "",
  ].join("\n");

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
