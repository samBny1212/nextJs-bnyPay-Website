import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import type { FaqItem } from "@/lib/content";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Pricing & Commercials";
const DESCRIPTION =
  "How Windype pricing works: per-transaction pricing, settlement options and volume-based pricing. Contact our sales team for a quote for your business.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/pricing" });

// Standard rates are not yet approved for publication. Keep "Shared on request" until they are.
const PLANS = [
  {
    tone: "brand", icon: "card", name: "Standard pricing", tag: null as string | null,
    lead: "Per-transaction pricing for accepting payments online.",
    points: ["Pay for successful transactions", "Rates can differ by payment method: cards, UPI, net banking and wallets", "Your rates are set out in your merchant agreement"],
  },
  {
    tone: "teal", icon: "chart", name: "Volume-based pricing", tag: "For growing businesses",
    lead: "Commercials that reflect your transaction volumes.",
    points: ["Pricing reviewed as your volumes grow", "One agreement across the products you use", "Help from our team through onboarding and integration"],
  },
  {
    tone: "violet", icon: "send", name: "Payouts & collections", tag: null,
    lead: "Pricing for payouts, vendor payments, virtual accounts and payment links.",
    points: ["Priced per transaction or as agreed", "Combine with payment acceptance in one agreement", "Confirmed during onboarding"],
  },
];

const FAQS: FaqItem[] = [
  {
    question: "Do you publish standard rates?",
    answerHtml: "Not yet. Standard rates will be published on this page once they are approved. Until then, our sales team shares pricing for your business on request.",
  },
  {
    question: "What affects my pricing?",
    answerHtml: "Pricing usually depends on your business type, the payment methods and products you use, and your expected transaction volumes.",
  },
  {
    question: "When will I receive settlements?",
    answerHtml:
      "Settlement timelines depend on the payment method and are set out in your merchant agreement. We do not publish fixed settlement timelines on this website.",
  },
];

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function PricingPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/pricing", name: `${TITLE} | Windype`, description: DESCRIPTION })} />
      <PageHero
        title="Pricing & commercials"
        lead="Simple, transparent commercials for your business, agreed up front. Talk to our sales team for a quote."
        eyebrow="Company"
        breadcrumbs={[{ label: "Pricing" }]}
        icon="receipt"
        primary={{ label: "Contact sales", url: "/contact?topic=BecomeMerchant" }}
        secondary={{ label: "Explore solutions", url: "/solutions" }}
      />

      <section className="section" aria-labelledby="structure-title">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">Pricing structure</p>
            <h2 id="structure-title">How our pricing works</h2>
            <p className="lead">Standard rates will be published here once approved. Until then, we share pricing for your business on request.</p>
          </div>

          <div className="pgrid pgrid--3 price-grid">
            {PLANS.map((p, i) => (
              <article
                key={p.name}
                className={`price-card scard scard--${p.tone}${p.tag != null ? " price-card--featured" : ""}`}
                data-reveal=""
                data-spotlight=""
                style={d(i)}
              >
                {p.tag != null && <span className="price-card__tag">{p.tag}</span>}
                <div className="scard__head">
                  <span className="scard__icon"><Icon name={p.icon} /></span>
                </div>
                <h3 className="scard__title">{p.name}</h3>
                <p className="scard__text">{p.lead}</p>
                <p className="price-card__price"><span>Shared on request</span></p>
                <ul className="price-card__list">
                  {p.points.map((pt) => (
                    <li key={pt}><Icon name="check" /><span>{pt}</span></li>
                  ))}
                </ul>
                <Link className={`btn ${p.tag != null ? "btn-accent" : "btn-secondary"} btn-block`} href="/contact?topic=BecomeMerchant">
                  Contact sales <Icon name="arrow-right" className="icon--sm icon--move" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft" id="settlements" aria-labelledby="settle-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Settlement options</p>
            <h2 id="settle-title">Getting paid out</h2>
            <p className="lead">The money you collect is settled to your bank account on the cycle set out in your merchant agreement.</p>
          </div>
          <div className="pgrid pgrid--3">
            <article className="scard scard--brand pcard" data-reveal="" data-spotlight="" style={d(0)}>
              <div className="scard__head"><span className="scard__icon"><Icon name="bank" /></span></div>
              <h3 className="scard__title">To your verified bank account</h3>
              <p className="scard__text">Settlements are made to the business bank account verified during onboarding.</p>
            </article>
            <article className="scard scard--teal pcard" data-reveal="" data-spotlight="" style={d(1)}>
              <div className="scard__head"><span className="scard__icon"><Icon name="clock" /></span></div>
              <h3 className="scard__title">On an agreed cycle</h3>
              <p className="scard__text">Your settlement cycle is agreed in your merchant agreement and can depend on the payment method.</p>
            </article>
            <article className="scard scard--violet pcard" data-reveal="" data-spotlight="" style={d(2)}>
              <div className="scard__head"><span className="scard__icon"><Icon name="grid" /></span></div>
              <h3 className="scard__title">Tracked in your dashboard</h3>
              <p className="scard__text">Follow payments and settlements in the merchant dashboard.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="volume-title">
        <div className="container split split--top">
          <div data-reveal="">
            <p className="eyebrow">Volume-based pricing</p>
            <h2 id="volume-title">Pricing that grows with you</h2>
            <p className="lead">If you process higher or fast-growing volumes, talk to us about commercials that fit.</p>
            <div className="cluster" style={{ marginTop: "var(--s-5)" }}>
              <Link className="btn btn-primary" href="/contact?topic=BecomeMerchant">
                Contact sales <Icon name="arrow-right" className="icon--sm icon--move" />
              </Link>
            </div>
          </div>
          <ul className="feature-list" data-reveal="">
            <li><Icon name="chart" /><span><strong>Commercials reviewed as you grow.</strong> Higher volumes can mean better rates, subject to agreement.</span></li>
            <li><Icon name="layers" /><span><strong>One agreement, several products.</strong> Combine payment acceptance, payouts and collections.</span></li>
            <li><Icon name="headset" /><span><strong>Help when you need it.</strong> Our team supports you through onboarding and integration.</span></li>
            <li><Icon name="file-check" /><span><strong>Clear terms up front.</strong> Your rates and settlement cycle are set out in your merchant agreement.</span></li>
          </ul>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="pricing-faq-title">
        <div className="container container--narrow">
          <div className="section-head">
            <p className="eyebrow">FAQs</p>
            <h2 id="pricing-faq-title">Pricing questions</h2>
          </div>
          <Faq id="faq-pricing" items={FAQS} />
        </div>
      </section>

      <CtaPanel
        cta={{
          title: "Get a quote for your business",
          text: "Tell us what you sell, how you get paid and your expected volumes. Our sales team will share pricing that fits.",
          primary: { label: "Contact sales", url: "/contact?topic=BecomeMerchant" },
          secondary: { label: "Merchant onboarding", url: "/merchant-onboarding" },
        }}
      />
    </>
  );
}
