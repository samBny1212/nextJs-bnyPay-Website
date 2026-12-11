import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "@/styles/site.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { IconSprite } from "@/components/IconSprite";
import { JsonLd } from "@/components/JsonLd";
import { MainRegion } from "@/components/MainRegion";
import { ShellScripts } from "@/components/SiteScripts";
import { siteConfig } from "@/lib/site-config";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, organizationJsonLd } from "@/lib/seo";

/*
 * Runs before first paint (verbatim port of wwwroot/js/head.js). Marks that JavaScript is available so
 * enhanced components can style themselves, applies the saved or device colour theme so the page never
 * flashes the wrong one, and reveals everything if the main script never loads.
 */
const HEAD_SCRIPT = `(function () {
    var root = document.documentElement;
    root.classList.add('js');
    var theme = null;
    try { theme = window.localStorage.getItem('bnypay:theme'); } catch (e) { }
    if (theme !== 'dark' && theme !== 'light') {
        theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    root.setAttribute('data-theme', theme);
    window.setTimeout(function () {
        if (!window.__bnypayReady) { root.classList.add('reveal-fallback'); }
    }, 2500);
})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: { default: DEFAULT_TITLE, template: "%s | Windype" },
  description: DEFAULT_DESCRIPTION,
  applicationName: "Windype",
  icons: {
    icon: [{ url: "/img/brand/icon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/img/brand/icon-180.png" }],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1530",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // data-scroll-behavior: the CSS enables smooth scrolling; this makes page changes jump to the top
    // instantly instead, as a full page load did on the original site.
    <html lang="en-IN" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body>
        <IconSprite />
        <a className="skip-link" href="#main">Skip to main content</a>

        {siteConfig.showPreviewBanner && (
          <div className="preview-banner" role="note">
            <div className="container">
              <Icon name="alert" className="icon--sm" />
              <span>
                Preview build. Content marked as pending is awaiting company and compliance approval. <Link href="/policies">About our policies</Link>
              </span>
            </div>
          </div>
        )}

        <Header dashboardUrl={siteConfig.dashboardUrl} />

        <MainRegion>{children}</MainRegion>

        <Footer dashboardUrl={siteConfig.dashboardUrl} />

        <JsonLd data={organizationJsonLd()} />
        <ShellScripts />
      </body>
    </html>
  );
}
