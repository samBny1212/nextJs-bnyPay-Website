"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Products } from "@/lib/content";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

type NavKey = "solutions" | "merchants" | "developers" | "company" | null;

const MERCHANT_LINKS = [
  { url: "/merchant-onboarding", icon: "list-check", title: "Merchant onboarding", desc: "The six stages from registration to go-live" },
  { url: "/before-you-apply", icon: "file-check", title: "Before you apply", desc: "What to prepare before you start" },
  { url: "/prohibited-businesses", icon: "ban", title: "Business eligibility", desc: "Prohibited and restricted businesses" },
  { url: "/trust-and-security", icon: "shield", title: "Trust, risk & security", desc: "How we protect merchants and customers" },
  { url: "/security", icon: "lock", title: "Security", desc: "Encryption, secure APIs and data protection" },
];

// "Pricing & commercials" (/pricing, icon "receipt") is intentionally hidden from this menu, as on the original site.
const COMPANY_LINKS = [
  { url: "/about", icon: "building", title: "About Windype", desc: "Who we are and what we do" },
  { url: "/contact", icon: "headset", title: "Contact & support", desc: "Sales enquiries and help for merchants" },
  { url: "/grievance-redressal", icon: "message", title: "Grievance redressal", desc: "Raise and escalate a complaint" },
  { url: "/compliance-governance", icon: "file-check", title: "Compliance & governance", desc: "AML, KYC, security and grievance framework" },
  { url: "/policies", icon: "scale", title: "Compliance & policies", desc: "Terms, privacy, refunds and more" },
];

const MERCHANT_PATHS = ["/merchant-onboarding", "/before-you-apply", "/prohibited-businesses", "/trust-and-security", "/security"];
const COMPANY_PATHS = ["/about", "/pricing", "/contact", "/policies", "/grievance-redressal", "/regulatory-disclosures", "/compliance-governance"];

/** Which top-level section a page belongs to (the ViewData["Nav"] value on the original site). */
function navFor(path: string): NavKey {
  const under = (base: string) => path === base || path.startsWith(base + "/");
  if (under("/solutions")) return "solutions";
  if (MERCHANT_PATHS.some(under)) return "merchants";
  if (under("/developers")) return "developers";
  if (COMPANY_PATHS.some(under)) return "company";
  return null;
}

