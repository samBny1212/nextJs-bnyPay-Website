import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "./site-config";
import { BrandName, Cin, LegalEntity, SupportEmail, type BreadcrumbItem } from "./content";

export const DEFAULT_TITLE = "Windype — Payments, collections and payouts for businesses";
export const DEFAULT_DESCRIPTION =
  "Windype helps businesses accept payments, collect through virtual accounts, send payouts, share payment links and set up UPI mandates.";
export const OG_IMAGE = "/img/brand/icon-512.png";

interface PageMetaInput {
  /** Page title without the " | Windype" suffix. Omit for the home page. */
  title?: string;
  description?: string;
  /** Canonical path, e.g. "/about". */
  path: string;
  /** Force noindex (thank-you and error pages). */
  noIndex?: boolean;
}

/**
 * Builds per-page metadata: unique title and description, canonical URL, Open Graph and Twitter/X cards,
 * and robots directives (noindex everywhere while SITE_ALLOW_INDEXING is false).
 */
export function pageMetadata({ title, description, path, noIndex }: PageMetaInput): Metadata {
  const fullTitle = title ? `${title} | ${BrandName}` : DEFAULT_TITLE;
  const desc = description ?? DEFAULT_DESCRIPTION;
  const canonical = absoluteUrl(path === "/" ? "/" : path.replace(/\/+$/, ""));
  const index = siteConfig.allowIndexing && !noIndex;

  return {
    title: { absolute: fullTitle },
    description: desc,
    alternates: { canonical },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
      : { index: false, follow: siteConfig.allowIndexing },
    openGraph: {
      type: "website",
      siteName: BrandName,
      title: fullTitle,
      description: desc,
      url: canonical,
      locale: "en_IN",
      images: [{ url: absoluteUrl(OG_IMAGE), width: 512, height: 512, alt: "Windype logo" }],
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description: desc,
      images: [absoluteUrl(OG_IMAGE)],
    },
  };
}

// ---- Structured data (Schema.org JSON-LD) --------------------------------------------------------------

const ORG_ID = `${siteConfig.baseUrl}/#organization`;
const WEBSITE_ID = `${siteConfig.baseUrl}/#website`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: BrandName,
        legalName: LegalEntity,
        url: absoluteUrl("/"),
        logo: { "@type": "ImageObject", url: absoluteUrl("/img/brand/windype-logo.svg"), width: 800, height: 158 },
        image: absoluteUrl(OG_IMAGE),
        email: SupportEmail,
        foundingDate: "2023",
        identifier: { "@type": "PropertyValue", propertyID: "CIN", value: Cin },
        address: {
          "@type": "PostalAddress",
          streetAddress: "6th Floor, Office No 5A, M3M Urbana Business Park, Golf Course Extension Road, Sector 67",
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          postalCode: "122102",
          addressCountry: "IN",
        },
        contactPoint: [
          { "@type": "ContactPoint", contactType: "customer support", email: SupportEmail, areaServed: "IN", availableLanguage: ["en"] },
          { "@type": "ContactPoint", contactType: "sales", url: absoluteUrl("/contact"), areaServed: "IN", availableLanguage: ["en"] },
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: BrandName,
        url: absoluteUrl("/"),
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

type WebPageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";

export function webPageJsonLd(opts: { path: string; name: string; description: string; type?: WebPageType }) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function serviceJsonLd(opts: { path: string; name: string; description: string; serviceType: string[] }) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: opts.name,
    description: opts.description,
    url,
    serviceType: opts.serviceType,
    category: "Payment services",
    areaServed: { "@type": "Country", name: "India" },
    provider: { "@id": ORG_ID },
    brand: { "@type": "Brand", name: BrandName },
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  const trail: BreadcrumbItem[] = [{ label: "Home", url: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.label,
      ...(b.url ? { item: absoluteUrl(b.url) } : {}),
    })),
  };
}
