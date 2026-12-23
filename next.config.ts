import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  // Keep the content routes fully static. Enforce a tested CSP before going live.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
          },
        ],
      },
    ];
  },
};
export default createMDX()(config);
