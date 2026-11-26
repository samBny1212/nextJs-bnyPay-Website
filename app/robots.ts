import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

/** /robots.txt — blocks everything while SITE_ALLOW_INDEXING is false (as the ASP.NET site did before sign-off). */
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/error", "/contact/thank-you"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
