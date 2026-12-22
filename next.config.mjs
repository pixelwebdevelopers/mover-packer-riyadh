/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Link",
            value:
              '</llms.txt>; rel="alternate"; type="text/plain"; title="LLMs.txt", </api/markdown>; rel="alternate"; type="text/markdown"; title="Markdown", </.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
