import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      name: "Movers Packer Riyadh",
      version: "1.0.0",
      protocolVersion: "2025-03-26",
      capabilities: {
        tools: { listChanged: false },
        resources: { subscribe: false, listChanged: false },
      },
      serverInfo: {
        name: SITE_CONFIG.name.en,
        phone: SITE_CONFIG.phoneFormatted,
        url: SITE_CONFIG.baseUrl,
      },
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  let body: { id?: unknown; method?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON-RPC payload" }, { status: 400 });
  }

  if (body.method === "initialize") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: body.id ?? 1,
      result: {
        protocolVersion: "2025-03-26",
        capabilities: { tools: {}, resources: {} },
        serverInfo: { name: "Movers Packer Riyadh", version: "1.0.0" },
      },
    });
  }

  if (body.method === "tools/list") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: body.id ?? 1,
      result: {
        tools: [
          {
            name: "get_moving_quote",
            description: "Get estimated SAR moving price and WhatsApp booking link in Riyadh.",
            inputSchema: {
              type: "object",
              properties: {
                moveType: { type: "string" },
                district: { type: "string" },
              },
              required: ["moveType"],
            },
          },
        ],
      },
    });
  }

  return NextResponse.json({
    jsonrpc: "2.0",
    id: body.id ?? 1,
    result: { status: "ok" },
  });
}
