/**
 * Site-wide settings, read from environment variables (see .env.example).
 * Mirrors the "Site" section of the ASP.NET appsettings.json.
 */

function bool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value.trim() === "") return fallback;
  return /^(1|true|yes|on)$/i.test(value.trim());
}

function trimSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

export const siteConfig = {
  /** Public base URL, used for canonical, Open Graph, sitemap and robots URLs. */
  baseUrl: trimSlash(process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://bnypay.in"),
  /** When false, every page sends noindex and robots.txt disallows everything. */
  allowIndexing: bool(process.env.SITE_ALLOW_INDEXING, true),
  /** Shows the "preview build — content pending review" banner on every page. */
  showPreviewBanner: bool(process.env.SITE_SHOW_PREVIEW_BANNER, false),
  /** Merchant dashboard sign-in. */
  dashboardUrl: process.env.SITE_DASHBOARD_URL || "https://dashboard.bnypay.in/",
  /** Developer portal. */
  developerPortalUrl: process.env.SITE_DEVELOPER_PORTAL_URL || "https://dev.bnypay.in/",
  /** Folder where contact enquiries are stored as JSON lines. */
  enquiryStoragePath: process.env.ENQUIRY_STORAGE_PATH || "App_Data/enquiries",
} as const;

/** Absolute URL for a site path, e.g. absoluteUrl("/about"). */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return siteConfig.baseUrl + (path.startsWith("/") ? path : `/${path}`);
}
