import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SecurityAreas, TONES, pad2 } from "@/lib/content";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Security";
const DESCRIPTION =
  "How Windype protects data and systems: encryption, secure APIs, fraud detection, authentication controls, data retention and business continuity.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/security" });

export default function SecurityPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/security", name: `${TITLE} | Windype`, description: DESCRIPTION })} />
      <PageHero
        title="Security at Windype"
        lead="The safeguards that protect merchant and customer data, our APIs and the systems that keep payments running."
        eyebrow="Trust & security"
        breadcrumbs={[{ label: "Trust, risk & security", url: "/trust-and-security" }, { label: "Security" }]}
        icon="lock"
      />

      <section className="section" aria-labelledby="security-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Security framework</p>
            <h2 id="security-title">Six layers of protection</h2>
            <p className="lead">
              This page describes our approach at a high level. Detailed controls, thresholds and configurations are confidential, because publishing them would make them easier to get around.
            </p>
          </div>

          <div className="pgrid pgrid--3">
            {SecurityAreas.map((a, i) => (
              <article
                key={a.id}
                className={`scard scard--${TONES[i % 3]} pcard`}
                id={a.id}
                data-reveal=""
                data-spotlight=""
                style={{ "--d": i % 3 } as CSSProperties}
                aria-labelledby={`${a.id}-title`}
              >
                <div className="scard__head">
                  <span className="scard__icon"><Icon name={a.icon} /></span>
                  <span className="scard__num" aria-hidden="true">{pad2(i + 1)}</span>
                </div>
                <h3 className="scard__title" id={`${a.id}-title`}>{a.title}</h3>
                <p className="pcard__summary">{a.summary}</p>
                <p className="scard__text">{a.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="merchant-sec-title">
        <div className="container split split--top">
          <div data-reveal="">
            <p className="eyebrow">Your part</p>
            <h2 id="merchant-sec-title">Keeping your integration secure</h2>
            <p className="lead">Security works best when it&apos;s shared. A few habits make a big difference.</p>
          </div>
          <ul className="feature-list" data-reveal="">
            <li><Icon name="lock" /><span><strong>Keep API credentials on your servers.</strong> Never put them in a website, app or public code repository.</span></li>
            <li><Icon name="user-check" /><span><strong>Give staff only the access they need.</strong> Use separate dashboard logins for each person.</span></li>
            <li>
              <Icon name="refresh" />
              <span>
                <strong>Rotate credentials if they may be exposed.</strong> <Link href="/contact?topic=Support">Contact support</Link> and we&apos;ll help.
              </span>
            </li>
            <li><Icon name="alert" /><span><strong>Report anything unusual.</strong> If you notice suspicious transactions or access, tell us promptly.</span></li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="disclosure-title">
        <div className="container">
          <div className="card card--flat" data-reveal="">
            <span className="icon-tile icon-tile--violet"><Icon name="search" /></span>
            <h2 id="disclosure-title" style={{ fontSize: "clamp(1.375rem,1.2rem + .8vw,1.75rem)" }}>Found a security issue?</h2>
            <p>If you believe you&apos;ve found a vulnerability in a Windype system, please follow our responsible disclosure process so we can investigate and fix it.</p>
            <div className="card__footer cluster">
              <Link className="link-arrow" href="/policies/responsible-disclosure">
                Security &amp; Responsible Disclosure <Icon name="arrow-right" className="icon--sm" />
              </Link>
              <Link className="link-arrow" href="/trust-and-security">
                Trust, risk &amp; security <Icon name="arrow-right" className="icon--sm" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaPanel
        cta={{
          title: "Questions about security or compliance?",
          text: "Our team can walk you through how we protect merchants and their customers.",
          primary: { label: "Contact us", url: "/contact" },
          secondary: { label: "Compliance & governance", url: "/compliance-governance" },
        }}
      />
    </>
  );
}