export function Header({ dashboardUrl }: { dashboardUrl: string }) {
  const path = (usePathname() || "/").replace(/\/+$/, "").toLowerCase();
  const active = navFor(path);
  const current = (href: string) => (path === href.replace(/\/+$/, "") ? "page" : undefined);
  const itemClass = (key: NavKey) => (active === key ? "nav-item has-menu is-active" : "nav-item has-menu");

  return (
    <header className="site-header" data-header="">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Windype home">
          <Logo width={152} height={30} eager />
        </Link>

        <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle="">
          <span className="sr-only">Open menu</span>
          <span className="burger" aria-hidden="true"><span></span><span></span><span></span></span>
        </button>

        <nav id="site-nav" className="site-nav" aria-label="Main" data-nav="">
          <span className="nav-indicator" aria-hidden="true" data-nav-indicator=""></span>
          <ul className="nav-list">
            <li className={itemClass("solutions")}>
              <button className="nav-link nav-trigger" type="button" aria-expanded="false" aria-controls="menu-solutions" data-menu-trigger="">
                Solutions <Icon name="chevron-down" className="chev" />
              </button>
              <div className="menu-panel menu-panel--mega" id="menu-solutions">
                <ul className="menu-links">
                  {Products.map((product) => {
                    const href = `/solutions/${product.slug}`;
                    return (
                      <li key={product.slug}>
                        <Link className="menu-link" href={href} aria-current={current(href)}>
                          <span className="menu-link__icon"><Icon name={product.icon} /></span>
                          <span>
                            <span className="menu-link__title">{product.name}</span>
                            <span className="menu-link__desc">{product.cardText}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="menu-aside">
                  <div>
                    <strong>Not sure where to start?</strong>
                    {" "}Compare all six solutions and the typical use cases they cover.
                  </div>
                  <Link className="link-arrow" href="/solutions">
                    All solutions <Icon name="arrow-right" className="icon--sm" />
                  </Link>
                </div>
              </div>
            </li>

            <li className={itemClass("merchants")}>
              <button className="nav-link nav-trigger" type="button" aria-expanded="false" aria-controls="menu-merchants" data-menu-trigger="">
                Merchants <Icon name="chevron-down" className="chev" />
              </button>
              <div className="menu-panel menu-panel--list" id="menu-merchants">
                <ul className="menu-links">
                  {MERCHANT_LINKS.map((link) => (
                    <li key={link.url}>
                      <Link className="menu-link" href={link.url} aria-current={current(link.url)}>
                        <span className="menu-link__icon"><Icon name={link.icon} /></span>
                        <span>
                          <span className="menu-link__title">{link.title}</span>
                          <span className="menu-link__desc">{link.desc}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>

            {/* Developers menu: trigger and links are hidden on the original site; the empty item is kept so spacing matches. */}
            <li className={itemClass("developers")}>
              <div className="menu-panel menu-panel--list" id="menu-developers">
                <ul className="menu-links"></ul>
              </div>
            </li>

            <li className={itemClass("company")}>
              <button className="nav-link nav-trigger" type="button" aria-expanded="false" aria-controls="menu-company" data-menu-trigger="">
                Company <Icon name="chevron-down" className="chev" />
              </button>
              <div className="menu-panel menu-panel--list" id="menu-company">
                <ul className="menu-links">
                  {COMPANY_LINKS.map((link) => (
                    <li key={link.url}>
                      <Link className="menu-link" href={link.url} aria-current={current(link.url)}>
                        <span className="menu-link__icon"><Icon name={link.icon} /></span>
                        <span>
                          <span className="menu-link__title">{link.title}</span>
                          <span className="menu-link__desc">{link.desc}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
          <div className="nav-actions">
            <a className="btn btn-secondary btn-sm" href={dashboardUrl} rel="noopener">
              <Icon name="login" className="icon--sm" /> Merchant login
              <span className="sr-only">(opens the Windype dashboard)</span>
            </a>
            <Link className="btn btn-glow btn-sm" href="/contact?topic=BecomeMerchant">
              Become a Merchant <Icon name="arrow-right" className="icon--sm icon--move" />
            </Link>
          </div>
        </nav>

        {/* Visual state comes from html[data-theme] (set by the inline head script); the site script keeps aria-checked in sync. */}
        <button className="theme-toggle" type="button" role="switch" aria-checked="false" title="Switch to dark mode" data-theme-toggle="" suppressHydrationWarning>
          <span className="sr-only">Dark mode</span>
          <svg className="theme-toggle__icon" width="20" height="20" viewBox="0 0 25 25" fill="none" aria-hidden="true" focusable="false">
            <g className="theme-toggle__sun" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path pathLength={1} d="M12.4058 17.7625C15.1672 17.7625 17.4058 15.5239 17.4058 12.7625C17.4058 10.0011 15.1672 7.76251 12.4058 7.76251C9.64434 7.76251 7.40576 10.0011 7.40576 12.7625C7.40576 15.5239 9.64434 17.7625 12.4058 17.7625Z" />
              <path pathLength={1} d="M12.4058 1.76251V3.76251" />
              <path pathLength={1} d="M12.4058 21.7625V23.7625" />
              <path pathLength={1} d="M4.62598 4.98248L6.04598 6.40248" />
              <path pathLength={1} d="M18.7656 19.1225L20.1856 20.5425" />
              <path pathLength={1} d="M1.40576 12.7625H3.40576" />
              <path pathLength={1} d="M21.4058 12.7625H23.4058" />
              <path pathLength={1} d="M4.62598 20.5425L6.04598 19.1225" />
              <path pathLength={1} d="M18.7656 6.40248L20.1856 4.98248" />
            </g>
            <g className="theme-toggle__moon" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path pathLength={1} d="M21.1918 13.2013C21.0345 14.9035 20.3957 16.5257 19.35 17.8781C18.3044 19.2305 16.8953 20.2571 15.2875 20.8379C13.6797 21.4186 11.9398 21.5294 10.2713 21.1574C8.60281 20.7854 7.07479 19.9459 5.86602 18.7371C4.65725 17.5283 3.81774 16.0003 3.4457 14.3318C3.07367 12.6633 3.18451 10.9234 3.76526 9.31561C4.346 7.70783 5.37263 6.29868 6.72501 5.25307C8.07739 4.20746 9.69959 3.56862 11.4018 3.41132C10.4052 4.75958 9.92564 6.42077 10.0503 8.09273C10.175 9.76469 10.8957 11.3364 12.0812 12.5219C13.2667 13.7075 14.8384 14.4281 16.5104 14.5528C18.1823 14.6775 19.8435 14.1979 21.1918 13.2013Z" />
            </g>
          </svg>
        </button>

        <span className="header-progress" aria-hidden="true"></span>
      </div>
    </header>
  );
}
