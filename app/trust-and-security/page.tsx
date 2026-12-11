import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { TrustPillars } from "@/lib/content";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Trust, Risk & Security";
const DESCRIPTION =
  "How Windype approaches merchant due diligence, KYC/KYB, fraud risk management, transaction monitoring, ongoing merchant monitoring and information security.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/trust-and-security" });

const H2_STYLE = { fontSize: "clamp(1.375rem,1.2rem + .8vw,1.75rem)" };

export default function TrustAndSecurityPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/trust-and-security", name: `${TITLE} | Windype`, description: DESCRIPTION })} />
      <PageHero
        title="Trust, risk & security"
        lead="Checks start before a merchant goes live and continue afterwards, to protect merchants, their customers and the wider payment ecosystem."
        eyebrow="Merchants"
        breadcrumbs={[{ label: "Trust, risk & security" }]}
        icon="shield"
      />

      <section className="section" aria-label="Trust, risk and security areas">
        <div className="container with-toc">
          <nav className="toc" aria-label="On this page">
            <p className="toc__title">On this page</p>
            <ul>
              {TrustPillars.map((pillar) => (
                <li key={pillar.id}><a href={`#${pillar.id}`}>{pillar.title}</a></li>
              ))}
              <li><a href="#merchants">What merchants can do</a></li>
              <li><a href="#report">Report a vulnerability</a></li>
            </ul>
          </nav>

          <div className="stack" style={{ "--gap": 0 } as CSSProperties}>
            {TrustPillars.map((pillar, i) => (
              <section key={pillar.id} className="card" id={pillar.id} aria-labelledby={`${pillar.id}-title`} data-reveal="">
                <span className={`icon-tile${i % 2 === 1 ? " icon-tile--teal" : ""}`}><Icon name={pillar.icon} /></span>
                <h2 id={`${pillar.id}-title`} style={H2_STYLE}>{pillar.title}</h2>
                <p className="lead" style={{ fontSize: "var(--fs-md)" }}>{pillar.summary}</p>
                <p>{pillar.detail}</p>
                {pillar.id === "information-security" && (
                  <>
                    <p className="small">Security certifications and standards are shown here only after they have been confirmed. </p>
                    <div className="card__footer">
                      <Link className="link-arrow" href="/security">
                        Security at Windype <Icon name="arrow-right" className="icon--sm" />
                      </Link>
                    </div>
                  </>
                )}
              </section>
            ))}

            <section id="merchants" aria-labelledby="merchants-title" data-reveal="">
              <h2 id="merchants-title" style={{ ...H2_STYLE, marginTop: "var(--s-5)" }}>What merchants can do</h2>
              <p className="muted">General good practice that helps keep your account and your customers safe.</p>
              <ul className="feature-list">
                <li><Icon name="lock" /><span><strong>Protect your dashboard credentials.</strong> Use strong, unique passwords and don&apos;t share logins between staff.</span></li>
                <li><Icon name="shield" /><span><strong>Turn on available security features.</strong> Use the account security options offered to you, and give staff only the access they need.</span></li>
                <li><Icon name="file" /><span><strong>Keep your website policies current.</strong> Update your terms, privacy and refund policies when your business changes.</span></li>
                <li>
                  <Icon name="alert" />
                  <span>
                    <strong>Report suspicious activity.</strong> If you notice unusual transactions or access, <Link href="/contact?topic=Support">contact support</Link> promptly.
                  </span>
                </li>
              </ul>
            </section>

            <section className="card card--flat" id="report" aria-labelledby="report-title" data-reveal="">
              <span className="icon-tile icon-tile--violet"><Icon name="search" /></span>
              <h2 id="report-title" style={H2_STYLE}>Report a security vulnerability</h2>
              <p>If you believe you&apos;ve found a security issue in a Windype system, please follow our responsible disclosure process.</p>
              <div className="card__footer">
                <Link className="link-arrow" href="/policies/responsible-disclosure">
                  Security &amp; Responsible Disclosure <Icon name="arrow-right" className="icon--sm" />
                </Link>
              </div>
            </section>
          </div>
        </div>
      </section>

      <CtaPanel
        cta={{
          title: "Want to understand our onboarding checks?",
          text: "See how due diligence and verification fit into the six stages of merchant onboarding.",
          primary: { label: "View merchant onboarding", url: "/merchant-onboarding" },
          secondary: { label: "Contact us", url: "/contact" },
        }}
      />
    </>
  );
}
