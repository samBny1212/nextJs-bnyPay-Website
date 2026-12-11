import type { CSSProperties } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PublishedEmail, parseTopic } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { ContactForm } from "./ContactForm";

const TITLE = "Contact sales & support";
const DESCRIPTION = "Contact Windype about becoming a merchant, our payment solutions, integrations or support for an existing account.";

// /contact?topic=… variants all share the one canonical /contact URL.
export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/contact" });

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = (await searchParams).topic;
  const topic = parseTopic(Array.isArray(raw) ? raw[0] : raw) ?? "BecomeMerchant";

  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/contact", name: `${TITLE} | Windype`, description: DESCRIPTION, type: "ContactPage" })} />
      <PageHero
        title="Contact sales & support"
        lead="Tell us about your business and what you need. Our team will get back to you about onboarding, products, integration or support."
        eyebrow="Contact"
        breadcrumbs={[{ label: "Contact" }]}
        icon="headset"
      />

      <section className="section">
        <div className="container split split--top">
          <div className="form-card">
            <h2 style={{ fontSize: "var(--fs-h3)" }}>Send us an enquiry</h2>
            <p className="small muted">
              Fields marked <span className="req" aria-hidden="true" style={{ color: "var(--c-danger)" }}>*</span>
              <span className="sr-only">with an asterisk</span> are required.
            </p>

            <ContactForm key={topic} initialTopic={topic} />
          </div>

          <div className="stack">
            <div className="card" data-reveal="">
              <h2 style={{ fontSize: "var(--fs-h3)" }}>Contact details</h2>
              <div className="info-row">
                <span className="info-row__icon"><Icon name="map-pin" /></span>
                <span>
                  <span className="info-row__label">Registered office</span>
                  <address className="info-row__value">
                    6th Floor, Office No 5A,M3M Urbana Business park , Golf Course Extension Road, Sector 67 , Gurugram, Haryana 122102
                  </address>
                </span>
              </div>
              <div className="info-row">
                <span className="info-row__icon"><Icon name="mail" /></span>
                <span>
                  <span className="info-row__label">Email</span>
                  <a className="info-row__value" href={`mailto:${PublishedEmail}`}>{PublishedEmail}</a>
                </span>
              </div>
              <div className="info-row">
                <span className="info-row__icon"><Icon name="phone" /></span>
                <span>
                  <span className="info-row__label">Phone</span>
                  <span className="info-row__value">-------</span>
                </span>
              </div>
            </div>

            <div className="card card--flat" data-reveal="" style={{ "--d": 1 } as CSSProperties}>
              <h2 style={{ fontSize: "var(--fs-h3)" }}>Other ways to get help</h2>
              <div className="info-row">
                <span className="info-row__icon"><Icon name="login" /></span>
                <span>
                  <span className="info-row__label">Existing merchants</span>
                  <a className="info-row__value" href={siteConfig.dashboardUrl} rel="noopener">
                    Merchant login <Icon name="external" className="icon--sm" />
                    <span className="sr-only"> (external site)</span>
                  </a>
                </span>
              </div>
              <div className="info-row">
                <span className="info-row__icon"><Icon name="message" /></span>
                <span>
                  <span className="info-row__label">Complaints</span>
                  <Link className="info-row__value" href="/grievance-redressal">Grievance redressal &amp; escalation</Link>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
