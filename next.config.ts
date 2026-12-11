import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/*
 * Security headers (port of Infrastructure/SecurityHeadersMiddleware.cs). Next.js needs inline scripts for
 * hydration and the pre-paint theme script, so script-src allows 'unsafe-inline' (and 'unsafe-eval' in dev only).
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' ws: wss:",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Content-Security-Policy", value: csp },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=2592000" }]),
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Brand and policy images are not fingerprinted; cache them for a week.
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
    // 301 redirects for URLs that changed or are duplicates (permanent: true would send 308).
    return [
      // The ASP.NET template's old /Home/Privacy URL (already a 301 on the original site).
      { source: "/home/privacy", destination: "/policies/privacy-policy", statusCode: 301 },
      { source: "/home", destination: "/", statusCode: 301 },
      { source: "/home/index", destination: "/", statusCode: 301 },
      // Policies that live on a dedicated page (a 302 on the original site; permanent now, to avoid duplicates).
      { source: "/policies/prohibited-businesses", destination: "/prohibited-businesses", statusCode: 301 },
      { source: "/policies/regulatory-disclosures", destination: "/regulatory-disclosures", statusCode: 301 },
      { source: "/solutions/bny-collect", destination: "/solutions/windype-collect", statusCode: 301 },
      // Legal pages of the previous bnypay.in website (linked from the original site's content notes).
      { source: "/terms-conditions", destination: "/policies/merchant-terms", statusCode: 301 },
      { source: "/terms-conditions-2", destination: "/policies/privacy-policy", statusCode: 301 },
    ];
  },
};

export default nextConfig;
