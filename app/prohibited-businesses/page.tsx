import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Prohibited & Restricted Businesses";
const DESCRIPTION =
  "Business eligibility for Windype: how prohibited and restricted business categories work, and where the approved policy will be published.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/prohibited-businesses" });

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function ProhibitedBusinessesPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/prohibited-businesses", name: `${TITLE} | Windype`, description: DESCRIPTION })} />
      <PageHero
        title="Prohibited & restricted businesses"
        lead="Some business types cannot be supported by Windype, and others can be supported only after additional review or with conditions."
        eyebrow="Business eligibility"
        breadcrumbs={[{ label: "Business eligibility" }]}
        icon="ban"
      />

      <section className="section" aria-labelledby="status-title">
        <div className="container container--narrow">
          <h2 id="status-title" className="sr-only">Policy status</h2>
          <div className="grid grid--2" style={{ marginTop: "var(--s-6)" }}>
            <article className="card" data-reveal="" style={d(0)}>
              <span className="icon-tile icon-tile--violet"><Icon name="ban" /></span>
              <h3>Prohibited</h3>
              <p>Business types that a payments provider will not support at all, typically because they are illegal or carry risks the provider cannot accept.</p>
            </article>
            <article className="card" data-reveal="" style={d(1)}>
              <span className="icon-tile"><Icon name="alert" /></span>
              <h3>Restricted</h3>
              <p>Business types that may be supported only after additional review, with extra documents or licences, or under specific conditions.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="categories-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Categories</p>
            <h2 id="categories-title">Business categories</h2>
          </div>
          <div className="grid grid--2">
            <div className="placeholder-panel" data-reveal="" style={d(0)}>
              <Icon name="ban" />
              <h3>Prohibited categories</h3>
            </div>
            <div className="placeholder-panel" data-reveal="" style={d(1)}>
              <Icon name="alert" />
              <h3>Restricted categories</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="assessed-title">
        <div className="container split split--top">
          <div data-reveal="">
            <p className="eyebrow">Assessment</p>
            <h2 id="assessed-title">How eligibility is assessed</h2>
            <p className="lead">Eligibility is reviewed as part of onboarding, not just at the start.</p>
          </div>
          <div className="stack" data-reveal="" style={d(1)}>
            <ul className="feature-list">
              <li>
                <Icon name="check-circle" />
                <span>
                  During <Link href="/merchant-onboarding">onboarding</Link>, we review what your business sells, how it sells it and how it presents itself to customers.
                </span>
              </li>
              <li>
                <Icon name="check-circle" />
                <span>Each application is assessed against Windype&apos;s approved eligibility and risk policies.</span>
              </li>
              <li>
                <Icon name="check-circle" />
                <span>
                  Eligibility continues to be reviewed after activation as part of <Link href="/trust-and-security#ongoing-monitoring">ongoing monitoring</Link>.
                </span>
              </li>
            </ul>
            <p className="small muted">
              See the policy entry on <Link href="/policies">Compliance &amp; Policies</Link>.
            </p>
          </div>
        </div>
      </section>

      <CtaPanel
        cta={{
          title: "Not sure whether your business is eligible?",
          text: "Tell us what you sell and how you sell it, and our team will let you know whether we can help.",
          primary: { label: "Contact us", url: "/contact?topic=BecomeMerchant" },
          secondary: { label: "Before you apply", url: "/before-you-apply" },
        }}
      />
    </>
  );
}
