import type { MetadataRoute } from "next";
import { Policies, Products } from "@/lib/content";
import { absoluteUrl } from "@/lib/site-config";

/**
 * /sitemap.xml — every public, indexable page with its canonical URL. Excludes the thank-you page,
 * error pages, external sign-in pages and policies that redirect to a dedicated page.
 */
const PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
  { path: "/merchant-onboarding", priority: 0.8, changeFrequency: "monthly" },
  { path: "/before-you-apply", priority: 0.7, changeFrequency: "monthly" },
  { path: "/trust-and-security", priority: 0.7, changeFrequency: "monthly" },
  { path: "/prohibited-businesses", priority: 0.6, changeFrequency: "monthly" },
  { path: "/developers", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/policies", priority: 0.6, changeFrequency: "monthly" },
  { path: "/grievance-redressal", priority: 0.6, changeFrequency: "yearly" },
  { path: "/regulatory-disclosures", priority: 0.5, changeFrequency: "yearly" },
  { path: "/security", priority: 0.6, changeFrequency: "monthly" },
  { path: "/compliance-governance", priority: 0.6, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.7, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = [
    ...PAGES,
    ...Products.map((p) => ({ path: `/solutions/${p.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
    ...Policies.filter((p) => !p.dedicatedPath).map((p) => ({ path: `/policies/${p.slug}`, priority: 0.4, changeFrequency: "yearly" as const })),
  ];
  const seen = new Set<string>();
  return entries
    .filter((e) => !seen.has(e.path) && seen.add(e.path))
    .map((e) => ({ url: absoluteUrl(e.path), changeFrequency: e.changeFrequency, priority: e.priority }));
}
