import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { BrandName, LegalEntity, Products } from "@/lib/content";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "About Windype";
const DESCRIPTION =
  "Windype is a brand of BNY Finserv Pvt Ltd, offering payment acceptance, collections, payouts, payment links and UPI mandates for businesses.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/about" });

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/about", name: `${TITLE} | Windype`, description: DESCRIPTION, type: "AboutPage" })} />
      <PageHero
        title="About Windype"
        lead={`Windype is a brand of ${LegalEntity}. We help businesses accept payments, collect funds and pay out.`}
        eyebrow="Company"
        breadcrumbs={[{ label: "About" }]}
        icon="building"
        primary={{ label: "Contact us", url: "/contact" }}
        secondary={{ label: "Explore solutions", url: "/solutions" }}
      />

      <section className="section" aria-labelledby="believe-title">
        <div className="container split">
          <div data-reveal="">
            <p className="eyebrow">What we believe</p>
            <h2 id="believe-title">Every business deserves fast, secure and cost-effective online payment solutions.</h2>
          </div>
          <div data-reveal="" style={d(1)}>
            <p className="lead">That belief shapes what we offer: six solutions that cover how businesses take money in and send money out.</p>
            <ul className="feature-list" style={{ marginTop: "var(--s-5)" }}>
              {Products.map((p) => (
                <li key={p.slug}>
                  <Icon name={p.icon} />
                  <span>
                    <Link href={`/solutions/${p.slug}`}><strong>{p.name}</strong></Link>{` — ${p.cardText}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How we work with merchants</p>
            <h2 id="how-title">Structured onboarding, risk controls and support</h2>
          </div>
          <div className="grid grid--3">
            <article className="card card--hover" data-reveal="" style={d(0)}>
              <span className="icon-tile"><Icon name="list-check" /></span>
              <h3>Onboarding</h3>
              <p>A six-stage journey from merchant registration to go-live and settlement activation.</p>
              <div className="card__footer">
                <Link className="link-arrow stretched" href="/merchant-onboarding">Merchant onboarding <Icon name="arrow-right" className="icon--sm" /></Link>
              </div>
            </article>
            <article className="card card--hover" data-reveal="" style={d(1)}>
              <span className="icon-tile icon-tile--teal"><Icon name="shield" /></span>
              <h3>Trust and risk</h3>
              <p>Due diligence, KYC/KYB verification, monitoring and information security.</p>
              <div className="card__footer">
                <Link className="link-arrow stretched" href="/trust-and-security">Trust, risk &amp; security <Icon name="arrow-right" className="icon--sm" /></Link>
              </div>
            </article>
            <article className="card card--hover" data-reveal="" style={d(2)}>
              <span className="icon-tile icon-tile--violet"><Icon name="headset" /></span>
              <h3>Support</h3>
              <p>Help with sales enquiries, onboarding and existing accounts, with a clear escalation route.</p>
              <div className="card__footer">
                <Link className="link-arrow stretched" href="/contact">Contact &amp; support <Icon name="arrow-right" className="icon--sm" /></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="company-info-title">
        <div className="container container--narrow">
          <div className="section-head">
            <p className="eyebrow">Company information</p>
            <h2 id="company-info-title">Who we are</h2>
          </div>
          <div className="card" data-reveal="">
            <dl className="kv">
              <div><dt>Legal entity</dt><dd>{LegalEntity}</dd></div>
              <div><dt>Brand</dt><dd>{BrandName}</dd></div>
              <div>
                <dt>Registered office</dt>
                <dd><address>6th Floor, Office No 5A,M3M Urbana Business park , Golf Course Extension Road, Sector 67 ,Gurugram ,Haryana 122102</address></dd>
              </div>
              <div><dt>CIN</dt><dd>U66190DL2023PTC419004</dd></div>
              <div><dt>Founding year</dt><dd>2023</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
